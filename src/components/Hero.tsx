import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';

const HERO_VIDEO_SRC =
  '/assets/aistudio/Camera_pushing_toward_caf__entrance_a2fa212a_1080p_a1fd9e01.mp4';
const HERO_POSTER_SRC = '/assets/aistudio/hero_poster.jpg';

export const Hero: React.FC = () => {
  const { businessSettings, t } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  const startPlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    if (vid.paused) {
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay fallback handled silently by browser policies
        });
      }
    }
  };

  useEffect(() => {
    startPlayback();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  // Single-layer smooth bidirectional 3D depth parallax (no duplicate video/image layers)
  const videoScale = useTransform(smoothScroll, [0, 1], [1, 1.08]);
  const videoY = useTransform(smoothScroll, [0, 1], [0, 38]);

  const foregroundY = useTransform(smoothScroll, [0, 1], [0, -40]);
  const foregroundRotateX = useTransform(smoothScroll, [0, 1], [0, 5]);
  const foregroundScale = useTransform(smoothScroll, [0, 1], [1, 0.96]);
  const foregroundOpacity = useTransform(smoothScroll, [0, 0.85, 1], [1, 0.74, 0.6]);

  const closingTime = businessSettings.closingTime || '11:00 PM';
  const mapsUrl =
    businessSettings.mapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=Yours+Brunch+and+Cafe';

  const scrollToMenu = () => {
    const el = document.querySelector('#menu');
    if (el) {
      const navOffset = window.innerWidth >= 1024 ? 100 : 84;
      const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-[calc(100dvh-82px)] h-[calc(100dvh-82px)] md:min-h-0 md:h-auto md:aspect-[16/9] bg-[#1A110C] text-[#FAF4EB] border-b border-[#332219] overflow-hidden perspective-stage"
    >
      {/* Single Full-Bleed Edge-to-Edge Video Layer (Full Phone Viewport + Exact 16:9 Desktop) */}
      <motion.div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={
          prefersReduced
            ? undefined
            : {
                scale: videoScale,
                y: videoY,
                transformOrigin: '50% 45%',
                willChange: 'transform',
              }
        }
      >
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          poster={HERO_POSTER_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedData={startPlayback}
          onCanPlay={startPlayback}
          aria-label="Yours Brunch café entrance in Sala El Jadida"
          className="absolute inset-0 w-full h-full object-cover object-[51%_center] md:object-center block"
        />
      </motion.div>

      {/* Clean Bottom-to-Top Dark Scrim so Storefront Stays Bright While Overlaid Text Stays Sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A110C]/72 via-[#1A110C]/20 to-transparent"
      />

      {/* Overlaid Foreground Title, Tagline, CTAs & Café Facts */}
      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-8 pb-7 sm:pb-9 md:pt-12 md:pb-8 lg:pt-16 lg:pb-10 xl:pt-20 xl:pb-11 flex flex-col justify-end md:justify-between">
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
                  transformOrigin: '50% 60%',
                  willChange: 'transform, opacity',
                }
          }
          className="w-full h-full flex flex-col justify-end md:justify-between"
        >
          <div className="max-w-xl text-start space-y-2.5 sm:space-y-3.5 md:mt-2 lg:mt-4">
            <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#E8CF9C] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              <span>{t.hero.eyebrow}</span>
              <span className="mx-2 text-[#C26A3E]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#FAF4EB]/95">{t.hero.city}</span>
            </p>

            <h1
              dir="ltr"
              className="font-serif font-semibold text-[#FAF4EB] tracking-[-0.025em] leading-[0.98] text-balance drop-shadow-[0_6px_26px_rgba(0,0,0,0.85)]"
              style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.85rem)' }}
            >
              Yours <span className="italic font-normal text-[#E8CF9C] brass-text-glow">Brunch</span>
            </h1>

            <p className="font-serif text-lg sm:text-xl lg:text-2xl text-[#FAF4EB]/95 leading-snug text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
              {t.hero.tagline}
            </p>

            <p className="hidden lg:block text-sm text-[#E2D6C8] leading-relaxed max-w-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              {t.hero.subtitle}
            </p>

            {/* Tactile 3D CTAs */}
            <div className="pt-2 sm:pt-3 flex flex-wrap items-center gap-3 sm:gap-3.5">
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
                className="btn-3d-brass backdrop-blur-md inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 text-[#FAF4EB] border border-[#E8CF9C]/55 hover:border-[#E8CF9C] text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C]"
              >
                <span>{t.hero.openMaps}</span>
                <ArrowUpRight className="w-4 h-4 text-[#E8CF9C] shrink-0" />
              </a>
            </div>
          </div>

          {/* Unboxed Hairline Café Facts Row */}
          <div className="mt-6 sm:mt-7 lg:mt-9 pt-4 border-t border-[#FAF4EB]/25 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs sm:text-sm text-[#EFE6DA] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#FAF4EB] font-medium">{t.hero.hoursShort}</span>
              <span dir="ltr" className="text-[#E8CF9C] font-semibold tabular-nums">
                {closingTime}
              </span>
            </div>

            <div dir="ltr" className="text-[#EFE6DA]">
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
