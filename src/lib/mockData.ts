import { AnalysisResult, BlacklistedDomain, ReportedContent } from "../types";

export const initialStats = {
  totalAnalyses: 142580,
  hoaxesBlocked: 34912,
  activeUsers: 8412,
  accuracyRate: 98.4
};

export const defaultTestimonials = [
  {
    id: "t1",
    name: "Ahmad Fauzi",
    role: "Guru SMA, Jakarta",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    content: "SaringKonten sangat membantu saya memverifikasi berita yang beredar di grup WhatsApp keluarga sebelum menyebar luas. Penjelasannya sangat lengkap!"
  },
  {
    id: "t2",
    name: "Siti Rahmawati",
    role: "Ibu Rumah Tangga, Bandung",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    content: "Sekarang kalau dapet broadcast kesehatan yang aneh-aneh, tinggal saya copy ke SaringKonten. Sangat menenangkan pikiran karena hasilnya cepat keluar."
  },
  {
    id: "t3",
    name: "Rian Prasetya",
    role: "Jurnalis Independen",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    content: "Deteksi AI-generated kontennya sangat akurat. Ini adalah tools yang wajib dimiliki oleh semua orang di era banjir informasi digital seperti sekarang."
  }
];

export const initialBlacklist: BlacklistedDomain[] = [
  { id: "1", domain: "posmetro.info", reason: "Sering membagikan konten provokatif tanpa sumber berita primer.", timestamp: "2026-05-12" },
  { id: "2", domain: "portal-islam.id", reason: "Menyebarkan hoaks keagamaan dan politik bernada SARA.", timestamp: "2026-05-20" },
  { id: "3", domain: "obor-rakyat.com", reason: "Penerbit gelap penyebar hoaks kampanye hitam.", timestamp: "2026-06-01" },
  { id: "4", domain: "beritafitnah.id", reason: "Domain sindikat pembuat disinformasi berbayar.", timestamp: "2026-06-15" }
];

export const initialReports: ReportedContent[] = [
  {
    id: "rep1",
    userId: "user123",
    userEmail: "budi@gmail.com",
    content: "Air rebusan bawang merah diklaim bisa menyembuhkan Covid-19 varian baru dalam 2 jam saja.",
    status: "Baru",
    timestamp: "2026-06-24T10:15:00Z"
  },
  {
    id: "rep2",
    userId: "user456",
    userEmail: "susi@yahoo.com",
    content: "Video helikopter jatuh di Danau Toba kemarin siang, menelan puluhan korban jiwa.",
    status: "Diproses",
    timestamp: "2026-06-23T14:30:00Z"
  },
  {
    id: "rep3",
    userId: "user789",
    userEmail: "joko@outlook.com",
    content: "Link pendaftaran subsidi pulsa gratis 500rb dari Kementerian Sosial RI di s.id/kemensos-pulsa",
    status: "Selesai",
    timestamp: "2026-06-22T08:00:00Z"
  }
];

export const mockAnalyses: AnalysisResult[] = [
  {
    id: "mock1",
    userId: "mock-user",
    type: "text",
    inputData: "Beredar kabar di grup WA bahwa mulai besok pagi pemerintah akan membagikan bantuan pangan non-tunai sebesar 1 juta rupiah per kepala keluarga lewat link pendaftaran online berikut.",
    timestamp: "2026-06-24T18:30:00Z",
    credibilityScore: 12,
    verdict: "Hoaks",
    summary: "Konten ini terbukti hoaks modus phishing. Tautan pendaftaran yang disebarkan bukan berasal dari domain resmi Kemensos (.go.id) melainkan situs palsu yang dirancang untuk mencuri data pribadi pengguna.",
    claims: [
      {
        claim: "Pemerintah membagikan bantuan 1 juta rupiah per KK besok pagi",
        status: "Salah",
        explanation: "Tidak ada pengumuman resmi dari Kementerian Sosial maupun Kementerian Keuangan terkait bantuan tunai darurat sebesar 1 juta per KK secara instan."
      },
      {
        claim: "Tautan pendaftaran online adalah jalur resmi pembagian bantuan",
        status: "Salah",
        explanation: "Kemensos hanya melakukan verifikasi bantuan melalui pendataan DTKS oleh dinas sosial setempat, tidak menggunakan kuesioner online di blog gratisan."
      }
    ],
    aiGenerated: {
      score: 15,
      isAI: false,
      indicators: ["Teks ditulis manual menggunakan gaya bahasa bombastis khas broadcast berantai."]
    },
    sources: [
      {
        title: "Kementerian Sosial RI",
        url: "https://kemensos.go.id",
        trustLevel: "Tinggi"
      },
      {
        title: "TurnBackHoax Indonesia",
        url: "https://turnbackhoax.id",
        trustLevel: "Tinggi"
      }
    ],
    recommendation: "Jangan Bagikan"
  },
  {
    id: "mock2",
    userId: "mock-user",
    type: "url",
    inputData: "https://tekno.kompas.com/read/2026/06/perkembangan-terkini-generative-ai",
    timestamp: "2026-06-23T11:20:00Z",
    credibilityScore: 96,
    verdict: "Aman",
    summary: "Artikel ini merupakan rilis berita resmi dari media arus utama terverifikasi Dewan Pers (Kompas.com) mengenai perkembangan teknologi AI generatif di pertengahan tahun 2026. Data yang disajikan faktual dan narasumber kredibel.",
    claims: [
      {
        claim: "Adopsi AI generatif di korporasi Asia Tenggara meningkat 40% tahun ini",
        status: "Benar",
        explanation: "Didukung data laporan McKinsey Asia Tenggara Q2 2026 yang diwawancarai secara sah."
      }
    ],
    aiGenerated: {
      score: 8,
      isAI: false,
      indicators: ["Gaya penulisan jurnalistik standar dengan kutipan terverifikasi."]
    },
    sources: [
      {
        title: "Kompas Tekno",
        url: "https://tekno.kompas.com",
        trustLevel: "Tinggi"
      },
      {
        title: "Laporan Riset McKinsey Southeast Asia 2026",
        url: "https://mckinsey.com",
        trustLevel: "Tinggi"
      }
    ],
    recommendation: "Aman untuk Dibagikan"
  }
];
