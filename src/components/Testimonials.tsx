import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS, TestimonialPlaceholder } from '../data/clubData';
import { Reveal } from './Reveal';

interface TestimonialsProps {
  items?: TestimonialPlaceholder[];
}

export function Testimonials({ items = TESTIMONIAL_PLACEHOLDERS }: TestimonialsProps) {
  const [current, setCurrent] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const total = items.length;
  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total);
  const goNext = () => setCurrent((prev) => (prev + 1) % total);
  const item = items[current] ?? items[0];

  return (
    <section
      id="testimonials"
      className="relative bg-[#090909] border-t border-[#292929] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Heading */}
          <Reveal className="lg:col-span-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Member Voices
            </p>
            <h2 className="font-display-tight text-[clamp(2.8rem,5.4vw,4.75rem)] uppercase text-white text-balance">
              Real People.
              <br />
              Real Progress.
            </h2>
            <p className="mt-5 text-[14px] leading-relaxed text-[#A1A1A1] max-w-sm">
              Reserved carousel slots for verified Base Fit Club member testimonials. Fictional reviews are intentionally excluded until authentic member feedback is provided.
            </p>

            {/* Controls */}
            <div className="mt-10 flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial placeholder"
                className="w-12 h-12 border border-[#292929] bg-[#1B1B1B] flex items-center justify-center text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial placeholder"
                className="w-12 h-12 border border-[#292929] bg-[#1B1B1B] flex items-center justify-center text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="ml-3 text-[12px] font-bold tracking-[0.18em] text-[#A1A1A1] tabular-nums">
                0{current + 1} / 0{total}
              </span>
            </div>
          </Reveal>

          {/* Right Carousel Card */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative border border-[#292929] bg-[#1B1B1B] p-8 sm:p-12 min-h-[320px] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 mb-8">
                <Quote className="w-10 h-10 text-[#C8FF00]" strokeWidth={1.5} />
                <div className="flex items-center gap-1" aria-label="Placeholder rating indicator">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 text-[#292929] fill-[#292929]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-[11px] uppercase tracking-[0.14em] text-[#A1A1A1]">
                    Rating Pending
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="text-[20px] sm:text-[24px] leading-[1.45] font-medium text-white">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>

                  <div className="mt-10 pt-6 border-t border-[#292929] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="text-[14px] font-bold uppercase tracking-[0.1em] text-[#C8FF00]">
                      {item.authorPlaceholder}
                    </p>
                    <p className="text-[12px] text-[#A1A1A1]">{item.metaPlaceholder}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress Bars */}
              <div className="mt-8 flex items-center gap-2">
                {items.map((slot, idx) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setCurrent(idx)}
                    aria-label={`View testimonial placeholder ${idx + 1}`}
                    className={`h-[3px] flex-1 transition-colors cursor-pointer ${
                      idx === current ? 'bg-[#C8FF00]' : 'bg-[#292929] hover:bg-[#A1A1A1]/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
