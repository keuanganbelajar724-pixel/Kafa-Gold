import React, { useState, useRef } from 'react';
import { ShoppingCart, CheckCircle2, AlertTriangle, MessageCircle, Sparkles, Filter, Search, Tag, XCircle, ShieldCheck, Download, Share2, Image, Loader2 } from 'lucide-react';
import { toPng } from 'html-to-image';
import { WeightTier, StoreConfig, GoldBrand } from '../types';
import { formatRupiah } from '../utils/formatters';

interface PriceTableProps {
  tiers: WeightTier[];
  config: StoreConfig;
  onSelectWeightForCalc?: (weight: number) => void;
}

export const PriceTable: React.FC<PriceTableProps> = ({ tiers, config, onSelectWeightForCalc }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Tersedia' | 'Terbatas' | 'Habis'>('all');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const tableRef = useRef<HTMLDivElement>(null);
  const isDark = config.themeColor === 'royal-navy';

  // Get all unique brands dynamically from tiers
  const availableBrands: string[] = Array.from(new Set(tiers.map((t) => t.brand)));

  // Helper to format tab label for each brand
  const getBrandTabLabel = (brandName: string): string => {
    if (brandName.toLowerCase().includes('antam') && config.tabAntamLabel) {
      return config.tabAntamLabel;
    }
    if (brandName.toLowerCase().includes('ubs') && config.tabUbsLabel) {
      return config.tabUbsLabel;
    }
    return brandName;
  };

  const filteredTiers = tiers.filter((tier) => {
    // Hide out of stock if config set to hide
    if (config.hideOutOfStock && tier.stockStatus === 'Habis') {
      return false;
    }

    const matchesSearch =
      tier.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tier.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tier.weight.toString().includes(searchTerm);
    const matchesBrand = selectedBrand === 'all' || tier.brand === selectedBrand;
    const matchesStatus = statusFilter === 'all' || tier.stockStatus === statusFilter;

    return matchesSearch && matchesBrand && matchesStatus;
  });

  const handleBuyWhatsApp = (tier: WeightTier) => {
    const orderBtnLabel = config.orderButtonText || 'Konsultasi Pesanan Emas';
    const message = `Halo ${config.storeName}, saya mau ${orderBtnLabel}:\n- Merek: ${tier.brand}\n- Pecahan: ${tier.weight} Gram\n- Harga Jual Kafa: ${formatRupiah(tier.totalPrice)}\n- Status Stok: ${tier.stockStatus}\nMohon info ketersediaan & alur pemesanan. Terima kasih.`;
    window.open(`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleDownloadPricelistImage = async () => {
    if (!tableRef.current) return;
    setIsGeneratingImage(true);
    try {
      const dataUrl = await toPng(tableRef.current, {
        cacheBust: true,
        backgroundColor: isDark ? '#020617' : '#ffffff',
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = `Daftar-Harga-Emas-${config.storeName.replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to generate price list image:', err);
      alert('Gagal membuat gambar pricelist. Silakan coba beberapa saat lagi.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <div
      ref={tableRef}
      className={`rounded-3xl p-6 md:p-8 shadow-xl border transition-all ${
        isDark
          ? 'bg-slate-900/90 border-blue-900/80 text-white'
          : 'bg-white border-sky-200/90 text-slate-800 shadow-sky-100/40'
      }`}
    >
      {/* Title & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black border ${
              isDark
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                : 'bg-amber-100 text-amber-900 border-amber-300'
            }`}>
              DAFTAR HARGA EMAS KAFA
            </span>
            <span className={`text-xs font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
              ✓ Stok Sahabat Kafa Ter-update
            </span>
          </div>
          <h2 className={`text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Tabel Harga & Stok Emas Sahabat Kafa
          </h2>
        </div>

        {/* Dynamic Brand Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <div className={`flex flex-wrap items-center gap-1 p-1 rounded-2xl border ${
            isDark ? 'bg-blue-950 border-blue-800' : 'bg-sky-50 border-sky-200'
          }`}>
            <button
              onClick={() => setSelectedBrand('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                selectedBrand === 'all'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : isDark
                  ? 'text-blue-200 hover:text-amber-300'
                  : 'text-slate-700 hover:text-sky-600'
              }`}
            >
              Semua Merek ({tiers.length})
            </button>
            {availableBrands.map((b: string) => (
              <button
                key={b}
                onClick={() => setSelectedBrand(b)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  selectedBrand === b
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : isDark
                    ? 'text-blue-200 hover:text-amber-300'
                    : 'text-slate-700 hover:text-sky-600'
                }`}
              >
                {getBrandTabLabel(b)}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownloadPricelistImage}
            disabled={isGeneratingImage}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 transition-all cursor-pointer hover:scale-105"
            title="Download gambar poster pricelist hari ini untuk dibagikan ke WA/Medsos"
          >
            {isGeneratingImage ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Image className="w-3.5 h-3.5" />
            )}
            <span>{isGeneratingImage ? 'Membuat Gambar...' : 'Download Gambar Pricelist'}</span>
          </button>
        </div>
      </div>

      {/* Search & Status Filter bar */}
      <div className={`flex flex-wrap items-center justify-between gap-3 mb-4 p-3 rounded-2xl border ${
        isDark ? 'bg-blue-950/80 border-blue-900/60' : 'bg-sky-50/80 border-sky-200'
      }`}>
        <div className="relative flex-1 min-w-[200px]">
          <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-blue-400' : 'text-sky-600'}`} />
          <input
            type="text"
            placeholder="Cari pecahan atau merek (misal: Antam, UBS, 1, 5, 10)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full text-xs pl-9 pr-3 py-2 rounded-xl focus:outline-none focus:border-amber-500 border ${
              isDark
                ? 'bg-slate-900 border-blue-800 text-white placeholder-slate-500'
                : 'bg-white border-sky-200 text-slate-900 placeholder-slate-400'
            }`}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold ${isDark ? 'text-blue-300' : 'text-slate-600'}`}>Filter Stok Sahabat Kafa:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className={`text-xs font-bold px-3 py-2 rounded-xl focus:outline-none cursor-pointer border ${
              isDark
                ? 'bg-slate-900 border-blue-800 text-amber-300'
                : 'bg-white border-sky-200 text-slate-800'
            }`}
          >
            <option value="all">Semua Status Stok</option>
            <option value="Tersedia">Tersedia</option>
            <option value="Terbatas">Stok Terbatas</option>
            <option value="Habis">Stok Kosong / Habis</option>
          </select>
        </div>
      </div>

      {/* Table Component */}
      <div className={`overflow-x-auto rounded-2xl border ${
        isDark ? 'border-blue-900/80 bg-slate-950/80' : 'border-sky-200 bg-white'
      }`}>
        <table className="w-full text-left text-sm">
          <thead className={`text-xs uppercase font-black border-b ${
            isDark ? 'bg-blue-950 text-amber-300/90 border-blue-900' : 'bg-sky-100/90 text-sky-900 border-sky-200'
          }`}>
            <tr>
              <th scope="col" className="px-6 py-4">Merek & Gramasi</th>
              <th scope="col" className="px-6 py-4">Harga Jual Kafa</th>
              <th scope="col" className="px-6 py-4">Stok Sahabat Kafa</th>
              <th scope="col" className="px-6 py-4 text-right">Pemesanan WA</th>
            </tr>
          </thead>
          <tbody className={`divide-y font-medium ${
            isDark ? 'divide-blue-900/60 text-slate-300' : 'divide-sky-100 text-slate-800'
          }`}>
            {filteredTiers.length === 0 ? (
              <tr>
                <td colSpan={4} className={`text-center py-10 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Tidak ditemukan pecahan emas yang sesuai kriteria pencarian.
                </td>
              </tr>
            ) : (
              filteredTiers.map((tier, idx) => {
                const isOutOfStock = tier.stockStatus === 'Habis';

                return (
                  <tr
                    key={`${tier.brand}-${tier.weight}-${idx}`}
                    className={`transition-colors ${
                      isDark
                        ? 'hover:bg-blue-900/40'
                        : 'hover:bg-sky-50/80'
                    } ${
                      isOutOfStock
                        ? isDark ? 'opacity-60 bg-rose-950/10' : 'opacity-60 bg-rose-50/50'
                        : tier.isPromo
                        ? isDark ? 'bg-amber-950/10' : 'bg-amber-50/50'
                        : ''
                    }`}
                  >
                    {/* Brand & Weight Label */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-2xl border flex flex-col items-center justify-center font-black text-xs shadow-inner shrink-0 ${
                            tier.brand.toLowerCase().includes('antam')
                              ? isDark
                                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                                : 'bg-amber-100 text-amber-900 border-amber-300'
                              : isDark
                                ? 'bg-sky-500/15 text-blue-200 border-sky-500/40'
                                : 'bg-sky-100 text-sky-900 border-sky-300'
                          }`}
                        >
                          <span className="text-[9px] uppercase font-black truncate max-w-[40px] px-0.5">{tier.brand.split(' ')[0]}</span>
                          <span className="text-xs font-black">{tier.weight}g</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`font-extrabold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              {tier.weight} Gram
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                tier.brand.toLowerCase().includes('antam')
                                  ? isDark
                                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                    : 'bg-amber-100 text-amber-900 border-amber-300'
                                  : isDark
                                    ? 'bg-blue-900 text-blue-200 border-blue-700'
                                    : 'bg-sky-100 text-sky-800 border-sky-300'
                              }`}
                            >
                              {tier.brand}
                            </span>
                            {tier.isPromo && (
                              <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                                <Sparkles className="w-3 h-3" />
                                {tier.promoLabel || 'PROMO'}
                              </span>
                            )}
                          </div>
                          <span className={`text-[11px] font-medium ${isDark ? 'text-blue-200/80' : 'text-slate-500'}`}>
                            Emas Batangan Murni 24 Karat (99.99%)
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Total Price */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className={`font-black text-lg tracking-tight ${isDark ? 'text-amber-300' : 'text-amber-900'}`}>
                          {formatRupiah(tier.totalPrice)}
                        </span>
                        <span className={`text-[10px] font-bold ${isDark ? 'text-blue-300' : 'text-slate-500'}`}>
                          Harga Pas Emas Kafa
                        </span>
                      </div>
                    </td>

                    {/* Stock Status Badge */}
                    <td className="px-6 py-4">
                      {tier.stockStatus === 'Tersedia' && (
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${
                          isDark
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                            : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        }`}>
                          <CheckCircle2 className={`w-3.5 h-3.5 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                          Tersedia
                        </span>
                      )}
                      {tier.stockStatus === 'Terbatas' && (
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${
                          isDark
                            ? 'bg-amber-950 text-amber-300 border-amber-500/40'
                            : 'bg-amber-100 text-amber-900 border-amber-300'
                        }`}>
                          <AlertTriangle className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                          Stok Terbatas
                        </span>
                      )}
                      {tier.stockStatus === 'Habis' && (
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${
                          isDark
                            ? 'bg-rose-950 text-rose-300 border-rose-500/40'
                            : 'bg-rose-100 text-rose-800 border-rose-300'
                        }`}>
                          <XCircle className={`w-3.5 h-3.5 ${isDark ? 'text-rose-400' : 'text-rose-600'}`} />
                          Stok Kosong
                        </span>
                      )}
                    </td>

                    {/* Order & Buyback Actions */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleBuyWhatsApp(tier)}
                          disabled={isOutOfStock}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold shadow transition-all cursor-pointer ${
                            isOutOfStock
                              ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20 hover:scale-105'
                          }`}
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                          <span>Pesan WA</span>
                        </button>

                        <button
                          onClick={() => {
                            const msg = `Halo ${config.storeName}, saya mau konsultasi buyback (jual kembali) untuk emas ${tier.brand} ${tier.weight} Gram. Mohon info estimasi harga & prosedurnya.`;
                            window.open(`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            isDark
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                              : 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                          }`}
                          title="Konsultasi Buyback WA"
                        >
                          <span>Buyback</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className={`mt-4 p-4 rounded-2xl border text-xs flex flex-col sm:flex-row justify-between items-center gap-2 ${
        isDark
          ? 'bg-blue-950 border-blue-900/80 text-blue-200/90'
          : 'bg-sky-50 border-sky-200 text-slate-700'
      }`}>
        <p className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Harga emas batangan diperbarui secara realtime sesuai Stok Sahabat Kafa oleh Admin.</span>
        </p>
        <span className={`font-extrabold shrink-0 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Semua keping dilengkapi Sertifikat Keaslian 24K (99.99%)
        </span>
      </div>
    </div>
  );
};
