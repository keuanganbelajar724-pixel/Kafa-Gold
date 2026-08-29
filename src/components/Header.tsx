import React from 'react';
import { ShieldCheck, Lock, MessageCircle, Sparkles, SlidersHorizontal, Palette } from 'lucide-react';
import { StoreConfig } from '../types';

interface HeaderProps {
  config: StoreConfig;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAdminModal: () => void;
  isLoggedIn: boolean;
  onToggleTheme?: (theme: 'biru-awan' | 'royal-navy') => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  activeTab,
  setActiveTab,
  onOpenAdminModal,
  isLoggedIn,
  onToggleTheme,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard & Harga' },
    { id: 'faq', label: 'Keunggulan & FAQ' },
  ];

  const handleWA = () => {
    const text = encodeURIComponent(`Halo Tim ${config.storeName}, saya mau tanya harga & stok Emas Batangan Antam / UBS hari ini.`);
    window.open(`https://wa.me/${config.whatsappNumber}?text=${text}`, '_blank');
  };

  const isDark = config.themeColor === 'royal-navy';

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors shadow-md ${
      isDark
        ? 'bg-blue-950/90 border-amber-500/30 text-white'
        : 'bg-white/95 border-sky-200 text-slate-800'
    }`}>
      {/* Top micro bar */}
      <div className={`border-b px-4 py-1.5 text-xs flex flex-wrap justify-between items-center max-w-7xl mx-auto ${
        isDark
          ? 'bg-gradient-to-r from-blue-950 via-indigo-950 to-slate-950 border-amber-500/20 text-amber-200/90'
          : 'bg-sky-100/90 border-sky-200 text-slate-700'
      }`}>
        <div className="flex items-center gap-3">
          <span className={`flex items-center gap-1.5 font-bold ${isDark ? 'text-amber-400' : 'text-amber-800'}`}>
            <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
            Spesialis Emas Batangan Antam & UBS 24K (99.99%)
          </span>
          <span className="hidden sm:inline text-sky-300">•</span>
          <span className={`hidden sm:inline font-medium ${isDark ? 'text-blue-200' : 'text-slate-600'}`}>{config.operatingHours}</span>
        </div>
        <div className="flex items-center gap-3 ml-auto">
          {/* Theme switcher */}
          {onToggleTheme && (
            <div className={`hidden sm:flex items-center gap-1 border rounded-full px-2 py-0.5 text-[10px] ${
              isDark ? 'bg-blue-900/60 border-blue-700' : 'bg-white border-sky-300 shadow-sm'
            }`}>
              <Palette className="w-3 h-3 text-amber-500" />
              <button
                onClick={() => onToggleTheme('biru-awan')}
                className={`px-2 py-0.5 rounded font-bold transition-all ${
                  config.themeColor === 'biru-awan' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 hover:text-sky-600'
                }`}
              >
                ☁️ Biru Awan
              </button>

              <button
                onClick={() => onToggleTheme('royal-navy')}
                className={`px-2 py-0.5 rounded font-bold transition-all ${
                  config.themeColor === 'royal-navy' ? 'bg-blue-900 text-amber-300 shadow-sm' : 'text-slate-600 hover:text-blue-900'
                }`}
              >
                🌙 Royal Navy
              </button>
            </div>
          )}

          <span className={`flex items-center gap-1 font-bold text-[11px] px-2.5 py-0.5 rounded-full border ${
            isDark
              ? 'text-amber-300 bg-amber-950/70 border-amber-500/40 shadow-sm'
              : 'text-amber-900 bg-amber-50 border-amber-300 shadow-sm'
          }`} title="Terhubung ke Database Firebase Firestore secara Real-Time">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            🔥 Firebase Live Sync
          </span>
          {isLoggedIn && (
            <span className={`px-2 py-0.5 rounded text-[10px] font-black border uppercase tracking-wider ${
              isDark
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-amber-100 text-amber-900 border-amber-300'
            }`}>
              Admin Mode
            </span>
          )}
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 p-0.5 shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <div className={`w-full h-full rounded-[10px] flex items-center justify-center border ${
              isDark ? 'bg-blue-950 border-amber-400/40' : 'bg-slate-900 border-amber-300'
            }`}>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className={`font-black text-xl tracking-tight ${
                isDark ? 'bg-gradient-to-r from-amber-200 via-amber-300 to-amber-100 bg-clip-text text-transparent' : 'text-slate-900'
              }`}>
                EMAS KAFA
              </span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-black border tracking-widest ${
                isDark ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}>
                SAHABAT KAFA
              </span>
            </div>
            <p className={`text-[11px] tracking-wide font-semibold ${
              isDark ? 'text-blue-200/90' : 'text-slate-600'
            }`}>
              Dashboard Harga & Stok Emas Kafa
            </p>
          </div>
        </div>

        {/* Center Desktop Navigation */}
        <nav className={`hidden lg:flex items-center gap-1 p-1 rounded-xl border ${
          isDark ? 'bg-blue-900/40 border-blue-800' : 'bg-slate-100/90 border-slate-200/80'
        }`}>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 shadow-md font-black'
                    : isDark
                    ? 'text-blue-100 hover:text-amber-300 hover:bg-blue-800/50'
                    : 'text-slate-700 hover:text-sky-600 hover:bg-sky-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Admin Login or Update Price Trigger */}
          <button
            onClick={onOpenAdminModal}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
              isLoggedIn
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/50 hover:bg-amber-500/30'
                : isDark
                ? 'bg-blue-900/80 text-blue-100 border-blue-700 hover:border-amber-500/60 hover:text-amber-300'
                : 'bg-sky-50 text-sky-800 border-sky-200 hover:border-amber-500 hover:text-amber-700'
            }`}
            title="Update Harga / Login Admin"
          >
            {isLoggedIn ? (
              <>
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden xl:inline">Kelola Harga Admin</span>
                <span className="xl:hidden">Admin</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden xl:inline">Update Harga Admin</span>
                <span className="xl:hidden">Admin</span>
              </>
            )}
          </button>

          {/* Konsul Buyback WA */}
          <button
            onClick={() => {
              const text = `Halo Tim ${config.storeName}, saya ingin konsultasi gratis untuk Buyback (Jual Kembali) emas batangan saya.`;
              window.open(`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm transition-all hover:scale-[1.02] cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span>Konsul Buyback WA</span>
          </button>

          {/* Konsultasi Gratis WA */}
          <button
            onClick={handleWA}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02] cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">Konsultasi Gratis WA</span>
            <span className="sm:hidden">Konsul WA</span>
          </button>
        </div>
      </div>

      {/* Mobile Sub-Nav */}
      <div className={`lg:hidden flex overflow-x-auto no-scrollbar gap-1.5 px-3 py-2 border-t ${
        isDark ? 'border-blue-900 bg-blue-950' : 'border-sky-200 bg-sky-50/80'
      }`}>
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : isDark
                  ? 'text-blue-200 bg-blue-900/60 hover:text-amber-300'
                  : 'text-slate-700 bg-white border border-sky-200 hover:text-sky-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
