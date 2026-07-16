import React, { useState, useRef } from "react";
import { Search, Upload, AlertCircle, FileText, Globe, Image as ImageIcon, Video, HelpCircle, Check, ArrowRight, Activity, Users, ShieldAlert, BadgeCheck } from "lucide-react";
import { UserProfile } from "../types";
import { initialStats, defaultTestimonials } from "../lib/mockData";

interface LandingPageProps {
  userProfile: UserProfile | null;
  guestCount: number;
  guestLimit: number;
  onAnalyze: (type: 'text' | 'url' | 'image' | 'video', content: string, fileData?: { name: string, base64?: string }) => void;
  isLoading: boolean;
}

export default function LandingPage({
  userProfile,
  guestCount,
  guestLimit,
  onAnalyze,
  isLoading
}: LandingPageProps) {
  const [activeTab, setActiveTab] = useState<'text' | 'media'>('text');
  const [textInput, setTextInput] = useState('');
  const [dragActive, setDragActive] = useState(false);
  
  // Media states
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string | null>(null);
  const [videoDescription, setVideoDescription] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isLimitReached = userProfile 
    ? userProfile.analysesCount >= userProfile.analysesLimit 
    : guestCount >= guestLimit;

  const currentLimit = userProfile ? userProfile.analysesLimit : guestLimit;
  const currentCount = userProfile ? userProfile.analysesCount : guestCount;

  // Handle file select
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setSelectedFile(file);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFileBase64(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setFileBase64(null); // Video or other
    }
  };

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() || isLoading) return;
    
    // Check if input looks like a URL
    const isUrl = textInput.trim().startsWith('http://') || textInput.trim().startsWith('https://') || (textInput.trim().includes('.') && !textInput.trim().includes(' '));
    onAnalyze(isUrl ? 'url' : 'text', textInput.trim());
  };

  const handleMediaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || isLoading) return;

    const isImage = selectedFile.type.startsWith('image/');
    const fileType = isImage ? 'image' : 'video';
    
    if (isImage) {
      if (fileBase64) {
        onAnalyze('image', fileBase64, { name: selectedFile.name, base64: fileBase64 });
      }
    } else {
      // For videos, analyze metadata + prompt description
      const desc = videoDescription || `Video deepfake/hoaks potensial berjudul: ${selectedFile.name}`;
      onAnalyze('video', desc, { name: selectedFile.name });
    }
  };

  const loadExample = (text: string) => {
    setActiveTab('text');
    setTextInput(text);
  };

  return (
    <div className="space-y-16 py-8">
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-1 bg-blue-50 px-3 py-1 rounded-full text-blue-700 text-xs font-semibold">
          <BadgeCheck className="h-4 w-4" />
          <span>Verifikator Informasi Berbasis Gemini 2.5 Flash</span>
        </div>
        
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Cek Kebenaran Konten <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            dalam Sekali Klik
          </span>
        </h1>
        
        <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
          Saring SARA, Hoaks, Deepfake AI, dan Disinformasi. Masukkan teks, tautan berita, gambar, atau video untuk analisis instan.
        </p>

        {/* Quota Status Alert */}
        <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-xs text-slate-500">
          <Activity className="h-4 w-4 text-blue-500" />
          <span>
            Kuota verifikasi gratis: <strong className="text-slate-800">{currentLimit - currentCount}</strong> dari {currentLimit} kuota harian tersisa.
          </span>
          {!userProfile && (
            <span className="text-blue-600 font-semibold cursor-pointer ml-1 hover:underline">
              (Daftar untuk 20x kuota)
            </span>
          )}
        </div>
      </div>

      {/* Input Verification Hub Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-100 overflow-hidden">
        
        {/* Hub Tabs */}
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          <button
            onClick={() => setActiveTab('text')}
            className={`flex-1 flex items-center justify-center space-x-2 py-4 text-sm font-medium border-b-2 transition-all cursor-pointer ${
              activeTab === 'text'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Globe className="h-4 w-4" />
            <span>Teks & Tautan URL Berita</span>
          </button>
          
          <button
            onClick={() => setActiveTab('media')}
            className={`flex-1 flex items-center justify-center space-x-2 py-4 text-sm font-medium border-b-2 transition-all cursor-pointer ${
              activeTab === 'media'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>Gambar & Video (Deepfake)</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 sm:p-8">
          
          {isLimitReached ? (
            <div className="rounded-xl bg-red-50 border border-red-100 p-6 text-center space-y-4">
              <ShieldAlert className="h-10 w-10 text-red-500 mx-auto" />
              <div>
                <h3 className="font-semibold text-red-800 text-base">Batas Analisis Harian Tercapai</h3>
                <p className="text-sm text-red-600 max-w-md mx-auto mt-1">
                  Anda telah menghabiskan seluruh kuota verifikasi gratis untuk hari ini. Silakan daftar atau upgrade akun Anda ke Premium untuk verifikasi tanpa batas.
                </p>
              </div>
              <button 
                className="inline-flex items-center space-x-2 rounded-xl bg-red-600 text-white px-5 py-2.5 text-sm font-semibold hover:bg-red-700 transition-colors cursor-pointer"
                onClick={() => {}}
              >
                <span>Upgrade ke Premium Sekarang</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : activeTab === 'text' ? (
            
            /* Text & URL Verification Form */
            <form onSubmit={handleTextSubmit} className="space-y-4">
              <div className="relative rounded-xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all bg-white">
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Tempel teks klaim desas-desus, tulisan berantai WhatsApp, atau tautan berita/sosial media di sini. (Tips: Jika memasukkan link Instagram/TikTok, sertakan juga kalimat klaimnya agar penelusuran fakta Google Search berjalan optimal)..."
                  rows={4}
                  className="w-full px-4 py-3 text-slate-800 placeholder-slate-400 bg-transparent border-0 focus:ring-0 outline-none resize-none text-sm leading-relaxed"
                />
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Tips: SaringKonten kini dilengkapi Google Search Grounding untuk melacak sumber fakta tautan media sosial secara real-time.</span>
                </div>
                
                <button
                  type="submit"
                  disabled={!textInput.trim() || isLoading}
                  className="inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-600 text-white px-6 py-3 text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-100"
                >
                  {isLoading ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sedang Menganalisis...</span>
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      <span>Analisis Sekarang</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            
            /* Image & Video Verification Form (Multimodal Gemini) */
            <form onSubmit={handleMediaSubmit} className="space-y-6">
              
              {/* Drag and Drop Area */}
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-50/30' 
                    : selectedFile 
                      ? 'border-emerald-200 bg-emerald-50/10' 
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*,video/*"
                  className="hidden"
                />

                {selectedFile ? (
                  <div className="space-y-3">
                    <div className="flex justify-center">
                      {selectedFile.type.startsWith('image/') ? (
                        fileBase64 ? (
                          <img 
                            src={fileBase64} 
                            alt="Preview" 
                            className="h-28 object-contain rounded-lg border border-slate-100 bg-white"
                          />
                        ) : (
                          <ImageIcon className="h-12 w-12 text-emerald-500" />
                        )
                      ) : (
                        <Video className="h-12 w-12 text-blue-500" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{selectedFile.name}</p>
                      <p className="text-xs text-slate-400">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {selectedFile.type}
                      </p>
                    </div>
                    <span className="text-xs text-blue-600 font-medium underline">
                      Ganti file baru
                    </span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex justify-center text-slate-400">
                      <Upload className="h-10 w-10 text-slate-300" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        Klik atau seret file gambar/video di sini
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Mendukung format PNG, JPG, GIF, WebP, atau MP4 (Maksimal 10MB)
                      </p>
                    </div>
                    <div className="inline-block px-3 py-1 bg-white border border-slate-100 rounded-lg text-xs text-slate-500 shadow-sm">
                      Detektor Deepfake & Rekayasa Gambar AI
                    </div>
                  </div>
                )}
              </div>

              {/* Extra input field if it's a video */}
              {selectedFile && !selectedFile.type.startsWith('image/') && (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600">
                    Deskripsi / Klaim dalam Video (Wajib diisi):
                  </label>
                  <textarea
                    value={videoDescription}
                    onChange={(e) => setVideoDescription(e.target.value)}
                    placeholder="Contoh: Video ini mengklaim ada penampakan naga terbang di langit Yogyakarta kemarin sore jam 5..."
                    rows={2}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>
              )}

              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Teknologi Computer Vision menganalisis keaslian metadata & rekayasa piksel.</span>
                </div>
                
                <button
                  type="submit"
                  disabled={!selectedFile || isLoading}
                  className="inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-600 text-white px-6 py-3 text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-100"
                >
                  {isLoading ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sedang Menganalisis...</span>
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      <span>Verifikasi File</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>
      </div>

      {/* Example Prompts */}
      <div className="max-w-4xl mx-auto space-y-4">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider text-center">
          Cek Kebenaran Klaim Populer Ini
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            onClick={() => loadExample("Beredar kabar di grup WhatsApp bahwa minum air kelapa muda campur garam dapur dan madu bisa menetralisir semua racun gigitan ular secara instan.")}
            className="text-left p-4 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/20 bg-white transition-all duration-200 cursor-pointer text-xs"
          >
            <p className="font-semibold text-slate-800 mb-1">Mitos Kesehatan Tradisional</p>
            <p className="text-slate-500 truncate">"Beredar kabar di grup WhatsApp bahwa minum air kelapa muda campur..."</p>
          </button>

          <button
            onClick={() => loadExample("Pemerintah mengumumkan tautan subsidi kuota internet gratis 100GB untuk seluruh warga dalam rangka HUT RI ke-81 di link s.id/kemenkominfo-merdeka")}
            className="text-left p-4 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/20 bg-white transition-all duration-200 cursor-pointer text-xs"
          >
            <p className="font-semibold text-slate-800 mb-1">Phishing & Penipuan Tautan</p>
            <p className="text-slate-500 truncate">"Pemerintah mengumumkan tautan subsidi kuota internet gratis..."</p>
          </button>
        </div>
      </div>

      {/* Platform Real-time Stats */}
      <div className="max-w-5xl mx-auto bg-slate-50/50 border border-slate-100 rounded-2xl p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          
          <div className="space-y-1.5">
            <div className="flex justify-center text-blue-600 mb-1">
              <Activity className="h-6 w-6" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
              {initialStats.totalAnalyses.toLocaleString('id-ID')}
            </p>
            <p className="text-xs text-slate-400 font-medium">Total Verifikasi Konten</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-center text-red-500 mb-1">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
              {initialStats.hoaxesBlocked.toLocaleString('id-ID')}
            </p>
            <p className="text-xs text-slate-400 font-medium">Hoaks Teridentifikasi</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-center text-emerald-500 mb-1">
              <Users className="h-6 w-6" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
              {initialStats.activeUsers.toLocaleString('id-ID')}
            </p>
            <p className="text-xs text-slate-400 font-medium">Relawan Cek Fakta Aktif</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-center text-yellow-500 mb-1">
              <Check className="h-6 w-6" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
              {initialStats.accuracyRate}%
            </p>
            <p className="text-xs text-slate-400 font-medium">Akurasi Deteksi AI</p>
          </div>

        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-slate-800">
            Dikatakan oleh Pengguna Kami
          </h2>
          <p className="text-sm text-slate-400 mt-1">SaringKonten melindungi ribuan masyarakat Indonesia dari disinformasi berbahaya harian.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {defaultTestimonials.map((t) => (
            <div key={t.id} className="bg-white rounded-xl border border-slate-100 p-6 flex flex-col justify-between space-y-4 shadow-sm">
              <p className="text-slate-500 text-xs sm:text-sm italic leading-relaxed">
                "{t.content}"
              </p>
              <div className="flex items-center space-x-3">
                <img 
                  src={t.avatar} 
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-800">{t.name}</h4>
                  <p className="text-[10px] sm:text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
