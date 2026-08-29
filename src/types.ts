export type GoldBrand = 'Antam CertiCard' | 'UBS Gold' | string;

export interface WeightTier {
  brand: string;
  weight: number; // in grams e.g. 0.5, 1, 2, 3, 5, 10, 25, 50, 100
  label: string;  // e.g. "1 Gram (Antam CertiCard)"
  pricePerGram?: number; 
  totalPrice: number;   
  stockStatus: 'Tersedia' | 'Terbatas' | 'Habis';
  isPromo?: boolean;
  promoLabel?: string;
  isCustomPrice?: boolean; // if admin manually set a price
}

export interface StoreConfig {
  storeName: string;
  tagline: string;
  whatsappNumber: string; 
  whatsappName: string;
  websiteUrl?: string;
  storeAddress: string;
  operatingHours: string;
  announcement: string;
  adminPin: string; 
  hideOutOfStock: boolean; // Option to hide out-of-stock tiers or show "Habis" badge
  themeColor: 'biru-awan' | 'royal-navy'; // Theme (Biru Awan Cerah or Royal Navy Dark)
  // Customization fields requested by user
  dashboardTitle?: string;     // Custom title for Dashboard (default: "Dashboard Harga Emas Batangan Antam & UBS")
  orderButtonText?: string;    // Custom label for order button (default: "Konsultasi Pesanan Emas")
  buybackButtonText?: string;  // Custom label for buyback button (default: "Konsultasi Buyback")
  tabAntamLabel?: string;      // Custom label for Antam tab (default: "ANTAM CertiCard 24K")
  tabUbsLabel?: string;        // Custom label for UBS tab (default: "UBS Gold / Lotus")
}

export interface FAQItem {
  id: string;
  q: string;
  a: string;
}

export interface EmasKafaData {
  lastUpdated: string; 
  baseSellingPriceAntam: number; // 1 gram Antam
  baseSellingPriceUbs: number;   // 1 gram UBS
  baseBuybackPrice: number;      // 1 gram buyback
  previousBaseSellingPriceAntam: number; 
  previousBaseSellingPriceUbs: number;
  weightTiers: WeightTier[];
  config: StoreConfig;
  faqs?: FAQItem[];
}
