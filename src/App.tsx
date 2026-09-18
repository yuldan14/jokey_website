import React, { useState } from 'react';
import { NavTab } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { SummaryView } from './components/SummaryView';
import { ArchitectureView } from './components/ArchitectureView';
import { PricelistView } from './components/PricelistView';
import { RoadmapView } from './components/RoadmapView';
import { ConsultationModal } from './components/ConsultationModal';
import { TechDetailModal } from './components/TechDetailModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('summary');
  const [isConsultModalOpen, setIsConsultModalOpen] = useState<boolean>(false);
  const [preselectedPackage, setPreselectedPackage] = useState<string>('Growth Operational Suite');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleShare = async () => {
    const shareData = {
      title: 'jokey.website - Proposal & Company Profile 2025',
      text: 'Website, Dashboard & Sistem Digital untuk Bisnis yang Ingin Bekerja Lebih Efisien. Studi Kasus PT BUMA.',
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        showToast('Dokumen proposal berhasil dibagikan!');
        return;
      } catch (err) {
        // Fallback to clipboard if user dismissed or error
      }
    }

    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Tautan proposal berhasil disalin ke papan klip!');
      } catch (e) {
        showToast('Tautan proposal: ' + window.location.href);
      }
    } else {
      showToast('Tautan proposal berhasil disalin!');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleOpenConsult = (pkgName?: string) => {
    if (pkgName) {
      setPreselectedPackage(pkgName);
    }
    setIsConsultModalOpen(true);
  };

  return (
    <div className="bg-[#04132b] font-['Plus_Jakarta_Sans'] text-[#d7e2ff] min-h-screen flex flex-col relative selection:bg-[#2563eb] selection:text-white">
      {/* Fixed Header */}
      <Header
        currentTab={currentTab}
        onOpenConsult={() => handleOpenConsult('Growth Operational Suite')}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full pt-16 pb-24 flex flex-col">
        {currentTab === 'summary' && (
          <SummaryView
            onNavigate={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onShare={handleShare}
            onSelectTech={(tech) => setSelectedTech(tech)}
          />
        )}

        {currentTab === 'arsitektur' && (
          <ArchitectureView
            onNavigate={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenConsult={() => handleOpenConsult('Arsitektur Solusi')}
          />
        )}

        {currentTab === 'pricelist' && (
          <PricelistView
            onNavigate={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenConsultWithTier={(tier) => handleOpenConsult(tier)}
          />
        )}

        {currentTab === 'roadmap' && (
          <RoadmapView
            onNavigate={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenConsult={() => handleOpenConsult('Roadmap & Timeline')}
          />
        )}
      </main>

      {/* Floating Animated Toast */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#00a6e0] text-[#001e2c] text-[13px] font-semibold shadow-xl border border-white/20 transition-all animate-fadeIn flex items-center gap-2 max-w-[90vw] text-center">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Fixed Bottom Navigation */}
      <BottomNav
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        preselectedPackage={preselectedPackage}
      />

      {/* Tech Detail Modal */}
      <TechDetailModal
        techName={selectedTech}
        onClose={() => setSelectedTech(null)}
      />
    </div>
  );
}
