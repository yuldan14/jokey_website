import React from 'react';
import { NavTab, RoadmapStep } from '../types';

interface RoadmapViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenConsult: () => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  onNavigate,
  onOpenConsult,
}) => {
  const steps: RoadmapStep[] = [
    {
      week: 'Minggu 01',
      title: 'Audit Sumber Data & Scraper Engine',
      days: 'Hari 1 - 5',
      status: 'completed',
      items: [
        'Kick-off meeting & identifikasi spreadsheet/sistem sumber',
        'Pembuatan arsitektur schema database Supabase terpusat',
        'Pengembangan script scraper Python/Playwright & uji ekstraksi',
        'Validasi kecocokan data dengan baseline manual klien',
      ],
    },
    {
      week: 'Minggu 02',
      title: 'Automasi Pipeline & Database Synchronization',
      days: 'Hari 6 - 10',
      status: 'in-progress',
      items: [
        'Konfigurasi Cron Tasks untuk scraping otomatis berkala',
        'Pembuatan API backend & endpoint query berkecepatan tinggi',
        'Penyusunan filter data & kalkulasi metrik kunci (KPI)',
        'Simulasi kegagalan jaringan & auto-retry mechanism',
      ],
    },
    {
      week: 'Minggu 03',
      title: 'Frontend Dashboard, UAT & Handover',
      days: 'Hari 11 - 15',
      status: 'planned',
      items: [
        'Pembangunan antarmuka React + Vite dengan visual responsif',
        'Integrasi fitur ekspor PDF otomatis & share report',
        'User Acceptance Testing (UAT) bersama key stakeholders',
        'Deployment produksi, penyerahan repository & sesi training',
      ],
    },
  ];

  return (
    <div className="px-4 py-4 flex flex-col gap-6 max-w-[640px] mx-auto w-full">
      {/* Title */}
      <div className="flex flex-col gap-1">
        <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#00a6e0]/20 text-[#7bd0ff]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7bd0ff]"></span>
          <span className="text-[12px] tracking-wider uppercase font-semibold">
            TIMELINE &amp; METODOLOGI
          </span>
        </div>
        <h1 className="text-[26px] sm:text-[30px] font-bold text-[#d7e2ff] tracking-tight leading-[1.2] mt-1 font-['Plus_Jakarta_Sans']">
          Rilis Sistem Cepat, <br />
          <span className="bg-gradient-to-r from-[#7bd0ff] to-[#b4c5ff] bg-clip-text text-transparent">
            Di Bawah 3 Minggu Kerja.
          </span>
        </h1>
        <p className="text-[14px] leading-relaxed text-[#c3c6d7] mt-1">
          Tahapan terstruktur dan transparan memastikan proyek selesai tepat waktu tanpa risiko kemunduran jadwal operasional.
        </p>
      </div>

      {/* Roadmap Steps */}
      <div className="flex flex-col gap-4">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="bg-[#111f38] p-4 rounded-xl border border-[#434655]/30 relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#434655]/30">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#2563eb]/30 border border-[#7bd0ff]/30 text-[#7bd0ff] text-[11px] font-bold uppercase font-mono">
                  {step.week}
                </span>
                <span className="text-[12px] text-[#8d90a0] font-medium">{step.days}</span>
              </div>
              <span className="text-[11px] text-[#b4c5ff] font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7bd0ff]"></span>
                Fase {idx + 1}
              </span>
            </div>

            <h3 className="text-[16px] font-bold text-[#d7e2ff] mt-2.5">
              {step.title}
            </h3>

            <div className="flex flex-col gap-2 mt-3">
              {step.items.map((item, iIdx) => (
                <div key={iIdx} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[#7bd0ff] text-[16px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span className="text-[12px] text-[#c3c6d7] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Deliverable Check Card */}
      <div className="bg-[#0d1b33] p-4 rounded-xl border border-[#434655]/30 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-[#7bd0ff]">
          <span className="material-symbols-outlined text-[20px]">inventory_2</span>
          <span className="text-[14px] font-bold">Hasil Akhir yang Diserahkan (Deliverables)</span>
        </div>
        <ul className="text-[12px] text-[#c3c6d7] flex flex-col gap-1.5 list-none">
          <li className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#7bd0ff] text-[15px]">done_all</span>
            <span>Akses live URL sistem dashboard web siap pakai di cloud</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#7bd0ff] text-[15px]">done_all</span>
            <span>Full GitHub private repository berisi seluruh source code</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#7bd0ff] text-[15px]">done_all</span>
            <span>Dokumentasi teknis &amp; video panduan operasional tim internal</span>
          </li>
        </ul>
      </div>

      {/* CTA action */}
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={onOpenConsult}
          className="h-12 flex-1 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-[#eeefff] text-[14px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-[0_0_16px_rgba(37,99,235,0.4)] cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">chat_bubble</span>
          <span>Mulai Konsultasi Kebutuhan</span>
        </button>
        <button
          onClick={() => onNavigate('summary')}
          className="h-12 px-4 rounded-lg bg-[#1c2a43] hover:bg-[#27354e] text-[#d7e2ff] text-[14px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 border border-[#434655]/30 cursor-pointer"
        >
          <span>Kembali ke Summary</span>
        </button>
      </div>
    </div>
  );
};
