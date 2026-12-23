import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CLUB_IMAGES } from '../data/clubData';
import { MediaImage } from './MediaImage';
import { Reveal } from './Reveal';

interface CtaBannerProps {
  onJoinClick: () => void;
  onContactClick: () => void;
}

export function CtaBanner({ onJoinClick, onContactClick }: CtaBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const headingScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 1.02]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#292929] bg-[#090909] py-20 sm:py-32 lg:py-36"
    >
      {/* Parallax Background Photograph */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: 1.2 }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <MediaImage
          src={CLUB_IMAGES.ctaBarbell}
          alt="Loaded Olympic barbell dusted with chalk under dramatic overhead spotlight"
          className="w-full h-full object-cover object-center"
          containerClassName="w-full h-full"
        />
      </motion.div>
      <div className="absolute inset-0 z-0 bg-[#090909]/72" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/78" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 text-center">
        <Reveal>
          <motion.div
            style={shouldReduceMotion ? undefined : { scale: headingScale }}
            className="will-change-transform"
          >
            <p className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.26em] text-[#C8FF00] mb-4 sm:mb-5">
              Take The First Step
            </p>
            <h2 className="font-display-tight text-[clamp(2.9rem,11vw,7rem)] uppercase text-white leading-[0.9] text-balance">
              Stop Waiting.
              <br />
              Start <span className="text-[#C8FF00]">Transforming</span>.
            </h2>
            <p className="mt-5 sm:mt-6 text-[15px] sm:text-[18px] leading-relaxed text-[#D4D4D4] max-w-xl mx-auto">
              Your next chapter starts with your next workout. Join Base Fit Club today.
            </p>
          </motion.div>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onJoinClick}
              className="inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-4 min-h-[48px] bg-[#C8FF00] text-[#090909] text-[13px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Join Base Fit Club
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-4 min-h-[48px] border border-white/30 bg-[#090909]/50 text-white text-[13px] font-bold uppercase tracking-[0.14em] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
