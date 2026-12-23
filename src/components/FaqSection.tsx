import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { BUSINESS_INFO } from '../data/clubData';
import { Reveal } from './Reveal';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-beginner',
    question: 'I am completely new to the gym. Can I start at Base Fit Club?',
    answer:
      'Yes. Base Fit Club is built to welcome beginners as well as consistent lifters. Floor coaches — including Gopinath S.D, Suresh Kumar S.D, M. Naveen Kumar, and Yasmin — help guide proper movement patterns, pacing, and equipment setup so you can train with confidence from day one.',
  },
  {
    id: 'faq-hours',
    question: 'What are the gym opening hours in Thudiyalur?',
    answer:
      'We are open Monday through Saturday from 5:30 AM to 9:00 PM, and on Sundays from 7:00 AM to 11:00 AM. You can find us at 1st Floor, Back Side, Om Towers, Opposite Pazhamudir Nilayam, Near VG Hospital, Thudiyalur.',
  },
  {
    id: 'faq-pricing',
    question: 'How do I check current membership fees and plans?',
    answer:
      'Membership rates shown on this proposal demo are placeholders until official pricing is confirmed. Reach out via WhatsApp, call +91 87788 40553, or visit the front desk directly for current plan fees, durations, and personal training options.',
  },
  {
    id: 'faq-bring',
    question: 'What should I bring for my first trial workout?',
    answer:
      'Bring clean indoor training shoes, comfortable athletic clothing, a personal water bottle, and a small workout towel. If you plan to discuss specific goals or nutrition targets, feel free to share your summary from our calculator during your visit.',
  },
  {
    id: 'faq-pt',
    question: 'Can I book a guided personal training or nutrition discussion?',
    answer:
      'Yes. Use the Join Now / Free Trial booking flow to select a preferred day and time slot within club hours and note whether you want strength, weight loss, functional conditioning, personal training, or nutrition guidance.',
  },
  {
    id: 'faq-contact',
    question: 'How do I locate the club entrance at Om Towers?',
    answer: `BASE FIT CLUB is located on the 1st Floor (Back Side) of Om Towers, directly opposite Pazhamudir Nilayam and near VG Hospital in Thudiyalur, Coimbatore – 641034. Call ${BUSINESS_INFO.phoneDisplay} if you need quick directions on arrival.`,
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative bg-[#141414] border-t border-[#292929] py-16 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Title */}
          <Reveal className="lg:col-span-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Common Questions
            </p>
            <h2 className="font-display-tight text-[clamp(2.5rem,5.4vw,4.5rem)] uppercase text-white text-balance">
              First Visit?
              <br />
              We&apos;ve Got Answers.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1A1] max-w-sm">
              Straightforward details for prospective members visiting Base Fit Club for the first time in Thudiyalur.
            </p>
          </Reveal>

          {/* Right Accordion */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border-t border-[#292929] divide-y divide-[#292929]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full py-5 sm:py-6 flex items-start justify-between gap-5 text-left group cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-[11px] font-bold tracking-[0.18em] text-[#C8FF00] tabular-nums mt-1.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-[16px] sm:text-[18px] font-bold leading-snug transition-colors ${
                            isOpen ? 'text-white' : 'text-[#D4D4D4] group-hover:text-white'
                          }`}
                        >
                          {item.question}
                        </span>
                      </div>
                      <span
                        className={`w-9 h-9 border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'border-[#C8FF00] bg-[#C8FF00] text-[#090909]'
                            : 'border-[#292929] text-[#A1A1A1] group-hover:border-[#C8FF00] group-hover:text-[#C8FF00]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          role="region"
                          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="pb-6 pl-9 pr-4 sm:pr-12"
                        >
                          <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#A1A1A1]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
