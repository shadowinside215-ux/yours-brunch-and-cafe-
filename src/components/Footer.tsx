import React from 'react';
import { useApp } from '../context/AppContext';
import { Instagram, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { businessSettings, t } = useApp();
  const currentYear = new Date().getFullYear();

  const instagramUrl =
    businessSettings.instagramUrl || 'https://www.instagram.com/yoursbrunchcafe/?hl=en';
  const closingTime = businessSettings.closingTime || '11:00 PM';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090909] text-[#F4EFE3] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Single Official Instagram Feature at the Bottom of the Website */}
        <div className="mb-12 rounded-2xl bg-[#121210] border border-[#E8CF8A]/40 gold-glow p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-start">
          <div className="flex items-start sm:items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-[#171613] border border-[#E8CF8A]/50 flex items-center justify-center shrink-0 gold-glow-soft">
              <Instagram className="w-6 h-6 text-[#F5E2AC]" />
            </div>
            <div>
              <p className="text-xs font-medium tracking-wide text-[#E8CF8A]">
                {t.footer.instagramEyebrow}
              </p>
              <p dir="ltr" className="font-serif text-2xl font-semibold text-[#F5E2AC] gold-text-glow mt-0.5 text-start">
                @yoursbrunchcafe
              </p>
              <p className="text-xs sm:text-sm text-[#B5AD9B] mt-1">
                {t.footer.instagramDescription}
              </p>
            </div>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#E8CF8A] hover:bg-[#F5E2AC] text-[#090909] text-xs sm:text-sm font-semibold rounded-md transition-all whitespace-nowrap shrink-0 gold-glow-soft"
          >
            <Instagram className="w-4 h-4 shrink-0" />
            <span>{t.footer.followInstagram}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Brand Name (Typographic — Logo Only Top Left) + Quiet Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#27241D]">
          <div className="text-start">
            <p dir="ltr" className="font-serif text-2xl font-semibold text-[#F5E2AC] leading-tight text-start">
              {businessSettings.name || 'Yours Brunch and Cafe'}
            </p>
            <p className="text-xs text-[#B5AD9B] mt-1">
              <span dir="ltr">{businessSettings.plusCode || 'X7X8+FF, Salé El Jadida, Morocco'}</span>
              {' · '}
              {t.footer.openDailyUntil}{' '}
              <span dir="ltr">{closingTime}</span>
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm text-[#B5AD9B]" aria-label="Footer navigation">
            <a href="#menu" className="hover:text-[#F5E2AC] transition-colors">
              {t.nav.menu}
            </a>
            <a href="#story" className="hover:text-[#F5E2AC] transition-colors">
              {t.nav.about}
            </a>
            <a href="#reviews" className="hover:text-[#F5E2AC] transition-colors">
              {t.nav.reviews}
            </a>
            <a href="#contact" className="hover:text-[#F5E2AC] transition-colors">
              {t.nav.visit}
            </a>
          </nav>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B5AD9B]">
          <p>
            © {currentYear} {businessSettings.name || 'Yours Brunch and Cafe'}. {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-[#F5E2AC] transition-colors cursor-pointer"
          >
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
};
