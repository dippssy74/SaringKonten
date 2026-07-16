import React, { useState, useEffect } from "react";
import { Chrome, Send, Phone, Check, ShieldCheck, HelpCircle, AlertTriangle, ExternalLink, Globe, Smartphone, Sparkles, MessageSquare, AlertCircle } from "lucide-react";

interface SimulatorsProps {
  onAnalyzeDirect: (type: 'text' | 'url', content: string) => Promise<any>;
}

export default function Simulators({ onAnalyzeDirect }: SimulatorsProps) {
  const [activePlayground, setActivePlayground] = useState<'chrome' | 'whatsapp'>('chrome');

  // Chrome Extension States
  const [browserUrl, setBrowserUrl] = useState('https://posmetro.info/berita-heboh-hari-ini');
  const [isBlacklisted, setIsBlacklisted] = useState(true);
  const [extInput, setExtInput] = useState('');
  const [extResult, setExtResult] = useState<any>(null);
  const [extLoading, setExtLoading] = useState(false);

  // WhatsApp States
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot', text: string, time: string }>>([
    {
      sender: 'bot',
      text: "Halo! Selamat datang di WhatsApp Bot SaringKonten. 🇮🇩\n\nKirimkan berita berantai, klaim mencurigakan, atau tautan artikel berita yang ingin Anda verifikasi ke nomor ini. Kami akan memprosesnya menggunakan kecerdasan buatan Gemini AI secara instan.",
      time: "20:22"
    }
  ]);
  const [waInput, setWaInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);

  // Blacklist database checking for Chrome Simulator
  useEffect(() => {
    const checkUrl = () => {
      const lower = browserUrl.toLowerCase();
      if (lower.includes('posmetro.info') || lower.includes('portal-islam') || lower.includes('obor-rakyat')) {
        setIsBlacklisted(true);
      } else {
        setIsBlacklisted(false);
      }
    };
    checkUrl();
  }, [browserUrl]);

  const handleChromeSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!extInput.trim() || extLoading) return;
    setExtLoading(true);
    try {
      const res = await onAnalyzeDirect('text', extInput.trim());
      setExtResult(res);
    } catch (err) {
      setExtResult({
        verdict: 'Mencurigakan',
        credibilityScore: 50,
        summary: 'Gagal menganalisis via server, menggunakan analisis cadangan: Konten memerlukan verifikasi literatur manual.'
      });
    } finally {
      setExtLoading(false);
    }
  };

  const handleWaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waInput.trim() || isBotTyping) return;

    const userMsg = waInput.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) }]);
    setWaInput('');
    setIsBotTyping(true);

    // Simulate typing delay
    setTimeout(async () => {
      try {
        const isUrl = userMsg.startsWith('http://') || userMsg.startsWith('https://');
        const analysis = await onAnalyzeDirect(isUrl ? 'url' : 'text', userMsg);
        
        const verdictEmoji = analysis.verdict === 'Aman' ? '✅' : analysis.verdict === 'Mencurigakan' ? '⚠️' : '🚨';
        
        let replyText = `🔍 *HASIL VERIFIKASI SARINGKONTEN BOT*\n\n`;
        replyText += `🛡️ *VERDIK:* ${verdictEmoji} *${analysis.verdict.toUpperCase()}*\n`;
        replyText += `📊 *Kredibilitas:* \`${analysis.credibilityScore}%\`\n\n`;
        replyText += `📝 *Ringkasan AI:* \n${analysis.summary}\n\n`;
        replyText += `💡 *Rekomendasi:* *${analysis.recommendation}*\n\n`;
        replyText += `_Diproses instan via SaringKonten API v2.5_`;

        setMessages(prev => [...prev, { sender: 'bot', text: replyText, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) }]);
      } catch (err) {
        setMessages(prev => [...prev, {
          sender: 'bot',
          text: "⚠️ *Error:* Gagal memproses verifikasi. Pastikan input yang Anda berikan cukup jelas atau periksa koneksi internet Anda.",
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        }]);
      } finally {
        setIsBotTyping(false);
      }
    }, 1500);
  };

  const loadWaPreset = (text: string) => {
    setWaInput(text);
  };

  return (
    <div className="space-y-8 py-6">
      
      {/* Selector Tabs */}
      <div className="flex justify-center border-b border-slate-100 max-w-md mx-auto">
        <button
          onClick={() => setActivePlayground('chrome')}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activePlayground === 'chrome'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Chrome className="h-4 w-4" />
          <span>Chrome Extension</span>
        </button>

        <button
          onClick={() => setActivePlayground('whatsapp')}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activePlayground === 'whatsapp'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Smartphone className="h-4 w-4" />
          <span>WhatsApp Fact-Bot</span>
        </button>
      </div>

      {activePlayground === 'chrome' ? (
        
        /* 1. CHROME EXTENSION SIMULATOR */
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-800">Companion Chrome Extension Simulator</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Mensimulasikan ekstensi browser yang secara otomatis memindai domain blacklist saat Anda menjelajahi internet, mewarnai tombol ekstensi, dan menyediakan modul verifikasi instan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
            
            {/* Mock Web Browser Window */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-lg flex flex-col min-h-[420px]">
              
              {/* Browser Header Bar */}
              <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center space-x-3">
                <div className="flex space-x-1.5 shrink-0">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>

                {/* Address Bar */}
                <div className="flex-1 bg-white rounded-lg border border-slate-200 px-3 py-1 text-xs text-slate-600 font-mono flex items-center justify-between">
                  <span className="truncate">{browserUrl}</span>
                  <div className="flex items-center space-x-2 shrink-0 pl-2">
                    {/* Extension Badge Trigger */}
                    <div 
                      className={`h-5 w-5 rounded-md flex items-center justify-center cursor-pointer transition-colors shadow-sm ${
                        isBlacklisted ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'
                      }`}
                      title="Klik SaringKonten Extension"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Preset Destinations to test browser triggers */}
              <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center gap-2 text-[10px] text-slate-500 font-medium overflow-x-auto">
                <span className="shrink-0 font-bold uppercase text-slate-400 text-[9px]">Uji Domain:</span>
                <button
                  onClick={() => setBrowserUrl('https://posmetro.info/berita-hoax-menyebar-luas')}
                  className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-600 font-mono cursor-pointer transition-all"
                >
                  posmetro.info (Hoax)
                </button>
                <button
                  onClick={() => setBrowserUrl('https://obor-rakyat.com/artikel-hoax-politik')}
                  className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-600 font-mono cursor-pointer transition-all"
                >
                  obor-rakyat.com (Hoax)
                </button>
                <button
                  onClick={() => setBrowserUrl('https://tekno.kompas.com/adopsi-teknologi-ai-indonesia')}
                  className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-600 font-mono cursor-pointer transition-all"
                >
                  kompas.com (Aman)
                </button>
              </div>

              {/* Browser Page Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-center bg-slate-50/20">
                
                {isBlacklisted ? (
                  <div className="max-w-md mx-auto text-center space-y-3 bg-red-50 border border-red-100 p-6 rounded-xl">
                    <AlertTriangle className="h-10 w-10 text-red-500 mx-auto" />
                    <div>
                      <h4 className="text-sm font-bold text-red-800">PERINGATAN: Situs Penyebar Hoaks Terdeteksi!</h4>
                      <p className="text-xs text-red-600 mt-1">
                        SaringKonten Extension secara proaktif menandai halaman ini karena domain ini masuk daftar hitam sindikat produsen disinformasi digital.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="max-w-md mx-auto text-center space-y-3 bg-emerald-50 border border-emerald-100 p-6 rounded-xl">
                    <ShieldCheck className="h-10 w-10 text-emerald-500 mx-auto" />
                    <div>
                      <h4 className="text-sm font-bold text-emerald-800">Situs Terverifikasi Aman</h4>
                      <p className="text-xs text-emerald-600 mt-1">
                        Domain ini tidak terdaftar dalam database kami dan memiliki reputasi publik yang kredibel (Sesuai Rilis Dewan Pers).
                      </p>
                    </div>
                  </div>
                )}

              </div>

            </div>

            {/* Mock Floating Chrome Extension Popup */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between min-h-[420px] max-w-sm mx-auto w-full">
              
              {/* Popup Header */}
              <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-5 w-5" />
                  <div>
                    <span className="text-xs font-bold leading-none block">SaringKonten v1.2</span>
                    <span className="text-[9px] font-mono tracking-wider opacity-80 uppercase">Ekstensi Aktif</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1.5 text-[10px] font-bold bg-blue-500/50 px-2 py-0.5 rounded-full">
                  <Globe className="h-3.5 w-3.5" />
                  <span>Cek Domain</span>
                </div>
              </div>

              {/* Popup Content */}
              <div className="p-4 flex-1 space-y-4 overflow-y-auto">
                
                {/* Domain status block */}
                <div className={`p-3 rounded-xl border text-center ${
                  isBlacklisted 
                    ? 'bg-red-50 border-red-100 text-red-800' 
                    : 'bg-emerald-50 border-emerald-100 text-emerald-800'
                }`}>
                  <div className="flex items-center justify-center gap-1 text-xs font-bold uppercase">
                    {isBlacklisted ? <AlertTriangle className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                    <span>Status Situs Ini: {isBlacklisted ? 'Bahaya / Hoax' : 'Aman'}</span>
                  </div>
                  <p className="text-[10px] mt-1 opacity-90">
                    {isBlacklisted ? 'Segera tinggalkan portal ini, jangan menyebarkan tautan dari domain ini.' : 'Domain ini aman dan terpercaya.'}
                  </p>
                </div>

                {/* Fact Checker Form */}
                <form onSubmit={handleChromeSearch} className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase">Cek Klaim Tertulis:</label>
                    <textarea
                      value={extInput}
                      onChange={(e) => setExtInput(e.target.value)}
                      placeholder="Masukkan desas-desus di sini untuk verifikasi cepat..."
                      rows={2}
                      className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:border-blue-500 focus:outline-none bg-slate-50/30"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={extLoading || !extInput.trim()}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold cursor-pointer transition-colors shadow-md shadow-blue-100"
                  >
                    {extLoading ? 'Menyaring...' : 'Verifikasi via Gemini AI'}
                  </button>
                </form>

                {/* Mini Result Output */}
                {extResult && (
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg space-y-1.5 animate-in fade-in duration-150">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-slate-700">Verifikasi Instan:</span>
                      <span className={`font-black uppercase px-1.5 py-0.2 rounded ${
                        extResult.verdict === 'Aman' ? 'bg-emerald-100 text-emerald-800' : extResult.verdict === 'Mencurigakan' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {extResult.verdict} ({extResult.credibilityScore}%)
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed leading-tight">{extResult.summary}</p>
                  </div>
                )}

              </div>

              {/* Popup Footer */}
              <div className="p-3 border-t border-slate-100 bg-slate-50 text-center">
                <p className="text-[9px] text-slate-400">Tekan klik kanan pada halaman web mana saja lalu pilih "Verifikasi dengan SaringKonten"</p>
              </div>

            </div>

          </div>
        </div>
      ) : (
        
        /* 2. WHATSAPP BOT PLAYGROUND */
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-800">SaringKonten WhatsApp Fact-Checking Bot</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Kirim tulisan hoax berantai ke asisten virtual kami. Asisten WhatsApp akan memproses tulisan secara otomatis menggunakan Gemini AI dan mengirimkan balasan cek fakta terstruktur.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
            
            {/* Quick Testing Presets */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm h-full">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Uji Cepat Chat Bot:</h3>
              <div className="space-y-2">
                <button
                  onClick={() => loadWaPreset("Apakah benar air rebusan bawang merah dan jahe bisa mengobati kanker payudara stadium 4?")}
                  className="w-full text-left p-3 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/20 bg-white rounded-xl text-xs text-slate-600 transition-all cursor-pointer"
                >
                  "Apakah benar air rebusan bawang merah..."
                </button>
                <button
                  onClick={() => loadWaPreset("https://posmetro.info/berita-subsidi-pangan-gratis-kemensos")}
                  className="w-full text-left p-3 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/20 bg-white rounded-xl text-xs text-slate-600 transition-all cursor-pointer"
                >
                  "https://posmetro.info/berita-subsidi-pangan..."
                </button>
                <button
                  onClick={() => loadWaPreset("Awas! Beredar video tsunami dahsyat melanda pantai Bali pagi tadi, seluruh wisatawan berlarian panik.")}
                  className="w-full text-left p-3 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/20 bg-white rounded-xl text-xs text-slate-600 transition-all cursor-pointer"
                >
                  "Awas! Beredar video tsunami dahsyat..."
                </button>
              </div>
            </div>

            {/* Mobile Chat View Mockup */}
            <div className="lg:col-span-2 bg-slate-100 rounded-3xl border-8 border-slate-800 shadow-2xl overflow-hidden flex flex-col min-h-[500px] max-w-md mx-auto w-full relative">
              
              {/* Chat Header (WhatsApp style) */}
              <div className="bg-[#075e54] text-white px-4 py-3.5 flex items-center justify-between shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-slate-200 text-[#075e54] flex items-center justify-center font-black text-lg">
                    SK
                  </div>
                  <div>
                    <div className="flex items-center space-x-1">
                      <span className="text-sm font-bold">SaringKonten Verified Bot</span>
                      <span className="h-3.5 w-3.5 bg-blue-500 rounded-full flex items-center justify-center text-white" style={{fontSize: '8px'}} title="Verified WhatsApp Account">
                        ✓
                      </span>
                    </div>
                    <span className="text-[10px] text-emerald-300 font-medium">Online (AI Asisten)</span>
                  </div>
                </div>
              </div>

              {/* Chat Screen Messages Container */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col bg-[#e5ddd5]" style={{ backgroundImage: "radial-gradient(#dfdcd6 10%, transparent 10%)", backgroundSize: "15px 15px" }}>
                
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] rounded-lg p-3 text-xs leading-normal shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#d9fdd3] self-end rounded-tr-none text-slate-800'
                        : 'bg-white self-start rounded-tl-none text-slate-800'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    <span className="text-[9px] text-slate-400 block text-right mt-1 font-mono">{msg.time}</span>
                  </div>
                ))}

                {isBotTyping && (
                  <div className="bg-white rounded-lg p-2.5 text-xs text-slate-500 self-start rounded-tl-none shadow-sm flex items-center space-x-2 animate-pulse">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-500 animate-spin" />
                    <span>SaringKonten Bot sedang memverifikasi...</span>
                  </div>
                )}

              </div>

              {/* Chat Input Footer */}
              <form onSubmit={handleWaSubmit} className="bg-[#f0f0f0] p-2 flex items-center space-x-2 shrink-0 border-t border-slate-200">
                <input
                  type="text"
                  value={waInput}
                  onChange={(e) => setWaInput(e.target.value)}
                  placeholder="Ketik berita atau kirim link..."
                  className="flex-1 bg-white rounded-full px-4 py-2 text-xs text-slate-800 focus:outline-none border border-slate-200"
                />
                <button
                  type="submit"
                  disabled={!waInput.trim() || isBotTyping}
                  className="h-9 w-9 rounded-full bg-[#128c7e] hover:bg-[#075e54] text-white flex items-center justify-center cursor-pointer transition-colors shrink-0 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>

            </div>

          </div>
        </div>

      )}

    </div>
  );
}
