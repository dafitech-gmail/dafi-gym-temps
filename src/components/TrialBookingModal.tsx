import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/clubData';
import { getSlotsForDay, getUpcomingDays } from '../utils/clubHours';

export interface TrialBookingContext {
  goal?: string;
  program?: string;
  plan?: string;
  prefilledNote?: string;
}

interface TrialBookingModalProps {
  isOpen: boolean;
  initialContext?: TrialBookingContext;
  onClose: () => void;
}

const GOAL_OPTIONS = [
  { id: 'Strength & Muscle', subtitle: 'Build progressive strength and lean muscle' },
  { id: 'Weight Loss', subtitle: 'Consistent fat-loss focused training' },
  { id: 'Cardio & Stamina', subtitle: 'Improve endurance and daily energy' },
  { id: 'Functional Fitness', subtitle: 'Mobility, conditioning, and movement' },
  { id: 'Personal Coaching', subtitle: 'One-on-one guidance and accountability' },
];

export function TrialBookingModal({
  isOpen,
  initialContext,
  onClose,
}: TrialBookingModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const upcomingDays = useMemo(() => getUpcomingDays(7), []);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>(GOAL_OPTIONS[0].id);
  const [selectedDayIso, setSelectedDayIso] = useState<string>(upcomingDays[0]?.isoDate ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedDay = upcomingDays.find((d) => d.isoDate === selectedDayIso) ?? upcomingDays[0];
  const daySlots = useMemo(
    () => getSlotsForDay(selectedDay?.isSunday ?? false),
    [selectedDay]
  );

  // Sync context when opening
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setError('');
      setCopied(false);

      if (initialContext?.goal) {
        const match = GOAL_OPTIONS.find((g) =>
          g.id.toLowerCase().includes(initialContext.goal!.toLowerCase())
        );
        setSelectedGoal(match ? match.id : GOAL_OPTIONS[0].id);
      } else {
        setSelectedGoal(GOAL_OPTIONS[0].id);
      }

      const defaultDay = upcomingDays[0];
      setSelectedDayIso(defaultDay?.isoDate ?? '');
      const initialSlots = getSlotsForDay(defaultDay?.isSunday ?? false);
      setSelectedSlot(initialSlots[0]?.label ?? '');

      if (initialContext?.prefilledNote) {
        setNote(initialContext.prefilledNote);
      } else if (initialContext?.program || initialContext?.plan) {
        const parts = [];
        if (initialContext.program) parts.push(`Interested in ${initialContext.program}`);
        if (initialContext.plan) parts.push(`asking about ${initialContext.plan} membership plan`);
        setNote(parts.join(' · '));
      } else {
        setNote('');
      }
    }
  }, [isOpen, initialContext, upcomingDays]);

  useEffect(() => {
    if (!daySlots.some((slot) => slot.label === selectedSlot)) {
      setSelectedSlot(daySlots[0]?.label ?? '');
    }
  }, [daySlots, selectedSlot]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleStepThreeSubmit = () => {
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }
    setError('');
    setStep(4);
  };

  const summaryText = [
    'Free Trial Session Request — BASE FIT CLUB',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    email.trim() ? `Email: ${email.trim()}` : null,
    `Primary Goal: ${selectedGoal}`,
    initialContext?.program ? `Program Focus: ${initialContext.program}` : null,
    initialContext?.plan ? `Membership Tier Enquiry: ${initialContext.plan}` : null,
    `Preferred Day: ${selectedDay?.shortDay} (${selectedDay?.dateLabel})`,
    `Preferred Slot: ${selectedSlot} IST`,
    note.trim() ? `Notes: ${note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppUrl(summaryText);
  const mailtoHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Free Trial Booking — ${name.trim()}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="trial-booking-title"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#141414] border border-[#292929] overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-[#292929] flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8FF00]">
                  {step < 4 ? `Step 0${step} of 03 · Free Trial` : 'Booking Ready'}
                </p>
                <h2
                  id="trial-booking-title"
                  className="font-display-tight text-3xl sm:text-4xl uppercase text-white mt-1"
                >
                  Book Your Trial Session
                </h2>
                {(initialContext?.program || initialContext?.plan) && (
                  <p className="mt-1 text-[12px] text-[#A1A1A1]">
                    {initialContext.program ? `Program: ${initialContext.program}` : ''}
                    {initialContext.program && initialContext.plan ? ' · ' : ''}
                    {initialContext.plan ? `Plan Enquiry: ${initialContext.plan}` : ''}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="w-10 h-10 border border-[#292929] flex items-center justify-center text-[#A1A1A1] hover:border-[#C8FF00] hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Progress Line */}
            {step < 4 && (
              <div className="grid grid-cols-3 h-[2px] bg-[#292929]">
                {[1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className={`transition-colors duration-300 ${
                      step >= idx ? 'bg-[#C8FF00]' : 'bg-transparent'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Content Area */}
            <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-[14px] text-[#A1A1A1] mb-5">
                      What would you like to focus on during your first visit to Base Fit Club?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {GOAL_OPTIONS.map((option) => {
                        const active = selectedGoal === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setSelectedGoal(option.id)}
                            className={`text-left p-4 border transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C8FF00] bg-[#1B1B1B]'
                                : 'border-[#292929] bg-[#090909] hover:border-[#A1A1A1]/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[14px] font-bold text-white uppercase tracking-[0.06em]">
                                {option.id}
                              </span>
                              {active && <Check className="w-4 h-4 text-[#C8FF00] shrink-0" />}
                            </div>
                            <p className="mt-1.5 text-[12px] text-[#A1A1A1] leading-snug">
                              {option.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-3">
                        <Calendar className="w-3.5 h-3.5 text-[#C8FF00]" />
                        <span>Select Preferred Day</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {upcomingDays.map((day) => {
                          const active = selectedDayIso === day.isoDate;
                          return (
                            <button
                              key={day.isoDate}
                              type="button"
                              onClick={() => setSelectedDayIso(day.isoDate)}
                              className={`p-3 border text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C8FF00] bg-[#1B1B1B]'
                                  : 'border-[#292929] bg-[#090909] hover:border-[#A1A1A1]/60'
                              }`}
                            >
                              <p
                                className={`text-[12px] font-bold uppercase tracking-[0.08em] ${
                                  active ? 'text-[#C8FF00]' : 'text-white'
                                }`}
                              >
                                {day.shortDay}
                              </p>
                              <p className="text-[12px] text-[#A1A1A1] mt-0.5 tabular-nums">
                                {day.dateLabel}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                      {selectedDay && (
                        <p className="mt-2.5 text-[12px] text-[#A1A1A1] tabular-nums">
                          Club hours on {selectedDay.shortDay} ({selectedDay.dateLabel}):{' '}
                          <span className="text-white font-semibold">{selectedDay.hoursLabel} IST</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-3">
                        <Clock className="w-3.5 h-3.5 text-[#C8FF00]" />
                        <span>Pick A Session Slot</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {daySlots.map((slot) => {
                          const active = selectedSlot === slot.label;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setSelectedSlot(slot.label)}
                              className={`py-3 px-4 border text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C8FF00] bg-[#C8FF00] text-[#090909]'
                                  : 'border-[#292929] bg-[#090909] text-white hover:border-[#C8FF00]/70'
                              }`}
                            >
                              <p className="text-[14px] font-bold tabular-nums">{slot.label}</p>
                              <p
                                className={`text-[11px] uppercase tracking-[0.12em] ${
                                  active ? 'text-[#090909]/80' : 'text-[#A1A1A1]'
                                }`}
                              >
                                {slot.period}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="p-3.5 border border-[#292929] bg-[#090909] flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <span className="text-[#D4D4D4]">
                        <strong className="text-[#C8FF00]">{selectedGoal}</strong>
                        <span className="mx-2 text-[#292929]">/</span>
                        <span className="tabular-nums">
                          {selectedDay?.shortDay} ({selectedDay?.dateLabel}) · {selectedSlot} IST
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-[#C8FF00] hover:underline font-semibold cursor-pointer"
                      >
                        Change
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="trial-name"
                          className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4D4D4] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="trial-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (error) setError('');
                          }}
                          placeholder="Your name"
                          className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[14px] text-white placeholder:text-[#666666] focus:border-[#C8FF00] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="trial-phone"
                          className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4D4D4] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="trial-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (error) setError('');
                          }}
                          placeholder="+91 9XXXXXXXXX"
                          className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[14px] text-white placeholder:text-[#666666] focus:border-[#C8FF00] focus:outline-none tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="trial-email"
                        className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4D4D4] mb-1.5"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="trial-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[14px] text-white placeholder:text-[#666666] focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="trial-note"
                        className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4D4D4] mb-1.5"
                      >
                        Additional Note (Optional)
                      </label>
                      <textarea
                        id="trial-note"
                        rows={2}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Any experience level notes or specific questions..."
                        className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[14px] text-white placeholder:text-[#666666] focus:border-[#C8FF00] focus:outline-none resize-none"
                      />
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="p-3.5 border border-red-400/50 bg-red-950/20 text-[13px] text-red-300 flex items-center gap-2"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#C8FF00] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-[18px] font-bold text-white">
                          Your trial request is prepared.
                        </h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1A1]">
                          Online slot reservation is not yet connected to a live backend calendar. Send your request straight to Base Fit Club below so the team can confirm your slot.
                        </p>
                      </div>
                    </div>

                    <pre className="p-4 bg-[#090909] border border-[#292929] text-[12px] leading-relaxed text-[#D4D4D4] whitespace-pre-wrap font-sans">
                      {summaryText}
                    </pre>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C8FF00] text-[#090909] text-[12px] font-extrabold uppercase tracking-[0.12em] hover:bg-[#d7ff40] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Confirm On WhatsApp
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-white/25 text-white text-[12px] font-bold uppercase tracking-[0.12em] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        Send Via Email
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="w-full py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#A1A1A1] hover:text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#C8FF00]" />
                          <span className="text-[#C8FF00]">Copied To Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Booking Details</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Actions */}
            {step < 4 && (
              <div className="px-6 sm:px-8 py-5 border-t border-[#292929] bg-[#090909] flex items-center justify-between gap-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setStep((prev) => (prev - 1) as 1 | 2 | 3);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1] hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                ) : (
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#A1A1A1]">
                    Thudiyalur · Om Towers
                  </span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev + 1) as 2 | 3)}
                    className="inline-flex items-center gap-2 px-7 py-3 bg-[#C8FF00] text-[#090909] text-[12px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors cursor-pointer"
                  >
                    Next Step
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStepThreeSubmit}
                    className="inline-flex items-center gap-2 px-7 py-3 bg-[#C8FF00] text-[#090909] text-[12px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors cursor-pointer"
                  >
                    Prepare Trial Request
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
