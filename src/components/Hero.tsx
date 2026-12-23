import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Clock } from 'lucide-react';
import { CLUB_IMAGES } from '../data/clubData';
import { getClubStatus } from '../utils/clubHours';
import { MediaImage } from './MediaImage';

interface HeroProps {
  onJoinClick: () => void;
  onExploreClick: () => void;
  subtitleOverride?: string;
}

export function Hero({ onJoinClick, onExploreClick, subtitleOverride }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [clubStatus, setClubStatus] = useState(() => getClubStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClubStatus(getClubStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Layered depth parallax: backdrop sinks slower while headline lifts softly away
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.2]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#090909] flex flex-col justify-between"
    >
      {/* Parallax Cinematic Backdrop */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <MediaImage
          src={CLUB_IMAGES.heroBarbell}
          alt="Athletic man preparing to deadlift a heavy barbell inside a dark gym"
          loading="eager"
          className="w-full h-full object-cover object-center md:object-[62%_35%]"
          containerClassName="w-full h-full"
        />
        {/* Measured multi-layer contrast scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/76 to-[#090909]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/60" />
      </motion.div>

      {/* Top spacer matching fixed proposal notice + sticky navbar height */}
      <div className="h-[calc(var(--demo-bar-h)+var(--nav-h))] shrink-0" aria-hidden="true" />

      {/* Main Focal Content with subtle depth parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-14 md:py-16 will-change-transform"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#D4D4D4] mb-4 sm:mb-5 flex items-center gap-3"
          >
            <span className="inline-block w-7 sm:w-8 h-[2px] bg-[#C8FF00] shrink-0" aria-hidden="true" />
            <span>Thudiyalur · Coimbatore · Tamil Nadu</span>
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display-tight text-[clamp(3.5rem,14vw,8.75rem)] uppercase text-white tracking-[0.015em] leading-[0.88] text-balance"
          >
            Build Your
            <br />
            <span className="text-[#C8FF00]">Stronger</span> Self.
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-6 text-[15px] sm:text-[18px] leading-relaxed text-[#D4D4D4] max-w-xl"
          >
            {subtitleOverride ||
              'Train harder. Get stronger. Become the best version of yourself. Your fitness journey starts at Base Fit Club.'}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={onJoinClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 min-h-[48px] bg-[#C8FF00] text-[#090909] text-[13px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Join The Club
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 min-h-[48px] border border-white/25 bg-[#090909]/45 text-white text-[13px] font-bold uppercase tracking-[0.14em] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Programs
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Campaign Strip + Live IST Hours Status + Scroll Cue */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 pb-6 sm:pb-10">
        <div className="pt-5 sm:pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.2em] text-white/85">
            <span>Strength</span>
            <span className="text-[#C8FF00]" aria-hidden="true">
              /
            </span>
            <span>Discipline</span>
            <span className="text-[#C8FF00]" aria-hidden="true">
              /
            </span>
            <span>Transformation</span>
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-x-5 gap-y-2 pb-12 sm:pb-0">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-[12px] text-[#D4D4D4] tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#C8FF00] shrink-0" />
              <span
                className={`font-bold uppercase tracking-[0.12em] ${
                  clubStatus.isOpen ? 'text-[#C8FF00]' : 'text-white'
                }`}
              >
                {clubStatus.label}
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>{clubStatus.detail}</span>
            </div>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden sm:inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1A1A1] hover:text-[#C8FF00] transition-colors"
            >
              <span>Scroll</span>
              <motion.span
                animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-4 h-4" />
              </motion.span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
