import React, { useState } from 'react';
import { Dices, Gem, Minus, Plus } from 'lucide-react';
import { Lang, LootProbabilityStep } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: LootProbabilityStep;
  lang: Lang;
  value: number;
  onChange: (next: number) => void;
  disabled?: boolean;
}

export const LootProbabilityWidget: React.FC<Props> = ({
  step,
  lang,
  value,
  onChange,
  disabled,
}) => {
  const [lastRoll, setLastRoll] = useState<number | null>(null);

  if (step.mode === 'loot-chance') {
    const total = step.totalSlots ?? 8;
    const pct = Math.round((value / total) * 100);
    const matched = value === step.targetRare;

    const handleRoll = () => {
      const idx = Math.floor(Math.random() * total);
      setLastRoll(idx);
    };

    return (
      <div className="flex flex-col items-center gap-5 select-none w-full">
        {/* HUD */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-indigo-500/15 border border-indigo-400/40 text-indigo-200 font-bold text-sm">
            {UI_TEXT.targetLabel[lang]}:{' '}
            <span className="font-pixel text-lg text-indigo-300 ml-1">
              {step.targetLabel}
            </span>
          </div>
          <div
            className={`px-4 py-2 rounded-xl border font-bold text-sm ${
              disabled && matched
                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
                : 'bg-slate-800 border-slate-700 text-slate-200'
            }`}
          >
            {UI_TEXT.dropChance[lang]}:{' '}
            <span className="font-pixel text-lg ml-1">
              {value}/{total}
            </span>{' '}
            <span className="text-xs opacity-80">({pct}%)</span>
          </div>
        </div>

        {/* Loot Table Slots */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-4 rounded-2xl bg-slate-900 border-2 border-slate-700 max-w-md">
          {Array.from({ length: total }).map((_, i) => {
            const isRare = i < value;
            const isRolled = lastRoll === i;
            return (
              <div
                key={i}
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                  isRare
                    ? 'bg-cyan-500/25 border-cyan-300 text-cyan-200'
                    : 'bg-slate-800 border-slate-700 text-slate-500'
                } ${isRolled ? 'ring-2 ring-amber-400 scale-110' : ''}`}
              >
                {isRare ? (
                  <Gem className="w-5 h-5 text-cyan-300" />
                ) : (
                  <div className="w-4 h-4 rounded-sm bg-slate-600" />
                )}
              </div>
            );
          })}
        </div>

        {/* Adjust + Test Roll */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={disabled || value <= 0}
            onClick={() => onChange(Math.max(0, value - 1))}
            className="voxel-btn w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
          >
            <Minus className="w-4 h-4" />
          </button>

          <span className="px-4 py-2 rounded-xl bg-indigo-600 border border-indigo-300/60 font-pixel font-bold text-white">
            {value} 💎
          </span>

          <button
            type="button"
            disabled={disabled || value >= total}
            onClick={() => onChange(Math.min(total, value + 1))}
            className="voxel-btn w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 border border-indigo-300/60 flex items-center justify-center text-white"
          >
            <Plus className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleRoll}
            className="voxel-btn ml-2 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-block-amber"
          >
            <Dices className="w-4 h-4" />
            {lang === 'sv' ? 'Testa slump!' : 'Test Roll!'}
          </button>
        </div>
      </div>
    );
  }

  // Average Towers mode
  const towers = step.towers ?? [2, 4, 6, 8];
  const minAvg = step.minAvg ?? 1;
  const maxAvg = step.maxAvg ?? 10;
  const maxVal = Math.max(...towers, maxAvg);

  return (
    <div className="flex flex-col items-center gap-5 select-none w-full">
      {/* Bar chart with mathematically aligned average line */}
      <div className="w-full max-w-md p-4 pt-8 rounded-2xl bg-slate-900 border-2 border-slate-700 flex flex-col gap-2">
        {/* Shared Plot Area: bars & average line share exact 0..100% height */}
        <div className="relative h-40 w-full flex items-end justify-around gap-3 px-2 border-b border-slate-700/80">
          {/* Horizontal Average Line */}
          <div
            className="absolute left-0 right-0 border-t-2 border-dashed border-amber-400 transition-all duration-200 pointer-events-none z-10 flex justify-end"
            style={{ bottom: `${(value / maxVal) * 100}%` }}
          >
            <span className="-mt-6 px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-mono text-xs font-extrabold shadow">
              {UI_TEXT.averageLine[lang]}: {value}
            </span>
          </div>

          {towers.map((h, i) => (
            <div
              key={i}
              className="relative flex-1 h-full flex items-end justify-center"
            >
              <div
                className="relative w-11 sm:w-14 rounded-t-xl bg-gradient-to-t from-indigo-600 to-cyan-400 border-2 border-b-0 border-cyan-200/60 transition-all flex justify-center"
                style={{ height: `${(h / maxVal) * 100}%` }}
              >
                <span className="absolute -top-5 font-mono text-xs font-bold text-indigo-300">
                  {h}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Day Labels Row */}
        <div className="flex items-center justify-around gap-3 px-2">
          {towers.map((_, i) => (
            <span
              key={i}
              className="flex-1 text-center text-[11px] font-bold text-slate-400"
            >
              {lang === 'sv' ? `Dag ${i + 1}` : `Day ${i + 1}`}
            </span>
          ))}
        </div>
      </div>

      {/* Controls for Average Guess */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          disabled={disabled || value <= minAvg}
          onClick={() => onChange(Math.max(minAvg, value - 1))}
          className="voxel-btn w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
        >
          <Minus className="w-4 h-4" />
        </button>

        <div className="px-5 py-2 rounded-xl bg-indigo-600 border-2 border-indigo-300/70 font-pixel text-xl font-bold text-white">
          {UI_TEXT.averageLine[lang]} = {value}
        </div>

        <button
          type="button"
          disabled={disabled || value >= maxAvg}
          onClick={() => onChange(Math.min(maxAvg, value + 1))}
          className="voxel-btn w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 border border-indigo-300/70 flex items-center justify-center text-white"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
