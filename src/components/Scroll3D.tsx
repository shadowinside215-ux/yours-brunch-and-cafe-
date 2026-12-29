import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';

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
  rotateXRange = [8, -4],
  rotateYRange = [-4, 4],
  yRange = [36, -24],
  scaleRange = [0.96, 1.02],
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
    mass: 0.5,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [rotateXRange[0], 0, rotateXRange[1]]);
  const rotateY = useTransform(smoothProgress, [0, 1], rotateYRange);
  const y = useTransform(smoothProgress, [0, 1], yRange);
  const scale = useTransform(smoothProgress, [0, 0.45, 1], [scaleRange[0], 1, scaleRange[1]]);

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
}

/**
 * Interactive 3D menu / editorial card combining scroll-driven 3D unfold
 * with smooth pointer-tracked 3D tilt and specular highlight.
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  onClick,
  index = 0,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const hoverRotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 240,
    damping: 24,
  });
  const hoverRotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 240,
    damping: 24,
  });

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 96%', 'start 62%'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  });

  const scrollRotateX = useTransform(smoothScroll, [0, 1], [14, 0]);
  const scrollY = useTransform(smoothScroll, [0, 1], [38, 0]);
  const scrollOpacity = useTransform(smoothScroll, [0, 0.75, 1], [0.25, 0.92, 1]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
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
          rotateX: isHovered ? hoverRotateX : scrollRotateX,
          rotateY: isHovered ? hoverRotateY : 0,
          y: scrollY,
          opacity: scrollOpacity,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
        transition={{ delay: (index % 3) * 0.04 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className={`relative h-full transition-shadow duration-200 ${className}`}
      >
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
 * Architectural 3D scroll reveal for headings and text blocks.
 */
export const Scroll3DReveal: React.FC<Scroll3DRevealProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 65%'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const rotateX = useTransform(smooth, [0, 1], [12, 0]);
  const y = useTransform(smooth, [0, 1], [28, 0]);
  const opacity = useTransform(smooth, [0, 0.7, 1], [0.2, 0.9, 1]);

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
