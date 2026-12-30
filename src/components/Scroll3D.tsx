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

const SPRING_CONFIG = {
  stiffness: 120,
  damping: 28,
  mass: 0.4,
};

interface Scroll3DPlaneProps {
  children: React.ReactNode;
  className?: string;
  rotateXRange?: [number, number];
  rotateYRange?: [number, number];
  yRange?: [number, number];
  scaleRange?: [number, number];
  opacityRange?: [number, number];
}

/**
 * Bidirectional scrubbed 3D perspective plane using GPU-only transform + opacity interpolation.
 * Enters smoothly from below, plateaus flat and crisp through the viewport center,
 * exits cleanly at the top, and reverses seamlessly whenever scrolling back up.
 */
export const Scroll3DPlane: React.FC<Scroll3DPlaneProps> = ({
  children,
  className = '',
  rotateXRange = [8, -6],
  rotateYRange = [-3, 3],
  yRange = [32, -26],
  scaleRange = [0.94, 0.96],
  opacityRange = [0.68, 0.72],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  const rotateX = useTransform(
    smoothProgress,
    [0, 0.28, 0.72, 1],
    [rotateXRange[0], 0, 0, rotateXRange[1]]
  );
  const rotateY = useTransform(
    smoothProgress,
    [0, 0.28, 0.72, 1],
    [rotateYRange[0], 0, 0, rotateYRange[1]]
  );
  const y = useTransform(smoothProgress, [0, 0.28, 0.72, 1], [yRange[0], 0, 0, yRange[1]]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.28, 0.72, 1],
    [scaleRange[0], 1, 1, scaleRange[1]]
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.22, 0.78, 1],
    [opacityRange[0], 1, 1, opacityRange[1]]
  );

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`relative perspective-stage ${className}`}>
      <motion.div
        className="h-full"
        style={{
          rotateX,
          rotateY,
          y,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface Scroll3DMenuStageProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Tailored bidirectional 3D scroll wrapper for the interactive 3D menu book.
 * Provides a weighted Z-depth entrance and exit while sitting completely flat (0deg / scale 1)
 * across the central reading zone so page-flip dragging and click hit-testing stay 100% crisp.
 */
export const Scroll3DMenuStage: React.FC<Scroll3DMenuStageProps> = ({
  children,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 28,
    mass: 0.42,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.18, 0.82, 1], [6, 0, 0, -5]);
  const y = useTransform(smoothProgress, [0, 0.18, 0.82, 1], [30, 0, 0, -24]);
  const scale = useTransform(smoothProgress, [0, 0.18, 0.82, 1], [0.95, 1, 1, 0.96]);
  const opacity = useTransform(smoothProgress, [0, 0.15, 0.85, 1], [0.76, 1, 1, 0.8]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`relative perspective-stage ${className}`}>
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          opacity,
          willChange: 'transform, opacity',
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
  enableScroll?: boolean;
}

/**
 * Tactile 3D card combining cursor-tracked rotateX/rotateY + dynamic specular sheen
 * on desktop with smooth bidirectional scroll-driven 3D motion across all viewports.
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  onClick,
  sheenTone = 'light',
  enableScroll = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const [isHovered, setIsHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const hoverRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 240,
    damping: 22,
  });
  const hoverRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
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
    offset: ['start end', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, SPRING_CONFIG);

  const scrollRotateX = useTransform(smoothScroll, [0, 0.26, 0.74, 1], [7, 0, 0, -5]);
  const scrollY = useTransform(smoothScroll, [0, 0.26, 0.74, 1], [20, 0, 0, -16]);
  const scrollScale = useTransform(smoothScroll, [0, 0.26, 0.74, 1], [0.96, 1, 1, 0.97]);
  const scrollOpacity = useTransform(smoothScroll, [0, 0.2, 0.8, 1], [0.72, 1, 1, 0.76]);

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
    <div ref={cardRef} className="relative perspective-stage h-full">
      <motion.div
        style={{
          rotateX: !isTouch && isHovered ? hoverRotateX : enableScroll ? scrollRotateX : 0,
          rotateY: !isTouch && isHovered ? hoverRotateY : 0,
          y: !isTouch && isHovered ? -4 : enableScroll ? scrollY : 0,
          scale: !isTouch && isHovered ? 1.01 : enableScroll ? scrollScale : 1,
          opacity: enableScroll ? scrollOpacity : 1,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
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
 * Continuous bidirectional 3D scroll reveal for headings and editorial blocks.
 * Never locks after first view and never hides elements at opacity 0.
 */
export const Scroll3DReveal: React.FC<Scroll3DRevealProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
  const rotateX = useTransform(smooth, [0, 0.28, 0.74, 1], [8, 0, 0, -6]);
  const y = useTransform(smooth, [0, 0.28, 0.74, 1], [28, 0, 0, -22]);
  const scale = useTransform(smooth, [0, 0.28, 0.74, 1], [0.95, 1, 1, 0.97]);
  const opacity = useTransform(smooth, [0, 0.2, 0.8, 1], [0.66, 1, 1, 0.7]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className="relative perspective-stage w-full">
      <motion.div
        className={className}
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
          transformOrigin: '50% 60%',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
