import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Diamond,
  FastForward,
  Gem,
  Lightbulb,
  Lock,
  Mountain,
  Pickaxe,
  Play,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { Lang } from '../types';
import {
  MINE_UNITS,
  MineProblem,
  MineUnit,
  generateDeepMineProblem,
  generateMineProblem,
} from '../data/equationMine';
import { CelebrationBurst } from './CelebrationBurst';
import { playCelebrate, playCoin, playCorrect, playWrong } from '../utils/sounds';

interface Props {
  lang: Lang;
  hasEmeraldMagnet?: boolean;
  hasDiamondTurbo?: boolean;
  onEarnRewards: (emeralds: number, diamonds: number) => void;
  onExit: () => void;
}

interface MineProgress {
  masteredUnits: number[]; // unit IDs 1..7
  bestDepth: number; // deepest meters in Deep Mine
}

const MINE_STORAGE_KEY = 'blockmath-equation-mine-v1';

function loadMineProgress(): MineProgress {
  try {
    const raw = localStorage.getItem(MINE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        masteredUnits: Array.isArray(parsed.masteredUnits)
          ? parsed.masteredUnits
          : [],
        bestDepth: Number(parsed.bestDepth) || 0,
      };
    }
  } catch {
    // ignore
  }
  return { masteredUnits: [], bestDepth: 0 };
}

type MineStage =
  | 'map'
  | 'lesson'
  | 'practice'
  | 'checkpoint'
  | 'unit-complete'
  | 'checkpoint-failed'
  | 'deep-mine';

export const EquationMine: React.FC<Props> = ({
  lang,
  hasEmeraldMagnet = false,
  hasDiamondTurbo = false,
  onEarnRewards,
  onExit,
}) => {
  const [mineProgress, setMineProgress] = useState<MineProgress>(loadMineProgress);
  const [stage, setStage] = useState<MineStage>('map');
  const [activeUnit, setActiveUnit] = useState<MineUnit>(MINE_UNITS[0]);

  // Problem runner state
  const [problem, setProblem] = useState<MineProblem>(() => generateMineProblem(1));
  const [typed, setTyped] = useState('');
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [stepNum, setStepNum] = useState(0); // 0..3 for practice, 0..2 for checkpoint
  const [burstKey, setBurstKey] = useState(0);
  const [rewardSummary, setRewardSummary] = useState<{
    wasFirst: boolean;
    emeralds: number;
    diamonds: number;
  } | null>(null);

  // Deep Mine state
  const [depth, setDepth] = useState(1); // 10m per solved equation

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(MINE_STORAGE_KEY, JSON.stringify(mineProgress));
    } catch {
      // ignore
    }
  }, [mineProgress]);

  const allSevenMastered = MINE_UNITS.every((u) =>
    mineProgress.masteredUnits.includes(u.id)
  );

  const openUnitLesson = (unit: MineUnit) => {
    setActiveUnit(unit);
    setStage('lesson');
  };

  const startPractice = (unit: MineUnit) => {
    setActiveUnit(unit);
    setStepNum(0);
    setProblem(generateMineProblem(unit.id));
    setTyped('');
    setStatus('idle');
    setShowHint(false);
    setBurstKey(0);
    setStage('practice');
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const startCheckpoint = (unit: MineUnit) => {
    setActiveUnit(unit);
    setStepNum(0);
    setProblem(generateMineProblem(unit.id));
    setTyped('');
    setStatus('idle');
    setShowHint(false);
    setBurstKey(0);
    setStage('checkpoint');
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const startDeepMine = () => {
    setDepth(1);
    setProblem(generateDeepMineProblem(1));
    setTyped('');
    setStatus('idle');
    setShowHint(false);
    setBurstKey(0);
    setStage('deep-mine');
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'correct') return;
    const trimmed = typed.trim();
    if (trimmed === '') return;
    const val = Number(trimmed);
    if (Number.isNaN(val)) return;

    if (val === problem.answer) {
      setStatus('correct');
      setBurstKey((k) => k + 1);
      playCorrect();
    } else {
      setStatus('wrong');
      playWrong();
      if (stage === 'checkpoint') {
        // Checkpoint requires 3/3 clean answers with no hints!
        window.setTimeout(() => {
          setStage('checkpoint-failed');
        }, 700);
      }
    }
  };

  const handleAdvance = () => {
    if (stage === 'practice') {
      if (stepNum < 3) {
        setStepNum((n) => n + 1);
        setProblem(generateMineProblem(activeUnit.id));
        setTyped('');
        setStatus('idle');
        setShowHint(false);
        setBurstKey(0);
        setTimeout(() => inputRef.current?.focus(), 40);
      } else {
        // Finished 4 practice problems → move right into Checkpoint!
        startCheckpoint(activeUnit);
      }
      return;
    }

    if (stage === 'checkpoint') {
      if (stepNum < 2) {
        setStepNum((n) => n + 1);
        setProblem(generateMineProblem(activeUnit.id));
        setTyped('');
        setStatus('idle');
        setBurstKey(0);
        setTimeout(() => inputRef.current?.focus(), 40);
      } else {
        // Passed 3/3 Checkpoint!
        const alreadyDone = mineProgress.masteredUnits.includes(activeUnit.id);
        const em = alreadyDone ? 0 : 40 + (hasEmeraldMagnet ? 20 : 0);
        const baseDia = alreadyDone ? 0 : 25;
        const dia = hasDiamondTurbo ? Math.round(baseDia * 1.25) : baseDia;

        if (!alreadyDone) {
          setMineProgress((prev) => ({
            ...prev,
            masteredUnits: [...prev.masteredUnits, activeUnit.id],
          }));
          onEarnRewards(em, dia);
        }
        setRewardSummary({ wasFirst: !alreadyDone, emeralds: em, diamonds: dia });
        playCelebrate();
        setStage('unit-complete');
      }
      return;
    }

    if (stage === 'deep-mine') {
      const nextDepth = depth + 1;
      const meters = depth * 10;
      setDepth(nextDepth);
      if (meters > mineProgress.bestDepth) {
        setMineProgress((prev) => ({ ...prev, bestDepth: meters }));
      }
      // Small steady reward every 3 deep-mine equations solved!
      if (depth % 3 === 0) {
        playCoin();
        onEarnRewards(15, 10);
      }
      setProblem(generateDeepMineProblem(nextDepth));
      setTyped('');
      setStatus('idle');
      setShowHint(false);
      setBurstKey(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  };

  // --- LESSON STAGE ---
  if (stage === 'lesson') {
    return (
      <div className="max-w-3xl mx-auto flex flex-col gap-5 animate-slide-up">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStage('map')}
            className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === 'sv' ? 'Tillbaka till gruvan' : 'Back to Mine'}
          </button>

          <button
            type="button"
            onClick={() => startCheckpoint(activeUnit)}
            className="min-h-[44px] px-4 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/45 text-amber-200 text-sm font-bold inline-flex items-center gap-1.5"
          >
            <FastForward className="w-4 h-4" />
            {lang === 'sv' ? 'Jag kan detta → Kontrollpunkt' : 'I know this → Checkpoint'}
          </button>
        </div>

        <div className="p-6 sm:p-8 rounded-[28px] workbench-surface border border-sky-400/25 flex flex-col gap-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-sky-300 inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              {activeUnit.title[lang]}
            </span>
            <h2 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white mt-1">
              {activeUnit.lessonTitle[lang]}
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {activeUnit.lessonSteps.map((s, i) => (
              <p
                key={i}
                className="text-base text-slate-200 leading-relaxed flex items-start gap-2.5"
              >
                <span className="text-emerald-400 font-bold">•</span>
                <span>{s[lang]}</span>
              </p>
            ))}
          </div>

          {/* Worked Example Card */}
          <div className="p-5 rounded-2xl bg-[#070d1d]/90 border border-emerald-400/35 flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              {lang === 'sv' ? 'Exempel' : 'Worked Example'}
            </span>
            <div className="font-pixel text-2xl sm:text-3xl font-extrabold text-white">
              {activeUnit.workedExample.equation}
            </div>
            <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-800">
              {activeUnit.workedExample.steps.map((st, i) => (
                <p key={i} className="text-sm sm:text-base text-slate-200">
                  {st[lang]}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => startPractice(activeUnit)}
              className="voxel-btn min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
            >
              {lang === 'sv' ? 'Starta övning (4 nya tal)' : 'Start Practice (4 Fresh Qs)'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- CHECKPOINT FAILED ---
  if (stage === 'checkpoint-failed') {
    return (
      <div className="max-w-xl mx-auto mt-6 p-8 rounded-[28px] workbench-surface border border-amber-400/40 text-center flex flex-col items-center gap-5 animate-slide-up">
        <XCircle className="w-14 h-14 text-amber-400" />
        <h2 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white">
          {lang === 'sv'
            ? 'Nästan! Kontrollpunkten kräver 3 av 3 rätt.'
            : 'Close! The Checkpoint requires 3/3 right.'}
        </h2>
        <p className="text-base text-slate-300">
          {lang === 'sv'
            ? `Rätt lösning var: ${problem.solutionSteps.sv}`
            : `The right solution was: ${problem.solutionSteps.en}`}
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <button
            type="button"
            onClick={() => startPractice(activeUnit)}
            className="voxel-btn min-h-[48px] px-6 py-3 rounded-full bg-sky-400 text-slate-950 font-extrabold text-base"
          >
            {lang === 'sv' ? 'Öva med ledtrådar' : 'Practice with Hints'}
          </button>
          <button
            type="button"
            onClick={() => startCheckpoint(activeUnit)}
            className="voxel-btn min-h-[48px] px-6 py-3 rounded-full bg-amber-400 text-slate-950 font-extrabold text-base"
          >
            {lang === 'sv' ? 'Testa kontrollpunkt igen' : 'Retry Checkpoint'}
          </button>
        </div>
      </div>
    );
  }

  // --- UNIT COMPLETE ---
  if (stage === 'unit-complete' && rewardSummary) {
    const nextUnit = MINE_UNITS.find((u) => u.id === activeUnit.id + 1);
    return (
      <div className="max-w-xl mx-auto mt-6 p-8 rounded-[28px] workbench-surface border border-emerald-400/45 text-center flex flex-col items-center gap-5 animate-slide-up">
        <Trophy className="w-14 h-14 text-amber-300" />
        <h2 className="font-pixel text-3xl font-extrabold text-white">
          {lang === 'sv'
            ? `Nivå ${activeUnit.id} bemästrad!`
            : `Unit ${activeUnit.id} Mastered!`}
        </h2>
        <p className="text-base text-slate-300">
          {rewardSummary.wasFirst
            ? lang === 'sv'
              ? '3 av 3 rätt utan ledtrådar! Grymt jobbat!'
              : '3 out of 3 right with zero hints! Awesome work!'
            : lang === 'sv'
            ? 'Snyggt repeterat! Du har redan bemästrat den här nivån.'
            : 'Great review! You already mastered this unit.'}
        </p>

        {rewardSummary.wasFirst && (
          <div className="flex flex-wrap justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-pixel text-lg font-bold">
              <Gem className="w-5 h-5" /> +{rewardSummary.emeralds}
            </span>
            <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-pixel text-lg font-bold">
              <Diamond className="w-4 h-4 fill-cyan-300" /> +{rewardSummary.diamonds}
            </span>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3 mt-2">
          {nextUnit ? (
            <button
              type="button"
              onClick={() => openUnitLesson(nextUnit)}
              className="voxel-btn min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
            >
              {lang === 'sv'
                ? `Nästa: Nivå ${nextUnit.id}`
                : `Next: Unit ${nextUnit.id}`}
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={startDeepMine}
              className="voxel-btn min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
            >
              <Mountain className="w-5 h-5" />
              {lang === 'sv' ? 'Gå ner i Djupgruvan!' : 'Enter the Deep Mine!'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setStage('map')}
            className="min-h-[48px] px-5 py-3 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-sm"
          >
            {lang === 'sv' ? 'Gruvkartan' : 'Mine Map'}
          </button>
        </div>
      </div>
    );
  }

  // --- PRACTICE, CHECKPOINT, OR DEEP MINE RUNNER ---
  if (stage === 'practice' || stage === 'checkpoint' || stage === 'deep-mine') {
    const isCheckpoint = stage === 'checkpoint';
    const isDeep = stage === 'deep-mine';
    const totalInStage = isCheckpoint ? 3 : 4;

    return (
      <div className="max-w-2xl mx-auto flex flex-col gap-5 pb-24 animate-slide-up">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-2xl quest-card border border-slate-700/70">
          <button
            type="button"
            onClick={() => setStage('map')}
            className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === 'sv' ? 'Avbryt' : 'Exit'}
          </button>

          <span
            className={`text-xs sm:text-sm font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${
              isCheckpoint
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                : isDeep
                ? 'bg-violet-500/20 border-violet-400/50 text-violet-200'
                : 'bg-sky-500/15 border-sky-400/40 text-sky-300'
            }`}
          >
            {isCheckpoint
              ? lang === 'sv'
                ? `Kontrollpunkt ${stepNum + 1}/3 • Inga ledtrådar`
                : `Checkpoint ${stepNum + 1}/3 • No Hints`
              : isDeep
              ? lang === 'sv'
                ? `Djupgruvan • ${depth * 10}m (Rekord: ${mineProgress.bestDepth}m)`
                : `Deep Mine • ${depth * 10}m (Best: ${mineProgress.bestDepth}m)`
              : lang === 'sv'
              ? `Övning ${stepNum + 1}/${totalInStage}`
              : `Practice ${stepNum + 1}/${totalInStage}`}
          </span>
        </div>

        {/* Equation Card — TYPE THE ANSWER (no tapping until green!) */}
        <form
          onSubmit={handleCheck}
          className="relative p-6 sm:p-8 rounded-[28px] workbench-surface border border-slate-700/80 flex flex-col items-center gap-6"
        >
          <CelebrationBurst triggerKey={burstKey} />

          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-sm font-bold text-slate-400">
              {lang === 'sv' ? 'Räkna ut vad x är:' : 'Solve for x:'}
            </span>
            {problem.equationLines.map((line, i) => (
              <div
                key={i}
                className="font-pixel text-3xl sm:text-5xl font-extrabold text-white tracking-wide"
              >
                {line}
              </div>
            ))}
          </div>

          {/* Numeric Answer Input */}
          <div className="flex items-center gap-3 w-full max-w-xs">
            <span className="font-pixel text-2xl sm:text-3xl font-bold text-sky-300 shrink-0">
              x =
            </span>
            <input
              ref={inputRef}
              type="number"
              inputMode="numeric"
              autoFocus
              disabled={status === 'correct'}
              value={typed}
              onChange={(e) => {
                setTyped(e.target.value);
                if (status === 'wrong') setStatus('idle');
              }}
              placeholder="?"
              aria-label={lang === 'sv' ? 'Skriv värdet för x' : 'Type value for x'}
              className="w-full min-h-[56px] px-4 py-3 rounded-2xl bg-slate-950 border-2 border-slate-700 focus:border-sky-400 outline-none font-pixel text-3xl text-center text-white"
            />
          </div>

          {/* Hint button ONLY in Practice & Deep Mine (NEVER in Checkpoint!) */}
          {!isCheckpoint && status !== 'correct' && (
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
                ? 'Visa ledtråd'
                : 'Show Hint'}
            </button>
          )}

          {showHint && !isCheckpoint && (
            <div className="w-full p-4 rounded-2xl bg-amber-500/10 border border-amber-400/40 text-amber-100 text-sm sm:text-base flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <p>{problem.hint[lang]}</p>
            </div>
          )}

          {status === 'wrong' && !isCheckpoint && (
            <div className="w-full p-4 rounded-2xl bg-rose-500/12 border border-rose-400/45 text-rose-100 text-sm sm:text-base flex items-center gap-3">
              <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <p>
                {lang === 'sv'
                  ? 'Inte riktigt — kolla uträkningen och testa igen!'
                  : 'Not quite — double-check your steps and try again!'}
              </p>
            </div>
          )}

          {status === 'correct' && (
            <div className="w-full p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-100 text-sm sm:text-base flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-emerald-300">
                  {lang === 'sv' ? 'Helt rätt!' : 'Spot on!'}
                </div>
                <p className="mt-0.5 font-mono">{problem.solutionSteps[lang]}</p>
              </div>
            </div>
          )}

          {/* Fixed Bottom Action Bar */}
          <div className="fixed bottom-0 left-0 right-0 z-30 backdrop-blur-xl bg-[#070d1d]/92 border-t border-slate-800/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="max-w-2xl mx-auto flex items-center justify-end gap-3">
              {status === 'correct' ? (
                <button
                  type="button"
                  onClick={handleAdvance}
                  className="voxel-btn min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {isDeep
                    ? lang === 'sv'
                      ? 'Gräv djupare (+10m)'
                      : 'Dig Deeper (+10m)'
                    : lang === 'sv'
                    ? 'Nästa'
                    : 'Next'}
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={typed.trim() === ''}
                  className="voxel-btn min-h-[48px] px-8 py-3 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 disabled:opacity-40 text-slate-950 font-pixel font-extrabold text-base"
                >
                  {lang === 'sv' ? 'Kontrollera' : 'Check Answer'}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    );
  }

  // --- MINE MAP (7 UNITS + DEEP MINE) ---
  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6 animate-slide-up">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Tillbaka' : 'Back'}
        </button>

        <span className="text-sm font-bold text-emerald-300">
          {mineProgress.masteredUnits.length} / {MINE_UNITS.length}{' '}
          {lang === 'sv' ? 'nivåer klara' : 'units mastered'}
        </span>
      </div>

      {/* Header */}
      <div className="p-6 rounded-[28px] workbench-surface border border-sky-400/25 flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-sky-500/20 border border-sky-400/40 text-sky-300 flex items-center justify-center shrink-0">
          <Pickaxe className="w-7 h-7" />
        </div>
        <div>
          <h1 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white">
            {lang === 'sv' ? 'Ekvationsgruvan (7 nivåer)' : 'Equation Mine (7 Units)'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-1 leading-relaxed">
            {lang === 'sv'
              ? 'Skriv in svaret själv — inget gissande! Varje nivå har en lektion, nya övningstal och en kontrollpunkt utan ledtrådar. Kan du redan nivån? Hoppa direkt till kontrollpunkten!'
              : 'Type your own answer — no tapping until green! Each unit has a lesson, fresh practice problems, and a no-hint checkpoint. Already know it? Skip straight to the checkpoint!'}
          </p>
        </div>
      </div>

      {/* 7 Progressive Units */}
      <div className="flex flex-col gap-3">
        {MINE_UNITS.map((unit) => {
          const mastered = mineProgress.masteredUnits.includes(unit.id);
          return (
            <div
              key={unit.id}
              className={`p-5 rounded-3xl quest-card border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                mastered ? 'border-emerald-400/50' : 'border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`w-10 h-10 rounded-xl font-pixel font-extrabold text-base flex items-center justify-center shrink-0 ${
                    mastered
                      ? 'bg-emerald-400 text-slate-950'
                      : 'bg-slate-800 text-sky-300 border border-slate-700'
                  }`}
                >
                  {mastered ? '✓' : unit.id}
                </span>
                <div className="min-w-0">
                  <div className="font-pixel text-base sm:text-lg font-bold text-white">
                    {unit.title[lang]}
                  </div>
                  <div className="text-sm font-mono text-sky-300 mt-0.5">
                    {unit.example}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openUnitLesson(unit)}
                  className="voxel-btn min-h-[44px] px-4 py-2 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm inline-flex items-center gap-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {lang === 'sv' ? 'Lektion' : 'Learn'}
                </button>

                {!mastered && (
                  <button
                    type="button"
                    onClick={() => startCheckpoint(unit)}
                    className="voxel-btn min-h-[44px] px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-300 font-bold text-sm inline-flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    {lang === 'sv' ? 'Jag kan detta' : 'I know this'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Endless Deep Mine (Unlocked after Unit 7!) */}
      <div
        className={`p-6 rounded-[28px] border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          allSevenMastered
            ? 'bg-gradient-to-r from-violet-950/90 via-slate-900 to-amber-950/60 border-amber-400/60'
            : 'bg-slate-900/60 border-slate-800 opacity-80'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
            {allSevenMastered ? (
              <Mountain className="w-6 h-6" />
            ) : (
              <Lock className="w-6 h-6 text-slate-400" />
            )}
          </div>
          <div>
            <h2 className="font-pixel text-xl font-extrabold text-white">
              {lang === 'sv'
                ? 'Djupgruvan (Oändligt läge)'
                : 'Deep Mine (Endless Mode)'}
            </h2>
            <p className="text-sm text-slate-300 mt-0.5">
              {allSevenMastered
                ? lang === 'sv'
                  ? `Större tal, två sidor och två okända! Ditt djuprekord: ${mineProgress.bestDepth}m`
                  : `Bigger numbers, both sides, and two unknowns! Your deepest record: ${mineProgress.bestDepth}m`
                : lang === 'sv'
                ? 'Klara kontrollpunkten på alla 7 nivåer för att låsa upp den oändliga Djupgruvan!'
                : 'Pass the checkpoint on all 7 units to unlock the endless Deep Mine!'}
            </p>
          </div>
        </div>

        {allSevenMastered && (
          <button
            type="button"
            onClick={startDeepMine}
            className="voxel-btn min-h-[48px] px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2 shrink-0"
          >
            <Pickaxe className="w-5 h-5" />
            {lang === 'sv' ? 'Gräv nu!' : 'Enter Deep Mine'}
          </button>
        )}
      </div>
    </div>
  );
};
