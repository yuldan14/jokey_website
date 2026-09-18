import React, { useState } from 'react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedPackage?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  preselectedPackage,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [selectedService, setSelectedService] = useState(
    preselectedPackage || 'Growth Operational Suite'
  );
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo tim jokey.website, saya ingin berkonsultasi mengenai sistem:\n\n*Nama:* ${name || '-'}\n*Perusahaan:* ${company || '-'}\n*Kontak:* ${contact || '-'}\n*Kebutuhan:* ${selectedService}\n*Catatan:* ${notes || '-'}`;
    const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000e26]/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#111f38] border border-[#7bd0ff]/40 rounded-2xl w-full max-w-md p-5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#c3c6d7] hover:text-[#d7e2ff] p-1 rounded-lg hover:bg-[#1c2a43] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleSubmitWhatsApp} className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[#7bd0ff]">
              <span className="material-symbols-outlined text-[22px]">chat_bubble</span>
              <h2 className="text-[18px] font-bold text-[#d7e2ff]">
                Konsultasi &amp; Penawaran
              </h2>
            </div>
            <p className="text-[13px] text-[#c3c6d7] leading-relaxed -mt-2">
              Diskusikan tantangan alur operasional bisnis Anda langsung bersama tech lead jokey.website.
            </p>

            <div className="flex flex-col gap-3">
              <div>
                <label className="block text-[12px] font-semibold text-[#c3c6d7] uppercase tracking-wider mb-1">
                  Nama Anda
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Budi Santoso"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[#0d1b33] border border-[#434655]/40 text-[#d7e2ff] placeholder-[#64748B] text-[13px] focus:outline-none focus:border-[#7bd0ff]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#c3c6d7] uppercase tracking-wider mb-1">
                  Perusahaan / Brand
                </label>
                <input
                  type="text"
                  placeholder="e.g. PT Maju Bersama / UMKM"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[#0d1b33] border border-[#434655]/40 text-[#d7e2ff] placeholder-[#64748B] text-[13px] focus:outline-none focus:border-[#7bd0ff]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#c3c6d7] uppercase tracking-wider mb-1">
                  Nomor WhatsApp / Email
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 0812-xxxx-xxxx"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[#0d1b33] border border-[#434655]/40 text-[#d7e2ff] placeholder-[#64748B] text-[13px] focus:outline-none focus:border-[#7bd0ff]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#c3c6d7] uppercase tracking-wider mb-1">
                  Kebutuhan Sistem
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-[#0d1b33] border border-[#434655]/40 text-[#d7e2ff] text-[13px] focus:outline-none focus:border-[#7bd0ff]"
                >
                  <option value="Growth Operational Suite">Growth Operational Suite (Standar BUMA)</option>
                  <option value="Starter Automation">Starter Automation (Scraping &amp; Rekap)</option>
                  <option value="Enterprise Custom">Enterprise Custom (Multi-Site &amp; RBAC)</option>
                  <option value="Custom Consultation">Kebutuhan Kustom Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#c3c6d7] uppercase tracking-wider mb-1">
                  Ringkasan Kebutuhan (Opsional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Jelaskan proses manual yang ingin diotomasi..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-[#0d1b33] border border-[#434655]/40 text-[#d7e2ff] placeholder-[#64748B] text-[13px] focus:outline-none focus:border-[#7bd0ff] resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-[0_0_14px_rgba(37,99,235,0.4)] transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>Hubungi Langsung via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleQuickSubmit}
                className="w-full h-10 rounded-lg bg-[#1c2a43] hover:bg-[#27354e] text-[#d7e2ff] text-[13px] font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Kirim Permintaan Callback</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 text-center gap-3 animate-fadeIn">
            <div className="w-14 h-14 rounded-full bg-[#00a6e0]/20 border border-[#7bd0ff]/40 flex items-center justify-center text-[#7bd0ff]">
              <span className="material-symbols-outlined text-[32px]">check</span>
            </div>
            <h3 className="text-[18px] font-bold text-[#d7e2ff]">
              Terima Kasih, Permintaan Diterima!
            </h3>
            <p className="text-[13px] text-[#c3c6d7] leading-relaxed max-w-xs">
              Tim engineering jokey.website akan menghubungi Anda dalam waktu 1x24 jam untuk pembahasan arsitektur dan penawaran resmi.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="mt-2 h-10 px-6 rounded-lg bg-[#2563eb] text-white text-[13px] font-semibold cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
