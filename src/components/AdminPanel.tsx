import React, { useState } from "react";
import { Shield, ShieldAlert, BadgeAlert, Plus, Trash2, Check, RefreshCw, AlertTriangle, Users, BookOpen, Clock, PlayCircle } from "lucide-react";
import { BlacklistedDomain, ReportedContent, UserProfile, UserRole } from "../types";
import { initialBlacklist, initialReports } from "../lib/mockData";

export default function AdminPanel() {
  // Mock Data States
  const [blacklist, setBlacklist] = useState<BlacklistedDomain[]>(initialBlacklist);
  const [reports, setReports] = useState<ReportedContent[]>(initialReports);
  
  const [users, setUsers] = useState<Array<{ uid: string, email: string, role: UserRole, status: 'Active' | 'Suspended' }>>([
    { uid: "u1", email: "budi@gmail.com", role: "Free", status: "Active" },
    { uid: "u2", email: "susi@yahoo.com", role: "Premium", status: "Active" },
    { uid: "u3", email: "joko@outlook.com", role: "Enterprise", status: "Active" },
    { uid: "u4", email: "admin@saringkonten.id", role: "Admin", status: "Active" }
  ]);

  // Input states
  const [newDomain, setNewDomain] = useState('');
  const [newReason, setNewReason] = useState('');

  // Blacklist Management
  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomain.trim()) return;

    const domainName = newDomain.trim().toLowerCase().replace('www.', '').replace('http://', '').replace('https://', '');
    const entry: BlacklistedDomain = {
      id: Math.random().toString(),
      domain: domainName,
      reason: newReason.trim() || "Menyebarkan konten manipulatif secara berulang.",
      timestamp: new Date().toISOString().split('T')[0]
    };

    setBlacklist(prev => [entry, ...prev]);
    setNewDomain('');
    setNewReason('');
  };

  const handleRemoveDomain = (id: string) => {
    setBlacklist(prev => prev.filter(item => item.id !== id));
  };

  // Report Processing
  const handleUpdateReportStatus = (id: string, nextStatus: 'Baru' | 'Diproses' | 'Selesai') => {
    setReports(prev => prev.map(rep => rep.id === id ? { ...rep, status: nextStatus } : rep));
  };

  // User Administration
  const handleToggleSuspendUser = (uid: string) => {
    setUsers(prev => prev.map(u => {
      if (u.uid === uid) {
        return { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' };
      }
      return u;
    }));
  };

  const handleUserRoleChange = (uid: string, nextRole: UserRole) => {
    setUsers(prev => prev.map(u => u.uid === uid ? { ...u, role: nextRole } : u));
  };

  return (
    <div className="space-y-10 py-6">
      
      {/* Title */}
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-2xl font-bold text-slate-800">SaringKonten Admin Administration Console</h2>
        <p className="text-xs text-slate-400 mt-1">Kelola daftar hitam domain, proses aduan publik, dan administrasi status keanggotaan pengguna.</p>
      </div>

      {/* Admin Summary Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Aduan Publik Pending</span>
            <Clock className="h-5 w-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800">
            {reports.filter(r => r.status !== 'Selesai').length} Aduan
          </p>
          <p className="text-[10px] text-slate-400">Memerlukan moderasi manual segera</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Blacklist Domain</span>
            <ShieldAlert className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800">
            {blacklist.length} Situs
          </p>
          <p className="text-[10px] text-slate-400">Diblokir dari perayapan otomatis</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Total Lisensi Berlangganan</span>
            <Users className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800">
            {users.length} Akun
          </p>
          <p className="text-[10px] text-slate-400">Termasuk 1 Akun Operator Admin</p>
        </div>

      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 1. BLACKLIST DOMAIN MANAGER */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-sm">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="h-5 w-5 text-red-500" />
              <h3 className="font-display text-base font-bold text-slate-800">Daftar Hitam Domain Berita Palsu</h3>
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Database Lokal</span>
          </div>

          {/* Add Form */}
          <form onSubmit={handleAddDomain} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
            <p className="text-[11px] font-semibold text-slate-600">Tambah Domain Blacklist Baru:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="domainku.info"
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                className="px-3 py-2 bg-white rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Alasan pemblokiran..."
                value={newReason}
                onChange={(e) => setNewReason(e.target.value)}
                className="px-3 py-2 bg-white rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold cursor-pointer transition-colors flex items-center justify-center gap-1"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Masukkan ke Daftar Hitam</span>
            </button>
          </form>

          {/* Table list of domains */}
          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
            {blacklist.map((item) => (
              <div
                key={item.id}
                className="p-3 border border-slate-50 bg-slate-50/10 rounded-xl flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold font-mono text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                    {item.domain}
                  </span>
                  <p className="text-[10px] text-slate-500">{item.reason}</p>
                  <p className="text-[9px] text-slate-400">Ditambahkan: {item.timestamp}</p>
                </div>

                <button
                  onClick={() => handleRemoveDomain(item.id)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
                  title="Hapus dari Blacklist"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

        </div>

        {/* 2. USER REPORTS MANAGER */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-sm">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BadgeAlert className="h-5 w-5 text-yellow-500" />
              <h3 className="font-display text-base font-bold text-slate-800">Aduan Publik & Konten Mencurigakan</h3>
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Moderasi Komunitas</span>
          </div>

          <div className="space-y-3 max-h-[440px] overflow-y-auto pr-2">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="p-4 border border-slate-100 rounded-xl space-y-3"
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 font-bold">{rep.userEmail}</span>
                    <p className="text-xs text-slate-600 italic">"{rep.content}"</p>
                  </div>
                  
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase border ${
                    rep.status === 'Baru'
                      ? 'bg-red-50 border-red-100 text-red-700'
                      : rep.status === 'Diproses'
                        ? 'bg-yellow-50 border-yellow-100 text-yellow-700'
                        : 'bg-emerald-50 border-emerald-100 text-emerald-700'
                  }`}>
                    {rep.status}
                  </span>
                </div>

                <div className="flex justify-end gap-1.5 pt-1 border-t border-slate-100">
                  {rep.status === 'Baru' && (
                    <button
                      onClick={() => handleUpdateReportStatus(rep.id, 'Diproses')}
                      className="px-2.5 py-1 bg-yellow-50 border border-yellow-100 hover:bg-yellow-100 rounded text-[10px] font-semibold text-yellow-700 cursor-pointer transition-colors"
                    >
                      Proses Aduan
                    </button>
                  )}
                  {rep.status !== 'Selesai' && (
                    <button
                      onClick={() => handleUpdateReportStatus(rep.id, 'Selesai')}
                      className="px-2.5 py-1 bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 rounded text-[10px] font-semibold text-emerald-700 cursor-pointer transition-colors"
                    >
                      Tandai Selesai
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* 3. USER MANAGEMENT PANEL */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm max-w-5xl mx-auto">
        <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-blue-600" />
            <h3 className="font-display text-base font-bold text-slate-800">Daftar & Lisensi Anggota Terdaftar</h3>
          </div>
          <span className="text-[10px] text-slate-400 font-bold uppercase">Database Sensus</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase font-semibold">
                <th className="py-2.5 px-3">Email Pengguna</th>
                <th className="py-2.5 px-3">Lisensi Aktif</th>
                <th className="py-2.5 px-3">Status Sistem</th>
                <th className="py-2.5 px-3 text-right">Moderasi Lisensi</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.uid} className="border-b border-slate-50 hover:bg-slate-50/30 text-xs">
                  <td className="py-3 px-3 font-medium text-slate-700">{user.email}</td>
                  <td className="py-3 px-3">
                    <select
                      value={user.role}
                      onChange={(e) => handleUserRoleChange(user.uid, e.target.value as UserRole)}
                      className="px-2 py-1 bg-slate-50 border border-slate-200 rounded font-semibold text-slate-600 focus:outline-none"
                    >
                      <option value="Free">Free</option>
                      <option value="Premium">Premium</option>
                      <option value="Enterprise">Enterprise</option>
                      <option value="Admin">Admin (Full Control)</option>
                    </select>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded ${
                      user.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {user.status === 'Active' ? 'Aktif' : 'Ditangguhkan'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => handleToggleSuspendUser(user.uid)}
                      className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                        user.status === 'Active'
                          ? 'bg-red-50 border border-red-100 text-red-600 hover:bg-red-100'
                          : 'bg-emerald-50 border border-emerald-100 text-emerald-600 hover:bg-emerald-100'
                      }`}
                    >
                      {user.status === 'Active' ? 'Suspend Akun' : 'Aktifkan Akun'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
