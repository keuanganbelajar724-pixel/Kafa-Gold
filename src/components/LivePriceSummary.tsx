import React from 'react';
import { Clock, Scale, SlidersHorizontal, Award, Sparkles, MessageCircle } from 'lucide-react';
import { EmasKafaData } from '../types';

interface LivePriceSummaryProps {
  data: EmasKafaData;
  onOpenCalculator: (mode: 'buy' | 'sell') => void;
  onOpenAdminModal: () => void;
  onSelectTab: (tab: string) => void;
}

export const LivePriceSummary: React.FC<LivePriceSummaryProps> = ({
  data,
  onOpenCalculator,
  onOpenAdminModal,
  onSelectTab,
}) => {
  const isDark = data.config.themeColor === 'royal-navy';

  const handleBuybackWA = () => {
    const text = `Halo Tim ${data.config.storeName}, saya mau tanya / proses Buyback (Jual Kembali) emas batangan. Mohon info alur & harga buyback hari ini. Terima kasih.`;
    window.open(`https://wa.me/${data.config.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl border p-6 md:p-8 shadow-xl transition-all ${
      isDark
        ? 'bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 border-amber-500/40 text-white shadow-blue-950/60'
        : 'bg-white border-sky-200/90 text-slate-900 shadow-sky-100/50'
    }`}>
      {/* Background Soft Glows */}
      {isDark ? (
        <>
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        </>
      ) : (
        <>
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
        </>
      )}

      {/* Header Info */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b ${
        isDark ? 'border-blue-900/80' : 'border-sky-100'
      }`}>
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${
              isDark
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-amber-100 text-amber-900 border-amber-300'
            }`}>
              <Award className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
              HARGA EMAS KAFA HARI INI
            </span>
            <span className={`inline-flex items-center gap-1 text-xs font-semibold ${
              isDark ? 'text-blue-200/90' : 'text-slate-600'
            }`}>
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              Terakhir Diperbarui: <strong className={isDark ? 'text-white' : 'text-slate-900'}>{data.lastUpdated}</strong>
            </span>
          </div>
          <h1 className={`text-2xl md:text-3xl font-black tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            {data.config.dashboardTitle || 'Dashboard Harga Emas Batangan Antam & UBS'}
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            onClick={onOpenAdminModal}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 hover:from-amber-300 hover:to-amber-500 shadow-md shadow-amber-500/20 transition-all hover:scale-105 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Update Harga Admin
          </button>
        </div>
      </div>

      {/* Main WA Consultation & Buyback Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {/* Card 1: Free Order Consultation WA */}
        <div className={`p-6 rounded-2xl border flex flex-col justify-between relative overflow-hidden group shadow-md transition-all ${
          isDark
            ? 'bg-gradient-to-br from-emerald-950/80 via-slate-900 to-blue-950 border-emerald-500/40 hover:border-emerald-400'
            : 'bg-gradient-to-br from-emerald-50 via-white to-sky-50 border-emerald-200 hover:border-emerald-400'
        }`}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white shadow">
                KONSULTASI GRATIS WA
              </span>
              <span className={`text-xs font-bold ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
                Pemesanan & Stok Real-Time
              </span>
            </div>
            <h3 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {data.config.orderButtonText || 'Konsultasi Pemesanan Emas'}
            </h3>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-blue-200/90' : 'text-slate-600'}`}>
              Bingung memilih pecahan atau ingin cek ketersediaan stok fisik terkini? Konsultasikan gratis kebutuhan emas Anda langsung dengan Admin Sahabat Kafa via WhatsApp.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-3">
            <span className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? 'text-emerald-300' : 'text-emerald-700'}`}>
              <Sparkles className="w-4 h-4 text-amber-400" />
              Respon Cepat & Tanpa Biaya
            </span>
            <button
              onClick={() => {
                const text = `Halo Sahabat Kafa, saya ingin konsultasi gratis mengenai stok & pemesanan emas batangan.`;
                window.open(`https://wa.me/${data.config.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
              }}
              className="px-4 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              {data.config.orderButtonText || 'Konsultasi Pemesanan WA'} &rarr;
            </button>
          </div>
        </div>

        {/* Card 2: Free Buyback Consultation WA */}
        <div className={`p-6 rounded-2xl border flex flex-col justify-between relative overflow-hidden group shadow-md transition-all ${
          isDark
            ? 'bg-gradient-to-br from-amber-950/70 via-slate-900 to-indigo-950 border-amber-500/40 hover:border-amber-400'
            : 'bg-gradient-to-br from-amber-50/80 via-white to-sky-50 border-amber-200 hover:border-amber-400'
        }`}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 shadow">
                KONSUL BUYBACK WA
              </span>
              <span className={`text-xs font-bold ${isDark ? 'text-amber-300' : 'text-amber-900'}`}>
                Jual Kembali Emas Instan
              </span>
            </div>
            <h3 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {data.config.buybackButtonText || 'Konsultasi Buyback (Jual Kembali)'}
            </h3>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-blue-200/90' : 'text-slate-600'}`}>
              Punya emas batangan (Antam, UBS, atau merk lainnya) yang ingin dijual? Harga buyback bervariasi sesuai kemasan & gramasi. Konsultasikan gratis untuk penawaran buyback terbaik!
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-amber-500/20 flex flex-wrap items-center justify-between gap-3">
            <span className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? 'text-amber-300' : 'text-amber-800'}`}>
              <Scale className="w-4 h-4 text-emerald-500" />
              Pencairan Dana Cepat & Transparan
            </span>
            <button
              onClick={handleBuybackWA}
              className="px-4 py-2 rounded-xl text-xs font-extrabold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              {data.config.buybackButtonText || 'Konsultasi Buyback WA'} &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
