import React from 'react';
import { Delete } from 'lucide-react';
import {
  ChestsState,
  GroupsState,
  LessonScreen,
  NumberLineState,
  ScaleState,
} from '../data/equationMine';
import { Lang } from '../types';

function renderPanItems(xCount: number, constVal: number) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[56px] px-2">
      {Array.from({ length: Math.min(xCount, 6) }).map((_, i) => (
        <span
          key={`x-${i}`}
          className="px-2.5 py-1.5 rounded-lg bg-amber-500 border-2 border-amber-200 text-slate-950 font-pixel font-extrabold text-sm shadow"
        >
          x
        </span>
      ))}
      {xCount > 6 && (
        <span className="px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-200 font-mono text-xs font-bold">
          ×{xCount}
        </span>
      )}
      {constVal > 0 && (
        <span className="px-3 py-1.5 rounded-lg bg-emerald-500/25 border-2 border-emerald-400/70 text-emerald-200 font-pixel font-extrabold text-sm">
          +{constVal}
        </span>
      )}
      {constVal < 0 && (
        <span className="px-3 py-1.5 rounded-lg bg-rose-500/20 border-2 border-rose-400/60 text-rose-200 font-pixel font-extrabold text-sm">
          −{Math.abs(constVal)}
        </span>
      )}
      {xCount === 0 && constVal === 0 && (
        <span className="text-slate-500 font-mono text-sm">0</span>
      )}
    </div>
  );
}

const BothSidesScale: React.FC<{ state: ScaleState; lang: Lang }> = ({
  state,
  lang,
}) => (
  <div className="w-full max-w-md mx-auto flex flex-col items-center gap-2 py-3">
    <div className="w-full grid grid-cols-2 gap-4 items-end">
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {lang === 'sv' ? 'Vänster sida' : 'Left side'}
        </span>
        <div className="w-full rounded-2xl bg-slate-900/90 border-2 border-slate-700 p-2.5">
          {renderPanItems(state.leftX, state.leftConst)}
        </div>
        <div className="w-4/5 h-2 rounded-b-full bg-amber-400/80" />
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {lang === 'sv' ? 'Höger sida' : 'Right side'}
        </span>
        <div className="w-full rounded-2xl bg-slate-900/90 border-2 border-slate-700 p-2.5">
          {renderPanItems(state.rightX, state.rightConst)}
        </div>
        <div className="w-4/5 h-2 rounded-b-full bg-amber-400/80" />
      </div>
    </div>

    {/* Balanced beam & fulcrum */}
    <div className="w-11/12 h-2.5 rounded-full bg-slate-600 border border-slate-500" />
    <div className="w-0 h-0 border-l-[18px] border-r-[18px] border-b-[22px] border-l-transparent border-r-transparent border-b-amber-500/80" />
  </div>
);

const EqualGroupsVisual: React.FC<{ state: GroupsState; lang: Lang }> = ({
  state,
  lang,
}) => {
  const perGroup = Math.round(state.total / Math.max(1, state.groups));
  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-3 py-3">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {Array.from({ length: state.groups }).map((_, idx) => (
          <div
            key={idx}
            className={`min-w-[84px] px-3 py-3 rounded-2xl border-2 text-center transition-all ${
              state.splitDone && idx === 0
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 scale-105'
                : state.splitDone
                ? 'bg-slate-900/50 border-slate-700/60 text-slate-500'
                : 'bg-amber-500/15 border-amber-400/60 text-amber-200'
            }`}
          >
            <div className="font-pixel text-base font-extrabold">
              {state.innerExpr}
            </div>
            {state.splitDone && (
              <div className="text-xs font-mono font-bold text-emerald-300 mt-1">
                = {perGroup}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-sm font-mono font-bold text-slate-200">
        {state.splitDone
          ? lang === 'sv'
            ? `1 grupp = ${perGroup}`
            : `1 group = ${perGroup}`
          : lang === 'sv'
          ? `Totalt = ${state.total}`
          : `Total = ${state.total}`}
      </div>
    </div>
  );
};

const LessonNumberLine: React.FC<{ state: NumberLineState }> = ({ state }) => {
  const range = state.max - state.min;
  const pct = (v: number) => `${((v - state.min) / range) * 100}%`;
  const zeroLeft = pct(0);
  const fromLeft = pct(state.from);
  const toLeft = pct(state.to);

  return (
    <div className="w-full max-w-md mx-auto py-4 px-4 rounded-2xl bg-slate-900/90 border border-slate-700">
      <div className="text-center font-mono text-sm font-bold text-cyan-300 mb-6">
        {state.label}
      </div>
      <div className="relative h-6 flex items-center">
        <div className="w-full h-2.5 rounded-full bg-gradient-to-r from-cyan-600/70 via-slate-700 to-amber-500/70" />

        {/* Zero anchor */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-1 h-7 bg-white/80 rounded-full"
          style={{ left: zeroLeft }}
        />
        <span
          className="absolute -bottom-6 -translate-x-1/2 font-mono text-xs font-extrabold text-white"
          style={{ left: zeroLeft }}
        >
          0
        </span>

        {/* Start dot */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-slate-400 border-2 border-white"
          style={{ left: fromLeft }}
        />

        {/* Current / target dot */}
        <div
          className="absolute -top-7 -translate-x-1/2 px-2 py-0.5 rounded-md bg-cyan-400 text-slate-950 font-pixel text-xs font-extrabold transition-all duration-300"
          style={{ left: toLeft }}
        >
          {state.to < 0 ? `−${Math.abs(state.to)}` : state.to}
        </div>
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-cyan-400 border-2 border-white shadow transition-all duration-300"
          style={{ left: toLeft }}
        />
      </div>
      <div className="flex justify-between mt-5 text-xs font-mono text-slate-400">
        <span>−{Math.abs(state.min)}</span>
        <span>+{state.max}</span>
      </div>
    </div>
  );
};

const TwoChestsVisual: React.FC<{ state: ChestsState }> = ({ state }) => (
  <div className="w-full max-w-md mx-auto flex flex-col items-center gap-3 py-3">
    <div className="flex items-center justify-center gap-4">
      <div className="px-4 py-3 rounded-2xl bg-amber-500/20 border-2 border-amber-400/70 text-center min-w-[100px]">
        <div className="text-xs font-bold uppercase text-amber-300">Chest x</div>
        <div className="font-pixel text-2xl font-extrabold text-white">
          {state.xFound !== undefined ? state.xFound : '?'}
        </div>
      </div>
      <div className="px-4 py-3 rounded-2xl bg-cyan-500/20 border-2 border-cyan-400/70 text-center min-w-[100px]">
        <div className="text-xs font-bold uppercase text-cyan-300">Chest y</div>
        <div className="font-pixel text-2xl font-extrabold text-white">
          {state.yFound !== undefined ? state.yFound : '?'}
        </div>
      </div>
    </div>

    <div className="flex flex-col items-center gap-1 px-5 py-3 rounded-2xl bg-slate-900 border border-slate-700 font-pixel text-lg font-bold text-white">
      <div>{state.eq1}</div>
      <div>{state.eq2}</div>
      {state.combined && (
        <div className="mt-1 pt-1.5 border-t border-slate-700 text-emerald-300">
          → {state.combined}
        </div>
      )}
    </div>
  </div>
);

export const LessonVisualCard: React.FC<{
  screen: LessonScreen;
  solved: boolean;
  lang: Lang;
}> = ({ screen, solved, lang }) => {
  if (screen.visualType === 'scale') {
    const st = solved && screen.scaleAfter ? screen.scaleAfter : screen.scaleBefore;
    return st ? <BothSidesScale state={st} lang={lang} /> : null;
  }
  if (screen.visualType === 'groups') {
    const st = solved && screen.groupsAfter ? screen.groupsAfter : screen.groupsBefore;
    return st ? <EqualGroupsVisual state={st} lang={lang} /> : null;
  }
  if (screen.visualType === 'numberline') {
    const st =
      solved && screen.numberLineAfter
        ? screen.numberLineAfter
        : screen.numberLineBefore;
    return st ? <LessonNumberLine state={st} /> : null;
  }
  if (screen.visualType === 'chests') {
    const st = solved && screen.chestsAfter ? screen.chestsAfter : screen.chestsBefore;
    return st ? <TwoChestsVisual state={st} /> : null;
  }
  if (screen.visualType === 'story' && screen.storyText) {
    return (
      <div className="w-full max-w-md mx-auto p-4 rounded-2xl bg-amber-500/10 border border-amber-400/40 text-amber-100 text-base leading-relaxed text-center">
        {screen.storyText[lang]}
      </div>
    );
  }
  return null;
};

// =========================================================
// IN-APP NUMBER PAD (Digits 0-9, Minus key, Backspace)
// =========================================================

interface NumberPadProps {
  onDigit: (d: string) => void;
  onToggleMinus: () => void;
  onBackspace: () => void;
  disabled?: boolean;
  lang: Lang;
}

export const MineNumberPad: React.FC<NumberPadProps> = ({
  onDigit,
  onToggleMinus,
  onBackspace,
  disabled,
  lang,
}) => {
  const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3'];

  return (
    <div className="w-full max-w-[300px] mx-auto grid grid-cols-3 gap-2.5 select-none">
      {keys.map((k) => (
        <button
          key={k}
          type="button"
          disabled={disabled}
          onClick={() => onDigit(k)}
          className="voxel-btn min-h-[56px] sm:min-h-[60px] rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-40 border border-slate-600 font-pixel text-2xl font-extrabold text-white"
        >
          {k}
        </button>
      ))}

      <button
        type="button"
        disabled={disabled}
        onClick={onToggleMinus}
        aria-label={lang === 'sv' ? 'Minustecken' : 'Minus sign'}
        className="voxel-btn min-h-[56px] sm:min-h-[60px] rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-40 border border-cyan-400/50 font-pixel text-2xl font-extrabold text-cyan-200"
      >
        −
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onDigit('0')}
        className="voxel-btn min-h-[56px] sm:min-h-[60px] rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-40 border border-slate-600 font-pixel text-2xl font-extrabold text-white"
      >
        0
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={onBackspace}
        aria-label={lang === 'sv' ? 'Sudda' : 'Backspace'}
        className="voxel-btn min-h-[56px] sm:min-h-[60px] rounded-xl bg-slate-800 hover:bg-rose-500/25 disabled:opacity-40 border border-slate-600 text-slate-200 flex items-center justify-center"
      >
        <Delete className="w-6 h-6" />
      </button>
    </div>
  );
};
