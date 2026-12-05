import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Crown,
  Diamond,
  Gem,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { Lang } from '../types';
import {
  GeneratedQuestion,
  generateDailyMission,
} from '../data/missionGenerator';
import { MentorLoadout } from '../data/store';
import { ProfessorVoxelAvatar } from './MentorArt';
import { CelebrationBurst } from './CelebrationBurst';
import { playCelebrate, playCorrect, playWrong } from '../utils/sounds';

interface Props {
  lang: Lang;
  level: 1 | 2 | 3;
  loadout: MentorLoadout;
  hasSuperWings?: boolean;
  alreadyDoneToday: boolean;
  hasEmeraldMagnet?: boolean;
  hasDiamondTurbo?: boolean;
  onComplete: (earnedEmeralds: number, earnedDiamonds: number) => void;
  onExit: () => void;
}

export const DailyMission: React.FC<Props> = ({
  lang,
  level,
  loadout,
  hasSuperWings = false,
  alreadyDoneToday,
  hasEmeraldMagnet = false,
  hasDiamondTurbo = false,
  onComplete,
  onExit,
}) => {
  const [questions, setQuestions] = useState<GeneratedQuestion[]>(() =>
    generateDailyMission(level)
  );
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [wrongCount, setWrongCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [firstTryScore, setFirstTryScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [earnedEm, setEarnedEm] = useState(0);
  const [earnedDia, setEarnedDia] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const q = questions[idx];

  const handleCheck = () => {
    if (!selected || status === 'correct') return;
    if (selected === q.correctId) {
      if (wrongCount === 0) setFirstTryScore((s) => s + 1);
      setStatus('correct');
      setBurstKey((k) => k + 1);
      playCorrect();
    } else {
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);
      setStatus('wrong');
      if (nextWrong >= 2) setShowHint(true);
      playWrong();
    }
  };

  const handleNext = () => {
    if (idx < questions.length - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
      setStatus('idle');
      setWrongCount(0);
      setShowHint(false);
      setBurstKey(0);
    } else {
      const baseEm = alreadyDoneToday ? firstTryScore * 3 : firstTryScore * 8;
      const totalEm =
        baseEm > 0 ? baseEm + (!alreadyDoneToday && hasEmeraldMagnet ? 20 : 0) : 0;
      const baseDia = alreadyDoneToday
        ? Math.min(10, firstTryScore)
        : Math.max(5, firstTryScore * 4);
      const totalDia =
        firstTryScore >= 4
          ? hasDiamondTurbo
            ? Math.round(baseDia * 1.25)
            : baseDia
          : 0;
      setEarnedEm(totalEm);
      setEarnedDia(totalDia);
      setFinished(true);
      playCelebrate();
      onComplete(totalEm, totalDia);
    }
  };

  const handleNewPractice = () => {
    setQuestions(generateDailyMission(level));
    setIdx(0);
    setSelected(null);
    setStatus('idle');
    setWrongCount(0);
    setShowHint(false);
    setFirstTryScore(0);
    setFinished(false);
    setBurstKey(0);
  };

  if (finished) {
    return (
      <div className="max-w-xl mx-auto mt-6 p-8 rounded-[28px] workbench-surface border border-emerald-400/40 text-center flex flex-col items-center gap-5 animate-slide-up">
        <ProfessorVoxelAvatar
          mood="celebrate"
          size="lg"
          loadout={loadout}
          hasSuperWings={hasSuperWings}
        />
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/15 border border-amber-400/40 px-3 py-1 rounded-full">
          <Trophy className="w-3.5 h-3.5" />
          {lang === 'sv' ? 'Dagens Uppdrag klart!' : 'Daily Mission Complete!'}
        </div>
        <h2 className="font-pixel text-3xl font-extrabold text-white">
          {firstTryScore} / {questions.length}{' '}
          {lang === 'sv' ? 'på första försöket!' : 'on the first try!'}
        </h2>
        <p className="text-slate-300 text-base max-w-md">
          {lang === 'sv'
            ? 'Smaragdfyren är laddad för idag! Vill du öva mer kan du starta en ny omgång med helt nya tal.'
            : 'The Emerald Beacon is charged for today! Want more practice? Generate a brand-new set of numbers anytime.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {earnedEm > 0 && (
            <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-pixel text-lg font-bold">
              <Gem className="w-5 h-5" /> +{earnedEm}
            </span>
          )}
          {earnedDia > 0 && (
            <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-pixel text-lg font-bold">
              <Diamond className="w-4 h-4 fill-cyan-300" /> +{earnedDia}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <button
            type="button"
            onClick={handleNewPractice}
            className="voxel-btn min-h-[48px] px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {lang === 'sv' ? 'Nya tal (Öva mer)' : 'Fresh Set (Practice More)'}
          </button>
          <button
            type="button"
            onClick={onExit}
            className="voxel-btn min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-extrabold"
          >
            {lang === 'sv' ? 'Tillbaka' : 'Done'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-5 pb-24 animate-slide-up">
      {/* Top Progress */}
      <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-2 rounded-2xl quest-card border border-slate-700/70">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Avbryt' : 'Exit'}
        </button>

        <div className="flex items-center gap-1.5 flex-1 max-w-sm">
          {questions.map((item, i) => (
            <div
              key={item.id}
              className={`h-2.5 flex-1 rounded-full transition-all ${
                i < idx
                  ? 'bg-emerald-400'
                  : i === idx
                  ? 'bg-gradient-to-r from-amber-400 to-sky-400'
                  : 'bg-slate-800'
              }`}
            />
          ))}
        </div>

        <span className="text-xs sm:text-sm font-mono font-bold text-amber-300">
          {idx + 1}/{questions.length}
        </span>
      </div>

      {/* Mission Question Card */}
      <div
        key={q.id}
        className="relative p-6 sm:p-8 rounded-[28px] workbench-surface border border-slate-700/80 flex flex-col gap-5 animate-slide-up"
      >
        <CelebrationBurst triggerKey={burstKey} />

        <div className="flex items-center gap-3.5">
          <ProfessorVoxelAvatar
            mood={
              status === 'correct'
                ? 'celebrate'
                : status === 'wrong'
                ? 'thinking'
                : 'happy'
            }
            size="md"
            loadout={loadout}
            hasSuperWings={hasSuperWings}
          />
          <div className="flex flex-wrap items-center gap-2">
            {q.category === 'boss' && (
              <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 inline-flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" /> Boss
              </span>
            )}
            {q.category === 'new-topic' && (
              <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/50 text-violet-200">
                ★ {lang === 'sv' ? 'Nytt ämne' : 'New Topic'}
              </span>
            )}
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300">
              {q.topicTag[lang]}
            </span>
          </div>
        </div>

        <p className="text-white font-semibold text-base sm:text-lg leading-relaxed">
          {q.prompt[lang]}
        </p>

        {/* 4 Shuffled Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.choices.map((c) => {
            const active = selected === c.id;
            return (
              <button
                key={c.id}
                type="button"
                disabled={status === 'correct'}
                onClick={() => {
                  setSelected(c.id);
                  if (status === 'wrong') setStatus('idle');
                }}
                className={`voxel-btn min-h-[56px] px-5 py-3.5 rounded-2xl border-2 text-left font-pixel font-bold text-base sm:text-lg transition-all ${
                  status === 'correct' && c.id === q.correctId
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                    : active
                    ? 'bg-sky-500/25 border-sky-400 text-white'
                    : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-100'
                }`}
              >
                {c.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Hint Toggle */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="min-h-[44px] px-4 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-300 text-sm font-bold inline-flex items-center gap-1.5"
          >
            <Lightbulb className="w-4 h-4" />
            {showHint
              ? lang === 'sv'
                ? 'Dölj ledtråd'
                : 'Hide Hint'
              : lang === 'sv'
              ? 'Ledtråd'
              : 'Hint'}
          </button>
        </div>

        {showHint && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/40 text-amber-100 text-sm sm:text-base flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <p>{q.hint[lang]}</p>
          </div>
        )}

        {status === 'wrong' && (
          <div className="p-4 rounded-2xl bg-rose-500/12 border border-rose-400/45 text-rose-100 text-sm sm:text-base flex items-start gap-3">
            <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <p>
              {wrongCount >= 3
                ? q.explanation[lang]
                : lang === 'sv'
                ? 'Inte riktigt — kika på ledtråden och testa ett annat val!'
                : 'Not quite — check the hint and try another choice!'}
            </p>
          </div>
        )}

        {status === 'correct' && (
          <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-100 text-sm sm:text-base flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-emerald-300">
                {lang === 'sv' ? 'Snyggt!' : 'Spot on!'}
              </div>
              <p className="mt-0.5">{q.explanation[lang]}</p>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 backdrop-blur-xl bg-[#070d1d]/92 border-t border-slate-800/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="max-w-3xl mx-auto flex items-center justify-end gap-3">
          {status === 'correct' ? (
            <button
              type="button"
              onClick={handleNext}
              className="voxel-btn min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {idx < questions.length - 1
                ? lang === 'sv'
                  ? 'Nästa fråga'
                  : 'Next Question'
                : lang === 'sv'
                ? 'Slutför uppdraget!'
                : 'Finish Mission!'}
            </button>
          ) : (
            <button
              type="button"
              disabled={!selected}
              onClick={handleCheck}
              className="voxel-btn min-h-[48px] px-8 py-3 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 disabled:opacity-40 text-slate-950 font-pixel font-extrabold text-base"
            >
              {lang === 'sv' ? 'Kontrollera' : 'Check Answer'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
