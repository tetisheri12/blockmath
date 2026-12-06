import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Diamond,
  HelpCircle,
  Sparkles,
  Swords,
  Trophy,
} from 'lucide-react';
import { Lang } from '../types';
import {
  DIAGNOSTIC_QUESTIONS,
  PlacementResult,
  buildPlacementResult,
} from '../data/levelTest';
import { QUESTS } from '../data/quests';
import { MentorLoadout } from '../data/store';
import { ProfessorVoxelAvatar } from './MentorArt';
import { CelebrationBurst } from './CelebrationBurst';
import { playCelebrate, playTap } from '../utils/sounds';

interface Props {
  lang: Lang;
  loadout: MentorLoadout;
  alreadyTaken?: boolean;
  onComplete: (result: PlacementResult, bonusDiamonds: number) => void;
  onExit: () => void;
}

export const LevelTest: React.FC<Props> = ({
  lang,
  loadout,
  alreadyTaken = false,
  onComplete,
  onExit,
}) => {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [earnedBonus, setEarnedBonus] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const q = DIAGNOSTIC_QUESTIONS[idx];

  const recordAndAdvance = (choiceId: string) => {
    const nextAnswers = { ...answers, [q.id]: choiceId };
    setAnswers(nextAnswers);

    if (idx < DIAGNOSTIC_QUESTIONS.length - 1) {
      playTap();
      setIdx((i) => i + 1);
    } else {
      const placement = buildPlacementResult(nextAnswers);
      const answeredCount = Object.values(nextAnswers).filter(
        (v) => v !== 'skip'
      ).length;
      const bonus =
        answeredCount < 4 ? 0 : alreadyTaken ? 5 : 25;
      setEarnedBonus(bonus);
      setResult(placement);
      setBurstKey((k) => k + 1);
      playCelebrate();
      onComplete(placement, bonus);
    }
  };

  // --- RESULT & CUSTOM PATH SCREEN ---
  if (result) {
    const pathQuests = result.pathQuestIds
      .map((id) => QUESTS.find((quest) => quest.id === id))
      .filter((quest): quest is NonNullable<typeof quest> => Boolean(quest));

    return (
      <div className="max-w-3xl mx-auto flex flex-col gap-6 animate-slide-up">
        <div className="relative p-6 sm:p-9 rounded-[32px] workbench-surface border border-emerald-400/40 overflow-hidden flex flex-col items-center text-center gap-5">
          <CelebrationBurst triggerKey={burstKey} />

          <ProfessorVoxelAvatar mood="celebrate" size="lg" loadout={loadout} />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold uppercase tracking-widest">
            <Trophy className="w-4 h-4" />
            {result.levelTitle[lang]}
          </div>

          <h2 className="font-pixel text-3xl sm:text-4xl font-extrabold text-white">
            {lang === 'sv'
              ? 'Din personliga stig är klar!'
              : 'Your Custom Path Is Ready!'}
          </h2>

          <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
            {result.summary[lang]}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-mono text-xs font-bold">
              {lang === 'sv' ? 'Resultat' : 'Score'}: {result.score}/
              {result.total}
            </span>
            {earnedBonus > 0 ? (
              <span className="px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-pixel text-xs font-bold inline-flex items-center gap-1.5">
                <Diamond className="w-3.5 h-3.5 fill-cyan-300" /> +{earnedBonus}{' '}
                {lang === 'sv' ? 'Bonusdiamanter!' : 'Bonus Diamonds!'}
              </span>
            ) : (
              <span className="px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold">
                {lang === 'sv'
                  ? 'Svara på minst 4 frågor för bonusdiamanter'
                  : 'Answer at least 4 questions for bonus diamonds'}
              </span>
            )}
          </div>

          {/* Generated Path Roadmap */}
          <div className="w-full mt-2 p-5 rounded-2xl bg-slate-950/70 border border-slate-800 text-left flex flex-col gap-3">
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-300 inline-flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              {lang === 'sv'
                ? 'Din rekommenderade ordning'
                : 'Your Recommended Order'}
            </div>

            {result.prioritizeTimesTables && (
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 font-pixel font-extrabold text-xs flex items-center justify-center shrink-0">
                  ★
                </span>
                <div className="flex-1">
                  <div className="text-sm font-bold text-amber-200 inline-flex items-center gap-1.5">
                    <Swords className="w-4 h-4" />
                    {lang === 'sv'
                      ? 'Daglig uppvärmning: Multiplikationsarenan'
                      : 'Daily Warmup: Multiplication Arena'}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {pathQuests.map((quest, i) => (
                <div
                  key={quest.id}
                  className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center gap-3"
                >
                  <span className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-pixel font-bold text-xs flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">
                      {quest.title[lang]}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {quest.lgrTag[lang]}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="voxel-btn mt-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 text-slate-950 font-pixel font-extrabold text-base shadow-[0_8px_28px_rgba(52,211,153,0.35)] inline-flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            {lang === 'sv' ? 'Öppna min stig på kartan!' : 'Go to My Custom Path!'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // --- ACTIVE QUESTION VIEW ---
  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-5 animate-slide-up">
      {/* Top Progress Bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-2xl quest-card border border-slate-700/70">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white hover:bg-slate-800/60"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Avbryt' : 'Exit'}
        </button>

        <div className="flex items-center gap-2 flex-1 max-w-sm">
          {DIAGNOSTIC_QUESTIONS.map((item, i) => (
            <div
              key={item.id}
              className={`h-2.5 flex-1 rounded-full transition-all ${
                i < idx
                  ? 'bg-emerald-400'
                  : i === idx
                  ? 'bg-gradient-to-r from-sky-400 to-indigo-400'
                  : 'bg-slate-800'
              }`}
            />
          ))}
        </div>

        <span className="text-xs font-mono font-bold text-sky-300">
          {idx + 1}/{DIAGNOSTIC_QUESTIONS.length}
        </span>
      </div>

      {/* Diagnostic Question Card */}
      <div
        key={q.id}
        className="p-6 sm:p-8 rounded-[28px] workbench-surface border border-sky-400/25 flex flex-col gap-6 animate-slide-up"
      >
        <div className="flex items-center gap-4">
          <ProfessorVoxelAvatar mood="happy" size="md" loadout={loadout} />
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
              {lang === 'sv' ? 'Nivåtest' : 'Level Check'} • {q.domainLabel[lang]}
            </span>
            <h2 className="font-pixel text-xl sm:text-2xl font-bold text-white mt-0.5 leading-snug">
              {q.prompt[lang]}
            </h2>
          </div>
        </div>

        {/* Optional Code Snippet */}
        {q.codeSnippet && (
          <div className="p-4 rounded-2xl bg-[#060b16] border border-slate-700 font-mono text-sm sm:text-base text-sky-200">
            {q.codeSnippet.map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-slate-600 select-none">{i + 1}</span>
                <pre className="whitespace-pre">{line}</pre>
              </div>
            ))}
          </div>
        )}

        {/* 4 Choice Buttons (hover gated to hover-capable devices so iPad never shows sticky highlight) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.choices.map((c) => (
            <button
              key={`${q.id}-${c.id}`}
              type="button"
              onClick={() => recordAndAdvance(c.id)}
              className="voxel-btn min-h-[56px] px-5 py-4 rounded-2xl bg-slate-900/90 [@media(hover:hover)]:hover:bg-sky-500/20 border-2 border-slate-700 [@media(hover:hover)]:hover:border-sky-400 active:bg-sky-500/25 text-left font-pixel font-bold text-base sm:text-lg text-white transition-all"
            >
              {c.label[lang]}
            </button>
          ))}
        </div>

        {/* Stress-free Skip Button */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {lang === 'sv'
              ? 'Ingen stress — testet hjälper oss bygga rätt stig för dig!'
              : 'No pressure — this just builds the best starting path for you!'}
          </span>
          <button
            type="button"
            onClick={() => recordAndAdvance('skip')}
            className="min-h-[44px] px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-bold inline-flex items-center gap-1.5 shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            {lang === 'sv' ? 'Osäker / Hoppa över' : 'Not sure / Skip'}
          </button>
        </div>
      </div>
    </div>
  );
};
