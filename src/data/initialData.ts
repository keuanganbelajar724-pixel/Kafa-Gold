import { EmasKafaData } from '../types';
import { generateWeightTiersFromBase } from '../utils/formatters';

const BASE_SELLING_ANTAM = 1485000; // Rp 1.485.000 / gram Antam
const BASE_SELLING_UBS   = 1472000; // Rp 1.472.000 / gram UBS
const BASE_BUYBACK_PRICE = 1365000; // Rp 1.365.000 / gram Buyback

const PREV_SELLING_ANTAM = 1478000; // Yesterday price for Antam (+Rp 7.000)
const PREV_SELLING_UBS   = 1466000; // Yesterday price for UBS (+Rp 6.000)

export const initialEmasKafaData: EmasKafaData = {
  lastUpdated: 'Kamis, 06 Ags 2026 • 09:00 WIB',
  baseSellingPriceAntam: BASE_SELLING_ANTAM,
  baseSellingPriceUbs: BASE_SELLING_UBS,
  baseBuybackPrice: BASE_BUYBACK_PRICE,
  previousBaseSellingPriceAntam: PREV_SELLING_ANTAM,
  previousBaseSellingPriceUbs: PREV_SELLING_UBS,
  weightTiers: generateWeightTiersFromBase(BASE_SELLING_ANTAM, BASE_SELLING_UBS),
  config: {
    storeName: 'Emas Kafa Official',
    tagline: 'Pusat Emas Batangan 24 Karat (99.99%) Ready Stock & Konsultasi Sahabat Kafa',
    whatsappNumber: '6281298765432',
    whatsappName: 'Tim Layanan Emas Kafa',
    websiteUrl: '',
    storeAddress: 'Gedung Kafa Financial Tower Lt. 3, Jl. MH Thamrin No. 88, Jakarta Pusat',
    operatingHours: 'Senin - Sabtu: 08:30 - 17:00 WIB',
    announcement: '🔥 HARGA EMAS KAFA HARI INI: Emas Batangan Ready Stock Pecahan 0.5 Gram s/d 100 Gram! Konsultasi Gratis WA!',
    adminPin: 'kafa2026',
    hideOutOfStock: false,
    themeColor: 'biru-awan',
    dashboardTitle: 'Dashboard Harga Emas Batangan Antam & UBS',
    orderButtonText: 'Konsultasi Pesanan Emas',
    buybackButtonText: 'Konsultasi Buyback Emas',
    tabAntamLabel: 'ANTAM CertiCard 24K',
    tabUbsLabel: 'UBS Gold / Lotus',
  },
  faqs: [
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
      a: 'Karena harga buyback bervariasi tergantung jenis merek, kemasan, gramasi, serta kondisi fisik fisik emas batangan Anda. Konsultasi langsung via WA memberikan kepastian harga tercepat dan terbaik secara transparan.',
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
  ],
};
