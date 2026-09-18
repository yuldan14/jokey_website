import React from 'react';
import { NavTab } from '../types';

interface HeaderProps {
  currentTab: NavTab;
  onOpenConsult: () => void;
}

const TAB_SUBTITLES: Record<NavTab, string> = {
  summary: 'Executive Summary & Proof',
  arsitektur: 'Arsitektur Solusi & Alur Data',
  pricelist: 'Pilihan Paket & Transparansi Biaya',
  roadmap: 'Timeline Rilis < 3 Minggu',
};

export const Header: React.FC<HeaderProps> = ({ currentTab, onOpenConsult }) => {
  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-[#000e26]/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(0,0,0,0.45)] border-b border-[#434655]/20">
      <div className="h-16 px-4 flex items-center justify-between gap-2 max-w-[640px] mx-auto">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <img
            alt="jokey.website logo"
            className="h-8 w-auto object-contain flex-shrink-0 rounded"
            src="/logo.png"
          />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[14px] text-[#d7e2ff] font-bold tracking-tight truncate">
                jokey.website
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00a6e0]/20 text-[#7bd0ff] text-[10px] uppercase font-semibold tracking-wider flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7bd0ff] animate-pulse"></span>
                Proposal 2025
              </span>
            </div>
            <span className="text-[12px] text-[#c3c6d7] truncate">
              {TAB_SUBTITLES[currentTab]}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            id="btn-header-consult"
            onClick={onOpenConsult}
            className="h-10 sm:h-11 px-3 sm:px-3.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-[#eeefff] text-[12px] sm:text-[14px] font-semibold flex items-center gap-1.5 transition-all active:scale-95 shadow-[0_0_16px_rgba(37,99,235,0.4)] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">chat_bubble</span>
            <span className="hidden sm:inline">Konsultasi</span>
          </button>
          <div
            className="w-8 h-8 rounded-full bg-[#b4c5ff] flex items-center justify-center flex-shrink-0 cursor-pointer text-[#002a78] hover:opacity-90 transition-opacity"
            title="Profil Pengunjung / Klien"
          >
            <span className="material-symbols-outlined text-[#002a78] text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  );
};
