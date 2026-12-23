import { Compass, Flame, Target, Users } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/clubData';
import { Reveal } from './Reveal';

const ICON_MAP = {
  Compass,
  Target,
  Flame,
  Users,
} as const;

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative bg-[#141414] border-t border-[#292929] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Why Base Fit Club
            </p>
            <h2 className="font-display-tight text-[clamp(2.8rem,5.6vw,4.85rem)] uppercase text-white text-balance">
              Your Goals.
              <br />
              Our Commitment.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[15px] leading-relaxed text-[#A1A1A1] max-w-sm">
              Every session is built around clarity, focus, and steady progress — without unnecessary clutter or gimmicks.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#292929]">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.number} delay={idx * 0.06}>
                <div className="h-full p-8 sm:p-9 border-r border-b border-[#292929] bg-[#141414] hover:bg-[#1B1B1B] transition-colors flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-10">
                      <span className="font-display-tight text-[44px] leading-none text-[#292929] group-hover:text-[#C8FF00] transition-colors tabular-nums">
                        {item.number}
                      </span>
                      <Icon
                        className="w-6 h-6 text-[#A1A1A1] group-hover:text-[#C8FF00] transition-colors"
                        strokeWidth={1.6}
                      />
                    </div>
                    <h3 className="font-display-tight text-[28px] uppercase text-white tracking-[0.03em]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#A1A1A1]">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="mt-8 h-[2px] w-10 bg-[#292929] group-hover:w-full group-hover:bg-[#C8FF00] transition-all duration-300"
                    aria-hidden="true"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
