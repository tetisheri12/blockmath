import React from 'react';
import { ChestFractionStep, Lang } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: ChestFractionStep;
  lang: Lang;
  filledSlots: Set<number>;
  onChange: (next: Set<number>) => void;
  disabled?: boolean;
}

const ITEM_VISUALS = {
  emerald: {
    bg: 'bg-emerald-500/20 border-emerald-400/70',
    gem: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]',
    shape: 'rotate-45 rounded-sm',
  },
  diamond: {
    bg: 'bg-cyan-500/20 border-cyan-400/70',
    gem: 'bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.7)]',
    shape: 'rotate-45 rounded-md',
  },
  gold: {
    bg: 'bg-amber-500/20 border-amber-400/70',
    gem: 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)]',
    shape: 'rounded-sm w-7 h-4',
  },
  redstone: {
    bg: 'bg-rose-500/20 border-rose-400/70',
    gem: 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.7)]',
    shape: 'rounded-full',
  },
};

export const ChestFractionWidget: React.FC<Props> = ({
  step,
  lang,
  filledSlots,
  onChange,
  disabled,
}) => {
  const count = filledSlots.size;
  const pct = Math.round((count / step.totalSlots) * 100);
  const visual = ITEM_VISUALS[step.itemType];

  const toggleSlot = (idx: number) => {
    if (disabled) return;
    const next = new Set(filledSlots);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);
    onChange(next);
  };

  return (
    <div className="flex flex-col items-center gap-5 select-none">
      {/* Target + Live readout */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 font-bold text-sm">
          {UI_TEXT.targetLabel[lang]}:{' '}
          <span className="font-pixel text-lg text-amber-300 ml-1">
            {step.fractionLabel}
          </span>
        </div>
        <div className="px-4 py-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-200 font-bold text-sm">
          {UI_TEXT.filledLabel[lang]}:{' '}
          <span className="font-pixel text-lg text-white ml-1">
            {count}/{step.totalSlots}
          </span>{' '}
          <span className="text-xs text-slate-400">({pct}%)</span>
        </div>
      </div>

      {/* Minecraft-style Chest Container */}
      <div className="p-4 rounded-2xl bg-amber-950/50 border-2 border-amber-700/60 shadow-block">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${step.cols}, minmax(0, 1fr))`,
            gap: '8px',
          }}
        >
          {Array.from({ length: step.totalSlots }).map((_, idx) => {
            const isFilled = filledSlots.has(idx);
            return (
              <button
                key={idx}
                type="button"
                disabled={disabled}
                onClick={() => toggleSlot(idx)}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl border-2 transition-all duration-100 flex items-center justify-center ${
                  isFilled
                    ? `${visual.bg} scale-[0.98]`
                    : 'bg-slate-900/80 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
                }`}
                aria-label={`Slot ${idx + 1}`}
              >
                {isFilled ? (
                  <div
                    className={`${
                      step.itemType === 'gold' ? 'w-8 h-5' : 'w-6 h-6'
                    } ${visual.gem} ${visual.shape} transition-transform`}
                  />
                ) : (
                  <span className="text-xs font-mono text-slate-600">
                    {idx + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual HP / Progress Bar */}
      <div className="w-full max-w-sm">
        <div className="h-3 w-full rounded-full bg-slate-800 border border-slate-700 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
};
