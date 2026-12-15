import { Check } from 'lucide-react';
import { Lang, MONTREAL_BUSINESSES, TRANSLATIONS } from '../data/growthflow';
import { DemoBooking } from './BookingModal';
import { ResilientImage } from './ResilientImage';

interface LivePreviewBuilderProps {
  lang: Lang;
  currentBizIndex: number;
  customName: string;
  customAddress: string;
  customPhone: string;
  customIg: string;
  customTk: string;
  demoBookings: DemoBooking[];
  onSelectTemplate: (idx: number) => void;
  onResetTemplate: () => void;
  onChangeName: (val: string) => void;
  onChangeAddress: (val: string) => void;
  onChangePhone: (val: string) => void;
  onChangeIg: (val: string) => void;
  onChangeTk: (val: string) => void;
  onOpenBookingModal: (serviceIdx: number) => void;
}

function slugify(str: string): string {
  return (
    (str || 'business')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '') || 'business'
  );
}

function cleanHandle(handle: string): string {
  return (handle || '').replace(/^@+/, '').trim();
}

export function LivePreviewBuilder({
  lang,
  currentBizIndex,
  customName,
  customAddress,
  customPhone,
  customIg,
  customTk,
  demoBookings,
  onSelectTemplate,
  onResetTemplate,
  onChangeName,
  onChangeAddress,
  onChangePhone,
  onChangeIg,
  onChangeTk,
  onOpenBookingModal,
}: LivePreviewBuilderProps) {
  const t = TRANSLATIONS[lang];
  const biz = MONTREAL_BUSINESSES[currentBizIndex] || MONTREAL_BUSINESSES[0];

  const displayName = customName.trim() || biz.name;
  const displayAddress = customAddress.trim() || biz.address;
  const displayPhone = customPhone.trim() || biz.phone;
  const igSlug = cleanHandle(customIg) || cleanHandle(biz.ig);
  const tkSlug = cleanHandle(customTk) || cleanHandle(biz.tk);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(displayAddress)}`;

  return (
    <section id="preview" className="py-20">
      <div className="max-w-[1160px] mx-auto px-5">
        <div className="text-center max-w-[680px] mx-auto mb-12">
          <span className="inline-block text-[#F5C542] text-xs font-bold uppercase tracking-[0.12em] mb-2.5">
            {t.prevEyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] mb-3.5 text-balance">
            {t.prevTitle}
          </h2>
          <p className="text-[#9CA3AF] text-base leading-relaxed">{t.prevSub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-4 bg-[#13151B] border border-[#F5C542]/20 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-3 pb-2 border-b border-white/10">
              <h3 className="text-base font-bold text-[#F8FAFC]">{t.ctrlTitle}</h3>
              <button
                type="button"
                onClick={onResetTemplate}
                className="text-xs font-semibold text-[#FDE68A] border border-[#F5C542]/25 px-2.5 py-1.5 rounded-lg hover:border-[#F5C542] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.ctrlReset}
              </button>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#9CA3AF] mb-2">
                {t.ctrlLoadLabel}
              </span>
              <div className="flex flex-col gap-2">
                {MONTREAL_BUSINESSES.map((item, idx) => {
                  const active = idx === currentBizIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectTemplate(idx)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#F5C542] bg-[#F5C542]/12'
                          : 'border-white/10 bg-[#191C24] hover:border-[#F5C542]/40'
                      }`}
                    >
                      <strong className="block text-sm font-semibold text-[#F8FAFC]">
                        {item.name}
                      </strong>
                      <small className="block text-xs text-[#9CA3AF] mt-0.5">
                        {lang === 'fr' ? item.categoryFr : item.categoryEn}
                      </small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="inp-biz-name" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                {t.ctrlName}
              </label>
              <input
                id="inp-biz-name"
                type="text"
                value={customName}
                onChange={(e) => onChangeName(e.target.value)}
                className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
              />
            </div>

            <div>
              <label htmlFor="inp-addr" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                {t.ctrlAddr}
              </label>
              <input
                id="inp-addr"
                type="text"
                value={customAddress}
                onChange={(e) => onChangeAddress(e.target.value)}
                className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
              />
            </div>

            <div>
              <label htmlFor="inp-phone" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                {t.ctrlPhone}
              </label>
              <input
                id="inp-phone"
                type="text"
                value={customPhone}
                onChange={(e) => onChangePhone(e.target.value)}
                className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3 py-2 rounded-lg text-sm font-mono-tabular focus:outline-none focus:border-[#F5C542]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <div>
                <label htmlFor="inp-ig" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                  {t.ctrlIg}
                </label>
                <input
                  id="inp-ig"
                  type="text"
                  value={customIg}
                  onChange={(e) => onChangeIg(e.target.value)}
                  className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
                />
              </div>
              <div>
                <label htmlFor="inp-tk" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                  {t.ctrlTk}
                </label>
                <input
                  id="inp-tk"
                  type="text"
                  value={customTk}
                  onChange={(e) => onChangeTk(e.target.value)}
                  className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
                />
              </div>
            </div>
          </div>

          {/* Right Live Browser Frame */}
          <div className="lg:col-span-8 bg-[#111319] border border-[#F5C542]/45 rounded-[18px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="bg-[#0A0B0E] px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
              </div>

              <div className="bg-[#161922] text-[#FDE68A] text-xs font-mono-tabular px-3.5 py-1 rounded-full border border-white/10 truncate max-w-[360px] flex-1 text-center">
                {slugify(displayName)}.growthflow.co
              </div>

              <span className="text-[11px] font-bold tracking-wide text-[#F5C542] whitespace-nowrap shrink-0">
                {t.liveBadge}
              </span>
            </div>

            <div
              className="p-6 sm:p-7"
              style={{
                background:
                  'radial-gradient(circle at 90% 0%, rgba(245, 197, 66, 0.12) 0%, transparent 45%), #12141C',
              }}
            >
              {/* Banner Photo */}
              <div className="w-full aspect-[16/9] max-h-[250px] rounded-xl overflow-hidden border border-[#F5C542]/20 mb-5 bg-[#0B0C10]">
                <ResilientImage
                  src={biz.image}
                  alt={lang === 'fr' ? biz.imgAltFr : biz.imgAltEn}
                  fallbackTitle={displayName}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Client Brand Topbar */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                <div>
                  <h3 className="font-serif-brand text-2xl sm:text-3xl font-bold text-white">
                    {displayName}
                  </h3>
                  <p className="text-[#FDE68A] text-xs sm:text-sm font-medium mt-1">
                    {lang === 'fr' ? biz.categoryFr : biz.categoryEn}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBookingModal(0)}
                  className="px-5 py-3 min-h-[44px] rounded-[11px] gold-gradient-bg text-[#09090B] text-sm font-bold shadow-[0_6px_22px_rgba(245,197,66,0.28)] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                >
                  {t.mockBookBtn}
                </button>
              </div>

              <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5">
                {lang === 'fr' ? biz.taglineFr : biz.taglineEn}
              </p>

              {/* Location & Social */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/[0.03] border border-white/10 rounded-xl p-4 mb-6 text-xs sm:text-sm">
                <div className="space-y-1">
                  <strong className="block text-white font-semibold">{t.mockLocLabel}</strong>
                  <p className="text-[#9CA3AF]">{displayAddress}</p>
                  <p className="text-[#9CA3AF] font-mono-tabular">
                    {displayPhone} · {lang === 'fr' ? biz.hoursFr : biz.hoursEn}
                  </p>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[#F5C542] font-semibold hover:underline pt-1"
                  >
                    {t.mockMapCta}
                  </a>
                </div>

                <div className="space-y-1">
                  <strong className="block text-white font-semibold">{t.mockSocialLabel}</strong>
                  <p className="text-[#9CA3AF]">
                    Instagram:{' '}
                    <a
                      href={`https://instagram.com/${encodeURIComponent(igSlug)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F5C542] font-semibold hover:underline"
                    >
                      @{igSlug}
                    </a>
                  </p>
                  <p className="text-[#9CA3AF]">
                    TikTok:{' '}
                    <a
                      href={`https://tiktok.com/@${encodeURIComponent(tkSlug)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F5C542] font-semibold hover:underline"
                    >
                      @{tkSlug}
                    </a>
                  </p>
                </div>
              </div>

              {/* Services & Pricing */}
              <h4 className="text-sm font-bold text-[#FDE68A] mb-3">{t.mockSrvHeading}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
                {biz.services.map((srv, idx) => (
                  <div
                    key={srv.nameEn}
                    className="bg-[#181B25] border border-white/10 rounded-xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h5 className="text-sm font-bold text-[#F8FAFC] leading-snug">
                        {lang === 'fr' ? srv.nameFr : srv.nameEn}
                      </h5>
                      <p className="text-xs text-[#9CA3AF] mt-1.5 leading-relaxed">
                        {lang === 'fr' ? srv.descFr : srv.descEn}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-3 pt-2 border-t border-white/10">
                        <strong className="text-[#F5C542] text-sm font-mono-tabular">
                          {srv.price}
                        </strong>
                        <span className="text-[#9CA3AF] font-mono-tabular">{srv.dur}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenBookingModal(idx)}
                        className="w-full py-2 px-3 min-h-[36px] rounded-lg bg-[#13151B] border border-[#F5C542]/40 text-[#F8FAFC] text-xs font-semibold hover:bg-[#F5C542]/15 hover:border-[#F5C542] transition-colors cursor-pointer"
                      >
                        {t.mockBookShort}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Confirmed Demo Bookings */}
              <div className="bg-[#10B981]/10 border border-[#10B981]/30 rounded-xl p-4 text-xs sm:text-sm">
                <strong className="block text-[#6EE7B7] font-semibold mb-1.5 tabular-nums">
                  {t.mockBookingsTitle} ({demoBookings.length})
                </strong>
                {demoBookings.length === 0 ? (
                  <p className="text-[#9CA3AF]">{t.mockNoBookings}</p>
                ) : (
                  <ul className="divide-y divide-white/10">
                    {demoBookings.map((booking) => (
                      <li
                        key={booking.id}
                        className="py-2 flex flex-wrap items-center justify-between gap-2 text-[#E2E8F0]"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#6EE7B7]" />
                          <strong>{booking.clientName}</strong> · {booking.serviceName} (
                          <span className="font-mono-tabular text-[#F5C542]">{booking.price}</span>)
                        </span>
                        <span className="font-mono-tabular text-xs text-[#6EE7B7]">
                          {booking.date} · {booking.slot}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
