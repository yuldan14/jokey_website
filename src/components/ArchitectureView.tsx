import React, { useState } from 'react';
import { NavTab } from '../types';

interface ArchitectureViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenConsult: () => void;
}

export const ArchitectureView: React.FC<ArchitectureViewProps> = ({
  onNavigate,
  onOpenConsult,
}) => {
  const [selectedLayer, setSelectedLayer] = useState<number>(0);

  const layers = [
    {
      id: 0,
      title: '1. Ingestion & Scraper Pipeline',
      icon: 'sync_alt',
      badge: 'Data Harvest',
      summary: 'Ekstraksi otomatis dari multi-sumber data tanpa intervensi manual.',
      details: [
        'Automated Scraping engine dengan Python & Playwright berjalan headless di cloud.',
        'Mengambil data rekapan sistem lama, file portal pihak ketiga, dan dokumen Excel/CSV.',
        'Validasi tipe data otomatis & deduplikasi record sebelum dikirim ke database.',
      ],
      tech: ['Python 3.11', 'Playwright', 'Cron Workers', 'GitHub Actions'],
    },
    {
      id: 1,
      title: '2. Cloud Database & Storage',
      icon: 'database',
      badge: 'Single Source of Truth',
      summary: 'Penyimpanan terpusat berkecepatan tinggi dengan integritas enterprise.',
      details: [
        'PostgreSQL engine via Supabase Cloud dengan query latency < 15ms.',
        'Row Level Security (RLS) untuk membatasi hak akses per departemen/site unit.',
        'Automated daily snapshot backups & realtime subscriptions untuk update instan.',
      ],
      tech: ['PostgreSQL', 'Supabase', 'Row Level Security', 'Edge Storage'],
    },
    {
      id: 2,
      title: '3. Web Analytics & UI Dashboard',
      icon: 'monitoring',
      badge: 'Fast & Modern Interface',
      summary: 'Antarmuka web modern super ringan, responsif di HP, Tablet, dan Desktop.',
      details: [
        'Ditenagai React & Vite untuk waktu render instan tanpa loading berputar lama.',
        'Visualisasi interaktif metrik headcount, turn-over, operational KPI, dan site status.',
        'Desain mobile-first gelap elegan ramah mata untuk pengawasan 24/7.',
      ],
      tech: ['React 19', 'Vite', 'Tailwind CSS', 'Material Icons', 'Vercel Edge'],
    },
    {
      id: 3,
      title: '4. Action Trigger & Export Suite',
      icon: 'forward_to_inbox',
      badge: 'Automated Output',
      summary: 'Pengiriman laporan otomatis langsung ke WhatsApp & Email C-Level.',
      details: [
        'Ekspor 1-klik ke PDF format Executive Summary siap ruang meeting.',
        'Notifikasi anomali operasional instan via Telegram/WhatsApp Webhook.',
        'Penghematan waktu hingga 72% dari rutinitas rekap manual bulanan.',
      ],
      tech: ['PDF Generator', 'WhatsApp Webhook', 'Scheduled Mailer'],
    },
  ];

  return (
    <div className="px-4 py-4 flex flex-col gap-6 max-w-[640px] mx-auto w-full">
      {/* Title section */}
      <div className="flex flex-col gap-1">
        <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#00a6e0]/20 text-[#7bd0ff]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7bd0ff]"></span>
          <span className="text-[12px] tracking-wider uppercase font-semibold">
            BLUEPRINT &amp; SYSTEM FLOW
          </span>
        </div>
        <h1 className="text-[26px] sm:text-[30px] font-bold text-[#d7e2ff] tracking-tight leading-[1.2] mt-1 font-['Plus_Jakarta_Sans']">
          Arsitektur Teruji, <br />
          <span className="bg-gradient-to-r from-[#7bd0ff] to-[#b4c5ff] bg-clip-text text-transparent">
            Tanpa Beban Biaya Lisensi.
          </span>
        </h1>
        <p className="text-[14px] leading-relaxed text-[#c3c6d7] mt-1">
          Bagaimana Jokey menghubungkan data mentah manual menjadi dashboard cerdas terotomasi yang dapat diandalkan 24/7.
        </p>
      </div>

      {/* Interactive Flow Diagram */}
      <div className="flex flex-col gap-3">
        {layers.map((layer, index) => {
          const isSelected = selectedLayer === index;
          return (
            <div
              key={layer.id}
              onClick={() => setSelectedLayer(index)}
              className={`p-4 rounded-xl transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-[#111f38] border-[#7bd0ff]/60 shadow-[0_0_20px_rgba(56,189,248,0.15)] ring-1 ring-[#7bd0ff]/40'
                  : 'bg-[#0d1b33] border-[#434655]/25 hover:bg-[#111f38]/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-[#00a6e0]/20 text-[#7bd0ff]'
                        : 'bg-[#1c2a43] text-[#c3c6d7]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{layer.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold text-[#d7e2ff]">{layer.title}</h3>
                    <span className="text-[11px] text-[#7bd0ff] font-medium uppercase">{layer.badge}</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[#c3c6d7] text-[18px]">
                  {isSelected ? 'expand_less' : 'expand_more'}
                </span>
              </div>

              <p className="text-[13px] text-[#c3c6d7] mt-2 leading-relaxed">
                {layer.summary}
              </p>

              {isSelected && (
                <div className="mt-3 pt-3 border-t border-[#434655]/30 flex flex-col gap-2.5 animate-fadeIn">
                  <div className="flex flex-col gap-1.5">
                    {layer.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-[#7bd0ff] text-[16px] shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span className="text-[12px] text-[#d7e2ff] leading-relaxed">{detail}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {layer.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[#27354e] text-[#b4c5ff] text-[11px] font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Security & Reliability Callout */}
      <div className="bg-[#111f38] p-4 rounded-xl border border-[#434655]/30 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-[#7bd0ff]">
          <span className="material-symbols-outlined text-[20px]">shield</span>
          <span className="text-[14px] font-bold">Keamanan &amp; Kontrol Akses Penuh</span>
        </div>
        <p className="text-[13px] text-[#c3c6d7] leading-relaxed">
          Semua source code, credential database, dan repositori sepenuhnya diserahkan menjadi hak milik klien. Tidak ada vendor lock-in yang memaksa Anda membayar biaya lisensi bulanan jutaan rupiah.
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="bg-[#0d1b33] p-2.5 rounded-lg border border-[#434655]/20 flex flex-col">
            <span className="text-[12px] text-[#7bd0ff] font-semibold">100% Hak Milik</span>
            <span className="text-[11px] text-[#8d90a0]">Full repo &amp; deploy handover</span>
          </div>
          <div className="bg-[#0d1b33] p-2.5 rounded-lg border border-[#434655]/20 flex flex-col">
            <span className="text-[12px] text-[#7bd0ff] font-semibold">Zero Redundansi</span>
            <span className="text-[11px] text-[#8d90a0]">Anti-duplikasi data manual</span>
          </div>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => onNavigate('pricelist')}
          className="h-12 flex-1 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-[#eeefff] text-[14px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-[0_0_16px_rgba(37,99,235,0.4)] cursor-pointer"
        >
          <span>Lihat Paket &amp; Biaya</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
        <button
          onClick={onOpenConsult}
          className="h-12 px-4 rounded-lg bg-[#1c2a43] hover:bg-[#27354e] text-[#d7e2ff] text-[14px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 border border-[#434655]/30 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[#7bd0ff] text-[18px]">support_agent</span>
          <span>Diskusikan Arsitektur</span>
        </button>
      </div>
    </div>
  );
};
