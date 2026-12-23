import { Camera } from 'lucide-react';
import { TRAINERS } from '../data/clubData';
import { MediaImage } from './MediaImage';
import { Reveal } from './Reveal';

export function Trainers() {
  return (
    <section id="trainers" className="relative bg-[#090909] border-t border-[#292929] py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Coaching Team
            </p>
            <h2 className="font-display-tight text-[clamp(2.8rem,5.6vw,5rem)] uppercase text-white text-balance">
              Train With The
              <br />
              Right People.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[15px] leading-relaxed text-[#A1A1A1] max-w-sm">
              Meet the Base Fit Club trainers ready to support your workouts on the floor. Coach portrait frames are marked for official club photography.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAINERS.map((trainer, idx) => (
            <Reveal key={trainer.id} delay={idx * 0.06}>
              <article className="group h-full flex flex-col border border-[#292929] bg-[#141414] hover:border-[#C8FF00]/70 transition-colors duration-300">
                {/* Portrait Frame (Real Photo Slot or Honest Placeholder) */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1B1B1B] border-b border-[#292929] flex flex-col items-center justify-between p-6 athletic-grid-bg">
                  {trainer.photoUrl ? (
                    <MediaImage
                      src={trainer.photoUrl}
                      alt={`${trainer.name} — ${trainer.role}`}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      containerClassName="absolute inset-0 w-full h-full"
                    />
                  ) : (
                    <>
                      <div className="w-full flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A1A1A1]">
                        <span className="tabular-nums">Coach 0{idx + 1}</span>
                        <Camera className="w-4 h-4 text-[#A1A1A1]/70" strokeWidth={1.5} />
                      </div>

                      <div className="relative flex flex-col items-center justify-center">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 border border-[#292929] group-hover:border-[#C8FF00] transition-colors duration-300 flex items-center justify-center bg-[#141414]">
                          <span className="font-display-tight text-4xl sm:text-5xl text-white group-hover:text-[#C8FF00] transition-colors">
                            {trainer.initials}
                          </span>
                        </div>
                        <span className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[#A1A1A1] text-center">
                          Portrait Photo Pending
                        </span>
                      </div>

                      <div className="w-full h-[1px] bg-[#292929] group-hover:bg-[#C8FF00]/60 transition-colors" />
                    </>
                  )}
                </div>

                {/* Trainer Details (Verified Names & Roles Only) */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display-tight text-[28px] uppercase text-white tracking-[0.02em]">
                      {trainer.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#C8FF00]">
                      {trainer.role}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
