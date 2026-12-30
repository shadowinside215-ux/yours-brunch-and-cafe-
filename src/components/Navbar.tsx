import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MoreVertical, X, ArrowUpRight, Phone, Globe, Check, MapPin, Clock } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../i18n/translations';

const LANGUAGES: Array<{ code: Language; label: string; short: string }> = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'ar', label: 'العربية', short: 'AR' },
];

export const Navbar: React.FC = () => {
  const { businessSettings, setCurrentView, currentView, language, setLanguage, t } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const sections = ['home', 'menu', 'story', 'reviews', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background page scroll & bind Escape key while full-screen overlay is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const navLinks = [
    { name: t.nav.menu, href: '#menu', id: 'menu' },
    { name: t.nav.about, href: '#story', id: 'story' },
    { name: t.nav.reviews, href: '#reviews', id: 'reviews' },
    { name: t.nav.visit, href: '#contact', id: 'contact' },
  ];

  const mapsUrl =
    businessSettings.mapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=Yours+Brunch+and+Cafe';

  const phone = businessSettings.telephone || '+212 537-536666';
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  const closingTime = businessSettings.closingTime || '11:00 PM';
  const plusCode = businessSettings.plusCode || 'X7X8+FF, Sala El Jadida, Morocco';

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (currentView === 'admin') {
      setCurrentView('public');
    }
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) {
        const navOffset = window.innerWidth >= 1024 ? 100 : 84;
        const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          isScrolled
            ? 'bg-[#1A110C]/95 backdrop-blur-md border-[#332219]'
            : 'bg-[#1A110C] border-transparent'
        }`}
      >
        <div
          dir="ltr"
          className="w-full max-w-[1920px] mx-auto px-5 sm:px-6 lg:px-8 xl:px-10 h-[82px] lg:h-[100px] flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-6 lg:gap-8"
        >
          {/* Zone 1: Far-Left Larger Glowing Brass Logo & Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3.5 lg:gap-4.5 whitespace-nowrap shrink-0 md:justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C] rounded-full group"
          >
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full pointer-events-none opacity-85 group-hover:opacity-100 transition-opacity"
                style={{
                  background:
                    'radial-gradient(circle, rgba(232, 207, 156, 0.46) 0%, rgba(212, 175, 106, 0.16) 55%, rgba(26, 17, 12, 0) 76%)',
                }}
              />
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 lg:h-[76px] lg:w-[76px] xl:h-20 xl:w-20 rounded-full bg-[#FAF6F0] border-2 border-[#E8CF9C] flex items-center justify-center p-1.5 lg:p-2 brass-glow transition-transform duration-200 group-hover:scale-[1.03]">
                <img
                  src={businessSettings.logoUrl || '/yours-logo.png'}
                  alt="Yours Brunch"
                  className="h-full w-auto object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/yours-logo.png';
                  }}
                />
              </div>
            </div>
            <span className="font-serif text-xl sm:text-2xl lg:text-3xl xl:text-[34px] font-semibold tracking-tight text-[#FAF4EB] brass-text-glow whitespace-nowrap shrink-0">
              Yours Brunch
            </span>
          </a>

          {/* Zone 2: Larger Centered Single-Line Navigation on PC */}
          <nav
            dir={language === 'ar' ? 'rtl' : 'ltr'}
            className="hidden md:flex md:justify-self-center items-center gap-7 lg:gap-11 xl:gap-14"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-base lg:text-lg xl:text-[19px] font-medium tracking-[0.015em] transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 ${
                  activeSection === link.id
                    ? 'text-[#E8CF9C] border-[#C26A3E]'
                    : 'text-[#CFC2B2] border-transparent hover:text-[#FAF4EB] hover:border-[#D4AF6A]/45'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Zone 3: Far-Right Larger Tactile 3-Dots Full-Screen Menu Trigger */}
          <div className="flex items-center shrink-0 md:justify-self-end">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`h-11 w-11 lg:h-[52px] lg:w-[52px] xl:h-14 xl:w-14 rounded-xl border flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C] ${
                menuOpen
                  ? 'bg-[#C26A3E] text-[#FAF6F0] border-[#E8CF9C]'
                  : 'bg-[#251812] text-[#E8CF9C] border-[#D4AF6A]/40 hover:border-[#E8CF9C] hover:bg-[#312018]'
              }`}
              aria-label={t.nav.moreOptions}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
            >
              <MoreVertical className="w-5 h-5 lg:w-6 lg:h-6 xl:w-7 xl:h-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Café Menu & Options Overlay (covers 100% of the website) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.moreOptions}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] bg-[#1A110C]/[0.98] backdrop-blur-2xl text-[#FAF4EB] flex flex-col overflow-y-auto"
          >
            {/* Subtle Warm Espresso & Brass Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 58% at 50% 34%, rgba(194, 106, 62, 0.16) 0%, rgba(212, 175, 106, 0.06) 46%, rgba(26, 17, 12, 0) 76%)',
              }}
            />

            {/* Top Bar inside Full-Screen Overlay */}
            <div
              dir="ltr"
              className="relative z-10 w-full max-w-[1920px] mx-auto px-5 sm:px-6 lg:px-8 xl:px-10 h-[82px] lg:h-[100px] shrink-0 flex items-center justify-between gap-6 border-b border-[#332219]"
            >
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="flex items-center gap-3.5 lg:gap-4.5 whitespace-nowrap shrink-0 rounded-full group"
              >
                <div className="relative h-14 w-14 sm:h-16 sm:w-16 lg:h-[76px] lg:w-[76px] xl:h-20 xl:w-20 rounded-full bg-[#FAF6F0] border-2 border-[#E8CF9C] flex items-center justify-center p-1.5 lg:p-2 brass-glow">
                  <img
                    src={businessSettings.logoUrl || '/yours-logo.png'}
                    alt="Yours Brunch"
                    className="h-full w-auto object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/yours-logo.png';
                    }}
                  />
                </div>
                <span className="font-serif text-xl sm:text-2xl lg:text-3xl xl:text-[34px] font-semibold tracking-tight text-[#FAF4EB] brass-text-glow">
                  Yours Brunch
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="h-11 w-11 lg:h-[52px] lg:w-[52px] xl:h-14 xl:w-14 rounded-xl bg-[#251812] hover:bg-[#C26A3E] text-[#E8CF9C] hover:text-[#FAF6F0] border border-[#D4AF6A]/45 hover:border-[#E8CF9C] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C]"
              >
                <X className="w-5 h-5 lg:w-6 lg:h-6 xl:w-7 xl:h-7" />
              </button>
            </div>

            {/* Full-Viewport Editorial Content */}
            <motion.div
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-w-5xl mx-auto w-full flex-1 flex flex-col justify-center px-6 sm:px-10 py-10 sm:py-14"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Left / Primary: Large Editorial Navigation Links */}
                <div className="lg:col-span-7 text-start">
                  <p className="text-xs font-semibold tracking-wide text-[#D4AF6A] mb-5">
                    {t.nav.navigation}
                  </p>
                  <nav className="flex flex-col divide-y divide-[#332219] border-y border-[#332219]">
                    {navLinks.map((link, idx) => {
                      const isActive = activeSection === link.id;
                      return (
                        <a
                          key={link.id}
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link.href)}
                          className="group py-4 sm:py-5 flex items-center justify-between gap-4 transition-colors"
                        >
                          <span className="flex items-baseline gap-4">
                            <span
                              dir="ltr"
                              className="text-xs font-semibold text-[#D4AF6A]/75 tabular-nums"
                            >
                              0{idx + 1}
                            </span>
                            <span
                              className={`font-serif text-3xl sm:text-5xl font-semibold tracking-[-0.02em] transition-colors ${
                                isActive
                                  ? 'text-[#E8CF9C] italic'
                                  : 'text-[#FAF4EB] group-hover:text-[#E8CF9C]'
                              }`}
                            >
                              {link.name}
                            </span>
                          </span>
                          <ArrowUpRight
                            className={`w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              isActive ? 'text-[#C26A3E]' : 'text-[#D4AF6A]/60 group-hover:text-[#E8CF9C]'
                            }`}
                          />
                        </a>
                      );
                    })}
                  </nav>
                </div>

                {/* Right / Secondary: Language Switcher + Direct Café Actions */}
                <div className="lg:col-span-5 space-y-8 text-start">
                  {/* Languages */}
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#D4AF6A] mb-4">
                      <Globe className="w-4 h-4 shrink-0" />
                      <span>{t.nav.language}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5">
                      {LANGUAGES.map((lang) => {
                        const isActive = language === lang.code;
                        return (
                          <button
                            key={lang.code}
                            type="button"
                            onClick={() => {
                              setLanguage(lang.code);
                              setMenuOpen(false);
                            }}
                            className={`w-full px-4 py-3.5 rounded-xl text-sm flex items-center justify-between transition-all cursor-pointer border ${
                              isActive
                                ? 'bg-[#C26A3E]/25 text-[#E8CF9C] font-semibold border-[#D4AF6A]/60 shadow-[0_10px_24px_-12px_rgba(194,106,62,0.5)]'
                                : 'bg-[#241812] text-[#FAF4EB] hover:bg-[#2F2018] border-[#34231A] hover:border-[#D4AF6A]/40'
                            }`}
                          >
                            <span>{lang.label}</span>
                            <span className="flex items-center gap-2 text-xs">
                              <span className={isActive ? 'text-[#E8CF9C]' : 'text-[#BFAEA0]'}>
                                {lang.short}
                              </span>
                              {isActive && <Check className="w-4 h-4 text-[#E8CF9C]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Direct Actions */}
                  <div className="space-y-3 pt-2 border-t border-[#332219]">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="btn-3d-primary w-full inline-flex items-center justify-between px-5 py-3.5 text-[#FAF6F0] text-sm font-semibold rounded-xl"
                    >
                      <span>{t.nav.getDirections}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>

                    <a
                      href={`tel:${cleanPhone}`}
                      onClick={() => setMenuOpen(false)}
                      className="btn-3d-brass w-full inline-flex items-center justify-between px-5 py-3.5 text-[#FAF4EB] border border-[#D4AF6A]/40 hover:border-[#E8CF9C] text-sm font-medium rounded-xl"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#D4AF6A] shrink-0" />
                        <span>{t.nav.callUs}</span>
                      </span>
                      <span dir="ltr" className="text-[#E8CF9C] font-semibold tabular-nums">
                        {phone}
                      </span>
                    </a>
                  </div>

                  {/* Subtle Café Details */}
                  <div className="pt-2 space-y-2 text-xs text-[#CFC2B2]">
                    <p className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" />
                      <span>
                        {t.hero.hoursShort}{' '}
                        <span dir="ltr" className="text-[#E8CF9C] font-semibold">
                          {closingTime}
                        </span>
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" />
                      <span dir="ltr">{plusCode}</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
