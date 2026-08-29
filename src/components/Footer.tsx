import React from 'react';
import { ShieldCheck, MessageCircle, MapPin, Clock, Lock, Sparkles } from 'lucide-react';
import { StoreConfig } from '../types';

interface FooterProps {
  config: StoreConfig;
  onOpenAdminModal: () => void;
  isLoggedIn: boolean;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenAdminModal, isLoggedIn }) => {
  const isDark = config.themeColor === 'royal-navy';

  return (
    <footer className={`border-t text-xs mt-16 transition-all ${
      isDark
        ? 'bg-slate-950 border-blue-900/80 text-blue-200/90'
        : 'bg-white border-sky-200 text-slate-600 shadow-inner'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: About */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center justify-center font-black text-sm">
                EK
              </div>
              <span className="font-black text-lg text-slate-900 dark:text-white tracking-tight">
                EMAS KAFA
              </span>
            </div>
            <p className="text-slate-600 dark:text-blue-200/80 leading-relaxed text-[11px] font-medium">
              Platform transaksi & dashboard acuan harga resmi Emas Batangan Antam CertiCard & UBS Gold 24 Karat (99.99%) terlengkap.
            </p>
            <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-bold text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Garansi 100% Emas Batangan Asli</span>
            </div>
          </div>

          {/* Col 2: Products */}
          <div>
            <h4 className="font-extrabold text-slate-900 dark:text-white uppercase text-xs tracking-wider mb-3">
              Koleksi Emas Batangan
            </h4>
            <ul className="space-y-2 text-[11px] text-slate-600 dark:text-blue-200/80 font-medium">
              <li>Emas Antam CertiCard (0.5g - 100g)</li>
              <li>Emas UBS Gold (0.5g - 100g)</li>
              <li>Antam Gift Series & CertiEye</li>
              <li>Pecahan Besar (250g, 500g, 1 Kg)</li>
              <li>Layanan Buyback Instan</li>
            </ul>
          </div>

          {/* Col 3: Address & Info */}
          <div>
            <h4 className="font-extrabold text-slate-900 dark:text-white uppercase text-xs tracking-wider mb-3">
              Lokasi & Kontak Official
            </h4>
            <div className="space-y-2 text-[11px] text-slate-600 dark:text-blue-200/80 font-medium">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>{config.storeAddress}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{config.operatingHours}</span>
              </p>
              <p className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold">
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp: +{config.whatsappNumber}</span>
              </p>
            </div>
          </div>

          {/* Col 4: Admin Access */}
          <div>
            <h4 className="font-extrabold text-slate-900 dark:text-white uppercase text-xs tracking-wider mb-3">
              Akses Pengelola Admin
            </h4>
            <p className="text-[11px] text-slate-600 dark:text-blue-200/80 mb-3 font-medium">
              Admin toko dapat memperbarui harga harian 1 gram Antam/UBS & status stok pecahan kapan saja.
            </p>
            <button
              onClick={onOpenAdminModal}
              className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs border flex items-center justify-center gap-1.5 transition-colors ${
                isDark
                  ? 'bg-blue-900/80 hover:bg-blue-800 text-amber-300 border-blue-700'
                  : 'bg-sky-50 hover:bg-sky-100 text-sky-900 border-sky-200 shadow-sm'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isLoggedIn ? 'Panel Admin Active' : 'Login Admin Update Harga'}</span>
            </button>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] font-medium ${
          isDark ? 'border-blue-900/60 text-blue-300/80' : 'border-sky-100 text-slate-500'
        }`}>
          <p>© 2026 Emas Kafa Official. Seluruh Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center gap-4">
            <span>Privasi</span>
            <span>•</span>
            <span>Syarat & Ketentuan</span>
            <span>•</span>
            <span>Faktur Pajak PPh 22</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
