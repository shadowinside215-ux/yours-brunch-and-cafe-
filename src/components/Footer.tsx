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
    <footer className="bg-[#130C08] text-[#FAF4EB] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Official Instagram Feature at Bottom of Website */}
        <div className="mb-12 rounded-2xl bg-[#1E140E] border border-[#D4AF6A]/30 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-start shadow-[0_20px_50px_-18px_rgba(0,0,0,0.65)]">
          <div className="flex items-start sm:items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-[#2A1C14] border border-[#D4AF6A]/45 flex items-center justify-center shrink-0">
              <Instagram className="w-6 h-6 text-[#E8CF9C]" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#D4AF6A]">
                {t.footer.instagramEyebrow}
              </p>
              <p dir="ltr" className="font-serif text-2xl font-semibold text-[#FAF4EB] mt-0.5 text-start">
                @yoursbrunchcafe
              </p>
              <p className="text-xs sm:text-sm text-[#CFC2B2] mt-1">
                {t.footer.instagramDescription}
              </p>
            </div>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-[#FAF6F0] text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 shrink-0" />
            <span>{t.footer.followInstagram}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Clean Brand Wordmark & Quiet Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#2B1D15]">
          <div className="text-start">
            <p dir="ltr" className="font-serif text-2xl font-semibold text-[#E8CF9C] leading-tight text-start">
              Yours Brunch
            </p>
            <p className="text-xs text-[#BFAEA0] mt-1">
              <span dir="ltr">{businessSettings.plusCode || 'X7X8+FF, Salé El Jadida, Morocco'}</span>
              {' · '}
              {t.footer.openDailyUntil}{' '}
              <span dir="ltr">{closingTime}</span>
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm text-[#CFC2B2]" aria-label="Footer navigation">
            <a href="#menu" className="hover:text-[#E8CF9C] transition-colors">
              {t.nav.menu}
            </a>
            <a href="#story" className="hover:text-[#E8CF9C] transition-colors">
              {t.nav.about}
            </a>
            <a href="#reviews" className="hover:text-[#E8CF9C] transition-colors">
              {t.nav.reviews}
            </a>
            <a href="#contact" className="hover:text-[#E8CF9C] transition-colors">
              {t.nav.visit}
            </a>
          </nav>
        </div>

        {/* Clean Copyright Line — Zero Boilerplate or Watermarks */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#BFAEA0]">
          <p>© {currentYear} Yours Brunch. {t.footer.rights}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-[#E8CF9C] transition-colors cursor-pointer"
          >
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
};
