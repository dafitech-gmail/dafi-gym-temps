import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { PROGRAMS, ProgramItem } from '../data/clubData';
import { MediaImage } from './MediaImage';
import { ParallaxFrame } from './ParallaxLayer';
import { Reveal } from './Reveal';

interface ProgramsProps {
  onEnquireProgram: (programTitle: string) => void;
}

type FilterKey = 'all' | 'strength' | 'cardio' | 'functional' | 'coaching';

const FILTER_OPTIONS: { key: FilterKey; label: string; ids?: string[] }[] = [
  { key: 'all', label: 'All Programs' },
  {
    key: 'strength',
    label: 'Strength & Muscle',
    ids: ['strength-training', 'muscle-building'],
  },
  {
    key: 'cardio',
    label: 'Fat Loss & Cardio',
    ids: ['weight-loss', 'cardio-training'],
  },
  {
    key: 'functional',
    label: 'Mobility & Group',
    ids: ['functional-training', 'group-workouts'],
  },
  {
    key: 'coaching',
    label: 'Coaching & Nutrition',
    ids: ['personal-training', 'nutrition-guidance'],
  },
];

function GeometricAccent({ pattern }: { pattern: ProgramItem['accentPattern'] }) {
  if (pattern === 'bars') {
    return (
      <svg
        viewBox="0 0 160 80"
        className="w-28 h-14 text-[#292929] group-hover:text-[#C8FF00]/35 transition-colors duration-300"
        fill="none"
        aria-hidden="true"
      >
        <rect x="8" y="42" width="14" height="30" fill="currentColor" />
        <rect x="34" y="28" width="14" height="44" fill="currentColor" />
        <rect x="60" y="16" width="14" height="56" fill="currentColor" />
        <rect x="86" y="34" width="14" height="38" fill="currentColor" />
        <rect x="112" y="10" width="14" height="62" fill="currentColor" />
        <rect x="138" y="24" width="14" height="48" fill="currentColor" />
      </svg>
    );
  }
  if (pattern === 'pulse') {
    return (
      <svg
        viewBox="0 0 180 60"
        className="w-32 h-12 text-[#292929] group-hover:text-[#C8FF00]/45 transition-colors duration-300"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 34H34L48 12L66 50L84 20L98 34H132L144 18L156 34H180"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>
    );
  }
  if (pattern === 'ring') {
    return (
      <svg
        viewBox="0 0 100 100"
        className="w-16 h-16 text-[#292929] group-hover:text-[#C8FF00]/40 transition-colors duration-300"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="2" />
        <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="50" cy="50" r="6" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 120 80"
      className="w-24 h-16 text-[#292929] group-hover:text-[#C8FF00]/35 transition-colors duration-300"
      fill="none"
      aria-hidden="true"
    >
      <path d="M10 10H110M10 30H110M10 50H110M10 70H110" stroke="currentColor" strokeWidth="1.5" />
      <path d="M30 10V70M60 10V70M90 10V70" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Programs({ onEnquireProgram }: ProgramsProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const shouldReduceMotion = useReducedMotion();

  const currentFilterObj = FILTER_OPTIONS.find((f) => f.key === activeFilter) ?? FILTER_OPTIONS[0];
  const visiblePrograms = currentFilterObj.ids
    ? PROGRAMS.filter((p) => currentFilterObj.ids!.includes(p.id))
    : PROGRAMS;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProgram(null);
      }
    };
    if (selectedProgram) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProgram]);

  return (
    <section
      id="programs"
      className="relative bg-[#090909] border-t border-[#292929] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              What We Offer
            </p>
            <h2 className="font-display-tight text-[clamp(2.8rem,5.8vw,5.25rem)] uppercase text-white text-balance">
              Train Your Way.
              <br />
              Get Stronger Every Day.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:max-w-sm">
            <p className="text-[15px] leading-relaxed text-[#A1A1A1]">
              Eight focused training disciplines designed for steady progress. Filter by your goal or click any card to explore details.
            </p>
            <button
              type="button"
              onClick={() =>
                document.querySelector('#program-finder')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#C8FF00] hover:underline cursor-pointer"
            >
              Take The 3-Step Program Matcher
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </Reveal>
        </div>

        {/* Interactive Goal Filter Bar */}
        <Reveal delay={0.12} className="mb-10">
          <div
            role="tablist"
            aria-label="Filter fitness programs by goal"
            className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-[#292929]"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className={`px-4 py-2.5 min-h-[42px] text-[12px] font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[#C8FF00] text-[#090909] border-[#C8FF00]'
                      : 'bg-[#141414] text-[#A1A1A1] border-[#292929] hover:text-white hover:border-white/30'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
            <span className="ml-auto hidden sm:inline text-[12px] font-semibold uppercase tracking-[0.14em] text-[#A1A1A1] tabular-nums">
              Showing {visiblePrograms.length} of {PROGRAMS.length}
            </span>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Bento Grid */}
        <div
          className={`grid gap-5 ${
            activeFilter === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visiblePrograms.map((program) => {
              const isPhotoWide = Boolean(program.image);
              const colSpanClass =
                activeFilter === 'all'
                  ? isPhotoWide
                    ? 'md:col-span-2 lg:col-span-2'
                    : 'col-span-1'
                  : isPhotoWide
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'col-span-1';

              return (
                <motion.div
                  key={program.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={colSpanClass}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className={`group relative w-full h-full text-left overflow-hidden border border-[#292929] hover:border-[#C8FF00] transition-colors duration-300 cursor-pointer flex flex-col justify-between ${
                      isPhotoWide
                        ? 'min-h-[340px] sm:min-h-[380px] bg-[#141414]'
                        : 'min-h-[290px] sm:min-h-[320px] bg-[#1B1B1B] athletic-grid-bg p-7'
                    }`}
                  >
                    {isPhotoWide && program.image ? (
                      <>
                        <div className="absolute inset-0">
                          <ParallaxFrame offset={20} scale={1.12} className="w-full h-full">
                            <MediaImage
                              src={program.image}
                              alt={program.imageAlt || program.title}
                              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                              containerClassName="w-full h-full"
                            />
                          </ParallaxFrame>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/60 to-[#090909]/20" />
                        </div>
                        <div className="relative z-10 flex items-center justify-between p-6 sm:p-8">
                          <span className="text-[12px] font-bold tracking-[0.2em] text-[#C8FF00] tabular-nums">
                            {program.index}
                          </span>
                          <span className="w-10 h-10 border border-white/25 bg-[#090909]/60 flex items-center justify-center text-white group-hover:bg-[#C8FF00] group-hover:text-[#090909] group-hover:border-[#C8FF00] transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                        <div className="relative z-10 p-6 sm:p-8 pt-0">
                          <h3 className="font-display-tight text-[34px] sm:text-[42px] uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                            {program.title}
                          </h3>
                          <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[#D4D4D4] max-w-md">
                            {program.shortDescription}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-4">
                          <span className="text-[12px] font-bold tracking-[0.2em] text-[#C8FF00] tabular-nums">
                            {program.index}
                          </span>
                          <span className="w-9 h-9 border border-[#292929] flex items-center justify-center text-[#A1A1A1] group-hover:bg-[#C8FF00] group-hover:text-[#090909] group-hover:border-[#C8FF00] transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>

                        <div className="my-6">
                          <GeometricAccent pattern={program.accentPattern} />
                        </div>

                        <div>
                          <h3 className="font-display-tight text-[30px] sm:text-[34px] uppercase text-white group-hover:text-[#C8FF00] transition-colors">
                            {program.title}
                          </h3>
                          <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1A1]">
                            {program.shortDescription}
                          </p>
                        </div>
                      </>
                    )}
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Program Detail Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProgram(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#141414] border border-[#292929] overflow-hidden"
            >
              {selectedProgram.image && (
                <div className="relative h-52 sm:h-64 w-full overflow-hidden border-b border-[#292929]">
                  <MediaImage
                    src={selectedProgram.image}
                    alt={selectedProgram.imageAlt || selectedProgram.title}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30" />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8FF00] tabular-nums">
                      Program {selectedProgram.index}
                    </p>
                    <h3
                      id="program-modal-title"
                      className="font-display-tight text-4xl sm:text-5xl uppercase text-white mt-1"
                    >
                      {selectedProgram.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(null)}
                    aria-label="Close program details"
                    className="w-10 h-10 border border-[#292929] flex items-center justify-center text-[#A1A1A1] hover:border-[#C8FF00] hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D4]">
                  {selectedProgram.detailDescription}
                </p>

                <div className="mt-6 pt-6 border-t border-[#292929]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A1A1A1] mb-3">
                    Training Focus
                  </p>
                  <ul className="space-y-2.5">
                    {selectedProgram.focusAreas.map((focus) => (
                      <li key={focus} className="flex items-center gap-3 text-[14px] text-white">
                        <Check className="w-4 h-4 text-[#C8FF00] shrink-0" />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProgram.title;
                      setSelectedProgram(null);
                      onEnquireProgram(title);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C8FF00] text-[#090909] text-[12px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors cursor-pointer"
                  >
                    Book Trial For {selectedProgram.title}
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(null)}
                    className="px-6 py-3.5 border border-[#292929] text-white text-[12px] font-bold uppercase tracking-[0.14em] hover:border-white/50 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
