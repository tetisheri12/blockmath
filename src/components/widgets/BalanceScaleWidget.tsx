import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { BalanceScaleStep, Lang } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: BalanceScaleStep;
  lang: Lang;
  guess: number;
  onChange: (next: number) => void;
  disabled?: boolean;
}

export const BalanceScaleWidget: React.FC<Props> = ({
  step,
  lang,
  guess,
  onChange,
  disabled,
}) => {
  const leftTotal = step.leftX * guess + step.leftConst;
  const rightTotal = step.rightConst;
  const diff = leftTotal - rightTotal;
  const isBalanced = diff === 0;

  // Tilt angle in degrees: negative tilts left down (heavier), positive tilts right down
  const tiltDeg = Math.max(-14, Math.min(14, -diff * 2.2));

  const equationStr =
    step.leftConst > 0
      ? `${step.leftX === 1 ? '' : step.leftX}x + ${step.leftConst} = ${step.rightConst}`
      : `${step.leftX}x = ${step.rightConst}`;

  return (
    <div className="flex flex-col items-center gap-6 select-none w-full">
      {/* Equation Display */}
      <div className="px-5 py-2.5 rounded-2xl bg-violet-500/15 border border-violet-400/40 font-pixel text-xl sm:text-2xl font-bold text-violet-200 tracking-wide">
        {equationStr}
      </div>

      {/* Balance Status Badge */}
      <div
        className={`text-sm font-bold px-4 py-1.5 rounded-full border transition-colors ${
          isBalanced
            ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
            : 'bg-slate-800 border-slate-700 text-slate-300'
        }`}
      >
        {isBalanced
          ? UI_TEXT.balanced[lang]
          : diff < 0
          ? UI_TEXT.tooLight[lang]
          : UI_TEXT.tooHeavy[lang]}
      </div>

      {/* Visual Tilting Scale */}
      <div className="relative w-full max-w-md pt-6 pb-4 flex flex-col items-center">
        {/* Beam */}
        <div
          className="w-full flex items-end justify-between px-2 transition-transform duration-300 ease-out"
          style={{ transform: `rotate(${tiltDeg}deg)` }}
        >
          {/* Left Pan */}
          <div className="flex flex-col items-center w-[44%]">
            <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[68px] p-2 rounded-xl bg-slate-900/70 border border-slate-700/80 w-full">
              {Array.from({ length: step.leftX }).map((_, i) => (
                <div
                  key={`x-${i}`}
                  className="w-10 h-10 rounded-lg bg-violet-600 border-2 border-violet-300/80 shadow-block-violet flex items-center justify-center font-pixel font-bold text-white text-sm"
                >
                  x
                </div>
              ))}
              {step.leftConst > 0 && (
                <div className="px-2.5 py-1.5 rounded-lg bg-emerald-600/90 border border-emerald-300/70 font-pixel font-bold text-white text-xs">
                  +{step.leftConst}
                </div>
              )}
            </div>
            <div className="h-2 w-full bg-slate-600 rounded-b-lg" />
            <span className="mt-1.5 text-xs font-mono font-bold text-slate-300">
              {UI_TEXT.leftSide[lang]}: {leftTotal}
            </span>
          </div>

          {/* Right Pan */}
          <div className="flex flex-col items-center w-[44%]">
            <div className="flex flex-wrap items-center justify-center gap-1 min-h-[68px] p-2 rounded-xl bg-slate-900/70 border border-slate-700/80 w-full">
              <div className="px-3.5 py-2 rounded-lg bg-emerald-600/90 border-2 border-emerald-300/80 font-pixel font-bold text-white text-base">
                {step.rightConst} 💎
              </div>
            </div>
            <div className="h-2 w-full bg-slate-600 rounded-b-lg" />
            <span className="mt-1.5 text-xs font-mono font-bold text-slate-300">
              {UI_TEXT.rightSide[lang]}: {rightTotal}
            </span>
          </div>
        </div>

        {/* Center Beam Bar & Fulcrum */}
        <div
          className={`w-[88%] h-2.5 rounded-full -mt-7 transition-all duration-300 ${
            isBalanced ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]' : 'bg-slate-500'
          }`}
          style={{ transform: `rotate(${tiltDeg}deg)` }}
        />
        <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[26px] border-b-slate-600 mt-1" />
        <div className="w-24 h-2.5 rounded-full bg-slate-700" />
      </div>

      {/* Controls to test x */}
      <div className="flex flex-col items-center gap-3 w-full max-w-xs">
        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={disabled || guess <= step.minGuess}
            onClick={() => onChange(Math.max(step.minGuess, guess - 1))}
            className="voxel-btn w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
            aria-label="Decrease x"
          >
            <Minus className="w-5 h-5" />
          </button>

          <div className="px-6 py-2 rounded-xl bg-violet-600 border-2 border-violet-300/70 font-pixel text-2xl font-bold text-white shadow-block-violet">
            x = {guess}
          </div>

          <button
            type="button"
            disabled={disabled || guess >= step.maxGuess}
            onClick={() => onChange(Math.min(step.maxGuess, guess + 1))}
            className="voxel-btn w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
            aria-label="Increase x"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <input
          type="range"
          min={step.minGuess}
          max={step.maxGuess}
          value={guess}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-violet-500 cursor-pointer"
        />
      </div>
    </div>
  );
};
