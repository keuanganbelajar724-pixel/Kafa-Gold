import React, { useState, useEffect } from 'react';
import { EmasKafaData } from './types';
import { initialEmasKafaData } from './data/initialData';
import { Header } from './components/Header';
import { TickerBanner } from './components/TickerBanner';
import { LivePriceSummary } from './components/LivePriceSummary';
import { PriceTable } from './components/PriceTable';
import { CertificationsAndFAQ } from './components/CertificationsAndFAQ';
import { AdminModal } from './components/AdminModal';
import { Footer } from './components/Footer';
import { subscribeToStoreData, saveStoreDataToFirebase } from './lib/firebase';

const STORAGE_KEY = 'EMAS_KAFA_DATA_V2';

export default function App() {
  // Main data state backed by Firebase & fallback to localStorage
  const [data, setData] = useState<EmasKafaData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.baseSellingPriceAntam) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn('Failed to load local storage data, using defaults:', err);
    }
    return initialEmasKafaData;
  });

  const [isFirebaseSynced, setIsFirebaseSynced] = useState<boolean>(false);

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Admin Modal and Auth State
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Real-time Firebase Firestore Sync
  useEffect(() => {
    const unsubscribe = subscribeToStoreData(
      (firestoreData) => {
        if (firestoreData && firestoreData.baseSellingPriceAntam) {
          setData(firestoreData);
          setIsFirebaseSynced(true);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(firestoreData));
          } catch (e) {
            console.error('Failed to update local storage backup:', e);
          }
        }
      },
      (err) => {
        console.warn('Firestore subscription fallback to local storage:', err);
        setIsFirebaseSynced(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Save data to Firebase Firestore & local backup
  const handleSaveData = async (newData: EmasKafaData) => {
    setData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }

    try {
      await saveStoreDataToFirebase(newData);
      setIsFirebaseSynced(true);
    } catch (err) {
      console.error('Failed to save data to Firebase Firestore:', err);
    }
  };

  const handleToggleTheme = (newTheme: 'biru-awan' | 'royal-navy') => {
    const updated = {
      ...data,
      config: {
        ...data.config,
        themeColor: newTheme,
      },
    };
    handleSaveData(updated);
  };

  const isDark = data.config.themeColor === 'royal-navy';

  // Background styling mapping based on selected theme
  const getThemeBackgroundClass = () => {
    switch (data.config.themeColor) {
      case 'biru-awan':
        return 'bg-gradient-to-b from-sky-50 via-sky-100/60 to-blue-50 text-slate-800';
      case 'royal-navy':
      default:
        return 'bg-gradient-to-b from-[#0b1329] via-[#0f172a] to-[#080d1a] text-slate-100';
    }
  };

  return (
    <div className={`min-h-screen ${getThemeBackgroundClass()} font-sans selection:bg-amber-500 selection:text-slate-950 flex flex-col justify-between transition-colors duration-500`}>
      <div>
        {/* Sticky Header */}
        <Header
          config={data.config}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenAdminModal={() => setIsAdminModalOpen(true)}
          isLoggedIn={isLoggedIn}
          onToggleTheme={handleToggleTheme}
        />

        {/* Marquee Announcement Banner */}
        <TickerBanner
          announcement={data.config.announcement}
          onExplore={() => setActiveTab('faq')}
          isDark={isDark}
        />

        {/* Main View Container */}
        <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
          {/* TAB 1: DASHBOARD (OVERVIEW) */}
          {activeTab === 'dashboard' && (
            <>
              {/* Hero Live Price Summary */}
              <LivePriceSummary
                data={data}
                onOpenCalculator={() => setActiveTab('faq')}
                onOpenAdminModal={() => setIsAdminModalOpen(true)}
                onSelectTab={setActiveTab}
              />

              {/* Price Tier Table */}
              <PriceTable
                tiers={data.weightTiers}
                config={data.config}
              />

              {/* Certifications and FAQ */}
              <CertificationsAndFAQ
                isDark={isDark}
                faqs={data.faqs}
                whatsappNumber={data.config.whatsappNumber}
              />
            </>
          )}

          {/* TAB 2: FAQ & TENTANG */}
          {activeTab === 'faq' && (
            <div className="space-y-8 animate-fadeIn">
              <CertificationsAndFAQ
                isDark={isDark}
                faqs={data.faqs}
                whatsappNumber={data.config.whatsappNumber}
              />
            </div>
          )}
        </main>
      </div>

      {/* Admin Price Update Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        data={data}
        onSaveData={handleSaveData}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />

      {/* Footer */}
      <Footer
        config={data.config}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        isLoggedIn={isLoggedIn}
      />
    </div>
  );
}
