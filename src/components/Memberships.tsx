import { ArrowUpRight, Check } from 'lucide-react';
import { MEMBERSHIP_PLANS, MembershipPlan } from '../data/clubData';
import { Reveal } from './Reveal';

interface MembershipsProps {
  onSelectPlan: (planName: string) => void;
  plans?: MembershipPlan[];
}

export function Memberships({ onSelectPlan, plans = MEMBERSHIP_PLANS }: MembershipsProps) {
  return (
    <section
      id="membership"
      className="relative bg-[#090909] border-t border-[#292929] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Membership Tiers
            </p>
            <h2 className="font-display-tight text-[clamp(2.8rem,5.6vw,5rem)] uppercase text-white text-balance">
              Your Fitness.
              <br />
              Your Commitment.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[14px] leading-relaxed text-[#A1A1A1] max-w-md">
              Placeholder layout shown below until official membership fees, durations, and inclusions are confirmed by Base Fit Club. Contact the front desk for current options.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, idx) => {
            const isPro = Boolean(plan.highlighted);
            return (
              <Reveal key={plan.id} delay={idx * 0.07} className="flex">
                <div
                  className={`relative w-full flex flex-col justify-between p-8 sm:p-10 transition-colors duration-300 ${
                    isPro
                      ? 'bg-[#1B1B1B] border-2 border-[#C8FF00]'
                      : 'bg-[#141414] border border-[#292929] hover:border-[#A1A1A1]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span
                        className={`text-[12px] font-bold uppercase tracking-[0.22em] ${
                          isPro ? 'text-[#C8FF00]' : 'text-[#A1A1A1]'
                        }`}
                      >
                        {isPro ? 'Featured Tier · Placeholder' : 'Placeholder Plan'}
                      </span>
                      <span className="text-[12px] font-bold tracking-[0.16em] text-[#A1A1A1] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display-tight text-[48px] leading-none uppercase text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#A1A1A1]">{plan.tagline}</p>

                    <div className="mt-8 pb-8 border-b border-[#292929]">
                      <p
                        className={`font-display-tight text-[40px] sm:text-[44px] leading-none tabular-nums ${
                          isPro ? 'text-[#C8FF00]' : 'text-white'
                        }`}
                      >
                        {plan.pricePlaceholder}
                      </p>
                      <p className="mt-2 text-[13px] font-medium text-[#A1A1A1]">
                        {plan.durationPlaceholder}
                      </p>
                    </div>

                    <ul className="mt-8 space-y-4">
                      {plan.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-3 text-[14px] leading-snug text-[#D4D4D4]"
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isPro ? 'text-[#C8FF00]' : 'text-[#A1A1A1]'
                            }`}
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.name)}
                    className={`mt-10 w-full py-4 text-[13px] font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isPro
                        ? 'bg-[#C8FF00] text-[#090909] hover:bg-[#d7ff40]'
                        : 'border border-white/25 text-white hover:border-[#C8FF00] hover:text-[#C8FF00]'
                    }`}
                  >
                    Join Now
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.18} className="mt-8">
          <p className="text-[12px] text-[#A1A1A1] tracking-[0.04em]">
            Note: All pricing, durations, and benefit items above are editable placeholders until official rates are confirmed by Base Fit Club.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
