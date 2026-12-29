import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';

export const Hero: React.FC = () => {
  const { businessSettings, t } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const rotateX = useTransform(smoothScroll, [0, 1], [0, 10]);
  const scale = useTransform(smoothScroll, [0, 1], [1, 0.96]);
  const y = useTransform(smoothScroll, [0, 1], [0, 32]);

  const mapsUrl =
    businessSettings.mapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=Yours+Brunch+and+Cafe';

  const closingTime = businessSettings.closingTime || '11:00 PM';

  const handleScrollToMenu = () => {
    const el = document.querySelector('#menu');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative bg-[#090909] pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-[#27241D] overflow-hidden"
    >
      {/* Subtle warm light-gold ambient halo */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245, 226, 172, 0.1) 0%, rgba(9, 9, 9, 0) 72%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-6 lg:px-10 perspective-stage relative z-10">
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  rotateX,
                  scale,
                  y,
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                }
          }
          className="flex flex-col items-center text-center"
        >
          <p className="text-xs font-medium tracking-wide text-[#B5AD9B]">
            <span>{t.hero.category}</span>
            <span className="mx-2 text-[#E8CF8A]" aria-hidden="true">·</span>
            <span>{t.hero.city}</span>
          </p>

          <h1
            dir="ltr"
            className="mt-5 font-serif font-semibold text-[#F4EFE3] tracking-[-0.02em] leading-[1.04] text-balance"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.25rem)' }}
          >
            Yours Brunch <span className="italic font-normal text-[#F5E2AC] gold-text-glow">&amp;</span> Cafe.
          </h1>

          <p className="mt-6 text-[15px] sm:text-lg text-[#B5AD9B] leading-relaxed max-w-2xl tracking-[0.01em]">
            {t.hero.subtitlePrefix}{' '}
            <span dir="ltr" className="text-[#F5E2AC] font-medium">
              {closingTime}
            </span>
            .
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <button
              onClick={handleScrollToMenu}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#E8CF8A] hover:bg-[#F5E2AC] text-[#090909] text-sm font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 gold-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E2AC]"
            >
              <span>{t.hero.viewMenu}</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5E2AC] border-b border-[#E8CF8A]/60 hover:border-[#F5E2AC] pb-1 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.hero.openMaps}</span>
              <ArrowUpRight className="w-4 h-4 text-[#E8CF8A]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
