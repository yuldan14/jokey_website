import React from 'react';

interface TechDetailModalProps {
  techName: string | null;
  onClose: () => void;
}

const TECH_INFO: Record<string, { role: string; desc: string; benefit: string }> = {
  React: {
    role: 'Modern UI Component Engine',
    desc: 'Framework antarmuka modular standar industri global untuk membangun interaksi web yang dinamis.',
    benefit: 'Re-render super cepat, struktur kode rapi, dan mudah dikembangkan oleh tim developer internal manapun.',
  },
  Vite: {
    role: 'Next-Generation Frontend Tooling',
    desc: 'Bundler berkekuatan esbuild dengan start-up kilat dan performa bundle optimal.',
    benefit: 'Ukuran file ringan, loading halaman di bawah 1 detik, bahkan di koneksi internet lapangan yang terbatas.',
  },
  'Tailwind CSS': {
    role: 'Utility-First Design System',
    desc: 'Sistem styling modern yang memberikan kontrol presisi estetika dark mode, tipografi, dan responsivitas.',
    benefit: 'Tampilan kelas enterprise ramah mata dan tidak ada konflik styling CSS global.',
  },
  Supabase: {
    role: 'Cloud PostgreSQL & Realtime Backend',
    desc: 'Platform open-source database relasional dengan kemampuan query cepat dan Row Level Security.',
    benefit: 'Data tersimpan terpusat dengan integritas tinggi dan dapat dihubungkan ke tools BI/Tableau dengan mudah.',
  },
  Python: {
    role: 'Data Scraping & Cleansing Engine',
    desc: 'Bahasa pemrograman utama untuk komputasi data, pemrosesan spreadsheet, dan otomasi background task.',
    benefit: 'Mampu menangani ratusan ribu baris data dalam hitungan detik tanpa crash.',
  },
  Playwright: {
    role: 'Headless Browser Automation',
    desc: 'Engine otomasi browser dari Microsoft yang mampu login ke portal rumit dan mengekstraksi data secara terjadwal.',
    benefit: 'Dapat melewati form autentikasi dan scraping portal internal yang tidak memiliki REST API.',
  },
  'GitHub Actions': {
    role: 'CI/CD & Scheduled Cron Orchestrator',
    desc: 'Sistem otomasi eksekusi pipeline cloud berbasis event dan cron schedule.',
    benefit: 'Eksekusi scraping otomatis berjalan sendiri di cloud setiap hari tanpa perlu menyalakan komputer fisik.',
  },
  Vercel: {
    role: 'Edge Global CDN Hosting',
    desc: 'Infrastruktur hosting web kelas dunia dengan edge network di puluhan negara.',
    benefit: 'Uptime 99.99%, gratis SSL HTTPS otomatis, dan waktu akses tanpa hambatan di mana pun Anda berada.',
  },
};

export const TechDetailModal: React.FC<TechDetailModalProps> = ({ techName, onClose }) => {
  if (!techName) return null;
  const info = TECH_INFO[techName] || {
    role: 'Teknologi Pendukung',
    desc: 'Modul arsitektur yang digunakan dalam solusi Jokey.',
    benefit: 'Meningkatkan efisiensi dan reliabilitas sistem.',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000e26]/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#111f38] border border-[#7bd0ff]/40 rounded-2xl w-full max-w-sm p-5 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 text-[#c3c6d7] hover:text-[#d7e2ff] p-1 rounded-lg hover:bg-[#1c2a43] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>

        <div className="flex items-center gap-2 mb-2">
          <span className="px-2.5 py-0.5 rounded bg-[#2563eb]/20 text-[#7bd0ff] font-mono text-[13px] font-bold">
            {techName}
          </span>
          <span className="text-[11px] text-[#8d90a0] uppercase tracking-wider font-semibold">
            Modul Solusi
          </span>
        </div>

        <h3 className="text-[16px] font-bold text-[#d7e2ff]">{info.role}</h3>
        <p className="text-[13px] text-[#c3c6d7] leading-relaxed mt-2">{info.desc}</p>

        <div className="mt-3 p-3 rounded-lg bg-[#0d1b33] border border-[#434655]/30">
          <span className="text-[11px] text-[#7bd0ff] font-semibold uppercase tracking-wider block mb-0.5">
            Dampak Bisnis:
          </span>
          <span className="text-[12px] text-[#d7e2ff] leading-relaxed">{info.benefit}</span>
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full h-10 rounded-lg bg-[#1c2a43] hover:bg-[#27354e] text-[#d7e2ff] text-[13px] font-semibold cursor-pointer"
        >
          Mengerti
        </button>
      </div>
    </div>
  );
};
