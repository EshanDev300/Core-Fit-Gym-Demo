import { useMemo, useState } from 'react';
import { Calculator, Flame, Sparkles, Target } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import Magnet from './reactbits/Magnet';

export default function FitnessCalculator({ onOpenTrial }) {
  const [gender, setGender] = useState('gents');
  const [weight, setWeight] = useState(74); // kg
  const [height, setHeight] = useState(174); // cm
  const [goal, setGoal] = useState('recomp'); // fatloss | recomp | muscle

  const stats = useMemo(() => {
    const hMeters = height / 100;
    const bmi = hMeters > 0 ? +(weight / (hMeters * hMeters)).toFixed(1) : 0;

    let category = 'Healthy Athletic';
    if (bmi < 18.5) category = 'Lean / Underweight';
    else if (bmi >= 25 && bmi < 30) category = 'Overweight';
    else if (bmi >= 30) category = 'High Body Fat';

    const baseBmr =
      gender === 'gents'
        ? 10 * weight + 6.25 * height - 5 * 26 + 5
        : 10 * weight + 6.25 * height - 5 * 26 - 161;
    const maintenance = Math.round(baseBmr * 1.55);

    const calories =
      goal === 'fatloss'
        ? maintenance - 450
        : goal === 'muscle'
          ? maintenance + 320
          : maintenance;

    const protein = Math.round(weight * (goal === 'muscle' ? 2.1 : 1.8));
    const recommendedProgram =
      goal === 'fatloss'
        ? gender === 'ladies'
          ? 'Ladies Fat-Burn HIIT + Core Sculpt'
          : 'Metabolic Fat Burn (HIIT) + Boxing'
        : goal === 'muscle'
          ? 'Strength & Hypertrophy Split'
          : '1-on-1 Body Recomposition';

    return { bmi, category, calories, protein, recommendedProgram };
  }, [gender, weight, height, goal]);

  return (
    <SpotlightCard className="p-6 sm:p-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f97316]/30 bg-[#f97316]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#f97316]">
            <Calculator className="h-3.5 w-3.5" />
            Interactive Body & Macro Estimator
          </div>

          <h3 className="font-display text-3xl tracking-wide text-white sm:text-4xl">
            DIAL IN YOUR <span className="text-[#f97316]">TRANSFORMATION</span> TARGETS
          </h3>

          {/* Wing / Gender */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'gents', label: 'Gents Wing' },
              { id: 'ladies', label: 'Ladies Wing' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setGender(item.id)}
                className={`cursor-target rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  gender === item.id
                    ? 'border-[#f97316] bg-[#f97316] text-black shadow-[0_0_24px_rgba(249,115,22,0.35)]'
                    : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/25'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Sliders */}
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block space-y-2 rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="flex justify-between text-xs font-medium text-zinc-400">
                <span>WEIGHT</span>
                <span className="font-mono text-sm font-bold text-white">{weight} kg</span>
              </div>
              <input
                type="range"
                min={40}
                max={140}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full accent-[#f97316]"
              />
            </label>

            <label className="block space-y-2 rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="flex justify-between text-xs font-medium text-zinc-400">
                <span>HEIGHT</span>
                <span className="font-mono text-sm font-bold text-white">{height} cm</span>
              </div>
              <input
                type="range"
                min={140}
                max={205}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full accent-[#f97316]"
              />
            </label>
          </div>

          {/* Goal selector */}
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'fatloss', label: 'Fat Loss' },
              { id: 'recomp', label: 'Tone & Fit' },
              { id: 'muscle', label: 'Build Muscle' },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGoal(g.id)}
                className={`cursor-target rounded-xl border px-3 py-2.5 text-xs font-semibold sm:text-sm transition ${
                  goal === g.id
                    ? 'border-[#f97316] bg-[#f97316]/20 text-[#f97316]'
                    : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Output HUD */}
        <div className="rounded-2xl border border-[#f97316]/30 bg-gradient-to-br from-[#14151b] to-[#08090c] p-6 lg:col-span-5">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Your Live Metrics
              </p>
              <p className="text-lg font-bold text-white">{stats.category}</p>
            </div>
            <div className="rounded-xl bg-[#f97316]/15 px-3 py-2 text-right">
              <span className="block font-mono text-[10px] uppercase text-[#f97316]">BMI</span>
              <span className="font-mono text-2xl font-bold text-white">{stats.bmi}</span>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-black/50 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs text-zinc-400">
                <Flame className="h-3.5 w-3.5 text-[#f97316]" />
                Daily Calories
              </div>
              <p className="font-mono text-xl font-bold text-white">{stats.calories} kcal</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/50 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs text-zinc-400">
                <Target className="h-3.5 w-3.5 text-[#f97316]" />
                Daily Protein
              </div>
              <p className="font-mono text-xl font-bold text-white">{stats.protein} g</p>
            </div>
          </div>

          <div className="mb-5 rounded-xl border border-[#f97316]/25 bg-[#f97316]/10 p-3.5">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#f97316]">
              <Sparkles className="h-3.5 w-3.5" />
              Recommended CoreFit Track
            </div>
            <p className="text-sm font-semibold text-white">{stats.recommendedProgram}</p>
          </div>

          <Magnet className="w-full" padding={20} magnetStrength={4}>
            <button
              type="button"
              onClick={() => onOpenTrial(`Free Assessment (${stats.recommendedProgram})`)}
              className="cursor-target w-full rounded-xl bg-[#f97316] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-[#fb923c]"
            >
              Book Free Assessment With Coach
            </button>
          </Magnet>
        </div>
      </div>
    </SpotlightCard>
  );
}
