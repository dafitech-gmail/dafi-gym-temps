import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Vertical travel distance in pixels across the scroll pass */
  offset?: number;
  /** Subtle scale boost to avoid exposed edges during vertical travel */
  scale?: number;
}

/**
 * Scroll-linked vertical parallax wrapper using compositor-only transforms.
 * Automatically degrades cleanly when the user prefers reduced motion.
 */
export function ParallaxFrame({
  children,
  className = '',
  innerClassName = 'w-full h-full',
  offset = 32,
  scale = 1.12,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y, scale }}
        className={`${innerClassName} will-change-transform`}
      >
        {children}
      </motion.div>
    </div>
  );
}
