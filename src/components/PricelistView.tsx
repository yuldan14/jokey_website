import React, { useState } from 'react';
import { NavTab, PricingTier } from '../types';

interface PricelistViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenConsultWithTier: (tierName: string) => void;
}

export const PricelistView: React.FC<PricelistViewProps> = ({
  onNavigate,
  onOpenConsultWithTier,
}) => {
  const [selectedTier, setSelectedTier] = useState<string>('growth');

  const tiers: PricingTier[] = [
    {
      id: 'starter',
      name: 'Starter Automation',
      badge: 'Solusi Cepat',
      price: 'Mulai Rp 7,5 Jt',
      period: 'One-time project',
      leadTime: '~1-2 Minggu',
      desc: 'Cocok untuk bisnis/tim yang ingin mengeliminasi entri data repetitif dari spreadsheet secara instan.',
      features: [
        '1 Automated Data Scraper / Ingestion Pipeline (Python)',
        'Database Cloud Supabase (Free tier ready)',
        'Dashboard Ringkas Web Viewer 1 Halaman',
        'Export Data Otomatis ke Excel / CSV',
        'Garansi Bug & Deployment Handover 30 Hari',
      ],
    },
    {
      id: 'growth',
      name: 'Growth Operational Suite',
      badge: 'Paling Populer (Standar BUMA)',
      price: 'Mulai Rp 18,5 Jt',
      period: 'One-time project',
      leadTime: '~2-3 Minggu',
      recommended: true,
      desc: 'Sistem lengkap dashboard visual interaktif terpusat dengan automasi scraper multi-sumber data.',
      features: [
        'Full Stack Interactive Web Dashboard (React + Vite)',
        'Automasi Scraping & Ekstraksi Python + Playwright headless',
        'Supabase PostgreSQL Database + Cron Task harian',
        'Visualisasi Metrik Grafis & Filter Dinamis Interaktif',
        'Ekspor Laporan Otomatis ke PDF siap C-Level meeting',
        'Mobile-friendly PWA & Cloud Deploy di Vercel/VPS',
        'Source code 100% hak milik klien & Free training 60 hari',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise Custom',
      badge: 'Multi-Site & Korporasi',
      price: 'Custom Sesuai Scope',
      period: 'Milestone based',
      leadTime: '~3-4 Minggu',
      desc: 'Arsitektur skala besar dengan integrasi sistem internal perusahaan, multi-role RBAC, dan audit trail.',
      features: [
        'Multi-unit/Multi-site Role-Based Access Control (RBAC)',
        'Pipeline scraping skala besar dengan distributed proxies',
        'Integrasi API internal (SAP, HRIS, Oracle, dsb.)',
        'Audit log aktivitas & enkripsi tingkat perbankan',
        'Dedicated SLA support & maintenance prioritas',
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
            PAKET LAYANAN &amp; BIAYA TRANSPARAN
          </span>
        </div>
        <h1 className="text-[26px] sm:text-[30px] font-bold text-[#d7e2ff] tracking-tight leading-[1.2] mt-1 font-['Plus_Jakarta_Sans']">
          Investasi Terukur, <br />
          <span className="bg-gradient-to-r from-[#7bd0ff] to-[#b4c5ff] bg-clip-text text-transparent">
            Hasil Cepat &amp; Permanen.
          </span>
        </h1>
        <p className="text-[14px] leading-relaxed text-[#c3c6d7] mt-1">
          Semua paket mencakup penyerahan source code 100% tanpa biaya lisensi tersembunyi.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="flex flex-col gap-4">
        {tiers.map((tier) => {
          const isSelected = selectedTier === tier.id;
          return (
            <div
              key={tier.id}
              onClick={() => setSelectedTier(tier.id)}
              className={`rounded-xl p-4 transition-all relative cursor-pointer border ${
                tier.recommended
                  ? 'bg-[#111f38] border-[#7bd0ff] shadow-[0_0_24px_rgba(56,189,248,0.2)] ring-1 ring-[#7bd0ff]'
                  : isSelected
                  ? 'bg-[#111f38] border-[#7bd0ff]/60'
                  : 'bg-[#0d1b33] border-[#434655]/30 hover:border-[#7bd0ff]/40'
              }`}
            >
              {tier.badge && (
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#2563eb]/30 border border-[#7bd0ff]/40 text-[#7bd0ff] text-[10px] font-bold uppercase tracking-wider">
                  {tier.badge}
                </div>
              )}

              <div className="flex flex-col gap-1 pr-16">
                <h3 className="text-[17px] font-bold text-[#d7e2ff]">{tier.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-[20px] font-extrabold text-[#7bd0ff]">{tier.price}</span>
                  <span className="text-[11px] text-[#8d90a0]">/ {tier.period}</span>
                </div>
                <span className="text-[11px] text-[#b4c5ff] font-medium">
                  Estimasi Pengerjaan: {tier.leadTime}
                </span>
              </div>

              <p className="text-[13px] text-[#c3c6d7] mt-2 leading-relaxed">
                {tier.desc}
              </p>

              {/* Feature bullets */}
              <div className="mt-3 pt-3 border-t border-[#434655]/30 flex flex-col gap-2">
                <span className="text-[11px] text-[#8d90a0] font-semibold uppercase tracking-wider">
                  Cakupan Deliverables:
                </span>
                {tier.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[#7bd0ff] text-[16px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    <span className="text-[12px] text-[#d7e2ff] leading-snug">{feat}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenConsultWithTier(tier.name);
                }}
                className={`mt-4 w-full h-11 rounded-lg text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                  tier.recommended
                    ? 'bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-[0_0_14px_rgba(37,99,235,0.4)]'
                    : 'bg-[#1c2a43] hover:bg-[#27354e] text-[#d7e2ff] border border-[#434655]/40'
                }`}
              >
                <span>Pilih &amp; Ajukan Proposal</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Guarantee and Handover info */}
      <div className="bg-[#0d1b33] p-4 rounded-xl border border-[#434655]/30 flex items-start gap-3">
        <span className="material-symbols-outlined text-[#7bd0ff] text-[24px] shrink-0">
          verified
        </span>
        <div className="flex flex-col">
          <span className="text-[13px] text-[#d7e2ff] font-bold">
            Garansi Kepuasan &amp; Bebas Error
          </span>
          <span className="text-[12px] text-[#c3c6d7] leading-relaxed mt-0.5">
            Semua paket dilindungi garansi perbaikan bug dan pendampingan implementasi hingga sistem berjalan stabil di operasional Anda.
          </span>
        </div>
      </div>

      {/* Bottom Nav CTA */}
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => onNavigate('roadmap')}
          className="h-12 flex-1 rounded-lg bg-[#1c2a43] hover:bg-[#27354e] text-[#d7e2ff] text-[14px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 border border-[#434655]/30 cursor-pointer"
        >
          <span>Lihat Timeline Roadmap</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
