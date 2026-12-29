import React from 'react';
import { useApp } from '../context/AppContext';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Scroll3DPlane, Scroll3DReveal } from './Scroll3D';

export const AboutSection: React.FC = () => {
  const { businessSettings, gallery, activeLightboxIndex, setActiveLightboxIndex, t } = useApp();

  const closingTime = businessSettings.closingTime || '11:00 PM';

  const closeLightbox = () => setActiveLightboxIndex(null);
  const nextImage = () => {
    if (activeLightboxIndex !== null && gallery.length > 0) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % gallery.length);
    }
  };
  const prevImage = () => {
    if (activeLightboxIndex !== null && gallery.length > 0) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + gallery.length) % gallery.length);
    }
  };

  return (
    <section id="story" className="py-20 lg:py-28 bg-[#090909] border-b border-[#27241D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: 3D Philosophy & Café Details Plaque */}
          <div className="lg:col-span-5">
            <Scroll3DPlane
              rotateXRange={[10, -5]}
              rotateYRange={[-6, 4]}
              yRange={[34, -22]}
              scaleRange={[0.96, 1.02]}
            >
              <div className="rounded-2xl bg-[#141310] text-[#F4EFE3] border border-[#E8CF8A]/40 gold-glow p-8 sm:p-10 text-start space-y-7 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(245, 226, 172, 0.16) 0%, rgba(20, 19, 16, 0) 70%)',
                  }}
                />

                <div className="relative z-10">
                  <p className="text-xs font-medium tracking-wide text-[#E8CF8A]">
                    {t.about.philosophyLabel}
                  </p>
                  <h2
                    className="mt-3 font-serif font-medium text-[#F5E2AC] leading-[1.12] text-balance"
                    style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
                  >
                    {t.about.philosophyTitle}
                  </h2>
                </div>

                <blockquote className="relative z-10 font-serif italic text-base sm:text-lg text-[#F4EFE3]/90 leading-relaxed">
                  {t.about.philosophyQuote}
                </blockquote>

                <div className="relative z-10 divide-y divide-[#E8CF8A]/18 border-y border-[#E8CF8A]/18 text-sm">
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-[#B5AD9B]">{t.about.categoryLabel}</span>
                    <span className="font-medium text-[#F4EFE3] text-end">
                      {t.hero.category}
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-[#B5AD9B]">{t.about.locationLabel}</span>
                    <span dir="ltr" className="font-medium text-[#F4EFE3]">
                      Salé El Jadida · X7X8+FF
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-[#B5AD9B]">{t.about.scheduleLabel}</span>
                    <span className="font-medium text-[#F5E2AC]">
                      {t.about.dailyUntil}{' '}
                      <span dir="ltr">{closingTime}</span>
                    </span>
                  </div>
                </div>
              </div>
            </Scroll3DPlane>
          </div>

          {/* Right Column: Full 4 Café Pillars */}
          <div className="lg:col-span-7 text-start space-y-8">
            <Scroll3DReveal>
              <p className="text-xs font-medium tracking-wide text-[#E8CF8A] mb-3">
                {t.about.aboutLabel}
              </p>
              <p className="text-base sm:text-lg text-[#F4EFE3] leading-relaxed tracking-[0.01em]">
                {t.about.aboutIntro}
              </p>
            </Scroll3DReveal>

            <div className="divide-y divide-[#27241D] border-y border-[#27241D]">
              {t.about.pillars.map((pillar) => (
                <div key={pillar.index} className="py-5 grid grid-cols-12 gap-4 items-baseline">
                  <span className="col-span-2 text-xs font-semibold text-[#E8CF8A] tabular-nums">
                    {pillar.index}
                  </span>
                  <div className="col-span-10">
                    <h3 className="font-serif text-xl font-semibold text-[#F4EFE3]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#B5AD9B] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Owner-uploaded gallery photos (only renders if owner uploads real photos) */}
        {gallery.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#27241D]">
            <p className="text-xs font-medium tracking-wide text-[#E8CF8A] mb-6 text-start">
              {t.about.galleryLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((item, idx) => (
                <Scroll3DPlane key={item.id} rotateXRange={[8, -4]} yRange={[24, -16]}>
                  <button
                    type="button"
                    onClick={() => setActiveLightboxIndex(idx)}
                    className="w-full text-start group rounded-xl overflow-hidden border border-[#27241D] hover:border-[#E8CF8A]/60 bg-[#171613] cursor-pointer transition-colors"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#090909]">
                      <img
                        src={item.imageUrl}
                        alt={item.altText}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#F4EFE3] truncate">{item.title}</span>
                      <span className="text-[#E8CF8A] shrink-0">{item.category}</span>
                    </div>
                  </button>
                </Scroll3DPlane>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox for owner-uploaded photos */}
      {activeLightboxIndex !== null && gallery[activeLightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-[#F4EFE3]/80 hover:text-[#F5E2AC] p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Close image viewer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F4EFE3]/80 hover:text-[#F5E2AC] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={gallery[activeLightboxIndex].imageUrl}
              alt={gallery[activeLightboxIndex].altText}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[75vh] object-contain rounded-lg"
            />
            <p className="mt-4 font-serif text-xl text-[#F5E2AC]">
              {gallery[activeLightboxIndex].title}
            </p>
          </div>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#F4EFE3]/80 hover:text-[#F5E2AC] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
};
