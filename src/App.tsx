import { Check, Copy, Gift, Mail, MapPin, Phone } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BookingModal, DemoBooking } from './components/BookingModal';
import { Header } from './components/Header';
import { LivePreviewBuilder } from './components/LivePreviewBuilder';
import { ResilientImage } from './components/ResilientImage';
import {
  CONTACT_INFO,
  Lang,
  MONTREAL_BUSINESSES,
  REFERRAL_CODE,
  REFERRAL_DISCOUNT_PERCENT,
  TRANSLATIONS,
} from './data/growthflow';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [currentBizIndex, setCurrentBizIndex] = useState(0);

  const initialBiz = MONTREAL_BUSINESSES[0];
  const [customName, setCustomName] = useState(initialBiz.name);
  const [customAddress, setCustomAddress] = useState(initialBiz.address);
  const [customPhone, setCustomPhone] = useState(initialBiz.phone);
  const [customIg, setCustomIg] = useState(initialBiz.ig);
  const [customTk, setCustomTk] = useState(initialBiz.tk);

  const [demoBookings, setDemoBookings] = useState<DemoBooking[]>([]);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [modalInitialServiceIdx, setModalInitialServiceIdx] = useState(0);

  // Setup intake form state
  const [leadBiz, setLeadBiz] = useState('');
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadType, setLeadType] = useState('');
  const [leadLang, setLeadLang] = useState('Bilingual (English + French)');
  const [leadPkg, setLeadPkg] = useState('Booking & Automation Pro — $800');
  const [leadReferral, setLeadReferral] = useState('');
  const [leadNotes, setLeadNotes] = useState('');
  const [setupError, setSetupError] = useState('');
  const [setupSubmitted, setSetupSubmitted] = useState(false);
  const [isSubmittingSetup, setIsSubmittingSetup] = useState(false);
  const [setupDeliveryMode, setSetupDeliveryMode] = useState<'auto' | 'fallback' | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{ subject: string; body: string } | null>(
    null
  );
  const [copiedReferral, setCopiedReferral] = useState(false);

  const t = TRANSLATIONS[lang];
  const activeBiz = MONTREAL_BUSINESSES[currentBizIndex] || MONTREAL_BUSINESSES[0];
  const normalizedReferral = leadReferral.trim().toUpperCase();
  const hasValidReferral = normalizedReferral === REFERRAL_CODE;
  const hasUnrecognizedReferral = normalizedReferral.length > 0 && !hasValidReferral;
  const basePrice = leadPkg.includes('$450') ? 450 : 800;
  const discountedPrice = basePrice * (1 - REFERRAL_DISCOUNT_PERCENT / 100);
  const formattedDiscountedPrice = Number.isInteger(discountedPrice)
    ? `$${discountedPrice}`
    : `$${discountedPrice.toFixed(2)}`;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t.pageTitle]);

  const loadTemplate = (idx: number, scrollToPreview = false) => {
    const biz = MONTREAL_BUSINESSES[idx] || MONTREAL_BUSINESSES[0];
    setCurrentBizIndex(idx);
    setCustomName(biz.name);
    setCustomAddress(biz.address);
    setCustomPhone(biz.phone);
    setCustomIg(biz.ig);
    setCustomTk(biz.tk);
    setDemoBookings([]);
    if (scrollToPreview) {
      document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBookingModal = (serviceIdx: number) => {
    setModalInitialServiceIdx(serviceIdx);
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = (booking: DemoBooking) => {
    setDemoBookings((prev) => [booking, ...prev]);
  };

  const handleSelectPackage = (pkgLabel: string) => {
    setLeadPkg(pkgLabel);
    setSetupSubmitted(false);
    document.getElementById('setup')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSetupSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (leadBiz.trim().length < 2 || leadName.trim().length < 2) {
      setSetupError(
        lang === 'fr'
          ? 'Veuillez entrer le nom de votre entreprise et votre nom.'
          : 'Please enter your business name and your name.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadEmail.trim())) {
      setSetupError(
        lang === 'fr'
          ? 'Veuillez entrer une adresse courriel valide.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    setSetupError('');
    setSetupSubmitted(false);
    setIsSubmittingSetup(true);

    const referralStatus = hasValidReferral
      ? `${REFERRAL_CODE} (${REFERRAL_DISCOUNT_PERCENT}% off — ${formattedDiscountedPrice})`
      : leadReferral.trim() || 'None';

    const subject = `New GrowthFlow Website Setup Request: ${leadBiz.trim()}`;
    const body = [
      `Business Name: ${leadBiz.trim()}`,
      `Your Name: ${leadName.trim()}`,
      `Email: ${leadEmail.trim()}`,
      `Phone: ${leadPhone.trim() || 'Not provided'}`,
      `Business Type: ${leadType.trim() || 'Not provided'}`,
      `Website Language: ${leadLang}`,
      `Selected Package: ${leadPkg}`,
      `Referral Code: ${referralStatus}`,
      `Notes: ${leadNotes.trim() || 'None'}`,
    ].join('\n');

    setSubmittedSummary({ subject, body });
    setCopiedReferral(false);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 6000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _replyto: leadEmail.trim(),
          _template: 'table',
          _captcha: 'false',
          'Business Name': leadBiz.trim(),
          'Contact Name': leadName.trim(),
          Email: leadEmail.trim(),
          Phone: leadPhone.trim() || 'Not provided',
          'Business Type': leadType.trim() || 'Not provided',
          'Website Language': leadLang,
          'Selected Package': leadPkg,
          'Referral Code': referralStatus,
          Notes: leadNotes.trim() || 'None',
        }),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result && result.success !== false && result.success !== 'false') {
        setSetupDeliveryMode('auto');
      } else {
        setSetupDeliveryMode('fallback');
      }
    } catch {
      setSetupDeliveryMode('fallback');
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmittingSetup(false);
      setSetupSubmitted(true);
    }
  };

  const features = [
    {
      num: '01.',
      title: t.f1Title,
      desc: t.f1Desc,
      barGradient: 'from-[#F5C542] to-[#FB923C]',
    },
    {
      num: '02.',
      title: t.f2Title,
      desc: t.f2Desc,
      barGradient: 'from-[#10B981] to-[#06B6D4]',
    },
    {
      num: '03.',
      title: t.f3Title,
      desc: t.f3Desc,
      barGradient: 'from-[#A855F7] to-[#EC4899]',
    },
    {
      num: '04.',
      title: t.f4Title,
      desc: t.f4Desc,
      barGradient: 'from-[#38BDF8] to-[#F5C542]',
    },
  ];

  return (
    <div id="top" className="min-h-screen bg-[#070709] text-[#F8FAFC] flex flex-col">
      <Header lang={lang} onChangeLang={setLang} />

      <main className="flex-1">
        {/* Hero */}
        <section
          className="py-20 sm:py-24 text-center border-b border-[#F5C542]/18"
          style={{
            background:
              'radial-gradient(circle at 20% 15%, rgba(245, 158, 11, 0.18) 0%, transparent 45%), radial-gradient(circle at 82% 20%, rgba(139, 92, 246, 0.16) 0%, transparent 45%), radial-gradient(circle at 50% 85%, rgba(6, 182, 212, 0.14) 0%, transparent 50%), #070709',
          }}
        >
          <div className="max-w-[1160px] mx-auto px-5">
            <p className="text-xs sm:text-sm font-semibold text-[#FDE68A] tracking-wide mb-5">
              {t.heroBadge}
            </p>

            <h1
              className="font-extrabold tracking-tight leading-[1.12] max-w-[840px] mx-auto mb-5 text-balance"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
            >
              <span>{t.heroTitle1} </span>
              <span className="gold-gradient-text">{t.heroTitle2}</span>
            </h1>

            <p className="text-[#9CA3AF] text-base sm:text-lg leading-relaxed max-w-[660px] mx-auto mb-8">
              {t.heroSub}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#setup"
                className="inline-flex items-center justify-center px-6 py-3.5 min-h-[44px] rounded-[11px] gold-gradient-bg text-[#09090B] text-sm font-bold shadow-[0_6px_22px_rgba(245,197,66,0.28)] hover:brightness-105 transition-all whitespace-nowrap"
              >
                {t.heroBtnPrimary}
              </a>
              <a
                href="#preview"
                className="inline-flex items-center justify-center px-6 py-3.5 min-h-[44px] rounded-[11px] bg-[#191C24] text-[#F8FAFC] border border-[#F5C542]/45 text-sm font-bold hover:bg-[#F5C542]/10 hover:border-[#F5C542] transition-colors whitespace-nowrap"
              >
                {t.heroBtnSecondary}
              </a>
            </div>

            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[860px] mx-auto">
              <div className="bg-[#13151B]/85 border border-[#F5C542]/20 rounded-[14px] px-4 py-4">
                <strong className="block text-2xl font-extrabold gold-gradient-text font-mono-tabular mb-0.5">
                  48 hrs
                </strong>
                <span className="text-xs sm:text-sm text-[#9CA3AF]">{t.stat1}</span>
              </div>
              <div className="bg-[#13151B]/85 border border-[#F5C542]/20 rounded-[14px] px-4 py-4">
                <strong className="block text-2xl font-extrabold gold-gradient-text font-mono-tabular mb-0.5">
                  24/7
                </strong>
                <span className="text-xs sm:text-sm text-[#9CA3AF]">{t.stat2}</span>
              </div>
              <div className="bg-[#13151B]/85 border border-[#F5C542]/20 rounded-[14px] px-4 py-4">
                <strong className="block text-2xl font-extrabold gold-gradient-text mb-0.5">
                  EN / FR
                </strong>
                <span className="text-xs sm:text-sm text-[#9CA3AF]">{t.stat3}</span>
              </div>
              <div className="bg-[#13151B]/85 border border-[#F5C542]/20 rounded-[14px] px-4 py-4">
                <strong className="block text-2xl font-extrabold gold-gradient-text font-mono-tabular mb-0.5">
                  0
                </strong>
                <span className="text-xs sm:text-sm text-[#9CA3AF]">{t.stat4}</span>
              </div>
            </div>
          </div>
        </section>

        {/* What We Build For You */}
        <section id="features" className="py-20">
          <div className="max-w-[1160px] mx-auto px-5">
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <span className="inline-block text-[#F5C542] text-xs font-bold uppercase tracking-[0.12em] mb-2.5">
                {t.featEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] mb-3.5 text-balance">
                {t.featTitle}
              </h2>
              <p className="text-[#9CA3AF] text-base leading-relaxed">{t.featSub}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {features.map((feat) => (
                <div
                  key={feat.num}
                  className="relative bg-[#13151B] border border-[#F5C542]/20 rounded-2xl p-7 overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:border-[#F5C542]/45"
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${feat.barGradient}`}
                    aria-hidden="true"
                  />
                  <span className="inline-block font-mono-tabular text-xs font-extrabold text-[#F5C542] bg-[#F5C542]/12 border border-[#F5C542]/20 px-2.5 py-1 rounded-lg mb-3.5">
                    {feat.num}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2.5 leading-snug">{feat.title}</h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery of Previous Work */}
        <section
          id="work"
          className="py-20 border-t border-b border-[#F5C542]/18"
          style={{
            background:
              'radial-gradient(circle at 85% 15%, rgba(245, 197, 66, 0.07) 0%, transparent 45%), #0D0E12',
          }}
        >
          <div className="max-w-[1160px] mx-auto px-5">
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <span className="inline-block text-[#F5C542] text-xs font-bold uppercase tracking-[0.12em] mb-2.5">
                {t.workEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] mb-3.5 text-balance">
                {t.workTitle}
              </h2>
              <p className="text-[#9CA3AF] text-base leading-relaxed">{t.workSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MONTREAL_BUSINESSES.map((biz, idx) => {
                const active = idx === currentBizIndex;
                const cat = lang === 'fr' ? biz.categoryFr : biz.categoryEn;
                const metric = lang === 'fr' ? biz.metricFr : biz.metricEn;
                const summary = lang === 'fr' ? biz.summaryFr : biz.summaryEn;
                const alt = lang === 'fr' ? biz.imgAltFr : biz.imgAltEn;

                return (
                  <article
                    key={biz.id}
                    className={`rounded-2xl overflow-hidden flex flex-col transition-all duration-200 ${
                      active
                        ? 'border-2 border-[#F5C542] shadow-[0_12px_36px_rgba(245,197,66,0.12)] bg-gradient-to-b from-[#191815] to-[#13151B]'
                        : 'border border-[#F5C542]/20 bg-[#13151B]'
                    }`}
                  >
                    <div className="w-full aspect-[16/9] bg-[#0B0C10] border-b border-[#F5C542]/20 overflow-hidden">
                      <ResilientImage
                        src={biz.image}
                        alt={alt}
                        fallbackTitle={biz.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#FDE68A] mb-2">
                          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{cat}</span>
                        </p>

                        <h3 className="text-xl font-bold text-[#F8FAFC] mb-2">{biz.name}</h3>

                        <p className="text-xs font-bold text-[#6EE7B7] font-mono-tabular mb-3">
                          {metric}
                        </p>

                        <p className="text-sm text-[#9CA3AF] leading-relaxed mb-5">{summary}</p>

                        <p className="text-[11px] uppercase tracking-[0.08em] text-[#9CA3AF] font-bold mb-2">
                          {t.servicesConfigured}
                        </p>
                        <ul className="border-t border-white/10 mb-6">
                          {biz.services.slice(0, 2).map((srv) => (
                            <li
                              key={srv.nameEn}
                              className="flex items-center justify-between gap-3 py-2 border-b border-white/10 text-xs sm:text-sm"
                            >
                              <span className="text-[#E2E8F0]">
                                {lang === 'fr' ? srv.nameFr : srv.nameEn}
                              </span>
                              <span className="text-[#F5C542] font-bold font-mono-tabular shrink-0">
                                {srv.price}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => loadTemplate(idx, true)}
                        className={`w-full py-3 px-4 min-h-[44px] rounded-[11px] text-sm font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-2 ${
                          active
                            ? 'gold-gradient-bg text-[#09090B] shadow-[0_6px_22px_rgba(245,197,66,0.28)]'
                            : 'bg-[#191C24] text-[#F8FAFC] border border-[#F5C542]/40 hover:bg-[#F5C542]/10 hover:border-[#F5C542]'
                        }`}
                      >
                        {active && <Check className="w-4 h-4" aria-hidden="true" />}
                        <span>{active ? t.currentlyPreviewed : t.previewLiveBtn}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Client Site Builder */}
        <LivePreviewBuilder
          lang={lang}
          currentBizIndex={currentBizIndex}
          customName={customName}
          customAddress={customAddress}
          customPhone={customPhone}
          customIg={customIg}
          customTk={customTk}
          demoBookings={demoBookings}
          onSelectTemplate={(idx) => loadTemplate(idx, false)}
          onResetTemplate={() => loadTemplate(currentBizIndex, false)}
          onChangeName={setCustomName}
          onChangeAddress={setCustomAddress}
          onChangePhone={setCustomPhone}
          onChangeIg={setCustomIg}
          onChangeTk={setCustomTk}
          onOpenBookingModal={handleOpenBookingModal}
        />

        {/* Pricing */}
        <section
          id="pricing"
          className="py-20 border-t border-b border-[#F5C542]/18"
          style={{
            background:
              'radial-gradient(circle at 85% 15%, rgba(245, 197, 66, 0.07) 0%, transparent 45%), #0D0E12',
          }}
        >
          <div className="max-w-[1160px] mx-auto px-5">
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <span className="inline-block text-[#F5C542] text-xs font-bold uppercase tracking-[0.12em] mb-2.5">
                {t.priceEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] mb-3.5 text-balance">
                {t.priceTitle}
              </h2>
              <p className="text-[#9CA3AF] text-base leading-relaxed">{t.priceSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-[900px] mx-auto">
              {/* Starter */}
              <div className="bg-[#13151B] border border-[#F5C542]/20 rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#F8FAFC]">{t.p1Title}</h3>
                  <div className="text-4xl font-extrabold gold-gradient-text font-mono-tabular mt-3 mb-1">
                    $450
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#FDE68A] mb-3.5">
                    {t.p1Sub}
                  </p>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{t.p1Desc}</p>

                  <ul className="my-6 space-y-2.5 text-sm text-[#D1D5DB]">
                    {[t.p1B1, t.p1B2, t.p1B3, t.p1B4].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#F5C542] font-bold mt-0.5" aria-hidden="true">
                          ✦
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage('Starter Business Site — $450')}
                  className="w-full py-3 px-5 min-h-[44px] rounded-[11px] bg-[#191C24] text-[#F8FAFC] border border-[#F5C542]/45 text-sm font-bold hover:bg-[#F5C542]/10 hover:border-[#F5C542] transition-colors cursor-pointer"
                >
                  {t.p1Btn}
                </button>
              </div>

              {/* Pro */}
              <div className="relative bg-gradient-to-b from-[#1B1913] to-[#13151B] border-2 border-[#F5C542] rounded-2xl p-8 flex flex-col justify-between shadow-[0_12px_36px_rgba(245,197,66,0.12)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#F8FAFC]">{t.p2Title}</h3>
                    <span className="text-xs font-extrabold text-[#F5C542] uppercase tracking-wider whitespace-nowrap">
                      {t.p2Badge}
                    </span>
                  </div>
                  <div className="text-4xl font-extrabold gold-gradient-text font-mono-tabular mt-3 mb-1">
                    $800
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#FDE68A] mb-3.5">
                    {t.p2Sub}
                  </p>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{t.p2Desc}</p>

                  <ul className="my-6 space-y-2.5 text-sm text-[#D1D5DB]">
                    {[t.p2B1, t.p2B2, t.p2B3, t.p2B4].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#F5C542] font-bold mt-0.5" aria-hidden="true">
                          ✦
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage('Booking & Automation Pro — $800')}
                  className="w-full py-3 px-5 min-h-[44px] rounded-[11px] gold-gradient-bg text-[#09090B] text-sm font-bold shadow-[0_6px_22px_rgba(245,197,66,0.28)] hover:brightness-105 transition-all cursor-pointer"
                >
                  {t.p2Btn}
                </button>
              </div>
            </div>

            {/* Referral Program Note */}
            <div className="max-w-[900px] mx-auto mt-7 bg-[#13151B] border border-[#F5C542]/30 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <span className="w-11 h-11 rounded-xl bg-[#F5C542]/12 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] shrink-0">
                <Gift className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h3 className="text-sm sm:text-base font-bold text-[#FDE68A]">
                  {t.referralBannerTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1 leading-relaxed">
                  {t.referralBannerDesc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Start Your Setup */}
        <section id="setup" className="py-20">
          <div className="max-w-[1160px] mx-auto px-5">
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <span className="inline-block text-[#F5C542] text-xs font-bold uppercase tracking-[0.12em] mb-2.5">
                {t.setupEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] mb-3.5 text-balance">
                {t.setupTitle}
              </h2>
              <p className="text-[#9CA3AF] text-base leading-relaxed">{t.setupSub}</p>
            </div>

            <div className="max-w-[680px] mx-auto mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#9CA3AF] text-center mb-3">
                {t.contactDirectLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-3.5 bg-[#13151B] border border-[#F5C542]/25 hover:border-[#F5C542] rounded-xl px-4 py-3.5 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#F5C542]/12 border border-[#F5C542]/25 flex items-center justify-center text-[#F5C542] shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                      {t.contactEmailLabel}
                    </span>
                    <span className="block text-sm font-semibold text-[#F8FAFC] group-hover:text-[#FDE68A] truncate">
                      {CONTACT_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3.5 bg-[#13151B] border border-[#F5C542]/25 hover:border-[#F5C542] rounded-xl px-4 py-3.5 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#F5C542]/12 border border-[#F5C542]/25 flex items-center justify-center text-[#F5C542] shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                      {t.contactPhoneLabel}
                    </span>
                    <span className="block text-sm font-semibold text-[#F8FAFC] group-hover:text-[#FDE68A] font-mono-tabular">
                      {CONTACT_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            <div className="max-w-[680px] mx-auto bg-[#13151B] border border-[#F5C542]/40 rounded-2xl p-7 sm:p-9 shadow-[0_12px_36px_rgba(245,197,66,0.1)]">
              <form onSubmit={handleSetupSubmit} className="space-y-4">
                {setupError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-950/60 border border-red-400/40 text-xs text-red-200 font-medium"
                  >
                    {setupError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-biz" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                      {t.fBiz}
                    </label>
                    <input
                      id="lead-biz"
                      type="text"
                      required
                      value={leadBiz}
                      onChange={(e) => setLeadBiz(e.target.value)}
                      placeholder="Ex: Salon Étoile Montréal"
                      className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-name" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                      {t.fName}
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Marc Tremblay"
                      className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-email" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                      {t.fEmail}
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="marc@business.ca"
                      className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-phone" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                      {t.fPhone}
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder="(514) 555-0192"
                      className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm font-mono-tabular focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-type" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                      {t.fType}
                    </label>
                    <input
                      id="lead-type"
                      type="text"
                      required
                      value={leadType}
                      onChange={(e) => setLeadType(e.target.value)}
                      placeholder="Barber, Restaurant, Clinic..."
                      className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-lang" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                      {t.fLang}
                    </label>
                    <select
                      id="lead-lang"
                      value={leadLang}
                      onChange={(e) => setLeadLang(e.target.value)}
                      className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542] cursor-pointer"
                    >
                      <option value="Bilingual (English + French)">{t.optBi}</option>
                      <option value="English only">{t.optEn}</option>
                      <option value="French only">{t.optFr}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-pkg" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                      {t.fPkg}
                    </label>
                    <select
                      id="lead-pkg"
                      value={leadPkg}
                      onChange={(e) => setLeadPkg(e.target.value)}
                      className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542] cursor-pointer"
                    >
                      <option value="Booking & Automation Pro — $800">
                        Booking &amp; Automation Pro — $800
                      </option>
                      <option value="Starter Business Site — $450">
                        Starter Business Site — $450
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lead-referral" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                      {t.fReferral}
                    </label>
                    <input
                      id="lead-referral"
                      type="text"
                      value={leadReferral}
                      onChange={(e) => setLeadReferral(e.target.value)}
                      placeholder={t.fReferralPlaceholder}
                      className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm font-mono-tabular uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>
                </div>

                {hasValidReferral && (
                  <p className="text-xs font-semibold text-[#6EE7B7] flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {t.fReferralApplied} —{' '}
                      <span className="font-mono-tabular">
                        {formattedDiscountedPrice}
                      </span>{' '}
                      ({lang === 'fr' ? `au lieu de $${basePrice}` : `instead of $${basePrice}`})
                    </span>
                  </p>
                )}

                {hasUnrecognizedReferral && (
                  <p className="text-xs text-[#FDE68A]/85">{t.fReferralHint}</p>
                )}

                <div>
                  <label htmlFor="lead-notes" className="block text-xs font-semibold text-[#9CA3AF] mb-1.5">
                    {t.fNotes}
                  </label>
                  <textarea
                    id="lead-notes"
                    rows={3}
                    value={leadNotes}
                    onChange={(e) => setLeadNotes(e.target.value)}
                    placeholder="Services, online table or chair bookings, menu, Instagram link..."
                    className="w-full bg-[#0B0C10] border border-white/15 text-[#F8FAFC] px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#F5C542]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingSetup}
                  className="w-full py-3.5 px-6 min-h-[46px] rounded-[11px] gold-gradient-bg text-[#09090B] text-sm font-bold shadow-[0_6px_22px_rgba(245,197,66,0.28)] hover:brightness-105 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  {isSubmittingSetup ? t.fSubmitting : t.fSubmit}
                </button>

                {setupSubmitted && (
                  <div
                    role="status"
                    className="p-4 sm:p-5 rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 text-[#6EE7B7] text-sm font-semibold text-center space-y-4"
                  >
                    <p>{t.fSuccess}</p>

                    {/* Shareable 5% Referral Code Reward */}
                    <div className="bg-[#0B0C10]/85 border border-[#F5C542]/40 rounded-xl p-4 text-left space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                          <Gift className="w-3.5 h-3.5 text-[#F5C542]" aria-hidden="true" />
                          <span>{t.referralRewardLabel}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(REFERRAL_CODE).catch(() => {});
                            setCopiedReferral(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#191C24] border border-[#F5C542]/40 text-xs font-semibold text-[#FDE68A] hover:border-[#F5C542] transition-colors cursor-pointer"
                        >
                          {copiedReferral ? (
                            <Check className="w-3 h-3 text-[#6EE7B7]" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>{copiedReferral ? t.copiedCode : t.copyCode}</span>
                        </button>
                      </div>
                      <div className="text-xl font-extrabold tracking-widest text-[#F5C542] font-mono-tabular">
                        {REFERRAL_CODE}
                      </div>
                      <p className="text-xs font-normal text-[#9CA3AF] leading-relaxed">
                        {t.referralRewardNote}
                      </p>
                    </div>

                    {submittedSummary && (
                      <div className="pt-2 border-t border-[#10B981]/25 space-y-2.5">
                        {setupDeliveryMode === 'fallback' && (
                          <p className="text-xs font-normal text-[#D1FAE5]">{t.fFallbackMsg}</p>
                        )}
                        <div className="flex flex-wrap items-center justify-center gap-2.5">
                          <a
                            href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(submittedSummary.subject)}&body=${encodeURIComponent(submittedSummary.body)}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B0C10]/80 border border-[#F5C542]/40 text-xs font-semibold text-[#FDE68A] hover:border-[#F5C542] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.fSendEmailApp}</span>
                          </a>
                          <a
                            href={`sms:+14388133482?body=${encodeURIComponent(`${submittedSummary.subject}\n${submittedSummary.body}`)}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B0C10]/80 border border-[#F5C542]/40 text-xs font-semibold text-[#FDE68A] hover:border-[#F5C542] transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.fSendSmsApp}</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#050507] border-t border-[#F5C542]/18 py-10">
        <div className="max-w-[1160px] mx-auto px-5 flex flex-wrap items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              aria-label="GrowthFlow Home"
              className="inline-flex items-center mb-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C542]"
            >
              <img
                src="./assets/aistudio/image_b91fcfda.png"
                alt="GrowthFlow"
                className="h-10 sm:h-11 w-auto object-contain mix-blend-lighten select-none"
              />
            </a>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">{t.footerTag}</p>
            <p className="text-xs text-[#9CA3AF] mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tabular">
              <a
                href={CONTACT_INFO.emailHref}
                className="hover:text-[#F5C542] transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
              <span className="text-[#4B5563]" aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.phoneHref}
                className="hover:text-[#F5C542] transition-colors"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <span className="text-[#4B5563]" aria-hidden="true">·</span>
              <span className="text-[#6B7280]">© {new Date().getFullYear()} GrowthFlow</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[#9CA3AF]">
            <a href="#features" className="hover:text-[#F5C542] transition-colors">
              {t.navFeatures}
            </a>
            <a href="#work" className="hover:text-[#F5C542] transition-colors">
              {t.navWork}
            </a>
            <a href="#preview" className="hover:text-[#F5C542] transition-colors">
              {t.navPreview}
            </a>
            <a href="#pricing" className="hover:text-[#F5C542] transition-colors">
              {t.navPricing}
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Demo Booking Modal */}
      <BookingModal
        open={bookingModalOpen}
        lang={lang}
        businessName={customName.trim() || activeBiz.name}
        services={activeBiz.services}
        initialServiceIdx={modalInitialServiceIdx}
        onClose={() => setBookingModalOpen(false)}
        onConfirm={handleConfirmBooking}
      />
    </div>
  );
}
