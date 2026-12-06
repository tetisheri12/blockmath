import React, { useMemo } from 'react';
import { BookOpen } from 'lucide-react';
import { CodeLogicStep, Lang } from '../../types';

interface Props {
  step: CodeLogicStep;
  lang: Lang;
  selectedId: string | null;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

export const CodeLogicWidget: React.FC<Props> = ({
  step,
  lang,
  selectedId,
  onSelect,
  disabled,
}) => {
  // Shuffle choices per step so the 2nd choice isn't predictably right!
  const shuffledChoices = useMemo(
    () => [...step.choices].sort(() => Math.random() - 0.5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [step.id]
  );
  return (
    <div className="flex flex-col items-center gap-4 select-none w-full max-w-lg">
      {/* Bite-sized Brilliant-style Quick-Learn Card BEFORE the code */}
      {step.conceptCard && (
        <div className="w-full p-4 rounded-2xl bg-sky-500/10 border border-sky-400/35 text-left flex flex-col gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-300">
            <BookOpen className="w-3.5 h-3.5" />
            {step.conceptCard.title[lang]}
          </div>
          <ul className="flex flex-col gap-1.5">
            {step.conceptCard.bullets.map((b, i) => (
              <li
                key={i}
                className="text-xs sm:text-sm text-slate-200 leading-snug flex items-start gap-2"
              >
                <span className="text-emerald-400 font-bold mt-0.5">•</span>
                <span>{b[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Sleek Game Code Editor Window */}
      <div className="w-full rounded-2xl bg-[#060b16] border-2 border-slate-700/90 overflow-hidden shadow-lg">
        {/* Window Header */}
        <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            quest-script.js
          </span>
        </div>

        {/* Code Lines */}
        <div className="p-4 font-mono text-sm sm:text-base leading-relaxed overflow-x-auto">
          {step.codeLines.map((line, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-4 text-right text-slate-600 text-xs select-none pt-1">
                {i + 1}
              </span>
              <pre className="text-sky-200 whitespace-pre">{line}</pre>
            </div>
          ))}
        </div>
      </div>

      {/* Question Prompt */}
      <div className="text-sm font-bold text-emerald-300">
        {step.questionLabel[lang]}
      </div>

      {/* Choice Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        {shuffledChoices.map((c) => {
          const active = selectedId === c.id;
          const isSolvedCorrect = Boolean(disabled) && active && c.id === step.correctChoiceId;
          return (
            <button
              key={c.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(c.id)}
              className={`voxel-btn min-h-[48px] px-4 py-3.5 rounded-2xl border-2 text-left font-bold text-sm sm:text-base transition-all ${
                isSolvedCorrect
                  ? 'bg-emerald-600/25 border-emerald-400 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.2)]'
                  : active
                  ? 'bg-sky-500/20 border-sky-400 text-white shadow-[0_0_14px_rgba(56,189,248,0.22)]'
                  : 'bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-slate-200'
              }`}
            >
              {c.label[lang]}
            </button>
          );
        })}
      </div>
    </div>
  );
};
