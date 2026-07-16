import React, { useState } from "react";
import { ShieldCheck, User, LogOut, ChevronDown, Menu, X, Award, Key, Sun, Moon, Globe, Languages } from "lucide-react";
import { UserProfile } from "../types";

interface NavbarProps {
  userProfile: UserProfile | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLoginClick: () => void;
  onLogout: () => void;
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
}

export default function Navbar({
  userProfile,
  activeTab,
  setActiveTab,
  onLoginClick,
  onLogout,
  language,
  setLanguage,
  isDarkMode,
  setIsDarkMode
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const idMenu = [
    { id: "home", label: "Beranda" },
    { id: "dashboard", label: "Dashboard" },
    { id: "extension", label: "Ekstensi Chrome" },
    { id: "whatsapp", label: "WhatsApp Bot" },
    { id: "docs", label: "API & Panduan" },
    { id: "testing", label: "Simulasi Pengujian" },
    { id: "admin", label: "Admin Panel" }
  ];

  const enMenu = [
    { id: "home", label: "Home" },
    { id: "dashboard", label: "Dashboard" },
    { id: "extension", label: "Chrome Extension" },
    { id: "whatsapp", label: "WhatsApp Bot" },
    { id: "docs", label: "API & Guides" },
    { id: "testing", label: "Testing Suite" },
    { id: "admin", label: "Admin Panel" }
  ];

  const menuItems = language === 'id' ? idMenu : enMenu;

  return (
    <nav className={`sticky top-0 z-50 border-b transition-all duration-200 ${
      isDarkMode 
        ? "border-slate-800 bg-slate-900/90 text-slate-100" 
        : "border-slate-100 bg-white/90 text-slate-800"
    } backdrop-blur-md`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab("home")}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-200">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight">
                Saring<span className="text-blue-500">Konten</span>
              </span>
              <p className={`text-[9px] font-mono tracking-wider uppercase ${isDarkMode ? "text-slate-400" : "text-slate-400"}`}>
                {language === 'id' ? 'Verifikator AI' : 'AI Verifier'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex space-x-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id || (item.id === "home" && activeTab === "results");
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? isDarkMode 
                        ? "bg-slate-800 text-blue-400" 
                        : "bg-blue-50 text-blue-600"
                      : isDarkMode 
                        ? "text-slate-300 hover:bg-slate-800 hover:text-white" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Utility Buttons & User Section */}
          <div className="flex items-center space-x-3 shrink-0">
            
            {/* Language Toggle */}
            <div className={`flex items-center rounded-lg border p-0.5 ${
              isDarkMode ? "border-slate-800 bg-slate-800" : "border-slate-200 bg-slate-50"
            }`}>
              <button
                onClick={() => setLanguage('id')}
                className={`px-1.5 py-1 rounded text-[10px] font-extrabold transition-all cursor-pointer ${
                  language === 'id' 
                    ? "bg-blue-600 text-white shadow-sm" 
                    : isDarkMode ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                ID
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-1 rounded text-[10px] font-extrabold transition-all cursor-pointer ${
                  language === 'en' 
                    ? "bg-blue-600 text-white shadow-sm" 
                    : isDarkMode ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                EN
              </button>
            </div>

            {/* Dark/Light Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isDarkMode 
                  ? "border-slate-800 bg-slate-800 text-yellow-400 hover:bg-slate-700" 
                  : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
              title={language === 'id' ? 'Ganti Tema' : 'Toggle Theme'}
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* User Section */}
            <div className="hidden md:block">
              {userProfile ? (
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex items-center space-x-2 p-1 rounded-full hover:bg-opacity-80 transition-colors cursor-pointer border ${
                      isDarkMode ? "border-slate-800 bg-slate-800" : "border-slate-100 bg-slate-50"
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white font-semibold text-xs uppercase">
                      {userProfile.email[0]}
                    </div>
                    <div className="text-left hidden lg:block pr-2">
                      <p className="text-[10px] font-semibold leading-none truncate max-w-[100px]">
                        {userProfile.email}
                      </p>
                      <span className="text-[9px] text-blue-500 font-bold bg-blue-50/10 px-1 py-0.5 rounded mt-0.5 inline-block">
                        {userProfile.role}
                      </span>
                    </div>
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400 pr-1" />
                  </button>

                  {dropdownOpen && (
                    <div className={`absolute right-0 mt-2 w-56 rounded-xl border p-2 shadow-xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-150 ${
                      isDarkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-100 text-slate-800"
                    }`}>
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                        <p className="text-[10px] text-slate-400">{language === 'id' ? 'Masuk sebagai' : 'Logged in as'}</p>
                        <p className="text-xs font-bold truncate">{userProfile.email}</p>
                        <div className="flex items-center mt-1 text-[10px] text-blue-500 gap-1">
                          <Award className="h-3 w-3" />
                          <span>{language === 'id' ? 'Lisensi' : 'License'}: {userProfile.role}</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => {
                          setActiveTab("dashboard");
                          setDropdownOpen(false);
                        }}
                        className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <User className="h-3.5 w-3.5 text-slate-400" />
                        <span>{language === 'id' ? 'Akun Saya' : 'My Account'}</span>
                      </button>

                      <button
                        onClick={() => {
                          onLogout();
                          setDropdownOpen(false);
                        }}
                        className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer mt-1"
                      >
                        <LogOut className="h-3.5 w-3.5 text-red-400" />
                        <span>{language === 'id' ? 'Keluar' : 'Logout'}</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={onLoginClick}
                  className="flex items-center space-x-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-blue-200 hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  <User className="h-3.5 w-3.5" />
                  <span>{language === 'id' ? 'Masuk' : 'Login'}</span>
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="xl:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`xl:hidden border-b px-4 py-4 space-y-2 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"}`}>
          {menuItems.map((item) => {
            const isActive = activeTab === item.id || (item.id === "home" && activeTab === "results");
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? isDarkMode ? "bg-slate-800 text-blue-400" : "bg-blue-50 text-blue-600"
                    : isDarkMode ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            {userProfile ? (
              <div className="space-y-3">
                <div className="px-4">
                  <p className="text-[10px] text-slate-400">{language === 'id' ? 'Masuk sebagai' : 'Logged in as'}</p>
                  <p className="text-xs font-bold truncate">{userProfile.email}</p>
                  <span className="inline-block text-[9px] text-blue-500 font-bold bg-blue-50/10 px-2 py-0.5 rounded mt-1">
                    {userProfile.role}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setActiveTab("dashboard");
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center space-x-2 px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
                >
                  <User className="h-3.5 w-3.5 text-slate-400" />
                  <span>{language === 'id' ? 'Dashboard Saya' : 'My Dashboard'}</span>
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center space-x-2 px-4 py-2 text-xs text-red-500 hover:bg-red-50 rounded-lg"
                >
                  <LogOut className="h-3.5 w-3.5 text-red-400" />
                  <span>{language === 'id' ? 'Keluar' : 'Logout'}</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onLoginClick();
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-center space-x-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md"
              >
                <User className="h-3.5 w-3.5" />
                <span>{language === 'id' ? 'Masuk / Daftar' : 'Login / Register'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
