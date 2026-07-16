import React, { useState } from "react";
import { User, Shield, CreditCard, Key, History, Activity, Calendar, FileText, CheckCircle, AlertTriangle, Eye, ArrowUpRight, Copy, Check, Filter } from "lucide-react";
import { UserProfile, AnalysisResult, UserRole } from "../types";

interface UserDashboardProps {
  userProfile: UserProfile | null;
  history: AnalysisResult[];
  onUpgradeRole: (newRole: UserRole) => void;
  onClearHistory?: () => void;
  onViewResult: (result: AnalysisResult) => void;
}

export default function UserDashboard({
  userProfile,
  history,
  onUpgradeRole,
  onClearHistory,
  onViewResult
}: UserDashboardProps) {
  const [copiedKey, setCopiedKey] = useState(false);
  const [apiKey, setApiKey] = useState(userProfile?.apiKey || '');
  const [filterVerdict, setFilterVerdict] = useState<string>('Semua');
  const [filterType, setFilterType] = useState<string>('Semua');

  const generateApiKey = () => {
    const randomHex = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const newKey = `sk_live_${randomHex}`;
    setApiKey(newKey);
    onUpgradeRole(userProfile?.role || 'Free'); // keeps state updated
  };

  const handleCopyKey = () => {
    if (!apiKey) return;
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const filteredHistory = history.filter(item => {
    const verdictMatch = filterVerdict === 'Semua' || item.verdict === filterVerdict;
    const typeMatch = filterType === 'Semua' || item.type === filterType;
    return verdictMatch && typeMatch;
  });

  const stats = {
    total: history.length,
    hoaxCount: history.filter(h => h.verdict === 'Hoaks').length,
    suspiciousCount: history.filter(h => h.verdict === 'Mencurigakan').length,
    safeCount: history.filter(h => h.verdict === 'Aman').length
  };

  return (
    <div className="space-y-10 py-6">
      
      {/* Profile Overview */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center space-x-4">
          <div className="h-14 w-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xl uppercase">
            {userProfile?.email[0] || 'G'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">{userProfile?.email || 'Pengguna Tamu'}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md font-semibold">
                Paket: {userProfile?.role || 'Guest'}
              </span>
              <span className="text-xs text-slate-400">
                Terdaftar: {userProfile?.createdAt ? new Date(userProfile.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Hari ini'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {userProfile?.role !== 'Premium' && userProfile?.role !== 'Enterprise' && (
            <button
              onClick={() => onUpgradeRole('Premium')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
            >
              Simulasikan Upgrade Premium
            </button>
          )}
          {userProfile?.role === 'Premium' && (
            <button
              onClick={() => onUpgradeRole('Enterprise')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
            >
              Simulasikan Upgrade Enterprise
            </button>
          )}
        </div>
      </div>

      {/* Dashboard Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Total Analisis</span>
            <Activity className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
          <p className="text-[10px] text-slate-400">Dari batas harian {userProfile?.analysesLimit || 5} verifikasi</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Aman Terdeteksi</span>
            <CheckCircle className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{stats.safeCount}</p>
          <p className="text-[10px] text-slate-400">Terbukti berita valid/faktual</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Disinformasi / Hoax</span>
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{stats.hoaxCount}</p>
          <p className="text-[10px] text-slate-400">Situs & tulisan telah disaring</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Mencurigakan</span>
            <Filter className="h-5 w-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{stats.suspiciousCount}</p>
          <p className="text-[10px] text-slate-400">Butuh konfirmasi rujukan lanjutan</p>
        </div>

      </div>

      {/* Main Panel Content: History and Settings Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Verification Log / History */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center space-x-2">
              <History className="h-5 w-5 text-blue-600" />
              <h3 className="font-display text-base font-bold text-slate-800">Riwayat Pencarian & Analisis</h3>
            </div>
            
            {/* Log Filters */}
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <select
                value={filterVerdict}
                onChange={(e) => setFilterVerdict(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-medium text-slate-600 focus:outline-none"
              >
                <option value="Semua">Semua Keputusan</option>
                <option value="Aman">Aman</option>
                <option value="Mencurigakan">Mencurigakan</option>
                <option value="Hoaks">Hoaks</option>
              </select>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-medium text-slate-600 focus:outline-none"
              >
                <option value="Semua">Semua Media</option>
                <option value="text">Teks</option>
                <option value="url">Tautan (URL)</option>
                <option value="image">Gambar</option>
                <option value="video">Video</option>
              </select>
            </div>
          </div>

          {filteredHistory.length > 0 ? (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {filteredHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-slate-50 bg-slate-50/10 hover:bg-slate-50/50 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div className="space-y-1 max-w-md">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        item.verdict === 'Aman'
                          ? 'bg-emerald-50 text-emerald-700'
                          : item.verdict === 'Mencurigakan'
                            ? 'bg-yellow-50 text-yellow-700'
                            : 'bg-red-50 text-red-700'
                      }`}>
                        {item.verdict}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(item.timestamp).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 line-clamp-2 leading-relaxed">
                      {item.inputData}
                    </p>
                    <p className="text-[10px] text-slate-400">Media: <span className="uppercase">{item.type}</span></p>
                  </div>

                  <button
                    onClick={() => onViewResult(item)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-bold text-slate-700 cursor-pointer shadow-sm transition-colors shrink-0"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Detail</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <History className="h-8 w-8 text-slate-300 mx-auto" />
              <div>
                <p className="text-sm font-semibold text-slate-700">Belum Ada Riwayat Analisis</p>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Semua verifikasi yang Anda jalankan akan tercatat aman secara privat di sini untuk memudahkan pencarian kembali.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Side Controls: Subscription & API Keys */}
        <div className="space-y-6">
          
          {/* Subscription Management */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <CreditCard className="h-5 w-5 text-blue-600" />
              <h3 className="font-display text-base font-bold text-slate-800">Manajemen Langganan</h3>
            </div>

            <div className="space-y-4">
              
              {/* Plan card: Free */}
              <div className={`p-4 rounded-xl border ${
                userProfile?.role === 'Free' || !userProfile
                  ? 'border-blue-500 bg-blue-50/20'
                  : 'border-slate-100 bg-white'
              } relative overflow-hidden`}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Free / Tamu</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Hingga 20 verifikasi per hari</p>
                  </div>
                  {(userProfile?.role === 'Free' || !userProfile) && (
                    <span className="text-[9px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full uppercase">
                      Aktif
                    </span>
                  )}
                </div>
              </div>

              {/* Plan card: Premium */}
              <div className={`p-4 rounded-xl border ${
                userProfile?.role === 'Premium'
                  ? 'border-blue-500 bg-blue-50/20'
                  : 'border-slate-100 bg-white'
              } relative overflow-hidden`}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Saring Premium</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Analisis tanpa batas & Deteksi Multimedia</p>
                  </div>
                  {userProfile?.role === 'Premium' ? (
                    <span className="text-[9px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full uppercase">
                      Aktif
                    </span>
                  ) : (
                    <button
                      onClick={() => onUpgradeRole('Premium')}
                      className="text-[10px] font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      Upgrade
                    </button>
                  )}
                </div>
              </div>

              {/* Plan card: Enterprise */}
              <div className={`p-4 rounded-xl border ${
                userProfile?.role === 'Enterprise' || userProfile?.role === 'Admin'
                  ? 'border-blue-500 bg-blue-50/20'
                  : 'border-slate-100 bg-white'
              } relative overflow-hidden`}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Saring Enterprise</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Akses API Developer, White-Label & Dukungan Utama</p>
                  </div>
                  {userProfile?.role === 'Enterprise' || userProfile?.role === 'Admin' ? (
                    <span className="text-[9px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full uppercase">
                      Aktif
                    </span>
                  ) : (
                    <button
                      onClick={() => onUpgradeRole('Enterprise')}
                      className="text-[10px] font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      Upgrade
                    </button>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* API Key Management */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Key className="h-5 w-5 text-blue-600" />
              <h3 className="font-display text-base font-bold text-slate-800">Kunci Akses API Developer</h3>
            </div>

            {userProfile?.role === 'Enterprise' || userProfile?.role === 'Admin' ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-500 leading-relaxed">
                  Gunakan Token API SaringKonten ini untuk berintegrasi ke platform CMS atau bot percakapan internal organisasi Anda.
                </p>
                
                {apiKey ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-1.5 p-2 bg-slate-50 border border-slate-100 rounded-lg">
                      <input
                        type="password"
                        value={apiKey}
                        readOnly
                        className="w-full text-xs font-mono bg-transparent border-0 outline-none select-all"
                      />
                      <button
                        onClick={handleCopyKey}
                        className="p-1 hover:bg-slate-200 rounded text-slate-500 cursor-pointer"
                        title="Salin API Key"
                      >
                        {copiedKey ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                    <button
                      onClick={generateApiKey}
                      className="text-[10px] font-bold text-slate-400 hover:text-slate-600 cursor-pointer underline block text-center w-full"
                    >
                      Regenerasi Kunci Baru
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={generateApiKey}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-950 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm transition-colors"
                  >
                    Buat Kunci API Pertama Saya
                  </button>
                )}
              </div>
            ) : (
              <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-xl text-center space-y-2">
                <Shield className="h-8 w-8 text-slate-300 mx-auto" />
                <h4 className="text-xs font-bold text-slate-800">Fitur Khusus Developer & Enterprise</h4>
                <p className="text-[10px] text-slate-400 leading-normal max-w-[200px] mx-auto">
                  Silakan simulasikan upgrade ke paket Enterprise untuk membuka akses generator kunci API.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
