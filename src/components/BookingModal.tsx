import { X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BusinessService, Lang, TIME_SLOTS, TRANSLATIONS } from '../data/growthflow';

export interface DemoBooking {
  id: string;
  serviceName: string;
  price: string;
  date: string;
  slot: string;
  clientName: string;
}

interface BookingModalProps {
  open: boolean;
  lang: Lang;
  businessName: string;
  services: BusinessService[];
  initialServiceIdx: number;
  onClose: () => void;
  onConfirm: (booking: DemoBooking) => void;
}

function getDefaultTomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function BookingModal({
  open,
  lang,
  businessName,
  services,
  initialServiceIdx,
  onClose,
  onConfirm,
}: BookingModalProps) {
  const t = TRANSLATIONS[lang];
  const [serviceIdx, setServiceIdx] = useState(initialServiceIdx);
  const [date, setDate] = useState(getDefaultTomorrow);
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [clientName, setClientName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setServiceIdx(initialServiceIdx);
      setSlot(TIME_SLOTS[0]);
      setError('');
    }
  }, [open, initialServiceIdx]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectedService = services[serviceIdx] || services[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = clientName.trim();
    if (trimmed.length < 2) {
      setError(t.modalNameErr);
      return;
    }

    onConfirm({
      id: `${Date.now()}`,
      serviceName: lang === 'fr' ? selectedService.nameFr : selectedService.nameEn,
      price: selectedService.price,
      date,
      slot,
      clientName: trimmed,
    });
    setClientName('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] bg-[#14161E] border border-[#F5C542] rounded-2xl p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h3 id="booking-modal-title" className="text-lg font-bold text-[#FDE68A]">
              {t.modalTitle}
            </h3>
            <p className="text-xs text-[#9CA3AF] mt-0.5">{businessName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-[#9CA3AF] hover:text-[#F8FAFC] hover:border-[#F5C542]/40 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-red-950/60 border border-red-400/40 text-xs text-red-200"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="modal-service" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
              {t.modalSrvLabel}
            </label>
            <select
              id="modal-service"
              value={serviceIdx}
              onChange={(e) => setServiceIdx(Number(e.target.value))}
              className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542] cursor-pointer"
            >
              {services.map((srv, idx) => (
                <option key={srv.nameEn} value={idx}>
                  {lang === 'fr' ? srv.nameFr : srv.nameEn} ({srv.price} · {srv.dur})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="modal-date" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
              {t.modalDateLabel}
            </label>
            <input
              id="modal-date"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3 py-2.5 rounded-lg text-sm font-mono-tabular focus:outline-none focus:border-[#F5C542]"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
              {t.modalSlotLabel}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((item) => {
                const selected = item === slot;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSlot(item)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer font-mono-tabular ${
                      selected
                        ? 'gold-gradient-bg text-[#09090B] border-[#F5C542]'
                        : 'bg-[#0B0C10] border-white/15 text-[#F8FAFC] hover:border-[#F5C542]/50'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="modal-client-name" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
              {t.modalClientLabel}
            </label>
            <input
              id="modal-client-name"
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Alex Martin"
              className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-5 min-h-[44px] rounded-[11px] gold-gradient-bg text-[#09090B] text-sm font-bold shadow-[0_6px_22px_rgba(245,197,66,0.28)] hover:brightness-105 transition-all cursor-pointer"
          >
            {t.modalConfirm}
          </button>
        </form>
      </div>
    </div>
  );
}
