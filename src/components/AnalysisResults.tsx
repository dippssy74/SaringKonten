import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, AlertTriangle, XCircle, Share2, Copy, Send, Check, HeartCrack, HelpCircle, FileText, Globe, AlertCircle } from "lucide-react";
import { AnalysisResult } from "../types";

interface AnalysisResultsProps {
  result: AnalysisResult;
  onBack: () => void;
  onReport: (content: string) => void;
}

export default function AnalysisResults({
  result,
  onBack,
  onReport
}: AnalysisResultsProps) {
  const [copied, setCopied] = useState(false);
  const [reported, setReported] = useState(false);

  const getVerdictTheme = (verdict: 'Aman' | 'Mencurigakan' | 'Hoaks') => {
    switch (verdict) {
      case 'Aman':
        return {
          bg: 'bg-emerald-50/50',
          border: 'border-emerald-100',
          text: 'text-emerald-700',
          darkBg: 'bg-emerald-600',
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          icon: <CheckCircle2 className="h-6 w-6 text-emerald-500" />,
          desc: 'Konten ini terverifikasi aman dan dapat dibagikan dengan percaya diri.'
        };
      case 'Mencurigakan':
        return {
          bg: 'bg-yellow-50/50',
          border: 'border-yellow-100',
          text: 'text-yellow-700',
          darkBg: 'bg-yellow-500',
          badge: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          icon: <AlertTriangle className="h-6 w-6 text-yellow-500" />,
          desc: 'Konten memiliki indikasi manipulasi, bias, atau berasal dari sumber meragukan. Lakukan verifikasi ulang.'
        };
      case 'Hoaks':
        return {
          bg: 'bg-red-50/50',
          border: 'border-red-100',
          text: 'text-red-700',
          darkBg: 'bg-red-600',
          badge: 'bg-red-100 text-red-800 border-red-200',
          icon: <XCircle className="h-6 w-6 text-red-500" />,
          desc: 'Konten ini terbukti palsu atau menyebarkan hoaks. JANGAN bagikan ke media sosial atau grup obrolan.'
        };
    }
  };

  const theme = getVerdictTheme(result.verdict);

  // Circular progress calculations
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.credibilityScore / 100) * circumference;

  // Generate share message
  const getShareText = () => {
    return `[SARINGKONTEN FACT CHECK]
Kredibilitas: ${result.credibilityScore}% (${result.verdict})
Konten: "${result.inputData.substring(0, 80)}..."
Rekomendasi: ${result.recommendation}

Baca laporan verifikasi AI SaringKonten selengkapnya di: ${window.location.href}`;
  };

  const handleCopyShare = () => {
    navigator.clipboard.writeText(getShareText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const encodedText = encodeURIComponent(getShareText());
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`, '_blank');
  };

  const handleTwitterShare = () => {
    const encodedText = encodeURIComponent(getShareText());
    window.open(`https://twitter.com/intent/tweet?text=${encodedText}`, '_blank');
  };

  const submitReport = () => {
    onReport(result.inputData);
    setReported(true);
    setTimeout(() => setReported(false), 3000);
  };

  return (
    <div className="space-y-8 py-4 max-w-4xl mx-auto">
      
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer group"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        <span>Kembali ke Beranda</span>
      </button>

      {/* Main Verdict Board */}
      <div className={`rounded-2xl border ${theme.border} ${theme.bg} p-6 sm:p-8 shadow-sm`}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center">
              {theme.icon}
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${theme.badge}`}>
                  VERDIK: {result.verdict}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  ID: {result.id}
                </span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 leading-tight">
                Kredibilitas Konten: {result.credibilityScore}%
              </h2>
              <p className="text-slate-500 text-sm max-w-md">
                {theme.desc}
              </p>
            </div>
          </div>

          {/* Circle Gauge Meter */}
          <div className="relative h-28 w-28 flex items-center justify-center bg-white rounded-full shadow-md shadow-slate-100">
            <svg className="absolute transform -rotate-90" width="100" height="100">
              <circle
                className="text-slate-100"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="50"
                cy="50"
              />
              <circle
                className={result.verdict === 'Aman' ? 'text-emerald-500' : result.verdict === 'Mencurigakan' ? 'text-yellow-500' : 'text-red-500'}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="50"
                cy="50"
              />
            </svg>
            <div className="text-center">
              <span className="text-xl font-black text-slate-800 leading-none">
                {result.credibilityScore}%
              </span>
              <p className="text-[9px] text-slate-400 font-bold uppercase mt-0.5">Skor</p>
            </div>
          </div>

        </div>
      </div>

      {/* Primary Summary & Recommendation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Why this Verdict? */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <FileText className="h-5 w-5 text-blue-600" />
            <h3 className="font-display text-base font-bold text-slate-800">Ringkasan Temuan Cek Fakta</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed font-sans whitespace-pre-line">
            {result.summary}
          </p>
        </div>

        {/* Action Recommendation */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between space-y-4 shadow-sm">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <AlertCircle className="h-5 w-5 text-blue-600" />
              <h3 className="font-display text-base font-bold text-slate-800">Rekomendasi Aksi</h3>
            </div>
            
            <div className="space-y-2">
              <div className="text-xs text-slate-400 font-bold uppercase">Langkah Tindakan:</div>
              <div className={`p-3 rounded-xl border font-bold text-sm text-center ${
                result.recommendation === 'Aman untuk Dibagikan'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
                  : result.recommendation === 'Verifikasi Ulang'
                    ? 'bg-yellow-50 text-yellow-800 border-yellow-100'
                    : 'bg-red-50 text-red-800 border-red-100'
              }`}>
                {result.recommendation}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] text-slate-400 leading-tight">
              Aksi pencegahan Anda sangat membantu melindungi ekosistem informasi digital Indonesia.
            </p>
            <div className="grid grid-cols-3 gap-1">
              <button 
                onClick={handleWhatsAppShare}
                className="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold text-center cursor-pointer transition-colors"
              >
                WA
              </button>
              <button 
                onClick={handleTwitterShare}
                className="p-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold text-center cursor-pointer transition-colors"
              >
                Twitter
              </button>
              <button 
                onClick={handleCopyShare}
                className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Selesai' : 'Salin'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Key Claims & Individual Verification */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="h-5 w-5 text-blue-600" />
            <h3 className="font-display text-base font-bold text-slate-800">Daftar Klaim & Status Kebenaran</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Diekstrak: {result.claims.length} klaim</span>
        </div>

        <div className="space-y-4">
          {result.claims.map((claim, index) => (
            <div key={index} className="p-4 rounded-xl border border-slate-50 bg-slate-50/20 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">KLAIM {index + 1}</span>
                  <p className="text-sm font-semibold text-slate-800">{claim.claim}</p>
                </div>
                
                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 ${
                  claim.status === 'Benar'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                    : claim.status === 'Salah'
                      ? 'bg-red-50 text-red-700 border border-red-100'
                      : 'bg-yellow-50 text-yellow-700 border border-yellow-100'
                }`}>
                  {claim.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-sans leading-relaxed pl-1 border-l-2 border-slate-200">
                {claim.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* AI-Generated & Deepfake Indicators */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
          <HeartCrack className="h-5 w-5 text-blue-600" />
          <h3 className="font-display text-base font-bold text-slate-800">Analisis Rekayasa AI (AI-Generated / Deepfake)</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          
          <div className="p-4 rounded-xl border border-slate-50 bg-slate-50/50 text-center space-y-1">
            <span className="text-xs text-slate-400 font-medium">Probabilitas Buatan AI</span>
            <div className="text-3xl font-black text-slate-800">{result.aiGenerated.score}%</div>
            <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
              result.aiGenerated.isAI ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
            }`}>
              {result.aiGenerated.isAI ? "Tinggi Terindikasi AI" : "Rendah Indikasi AI"}
            </span>
          </div>

          <div className="md:col-span-2 space-y-2">
            <div className="text-xs text-slate-400 font-bold uppercase">Indikator Forensik Digital:</div>
            {result.aiGenerated.indicators.length > 0 ? (
              <ul className="space-y-1.5 list-disc pl-4 text-xs text-slate-500 leading-relaxed">
                {result.aiGenerated.indicators.map((ind, i) => (
                  <li key={i}>{ind}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-400 italic">Tidak ada anomali atau tanda-tanda khusus generative AI yang terdeteksi pada konten.</p>
            )}
          </div>

        </div>
      </div>

      {/* Source References */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Globe className="h-5 w-5 text-blue-600" />
          <h3 className="font-display text-base font-bold text-slate-800">Sumber Informasi & Rujukan Kredibel</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {result.sources.map((source, i) => (
            <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50/10 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="text-xs font-bold text-slate-800 truncate">{source.title}</h4>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                    source.trustLevel === 'Tinggi'
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      : source.trustLevel === 'Sedang'
                        ? 'bg-yellow-50 text-yellow-600 border border-yellow-100'
                        : 'bg-red-50 text-red-600 border border-red-100'
                  }`}>
                    Kepercayaan: {source.trustLevel}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 truncate">{source.url}</p>
              </div>
              
              <a
                href={source.url.startsWith('http') ? source.url : `https://${source.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Buka Sumber Rujukan</span>
                <Send className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Disinformasi Baru / Report Button */}
      <div className="rounded-xl border border-dashed border-red-200 bg-red-50/20 p-5 text-center space-y-3">
        <div>
          <h4 className="text-sm font-bold text-slate-800">Ada informasi salah lainnya dalam berita ini?</h4>
          <p className="text-xs text-slate-400 mt-1">
            Laporkan klaim ini secara manual kepada relawan MAFINDO / komite pengawas kami untuk pelacakan mendalam.
          </p>
        </div>
        <button
          onClick={submitReport}
          disabled={reported}
          className={`inline-flex items-center space-x-2 rounded-lg px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
            reported 
              ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
              : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-100'
          }`}
        >
          {reported ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Berhasil Dilaporkan</span>
            </>
          ) : (
            <>
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Laporkan sebagai Sindikat Hoaks Baru</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
