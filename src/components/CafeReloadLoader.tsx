import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface CafeReloadIconProps {
  size?: number;
  spinAngle?: number;
  spinning?: boolean;
}

/**
 * Animated Café Cup inside a rotating circular brass reload arrow ring,
 * with warm espresso fill and gently rising steam wisps.
 */
export const CafeReloadIcon: React.FC<CafeReloadIconProps> = ({
  size = 96,
  spinAngle,
  spinning = true,
}) => {
  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Subtle warm radial brass halo */}
      <div
        className="absolute inset-1 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(232, 207, 156, 0.22) 0%, rgba(194, 106, 62, 0.08) 54%, rgba(26, 17, 12, 0) 76%)',
        }}
      />

      {/* Rotating Circular Reload Arrows Ring */}
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        animate={spinning ? { rotate: 360 } : { rotate: spinAngle ?? 0 }}
        transition={
          spinning
            ? { repeat: Infinity, duration: 1.45, ease: 'linear' }
            : { type: 'spring', stiffness: 220, damping: 24 }
        }
      >
        <defs>
          <linearGradient id="brassReloadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DFB0" />
            <stop offset="50%" stopColor="#D4AF6A" />
            <stop offset="100%" stopColor="#C26A3E" />
          </linearGradient>
        </defs>

        {/* Top-Right Reload Arc */}
        <path
          d="M 18 42 A 34 34 0 0 1 78 26"
          fill="none"
          stroke="url(#brassReloadGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 71 19 L 81 27 L 70 33"
          fill="none"
          stroke="#F5DFB0"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bottom-Left Reload Arc */}
        <path
          d="M 82 58 A 34 34 0 0 1 22 74"
          fill="none"
          stroke="url(#brassReloadGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 29 81 L 19 73 L 30 67"
          fill="none"
          stroke="#F5DFB0"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Center Animated Café Espresso Cup & Rising Steam */}
      <svg viewBox="0 0 64 64" className="relative z-10 w-[56%] h-[56%]">
        <defs>
          <clipPath id="cafeCupFillClip">
            <path d="M 17 28 L 43 28 L 41 44 C 40.5 48 37.2 50.5 33 50.5 L 27 50.5 C 22.8 50.5 19.5 48 19 44 Z" />
          </clipPath>
          <linearGradient id="espressoFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E8CF9C" />
            <stop offset="28%" stopColor="#C26A3E" />
            <stop offset="100%" stopColor="#5C2A14" />
          </linearGradient>
        </defs>

        {/* Animated Steam Wisps */}
        <motion.path
          d="M 25 22 C 23.5 18.5 26.5 16 25 12.5"
          fill="none"
          stroke="#E8CF9C"
          strokeWidth="2.1"
          strokeLinecap="round"
          animate={{ opacity: [0.25, 0.95, 0.25], y: [2, -2.5, 2] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 31.5 21 C 30 17 33 14.5 31.5 10.5"
          fill="none"
          stroke="#FAF4EB"
          strokeWidth="2.1"
          strokeLinecap="round"
          animate={{ opacity: [0.35, 1, 0.35], y: [2.5, -3, 2.5] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 0.28, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 37.5 22 C 36 18.5 39 16 37.5 12.5"
          fill="none"
          stroke="#E8CF9C"
          strokeWidth="2.1"
          strokeLinecap="round"
          animate={{ opacity: [0.25, 0.9, 0.25], y: [2, -2.5, 2] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 0.52, ease: 'easeInOut' }}
        />

        {/* Animated Espresso Brew Filling Inside Cup */}
        <g clipPath="url(#cafeCupFillClip)">
          <motion.rect
            x="16"
            width="28"
            height="24"
            fill="url(#espressoFill)"
            animate={spinning ? { y: [46, 29, 46] } : { y: 34 }}
            transition={
              spinning
                ? { repeat: Infinity, duration: 1.7, ease: 'easeInOut' }
                : { duration: 0.3 }
            }
          />
        </g>

        {/* Ceramic Cup Body */}
        <path
          d="M 16.5 27.5 L 43.5 27.5 L 41.3 44.2 C 40.7 48.5 37.3 51 33 51 L 27 51 C 22.7 51 19.3 48.5 18.7 44.2 Z"
          fill="none"
          stroke="#FAF4EB"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Cup Handle */}
        <path
          d="M 43 31.5 C 48.5 31.5 49.5 39.5 42.3 41"
          fill="none"
          stroke="#FAF4EB"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Saucer */}
        <path
          d="M 13 55 C 21 57.2 39 57.2 47 55"
          fill="none"
          stroke="#E8CF9C"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

interface CafeReloadOverlayProps {
  visible: boolean;
}

/**
 * Full-screen warm espresso café reload splash shown on page reload / initial load,
 * plus mobile pull-to-refresh gesture indicator at the top of the page.
 */
export const CafeReloadOverlay: React.FC<CafeReloadOverlayProps> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Reloading Yours Brunch"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#1A110C] text-[#FAF4EB] flex flex-col items-center justify-center p-6 text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 50% at 50% 48%, rgba(194, 106, 62, 0.16) 0%, rgba(212, 175, 106, 0.06) 46%, rgba(26, 17, 12, 0) 76%)',
            }}
          />

          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.05, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <CafeReloadIcon size={108} spinning />

            <p className="mt-5 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#FAF4EB] brass-text-glow">
              Yours <span className="italic font-normal text-[#E8CF9C]">Brunch</span>
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-[#CFC2B2]">
              Sala El Jadida · Morocco
            </p>

            {/* Thin brass brewing bar */}
            <div className="mt-6 w-36 h-[2px] rounded-full bg-[#332219] overflow-hidden">
              <motion.div
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#C26A3E] via-[#E8CF9C] to-[#C26A3E]"
                animate={{ x: ['-100%', '220%'] }}
                transition={{ repeat: Infinity, duration: 1.15, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface PullToRefreshCafeProps {
  onTriggerReload: () => void;
}

/**
 * Mobile touch pull-to-refresh gesture at scrollY === 0 showing the café reload icon.
 */
export const PullToRefreshCafe: React.FC<PullToRefreshCafeProps> = ({ onTriggerReload }) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const startYRef = useRef<number | null>(null);
  const pullRef = useRef(0);

  useEffect(() => {
    const THRESHOLD = 84;

    const handleTouchStart = (e: TouchEvent) => {
      if (window.scrollY <= 2 && e.touches.length === 1) {
        startYRef.current = e.touches[0].clientY;
        pullRef.current = 0;
      } else {
        startYRef.current = null;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (startYRef.current === null || isRefreshing) return;
      if (window.scrollY > 2) {
        startYRef.current = null;
        pullRef.current = 0;
        setPullDistance(0);
        return;
      }
      const delta = e.touches[0].clientY - startYRef.current;
      if (delta > 10) {
        const damped = Math.min(116, (delta - 10) * 0.55);
        pullRef.current = damped;
        setPullDistance(damped);
      } else {
        pullRef.current = 0;
        setPullDistance(0);
      }
    };

    const handleTouchEnd = () => {
      if (startYRef.current === null) return;
      const finalPull = pullRef.current;
      startYRef.current = null;
      pullRef.current = 0;

      if (finalPull >= THRESHOLD) {
        setIsRefreshing(true);
        setPullDistance(64);
        onTriggerReload();
        window.setTimeout(() => {
          setIsRefreshing(false);
          setPullDistance(0);
        }, 950);
      } else {
        setPullDistance(0);
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [isRefreshing, onTriggerReload]);

  const isVisible = pullDistance > 6 || isRefreshing;
  const progress = Math.min(1, pullDistance / 84);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -48 }}
          animate={{ opacity: Math.max(0.25, progress), y: Math.min(22, pullDistance - 44) }}
          exit={{ opacity: 0, y: -56 }}
          transition={{ duration: 0.18 }}
          className="fixed top-3 left-1/2 -translate-x-1/2 z-[90] pointer-events-none"
        >
          <div className="h-14 w-14 rounded-full bg-[#1A110C]/95 border border-[#D4AF6A]/55 shadow-[0_14px_34px_-8px_rgba(0,0,0,0.75)] flex items-center justify-center">
            <CafeReloadIcon
              size={48}
              spinning={isRefreshing || progress >= 1}
              spinAngle={progress * 260}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
