
import React from 'react';
import { NavTab } from '../types';

interface BottomNavProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onSelectTab,
}) => {
  const tabs: { id: NavTab; label: string; icon: string }[] = [
    { id: 'summary', label: 'Summary', icon: 'verified' },
    { id: 'arsitektur', label: 'Arsitektur', icon: 'hub' },
    { id: 'pricelist', label: 'Pricelist', icon: 'receipt_long' },
    { id: 'roadmap', label: 'Roadmap', icon: 'timeline' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-[#000e26]/95 backdrop-blur-xl border-t border-[#434655]/30 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      <div
        className="
          flex
          justify-around
          items-center
          h-16
          px-2
          sm:px-4
          md:px-8
          lg:px-10
          gap-1
          md:gap-3
          max-w-[640px]
          md:max-w-[1100px]
          lg:max-w-[1280px]
          mx-auto
        "
      >
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`nav-btn-${tab.id}`}
              onClick={() => onSelectTab(tab.id)}
              className={`
                flex
                flex-col
                items-center
                justify-center
                min-w-[72px]
                md:min-w-[110px]
                lg:min-w-[130px]
                h-12
                md:h-13
                px-2
                md:px-4
                rounded-lg
                transition-all
                cursor-pointer
                ${
                  isActive
                    ? 'text-[#7bd0ff] bg-[#1c2a43]/70 font-semibold shadow-inner'
                    : 'text-[#c3c6d7] hover:text-[#d7e2ff] hover:bg-[#111f38]/40'
                }
              `}
            >
              <span
                className={`
                  material-symbols-outlined
                  text-[22px]
                  md:text-[23px]
                  transition-transform
                  ${
                    isActive
                      ? 'scale-110 text-[#7bd0ff]'
                      : ''
                  }
                `}
              >
                {tab.icon}
              </span>

              <span className="text-[11px] md:text-[12px] leading-tight mt-0.5">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

