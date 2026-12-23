import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { MembershipPlan, TestimonialPlaceholder } from '../data/clubData';
import { ProposalOverrides } from '../hooks/useProposalConfig';

interface ProposalEditorDrawerProps {
  isOpen: boolean;
  overrides: ProposalOverrides;
  hasCustomEdits: boolean;
  onClose: () => void;
  onUpdateField: <K extends keyof ProposalOverrides>(field: K, value: ProposalOverrides[K]) => void;
  onUpdatePlan: (index: number, patch: Partial<MembershipPlan>) => void;
  onUpdateTestimonial: (index: number, patch: Partial<TestimonialPlaceholder>) => void;
  onResetAll: () => void;
}

type EditorTab = 'plans' | 'testimonials' | 'brand';

export function ProposalEditorDrawer({
  isOpen,
  overrides,
  hasCustomEdits,
  onClose,
  onUpdateField,
  onUpdatePlan,
  onUpdateTestimonial,
  onResetAll,
}: ProposalEditorDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('plans');
  const [copiedJson, setCopiedJson] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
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

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(overrides, null, 2));
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2400);
    } catch {
      setCopiedJson(false);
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
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex justify-end"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proposal-editor-title"
        >
          <motion.aside
            initial={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg h-full bg-[#141414] border-l border-[#292929] flex flex-col"
          >
            {/* Header */}
            <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-[#292929] flex items-start justify-between gap-4 shrink-0">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C8FF00] flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Live Proposal Preview
                </p>
                <h2
                  id="proposal-editor-title"
                  className="font-display-tight text-3xl uppercase text-white mt-1"
                >
                  Customize Demo Copy
                </h2>
                <p className="mt-1 text-[12px] text-[#A1A1A1]">
                  Changes preview immediately and stay in this browser only. Reset anytime.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close proposal editor"
                className="w-10 h-10 border border-[#292929] flex items-center justify-center text-[#A1A1A1] hover:border-[#C8FF00] hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Editable proposal sections"
              className="grid grid-cols-3 border-b border-[#292929] bg-[#090909] shrink-0"
            >
              {(
                [
                  { id: 'plans', label: 'Memberships' },
                  { id: 'testimonials', label: 'Reviews' },
                  { id: 'brand', label: 'Hero & Social' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer border-b-2 ${
                      active
                        ? 'border-[#C8FF00] text-[#C8FF00] bg-[#141414]'
                        : 'border-transparent text-[#A1A1A1] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Editable Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {activeTab === 'plans' && (
                <div className="space-y-6">
                  {overrides.plans.map((plan, idx) => (
                    <div
                      key={plan.id}
                      className={`p-4 border bg-[#090909] space-y-3.5 ${
                        plan.highlighted ? 'border-[#C8FF00]/70' : 'border-[#292929]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-display-tight text-2xl uppercase text-white">
                          {plan.name}
                        </h3>
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1]">
                          {plan.highlighted ? 'Highlighted' : 'Standard'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor={`plan-price-${plan.id}`}
                            className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                          >
                            Price Label
                          </label>
                          <input
                            id={`plan-price-${plan.id}`}
                            type="text"
                            value={plan.pricePlaceholder}
                            onChange={(e) =>
                              onUpdatePlan(idx, { pricePlaceholder: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none tabular-nums"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`plan-duration-${plan.id}`}
                            className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                          >
                            Duration
                          </label>
                          <input
                            id={`plan-duration-${plan.id}`}
                            type="text"
                            value={plan.durationPlaceholder}
                            onChange={(e) =>
                              onUpdatePlan(idx, { durationPlaceholder: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor={`plan-tagline-${plan.id}`}
                          className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                        >
                          Short Tagline
                        </label>
                        <input
                          id={`plan-tagline-${plan.id}`}
                          type="text"
                          value={plan.tagline}
                          onChange={(e) => onUpdatePlan(idx, { tagline: e.target.value })}
                          className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`plan-benefits-${plan.id}`}
                          className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                        >
                          Benefits (One Per Line)
                        </label>
                        <textarea
                          id={`plan-benefits-${plan.id}`}
                          rows={4}
                          value={plan.benefits.join('\n')}
                          onChange={(e) =>
                            onUpdatePlan(idx, {
                              benefits: e.target.value
                                .split('\n')
                                .filter((line) => line.length > 0),
                            })
                          }
                          className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[12px] leading-relaxed text-white focus:border-[#C8FF00] focus:outline-none resize-y"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'testimonials' && (
                <div className="space-y-5">
                  {overrides.testimonials.map((slot, idx) => (
                    <div
                      key={slot.id}
                      className="p-4 border border-[#292929] bg-[#090909] space-y-3"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8FF00] tabular-nums">
                        Review Slot 0{idx + 1}
                      </p>
                      <div>
                        <label
                          htmlFor={`rev-quote-${slot.id}`}
                          className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                        >
                          Quote Text
                        </label>
                        <textarea
                          id={`rev-quote-${slot.id}`}
                          rows={3}
                          value={slot.quote}
                          onChange={(e) => onUpdateTestimonial(idx, { quote: e.target.value })}
                          className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none resize-y"
                        />
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        <div>
                          <label
                            htmlFor={`rev-author-${slot.id}`}
                            className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                          >
                            Member Name
                          </label>
                          <input
                            id={`rev-author-${slot.id}`}
                            type="text"
                            value={slot.authorPlaceholder}
                            onChange={(e) =>
                              onUpdateTestimonial(idx, { authorPlaceholder: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`rev-meta-${slot.id}`}
                            className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                          >
                            Program / Duration Note
                          </label>
                          <input
                            id={`rev-meta-${slot.id}`}
                            type="text"
                            value={slot.metaPlaceholder}
                            onChange={(e) =>
                              onUpdateTestimonial(idx, { metaPlaceholder: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'brand' && (
                <div className="space-y-4">
                  <div className="p-4 border border-[#292929] bg-[#090909] space-y-4">
                    <div>
                      <label
                        htmlFor="brand-hero-sub"
                        className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                      >
                        Hero Supporting Text
                      </label>
                      <textarea
                        id="brand-hero-sub"
                        rows={3}
                        value={overrides.heroSubtitle}
                        onChange={(e) => onUpdateField('heroSubtitle', e.target.value)}
                        className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none resize-y"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brand-phone"
                        className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                      >
                        Display Phone Number
                      </label>
                      <input
                        id="brand-phone"
                        type="text"
                        value={overrides.phoneDisplay}
                        onChange={(e) => onUpdateField('phoneDisplay', e.target.value)}
                        className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="p-4 border border-[#292929] bg-[#090909] space-y-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8FF00]">
                      Social Media Links
                    </p>
                    <div>
                      <label
                        htmlFor="brand-ig"
                        className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                      >
                        Instagram URL
                      </label>
                      <input
                        id="brand-ig"
                        type="url"
                        value={overrides.instagramUrl}
                        onChange={(e) => onUpdateField('instagramUrl', e.target.value)}
                        placeholder="https://instagram.com/..."
                        className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brand-fb"
                        className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                      >
                        Facebook URL
                      </label>
                      <input
                        id="brand-fb"
                        type="url"
                        value={overrides.facebookUrl}
                        onChange={(e) => onUpdateField('facebookUrl', e.target.value)}
                        placeholder="https://facebook.com/..."
                        className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brand-yt"
                        className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-1"
                      >
                        YouTube URL
                      </label>
                      <input
                        id="brand-yt"
                        type="url"
                        value={overrides.youtubeUrl}
                        onChange={(e) => onUpdateField('youtubeUrl', e.target.value)}
                        placeholder="https://youtube.com/..."
                        className="w-full px-3 py-2 bg-[#141414] border border-[#292929] text-[13px] text-white focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <div className="px-5 sm:px-6 py-4 border-t border-[#292929] bg-[#090909] flex flex-col sm:flex-row gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyJson}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#C8FF00] text-[#090909] text-[11px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors cursor-pointer"
              >
                {copiedJson ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied JSON Config
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Approved JSON
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onResetAll}
                disabled={!hasCustomEdits}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#292929] text-[11px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1] hover:border-white/40 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
