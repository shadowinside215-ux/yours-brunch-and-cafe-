import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';

function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    setIsTouch(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isTouch;
}

interface Scroll3DPlaneProps {
  children: React.ReactNode;
  className?: string;
  rotateXRange?: [number, number];
  rotateYRange?: [number, number];
  yRange?: [number, number];
  scaleRange?: [number, number];
}

/**
 * Scroll-linked 3D perspective plane using GPU-only transform interpolation.
 */
export const Scroll3DPlane: React.FC<Scroll3DPlaneProps> = ({
  children,
  className = '',
  rotateXRange = [9, -4],
  rotateYRange = [-4, 4],
  yRange = [36, -24],
  scaleRange = [0.95, 1.02],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [rotateXRange[0], 0, rotateXRange[1]]);
  const rotateY = useTransform(smoothProgress, [0, 1], rotateYRange);
  const y = useTransform(smoothProgress, [0, 1], yRange);
  const scale = useTransform(smoothProgress, [0, 0.48, 1], [scaleRange[0], 1, scaleRange[1]]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`perspective-stage ${className}`}>
      <motion.div
        className="h-full"
        style={{
          rotateX,
          rotateY,
          y,
          scale,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  index?: number;
  sheenTone?: 'light' | 'dark';
}

/**
 * Tactile 3D menu card combining cursor-tracked rotateX/rotateY + dynamic specular sheen
 * on desktop, gracefully adapting to smooth scroll-driven 3D unfold on touch devices.
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  onClick,
  index = 0,
  sheenTone = 'light',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const [isHovered, setIsHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const hoverRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [9, -9]), {
    stiffness: 240,
    damping: 22,
  });
  const hoverRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 240,
    damping: 22,
  });

  const sheenBackground = useMotionTemplate`radial-gradient(300px circle at ${sheenX}% ${sheenY}%, ${
    sheenTone === 'light'
      ? 'rgba(255, 250, 240, 0.65), rgba(212, 175, 106, 0.18) 42%, transparent 72%'
      : 'rgba(232, 207, 156, 0.24), rgba(194, 106, 62, 0.1) 45%, transparent 74%'
  })`;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 98%', 'start 68%'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  });

  const scrollRotateX = useTransform(smoothScroll, [0, 1], [12, 0]);
  const scrollY = useTransform(smoothScroll, [0, 1], [28, 0]);
  const scrollOpacity = useTransform(smoothScroll, [0, 0.7, 1], [0.35, 0.94, 1]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    pointerX.set(rx - 0.5);
    pointerY.set(ry - 0.5);
    sheenX.set(rx * 100);
    sheenY.set(ry * 100);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
    sheenX.set(50);
    sheenY.set(30);
  };

  if (prefersReduced) {
    return (
      <div onClick={onClick} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={cardRef} className="perspective-stage h-full">
      <motion.div
        style={{
          rotateX: !isTouch && isHovered ? hoverRotateX : scrollRotateX,
          rotateY: !isTouch && isHovered ? hoverRotateY : 0,
          y: !isTouch && isHovered ? -5 : scrollY,
          opacity: scrollOpacity,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
        transition={{ delay: (index % 3) * 0.03 }}
        onMouseEnter={() => !isTouch && setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className={`relative h-full ${className}`}
      >
        {/* Dynamic cursor-tracked specular sheen layer */}
        {!isTouch && (
          <motion.div
            aria-hidden="true"
            style={{
              background: sheenBackground,
              opacity: isHovered ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-200"
          />
        )}
        {children}
      </motion.div>
    </div>
  );
};

interface Scroll3DRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Architectural 3D scroll reveal for headings and content blocks.
 * Applies className directly to the animated inner element so CSS grid/flex layouts work cleanly.
 */
export const Scroll3DReveal: React.FC<Scroll3DRevealProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 66%'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const rotateX = useTransform(smooth, [0, 1], [11, 0]);
  const y = useTransform(smooth, [0, 1], [24, 0]);
  const opacity = useTransform(smooth, [0, 0.72, 1], [0.25, 0.92, 1]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className="perspective-stage w-full">
      <motion.div
        className={className}
        style={{
          rotateX,
          y,
          opacity,
          transformOrigin: '50% 100%',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
