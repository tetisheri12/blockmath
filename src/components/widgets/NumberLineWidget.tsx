import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Lang, NumberLineStep } from '../../types';

interface Props {
  step: NumberLineStep;
  lang: Lang;
  value: number;
  onChange: (next: number) => void;
  disabled?: boolean;
}

export const NumberLineWidget: React.FC<Props> = ({
  step,
  lang,
  value,
  onChange,
  disabled,
}) => {
  const range = step.max - step.min;
  const pct = ((value - step.min) / range) * 100;
  const startPct = ((step.startValue - step.min) / range) * 100;
  const zeroPct = ((0 - step.min) / range) * 100;

  const ticks: number[] = [];
  for (let v = step.min; v <= step.max; v += 2) {
    ticks.push(v);
  }

  return (
    <div className="flex flex-col items-center gap-6 select-none w-full max-w-lg">
      {/* Start & Current Readout (neutral before Check so no green spoiler!) */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 font-mono text-sm font-bold">
          {lang === 'sv' ? 'Start' : 'Start'}:{' '}
          <span className="text-sky-300">
            {step.startValue > 0 ? `+${step.startValue}` : step.startValue}
            {step.unit}
          </span>
        </div>
        <div
          className={`px-4 py-2 rounded-xl border font-mono text-sm font-bold ${
            disabled && value === step.targetValue
              ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
              : 'bg-slate-800 border-slate-700 text-white'
          }`}
        >
          {lang === 'sv' ? 'Ditt svar' : 'Your value'}:{' '}
          <span className="font-pixel text-lg ml-1">
            {value > 0 ? `+${value}` : value}
            {step.unit}
          </span>
        </div>
      </div>

      {/* Interactive Glowing Number Line (-12 to +12) */}
      <div className="w-full px-5 pt-10 pb-7 rounded-2xl bg-slate-900 border-2 border-slate-700">
        <div className="relative h-6 flex items-center">
          {/* Negative (ice blue) + Positive (warm amber) track */}
          <div className="w-full h-3 rounded-full bg-gradient-to-r from-cyan-600/60 via-slate-700 to-amber-500/60 overflow-hidden" />

          {/* Zero Anchor Mark */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-1 h-8 bg-white/80 rounded-full"
            style={{ left: `${zeroPct}%` }}
          />
          <span
            className="absolute -bottom-6 -translate-x-1/2 font-mono text-xs font-extrabold text-white"
            style={{ left: `${zeroPct}%` }}
          >
            0
          </span>

          {/* Start Marker */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-sky-400/80 border-2 border-white"
            style={{ left: `${startPct}%` }}
            title="Start"
          />

          {/* Player Marker */}
          <div
            className="absolute -top-8 -translate-x-1/2 transition-all duration-150 px-2.5 py-1 rounded-lg bg-sky-500 border-2 border-sky-200 text-slate-950 font-pixel text-xs font-extrabold shadow-lg"
            style={{ left: `${pct}%` }}
          >
            {value > 0 ? `+${value}` : value}
          </div>
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-2 border-sky-400 shadow"
            style={{ left: `${pct}%` }}
          />
        </div>

        {/* Min / Max labels */}
        <div className="flex justify-between mt-4 text-xs font-mono text-slate-400">
          <span>
            {step.min}
            {step.unit}
          </span>
          <span className="text-slate-500">
            {ticks.length > 0 ? '← (−)   0   (+) →' : ''}
          </span>
          <span>
            +{step.max}
            {step.unit}
          </span>
        </div>
      </div>

      {/* Tactile -1 / +1 & Slider Controls */}
      <div className="flex flex-col items-center gap-3 w-full max-w-xs">
        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={disabled || value <= step.min}
            onClick={() => onChange(Math.max(step.min, value - 1))}
            className="voxel-btn min-w-[48px] min-h-[48px] rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 border border-cyan-300/60 flex items-center justify-center text-white"
            aria-label="Decrease value"
          >
            <Minus className="w-5 h-5" />
          </button>

          <div className="min-w-[96px] text-center px-4 py-2.5 rounded-xl bg-slate-800 border-2 border-slate-600 font-pixel text-2xl font-bold text-white">
            {value > 0 ? `+${value}` : value}
            {step.unit}
          </div>

          <button
            type="button"
            disabled={disabled || value >= step.max}
            onClick={() => onChange(Math.min(step.max, value + 1))}
            className="voxel-btn min-w-[48px] min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 border border-amber-200/70 flex items-center justify-center text-slate-950"
            aria-label="Increase value"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <input
          type="range"
          min={step.min}
          max={step.max}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={lang === 'sv' ? 'Välj värde på tallinjen' : 'Choose value on number line'}
          className="w-full accent-sky-400 cursor-pointer"
        />
      </div>
    </div>
  );
};
