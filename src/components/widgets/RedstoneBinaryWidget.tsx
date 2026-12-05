import React from 'react';
import { DoorClosed, DoorOpen, Lightbulb, Zap } from 'lucide-react';
import { Lang, RedstoneBinaryStep } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: RedstoneBinaryStep;
  lang: Lang;
  bits: boolean[];
  onChange: (nextBits: boolean[]) => void;
  disabled?: boolean;
}

export function evaluateGate(
  gateType: 'AND' | 'OR' | 'XOR',
  a: boolean,
  b: boolean
): boolean {
  if (gateType === 'AND') return a && b;
  if (gateType === 'OR') return a || b;
  return a !== b;
}

export const RedstoneBinaryWidget: React.FC<Props> = ({
  step,
  lang,
  bits,
  onChange,
  disabled,
}) => {
  const toggleBit = (idx: number) => {
    if (disabled) return;
    const next = [...bits];
    next[idx] = !next[idx];
    onChange(next);
  };

  if (step.mode === 'binary') {
    const weights = step.bitWeights ?? [8, 4, 2, 1];
    const total = weights.reduce((acc, w, i) => acc + (bits[i] ? w : 0), 0);
    const binaryStr = weights.map((_, i) => (bits[i] ? '1' : '0')).join('');
    const matched = total === step.targetNumber;

    return (
      <div className="flex flex-col items-center gap-6 select-none w-full">
        {/* Live HUD */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-rose-500/15 border border-rose-400/40 text-rose-200 font-bold text-sm">
            {UI_TEXT.targetLabel[lang]}:{' '}
            <span className="font-pixel text-lg text-rose-300 ml-1">
              {step.targetNumber}
            </span>
          </div>
          <div
            className={`px-4 py-2 rounded-xl border font-bold text-sm ${
              disabled && matched
                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
                : 'bg-slate-800/90 border-slate-700 text-slate-200'
            }`}
          >
            {UI_TEXT.redstonePower[lang]}:{' '}
            <span className="font-pixel text-lg ml-1">{total}</span>
            <span className="ml-2 font-mono text-xs px-2 py-0.5 rounded bg-slate-950/70 text-rose-300">
              {binaryStr}
            </span>
          </div>
        </div>

        {/* Redstone Lamps + Levers */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 flex-wrap">
          {weights.map((weight, i) => {
            const on = !!bits[i];
            return (
              <div key={weight} className="flex flex-col items-center gap-2.5">
                {/* Lamp */}
                <div
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-150 ${
                    on
                      ? 'bg-amber-400/25 border-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.55)]'
                      : 'bg-slate-900 border-slate-700'
                  }`}
                >
                  <Lightbulb
                    className={`w-7 h-7 transition-colors ${
                      on ? 'text-amber-300 fill-amber-300/40' : 'text-slate-600'
                    }`}
                  />
                  <span
                    className={`font-pixel text-sm font-bold mt-0.5 ${
                      on ? 'text-amber-200' : 'text-slate-400'
                    }`}
                  >
                    {weight}
                  </span>
                </div>

                {/* Redstone Wire */}
                <div
                  className={`w-2 h-5 rounded-full transition-colors ${
                    on
                      ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.85)]'
                      : 'bg-slate-700'
                  }`}
                />

                {/* Lever Button */}
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => toggleBit(i)}
                  className={`voxel-btn px-4 py-2 rounded-xl border-2 font-mono font-bold text-sm transition-all ${
                    on
                      ? 'bg-rose-600 border-rose-300/80 text-white shadow-[0_4px_0_0_#9f1239]'
                      : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700 shadow-block-sm'
                  }`}
                >
                  {on ? 'ON (1)' : 'OFF (0)'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Gate mode — only reveal open door after Check (disabled) so user can't tap levers until door opens!
  const gateType = step.gateType ?? 'AND';
  const a = !!bits[0];
  const b = !!bits[1];
  const isOpen = Boolean(disabled) && evaluateGate(gateType, a, b);

  return (
    <div className="flex flex-col items-center gap-6 select-none w-full">
      {/* Input Levers -> Gate -> Door */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full">
        {/* Two Input Levers */}
        <div className="flex sm:flex-col gap-3">
          {[
            { label: 'A', idx: 0, on: a },
            { label: 'B', idx: 1, on: b },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              disabled={disabled}
              onClick={() => toggleBit(item.idx)}
              className={`voxel-btn px-5 py-3 rounded-xl border-2 font-mono font-bold text-sm flex items-center gap-2 transition-all ${
                item.on
                  ? 'bg-rose-600 border-rose-300 text-white shadow-[0_4px_0_0_#9f1239]'
                  : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700 shadow-block-sm'
              }`}
            >
              <Zap className="w-4 h-4" />
              {item.label}: {item.on ? 'ON' : 'OFF'}
            </button>
          ))}
        </div>

        {/* Wire Connector */}
        <div className="hidden sm:flex flex-col gap-6">
          <div
            className={`w-10 h-2 rounded-full transition-colors ${
              a
                ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.85)]'
                : 'bg-slate-700'
            }`}
          />
          <div
            className={`w-10 h-2 rounded-full transition-colors ${
              b
                ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.85)]'
                : 'bg-slate-700'
            }`}
          />
        </div>

        {/* Gate Block */}
        <div className="px-6 py-5 rounded-2xl bg-slate-800 border-2 border-rose-400/60 shadow-block flex flex-col items-center">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
            Redstone Gate
          </span>
          <span className="font-pixel text-2xl font-extrabold text-rose-300">
            {gateType}
          </span>
        </div>

        {/* Output Wire */}
        <div
          className={`w-2 h-8 sm:w-10 sm:h-2 rounded-full transition-colors ${
            isOpen
              ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]'
              : 'bg-slate-700'
          }`}
        />

        {/* Iron Door */}
        <div
          className={`px-5 py-4 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition-all ${
            isOpen
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.35)]'
              : 'bg-slate-900 border-slate-700 text-slate-400'
          }`}
        >
          {isOpen ? (
            <DoorOpen className="w-9 h-9 text-emerald-300" />
          ) : (
            <DoorClosed className="w-9 h-9 text-slate-500" />
          )}
          <span className="text-xs font-bold">
            {isOpen ? UI_TEXT.doorOpen[lang] : UI_TEXT.doorClosed[lang]}
          </span>
        </div>
      </div>
    </div>
  );
};
