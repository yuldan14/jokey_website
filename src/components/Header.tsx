import React from "react";
import { NavTab } from "../types";

interface HeaderProps {
  currentTab: NavTab;
  onOpenConsult: () => void;
}

const TAB_SUBTITLES: Record<NavTab, string> = {
  summary: "Executive Summary & Proof",
  arsitektur: "Arsitektur Solusi & Alur Data",
  pricelist: "Pilihan Paket & Transparansi Biaya",
  roadmap: "Timeline Rilis < 3 Minggu",
};

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onOpenConsult,
}) => {
  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-[#000e26]/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(0,0,0,0.45)] border-b border-[#434655]/20">
      <div
        className="
          h-16
          px-4
          sm:px-5
          md:px-8
          lg:px-10
          flex
          items-center
          justify-between
          gap-2
          md:gap-4
          max-w-[640px]
          md:max-w-[1100px]
          lg:max-w-[1280px]
          mx-auto
        "
      >
        {/* Logo & Subtitle */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <img
            alt="jokey.website logo"
            className="h-8 w-auto object-contain flex-shrink-0 rounded"
            src="/logo.png"
          />

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[14px] md:text-[15px] text-[#d7e2ff] font-bold tracking-tight truncate">
                jokey.website
              </span>
            </div>

            <span className="text-[12px] md:text-[13px] text-[#c3c6d7] truncate">
              {TAB_SUBTITLES[currentTab]}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
          <button
            id="btn-header-consult"
            onClick={onOpenConsult}
            className="
              h-10
              sm:h-11
              px-3
              sm:px-3.5
              md:px-4
              rounded-lg
              bg-[#2563eb]
              hover:bg-[#1d4ed8]
              text-[#eeefff]
              text-[12px]
              sm:text-[14px]
              font-semibold
              flex
              items-center
              gap-1.5
              transition-all
              active:scale-95
              shadow-[0_0_16px_rgba(37,99,235,0.4)]
              cursor-pointer
            "
          >
            <span className="material-symbols-outlined text-[18px]">
              chat_bubble
            </span>

            <span className="hidden sm:inline">
              Konsultasi
            </span>
          </button>

          <div
            className="
              w-8
              h-8
              rounded-full
              bg-[#b4c5ff]
              flex
              items-center
              justify-center
              flex-shrink-0
              cursor-pointer
              text-[#002a78]
              hover:opacity-90
              transition-opacity
            "
            title="Profil Pengunjung / Klien"
          >
            <span className="material-symbols-outlined text-[#002a78] text-[18px]">
              person
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

