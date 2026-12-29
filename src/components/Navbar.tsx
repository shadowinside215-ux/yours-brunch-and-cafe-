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

  // Close 3-dots menu on outside click or Escape key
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
      const top = target.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-[#090909]/95 backdrop-blur-md border-[#27241D]'
          : 'bg-[#090909] border-transparent'
      }`}
    >
      {/* Keep physical top-left placement for the glowing logo in all languages */}
      <div
        dir="ltr"
        className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 h-[88px] flex items-center justify-between gap-6"
      >
        {/* Zone 1: Bigger Glowing Light-Gold Logo (Top Left Only) */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E2AC] rounded-full group"
        >
          <div className="relative shrink-0">
            {/* Soft radial light-gold ambient glow behind the logo */}
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full pointer-events-none opacity-85 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(circle, rgba(245, 226, 172, 0.45) 0%, rgba(232, 207, 138, 0.16) 52%, rgba(9, 9, 9, 0) 75%)',
              }}
            />
            <div className="relative h-16 w-16 sm:h-[68px] sm:w-[68px] rounded-full bg-[#F7F1E1] border-2 border-[#F5E2AC] flex items-center justify-center p-1.5 logo-gold-glow transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src={businessSettings.logoUrl || '/yours-logo.png'}
                alt={businessSettings.name || 'Yours Brunch and Cafe'}
                className="h-full w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/yours-logo.png';
                }}
              />
            </div>
          </div>
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F5E2AC] gold-text-glow whitespace-nowrap shrink-0">
            Yours Brunch
          </span>
        </a>

        {/* Zone 2: Primary Navigation */}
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
                  ? 'text-[#F5E2AC] border-[#E8CF8A]'
                  : 'text-[#B5AD9B] border-transparent hover:text-[#F4EFE3] hover:border-[#E8CF8A]/40'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Zone 3: 3-Dots Menu Trigger (replaces Get Directions) */}
        <div ref={dropdownRef} className="relative flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`h-11 w-11 rounded-lg border flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E2AC] ${
              menuOpen
                ? 'bg-[#E8CF8A] text-[#090909] border-[#F5E2AC] gold-glow'
                : 'bg-[#141310] text-[#F5E2AC] border-[#E8CF8A]/45 hover:border-[#F5E2AC] hover:bg-[#1C1A15] gold-glow-soft'
            }`}
            aria-label={t.nav.moreOptions}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {/* 3-Dots Dropdown Menu */}
          {menuOpen && (
            <div
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              role="menu"
              className="absolute right-0 top-[calc(100%+12px)] w-64 sm:w-72 rounded-xl bg-[#121210] border border-[#E8CF8A]/45 gold-glow shadow-2xl overflow-hidden z-50"
            >
              {/* Mobile-only Section Links */}
              <div className="md:hidden p-3 border-b border-[#27241D]">
                <p className="px-2.5 pb-1.5 text-[11px] font-medium tracking-wide text-[#B5AD9B]">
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
                          ? 'bg-[#1C1A15] text-[#F5E2AC]'
                          : 'text-[#F4EFE3] hover:bg-[#171613]'
                      }`}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Language Switcher: English, French, Arabic */}
              <div className="p-3 border-b border-[#27241D]">
                <div className="px-2.5 pb-2 flex items-center gap-2 text-[11px] font-medium tracking-wide text-[#E8CF8A]">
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
                            ? 'bg-[#E8CF8A]/15 text-[#F5E2AC] font-semibold border border-[#E8CF8A]/45'
                            : 'text-[#F4EFE3] hover:bg-[#171613] border border-transparent'
                        }`}
                      >
                        <span>{lang.label}</span>
                        <span className="flex items-center gap-1.5 text-xs">
                          <span className={isActive ? 'text-[#F5E2AC]' : 'text-[#B5AD9B]'}>
                            {lang.short}
                          </span>
                          {isActive && <Check className="w-3.5 h-3.5 text-[#F5E2AC]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Actions: Get Directions & Call Café */}
              <div className="p-3 space-y-2 bg-[#0D0D0B]">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 bg-[#E8CF8A] hover:bg-[#F5E2AC] text-[#090909] text-xs font-semibold rounded-lg transition-colors gold-glow-soft"
                >
                  <span>{t.nav.getDirections}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={`tel:${cleanPhone}`}
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 bg-[#171613] hover:bg-[#22201A] text-[#F4EFE3] border border-[#27241D] hover:border-[#E8CF8A]/40 text-xs font-medium rounded-lg transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#E8CF8A] shrink-0" />
                    <span>{t.nav.callUs}</span>
                  </span>
                  <span dir="ltr" className="text-[#B5AD9B] tabular-nums">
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
