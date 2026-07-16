export type UserRole = 'Guest' | 'Free' | 'Premium' | 'Enterprise' | 'Admin';

export interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
  analysesCount: number;
  analysesLimit: number;
  apiKey?: string;
  createdAt: string;
}

export interface ClaimVerification {
  claim: string;
  status: 'Benar' | 'Salah' | 'Meragukan';
  explanation: string;
}

export interface AIGeneratedDetails {
  score: number; // 0 - 100
  isAI: boolean;
  indicators: string[];
}

export interface SourceReference {
  title: string;
  url: string;
  trustLevel: 'Tinggi' | 'Sedang' | 'Rendah';
}

export interface AnalysisResult {
  id: string;
  userId: string;
  type: 'text' | 'url' | 'image' | 'video';
  inputData: string; // The text, url, or image base64/placeholder
  mediaName?: string; // If image/video, the filename
  timestamp: string;
  credibilityScore: number; // 0 - 100
  verdict: 'Aman' | 'Mencurigakan' | 'Hoaks';
  summary: string;
  claims: ClaimVerification[];
  aiGenerated: AIGeneratedDetails;
  sources: SourceReference[];
  recommendation: 'Jangan Bagikan' | 'Verifikasi Ulang' | 'Aman untuk Dibagikan';
}

export interface BlacklistedDomain {
  id: string;
  domain: string;
  reason: string;
  timestamp: string;
}

export interface ReportedContent {
  id: string;
  userId: string;
  userEmail: string;
  content: string;
  status: 'Baru' | 'Diproses' | 'Selesai';
  timestamp: string;
}
