import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import { PROGRAMS, ProgramItem, TRAINERS, TrainerProfile } from '../data/clubData';
import { Reveal } from './Reveal';

interface ProgramFinderProps {
  onBookProgram: (programTitle: string, goal?: string) => void;
}

const Q1_GOALS = [
  { id: 'strength', label: 'Build Strength', hint: 'Lift heavier with strong technique' },
  { id: 'weight-loss', label: 'Lose Weight', hint: 'Structured routine and steady fat loss' },
  { id: 'muscle', label: 'Build Muscle', hint: 'Targeted hypertrophy and lean mass' },
  { id: 'stamina', label: 'Improve Stamina', hint: 'Cardiovascular endurance and energy' },
  { id: 'functional', label: 'Move Better', hint: 'Mobility, core, and athletic conditioning' },
  { id: 'guidance', label: '1-on-1 Coaching', hint: 'Individual focus and accountability' },
] as const;

const Q2_EXPERIENCE = [
  { id: 'beginner', label: 'Getting Started', hint: 'New to gym training or building habits' },
  { id: 'returning', label: 'Returning After A Break', hint: 'Rebuilding strength and consistency' },
  { id: 'consistent', label: 'Consistent Lifter', hint: 'Looking to refine or push progress' },
] as const;

const Q3_STYLE = [
  { id: 'solo', label: 'Independent Floor Work', hint: 'Focused solo pace with floor support' },
  { id: 'coached', label: 'Direct Coach Guidance', hint: 'Dedicated supervision and form cues' },
  { id: 'group', label: 'Group Energy', hint: 'Motivating sessions alongside others' },
] as const;

interface Recommendation {
  primary: ProgramItem;
  secondary: ProgramItem;
  suggestedTrainer: TrainerProfile;
  summary: string;
}

function getRecommendation(goal: string, experience: string, style: string): Recommendation {
  const byId = (id: string) => PROGRAMS.find((p) => p.id === id) ?? PROGRAMS[0];

  let primary = byId('strength-training');
  let secondary = byId('functional-training');
  let suggestedTrainer = TRAINERS[0];
  let summary =
    'A balanced strength-first foundation paired with progressive support to build confidence and measurable consistency.';

  if (goal === 'weight-loss') {
    primary = byId('weight-loss');
    secondary = style === 'group' ? byId('group-workouts') : byId('nutrition-guidance');
    suggestedTrainer = TRAINERS[0]; // Gopinath S.D — Strength & Nutrition Trainer
    summary =
      'Consistency in structured training paired with sustainable nutrition habits delivers the strongest foundation for long-term weight loss.';
  } else if (goal === 'muscle') {
    primary = byId('muscle-building');
    secondary = byId('nutrition-guidance');
    suggestedTrainer = TRAINERS[0];
    summary =
      'Progressive resistance volume paired with balanced daily eating supports steady lean muscle development over time.';
  } else if (goal === 'stamina') {
    primary = byId('cardio-training');
    secondary = style === 'group' ? byId('group-workouts') : byId('functional-training');
    suggestedTrainer = TRAINERS[2]; // M. Naveen Kumar — Fitness Trainer
    summary =
      'A blend of endurance work and dynamic conditioning builds aerobic capacity while keeping workouts engaging.';
  } else if (goal === 'functional') {
    primary = byId('functional-training');
    secondary = byId('strength-training');
    suggestedTrainer = TRAINERS[1]; // Suresh Kumar S.D — Strength & Functional Trainer
    summary =
      'Movement-focused conditioning paired with core strength helps you build durability and athleticism for everyday life.';
  } else if (goal === 'guidance' || style === 'coached') {
    primary = byId('personal-training');
    secondary = goal === 'strength' ? byId('strength-training') : byId('weight-loss');
    suggestedTrainer = TRAINERS[3]; // Yasmin — Floor & Strength Trainer
    summary =
      'Direct coaching accelerates safe technique learning and keeps every session aligned with your individual schedule.';
  } else if (experience === 'beginner') {
    primary = byId('strength-training');
    secondary = byId('personal-training');
    suggestedTrainer = TRAINERS[3];
    summary =
      'Starting with foundational movement patterns and attentive floor guidance helps new lifters progress safely from day one.';
  } else if (style === 'group') {
    secondary = byId('group-workouts');
    suggestedTrainer = TRAINERS[1];
  }

  if (secondary.id === primary.id) {
    secondary = byId('nutrition-guidance');
  }

  return { primary, secondary, suggestedTrainer, summary };
}

export function ProgramFinder({ onBookProgram }: ProgramFinderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [goal, setGoal] = useState<string>(Q1_GOALS[0].id);
  const [experience, setExperience] = useState<string>(Q2_EXPERIENCE[0].id);
  const [style, setStyle] = useState<string>(Q3_STYLE[0].id);

  const result = getRecommendation(goal, experience, style);

  const handleRestart = () => {
    setStep(1);
    setGoal(Q1_GOALS[0].id);
    setExperience(Q2_EXPERIENCE[0].id);
    setStyle(Q3_STYLE[0].id);
  };

  return (
    <section
      id="program-finder"
      className="relative bg-[#141414] border-t border-[#292929] py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Intro */}
          <Reveal className="lg:col-span-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Quick Matcher
            </p>
            <h2 className="font-display-tight text-[clamp(2.6rem,5vw,4.25rem)] uppercase text-white text-balance">
              Not Sure Where
              <br />
              To Start?
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1A1] max-w-sm">
              Answer three quick questions and we&apos;ll point you to the training track that best fits your current goal and preferred pace.
            </p>

            {/* Step Indicator */}
            <div className="mt-8 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] tabular-nums">
              {[1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => step < 4 && setStep(idx as 1 | 2 | 3)}
                  className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                    step === idx || (step === 4 && idx === 3)
                      ? 'border-[#C8FF00] text-white'
                      : step > idx
                      ? 'border-[#C8FF00]/40 text-[#A1A1A1]'
                      : 'border-[#292929] text-[#666666]'
                  }`}
                >
                  0{idx}
                </button>
              ))}
              {step === 4 && (
                <span className="ml-2 text-[#C8FF00]">Your Match</span>
              )}
            </div>
          </Reveal>

          {/* Right Interactive Quiz Panel */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-[#292929] bg-[#090909] p-6 sm:p-9 min-h-[340px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="q1"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8FF00] mb-2">
                      Question 01 / 03
                    </p>
                    <h3 className="font-display-tight text-3xl uppercase text-white mb-6">
                      What Is Your Primary Goal?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {Q1_GOALS.map((item) => {
                        const active = goal === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setGoal(item.id);
                              setStep(2);
                            }}
                            className={`text-left p-4 border transition-colors cursor-pointer group ${
                              active
                                ? 'border-[#C8FF00] bg-[#1B1B1B]'
                                : 'border-[#292929] bg-[#141414] hover:border-[#C8FF00]'
                            }`}
                          >
                            <p className="text-[14px] font-bold uppercase tracking-[0.06em] text-white group-hover:text-[#C8FF00] transition-colors">
                              {item.label}
                            </p>
                            <p className="mt-1 text-[12px] text-[#A1A1A1]">{item.hint}</p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="q2"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8FF00] mb-2">
                      Question 02 / 03
                    </p>
                    <h3 className="font-display-tight text-3xl uppercase text-white mb-6">
                      Where Are You Starting From?
                    </h3>
                    <div className="space-y-3">
                      {Q2_EXPERIENCE.map((item) => {
                        const active = experience === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setExperience(item.id);
                              setStep(3);
                            }}
                            className={`w-full text-left p-4 sm:p-5 border transition-colors cursor-pointer flex items-center justify-between gap-4 group ${
                              active
                                ? 'border-[#C8FF00] bg-[#1B1B1B]'
                                : 'border-[#292929] bg-[#141414] hover:border-[#C8FF00]'
                            }`}
                          >
                            <div>
                              <p className="text-[15px] font-bold uppercase tracking-[0.06em] text-white group-hover:text-[#C8FF00] transition-colors">
                                {item.label}
                              </p>
                              <p className="mt-1 text-[13px] text-[#A1A1A1]">{item.hint}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#A1A1A1] group-hover:text-[#C8FF00] shrink-0" />
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1] hover:text-white cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Previous Question
                    </button>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="q3"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8FF00] mb-2">
                      Question 03 / 03
                    </p>
                    <h3 className="font-display-tight text-3xl uppercase text-white mb-6">
                      How Do You Prefer To Train?
                    </h3>
                    <div className="space-y-3">
                      {Q3_STYLE.map((item) => {
                        const active = style === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setStyle(item.id);
                              setStep(4);
                            }}
                            className={`w-full text-left p-4 sm:p-5 border transition-colors cursor-pointer flex items-center justify-between gap-4 group ${
                              active
                                ? 'border-[#C8FF00] bg-[#1B1B1B]'
                                : 'border-[#292929] bg-[#141414] hover:border-[#C8FF00]'
                            }`}
                          >
                            <div>
                              <p className="text-[15px] font-bold uppercase tracking-[0.06em] text-white group-hover:text-[#C8FF00] transition-colors">
                                {item.label}
                              </p>
                              <p className="mt-1 text-[13px] text-[#A1A1A1]">{item.hint}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#A1A1A1] group-hover:text-[#C8FF00] shrink-0" />
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1] hover:text-white cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Previous Question
                    </button>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="result"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8FF00]">
                          Recommended Starting Track
                        </p>
                        <h3 className="font-display-tight text-4xl sm:text-5xl uppercase text-white mt-1">
                          {result.primary.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1] hover:text-[#C8FF00] transition-colors shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Retake
                      </button>
                    </div>

                    <p className="text-[15px] leading-relaxed text-[#D4D4D4]">
                      {result.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#292929]">
                      <div className="p-4 border-r border-b border-[#292929] bg-[#141414]">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1]">
                          Pair With
                        </p>
                        <p className="mt-1 text-[15px] font-bold text-white uppercase">
                          {result.secondary.title}
                        </p>
                      </div>
                      <div className="p-4 border-r border-b border-[#292929] bg-[#141414]">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1]">
                          Floor Coach Contact
                        </p>
                        <p className="mt-1 text-[15px] font-bold text-white">
                          {result.suggestedTrainer.name}
                        </p>
                        <p className="text-[12px] text-[#C8FF00]">{result.suggestedTrainer.role}</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onBookProgram(
                            result.primary.title,
                            Q1_GOALS.find((g) => g.id === goal)?.label
                          )
                        }
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#C8FF00] text-[#090909] text-[12px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#d7ff40] transition-colors cursor-pointer"
                      >
                        Book Free Trial For {result.primary.title}
                        <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
