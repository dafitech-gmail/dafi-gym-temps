import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clubData';
import { MediaImage } from './MediaImage';
import { ParallaxFrame } from './ParallaxLayer';
import { Reveal } from './Reveal';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const closeLightbox = () => setActiveIndex(null);
  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };
  const goNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    if (activeIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#141414] border-t border-[#292929] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Gallery
            </p>
            <h2 className="font-display-tight text-[clamp(2.8rem,5.8vw,5.25rem)] uppercase text-white">
              Inside The Club.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[14px] leading-relaxed text-[#A1A1A1] max-w-sm">
              Representative fitness photography illustrating our training atmosphere. Click any image to expand. Ready to swap with on-site club photos.
            </p>
          </Reveal>
        </div>

        {/* Editorial Asymmetric Masonry Grid (6 unique photographs, zero duplicates) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[240px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 4) * 0.05} className={item.spanClass}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Expand gallery image: ${item.title}`}
                className="group relative w-full h-full min-h-[240px] sm:min-h-[260px] overflow-hidden border border-[#292929] bg-[#090909] hover:border-[#C8FF00] transition-colors duration-300 text-left cursor-pointer"
              >
                <ParallaxFrame offset={18} scale={1.12} className="w-full h-full min-h-[240px] sm:min-h-[260px]">
                  <MediaImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    containerClassName="w-full h-full"
                  />
                </ParallaxFrame>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-4 right-4 w-9 h-9 border border-white/25 bg-[#090909]/60 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8FF00]">
                    {item.category}
                  </p>
                  <p className="font-display-tight text-[24px] sm:text-[26px] uppercase text-white mt-0.5">
                    {item.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`Image lightbox: ${activeItem.title}`}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#A1A1A1] tabular-nums">
                <span className="text-[#C8FF00] font-bold">
                  0{activeIndex + 1} / 0{GALLERY_ITEMS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.category}</span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="w-11 h-11 border border-[#292929] flex items-center justify-center text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div
              className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="hidden sm:flex absolute left-0 z-10 w-12 h-12 border border-[#292929] bg-[#090909]/80 items-center justify-center text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-4xl max-h-[68vh] overflow-hidden border border-[#292929] bg-[#090909]"
              >
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[68vh] object-contain mx-auto"
                />
              </motion.div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="hidden sm:flex absolute right-0 z-10 w-12 h-12 border border-[#292929] bg-[#090909]/80 items-center justify-center text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Caption + Mobile Controls */}
            <div
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-display-tight text-2xl sm:text-3xl uppercase text-white">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-[#A1A1A1] mt-0.5">
                  Representative image — replace with official Base Fit Club photography.
                </p>
              </div>
              <div className="flex sm:hidden items-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="flex-1 py-3 border border-[#292929] flex items-center justify-center text-white hover:border-[#C8FF00]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="flex-1 py-3 border border-[#292929] flex items-center justify-center text-white hover:border-[#C8FF00]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
