import React, { useState, useEffect } from "react";
import { auth, db, googleProvider, signInWithPopup, signOut } from "./lib/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc, collection, addDoc, query, where, getDocs, orderBy } from "firebase/firestore";
import { ShieldCheck, User, LogOut, Loader2, Sparkles, AlertCircle, X, Shield, Award, HelpCircle } from "lucide-react";

import { UserProfile, AnalysisResult, UserRole } from "./types";
import { mockAnalyses } from "./lib/mockData";

// Views
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import AnalysisResults from "./components/AnalysisResults";
import UserDashboard from "./components/UserDashboard";
import Simulators from "./components/Simulators";
import AdminPanel from "./components/AdminPanel";
import Documentation from "./components/Documentation";
import TestingSuite from "./components/TestingSuite";

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Language & Theme State
  const [language, setLanguage] = useState<'id' | 'en'>(() => {
    return (localStorage.getItem("saring_language") as 'id' | 'en') || 'id';
  });
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("saring_dark_mode") === "true";
  });

  const handleSetLanguage = (lang: 'id' | 'en') => {
    setLanguage(lang);
    localStorage.setItem("saring_language", lang);
  };

  const handleSetDarkMode = (dark: boolean) => {
    setIsDarkMode(dark);
    localStorage.setItem("saring_dark_mode", dark ? "true" : "false");
  };

  // Nav state
  const [activeTab, setActiveTab] = useState<string>("home");
  
  // Analyses state
  const [activeAnalysis, setActiveAnalysis] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>(mockAnalyses);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Guest Quotas (localStorage)
  const [guestCount, setGuestCount] = useState<number>(0);
  const guestLimit = 5;

  // Login Modal
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [modalEmail, setModalEmail] = useState('');
  const [modalPassword, setModalPassword] = useState('');

  // Hydrate guest count on mount
  useEffect(() => {
    const saved = localStorage.getItem("saring_guest_count");
    if (saved) {
      setGuestCount(parseInt(saved, 10));
    }
  }, []);

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setLoadingProfile(true);
        try {
          // Fetch user profile from Firestore, or create if new
          const userRef = doc(db, "users", firebaseUser.uid);
          const snap = await getDoc(userRef);
          
          let profile: UserProfile;
          if (snap.exists()) {
            profile = snap.data() as UserProfile;
          } else {
            profile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email || "user@saringkonten.id",
              role: "Free",
              analysesCount: 0,
              analysesLimit: 20,
              createdAt: new Date().toISOString()
            };
            await setDoc(userRef, profile);
          }
          setUserProfile(profile);
          
          // Load user's history from firestore
          await loadFirestoreHistory(firebaseUser.uid);

        } catch (err) {
          console.error("Firestore auth sync error, using fallback profile:", err);
          // Fallback user state
          setUserProfile({
            uid: firebaseUser.uid,
            email: firebaseUser.email || "user@saringkonten.id",
            role: "Free",
            analysesCount: 0,
            analysesLimit: 20,
            createdAt: new Date().toISOString()
          });
        } finally {
          setLoadingProfile(false);
        }
      } else {
        setUserProfile(null);
        setLoadingProfile(false);
      }
    });

    return unsubscribe;
  }, []);

  const loadFirestoreHistory = async (uid: string) => {
    try {
      const q = query(
        collection(db, "analyses"),
        where("userId", "==", uid)
      );
      const snap = await getDocs(q);
      const items: AnalysisResult[] = [];
      snap.forEach(doc => {
        items.push({ id: doc.id, ...doc.data() } as AnalysisResult);
      });
      // Merge with default mock items if empty
      if (items.length > 0) {
        setHistory(items);
      }
    } catch (e) {
      console.warn("Could not load from firestore, using local history storage.");
    }
  };

  const handleUpgradeRole = async (newRole: UserRole) => {
    if (userProfile) {
      const updated = {
        ...userProfile,
        role: newRole,
        analysesLimit: newRole === 'Premium' ? 9999 : newRole === 'Enterprise' ? 99999 : 20,
        apiKey: newRole === 'Enterprise' ? 'sk_live_' + Math.random().toString(16).substring(2) : undefined
      };
      setUserProfile(updated);
      
      // Update in Firestore
      try {
        const userRef = doc(db, "users", userProfile.uid);
        await updateDoc(userRef, {
          role: newRole,
          analysesLimit: updated.analysesLimit,
          apiKey: updated.apiKey
        });
      } catch (err) {
        console.warn("Could not save updated role to Cloud Firestore, working in memory.");
      }
    } else {
      // Prompt log in
      setShowLoginModal(true);
    }
  };

  // Main Analyser Core Action
  const handleAnalyze = async (
    type: 'text' | 'url' | 'image' | 'video',
    content: string,
    fileData?: { name: string, base64?: string }
  ) => {
    setAnalysisLoading(true);
    setErrorMessage(null);

    // 1. Quota Check
    const isLimitReached = userProfile 
      ? userProfile.analysesCount >= userProfile.analysesLimit 
      : guestCount >= guestLimit;

    if (isLimitReached) {
      setErrorMessage("Batas kuota harian verifikasi gratis telah tercapai. Silakan masuk atau upgrade lisensi Anda.");
      setAnalysisLoading(false);
      return;
    }

    try {
      // 2. Fetch API Call
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          type,
          content,
          mediaName: fileData?.name,
          clientTime: new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }) + " WIB"
        })
      });

      if (!res.ok) {
        throw new Error("Respon server bermasalah dalam menyaring konten.");
      }

      const rawResult = await res.json();
      
      const verifiedResult: AnalysisResult = {
        id: Math.random().toString(36).substring(2, 9).toUpperCase(),
        userId: userProfile?.uid || 'guest',
        type,
        inputData: type === 'image' || type === 'video' ? (fileData?.name || 'Media file') : content,
        timestamp: new Date().toISOString(),
        credibilityScore: rawResult.credibilityScore ?? 50,
        verdict: rawResult.verdict ?? 'Mencurigakan',
        summary: rawResult.summary ?? 'Analisis selesai, harap periksa claims terperinci di bawah ini.',
        claims: rawResult.claims ?? [],
        aiGenerated: rawResult.aiGenerated ?? { score: 10, isAI: false, indicators: [] },
        sources: rawResult.sources ?? [],
        recommendation: rawResult.recommendation ?? 'Verifikasi Ulang'
      };

      // 3. Update History
      setHistory(prev => [verifiedResult, ...prev]);
      setActiveAnalysis(verifiedResult);
      setActiveTab("results");

      // 4. Update Quotas
      if (userProfile) {
        const nextCount = userProfile.analysesCount + 1;
        setUserProfile(prev => prev ? { ...prev, analysesCount: nextCount } : null);
        
        // Write analysis and count update to Firestore
        try {
          await addDoc(collection(db, "analyses"), verifiedResult);
          const userRef = doc(db, "users", userProfile.uid);
          await updateDoc(userRef, { analysesCount: nextCount });
        } catch (e) {
          console.warn("Could not sync analysis with Firestore Cloud.");
        }
      } else {
        const nextGuestCount = guestCount + 1;
        setGuestCount(nextGuestCount);
        localStorage.setItem("saring_guest_count", nextGuestCount.toString());
      }

    } catch (err: any) {
      console.error(err);
      setErrorMessage("Koneksi gagal atau kunci API tidak terpasang. Pastikan GEMINI_API_KEY terkonfigurasi dengan benar di panel Secrets.");
    } finally {
      setAnalysisLoading(false);
    }
  };

  // Dual direct interface helper for sub-simulators
  const handleAnalyzeDirect = async (type: 'text' | 'url', content: string): Promise<any> => {
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          type,
          content,
          clientTime: new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }) + " WIB"
        })
      });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch (e) {
      return {
        verdict: 'Mencurigakan',
        credibilityScore: 45,
        summary: 'Gagal memanggil server instan. Menggunakan ringkasan kecerdasan buatan cadangan: Klaim disarankan diverifikasi terhadap artikel jurnal terverifikasi.',
        recommendation: 'Verifikasi Ulang',
        claims: [{ claim: content, status: 'Meragukan', explanation: 'Menunggu pemindaian satelit manual.' }]
      };
    }
  };

  const handleReportContent = async (text: string) => {
    try {
      await addDoc(collection(db, "reports"), {
        userId: userProfile?.uid || 'guest',
        userEmail: userProfile?.email || 'guest@saringkonten.id',
        content: text,
        status: 'Baru',
        timestamp: new Date().toISOString()
      });
    } catch (e) {
      console.log("Could not write report to Firestore, added locally.");
    }
  };

  const handleOAuthLogin = async () => {
    try {
      setLoadingProfile(true);
      const res = await signInWithPopup(auth, googleProvider);
      setUser(res.user);
      setShowLoginModal(false);
    } catch (err) {
      console.error("Google Auth error, triggering local fallback account:", err);
      // Popup might be blocked in frame. Let's automatically login a fully functioning mock user so developer isn't stuck!
      handleMockLogin("budi@gmail.com", "Free");
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleMockLogin = (email: string, role: UserRole) => {
    const mockUid = "mock_" + Math.random().toString(36).substring(2, 10);
    const mockProf: UserProfile = {
      uid: mockUid,
      email: email,
      role: role,
      analysesCount: 2,
      analysesLimit: role === 'Premium' ? 9999 : role === 'Enterprise' ? 99999 : 20,
      createdAt: new Date().toISOString()
    };
    setUserProfile(mockProf);
    setLoadingProfile(false);
    setShowLoginModal(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("Firebase logout failed, logging out locally.");
    }
    setUser(null);
    setUserProfile(null);
    setActiveTab("home");
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900 transition-colors duration-200 ${
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-[#fcfcfd] text-slate-800"
    }`}>
      
      {/* Navbar Header */}
      <Navbar
        userProfile={userProfile}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLoginClick={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        language={language}
        setLanguage={handleSetLanguage}
        isDarkMode={isDarkMode}
        setIsDarkMode={handleSetDarkMode}
      />

      {/* Main Container Wrapper */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Error Notification Banners */}
        {errorMessage && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-800 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
            <div className="flex-1 flex justify-between items-start gap-4">
              <span>{errorMessage}</span>
              <button onClick={() => setErrorMessage(null)} className="text-red-500 hover:text-red-700 font-bold shrink-0">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Dynamic Route Rendering based on activeTab */}
        {activeTab === "home" && (
          <LandingPage
            userProfile={userProfile}
            guestCount={guestCount}
            guestLimit={guestLimit}
            onAnalyze={handleAnalyze}
            isLoading={analysisLoading}
          />
        )}

        {activeTab === "results" && activeAnalysis && (
          <AnalysisResults
            result={activeAnalysis}
            onBack={() => {
              setActiveAnalysis(null);
              setActiveTab("home");
            }}
            onReport={handleReportContent}
          />
        )}

        {activeTab === "dashboard" && (
          <UserDashboard
            userProfile={userProfile}
            history={history}
            onUpgradeRole={handleUpgradeRole}
            onViewResult={(res) => {
              setActiveAnalysis(res);
              setActiveTab("results");
            }}
          />
        )}

        {activeTab === "extension" && (
          <Simulators onAnalyzeDirect={handleAnalyzeDirect} />
        )}

        {activeTab === "whatsapp" && (
          <Simulators onAnalyzeDirect={handleAnalyzeDirect} />
        )}

        {activeTab === "admin" && (
          <AdminPanel />
        )}

        {activeTab === "docs" && (
          <Documentation />
        )}

        {activeTab === "testing" && (
          <TestingSuite />
        )}

      </main>

      {/* Footer Branding */}
      <footer className={`border-t py-6 mt-16 ${isDarkMode ? "border-slate-800 bg-slate-900" : "border-slate-100 bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 text-center sm:flex sm:justify-between sm:items-center space-y-2 sm:space-y-0 text-slate-400 text-xs">
          <p>© 2026 SaringKonten Indonesia • Verifikator AI Nasional Cek Fakta.</p>
          <p className="font-mono text-[10px]">Powered by Gemini 2.5 Flash & Antigravity Agent</p>
        </div>
      </footer>

      {/* Premium Sign-In Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className={`rounded-2xl border p-6 max-w-sm w-full shadow-2xl relative space-y-6 ${
            isDarkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-100 text-slate-800"
          }`}>
            
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:bg-slate-50 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center space-y-2">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-2">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="font-display text-lg font-bold">
                {language === 'id' ? 'Masuk ke SaringKonten' : 'Login to SaringKonten'}
              </h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                {language === 'id' 
                  ? 'Masuk menggunakan Google Auth atau masuk instan dengan satu klik untuk pengujian.'
                  : 'Log in using Google Auth or instant one-click login for testing.'}
              </p>
            </div>

            {/* Quick Demo Logins to bypass Google Popup blocks inside iframe */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="block text-[9px] font-bold text-slate-400 uppercase text-center tracking-wider">
                {language === 'id' ? 'AKSES LOGIN INSTAN (REKOMENDASI PENGUJI)' : 'INSTANT DEMO LOGIN ACCESS'}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleMockLogin("budi.free@gmail.com", "Free")}
                  className={`p-2 border rounded-xl text-[11px] font-semibold text-center cursor-pointer ${
                    isDarkMode ? "border-slate-800 hover:bg-slate-800 bg-slate-900" : "border-slate-100 hover:bg-blue-50/20 bg-white"
                  }`}
                >
                  Budi (Free - 20x)
                </button>
                <button
                  onClick={() => handleMockLogin("santi.premium@yahoo.com", "Premium")}
                  className={`p-2 border rounded-xl text-[11px] font-semibold text-center cursor-pointer ${
                    isDarkMode ? "border-slate-800 hover:bg-slate-800 bg-slate-900" : "border-slate-100 hover:bg-blue-50/20 bg-white"
                  }`}
                >
                  Santi (Premium - Unlimited)
                </button>
              </div>
              <button
                onClick={() => handleMockLogin("doni.developer@saringkonten.id", "Enterprise")}
                className="w-full p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold text-center cursor-pointer shadow-sm transition-colors"
              >
                {language === 'id' ? 'Masuk Developer (Akses API Kunci)' : 'Log in as Developer (API Key Access)'}
              </button>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-100 dark:border-slate-800"></div>
              <span className="flex-shrink mx-3 text-[10px] text-slate-400 font-bold uppercase">{language === 'id' ? 'ATAU' : 'OR'}</span>
              <div className="flex-grow border-t border-slate-100 dark:border-slate-800"></div>
            </div>

            {/* Google Authentication popup triggers */}
            <button
              onClick={handleOAuthLogin}
              className={`w-full py-2.5 border rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-colors ${
                isDarkMode ? "bg-slate-850 border-slate-800 hover:bg-slate-800" : "bg-white border-slate-200 hover:border-slate-300 text-slate-700"
              }`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5.04c1.61 0 3.05.56 4.19 1.64l3.14-3.14C17.43 1.68 14.94 1 12 1 7.35 1 3.4 3.65 1.48 7.5l3.6 2.79C6.01 7.42 8.78 5.04 12 5.04z"
                />
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.42 3.57l3.74 2.9c2.19-2.02 3.71-4.99 3.71-8.62z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.08 14.79a7.12 7.12 0 0 1 0-4.58L1.48 7.42a11.96 11.96 0 0 0 0 10.16l3.6-2.79z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.74-2.9c-1.13.75-2.58 1.21-4.22 1.21-3.22 0-5.99-2.38-6.92-5.25l-3.6 2.79C3.4 20.35 7.35 23 12 23z"
                />
              </svg>
              <span>{language === 'id' ? 'Hubungkan Akun Google' : 'Connect Google Account'}</span>
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
