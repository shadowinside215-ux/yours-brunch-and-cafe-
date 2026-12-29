import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';

const HERO_VIDEO_SRC = '/assets/aistudio/Nighttime_storefront_of_caf__37b2cd80_67d203c6.mp4';

export const Hero: React.FC = () => {
  const { businessSettings, t } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  // Bidirectional 3D depth parallax: background recedes along Z while foreground glides upward
  const videoScale = useTransform(smoothScroll, [0, 1], [1, 1.1]);
  const videoY = useTransform(smoothScroll, [0, 1], [0, 44]);
  const videoRotateX = useTransform(smoothScroll, [0, 1], [0, -4]);

  const foregroundY = useTransform(smoothScroll, [0, 1], [0, -44]);
  const foregroundRotateX = useTransform(smoothScroll, [0, 1], [0, 5]);
  const foregroundScale = useTransform(smoothScroll, [0, 1], [1, 0.96]);
  const foregroundOpacity = useTransform(smoothScroll, [0, 0.85, 1], [1, 0.72, 0.58]);

  const closingTime = businessSettings.closingTime || '11:00 PM';
  const mapsUrl =
    businessSettings.mapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=Yours+Brunch+and+Cafe';

  const scrollToMenu = () => {
    const el = document.querySelector('#menu');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-[calc(100svh-82px)] flex flex-col md:block md:min-h-0 md:aspect-[16/9] bg-[#1A110C] text-[#FAF4EB] border-b border-[#332219] overflow-hidden perspective-stage"
    >
      {/* Full-Bleed Exact 16:9 Storefront Video Stage */}
      <div className="relative w-full aspect-[16/9] shrink-0 md:absolute md:inset-0 md:aspect-auto overflow-hidden bg-[#1A110C]">
        <motion.div
          className="w-full h-full"
          style={
            prefersReduced
              ? undefined
              : {
                  scale: videoScale,
                  y: videoY,
                  rotateX: videoRotateX,
                  transformStyle: 'preserve-3d',
                  transformOrigin: '50% 42%',
                  willChange: 'transform',
                }
          }
        >
          <video
            src={HERO_VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Yours Brunch café nighttime storefront in Salé El Jadida"
            className="w-full h-full object-cover object-center block"
          />
        </motion.div>

        {/* Warm espresso brown scrims keep the glowing 'Yours brunch' storefront sign unobstructed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A110C] via-[#1A110C]/42 to-[#1A110C]/10"
        />
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A110C]/82 via-[#1A110C]/28 to-transparent"
        />
      </div>

      {/* Foreground Brand Title, CTAs & Café Facts — covers entire mobile viewport in warm espresso brown */}
      <div className="relative z-10 flex-1 w-full bg-[#1A110C] md:bg-transparent md:h-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-6 pb-9 md:pt-8 md:pb-8 lg:pb-11 flex flex-col justify-between md:justify-end">
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  y: foregroundY,
                  rotateX: foregroundRotateX,
                  scale: foregroundScale,
                  opacity: foregroundOpacity,
                  transformStyle: 'preserve-3d',
                  transformOrigin: '50% 80%',
                  willChange: 'transform, opacity',
                }
          }
          className="w-full flex-1 md:flex-none flex flex-col justify-between md:justify-end"
        >
          <div className="max-w-xl text-start space-y-3 sm:space-y-3.5 my-auto md:my-0">
            <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#E8CF9C]">
              <span>{t.hero.eyebrow}</span>
              <span className="mx-2 text-[#C26A3E]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#FAF4EB]/90">{t.hero.city}</span>
            </p>

            <h1
              dir="ltr"
              className="font-serif font-semibold text-[#FAF4EB] tracking-[-0.025em] leading-[0.98] text-balance drop-shadow-[0_6px_26px_rgba(12,6,3,0.75)]"
              style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.85rem)' }}
            >
              Yours <span className="italic font-normal text-[#E8CF9C] brass-text-glow">Brunch</span>
            </h1>

            <p className="font-serif text-lg sm:text-xl lg:text-2xl text-[#FAF4EB]/95 leading-snug text-balance drop-shadow-[0_2px_14px_rgba(12,6,3,0.75)]">
              {t.hero.tagline}
            </p>

            <p className="hidden lg:block text-sm text-[#E2D6C8] leading-relaxed max-w-lg drop-shadow-[0_2px_10px_rgba(12,6,3,0.7)]">
              {t.hero.subtitle}
            </p>

            {/* Tactile 3D CTAs */}
            <div className="pt-2.5 sm:pt-3 flex flex-wrap items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={scrollToMenu}
                className="btn-3d-primary inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 text-[#FAF6F0] text-xs sm:text-sm font-semibold rounded-lg cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C]"
              >
                <span>{t.hero.viewMenu}</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-brass backdrop-blur-md inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 text-[#FAF4EB] border border-[#E8CF9C]/50 hover:border-[#E8CF9C] text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C]"
              >
                <span>{t.hero.openMaps}</span>
                <ArrowUpRight className="w-4 h-4 text-[#E8CF9C] shrink-0" />
              </a>
            </div>
          </div>

          {/* Unboxed Hairline Café Facts Row */}
          <div className="mt-8 md:mt-7 lg:mt-9 pt-4 border-t border-[#FAF4EB]/20 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs sm:text-sm text-[#E5DACB]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#FAF4EB] font-medium">{t.hero.hoursShort}</span>
              <span dir="ltr" className="text-[#E8CF9C] font-semibold tabular-nums">
                {closingTime}
              </span>
            </div>

            <div dir="ltr" className="text-[#E5DACB]">
              {t.hero.addressShort}
            </div>

            <div className="flex items-center gap-2 tabular-nums">
              <span className="text-[#E8CF9C] font-semibold">
                {(businessSettings.rating || 3.7).toFixed(1)} / 5
              </span>
              <span aria-hidden="true" className="text-[#D4AF6A]/65">
                ·
              </span>
              <span>
                {businessSettings.reviewCount || 122} {t.hero.reviewsWord}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
