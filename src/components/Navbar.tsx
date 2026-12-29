import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { MoreVertical, ArrowUpRight, Phone, Globe, Check } from 'lucide-react';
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
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (currentView === 'admin') {
      setCurrentView('public');
    }
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-[#1A110C]/95 backdrop-blur-md border-[#332219]'
          : 'bg-[#1A110C] border-transparent'
      }`}
    >
      <div
        dir="ltr"
        className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 h-[82px] flex items-center justify-between gap-8"
      >
        {/* Zone 1: Top-Left Glowing Brass Logo & Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C] rounded-full group"
        >
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-full pointer-events-none opacity-85 group-hover:opacity-100 transition-opacity"
              style={{
                background:
                  'radial-gradient(circle, rgba(232, 207, 156, 0.42) 0%, rgba(212, 175, 106, 0.14) 55%, rgba(26, 17, 12, 0) 76%)',
              }}
            />
            <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-[#FAF6F0] border-2 border-[#E8CF9C] flex items-center justify-center p-1.5 brass-glow transition-transform duration-200 group-hover:scale-[1.03]">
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
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF4EB] brass-text-glow whitespace-nowrap shrink-0">
            Yours Brunch
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-sm font-medium tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                activeSection === link.id
                  ? 'text-[#E8CF9C] border-[#C26A3E]'
                  : 'text-[#CFC2B2] border-transparent hover:text-[#FAF4EB] hover:border-[#D4AF6A]/45'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Zone 3: Tactile 3-Dots Menu Trigger (Languages + Directions + Call) */}
        <div ref={dropdownRef} className="relative flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`h-11 w-11 rounded-lg border flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C] ${
              menuOpen
                ? 'bg-[#C26A3E] text-[#FAF6F0] border-[#E8CF9C]'
                : 'bg-[#251812] text-[#E8CF9C] border-[#D4AF6A]/40 hover:border-[#E8CF9C] hover:bg-[#312018]'
            }`}
            aria-label={t.nav.moreOptions}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {menuOpen && (
            <div
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              role="menu"
              className="absolute right-0 top-[calc(100%+12px)] w-64 sm:w-72 rounded-xl bg-[#221610] border border-[#D4AF6A]/40 shadow-[0_24px_55px_-12px_rgba(0,0,0,0.75)] overflow-hidden z-50"
            >
              {/* Mobile-only Section Links */}
              <div className="md:hidden p-3 border-b border-[#34231A]">
                <p className="px-2.5 pb-1.5 text-[11px] font-medium tracking-wide text-[#BFAEA0]">
                  {t.nav.navigation}
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      role="menuitem"
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeSection === link.id
                          ? 'bg-[#312018] text-[#E8CF9C]'
                          : 'text-[#FAF4EB] hover:bg-[#2B1C15]'
                      }`}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Language Switcher: English, French, Arabic */}
              <div className="p-3 border-b border-[#34231A]">
                <div className="px-2.5 pb-2 flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[#D4AF6A]">
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.nav.language}</span>
                </div>
                <div className="space-y-1">
                  {LANGUAGES.map((lang) => {
                    const isActive = language === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isActive}
                        onClick={() => {
                          setLanguage(lang.code);
                          setMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 rounded-lg text-sm flex items-center justify-between transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#C26A3E]/25 text-[#E8CF9C] font-semibold border border-[#D4AF6A]/45'
                            : 'text-[#FAF4EB] hover:bg-[#2B1C15] border border-transparent'
                        }`}
                      >
                        <span>{lang.label}</span>
                        <span className="flex items-center gap-1.5 text-xs">
                          <span className={isActive ? 'text-[#E8CF9C]' : 'text-[#BFAEA0]'}>
                            {lang.short}
                          </span>
                          {isActive && <Check className="w-3.5 h-3.5 text-[#E8CF9C]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="p-3 space-y-2 bg-[#1A110C]">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="btn-3d-primary w-full inline-flex items-center justify-between px-3.5 py-2.5 text-[#FAF6F0] text-xs font-semibold rounded-lg"
                >
                  <span>{t.nav.getDirections}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={`tel:${cleanPhone}`}
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 bg-[#251812] hover:bg-[#312018] text-[#FAF4EB] border border-[#34231A] hover:border-[#D4AF6A]/40 text-xs font-medium rounded-lg transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" />
                    <span>{t.nav.callUs}</span>
                  </span>
                  <span dir="ltr" className="text-[#CFC2B2] tabular-nums">
                    {phone}
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
