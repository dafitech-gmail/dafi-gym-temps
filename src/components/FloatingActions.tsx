import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/clubData';

interface FloatingActionsProps {
  onBookTrial: () => void;
  phoneDisplay?: string;
}

export function FloatingActions({ onBookTrial, phoneDisplay }: FloatingActionsProps) {
  const [showTop, setShowTop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello BASE FIT CLUB, I would like to know more about memberships and training.'
  );
  const activePhone = phoneDisplay || BUSINESS_INFO.phoneDisplay;
  const cleanTelHref = `tel:${activePhone.replace(/[^\d+]/g, '')}`;

  return (
    <>
      {/* Tablet & Desktop: Floating WhatsApp + Back-to-Top */}
      <div className="hidden sm:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="w-11 h-11 bg-[#141414] border border-[#292929] text-white flex items-center justify-center hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors shadow-lg cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          className="h-12 px-5 bg-[#C8FF00] text-[#090909] flex items-center justify-center gap-2 font-extrabold text-[12px] uppercase tracking-[0.12em] hover:bg-[#d7ff40] transition-colors shadow-lg"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={2.2} />
          <span className="whitespace-nowrap">WhatsApp</span>
        </a>
      </div>

      {/* Mobile: Compact Bottom Quick-Action Strip */}
      <nav
        aria-label="Mobile Quick Actions"
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 h-[52px] bg-[#090909]/95 backdrop-blur-md border-t border-[#292929] grid grid-cols-3 divide-x divide-[#292929]"
      >
        <a
          href={cleanTelHref}
          className="flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white active:bg-[#1B1B1B]"
        >
          <Phone className="w-4 h-4 text-[#C8FF00]" strokeWidth={2} />
          <span>Call</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white active:bg-[#1B1B1B]"
        >
          <MessageCircle className="w-4 h-4 text-[#C8FF00]" strokeWidth={2} />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookTrial}
          className="flex items-center justify-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em] bg-[#C8FF00] text-[#090909] active:bg-[#d7ff40] cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4" strokeWidth={2.2} />
          <span>Free Trial</span>
        </button>
      </nav>
    </>
  );
}
