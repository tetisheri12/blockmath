import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Lang, StackMathStep } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: StackMathStep;
  lang: Lang;
  stacks: number;
  remainder: number;
  onChange: (stacks: number, remainder: number) => void;
  disabled?: boolean;
}

const ITEM_COLORS = {
  iron: 'bg-slate-300 border-slate-100 text-slate-900',
  oak: 'bg-amber-700 border-amber-400 text-amber-100',
  pearl: 'bg-teal-500 border-teal-200 text-slate-950',
  torch: 'bg-orange-500 border-amber-200 text-slate-950',
};

export const StackMathWidget: React.FC<Props> = ({
  step,
  lang,
  stacks,
  remainder,
  onChange,
  disabled,
}) => {
  const currentTotal = stacks * step.stackSize + remainder;
  const isExact =
    stacks === step.expectedStacks && remainder === step.expectedRemainder;
  const maxStacks = 6;
  const maxRemainder = step.stackSize - 1;

  return (
    <div className="flex flex-col items-center gap-6 select-none w-full">
      {/* Live Equation HUD */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-orange-500/15 border border-orange-400/40 text-orange-200 font-bold text-sm">
          {UI_TEXT.targetLabel[lang]}:{' '}
          <span className="font-pixel text-lg text-orange-300 ml-1">
            {step.totalTarget} {step.itemLabel[lang]}
          </span>
        </div>

        <div
          className={`px-4 py-2 rounded-xl border font-mono text-sm font-bold ${
            disabled && isExact
              ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-200'
          }`}
        >
          ({stacks} × {step.stackSize}) + {remainder} ={' '}
          <span className="text-lg">{currentTotal}</span>
        </div>
      </div>

      {/* Visual Minecraft Hotbar */}
      <div className="p-3 rounded-2xl bg-slate-900 border-2 border-slate-700 flex flex-wrap items-center justify-center gap-2.5 shadow-inner">
        {Array.from({ length: Math.max(1, stacks) }).map((_, i) => {
          const filled = i < stacks;
          return (
            <div
              key={`stack-${i}`}
              className={`relative w-16 h-16 rounded-xl border-2 flex items-center justify-center ${
                filled
                  ? 'bg-slate-800 border-orange-400/70'
                  : 'bg-slate-950/60 border-slate-800 border-dashed'
              }`}
            >
              {filled ? (
                <>
                  <div
                    className={`w-8 h-8 rounded-md border-2 ${ITEM_COLORS[step.itemStyle]}`}
                  />
                  <span className="absolute bottom-1 right-1.5 font-mono text-xs font-extrabold text-white drop-shadow">
                    {step.stackSize}
                  </span>
                </>
              ) : (
                <span className="text-xs font-mono text-slate-600">0</span>
              )}
            </div>
          );
        })}

        <span className="text-slate-400 font-pixel font-bold text-xl px-1">
          +
        </span>

        {/* Remainder Slot */}
        <div
          className={`relative w-16 h-16 rounded-xl border-2 flex items-center justify-center ${
            remainder > 0
              ? 'bg-slate-800 border-sky-400/70'
              : 'bg-slate-950/60 border-slate-800 border-dashed'
          }`}
        >
          {remainder > 0 ? (
            <>
              <div
                className={`w-7 h-7 rounded-md border-2 opacity-90 ${ITEM_COLORS[step.itemStyle]}`}
              />
              <span className="absolute bottom-1 right-1.5 font-mono text-xs font-extrabold text-sky-300 drop-shadow">
                {remainder}
              </span>
            </>
          ) : (
            <span className="text-xs font-mono text-slate-600">0</span>
          )}
        </div>
      </div>

      {/* Two Tactile Controls: Stacks & Remainder */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
        {/* Stacks Control */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700 flex flex-col items-center gap-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
            {UI_TEXT.fullStacks[lang]} (×{step.stackSize})
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={disabled || stacks <= 0}
              onClick={() => onChange(Math.max(0, stacks - 1), remainder)}
              className="voxel-btn w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-pixel text-2xl font-bold text-white">
              {stacks}
            </span>
            <button
              type="button"
              disabled={disabled || stacks >= maxStacks}
              onClick={() =>
                onChange(Math.min(maxStacks, stacks + 1), remainder)
              }
              className="voxel-btn w-10 h-10 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:opacity-40 border border-orange-400/60 flex items-center justify-center text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Remainder Control */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700 flex flex-col items-center gap-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
            {UI_TEXT.leftover[lang]} (0–{maxRemainder})
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={disabled || remainder <= 0}
              onClick={() => onChange(stacks, Math.max(0, remainder - 1))}
              className="voxel-btn w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-pixel text-2xl font-bold text-white">
              {remainder}
            </span>
            <button
              type="button"
              disabled={disabled || remainder >= maxRemainder}
              onClick={() =>
                onChange(stacks, Math.min(maxRemainder, remainder + 1))
              }
              className="voxel-btn w-10 h-10 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 border border-sky-400/60 flex items-center justify-center text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
