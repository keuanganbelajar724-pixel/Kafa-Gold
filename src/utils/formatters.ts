import { WeightTier, GoldBrand, EmasKafaData } from '../types';

/**
 * Formats a number as Indonesian Rupiah (e.g. 1485000 -> "Rp 1.485.000")
 */
export function formatRupiah(amount: number): string {
  if (isNaN(amount) || amount === null) return 'Rp 0';
  return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

/**
 * Formats a number with ID locale (e.g. 1485000 -> "1.485.000")
 */
export function formatNumber(amount: number): string {
  if (isNaN(amount) || amount === null) return '0';
  return Math.round(amount).toLocaleString('id-ID');
}

/**
 * Generates weight tiers for both Antam CertiCard & UBS Gold (0.5g up to 100g / 1000g)
 */
export function generateWeightTiersFromBase(
  basePriceAntam: number,
  basePriceUbs: number
): WeightTier[] {
  const weights = [
    { weight: 0.5, labelWeight: '0.5 Gram', antamPremium: 8.5, ubsPremium: 7.5 },
    { weight: 1, labelWeight: '1 Gram', antamPremium: 0, ubsPremium: -0.5 },
    { weight: 2, labelWeight: '2 Gram', antamPremium: -0.8, ubsPremium: -1.2 },
    { weight: 3, labelWeight: '3 Gram', antamPremium: -1.2, ubsPremium: -1.5 },
    { weight: 5, labelWeight: '5 Gram', antamPremium: -1.8, ubsPremium: -2.0 },
    { weight: 10, labelWeight: '10 Gram', antamPremium: -2.4, ubsPremium: -2.6 },
    { weight: 25, labelWeight: '25 Gram', antamPremium: -2.8, ubsPremium: -3.0 },
    { weight: 50, labelWeight: '50 Gram', antamPremium: -3.2, ubsPremium: -3.4 },
    { weight: 100, labelWeight: '100 Gram', antamPremium: -3.5, ubsPremium: -3.7 },
    { weight: 250, labelWeight: '250 Gram', antamPremium: -3.8, ubsPremium: -4.0 },
    { weight: 500, labelWeight: '500 Gram', antamPremium: -4.0, ubsPremium: -4.2 },
    { weight: 1000, labelWeight: '1000 Gram (1 Kg)', antamPremium: -4.2, ubsPremium: -4.5 },
  ];

  const tiers: WeightTier[] = [];

  // Generate Antam tiers
  weights.forEach((w) => {
    const pricePerGram = Math.round(basePriceAntam * (1 + w.antamPremium / 100));
    const totalPrice = Math.round(pricePerGram * w.weight);

    tiers.push({
      brand: 'Antam CertiCard',
      weight: w.weight,
      label: `${w.labelWeight} - Antam CertiCard`,
      pricePerGram,
      totalPrice,
      stockStatus: w.weight >= 500 ? 'Terbatas' : 'Tersedia',
      isPromo: w.weight === 5 || w.weight === 10,
      promoLabel: w.weight === 5 ? 'Terfavorit' : w.weight === 10 ? 'Best Seller' : undefined,
    });
  });

  // Generate UBS tiers
  weights.forEach((w) => {
    const pricePerGram = Math.round(basePriceUbs * (1 + w.ubsPremium / 100));
    const totalPrice = Math.round(pricePerGram * w.weight);

    tiers.push({
      brand: 'UBS Gold',
      weight: w.weight,
      label: `${w.labelWeight} - UBS Gold`,
      pricePerGram,
      totalPrice,
      stockStatus: w.weight >= 250 ? 'Terbatas' : 'Tersedia',
      isPromo: w.weight === 1 || w.weight === 25,
      promoLabel: w.weight === 1 ? 'Paling Laris' : w.weight === 25 ? 'Promo Hemat' : undefined,
    });
  });

  return tiers;
}

/**
 * Format current date in Indonesian format e.g. "Kamis, 06 Ags 2026 • 15:45 WIB"
 */
export function formatIndonesianDateTime(dateObj: Date = new Date()): string {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];

  const dayName = days[dateObj.getDay()];
  const date = String(dateObj.getDate()).padStart(2, '0');
  const monthName = months[dateObj.getMonth()];
  const year = dateObj.getFullYear();
  const hours = String(dateObj.getHours()).padStart(2, '0');
  const mins = String(dateObj.getMinutes()).padStart(2, '0');

  return `${dayName}, ${date} ${monthName} ${year} • ${hours}:${mins} WIB`;
}

/**
 * Format date for history chart e.g. "06 Ags"
 */
export function formatShortDate(dateStr: string): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const monthIdx = parseInt(parts[1], 10) - 1;
    return `${parseInt(parts[2], 10)} ${months[monthIdx] || ''}`;
  }
  return dateStr;
}

/**
 * Generates a clean, beautifully formatted WhatsApp broadcast text for price updates
 */
export function generateWhatsAppPriceBroadcast(data: EmasKafaData): string {
  const storeName = data.config.storeName || 'EMAS KAFA OFFICIAL';
  const webLink = data.config.websiteUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  const brands = Array.from(new Set(data.weightTiers.map((t) => t.brand)));
  const orderLabel = data.config.orderButtonText || 'Konsultasi Pesanan Emas';
  const buybackLabel = data.config.buybackButtonText || 'Konsultasi Buyback Emas';

  let text = `👑 *${storeName.toUpperCase()}* 👑\n`;
  text += `✨ *${(data.config.dashboardTitle || 'KATALOG HARGA EMAS BATANGAN 24K').toUpperCase()}* ✨\n`;
  text += `📅 _Update Resmi: ${data.lastUpdated}_\n`;
  text += `══════════════════════════\n\n`;

  // Base 1 Gram Reference Prices
  if (data.baseSellingPriceAntam > 0 || data.baseSellingPriceUbs > 0) {
    text += `🔥 *HARGA ACUAN 1 GRAM HARI INI:* \n`;
    if (data.baseSellingPriceAntam > 0) text += `▫️ Antam CertiCard : *${formatRupiah(data.baseSellingPriceAntam)}*\n`;
    if (data.baseSellingPriceUbs > 0) text += `▫️ UBS Gold / Lotus : *${formatRupiah(data.baseSellingPriceUbs)}*\n`;
    if (data.baseBuybackPrice > 0) text += `▫️ Ref. Buyback (Beli) : *${formatRupiah(data.baseBuybackPrice)}*\n`;
    text += `\n`;
  }

  // Tiers grouped by Brand
  brands.forEach((brandName) => {
    const tiers = data.weightTiers.filter((t) => t.brand === brandName);
    if (tiers.length === 0) return;

    let brandHeader = brandName.toUpperCase();
    if (brandName.toLowerCase().includes('antam') && data.config.tabAntamLabel) {
      brandHeader = data.config.tabAntamLabel.toUpperCase();
    } else if (brandName.toLowerCase().includes('ubs') && data.config.tabUbsLabel) {
      brandHeader = data.config.tabUbsLabel.toUpperCase();
    }

    text += `🏆 *DAFTAR HARGA ${brandHeader} (24K 99.99%)*\n`;
    tiers.forEach((t) => {
      const statusIcon =
        t.stockStatus === 'Tersedia'
          ? '✅ Ready'
          : t.stockStatus === 'Terbatas'
          ? '⚡ Stok Sisa Sedikit'
          : '❌ Habis';
      const promoText = t.isPromo && t.promoLabel ? ` (${t.promoLabel})` : '';
      text += `• *${t.weight} gr* : *${formatRupiah(t.totalPrice)}* [${statusIcon}]${promoText}\n`;
    });
    text += `\n`;
  });

  // Website Link Section
  text += `🌐 *CEK TAMPILAN PRICELIST & STOK REALTIME:* \n`;
  if (webLink) {
    text += `👉 ${webLink}\n\n`;
  } else {
    text += `👉 Akses website resmi kami untuk rincian lengkap!\n\n`;
  }

  // WhatsApp CS & Buyback Consultation Section
  text += `💬 *${orderLabel.toUpperCase()} & ${buybackLabel.toUpperCase()}:* \n`;
  text += `Dapatkan rekomendasi pecahan & estimasi harga buyback emas batangan Anda secara gratis!\n`;
  text += `📲 Chat Admin: https://wa.me/${data.config.whatsappNumber}\n\n`;
  text += `_Note: Harga sewaktu-waktu dapat diperbarui mengikuti pergerakan pasar emas._`;

  return text;
}
