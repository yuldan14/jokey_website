import React, { useState } from 'react';
import { NavTab } from '../types';

interface SummaryViewProps {
  onNavigate: (tab: NavTab) => void;
  onShare: () => void;
  onSelectTech: (techName: string) => void;
}

export const SummaryView: React.FC<SummaryViewProps> = ({
  onNavigate,
  onShare,
  onSelectTech,
}) => {
  const [activeTab, setActiveTab] = useState<'visi' | 'misi'>('visi');
  const [selectedChartBar, setSelectedChartBar] = useState<'spreadsheet' | 'semiauto' | 'jokey'>('jokey');

  const techStack = [
    { name: 'React', category: 'Frontend' },
    { name: 'Vite', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'Supabase', category: 'Database' },
    { name: 'Python', category: 'Automation' },
    { name: 'Playwright', category: 'Automation' },
    { name: 'GitHub Actions', category: 'DevOps' },
    { name: 'Vercel', category: 'DevOps' },
  ];

  return (
    <div className="px-4 py-4 flex flex-col gap-6 max-w-[640px] mx-auto w-full">
      {/* Top Executive Badge & Value Pitch */}
      <div className="flex flex-col gap-1">
        <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#00a6e0]/20 text-[#7bd0ff]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7bd0ff] animate-ping"></span>
          <span className="text-[12px] tracking-wider uppercase font-semibold">
            PROPOSAL BISNIS &amp; COMPANY PROFILE
          </span>
        </div>
        <h1 className="text-[28px] sm:text-[32px] font-bold text-[#d7e2ff] tracking-tight leading-[1.2] mt-1 font-['Plus_Jakarta_Sans']">
          Website yang bekerja, <br />
          <span className="bg-gradient-to-r from-[#7bd0ff] to-[#b4c5ff] bg-clip-text text-transparent">
            bukan sekadar terlihat.
          </span>
        </h1>
        <p className="text-[15px] leading-relaxed text-[#c3c6d7] mt-1">
          Website, Dashboard &amp; Sistem Digital untuk Bisnis yang Ingin Bekerja Lebih Efisien. Menjembatani kesenjangan antara antarmuka modern dan eksekusi otomatis.
        </p>
      </div>

      {/* Quick Stats Bento Banner */}
      <div className="grid grid-cols-3 gap-2 bg-[#0d1b33] p-2 rounded-xl shadow-md border border-[#434655]/20">
        <div className="flex flex-col items-center justify-center p-2 text-center bg-[#111f38]/60 rounded-lg hover:bg-[#1c2a43]/60 transition-colors">
          <span className="text-[22px] sm:text-[24px] text-[#7bd0ff] font-bold">100%</span>
          <span className="text-[11px] text-[#c3c6d7] uppercase mt-0.5 font-medium">Adaptif &amp; Kilat</span>
        </div>
        <div className="flex flex-col items-center justify-center p-2 text-center bg-[#111f38]/60 rounded-lg hover:bg-[#1c2a43]/60 transition-colors">
          <span className="text-[22px] sm:text-[24px] text-[#b4c5ff] font-bold">85%</span>
          <span className="text-[11px] text-[#c3c6d7] uppercase mt-0.5 font-medium">Otomatisasi</span>
        </div>
        <div className="flex flex-col items-center justify-center p-2 text-center bg-[#111f38]/60 rounded-lg hover:bg-[#1c2a43]/60 transition-colors">
          <span className="text-[22px] sm:text-[24px] text-[#d7e2ff] font-bold">&lt; 3 Mgg</span>
          <span className="text-[11px] text-[#c3c6d7] uppercase mt-0.5 font-medium">Rilis Sistem</span>
        </div>
      </div>

      {/* Executive Summary Card */}
      <div className="bg-[#111f38] rounded-xl p-4 shadow-lg flex flex-col gap-3 relative overflow-hidden border border-[#434655]/30">
        <div className="flex items-center gap-1.5 text-[#7bd0ff] font-semibold text-[14px]">
          <span className="material-symbols-outlined text-[20px]">assignment_turned_in</span>
          <span>Executive Summary</span>
        </div>
        <p className="text-[15px] leading-relaxed text-[#d7e2ff]">
          <span className="text-[#7bd0ff] font-semibold">jokey.website</span> menghadirkan layanan pengembangan web &amp; sistem automasi digital terjangkau, praktis, dan adaptif. Kami mengeliminasi pekerjaan repetitif lembar kerja manual dengan antarmuka berbasis web berkecepatan tinggi yang dapat diakses langsung oleh pengambil keputusan di mana saja.
        </p>

        {/* Visual Feature Mosaic */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="flex items-start gap-2 bg-[#1c2a43]/60 p-3 rounded-lg border border-[#434655]/20">
            <span className="material-symbols-outlined text-[#7bd0ff] text-[20px] shrink-0 mt-0.5">speed</span>
            <div className="flex flex-col">
              <span className="text-[13px] text-[#d7e2ff] font-semibold">Bebas Redudansi</span>
              <span className="text-[12px] text-[#c3c6d7] leading-snug">Satu sumber data tunggal (single source of truth).</span>
            </div>
          </div>
          <div className="flex items-start gap-2 bg-[#1c2a43]/60 p-3 rounded-lg border border-[#434655]/20">
            <span className="material-symbols-outlined text-[#b4c5ff] text-[20px] shrink-0 mt-0.5">insights</span>
            <div className="flex flex-col">
              <span className="text-[13px] text-[#d7e2ff] font-semibold">Visual Cepat</span>
              <span className="text-[12px] text-[#c3c6d7] leading-snug">Dashboard real-time siap presentasi ke C-Level.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visi & Misi Interactive Tabs */}
      <div className="bg-[#0d1b33] rounded-xl p-4 shadow-md flex flex-col gap-3 border border-[#434655]/25">
        <div className="flex gap-1.5 bg-[#111f38] p-1 rounded-lg border border-[#434655]/30">
          <button
            id="tab-visi"
            onClick={() => setActiveTab('visi')}
            className={`flex-1 py-1.5 px-3 rounded-md text-[13px] font-semibold transition-all text-center cursor-pointer ${
              activeTab === 'visi'
                ? 'text-[#00374d] bg-[#7bd0ff] shadow-sm'
                : 'text-[#c3c6d7] hover:text-[#d7e2ff]'
            }`}
          >
            Visi Jokey
          </button>
          <button
            id="tab-misi"
            onClick={() => setActiveTab('misi')}
            className={`flex-1 py-1.5 px-3 rounded-md text-[13px] font-semibold transition-all text-center cursor-pointer ${
              activeTab === 'misi'
                ? 'text-[#00374d] bg-[#7bd0ff] shadow-sm'
                : 'text-[#c3c6d7] hover:text-[#d7e2ff]'
            }`}
          >
            Misi Utama
          </button>
        </div>

        {activeTab === 'visi' ? (
          <div className="flex items-center gap-3 pt-1 animate-fadeIn">
            <div className="w-10 h-10 rounded-lg bg-[#00a6e0]/20 border border-[#00a6e0]/30 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[#7bd0ff] text-[24px]">flag</span>
            </div>
            <p className="text-[14px] leading-relaxed text-[#d7e2ff]">
              Memberdayakan entitas bisnis—dari skala UMKM progresif hingga korporasi multinasional—untuk mentransformasi operasional manual menjadi aset digital terukur, mandiri, dan berdaya saing global.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2 pt-1 animate-fadeIn">
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[#7bd0ff] text-[18px] shrink-0 mt-0.5">check_circle</span>
              <span className="text-[13px] leading-relaxed text-[#d7e2ff]">
                Membangun arsitektur perangkat lunak yang scalable tanpa biaya lisensi bengkak.
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[#7bd0ff] text-[18px] shrink-0 mt-0.5">check_circle</span>
              <span className="text-[13px] leading-relaxed text-[#d7e2ff]">
                Menggantikan entri data berulang dengan automasi pipeline scraper &amp; background worker.
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[#7bd0ff] text-[18px] shrink-0 mt-0.5">check_circle</span>
              <span className="text-[13px] leading-relaxed text-[#d7e2ff]">
                Menyediakan kontrol penuh dan visual interaktif terpusat dalam genggaman.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Featured Case Study Card: PT BUMA */}
      <div className="bg-[#111f38] rounded-xl overflow-hidden shadow-xl flex flex-col border border-[#434655]/30">
        {/* Card Header Scrim with Hotlinked Image */}
        <div className="relative h-44 w-full bg-[#27354e] overflow-hidden">
          <img
            alt="PT BUMA High tech control room"
            className="w-full h-full object-cover object-center"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnW8fQF3Gj3YEFnwDJN-jFXyvShbRyxu3Bl_QFTYNg-FFUpqKuyWl0579daBAKFmpfenJ03rh8onG-onfY6ZrGAFrPH8KbYeumbXK-Ye5TrPDppR4RjF7IARStXx382NbzHneBizcozP2UtFBJQyDvYsKv-Qis6Yu0dMDFdM-UXOUdmQ1AzLikeBEPHHosFO-Fts81Ag7ZTKzrTV7TNYEwYfRXV_RDBdvMRTQOe9ZVSyzEWsu_0lp6"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111f38] via-[#111f38]/60 to-transparent flex flex-col justify-end p-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#b4c5ff]/20 backdrop-blur-md text-[#b4c5ff] w-max mb-1 border border-[#b4c5ff]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b4c5ff]"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Klien Terpercaya</span>
            </div>
            <h2 className="text-[20px] text-[#d7e2ff] font-bold tracking-tight">
              PT Bukit Makmur Mandiri Utama (BUMA)
            </h2>
            <span className="text-[13px] text-[#7bd0ff] font-medium">
              Enterprise Monitoring &amp; People Analytics Suite
            </span>
          </div>
        </div>

        {/* Problem & Solution Split View */}
        <div className="p-4 flex flex-col gap-4">
          {/* Challenge */}
          <div className="flex flex-col gap-1.5 bg-[#0d1b33] p-3 rounded-lg border border-[#ffb4ab]/20">
            <div className="flex items-center gap-1.5 text-[#ffb4ab] text-[13px] font-semibold">
              <span className="material-symbols-outlined text-[18px]">warning</span>
              <span>Tantangan Awal</span>
            </div>
            <p className="text-[13px] text-[#c3c6d7] leading-relaxed">
              Monitoring data operasional &amp; rekapitulasi data populasi karyawan ribuan personel tercecer di berbagai spreadsheet manual. Menyita ratusan jam kerja bulanan dan rentan inkonsistensi versi file.
            </p>
          </div>

          {/* The Solution Engineered */}
          <div className="flex flex-col gap-1.5 bg-[#1c2a43] p-3 rounded-lg border border-[#7bd0ff]/20">
            <div className="flex items-center gap-1.5 text-[#7bd0ff] text-[13px] font-semibold">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
              <span>Solusi Terpasang dari Jokey</span>
            </div>
            <ul className="text-[13px] text-[#d7e2ff] flex flex-col gap-1.5 list-none mt-0.5">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#7bd0ff] text-[16px] shrink-0">task_alt</span>
                <span>Dashboard monitoring metrik site &amp; visualisasi populasi terpusat</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#7bd0ff] text-[16px] shrink-0">task_alt</span>
                <span>Automasi scraping &amp; ekstraksi data otomatis via Python &amp; Playwright</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#7bd0ff] text-[16px] shrink-0">task_alt</span>
                <span>Supabase cloud database berkecepatan tinggi dengan Cron Task</span>
              </li>
            </ul>
          </div>

          {/* Metric Sparkline / Visual Proof Mini-Chart */}
          <div className="flex flex-col gap-1.5 bg-[#000e26] p-3 rounded-lg border border-[#434655]/30">
            <div className="flex justify-between items-center">
              <span className="text-[11px] text-[#c3c6d7] uppercase tracking-wider font-semibold">
                Dampak Pengurangan Jam Manual
              </span>
              <span className="text-[13px] text-[#7bd0ff] font-bold tracking-tight">
                -72% Waktu Kerja
              </span>
            </div>

            {/* Interactive Bar Visualization */}
            <div className="w-full h-16 flex items-end gap-2 pt-2 border-b border-[#434655]/30 pb-1">
              <button
                type="button"
                onClick={() => setSelectedChartBar('spreadsheet')}
                className={`flex-1 bg-[#1c2a43] rounded-t flex flex-col items-center justify-end pb-1.5 transition-all cursor-pointer ${
                  selectedChartBar === 'spreadsheet' ? 'ring-2 ring-[#8d90a0] bg-[#27354e]' : 'hover:bg-[#27354e]'
                }`}
                style={{ height: '90%' }}
              >
                <span className="text-[10px] text-[#c3c6d7] font-semibold">Spreadsheet</span>
                <span className="text-[9px] text-[#8d90a0]">~280 jam</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedChartBar('semiauto')}
                className={`flex-1 bg-[#1c2a43] rounded-t flex flex-col items-center justify-end pb-1.5 transition-all cursor-pointer ${
                  selectedChartBar === 'semiauto' ? 'ring-2 ring-[#8d90a0] bg-[#27354e]' : 'hover:bg-[#27354e]'
                }`}
                style={{ height: '65%' }}
              >
                <span className="text-[10px] text-[#c3c6d7] font-semibold">Semi-Auto</span>
                <span className="text-[9px] text-[#8d90a0]">~195 jam</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedChartBar('jokey')}
                className={`flex-1 bg-gradient-to-t from-[#2563eb] to-[#7bd0ff] rounded-t flex flex-col items-center justify-end pb-1.5 shadow-[0_0_14px_rgba(56,189,248,0.5)] transition-all cursor-pointer ${
                  selectedChartBar === 'jokey' ? 'ring-2 ring-white scale-[1.02]' : ''
                }`}
                style={{ height: '24%' }}
              >
                <span className="text-[10px] text-[#00174b] font-bold">Jokey</span>
                <span className="text-[9px] text-[#002a78] font-semibold">~78 jam</span>
              </button>
            </div>

            {/* Micro details on active bar */}
            <div className="flex justify-between items-center text-[11px] text-[#c3c6d7] pt-0.5">
              <span>Efisiensi: <strong className="text-[#7bd0ff]">Hemat ~202 Jam Kerja/Bulan</strong></span>
              <span className="text-[10px] text-[#8d90a0]">(Audit Operasional BUMA)</span>
            </div>
          </div>

          {/* Tech Stack Chips Section */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <span className="text-[12px] text-[#c3c6d7] uppercase tracking-wider font-semibold">
                Teknologi Terapan:
              </span>
              <span className="text-[10px] text-[#7bd0ff]">Klik chip untuk info modul</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((tech) => (
                <button
                  key={tech.name}
                  onClick={() => onSelectTech(tech.name)}
                  className="px-2.5 py-1 rounded bg-[#27354e] hover:bg-[#324566] text-[#7bd0ff] text-[12px] font-medium transition-all active:scale-95 border border-[#7bd0ff]/20 hover:border-[#7bd0ff]/50 cursor-pointer"
                >
                  {tech.name}
                </button>
              ))}
            </div>
          </div>

          {/* Operational Photo Verification with Hotlinked Image */}
          <div className="relative w-full h-40 rounded-lg overflow-hidden bg-[#27354e] border border-[#434655]/30 group">
            <img
              alt="Live Production View BUMA Operations"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7uuJshBs7huOunhiOEXv8bUirfxVmQdfzgBq5Vj2TKhK6TRev-IZcy5pNQlw4Md87EcgJmd6Nz6dIUrKSEpWtUtSa-1D8QVOpd8WcFL9A551u7QTRc1zVxdyWtme7RNhrnQ4MOpoYBBW239SXSvgG9_Xayyd8LwTnUV1BWejRHlY5x1YUtQUSjnMEb31Idznb7RYzDsozkBry-KFoV0UPZrDlLZKbQLUb6FKfQ6_k-5Q1g7gbxfN5"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000e26]/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded bg-[#000e26]/85 backdrop-blur text-[11px] text-[#d7e2ff] font-medium border border-[#434655]/40 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7bd0ff] animate-pulse"></span>
              <span>Live Production View • BUMA Operations</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Navigation & Share Module */}
      <div className="flex flex-col gap-3 bg-[#111f38] p-4 rounded-xl shadow-lg border border-[#434655]/30">
        <div className="flex flex-col">
          <span className="text-[18px] text-[#d7e2ff] font-bold tracking-tight">
            Siap Mengembangkan Sistem?
          </span>
          <span className="text-[13px] text-[#c3c6d7] mt-0.5">
            Langkah berikutnya: jelajahi rincian arsitektur &amp; pricelist transparan kami.
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mt-1">
          <button
            onClick={() => onNavigate('pricelist')}
            className="h-12 flex-1 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-[#eeefff] text-[14px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-[0_0_16px_rgba(37,99,235,0.4)] cursor-pointer"
          >
            <span>Jelajahi Paket &amp; Solusi</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>

          <button
            id="btn-share"
            onClick={onShare}
            className="h-12 px-4 rounded-lg bg-[#1c2a43] hover:bg-[#27354e] text-[#d7e2ff] text-[14px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 border border-[#434655]/30 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[#7bd0ff] text-[20px]">share</span>
            <span>Bagikan Dokumen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
