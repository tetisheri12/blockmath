import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Lang, SpeedrunDecimalStep } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: SpeedrunDecimalStep;
  lang: Lang;
  primary: number; // wholes OR time
  secondary: number; // tenths
  onChange: (primary: number, secondary: number) => void;
  disabled?: boolean;
}

export const SpeedrunDecimalWidget: React.FC<Props> = ({
  step,
  lang,
  primary,
  secondary,
  onChange,
  disabled,
}) => {
  if (step.mode === 'potion-decimal') {
    const valStr =
      lang === 'sv' ? `${primary},${secondary}` : `${primary}.${secondary}`;
    const targetStr =
      lang === 'sv'
        ? `${step.targetWhole},${step.targetTenths}`
        : `${step.targetWhole}.${step.targetTenths}`;
    const currentTotal = primary + secondary * 0.1;
    const fillPct = Math.min(100, (currentTotal / 3.5) * 100);
    const isMatch =
      primary === step.targetWhole && secondary === step.targetTenths;

    return (
      <div className="flex flex-col items-center gap-5 select-none w-full">
        {/* HUD */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-lime-500/15 border border-lime-400/40 text-lime-200 font-bold text-sm">
            {UI_TEXT.targetLabel[lang]}:{' '}
            <span className="font-pixel text-lg text-lime-300 ml-1">
              {targetStr} L
            </span>
          </div>
          <div
            className={`px-4 py-2 rounded-xl border font-bold text-sm ${
              disabled && isMatch
                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
                : 'bg-slate-800 border-slate-700 text-slate-200'
            }`}
          >
            {UI_TEXT.totalItems[lang]}:{' '}
            <span className="font-pixel text-lg ml-1">{valStr} L</span>
          </div>
        </div>

        {/* Potion Tank Visualizer */}
        <div className="flex items-end gap-6">
          <div className="relative w-28 h-40 rounded-2xl bg-slate-900 border-2 border-slate-600 overflow-hidden flex items-end justify-center shadow-inner">
            <div
              className="w-full bg-gradient-to-t from-lime-600 via-emerald-400 to-cyan-300 transition-all duration-200"
              style={{ height: `${fillPct}%` }}
            />
            <span className="absolute inset-0 flex items-center justify-center font-pixel text-2xl font-extrabold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              {valStr} L
            </span>
          </div>

          {/* Whole + Tenth Controls */}
          <div className="flex flex-col gap-3">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-between gap-4">
              <span className="text-xs font-bold text-lime-300">
                {UI_TEXT.wholes[lang]}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={disabled || primary <= 0}
                  onClick={() => onChange(Math.max(0, primary - 1), secondary)}
                  className="voxel-btn w-11 h-11 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
                  aria-label={lang === 'sv' ? 'Minska heltal' : 'Decrease wholes'}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-pixel font-bold text-lg text-white">
                  {primary}
                </span>
                <button
                  type="button"
                  disabled={disabled || primary >= 3}
                  onClick={() => onChange(Math.min(3, primary + 1), secondary)}
                  className="voxel-btn w-11 h-11 rounded-lg bg-lime-600 hover:bg-lime-500 disabled:opacity-40 text-white flex items-center justify-center"
                  aria-label={lang === 'sv' ? 'Öka heltal' : 'Increase wholes'}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-between gap-4">
              <span className="text-xs font-bold text-cyan-300">
                {UI_TEXT.tenths[lang]}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={disabled || secondary <= 0}
                  onClick={() => onChange(primary, Math.max(0, secondary - 1))}
                  className="voxel-btn w-11 h-11 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
                  aria-label={lang === 'sv' ? 'Minska heltal' : 'Decrease wholes'}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-pixel font-bold text-lg text-white">
                  {secondary}
                </span>
                <button
                  type="button"
                  disabled={disabled || secondary >= 9}
                  onClick={() => onChange(primary, Math.min(9, secondary + 1))}
                  className="voxel-btn w-11 h-11 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white flex items-center justify-center"
                  aria-label={lang === 'sv' ? 'Öka tiondelar' : 'Increase tenths'}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Minecart Speed mode
  const speed = step.speed ?? 8;
  const targetDist = step.targetDistance ?? 40;
  const maxTime = step.maxTime ?? 10;
  const maxDist = speed * maxTime;
  const currentDist = speed * primary;
  const cartPct = Math.min(100, (currentDist / maxDist) * 100);
  const targetPct = Math.min(100, (targetDist / maxDist) * 100);
  const isHit = currentDist === targetDist;

  return (
    <div className="flex flex-col items-center gap-6 select-none w-full">
      {/* Formula HUD */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-mono text-sm font-bold">
          {speed} b/s × {primary} s ={' '}
          <span className={disabled && isHit ? 'text-emerald-300 text-lg' : 'text-lime-300 text-lg'}>
            {currentDist} {UI_TEXT.blocksLabel[lang]}
          </span>
        </div>
        <div className="px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 font-bold text-sm">
          {UI_TEXT.targetLabel[lang]}: {targetDist} {UI_TEXT.blocksLabel[lang]}
        </div>
      </div>

      {/* Minecart Rail Track */}
      <div className="w-full max-w-md px-4 pt-8 pb-4 rounded-2xl bg-slate-900 border-2 border-slate-700">
        <div className="relative h-12 flex items-center">
          {/* Rail */}
          <div className="w-full h-2.5 rounded-full bg-slate-700" />

          {/* Gold Target Pressure Plate */}
          <div
            className="absolute -bottom-1 w-5 h-3 rounded-sm bg-amber-400 border border-amber-200 -translate-x-1/2"
            style={{ left: `${targetPct}%` }}
            title={`Target: ${targetDist}`}
          />
          <span
            className="absolute -bottom-6 text-[10px] font-mono font-bold text-amber-300 -translate-x-1/2"
            style={{ left: `${targetPct}%` }}
          >
            {targetDist}b
          </span>

          {/* Minecart */}
          <div
            className={`absolute -top-2 -translate-x-1/2 transition-all duration-200 px-2.5 py-1.5 rounded-lg border-2 font-mono text-xs font-extrabold ${
              disabled && isHit
                ? 'bg-emerald-500 border-emerald-200 text-slate-950 shadow-[0_0_16px_rgba(52,211,153,0.8)]'
                : 'bg-slate-600 border-slate-300 text-white'
            }`}
            style={{ left: `${cartPct}%` }}
          >
            🛒 {currentDist}b
          </div>
        </div>
      </div>

      {/* Time Slider + Buttons */}
      <div className="flex flex-col items-center gap-3 w-full max-w-xs">
        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={disabled || primary <= 0}
            onClick={() => onChange(Math.max(0, primary - 1), 0)}
            className="voxel-btn w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 flex items-center justify-center text-white"
          >
            <Minus className="w-4 h-4" />
          </button>
          <div className="px-5 py-2 rounded-xl bg-lime-600 border-2 border-lime-300/70 font-pixel text-xl font-bold text-white">
            {UI_TEXT.timeLabel[lang]}: {primary}s
          </div>
          <button
            type="button"
            disabled={disabled || primary >= maxTime}
            onClick={() => onChange(Math.min(maxTime, primary + 1), 0)}
            className="voxel-btn w-10 h-10 rounded-xl bg-lime-600 hover:bg-lime-500 disabled:opacity-40 border border-lime-300/70 flex items-center justify-center text-white"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={maxTime}
          value={primary}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value), 0)}
          aria-label={lang === 'sv' ? 'Välj tid i sekunder' : 'Choose time in seconds'}
          className="w-full accent-lime-400 cursor-pointer"
        />
      </div>
    </div>
  );
};
