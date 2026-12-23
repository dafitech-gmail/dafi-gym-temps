import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Info, RotateCcw } from 'lucide-react';
import { Reveal } from './Reveal';

interface NutritionCalculatorProps {
  onBookNutrition: (goal: string, summaryNote: string) => void;
}

type UnitSystem = 'metric' | 'imperial';
type Sex = 'male' | 'female';
type GoalKey = 'loss' | 'maintain' | 'gain';
type PaceKey = 'steady' | 'focused';

interface ActivityOption {
  id: string;
  label: string;
  subtitle: string;
  multiplier: number;
}

const ACTIVITY_LEVELS: ActivityOption[] = [
  { id: 'sedentary', label: 'Sedentary', subtitle: 'Desk routine, minimal exercise', multiplier: 1.2 },
  { id: 'light', label: 'Lightly Active', subtitle: 'Training 1–3 days / week', multiplier: 1.375 },
  { id: 'moderate', label: 'Moderately Active', subtitle: 'Training 3–5 days / week', multiplier: 1.55 },
  { id: 'very', label: 'Very Active', subtitle: 'Training 6–7 days / week', multiplier: 1.725 },
  { id: 'athlete', label: 'Intense Daily', subtitle: 'Physical work or twice-daily training', multiplier: 1.9 },
];

const GOALS: { key: GoalKey; label: string; short: string }[] = [
  { key: 'loss', label: 'Weight Loss', short: 'Calorie deficit' },
  { key: 'maintain', label: 'Maintain', short: 'Hold current weight' },
  { key: 'gain', label: 'Muscle Building', short: 'Calorie surplus' },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function NutritionCalculator({ onBookNutrition }: NutritionCalculatorProps) {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [sex, setSex] = useState<Sex>('male');
  const [age, setAge] = useState<string>('26');
  const [heightCm, setHeightCm] = useState<string>('175');
  const [weightKg, setWeightKg] = useState<string>('74');
  const [heightFt, setHeightFt] = useState<string>('5');
  const [heightIn, setHeightIn] = useState<string>('9');
  const [weightLb, setWeightLb] = useState<string>('163');
  const [activityId, setActivityId] = useState<string>('moderate');
  const [goal, setGoal] = useState<GoalKey>('loss');
  const [pace, setPace] = useState<PaceKey>('steady');
  const [copied, setCopied] = useState(false);

  const handleUnitSwitch = (nextUnit: UnitSystem) => {
    if (nextUnit === unit) return;

    if (nextUnit === 'imperial') {
      const cm = parseFloat(heightCm) || 175;
      const totalInches = cm / 2.54;
      const ft = Math.floor(totalInches / 12);
      const inches = Math.round(totalInches - ft * 12);
      const kg = parseFloat(weightKg) || 74;
      setHeightFt(String(ft));
      setHeightIn(String(inches === 12 ? 0 : inches));
      if (inches === 12) setHeightFt(String(ft + 1));
      setWeightLb(String(Math.round(kg * 2.20462)));
    } else {
      const ft = parseFloat(heightFt) || 5;
      const inches = parseFloat(heightIn) || 9;
      const cm = Math.round((ft * 12 + inches) * 2.54);
      const lb = parseFloat(weightLb) || 163;
      setHeightCm(String(cm));
      setWeightKg(String(Math.round((lb / 2.20462) * 10) / 10));
    }

    setUnit(nextUnit);
  };

  const handleReset = () => {
    setUnit('metric');
    setSex('male');
    setAge('26');
    setHeightCm('175');
    setWeightKg('74');
    setHeightFt('5');
    setHeightIn('9');
    setWeightLb('163');
    setActivityId('moderate');
    setGoal('loss');
    setPace('steady');
    setCopied(false);
  };

  const results = useMemo(() => {
    const safeAge = clamp(parseFloat(age) || 26, 15, 85);
    const kg =
      unit === 'metric'
        ? clamp(parseFloat(weightKg) || 74, 30, 220)
        : clamp((parseFloat(weightLb) || 163) / 2.20462, 30, 220);

    const cm =
      unit === 'metric'
        ? clamp(parseFloat(heightCm) || 175, 120, 230)
        : clamp(((parseFloat(heightFt) || 5) * 12 + (parseFloat(heightIn) || 9)) * 2.54, 120, 230);

    // Mifflin-St Jeor Equation
    const bmrBase = 10 * kg + 6.25 * cm - 5 * safeAge;
    const bmr = Math.round(sex === 'male' ? bmrBase + 5 : bmrBase - 161);

    const activity =
      ACTIVITY_LEVELS.find((item) => item.id === activityId) ?? ACTIVITY_LEVELS[2];
    const tdee = Math.round(bmr * activity.multiplier);

    let adjustment = 0;
    if (goal === 'loss') {
      adjustment = pace === 'steady' ? -350 : -500;
    } else if (goal === 'gain') {
      adjustment = pace === 'steady' ? 250 : 400;
    }

    const safeFloor = sex === 'male' ? 1500 : 1200;
    const rawTarget = tdee + adjustment;
    const targetCalories = Math.max(safeFloor, Math.round(rawTarget / 10) * 10);
    const hitSafeFloor = rawTarget < safeFloor;

    // Macro estimation: protein anchored to bodyweight, fat ~25%, carbs fill remainder
    const proteinPerKg = goal === 'loss' ? 2.0 : goal === 'gain' ? 1.8 : 1.6;
    const proteinGrams = Math.round(clamp(kg * proteinPerKg, 55, 240));
    const proteinCalories = proteinGrams * 4;

    const fatTargetCalories = Math.max(targetCalories * 0.25, kg * 0.7 * 9);
    const fatGrams = Math.round(clamp(fatTargetCalories / 9, 35, 140));
    const fatCalories = fatGrams * 9;

    const remainingCalories = Math.max(200, targetCalories - proteinCalories - fatCalories);
    const carbGrams = Math.round(remainingCalories / 4);
    const carbCalories = carbGrams * 4;

    const macroTotalKcal = proteinCalories + fatCalories + carbCalories;
    const proteinPct = Math.round((proteinCalories / macroTotalKcal) * 100);
    const fatPct = Math.round((fatCalories / macroTotalKcal) * 100);
    const carbPct = Math.max(0, 100 - proteinPct - fatPct);

    const goalLabel =
      goal === 'loss'
        ? 'Weight Loss'
        : goal === 'gain'
        ? 'Muscle Building'
        : 'Weight Maintenance';

    const waterLiters = Math.round((kg * 0.035) * 10) / 10;

    return {
      kg,
      cm,
      bmr,
      tdee,
      targetCalories,
      adjustment,
      hitSafeFloor,
      safeFloor,
      proteinGrams,
      proteinCalories,
      proteinPct,
      fatGrams,
      fatCalories,
      fatPct,
      carbGrams,
      carbCalories,
      carbPct,
      goalLabel,
      waterLiters,
    };
  }, [unit, sex, age, heightCm, weightKg, heightFt, heightIn, weightLb, activityId, goal, pace]);

  const summaryText = [
    `Estimated Daily Targets (${results.goalLabel})`,
    `Calories: ${results.targetCalories.toLocaleString()} kcal / day`,
    `Protein: ${results.proteinGrams}g (${results.proteinPct}%)`,
    `Carbohydrates: ${results.carbGrams}g (${results.carbPct}%)`,
    `Fats: ${results.fatGrams}g (${results.fatPct}%)`,
    `Estimated BMR: ${results.bmr.toLocaleString()} kcal · Maintenance: ${results.tdee.toLocaleString()} kcal`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="nutrition-calculator"
      className="relative bg-[#090909] border-t border-[#292929] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#C8FF00] mb-4">
              Nutrition Tool
            </p>
            <h2 className="font-display-tight text-[clamp(2.8rem,5.5vw,4.85rem)] uppercase text-white text-balance">
              Daily Calorie &amp;
              <br />
              Macro Calculator.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:max-w-md">
            <p className="text-[15px] leading-relaxed text-[#A1A1A1]">
              Estimate your starting daily calories, protein, carbohydrates, and fats for weight loss or muscle building using the Mifflin-St Jeor equation.
            </p>
          </Reveal>
        </div>

        {/* Calculator Split Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Inputs Panel */}
          <Reveal className="lg:col-span-6 flex">
            <div className="w-full border border-[#292929] bg-[#141414] p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Top Controls: Unit Switch + Reset */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#292929]">
                  <div
                    role="group"
                    aria-label="Measurement units"
                    className="inline-flex border border-[#292929] bg-[#090909] w-full sm:w-auto"
                  >
                    <button
                      type="button"
                      onClick={() => handleUnitSwitch('metric')}
                      className={`flex-1 sm:flex-initial px-3.5 sm:px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                        unit === 'metric'
                          ? 'bg-[#C8FF00] text-[#090909]'
                          : 'text-[#A1A1A1] hover:text-white'
                      }`}
                    >
                      Metric (kg / cm)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUnitSwitch('imperial')}
                      className={`flex-1 sm:flex-initial px-3.5 sm:px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                        unit === 'imperial'
                          ? 'bg-[#C8FF00] text-[#090909]'
                          : 'text-[#A1A1A1] hover:text-white'
                      }`}
                    >
                      Imperial (lb / ft)
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1] hover:text-[#C8FF00] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>

                {/* Biological Sex & Age */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2">
                      Sex (For BMR Formula)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['male', 'female'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSex(option)}
                          className={`py-3 border text-[12px] font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                            sex === option
                              ? 'border-[#C8FF00] bg-[#1B1B1B] text-[#C8FF00]'
                              : 'border-[#292929] bg-[#090909] text-[#A1A1A1] hover:text-white'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-age"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                    >
                      Age (Years)
                    </label>
                    <input
                      id="calc-age"
                      type="number"
                      min={15}
                      max={85}
                      inputMode="numeric"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[15px] font-semibold text-white tabular-nums focus:border-[#C8FF00] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Height & Weight */}
                {unit === 'metric' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="calc-height-cm"
                        className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                      >
                        Height (cm)
                      </label>
                      <input
                        id="calc-height-cm"
                        type="number"
                        min={120}
                        max={230}
                        inputMode="numeric"
                        value={heightCm}
                        onChange={(e) => setHeightCm(e.target.value)}
                        className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[15px] font-semibold text-white tabular-nums focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="calc-weight-kg"
                        className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                      >
                        Weight (kg)
                      </label>
                      <input
                        id="calc-weight-kg"
                        type="number"
                        min={30}
                        max={220}
                        step="0.5"
                        inputMode="decimal"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                        className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[15px] font-semibold text-white tabular-nums focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="calc-height-ft"
                        className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                      >
                        Height (ft)
                      </label>
                      <input
                        id="calc-height-ft"
                        type="number"
                        min={4}
                        max={7}
                        inputMode="numeric"
                        value={heightFt}
                        onChange={(e) => setHeightFt(e.target.value)}
                        className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[15px] font-semibold text-white tabular-nums focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="calc-height-in"
                        className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                      >
                        Inches (in)
                      </label>
                      <input
                        id="calc-height-in"
                        type="number"
                        min={0}
                        max={11}
                        inputMode="numeric"
                        value={heightIn}
                        onChange={(e) => setHeightIn(e.target.value)}
                        className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[15px] font-semibold text-white tabular-nums focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="calc-weight-lb"
                        className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                      >
                        Weight (lb)
                      </label>
                      <input
                        id="calc-weight-lb"
                        type="number"
                        min={66}
                        max={485}
                        inputMode="decimal"
                        value={weightLb}
                        onChange={(e) => setWeightLb(e.target.value)}
                        className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[15px] font-semibold text-white tabular-nums focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Activity Level */}
                <div>
                  <label
                    htmlFor="calc-activity"
                    className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2"
                  >
                    Weekly Activity Level
                  </label>
                  <select
                    id="calc-activity"
                    value={activityId}
                    onChange={(e) => setActivityId(e.target.value)}
                    className="w-full px-4 py-3 bg-[#090909] border border-[#292929] text-[14px] font-medium text-white focus:border-[#C8FF00] focus:outline-none cursor-pointer"
                  >
                    {ACTIVITY_LEVELS.map((level) => (
                      <option key={level.id} value={level.id} className="bg-[#090909]">
                        {level.label} — {level.subtitle}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Primary Goal */}
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2">
                    Target Goal
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {GOALS.map((item) => {
                      const active = goal === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setGoal(item.key)}
                          className={`p-3.5 border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#C8FF00] bg-[#1B1B1B]'
                              : 'border-[#292929] bg-[#090909] hover:border-white/30'
                          }`}
                        >
                          <p
                            className={`text-[13px] font-bold uppercase tracking-[0.06em] ${
                              active ? 'text-[#C8FF00]' : 'text-white'
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="text-[11px] text-[#A1A1A1] mt-0.5">{item.short}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pace Toggle for Loss / Gain */}
                {goal !== 'maintain' && (
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4D4D4] mb-2">
                      Target Pace
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPace('steady')}
                        className={`p-3 border text-left transition-colors cursor-pointer ${
                          pace === 'steady'
                            ? 'border-[#C8FF00] bg-[#1B1B1B]'
                            : 'border-[#292929] bg-[#090909] hover:border-white/30'
                        }`}
                      >
                        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                          Steady
                        </p>
                        <p className="text-[11px] text-[#A1A1A1] tabular-nums mt-0.5">
                          {goal === 'loss' ? '-350 kcal / day deficit' : '+250 kcal / day surplus'}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPace('focused')}
                        className={`p-3 border text-left transition-colors cursor-pointer ${
                          pace === 'focused'
                            ? 'border-[#C8FF00] bg-[#1B1B1B]'
                            : 'border-[#292929] bg-[#090909] hover:border-white/30'
                        }`}
                      >
                        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                          Focused
                        </p>
                        <p className="text-[11px] text-[#A1A1A1] tabular-nums mt-0.5">
                          {goal === 'loss' ? '-500 kcal / day deficit' : '+400 kcal / day surplus'}
                        </p>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Right: Live Results Display */}
          <Reveal delay={0.1} className="lg:col-span-6 flex">
            <div className="w-full border border-[#292929] bg-[#1B1B1B] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                {/* Hero Target Number */}
                <div className="pb-6 border-b border-[#292929] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8FF00]">
                      Estimated Daily Target · {results.goalLabel}
                    </p>
                    <p
                      aria-live="polite"
                      className="font-display-tight text-[clamp(3.8rem,7vw,5.75rem)] leading-none text-white tabular-nums mt-2"
                    >
                      {results.targetCalories.toLocaleString()}{' '}
                      <span className="text-[28px] sm:text-[34px] text-[#C8FF00]">kcal</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#292929] bg-[#141414] text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4D4D4] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors self-start sm:self-end cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C8FF00]" />
                        <span className="text-[#C8FF00]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Targets</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Safe Floor Notice */}
                {results.hitSafeFloor && (
                  <p className="mt-4 text-[12px] text-[#D4D4D4] flex items-start gap-2 bg-[#141414] border border-[#292929] p-3">
                    <Info className="w-4 h-4 text-[#C8FF00] shrink-0 mt-0.5" />
                    <span>
                      Adjusted up to a general minimum floor of{' '}
                      <strong className="tabular-nums text-white">{results.safeFloor} kcal/day</strong>.
                      Avoid extreme deficits without professional guidance.
                    </span>
                  </p>
                )}

                {/* Proportional Macro Distribution Bar */}
                <div className="mt-7">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1] mb-2.5">
                    <span>Daily Macro Split</span>
                    <span className="tabular-nums">
                      P {results.proteinPct}% · C {results.carbPct}% · F {results.fatPct}%
                    </span>
                  </div>
                  <div className="h-3 w-full flex overflow-hidden bg-[#090909] border border-[#292929]">
                    <div
                      style={{ width: `${results.proteinPct}%` }}
                      className="h-full bg-[#C8FF00] transition-all duration-300"
                      title={`Protein ${results.proteinPct}%`}
                    />
                    <div
                      style={{ width: `${results.carbPct}%` }}
                      className="h-full bg-white transition-all duration-300"
                      title={`Carbohydrates ${results.carbPct}%`}
                    />
                    <div
                      style={{ width: `${results.fatPct}%` }}
                      className="h-full bg-[#666666] transition-all duration-300"
                      title={`Fats ${results.fatPct}%`}
                    />
                  </div>
                </div>

                {/* 3 Macro Columns */}
                <div className="mt-6 grid grid-cols-1 min-[420px]:grid-cols-3 border-t border-l border-[#292929]">
                  <div className="p-4 sm:p-5 border-r border-b border-[#292929] bg-[#141414]">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2.5 h-2.5 bg-[#C8FF00] shrink-0" aria-hidden="true" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1]">
                        Protein
                      </span>
                    </div>
                    <p className="font-display-tight text-[36px] sm:text-[42px] leading-none text-white tabular-nums">
                      {results.proteinGrams}g
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#A1A1A1] tabular-nums">
                      {results.proteinCalories} kcal · {results.proteinPct}%
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 border-r border-b border-[#292929] bg-[#141414]">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2.5 h-2.5 bg-white shrink-0" aria-hidden="true" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1]">
                        Carbs
                      </span>
                    </div>
                    <p className="font-display-tight text-[36px] sm:text-[42px] leading-none text-white tabular-nums">
                      {results.carbGrams}g
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#A1A1A1] tabular-nums">
                      {results.carbCalories} kcal · {results.carbPct}%
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 border-r border-b border-[#292929] bg-[#141414]">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2.5 h-2.5 bg-[#666666] shrink-0" aria-hidden="true" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#A1A1A1]">
                        Fats
                      </span>
                    </div>
                    <p className="font-display-tight text-[36px] sm:text-[42px] leading-none text-white tabular-nums">
                      {results.fatGrams}g
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#A1A1A1] tabular-nums">
                      {results.fatCalories} kcal · {results.fatPct}%
                    </p>
                  </div>
                </div>

                {/* Secondary Reference Row */}
                <div className="mt-5 grid grid-cols-1 min-[420px]:grid-cols-3 gap-3 text-[12px] tabular-nums">
                  <div className="p-3 border border-[#292929] bg-[#141414]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1]">
                      Basal Rate (BMR)
                    </p>
                    <p className="text-[15px] font-bold text-white mt-0.5">
                      {results.bmr.toLocaleString()} kcal
                    </p>
                  </div>
                  <div className="p-3 border border-[#292929] bg-[#141414]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1]">
                      Maintenance
                    </p>
                    <p className="text-[15px] font-bold text-white mt-0.5">
                      {results.tdee.toLocaleString()} kcal
                    </p>
                  </div>
                  <div className="p-3 border border-[#292929] bg-[#141414]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A1]">
                      Water Baseline
                    </p>
                    <p className="text-[15px] font-bold text-white mt-0.5">
                      {results.waterLiters} L / day
                    </p>
                  </div>
                </div>
              </div>

              {/* Action + Honest Disclaimer */}
              <div className="mt-8 pt-6 border-t border-[#292929] space-y-4">
                <button
                  type="button"
                  onClick={() => onBookNutrition(results.goalLabel, summaryText)}
                  className="w-full py-4 bg-[#C8FF00] text-[#090909] text-[13px] font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 hover:bg-[#d7ff40] transition-colors cursor-pointer"
                >
                  Discuss Targets With A Coach
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </button>
                <p className="text-[12px] leading-relaxed text-[#A1A1A1]">
                  Estimates only — based on the Mifflin-St Jeor equation and general sports-nutrition ranges, not medical advice. Connect with{' '}
                  <span className="text-white font-semibold">Gopinath S.D</span> (Strength &amp; Nutrition Trainer) or a registered nutrition professional to tailor targets to your health profile.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
