import React, { useState } from 'react';
import { HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';
import { FAQItem } from '../types';

interface CertificationsAndFAQProps {
  isDark?: boolean;
  faqs?: FAQItem[];
  whatsappNumber?: string;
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

export const CertificationsAndFAQ: React.FC<CertificationsAndFAQProps> = ({
  isDark = false,
  faqs = DEFAULT_FAQS,
  whatsappNumber = '6281298765432',
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const displayFaqs = faqs && faqs.length > 0 ? faqs : DEFAULT_FAQS;

  return (
    <div className={`rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl border transition-all ${
      isDark
        ? 'bg-slate-900/90 border-blue-900/80 text-white'
        : 'bg-white border-sky-200 text-slate-800'
    }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-sky-100 dark:border-blue-900/80">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <HelpCircle className="w-5 h-5 text-amber-500 shrink-0" />
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Pertanyaan Umum (FAQ)
            </h2>
          </div>
          <p className={`text-xs font-medium ${isDark ? 'text-blue-200/80' : 'text-slate-600'}`}>
            Informasi lengkap seputar pemesanan, layanan Sahabat Kafa, dan konsultasi buyback via WhatsApp.
          </p>
        </div>

        <button
          onClick={() => {
            const text = `Halo Admin Sahabat Kafa, saya mau bertanya mengenai transaksi emas batangan.`;
            window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
          }}
          className="self-start sm:self-center px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm flex items-center gap-1.5 transition-all cursor-pointer min-h-[40px]"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-current" />
          <span>Tanya Admin WA</span>
        </button>
      </div>

      <div className="space-y-3">
        {displayFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div
              key={faq.id || idx}
              className={`rounded-2xl border overflow-hidden transition-all ${
                isDark
                  ? 'border-blue-900/80 bg-blue-950/60'
                  : 'border-sky-100 bg-sky-50/40'
              }`}
            >
              <button
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                className={`w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-extrabold transition-colors min-h-[48px] cursor-pointer ${
                  isDark
                    ? 'text-white hover:text-amber-300'
                    : 'text-slate-900 hover:text-amber-800'
                }`}
              >
                <span className="leading-snug">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-amber-500 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className={`p-4 pt-0 text-xs sm:text-sm leading-relaxed border-t ${
                  isDark
                    ? 'text-blue-200/90 border-blue-900/50'
                    : 'text-slate-700 border-sky-100'
                }`}>
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
