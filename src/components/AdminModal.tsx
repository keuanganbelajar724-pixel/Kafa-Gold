import React, { useState } from 'react';
import { Lock, Sliders, Save, RefreshCw, X, Check, Trash2, Plus, Share2, Copy, HelpCircle, AlertCircle, MessageCircle, ShieldCheck, LogOut, KeyRound, Eye, EyeOff } from 'lucide-react';
import { EmasKafaData, WeightTier, FAQItem } from '../types';
import { formatRupiah, generateWeightTiersFromBase, formatIndonesianDateTime, generateWhatsAppPriceBroadcast } from '../utils/formatters';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: EmasKafaData;
  onSaveData: (newData: EmasKafaData) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (status: boolean) => void;
}

const DEFAULT_FAQS: FAQItem[] = [
  {
    id: '1',
    q: 'Apakah emas batangan di Emas Kafa dijamin 100% asli dan murni 24K?',
    a: 'Ya, seluruh emas batangan yang kami sediakan 100% murni 24 Karat (99.99%) dan dilengkapi kemasan atau sertifikat keaslian resmi.',
  },
  {
    id: '2',
    q: 'Bagaimana cara Konsultasi Gratis & Konsul Buyback via WhatsApp?',
    a: 'Cukup tekan tombol "Konsultasi Gratis WA" atau "Konsul Buyback WA". Admin Sahabat Kafa akan langsung membantu mengecek stok real-time, estimasi harga buyback (jual kembali), serta rekomendasi pecahan tanpa biaya apapun.',
  },
  {
    id: '3',
    q: 'Mengapa konsultasi Buyback dilakukan langsung via WA?',
    a: 'Karena harga buyback bervariasi tergantung jenis merek, kemasan, gramasi, serta kondisi fisik emas batangan Anda. Konsultasi langsung via WA memberikan kepastian harga tercepat dan terbaik secara transparan.',
  },
  {
    id: '4',
    q: 'Apakah ada biaya tambahan atau pajak tersembunyi saat transaksi?',
    a: 'Tidak ada biaya tersembunyi. Seluruh harga yang disepakati adalah harga bersih (nett) tanpa biaya tambahan.',
  },
  {
    id: '5',
    q: 'Apakah melayani pengiriman ke luar kota/pulau?',
    a: 'Ya, kami melayani pengiriman emas batangan ke seluruh wilayah Indonesia menggunakan layanan armada pengiriman aman dan terasuransi.',
  },
];

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  data,
  onSaveData,
  isLoggedIn,
  setIsLoggedIn,
}) => {
  if (!isOpen) return null;

  const isDark = data.config.themeColor === 'royal-navy';

  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'tiers' | 'faqs' | 'broadcast' | 'config'>('tiers');
  const [isCopied, setIsCopied] = useState(false);

  // Form states
  const [baseAntam, setBaseAntam] = useState<number>(data.baseSellingPriceAntam);
  const [baseUbs, setBaseUbs] = useState<number>(data.baseSellingPriceUbs);
  const [baseBuyback, setBaseBuyback] = useState<number>(data.baseBuybackPrice);
  const [storeName, setStoreName] = useState<string>(data.config.storeName);
  const [tagline, setTagline] = useState<string>(data.config.tagline);
  const [websiteUrl, setWebsiteUrl] = useState<string>(data.config.websiteUrl || '');
  const [whatsappNumber, setWhatsappNumber] = useState<string>(data.config.whatsappNumber);
  const [whatsappName, setWhatsappName] = useState<string>(data.config.whatsappName);
  const [storeAddress, setStoreAddress] = useState<string>(data.config.storeAddress);
  const [operatingHours, setOperatingHours] = useState<string>(data.config.operatingHours);
  const [announcement, setAnnouncement] = useState<string>(data.config.announcement);
  const [adminPin, setAdminPin] = useState<string>(data.config.adminPin || 'kafa2026');
  const [themeColor, setThemeColor] = useState<'biru-awan' | 'royal-navy'>(data.config.themeColor === 'royal-navy' ? 'royal-navy' : 'biru-awan');
  const [hideOutOfStock, setHideOutOfStock] = useState<boolean>(data.config.hideOutOfStock);
  const [dashboardTitle, setDashboardTitle] = useState<string>(data.config.dashboardTitle || 'Dashboard Harga Emas Batangan Antam & UBS');
  const [orderButtonText, setOrderButtonText] = useState<string>(data.config.orderButtonText || 'Konsultasi Pesanan Emas');
  const [buybackButtonText, setBuybackButtonText] = useState<string>(data.config.buybackButtonText || 'Konsultasi Buyback Emas');
  const [tabAntamLabel, setTabAntamLabel] = useState<string>(data.config.tabAntamLabel || 'ANTAM CertiCard 24K');
  const [tabUbsLabel, setTabUbsLabel] = useState<string>(data.config.tabUbsLabel || 'UBS Gold / Lotus');
  const [weightTiers, setWeightTiers] = useState<WeightTier[]>(data.weightTiers);
  const [faqs, setFaqs] = useState<FAQItem[]>(data.faqs && data.faqs.length > 0 ? data.faqs : DEFAULT_FAQS);

  // PIN Change Form states
  const [oldPinInput, setOldPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmNewPinInput, setConfirmNewPinInput] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState<{ text: string; isError: boolean } | null>(null);

  // Helper to generate current state preview data for broadcast
  const getCurrentBroadcastText = () => {
    const previewData: EmasKafaData = {
      ...data,
      lastUpdated: formatIndonesianDateTime(new Date()),
      baseSellingPriceAntam: baseAntam,
      baseSellingPriceUbs: baseUbs,
      baseBuybackPrice: baseBuyback,
      weightTiers: weightTiers,
      config: {
        ...data.config,
        storeName: storeName,
        websiteUrl: websiteUrl,
        whatsappNumber: whatsappNumber,
      },
    };
    return generateWhatsAppPriceBroadcast(previewData);
  };

  const handleCopyWhatsAppBroadcast = () => {
    const text = getCurrentBroadcastText();
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    showToast('Teks Format WA Broadcast berhasil disalin ke clipboard!');
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleOpenShareWhatsApp = () => {
    const text = getCurrentBroadcastText();
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Success Toast
  const [savedSuccessMessage, setSavedSuccessMessage] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const currentValidPin = (data.config.adminPin || adminPin || 'kafa2026').trim();
    if (pinInput.trim() === currentValidPin) {
      setIsLoggedIn(true);
      setLoginError('');
      setPinInput('');
    } else {
      setLoginError('PIN Admin tidak sesuai. Silakan periksa kembali PIN Anda.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPinInput('');
    setLoginError('');
    showToast('Anda telah keluar dari mode Admin.');
  };

  const handleChangeAdminPin = (e: React.FormEvent) => {
    e.preventDefault();
    const currentValidPin = (adminPin || data.config.adminPin || 'kafa2026').trim();
    if (oldPinInput.trim() !== currentValidPin) {
      setPinChangeMsg({ text: 'PIN Lama yang Anda masukkan salah!', isError: true });
      return;
    }
    if (newPinInput.trim().length < 4) {
      setPinChangeMsg({ text: 'PIN Baru minimal 4 karakter/angka!', isError: true });
      return;
    }
    if (newPinInput.trim() !== confirmNewPinInput.trim()) {
      setPinChangeMsg({ text: 'Konfirmasi PIN Baru tidak cocok!', isError: true });
      return;
    }

    const updatedPin = newPinInput.trim();
    setAdminPin(updatedPin);
    setOldPinInput('');
    setNewPinInput('');
    setConfirmNewPinInput('');
    setPinChangeMsg({ text: '✓ PIN Admin berhasil diperbarui! Klik "Simpan Seluruh Pengaturan" untuk menyimpan ke sistem.', isError: false });
    showToast('PIN Admin berhasil diperbarui!');
  };

  const handleAutoRecalculateTiers = () => {
    const newTiers = generateWeightTiersFromBase(baseAntam, baseUbs);
    setWeightTiers(newTiers);
    showToast('Seluruh daftar pecahan 0.5g - 100g diperbarui berdasarkan harga 1g baru!');
  };

  const handleTierPriceChange = (index: number, newPrice: number) => {
    const updated = [...weightTiers];
    updated[index] = {
      ...updated[index],
      totalPrice: newPrice,
      pricePerGram: Math.round(newPrice / updated[index].weight),
      isCustomPrice: true,
    };
    setWeightTiers(updated);
  };

  const handleBrandChange = (index: number, newBrand: string) => {
    const updated = [...weightTiers];
    updated[index] = {
      ...updated[index],
      brand: newBrand,
      label: `${updated[index].weight} Gram (${newBrand})`,
    };
    setWeightTiers(updated);
  };

  const handleWeightChange = (index: number, newWeight: number) => {
    const updated = [...weightTiers];
    const weightVal = Math.max(0.1, newWeight);
    updated[index] = {
      ...updated[index],
      weight: weightVal,
      label: `${weightVal} Gram (${updated[index].brand})`,
      pricePerGram: Math.round(updated[index].totalPrice / weightVal),
    };
    setWeightTiers(updated);
  };

  const handleDeleteTier = (index: number) => {
    const updated = weightTiers.filter((_, i) => i !== index);
    setWeightTiers(updated);
    showToast('Produk/gramasi berhasil dihapus!');
  };

  const handleAddNewTier = () => {
    const newTier: WeightTier = {
      brand: 'Antam CertiCard',
      weight: 1,
      label: '1 Gram (Antam CertiCard)',
      totalPrice: baseAntam > 0 ? baseAntam : 1500000,
      pricePerGram: baseAntam > 0 ? baseAntam : 1500000,
      stockStatus: 'Tersedia',
    };
    setWeightTiers([...weightTiers, newTier]);
    showToast('Produk baru ditambahkan! Silakan atur merek, gramasi, dan harganya.');
  };

  const handleTierStatusChange = (index: number, status: 'Tersedia' | 'Terbatas' | 'Habis' | 'Pre-Order') => {
    const updated = [...weightTiers];
    updated[index] = {
      ...updated[index],
      stockStatus: status,
    };
    setWeightTiers(updated);
  };

  // FAQ Management Handlers
  const handleFAQQuestionChange = (index: number, newQ: string) => {
    const updated = [...faqs];
    updated[index] = { ...updated[index], q: newQ };
    setFaqs(updated);
  };

  const handleFAQAnswerChange = (index: number, newA: string) => {
    const updated = [...faqs];
    updated[index] = { ...updated[index], a: newA };
    setFaqs(updated);
  };

  const handleDeleteFAQ = (index: number) => {
    const updated = faqs.filter((_, i) => i !== index);
    setFaqs(updated);
    showToast('FAQ berhasil dihapus!');
  };

  const handleAddNewFAQ = () => {
    const newFaqItem: FAQItem = {
      id: Date.now().toString(),
      q: 'Pertanyaan Baru?',
      a: 'Jawaban penjelasan untuk pertanyaan ini.',
    };
    setFaqs([...faqs, newFaqItem]);
    showToast('FAQ baru ditambahkan! Silakan isi pertanyaan & jawabannya.');
  };

  const showToast = (msg: string) => {
    setSavedSuccessMessage(msg);
    setTimeout(() => setSavedSuccessMessage(''), 3000);
  };

  const handleSaveAll = () => {
    const todayFormatted = formatIndonesianDateTime(new Date());

    const updatedData: EmasKafaData = {
      ...data,
      lastUpdated: todayFormatted,
      previousBaseSellingPriceAntam: data.baseSellingPriceAntam,
      previousBaseSellingPriceUbs: data.baseSellingPriceUbs,
      baseSellingPriceAntam: baseAntam,
      baseSellingPriceUbs: baseUbs,
      baseBuybackPrice: baseBuyback,
      weightTiers: weightTiers,
      faqs: faqs,
      config: {
        ...data.config,
        storeName: storeName,
        tagline: tagline,
        websiteUrl: websiteUrl,
        whatsappNumber: whatsappNumber,
        whatsappName: whatsappName,
        storeAddress: storeAddress,
        operatingHours: operatingHours,
        announcement: announcement,
        adminPin: adminPin,
        themeColor: themeColor,
        hideOutOfStock: hideOutOfStock,
        dashboardTitle: dashboardTitle,
        orderButtonText: orderButtonText,
        buybackButtonText: buybackButtonText,
        tabAntamLabel: tabAntamLabel,
        tabUbsLabel: tabUbsLabel,
      },
    };

    onSaveData(updatedData);
    showToast('Berhasil menyimpan & memperbarui harga dashboard!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full max-w-4xl border rounded-3xl shadow-2xl overflow-hidden my-8 transition-all ${
        isDark
          ? 'bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 border-amber-500/40 text-white'
          : 'bg-white border-sky-200 text-slate-800'
      }`}>
        {/* Modal Header */}
        <div className={`flex items-center justify-between px-6 py-4 border-b ${
          isDark ? 'bg-blue-950 border-blue-900' : 'bg-sky-50 border-sky-100'
        }`}>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/30">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                Panel Admin Emas Kafa
              </h3>
              <p className="text-xs text-slate-500 dark:text-blue-200/80 font-medium">
                Update Harga Harian Antam, UBS & Stok Pecahan
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition-colors ${
              isDark ? 'bg-blue-900 hover:bg-blue-800 text-blue-200 hover:text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Toast */}
        {savedSuccessMessage && (
          <div className="bg-emerald-600 text-white text-xs font-bold px-6 py-2.5 flex items-center justify-between animate-fadeIn">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              {savedSuccessMessage}
            </span>
            <span className="text-[10px] bg-emerald-800 px-2 py-0.5 rounded">Tersimpan</span>
          </div>
        )}

        {!isLoggedIn ? (
          /* Login Screen */
          <div className="p-6 sm:p-8 max-w-md mx-auto text-center my-4 sm:my-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-amber-500" />
            </div>
            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-1">Login Admin Emas Kafa</h4>
            <p className="text-xs text-slate-500 dark:text-blue-200/80 mb-6 font-medium">
              Masukkan PIN Admin untuk mengelola daftar harga, stok, dan pengaturan toko.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <input
                  type={showPin ? 'text' : 'password'}
                  placeholder="PIN Admin"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className={`w-full text-center tracking-widest text-lg font-black py-3 px-10 min-h-[48px] rounded-2xl focus:outline-none border ${
                    isDark
                      ? 'bg-blue-950 border-blue-800 text-white focus:border-amber-500'
                      : 'bg-sky-50 border-sky-200 text-slate-900 focus:border-amber-500'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-amber-500 cursor-pointer"
                  title={showPin ? 'Sembunyikan PIN' : 'Tampilkan PIN'}
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                {loginError && (
                  <p className="text-rose-500 text-xs font-bold mt-2 flex items-center justify-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {loginError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 min-h-[48px] rounded-2xl font-extrabold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 shadow-lg shadow-amber-500/30 transition-all cursor-pointer"
              >
                Masuk Panel Admin
              </button>
            </form>

            <div className={`mt-6 p-3 rounded-xl border text-[11px] ${
              isDark ? 'bg-blue-950/80 border-blue-900 text-blue-300' : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}>
              💡 <strong>Keamanan:</strong> Gunakan PIN Admin Anda untuk mengubah data. Anda juga dapat memperbarui PIN kapan saja di menu Pengaturan Toko.
            </div>
          </div>
        ) : (
          /* Admin Dashboard Form */
          <div className="p-4 sm:p-6 max-h-[80vh] overflow-y-auto">
            {/* Nav Tabs inside Admin */}
            <div className={`flex items-center justify-between gap-2 border-b pb-3 mb-6 overflow-x-auto whitespace-nowrap scrollbar-none ${
              isDark ? 'border-blue-900' : 'border-sky-100'
            }`}>
              <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pr-2">
                <button
                  onClick={() => setActiveTab('tiers')}
                  className={`px-3 py-2.5 min-h-[44px] rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                    activeTab === 'tiers'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : isDark ? 'bg-blue-950 text-blue-200 hover:text-amber-300' : 'bg-sky-50 text-slate-700 hover:text-sky-600'
                  }`}
                >
                  1. Edit Pecahan Emas
                </button>
                <button
                  onClick={() => setActiveTab('faqs')}
                  className={`px-3 py-2.5 min-h-[44px] rounded-xl text-xs font-extrabold transition-all flex items-center gap-1 cursor-pointer ${
                    activeTab === 'faqs'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : isDark ? 'bg-blue-950 text-blue-200 hover:text-amber-300' : 'bg-sky-50 text-slate-700 hover:text-sky-600'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  2. Kelola FAQ
                </button>
                <button
                  onClick={() => setActiveTab('broadcast')}
                  className={`px-3 py-2.5 min-h-[44px] rounded-xl text-xs font-extrabold transition-all flex items-center gap-1 cursor-pointer ${
                    activeTab === 'broadcast'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : isDark ? 'bg-blue-950 text-emerald-300 hover:text-white' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  3. Format WA Broadcast
                </button>
                <button
                  onClick={() => setActiveTab('config')}
                  className={`px-3 py-2.5 min-h-[44px] rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                    activeTab === 'config'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : isDark ? 'bg-blue-950 text-blue-200 hover:text-amber-300' : 'bg-sky-50 text-slate-700 hover:text-sky-600'
                  }`}
                >
                  4. Pengaturan & PIN Toko
                </button>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-2 min-h-[44px] rounded-xl text-xs font-bold bg-rose-500/20 text-rose-600 dark:text-rose-300 hover:bg-rose-500/30 border border-rose-500/30 shrink-0 flex items-center gap-1.5 cursor-pointer ml-auto"
                title="Keluar Admin"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>

            {/* TAB 1: EDIT TIERS MANUALLY */}
            {activeTab === 'tiers' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-amber-800 dark:text-amber-300">
                      Kelola Produk, Merek (Antam/UBS/Lainnya), Gramasi & Stok
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-blue-200">
                      Anda bebas mengubah merek, gramasi, harga, status stok, menghapus produk lama, atau menambah produk baru.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleAddNewTier}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 shadow cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Tambah Produk Baru
                    </button>
                    <button
                      type="button"
                      onClick={handleAutoRecalculateTiers}
                      className="text-xs text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 font-bold cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Reset Antam/UBS
                    </button>
                  </div>
                </div>

                <div className={`max-h-[28rem] overflow-y-auto pr-2 rounded-2xl border p-2 space-y-2.5 ${
                  isDark ? 'bg-slate-950 border-blue-900' : 'bg-sky-50/50 border-sky-200'
                }`}>
                  {weightTiers.map((tier, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs transition-all ${
                        isDark ? 'bg-blue-950/80 border-blue-900/80 hover:border-amber-500/50' : 'bg-white border-sky-100 shadow-sm hover:border-sky-300'
                      }`}
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-2 flex-1 items-center">
                        {/* Brand Input */}
                        <div>
                          <label className="text-[10px] font-bold text-slate-500 dark:text-blue-300 block mb-0.5">
                            Merek / Jenis
                          </label>
                          <input
                            type="text"
                            value={tier.brand}
                            onChange={(e) => handleBrandChange(idx, e.target.value)}
                            placeholder="Merek (e.g. Antam CertiCard)"
                            className={`w-full border font-bold px-2.5 py-1.5 rounded-xl text-xs focus:outline-none ${
                              isDark ? 'bg-slate-900 border-blue-800 text-amber-300 focus:border-amber-500' : 'bg-sky-50 border-sky-200 text-slate-900 focus:border-amber-500'
                            }`}
                          />
                        </div>

                        {/* Weight Input */}
                        <div>
                          <label className="text-[10px] font-bold text-slate-500 dark:text-blue-300 block mb-0.5">
                            Gramasi (Gram)
                          </label>
                          <input
                            type="number"
                            step="0.1"
                            min="0.1"
                            value={tier.weight}
                            onChange={(e) => handleWeightChange(idx, parseFloat(e.target.value) || 0)}
                            className={`w-full border font-extrabold px-2.5 py-1.5 rounded-xl text-xs focus:outline-none ${
                              isDark ? 'bg-slate-900 border-blue-800 text-white focus:border-amber-500' : 'bg-sky-50 border-sky-200 text-slate-900 focus:border-amber-500'
                            }`}
                          />
                        </div>

                        {/* Total Price Input */}
                        <div>
                          <label className="text-[10px] font-bold text-slate-500 dark:text-blue-300 block mb-0.5">
                            Harga Jual Kafa (Rp)
                          </label>
                          <input
                            type="number"
                            value={tier.totalPrice}
                            onChange={(e) => handleTierPriceChange(idx, parseInt(e.target.value) || 0)}
                            className={`w-full border font-black px-2.5 py-1.5 rounded-xl text-xs focus:outline-none ${
                              isDark ? 'bg-slate-900 border-blue-800 text-amber-300 focus:border-amber-500' : 'bg-sky-50 border-sky-200 text-amber-900 focus:border-amber-500'
                            }`}
                          />
                        </div>

                        {/* Stock Status Dropdown */}
                        <div>
                          <label className="text-[10px] font-bold text-slate-500 dark:text-blue-300 block mb-0.5">
                            Stok Sahabat Kafa
                          </label>
                          <select
                            value={tier.stockStatus}
                            onChange={(e) =>
                              handleTierStatusChange(idx, e.target.value as any)
                            }
                            className={`w-full border font-extrabold px-2 py-1.5 rounded-xl text-xs cursor-pointer focus:outline-none ${
                              isDark ? 'bg-slate-900 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                            }`}
                          >
                            <option value="Tersedia">Tersedia</option>
                            <option value="Terbatas">Stok Terbatas</option>
                            <option value="Habis">Habis (Kosong)</option>
                          </select>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-end gap-2 shrink-0 border-t lg:border-t-0 pt-2 lg:pt-0 border-slate-200 dark:border-blue-900">
                        <button
                          type="button"
                          onClick={() => handleDeleteTier(idx)}
                          className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer border border-transparent hover:border-rose-500/20"
                          title="Hapus Produk / Gramasi Ini"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`pt-4 border-t flex items-center justify-between gap-3 ${
                  isDark ? 'border-blue-900' : 'border-sky-100'
                }`}>
                  <button
                    type="button"
                    onClick={handleAddNewTier}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 hover:bg-emerald-100 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Tambah Gramasi Baru
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveAll}
                    className="px-6 py-2.5 rounded-xl font-black text-xs text-slate-950 bg-amber-500 hover:bg-amber-400 shadow-lg shadow-amber-500/30 flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Simpan Seluruh Perubahan
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: FAQ MANAGEMENT */}
            {activeTab === 'faqs' && (
              <div className="space-y-4">
                <div className={`p-4 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isDark ? 'bg-blue-950/80 border-blue-900 text-blue-200' : 'bg-sky-50 border-sky-200 text-slate-800'
                }`}>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-amber-500" />
                      Kelola Pertanyaan Umum (FAQ) Dashboard
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-blue-200">
                      Anda dapat mengubah, menambah, atau menghapus daftar pertanyaan & jawaban yang muncul di bagian FAQ pengunjung.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddNewFAQ}
                    className="px-3.5 py-2 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 shadow transition-all cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    Tambah FAQ Baru
                  </button>
                </div>

                <div className={`max-h-[26rem] overflow-y-auto pr-2 rounded-2xl border p-3 space-y-3 ${
                  isDark ? 'bg-slate-950 border-blue-900' : 'bg-slate-50 border-sky-200'
                }`}>
                  {faqs.map((faq, idx) => (
                    <div
                      key={faq.id || idx}
                      className={`p-4 rounded-2xl border space-y-2.5 transition-all ${
                        isDark ? 'bg-blue-950/80 border-blue-900' : 'bg-white border-sky-100 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                          FAQ #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteFAQ(idx)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                          title="Hapus FAQ Ini"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-blue-300 mb-1">
                          Pertanyaan (Question):
                        </label>
                        <input
                          type="text"
                          value={faq.q}
                          onChange={(e) => handleFAQQuestionChange(idx, e.target.value)}
                          className={`w-full font-extrabold text-xs p-2.5 rounded-xl border focus:outline-none ${
                            isDark ? 'bg-slate-900 border-blue-800 text-white focus:border-amber-500' : 'bg-sky-50/60 border-sky-200 text-slate-900 focus:border-amber-500'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-blue-300 mb-1">
                          Jawaban (Answer):
                        </label>
                        <textarea
                          rows={2}
                          value={faq.a}
                          onChange={(e) => handleFAQAnswerChange(idx, e.target.value)}
                          className={`w-full font-medium text-xs p-2.5 rounded-xl border focus:outline-none leading-relaxed ${
                            isDark ? 'bg-slate-900 border-blue-800 text-blue-100 focus:border-amber-500' : 'bg-sky-50/60 border-sky-200 text-slate-800 focus:border-amber-500'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`pt-4 border-t flex items-center justify-between gap-3 ${
                  isDark ? 'border-blue-900' : 'border-sky-100'
                }`}>
                  <button
                    type="button"
                    onClick={handleAddNewFAQ}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 hover:bg-emerald-100 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Tambah Pertanyaan Baru
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveAll}
                    className="px-6 py-2.5 rounded-xl font-black text-xs text-slate-950 bg-amber-500 hover:bg-amber-400 shadow-lg shadow-amber-500/30 flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Simpan Perubahan FAQ
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: BROADCAST WA PREVIEW & COPY */}
            {activeTab === 'broadcast' && (
              <div className="space-y-4">
                <div className={`p-4 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isDark ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-slate-800'
                }`}>
                  <div>
                    <h4 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
                      <Share2 className="w-4 h-4 text-emerald-500" />
                      Format Broadcast Daftar Harga WhatsApp
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-blue-200">
                      Teks di bawah diformat khusus dengan simbol bold (*), miring (_), dan emoji agar terlihat sangat rapi & profesional saat di-share ke grup atau kontak WA pelanggan.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyWhatsAppBroadcast}
                      className="px-4 py-2.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                      {isCopied ? 'Tersalin Ke Clipboard!' : 'Salin Format WA'}
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenShareWhatsApp}
                      className="px-4 py-2.5 rounded-xl text-xs font-black bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                      Share Langsung WA
                    </button>
                  </div>
                </div>

                {/* Textarea Preview */}
                <div className="relative">
                  <label className="block text-xs font-bold text-slate-700 dark:text-blue-200 mb-1">
                    Preview Teks Broadcast WA (Dapat Langsung Di-Copy):
                  </label>
                  <textarea
                    readOnly
                    rows={14}
                    value={getCurrentBroadcastText()}
                    className={`w-full font-mono text-xs p-4 rounded-2xl border leading-relaxed focus:outline-none ${
                      isDark
                        ? 'bg-slate-950 border-blue-900 text-emerald-300'
                        : 'bg-slate-900 text-emerald-300 border-slate-700'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleCopyWhatsAppBroadcast}
                    className="absolute top-8 right-4 px-3 py-1.5 rounded-lg text-xs font-extrabold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </button>
                </div>
              </div>
            )}

            {/* TAB 5: CONFIG & ANNOUNCEMENT */}
            {activeTab === 'config' && (
              <div className="space-y-4 max-h-[28rem] overflow-y-auto pr-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Store Name */}
                  <div>
                    <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      Nama Toko / Platform
                    </label>
                    <input
                      type="text"
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      placeholder="e.g. Emas Kafa Official"
                      className={`w-full font-bold text-xs p-3 rounded-xl focus:outline-none border ${
                        isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* Tagline */}
                  <div>
                    <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      Tagline / Sub-judul
                    </label>
                    <input
                      type="text"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      placeholder="e.g. Pusat Emas Batangan 24 Karat"
                      className={`w-full font-medium text-xs p-3 rounded-xl focus:outline-none border ${
                        isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* Website URL */}
                  <div>
                    <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      Link Website Resmi (Untuk Broadcast WA)
                    </label>
                    <input
                      type="text"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="e.g. https://emaskafa.com (Kosongkan jika otomatis)"
                      className={`w-full font-medium text-xs p-3 rounded-xl focus:outline-none border ${
                        isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                      }`}
                    />
                    <p className="text-[10px] text-slate-500 dark:text-blue-300 mt-1">
                      Link ini akan dicantumkan di bagian bawah teks broadcast WA yang dicopy.
                    </p>
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      Nomor WhatsApp Admin (Format 628...)
                    </label>
                    <input
                      type="text"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="6281298765432"
                      className={`w-full font-bold text-xs p-3 rounded-xl focus:outline-none border ${
                        isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* WhatsApp CS Name */}
                  <div>
                    <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      Nama Layanan CS WhatsApp
                    </label>
                    <input
                      type="text"
                      value={whatsappName}
                      onChange={(e) => setWhatsappName(e.target.value)}
                      placeholder="e.g. Tim Layanan Emas Kafa"
                      className={`w-full font-bold text-xs p-3 rounded-xl focus:outline-none border ${
                        isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* PIN Admin */}
                  <div>
                    <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      PIN Keamanan Admin
                    </label>
                    <input
                      type="text"
                      value={adminPin}
                      onChange={(e) => setAdminPin(e.target.value)}
                      placeholder="kafa2026"
                      className={`w-full font-mono font-bold text-xs p-3 rounded-xl focus:outline-none border ${
                        isDark ? 'bg-blue-950 border-blue-800 text-amber-300' : 'bg-sky-50 border-sky-200 text-amber-900'
                      }`}
                    />
                  </div>

                  {/* Operating Hours */}
                  <div>
                    <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      Jam Operasional Toko
                    </label>
                    <input
                      type="text"
                      value={operatingHours}
                      onChange={(e) => setOperatingHours(e.target.value)}
                      placeholder="e.g. Senin - Sabtu: 08:30 - 17:00 WIB"
                      className={`w-full font-medium text-xs p-3 rounded-xl focus:outline-none border ${
                        isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* Theme Color Picker */}
                  <div>
                    <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      Tema Tampilan Dashboard
                    </label>
                    <select
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value as 'biru-awan' | 'royal-navy')}
                      className={`w-full font-bold text-xs p-3 rounded-xl focus:outline-none border cursor-pointer ${
                        isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                      }`}
                    >
                      <option value="biru-awan">Biru Awan Cerah (Soft Cloud Blue)</option>
                      <option value="royal-navy">Royal Navy Dark (Premium Dark)</option>
                    </select>
                  </div>
                </div>

                {/* Store Address */}
                <div>
                  <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                    Alamat Lengkap Toko / Kantor
                  </label>
                  <input
                    type="text"
                    value={storeAddress}
                    onChange={(e) => setStoreAddress(e.target.value)}
                    placeholder="Alamat kantor / galeri..."
                    className={`w-full font-medium text-xs p-3 rounded-xl focus:outline-none border ${
                      isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
                    }`}
                  />
                </div>

                {/* CUSTOM DASHBOARD TEXTS & LABELS */}
                <div className={`p-4 rounded-2xl border space-y-4 ${
                  isDark ? 'bg-blue-950/60 border-blue-800' : 'bg-sky-50/70 border-sky-200'
                }`}>
                  <h5 className="font-extrabold text-xs uppercase tracking-wider text-amber-600 dark:text-amber-300 flex items-center gap-1.5">
                    ✨ Custom Judul & Label Tampilan Dashboard
                  </h5>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 dark:text-amber-300 mb-1">
                        Judul Utama Dashboard (Teks Atas)
                      </label>
                      <input
                        type="text"
                        value={dashboardTitle}
                        onChange={(e) => setDashboardTitle(e.target.value)}
                        placeholder="Dashboard Harga Emas Batangan Antam & UBS"
                        className={`w-full font-extrabold text-xs p-3 rounded-xl focus:outline-none border ${
                          isDark ? 'bg-slate-900 border-blue-800 text-white' : 'bg-white border-sky-200 text-slate-900'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-amber-300 mb-1">
                          Teks Tombol Konsultasi Pemesanan Emas
                        </label>
                        <input
                          type="text"
                          value={orderButtonText}
                          onChange={(e) => setOrderButtonText(e.target.value)}
                          placeholder="Konsultasi Pesanan Emas"
                          className={`w-full font-bold text-xs p-3 rounded-xl focus:outline-none border ${
                            isDark ? 'bg-slate-900 border-blue-800 text-white' : 'bg-white border-sky-200 text-slate-900'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-amber-300 mb-1">
                          Teks Tombol Konsultasi Buyback
                        </label>
                        <input
                          type="text"
                          value={buybackButtonText}
                          onChange={(e) => setBuybackButtonText(e.target.value)}
                          placeholder="Konsultasi Buyback Emas"
                          className={`w-full font-bold text-xs p-3 rounded-xl focus:outline-none border ${
                            isDark ? 'bg-slate-900 border-blue-800 text-white' : 'bg-white border-sky-200 text-slate-900'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-amber-300 mb-1">
                          Label Tab Antam (CertiCard)
                        </label>
                        <input
                          type="text"
                          value={tabAntamLabel}
                          onChange={(e) => setTabAntamLabel(e.target.value)}
                          placeholder="ANTAM CertiCard 24K"
                          className={`w-full font-bold text-xs p-3 rounded-xl focus:outline-none border ${
                            isDark ? 'bg-slate-900 border-blue-800 text-white' : 'bg-white border-sky-200 text-slate-900'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-amber-300 mb-1">
                          Label Tab UBS / Lotus
                        </label>
                        <input
                          type="text"
                          value={tabUbsLabel}
                          onChange={(e) => setTabUbsLabel(e.target.value)}
                          placeholder="UBS Gold / Lotus"
                          className={`w-full font-bold text-xs p-3 rounded-xl focus:outline-none border ${
                            isDark ? 'bg-slate-900 border-blue-800 text-white' : 'bg-white border-sky-200 text-slate-900'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ticker Announcement */}
                <div>
                  <label className="block text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                    Teks Ticker Pengumuman Dashboard
                  </label>
                  <textarea
                    rows={2}
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    className={`w-full text-xs p-3 rounded-xl focus:outline-none border ${
                      isDark
                        ? 'bg-blue-950 border-blue-800 text-white focus:border-amber-500'
                        : 'bg-sky-50 border-sky-200 text-slate-900 focus:border-amber-500'
                    }`}
                  />
                </div>

                {/* DEDICATED PIN SECURITY CARD */}
                <div className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
                  isDark ? 'bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 border-amber-500/40' : 'bg-gradient-to-r from-amber-50/90 via-sky-50/80 to-amber-50/90 border-amber-300'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3 border-amber-500/20">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                        <KeyRound className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                          Ganti PIN / Password Admin
                        </h5>
                        <p className="text-[11px] text-slate-600 dark:text-blue-200">
                          Ubah PIN keamanan Admin agar hanya orang berwenang yang dapat mengakses.
                        </p>
                      </div>
                    </div>
                    <span className="self-start sm:self-auto text-[10px] font-black px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 shadow-sm">
                      PIN Aktif: {adminPin}
                    </span>
                  </div>

                  <form onSubmit={handleChangeAdminPin} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-amber-300 mb-1">
                          PIN Lama Saat Ini
                        </label>
                        <input
                          type="password"
                          value={oldPinInput}
                          onChange={(e) => setOldPinInput(e.target.value)}
                          placeholder="Masukkan PIN Lama..."
                          className={`w-full font-bold text-xs p-3 min-h-[44px] rounded-xl focus:outline-none border ${
                            isDark ? 'bg-blue-950 border-blue-800 text-white focus:border-amber-500' : 'bg-white border-amber-200 text-slate-900 focus:border-amber-500'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-amber-300 mb-1">
                          PIN Baru (Min. 4 Karakter)
                        </label>
                        <input
                          type="password"
                          value={newPinInput}
                          onChange={(e) => setNewPinInput(e.target.value)}
                          placeholder="Masukkan PIN Baru..."
                          className={`w-full font-bold text-xs p-3 min-h-[44px] rounded-xl focus:outline-none border ${
                            isDark ? 'bg-blue-950 border-blue-800 text-white focus:border-amber-500' : 'bg-white border-amber-200 text-slate-900 focus:border-amber-500'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-amber-300 mb-1">
                          Konfirmasi PIN Baru
                        </label>
                        <input
                          type="password"
                          value={confirmNewPinInput}
                          onChange={(e) => setConfirmNewPinInput(e.target.value)}
                          placeholder="Ulangi PIN Baru..."
                          className={`w-full font-bold text-xs p-3 min-h-[44px] rounded-xl focus:outline-none border ${
                            isDark ? 'bg-blue-950 border-blue-800 text-white focus:border-amber-500' : 'bg-white border-amber-200 text-slate-900 focus:border-amber-500'
                          }`}
                        />
                      </div>
                    </div>

                    {pinChangeMsg && (
                      <p className={`text-xs font-bold p-3 rounded-xl flex items-center gap-2 ${
                        pinChangeMsg.isError
                          ? 'bg-rose-500/20 text-rose-600 dark:text-rose-300 border border-rose-500/30'
                          : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {pinChangeMsg.isError ? <AlertCircle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
                        {pinChangeMsg.text}
                      </p>
                    )}

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        className="px-4 py-2.5 min-h-[44px] rounded-xl font-extrabold text-xs text-slate-950 bg-amber-500 hover:bg-amber-400 shadow-md shadow-amber-500/20 flex items-center gap-2 cursor-pointer transition-all"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Perbarui PIN Admin Sekarang
                      </button>
                    </div>
                  </form>
                </div>

                {/* Hide Out of Stock Checkbox */}
                <div className={`p-3 rounded-xl border flex items-center justify-between ${
                  isDark ? 'bg-blue-950/80 border-blue-900' : 'bg-sky-50 border-sky-200'
                }`}>
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">
                      Sembunyikan Stok Kosong?
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-blue-300">
                      Jika diaktifkan, pecahan yang habis tidak akan muncul di tabel pengunjung
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={hideOutOfStock}
                    onChange={(e) => setHideOutOfStock(e.target.checked)}
                    className="w-5 h-5 accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className={`pt-4 border-t flex justify-end ${
                  isDark ? 'border-blue-900' : 'border-sky-100'
                }`}>
                  <button
                    type="button"
                    onClick={handleSaveAll}
                    className="px-6 py-2.5 rounded-xl font-black text-xs text-slate-950 bg-amber-500 hover:bg-amber-400 shadow-lg shadow-amber-500/30 flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Simpan Seluruh Pengaturan
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
