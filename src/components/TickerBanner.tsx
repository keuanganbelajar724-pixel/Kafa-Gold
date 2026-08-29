import React from 'react';
import { Volume2, ChevronRight } from 'lucide-react';

interface TickerBannerProps {
  announcement: string;
  onExplore: () => void;
  isDark?: boolean;
}

export const TickerBanner: React.FC<TickerBannerProps> = ({ announcement, onExplore, isDark }) => {
  return (
    <div className={`border-b py-2 px-4 transition-colors ${
      isDark
        ? 'bg-gradient-to-r from-blue-950 via-indigo-950 to-blue-950 border-amber-500/20 text-blue-100'
        : 'bg-gradient-to-r from-sky-100 via-blue-50 to-sky-100 border-sky-200 text-slate-800 shadow-inner'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className={`flex items-center gap-1 font-extrabold px-2 py-0.5 rounded text-[11px] border whitespace-nowrap shrink-0 ${
            isDark
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
              : 'bg-amber-500/20 text-amber-900 border-amber-500/40'
          }`}>
            <Volume2 className={`w-3 h-3 animate-pulse ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
            INFO EMAS KAFA
          </span>
          <p className={`font-semibold truncate tracking-wide ${isDark ? 'text-blue-100' : 'text-slate-900'}`}>
            {announcement}
          </p>
        </div>
        <button
          onClick={onExplore}
          className={`font-black flex items-center gap-0.5 text-xs shrink-0 transition-colors group ${
            isDark ? 'text-amber-300 hover:text-white' : 'text-amber-800 hover:text-amber-950'
          }`}
        >
          <span>Keunggulan & FAQ</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};

