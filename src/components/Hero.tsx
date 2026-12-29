import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';

export const Hero: React.FC = () => {
  const { businessSettings, t } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const textY = useTransform(smoothScroll, [0, 1], [0, 32]);
  const textRotateX = useTransform(smoothScroll, [0, 1], [0, 8]);
  const textOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.4]);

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
      className="relative bg-[#1A110C] text-[#FAF4EB] pt-14 pb-14 lg:pt-20 lg:pb-20 border-b border-[#332219] overflow-hidden"
    >
      {/* Warm Espresso & Brushed Brass Studio Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 56% at 50% 38%, rgba(194, 106, 62, 0.14) 0%, rgba(212, 175, 106, 0.06) 45%, rgba(26, 17, 12, 0) 76%)',
        }}
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-10 relative z-10 perspective-stage">
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  y: textY,
                  rotateX: textRotateX,
                  opacity: textOpacity,
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }
          }
          className="flex flex-col items-center text-center space-y-5"
        >
          <p className="text-xs font-semibold tracking-wide text-[#D4AF6A]">
            <span>{t.hero.eyebrow}</span>
            <span className="mx-2 text-[#C26A3E]" aria-hidden="true">·</span>
            <span className="text-[#CFC2B2]">{t.hero.city}</span>
          </p>

          <h1
            dir="ltr"
            className="font-serif font-semibold text-[#FAF4EB] tracking-[-0.025em] leading-[1.02] text-balance"
            style={{ fontSize: 'clamp(3.15rem, 6.2vw, 5.35rem)' }}
          >
            Yours <span className="italic font-normal text-[#E8CF9C] brass-text-glow">Brunch</span>
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-[#E8CF9C]/95 leading-snug max-w-2xl text-balance">
            {t.hero.tagline}
          </p>

          <p className="text-[15px] sm:text-base text-[#CFC2B2] leading-relaxed max-w-xl tracking-[0.01em]">
            {t.hero.subtitle}
          </p>

          {/* Tactile 3D CTAs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={scrollToMenu}
              className="btn-3d-primary inline-flex items-center gap-2.5 px-7 py-3.5 text-[#FAF6F0] text-sm font-semibold rounded-lg cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C]"
            >
              <span>{t.hero.viewMenu}</span>
              <ArrowDown className="w-4 h-4 shrink-0" />
            </button>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-brass inline-flex items-center gap-2.5 px-7 py-3.5 text-[#FAF4EB] border border-[#D4AF6A]/45 hover:border-[#E8CF9C] text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF9C]"
            >
              <span>{t.hero.openMaps}</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4AF6A] shrink-0" />
            </a>
          </div>
        </motion.div>

        {/* Clean Unboxed Hairline Cafe Facts Row */}
        <div className="mt-12 lg:mt-16 pt-6 border-t border-[#332219] flex flex-wrap items-center justify-center sm:justify-between gap-x-8 gap-y-3 text-xs sm:text-sm text-[#CFC2B2]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-[#FAF4EB] font-medium">{t.hero.hoursShort}</span>
            <span dir="ltr" className="text-[#E8CF9C] font-semibold tabular-nums">
              {closingTime}
            </span>
          </div>

          <div dir="ltr" className="text-[#CFC2B2]">
            {t.hero.addressShort}
          </div>

          <div className="flex items-center gap-2 tabular-nums">
            <span className="text-[#E8CF9C] font-semibold">
              {(businessSettings.rating || 3.7).toFixed(1)} / 5
            </span>
            <span aria-hidden="true" className="text-[#D4AF6A]/50">·</span>
            <span>
              {businessSettings.reviewCount || 122} {t.hero.reviewsWord}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
