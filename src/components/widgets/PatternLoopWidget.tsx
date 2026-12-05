import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Lang, PatternLoopStep } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: PatternLoopStep;
  lang: Lang;
  selectedChoice: number | null;
  onSelectChoice: (val: number) => void;
  loopStart: number;
  loopStep: number;
  onLoopChange: (start: number, stepVal: number) => void;
  disabled?: boolean;
}

export const PatternLoopWidget: React.FC<Props> = ({
  step,
  lang,
  selectedChoice,
  onSelectChoice,
  loopStart,
  loopStep,
  onLoopChange,
  disabled,
}) => {
  if (step.mode === 'next-number') {
    const seq = step.sequence ?? [2, 5, 8, 11];
    const choices = step.choices ?? [12, 13, 14, 15];
    const maxH = Math.max(...seq, ...choices);

    return (
      <div className="flex flex-col items-center gap-6 select-none w-full">
        {/* Visual Sequence Towers */}
        <div className="w-full max-w-md h-44 p-4 rounded-2xl bg-slate-900 border-2 border-slate-700 flex items-end justify-around gap-2">
          {seq.map((num, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-end gap-1.5 h-full flex-1"
            >
              <span className="font-pixel text-sm font-bold text-fuchsia-300">
                {num}
              </span>
              <div
                className="w-10 sm:w-12 rounded-t-lg bg-gradient-to-t from-fuchsia-700 to-fuchsia-400 border-2 border-fuchsia-200/60"
                style={{ height: `${Math.max(14, (num / maxH) * 78)}%` }}
              />
            </div>
          ))}

          {/* Mystery Next Tower */}
          <div className="flex flex-col items-center justify-end gap-1.5 h-full flex-1">
            <span className="font-pixel text-sm font-bold text-amber-300">
              {selectedChoice ?? '?'}
            </span>
            <div
              className={`w-10 sm:w-12 rounded-t-lg border-2 border-dashed flex items-center justify-center transition-all ${
                selectedChoice !== null
                  ? 'bg-amber-500/30 border-amber-300 text-amber-200'
                  : 'bg-slate-800/80 border-slate-500 text-slate-400'
              }`}
              style={{
                height:
                  selectedChoice !== null
                    ? `${Math.max(16, (selectedChoice / maxH) * 78)}%`
                    : '45%',
              }}
            >
              {selectedChoice === null && (
                <span className="font-pixel font-bold text-lg">?</span>
              )}
            </div>
          </div>
        </div>

        {/* Choice Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {choices.map((c) => {
            const active = selectedChoice === c;
            return (
              <button
                key={c}
                type="button"
                disabled={disabled}
                onClick={() => onSelectChoice(c)}
                className={`voxel-btn px-6 py-3 rounded-xl border-2 font-pixel text-xl font-bold transition-all ${
                  active
                    ? 'bg-fuchsia-600 border-fuchsia-200 text-white shadow-[0_4px_0_0_#86198f]'
                    : 'bg-slate-800 border-slate-600 text-slate-200 hover:bg-slate-700 shadow-block-sm'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Loop-rule mode
  const target = step.targetSequence ?? [4, 9, 14, 19];
  const generated = target.map((_, i) => loopStart + i * loopStep);
  const allMatch = generated.every((v, i) => v === target[i]);

  return (
    <div className="flex flex-col items-center gap-5 select-none w-full">
      {/* Code Preview Banner */}
      <div className="px-4 py-2.5 rounded-xl bg-slate-950 border border-fuchsia-500/40 font-mono text-xs sm:text-sm text-fuchsia-200">
        <span className="text-sky-400">let</span> h ={' '}
        <span className="text-amber-300 font-bold">{loopStart}</span>;{' '}
        <span className="text-slate-400">// +{loopStep} each step</span>
      </div>

      {/* Comparison Row */}
      <div className="grid grid-cols-4 gap-2.5 w-full max-w-md">
        {target.map((tVal, i) => {
          const gVal = generated[i];
          const ok = gVal === tVal;
          return (
            <div
              key={i}
              className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1 ${
                disabled && ok
                  ? 'bg-emerald-500/15 border-emerald-400/60'
                  : 'bg-slate-900 border-slate-700'
              }`}
            >
              <span className="text-[10px] uppercase font-bold text-slate-400">
                {UI_TEXT.targetLabel[lang]}: {tVal}
              </span>
              <span
                className={`font-pixel text-2xl font-bold ${
                  disabled && ok ? 'text-emerald-300' : 'text-fuchsia-300'
                }`}
              >
                {gVal}
              </span>
            </div>
          );
        })}
      </div>

      {disabled && allMatch && (
        <div className="text-xs font-bold text-emerald-300">
          {lang === 'sv' ? 'Alla 4 torn matchar!' : 'All 4 towers match!'}
        </div>
      )}

      {/* Start & Step Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 flex flex-col items-center gap-2">
          <span className="text-xs font-bold uppercase text-amber-300">
            {UI_TEXT.startVal[lang]}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={disabled || loopStart <= 1}
              onClick={() => onLoopChange(Math.max(1, loopStart - 1), loopStep)}
              className="voxel-btn w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-pixel text-2xl font-bold text-white">
              {loopStart}
            </span>
            <button
              type="button"
              disabled={disabled || loopStart >= 10}
              onClick={() =>
                onLoopChange(Math.min(10, loopStart + 1), loopStep)
              }
              className="voxel-btn w-9 h-9 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 flex items-center justify-center text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 flex flex-col items-center gap-2">
          <span className="text-xs font-bold uppercase text-fuchsia-300">
            {UI_TEXT.stepVal[lang]}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={disabled || loopStep <= 1}
              onClick={() => onLoopChange(loopStart, Math.max(1, loopStep - 1))}
              className="voxel-btn w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-pixel text-2xl font-bold text-white">
              +{loopStep}
            </span>
            <button
              type="button"
              disabled={disabled || loopStep >= 10}
              onClick={() =>
                onLoopChange(loopStart, Math.min(10, loopStep + 1))
              }
              className="voxel-btn w-9 h-9 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 disabled:opacity-40 flex items-center justify-center text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
