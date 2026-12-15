import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Lang, TRANSLATIONS } from '../data/growthflow';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Header({ lang, onChangeLang }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const navItems = [
    { href: '#features', label: t.navFeatures },
    { href: '#work', label: t.navWork },
    { href: '#preview', label: t.navPreview },
    { href: '#pricing', label: t.navPricing },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#070709]/90 backdrop-blur-md border-b border-[#F5C542]/20">
      <div className="max-w-[1160px] mx-auto px-5 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          aria-label="GrowthFlow Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C542]"
        >
          <img
            src="./assets/aistudio/image_b91fcfda.png"
            alt="GrowthFlow"
            className="h-11 sm:h-12 w-auto object-contain mix-blend-lighten select-none"
          />
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#9CA3AF] hover:text-[#F5C542] hover:underline underline-offset-4 decoration-[#F5C542]/40 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center bg-[#191C24] border border-[#F5C542]/20 rounded-lg p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'gold-gradient-bg text-[#09090B]'
                  : 'text-[#9CA3AF] hover:text-[#F8FAFC]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'fr'
                  ? 'gold-gradient-bg text-[#09090B]'
                  : 'text-[#9CA3AF] hover:text-[#F8FAFC]'
              }`}
            >
              FR
            </button>
          </div>

          <a
            href="#setup"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] rounded-[10px] gold-gradient-bg text-[#09090B] text-sm font-bold shadow-[0_6px_20px_rgba(245,197,66,0.25)] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
          >
            {t.navCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#F5C542]/25 bg-[#13151B] text-[#F8FAFC] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#F5C542]/20 bg-[#0D0E12] px-5 py-4 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-medium text-[#F8FAFC] border-b border-white/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#setup"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex items-center justify-center px-4 py-3 rounded-[10px] gold-gradient-bg text-[#09090B] text-sm font-bold"
          >
            {t.navCta}
          </a>
        </nav>
      )}
    </header>
  );
}
