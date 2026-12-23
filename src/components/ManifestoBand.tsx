import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const TERMS = [
  'Strength',
  'Discipline',
  'Consistency',
  'Transformation',
  'Base Fit Club',
  'Thudiyalur',
];

/**
 * Dynamic scroll-linked kinetic band that translates horizontally directly
 * in response to vertical scroll position for tactile athletic rhythm.
 */
export function ManifestoBand() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const track = [...TERMS, ...TERMS, ...TERMS];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden border-t border-[#292929] bg-[#C8FF00] text-[#090909] py-3.5 sm:py-5 select-none"
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { x }}
        className="flex items-center gap-7 sm:gap-10 w-max will-change-transform"
      >
        {track.map((word, idx) => (
          <div key={`${word}-${idx}`} className="flex items-center gap-7 sm:gap-10 shrink-0">
            <span className="font-display-tight text-[24px] sm:text-[36px] uppercase tracking-[0.06em] leading-none">
              {word}
            </span>
            <span className="text-xs sm:text-sm font-black" aria-hidden="true">
              /
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
