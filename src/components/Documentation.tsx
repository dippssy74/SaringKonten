import React, { useState } from "react";
import { BookOpen, Key, Terminal, FileText, Shield, Code, CheckCircle, HelpCircle, ArrowRight, Clipboard, Check } from "lucide-react";

export default function Documentation() {
  const [activeDocTab, setActiveDocTab] = useState<'user' | 'dev' | 'api' | 'privacy'>('user');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const curlCode = `curl -X POST "https://saringkonten.id/api/v1/analyze/text" \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: sk_live_yourapikeyhere" \\
  -d '{
    "content": "Beredar pesan BC bahwa minum air garam hangat bisa membunuh virus dalam tenggorokan."
  }'`;

  const nodeCode = `import { GoogleGenAI } from "@google/genai";

// Menggunakan API SaringKonten langsung via SDK
const res = await fetch("https://saringkonten.id/api/v1/analyze/text", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "sk_live_yourapikeyhere"
  },
  body: JSON.stringify({
    content: "Beredar info subsidi kuota gratis 100GB dari Kemenkominfo..."
  })
});

const data = await res.json();
console.log(\`Verdict: \${data.verdict} (Score: \${data.credibilityScore}%)\`);`;

  const pythonCode = `import requests

url = "https://saringkonten.id/api/v1/analyze/text"
headers = {
    "Content-Type": "application/json",
    "x-api-key": "sk_live_yourapikeyhere"
}
payload = {
    "content": "Beredar pesan BC bahwa minum air garam hangat bisa membunuh virus dalam tenggorokan."
}

response = requests.post(url, json=payload, headers=headers)
data = response.json()
print(f"Verdict: {data['verdict']} ({data['credibilityScore']}%)")`;

  return (
    <div className="space-y-8 py-6 max-w-5xl mx-auto">
      
      {/* Title Header */}
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-2xl font-bold text-slate-800">Pusat Panduan & Dokumentasi API SaringKonten</h2>
        <p className="text-xs text-slate-400 mt-1">
          Pelajari cara menggunakan portal verifikasi SaringKonten, integrasi API Kunci Premium, dan ketentuan privasi data nasional UU PDP.
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="flex border-b border-slate-100 bg-slate-50/50 rounded-xl p-1 max-w-2xl mx-auto">
        <button
          onClick={() => setActiveDocTab('user')}
          className={`flex-1 flex items-center justify-center space-x-1.5 py-2.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            activeDocTab === 'user' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Panduan Pengguna</span>
        </button>

        <button
          onClick={() => setActiveDocTab('dev')}
          className={`flex-1 flex items-center justify-center space-x-1.5 py-2.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            activeDocTab === 'dev' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Code className="h-3.5 w-3.5" />
          <span>Integrasi Developer</span>
        </button>

        <button
          onClick={() => setActiveDocTab('api')}
          className={`flex-1 flex items-center justify-center space-x-1.5 py-2.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            activeDocTab === 'api' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>Spesifikasi OpenAPI</span>
        </button>

        <button
          onClick={() => setActiveDocTab('privacy')}
          className={`flex-1 flex items-center justify-center space-x-1.5 py-2.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            activeDocTab === 'privacy' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Shield className="h-3.5 w-3.5" />
          <span>Kebijakan Privasi & UU PDP</span>
        </button>
      </div>

      {/* Doc Tab Renderings */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm">
        
        {/* 1. USER GUIDE */}
        {activeDocTab === 'user' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-display text-lg font-bold text-slate-800">Panduan Pengguna Cek Fakta (Masyarakat Sipil)</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                SaringKonten didesain agar mudah diakses oleh seluruh lapisan masyarakat Indonesia dalam menangkal penyebaran disinformasi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider">Langkah 1: Masukkan Klaim / Berita</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tempelkan salinan pesan berantai dari grup WhatsApp, Twitter, atau ketikkan desas-desus yang Anda dengar ke dalam kotak input di Beranda. Sistem AI akan secara otomatis memisahkan klaim utama dan membandingkannya dengan database berita nasional kredibel.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider">Langkah 2: Verifikasi Gambar & Deepfake</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Gunakan menu <strong>Gambar & Video (Deepfake)</strong> untuk mengunggah screenshot poster informasi ganjil atau wajah tokoh publik yang mencurigakan. Detektor vision kami akan memindai inkonsistensi piksel, pencahayaan wajah ganjil, dan metadata rekayasa kecerdasan buatan.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider">Langkah 3: Membaca Hasil & Verdict</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Setiap hasil verifikasi menghasilkan skor persentase kredibilitas:
                  <br />• <strong>Aman (75%-100%):</strong> Informasi valid dan dapat dibagikan.
                  <br />• <strong>Mencurigakan (40%-74%):</strong> Ada bias/clickbait ekstrem, butuh verifikasi.
                  <br />• <strong>Hoaks (0%-39%):</strong> Terbukti palsu atau buatan AI manipulatif. Jangan menyebarkannya!
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider">Langkah 4: Melaporkan Konten Baru</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Jika hasil saringan meleset atau Anda menemukan hoaks jenis baru yang belum terdeteksi, silakan laporkan langsung melalui tombol <strong>Laporkan Hoaks</strong> di halaman hasil verifikasi agar segera ditinjau oleh tim admin operator.
                </p>
              </div>
            </div>

            <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex items-start gap-3 mt-4">
              <HelpCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-blue-800">Ingin melakukan verifikasi otomatis saat browsing?</h4>
                <p className="text-xs text-blue-700 leading-relaxed mt-0.5">
                  Buka tab <strong>Ekstensi Chrome</strong> atau simulasikan bot otomatis di tab <strong>WhatsApp Bot</strong> untuk mendapatkan asisten cek fakta 24 jam non-stop.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. DEVELOPER INTEGRATION */}
        {activeDocTab === 'dev' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-display text-lg font-bold text-slate-800">Panduan Integrasi Developer (Saring API)</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Gunakan Kunci Akses API (Token sk_live) untuk menghubungkan aplikasi Anda, bot telegram internal, atau CMS portal pers ke detektor hoax nasional SaringKonten.
              </p>
            </div>

            <div className="space-y-4">
              {/* Token requirements */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                <Key className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-700">Persyaratan Akses API:</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    Anda wajib memiliki akun <strong>Enterprise</strong> untuk menghasilkan Kunci API. Kunci API harus dikirimkan dalam header HTTP <code className="bg-white border border-slate-200 px-1 rounded text-red-600 font-mono text-[10px]">x-api-key</code> untuk setiap request.
                  </p>
                </div>
              </div>

              {/* Code Examples */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-600">Request via cURL:</span>
                    <button
                      onClick={() => handleCopy(curlCode, 'curl')}
                      className="text-[10px] text-blue-600 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      {copiedText === 'curl' ? <Check className="h-3 w-3" /> : <Clipboard className="h-3 w-3" />}
                      <span>{copiedText === 'curl' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                  <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed">
                    {curlCode}
                  </pre>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-600">Request via NodeJS (JavaScript/TypeScript):</span>
                    <button
                      onClick={() => handleCopy(nodeCode, 'node')}
                      className="text-[10px] text-blue-600 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      {copiedText === 'node' ? <Check className="h-3 w-3" /> : <Clipboard className="h-3 w-3" />}
                      <span>{copiedText === 'node' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                  <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed">
                    {nodeCode}
                  </pre>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-600">Request via Python:</span>
                    <button
                      onClick={() => handleCopy(pythonCode, 'python')}
                      className="text-[10px] text-blue-600 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      {copiedText === 'python' ? <Check className="h-3 w-3" /> : <Clipboard className="h-3 w-3" />}
                      <span>{copiedText === 'python' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                  <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed">
                    {pythonCode}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. OPENAPI / SWAGGER SPECS */}
        {activeDocTab === 'api' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-display text-lg font-bold text-slate-800">Spesifikasi OpenAPI v3.0 (Interactive Referensi)</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Dokumentasi API Terstruktur SaringKonten untuk pembuat platform. Seluruh parameter pengiriman data dirangkum di bawah ini.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              
              {/* Endpoint 1 */}
              <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 bg-emerald-600 text-white rounded text-[10px] font-black uppercase">POST</span>
                    <code className="text-xs font-mono font-bold text-slate-800">/api/v1/analyze/text</code>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Verifikasi Teks</span>
                </div>
                <div className="p-4 space-y-3">
                  <p className="text-xs text-slate-600">Menganalisis teks tertulis untuk mendeteksi disinformasi, sentimen SARA berbahaya, atau hoax.</p>
                  
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-slate-700">Body Params (JSON):</p>
                    <code className="block p-2 bg-slate-50 border border-slate-100 rounded font-mono text-[11px] text-blue-600">
                      {"{ \"content\": \"teks yang akan dianalisis\", \"userId\": \"opsional_id\" }"}
                    </code>
                  </div>
                </div>
              </div>

              {/* Endpoint 2 */}
              <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 bg-emerald-600 text-white rounded text-[10px] font-black uppercase">POST</span>
                    <code className="text-xs font-mono font-bold text-slate-800">/api/v1/analyze/image</code>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Deteksi Deepfake Gambar</span>
                </div>
                <div className="p-4 space-y-3">
                  <p className="text-xs text-slate-600">Mengirimkan file gambar ter-encode Base64 ke asisten vision Gemini untuk dipindai kejanggalannya.</p>
                  
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-slate-700">Body Params (JSON):</p>
                    <code className="block p-2 bg-slate-50 border border-slate-100 rounded font-mono text-[11px] text-blue-600">
                      {"{ \"content\": \"data:image/jpeg;base64,...\", \"mediaName\": \"poster_hoax.jpg\" }"}
                    </code>
                  </div>
                </div>
              </div>

              {/* Endpoint 3 */}
              <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 bg-blue-600 text-white rounded text-[10px] font-black uppercase">GET</span>
                    <code className="text-xs font-mono font-bold text-slate-800">/api/v1/history</code>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Riwayat Publik</span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-slate-600">Mengambil daftar riwayat saringan konten publik terbaru yang dikonfirmasi oleh sistem AI.</p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4. PRIVACY POLICY & UU PDP */}
        {activeDocTab === 'privacy' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-display text-lg font-bold text-slate-800">Pernyataan Kepatuhan Regulasi UU PDP & Privasi Data</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Kami berkomitmen menjaga kedaulatan data digital Indonesia sesuai amanat Undang-Undang Perlindungan Data Pribadi (UU PDP).
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="border-l-4 border-emerald-500 pl-4 py-1 space-y-1.5">
                <h4 className="text-xs font-bold text-slate-800">Kepatuhan UU No. 27 Tahun 2022 (UU PDP):</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Semua tulisan, dokumen, gambar, atau tautan yang diunggah oleh masyarakat melalui portal SaringKonten murni digunakan untuk tujuan verifikasi keaslian berita seketika (real-time fact checking). Kami tidak menyimpan data pengenal personal terasosiasi tanpa enkripsi berlapis.
                </p>
              </div>

              <div className="border-l-4 border-emerald-500 pl-4 py-1 space-y-1.5">
                <h4 className="text-xs font-bold text-slate-800">Jaminan Keamanan AI Tanpa Pelatihan (Anti-Data Mining):</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Kami secara tegas menjamin bahwa <strong>setiap teks, gambar unggahan, ataupun konten media pengguna TIDAK AKAN PERNAH dipanen atau dijadikan bahan pelatihan (training data)</strong> model AI pihak ketiga tanpa persetujuan tertulis eksplisit. Privasi Anda adalah kedaulatan kami.
                </p>
              </div>

              <div className="border-l-4 border-emerald-500 pl-4 py-1 space-y-1.5">
                <h4 className="text-xs font-bold text-slate-800">Hak Penghapusan Data (Right to Erasure):</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sesuai ketentuan UU PDP, setiap pengguna yang terdaftar berhak meminta penghapusan permanen atas seluruh jejak riwayat verifikasi yang pernah mereka jalankan di platform kami melalui menu Akun dalam Dashboard Saya.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span>SaringKonten Legal Office • Jakarta, Indonesia</span>
              <span>Versi Kebijakan: 1.0.2-2026</span>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
