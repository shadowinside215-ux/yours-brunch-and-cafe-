import React from 'react';
import { useApp } from '../context/AppContext';
import { SITE_PHOTO_SLOTS } from '../config/siteConfig';
import { X, ChevronLeft, ChevronRight, Coffee, Flame, Sun } from 'lucide-react';
import { Scroll3DPlane, Scroll3DReveal, Tilt3DCard } from './Scroll3D';

const STORY_ICONS = [Coffee, Flame, Sun];
const STORY_PHOTO_KEYS = [
  SITE_PHOTO_SLOTS.storyEspressoBar,
  SITE_PHOTO_SLOTS.storyMorningKitchen,
  SITE_PHOTO_SLOTS.storySunlitTerrace,
];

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
    <section
      id="story"
      className="relative py-20 lg:py-28 bg-[#20150F] text-[#FAF4EB] border-b border-[#34231A] overflow-hidden"
    >
      {/* Subtle warm studio rim ambient light */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(194, 106, 62, 0.14) 0%, rgba(212, 175, 106, 0.05) 42%, rgba(32, 21, 15, 0) 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Top Editorial Intro */}
        <Scroll3DReveal className="max-w-3xl text-start mb-14 lg:mb-16">
          <p className="text-xs font-semibold tracking-wide text-[#D4AF6A] mb-3">
            {t.about.eyebrow}
          </p>
          <h2
            className="font-serif font-semibold text-[#FAF4EB] tracking-[-0.02em] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
          >
            {t.about.title}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#CFC2B2] leading-relaxed">
            {t.about.intro}
          </p>
        </Scroll3DReveal>

        {/* Scroll-Driven 3D Z-Axis Storytelling Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Floating 3D Philosophy Monolith */}
          <div className="lg:col-span-5">
            <Scroll3DPlane
              rotateXRange={[8, -6]}
              rotateYRange={[-4, 3]}
              yRange={[36, -28]}
              scaleRange={[0.94, 0.96]}
            >
              <div className="rounded-2xl bg-gradient-to-br from-[#2C1D15] via-[#221610] to-[#1A110C] border border-[#D4AF6A]/35 p-8 sm:p-10 text-start space-y-7 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(212, 175, 106, 0.16) 0%, rgba(26, 17, 12, 0) 70%)',
                  }}
                />

                <blockquote className="relative z-10 font-serif italic text-xl sm:text-2xl text-[#F7ECDC] leading-relaxed">
                  {t.about.philosophyQuote}
                </blockquote>

                <div className="relative z-10 divide-y divide-[#D4AF6A]/18 border-y border-[#D4AF6A]/18 text-sm">
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-[#BFAEA0]">{t.about.categoryLabel}</span>
                    <span className="font-medium text-[#FAF4EB] text-end">
                      {t.hero.eyebrow}
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-[#BFAEA0]">{t.about.locationLabel}</span>
                    <span dir="ltr" className="font-medium text-[#FAF4EB]">
                      Salé El Jadida · X7X8+FF
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-[#BFAEA0]">{t.about.scheduleLabel}</span>
                    <span className="font-semibold text-[#E8CF9C]">
                      {t.about.dailyUntil}{' '}
                      <span dir="ltr">{closingTime}</span>
                    </span>
                  </div>
                </div>
              </div>
            </Scroll3DPlane>
          </div>

          {/* Right Column: Stacked 3D Perspective Atmosphere Cards */}
          <div className="lg:col-span-7 space-y-5">
            {t.about.storyCards.map((card, idx) => {
              const Icon = STORY_ICONS[idx % STORY_ICONS.length];
              const photoUrl = STORY_PHOTO_KEYS[idx] || '';
              return (
                <Scroll3DPlane
                  key={card.index}
                  rotateXRange={[8, -6]}
                  rotateYRange={[idx % 2 === 0 ? 4 : -4, idx % 2 === 0 ? -2 : 2]}
                  yRange={[28 + idx * 12, -(20 + idx * 8)]}
                  scaleRange={[0.94, 0.96]}
                >
                  <Tilt3DCard
                    index={idx}
                    sheenTone="dark"
                    enableScroll={false}
                    className="rounded-2xl bg-[#291B14] hover:bg-[#312018] border border-[#D4AF6A]/25 hover:border-[#D4AF6A]/55 overflow-hidden transition-colors shadow-[0_18px_42px_-16px_rgba(0,0,0,0.55)]"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                      {/* Modular Photo Slot / Architectural Emblem Side */}
                      <div className="sm:col-span-4 bg-gradient-to-br from-[#1C120D] to-[#2E1E16] border-b sm:border-b-0 sm:border-e border-[#D4AF6A]/18 flex flex-col items-center justify-center p-6 min-h-[140px]">
                        {photoUrl ? (
                          <img
                            src={photoUrl}
                            alt={card.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <div className="flex flex-col items-center text-center gap-3">
                            <div className="h-12 w-12 rounded-xl bg-[#C26A3E]/20 border border-[#D4AF6A]/45 flex items-center justify-center text-[#E8CF9C]">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-[11px] font-semibold tracking-wide text-[#D4AF6A] tabular-nums">
                              {card.index} · {card.kicker}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Story Content */}
                      <div className="sm:col-span-8 p-6 sm:p-7 text-start flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif text-2xl font-semibold text-[#FAF4EB] leading-snug">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-sm text-[#CFC2B2] leading-relaxed">
                            {card.description}
                          </p>
                        </div>
                        <p className="mt-4 pt-3 border-t border-[#D4AF6A]/15 text-xs font-medium text-[#E8CF9C]">
                          {card.detail}
                        </p>
                      </div>
                    </div>
                  </Tilt3DCard>
                </Scroll3DPlane>
              );
            })}
          </div>
        </div>

        {/* Owner-uploaded Real Photography Gallery (renders automatically when photos are uploaded in Admin) */}
        {gallery.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#34231A]">
            <p className="text-xs font-semibold tracking-wide text-[#D4AF6A] mb-6 text-start">
              {t.about.galleryLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((item, idx) => (
                <Scroll3DPlane
                  key={item.id}
                  rotateXRange={[8, -6]}
                  rotateYRange={[((idx % 3) - 1) * 3, (1 - (idx % 3)) * 2]}
                  yRange={[26 + (idx % 3) * 10, -(20 + (idx % 3) * 6)]}
                  scaleRange={[0.94, 0.96]}
                >
                  <button
                    type="button"
                    onClick={() => setActiveLightboxIndex(idx)}
                    className="w-full text-start group rounded-xl overflow-hidden border border-[#D4AF6A]/25 hover:border-[#D4AF6A]/65 bg-[#291B14] cursor-pointer transition-colors"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#1A110C]">
                      <img
                        src={item.imageUrl}
                        alt={item.altText}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#FAF4EB] truncate">{item.title}</span>
                      <span className="text-[#E8CF9C] shrink-0">{item.category}</span>
                    </div>
                  </button>
                </Scroll3DPlane>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox for Owner-Uploaded Photos */}
      {activeLightboxIndex !== null && gallery[activeLightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-[#FAF4EB]/80 hover:text-[#E8CF9C] p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Close image viewer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FAF4EB]/80 hover:text-[#E8CF9C] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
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
            <p className="mt-4 font-serif text-xl text-[#E8CF9C]">
              {gallery[activeLightboxIndex].title}
            </p>
          </div>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#FAF4EB]/80 hover:text-[#E8CF9C] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
};
