import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Flame,
  Gem,
  Grid3X3,
  Lightbulb,
  Play,
  RotateCcw,
  Swords,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { Lang } from '../types';
import { CelebrationBurst } from './CelebrationBurst';
import { playCelebrate, playCoin, playCorrect, playWrong } from '../utils/sounds';

interface Props {
  lang: Lang;
  speedrunSeconds?: number;
  onExit: () => void;
  onEarnRewards: (emeralds: number, diamonds: number) => void;
}

type TableFilter =
  | { kind: 'single'; n: number }
  | { kind: 'mix' }
  | { kind: 'tricky' };

type PlayMode = 'practice' | 'speedrun';

interface Question {
  a: number;
  b: number;
  answer: number;
  choices: number[];
}

interface MasteryData {
  mastered: Record<string, number>; // "a*b" -> streak count (2+ = mastered)
  bestSpeedrun: number;
  dailyRewards?: { date: string; counts: Record<string, number> };
}

function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getFilterKey(filter: TableFilter): string {
  if (filter.kind === 'single') return `x${filter.n}`;
  return filter.kind;
}

/** Difficulty-based diamond reward so easy tables can't be farmed! */
function getBaseDiamonds(filter: TableFilter): number {
  if (filter.kind === 'tricky') return 25;
  if (filter.kind === 'mix') return 20;
  if (filter.n === 1) return 0; // x1 is warmup only!
  if (filter.n === 2 || filter.n === 5 || filter.n === 10) return 5;
  if (filter.n === 3 || filter.n === 4 || filter.n === 11) return 12;
  return 20; // x6, x7, x8, x9, x12
}

const MASTERY_KEY = 'blockmath-mult-mastery-v1';

function loadMastery(): MasteryData {
  try {
    const raw = localStorage.getItem(MASTERY_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { mastered: {}, bestSpeedrun: 0 };
}

function makeChoices(a: number, b: number): number[] {
  const ans = a * b;
  const set = new Set<number>([ans]);
  const candidates = [
    ans + a,
    ans - a,
    ans + b,
    ans - b,
    ans + 1,
    ans - 1,
    ans + 2,
    ans - 2,
    (a + 1) * b,
    Math.max(1, (a - 1) * b),
  ].filter((x) => x > 0 && x !== ans);

  while (set.size < 4 && candidates.length > 0) {
    const idx = Math.floor(Math.random() * candidates.length);
    set.add(candidates.splice(idx, 1)[0]);
  }
  while (set.size < 4) {
    set.add(ans + set.size * 3);
  }
  return Array.from(set).sort(() => Math.random() - 0.5);
}

function generateQuestion(filter: TableFilter, prevKey?: string): Question {
  for (let tries = 0; tries < 12; tries++) {
    let a = 2;
    let b = 2;
    if (filter.kind === 'single') {
      a = filter.n;
      b = Math.floor(Math.random() * 10) + 1; // 1..10
    } else if (filter.kind === 'tricky') {
      const tricky = [6, 7, 8, 9];
      a = tricky[Math.floor(Math.random() * tricky.length)];
      b = Math.floor(Math.random() * 7) + 3; // 3..9
    } else {
      a = Math.floor(Math.random() * 9) + 2; // 2..10
      b = Math.floor(Math.random() * 9) + 2; // 2..10
    }

    const key = `${a}x${b}`;
    if (key !== prevKey || tries === 11) {
      return { a, b, answer: a * b, choices: makeChoices(a, b) };
    }
  }
  return { a: 6, b: 7, answer: 42, choices: makeChoices(6, 7) };
}

export const MultiplicationArena: React.FC<Props> = ({
  lang,
  speedrunSeconds = 60,
  onExit,
  onEarnRewards,
}) => {
  const [mastery, setMastery] = useState<MasteryData>(loadMastery);
  const [filter, setFilter] = useState<TableFilter>({ kind: 'tricky' });
  const [mode, setMode] = useState<PlayMode>('practice');
  const [inputStyle, setInputStyle] = useState<'choices' | 'type'>('choices');
  const [view, setView] = useState<'lobby' | 'playing' | 'summary' | 'map'>(
    'lobby'
  );

  // Active round state
  const [question, setQuestion] = useState<Question>(() =>
    generateQuestion({ kind: 'tricky' })
  );
  const [typed, setTyped] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [missedCurrent, setMissedCurrent] = useState(false);
  const [showVisualHint, setShowVisualHint] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(speedrunSeconds);
  const [earnedInRound, setEarnedInRound] = useState(0);
  const [earnedDiamondsInRound, setEarnedDiamondsInRound] = useState(0);
  const [farmLimitHit, setFarmLimitHit] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [shaking, setShaking] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const nextTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const scoreRef = useRef(0);

  const clearTimers = () => {
    if (nextTimerRef.current !== null) {
      window.clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(MASTERY_KEY, JSON.stringify(mastery));
    } catch {
      // ignore
    }
  }, [mastery]);

  // Speedrun countdown timer
  useEffect(() => {
    if (view !== 'playing' || mode !== 'speedrun') return;
    if (timeLeft <= 0) {
      clearTimers();
      finishRound(scoreRef.current);
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, mode, timeLeft]);

  const startRound = (selectedMode: PlayMode) => {
    clearTimers();
    setMode(selectedMode);
    setScore(0);
    scoreRef.current = 0;
    setAnswered(0);
    setCombo(0);
    setTimeLeft(speedrunSeconds);
    setEarnedInRound(0);
    setEarnedDiamondsInRound(0);
    setFarmLimitHit(false);
    setFeedback('idle');
    setMissedCurrent(false);
    setShowVisualHint(false);
    setShaking(false);
    setBurstKey(0);
    setTyped('');
    setQuestion(generateQuestion(filter));
    setView('playing');
  };

  const finishRound = (finalScore: number) => {
    clearTimers();
    const isOneTable = filter.kind === 'single' && filter.n === 1;
    const emeraldReward =
      isOneTable || finalScore <= 0 ? 0 : finalScore * 5;

    // Fair diamond calculation: prevent farming x1 or repeating the same table endlessly
    const today = getTodayKey();
    const fKey = getFilterKey(filter);
    const prevDaily =
      mastery.dailyRewards?.date === today
        ? mastery.dailyRewards.counts
        : {};
    const timesToday = prevDaily[fKey] ?? 0;
    const baseDiamonds = getBaseDiamonds(filter);
    const qualified = mode === 'practice' ? finalScore >= 8 : finalScore >= 6;
    const isEasySingle =
      filter.kind === 'single' && [1, 2, 5, 10].includes(filter.n);
    const maxRunsPerDay = isEasySingle ? 1 : 3;

    let diamondReward = 0;
    let hitLimit = false;
    if (!qualified || baseDiamonds === 0) {
      diamondReward = 0;
      if (baseDiamonds === 0) hitLimit = true;
    } else if (timesToday >= maxRunsPerDay) {
      diamondReward = 0;
      hitLimit = true;
    } else {
      diamondReward =
        mode === 'speedrun'
          ? Math.min(35, Math.round((finalScore / 10) * baseDiamonds))
          : baseDiamonds;
    }

    setEarnedInRound(emeraldReward);
    setEarnedDiamondsInRound(diamondReward);
    setFarmLimitHit(hitLimit);
    playCelebrate();
    onEarnRewards(emeraldReward, diamondReward);

    setMastery((prev) => {
      const currentCounts =
        prev.dailyRewards?.date === today ? prev.dailyRewards.counts : {};
      return {
        ...prev,
        bestSpeedrun:
          mode === 'speedrun' && finalScore > prev.bestSpeedrun
            ? finalScore
            : prev.bestSpeedrun,
        dailyRewards: {
          date: today,
          counts: {
            ...currentCounts,
            [fKey]: (currentCounts[fKey] ?? 0) + (diamondReward > 0 ? 1 : 0),
          },
        },
      };
    });
    setView('summary');
  };

  const nextQuestion = (nextScore: number, nextAnswered: number) => {
    if (mode === 'practice' && nextAnswered >= 10) {
      finishRound(nextScore);
      return;
    }
    const prevKey = `${question.a}x${question.b}`;
    setQuestion(generateQuestion(filter, prevKey));
    setFeedback('idle');
    setMissedCurrent(false);
    setShowVisualHint(false);
    setTyped('');
    setTimeout(() => inputRef.current?.focus(), 30);
  };

  const submitAnswer = (val: number) => {
    if (feedback === 'correct') return;
    const factKey = `${Math.min(question.a, question.b)}*${Math.max(
      question.a,
      question.b
    )}`;

    if (val === question.answer) {
      const gainedPoint = !missedCurrent;
      const nextScore = gainedPoint ? score + 1 : score;
      const nextAnswered = answered + 1;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setAnswered(nextAnswered);
      if (gainedPoint) setCombo((c) => c + 1);
      setFeedback('correct');
      setShaking(false);
      setBurstKey((k) => k + 1);
      if (gainedPoint && combo >= 2) playCoin();
      else playCorrect();

      if (gainedPoint) {
        setMastery((prev) => ({
          ...prev,
          mastered: {
            ...prev.mastered,
            [factKey]: Math.min(5, (prev.mastered[factKey] ?? 0) + 1),
          },
        }));
      }

      clearTimers();
      nextTimerRef.current = window.setTimeout(
        () => nextQuestion(nextScore, nextAnswered),
        520
      );
    } else {
      setCombo(0);
      setMissedCurrent(true);
      setFeedback('wrong');
      setShowVisualHint(true);
      setShaking(true);
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
      shakeTimerRef.current = window.setTimeout(() => setShaking(false), 380);
      playWrong();
      setMastery((prev) => ({
        ...prev,
        mastered: {
          ...prev.mastered,
          [factKey]: 0,
        },
      }));
    }
  };

  const handleTypeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(typed.trim());
    if (!Number.isNaN(num) && typed.trim() !== '') {
      submitAnswer(num);
    }
  };

  // Count total mastered facts out of 55 unique pairs (1..10)
  const masteredCount = Object.values(mastery.mastered).filter(
    (v) => v >= 2
  ).length;

  const isSelectedFilter = (f: TableFilter) => {
    if (f.kind !== filter.kind) return false;
    if (f.kind === 'single' && filter.kind === 'single') return f.n === filter.n;
    return true;
  };

  // --- SUMMARY VIEW ---
  if (view === 'summary') {
    return (
      <div className="max-w-xl mx-auto mt-6 p-8 rounded-3xl bg-slate-900/90 border-2 border-emerald-500/50 shadow-block text-center flex flex-col items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-amber-500/20 border-2 border-amber-400/60 flex items-center justify-center">
          <Trophy className="w-10 h-10 text-amber-300" />
        </div>
        <h2 className="font-pixel text-3xl font-bold text-white">
          {lang === 'sv' ? 'Snyggt kämpat!' : 'Awesome Round!'}
        </h2>
        <p className="text-slate-300 text-lg">
          {mode === 'practice'
            ? lang === 'sv'
              ? `Du klarade ${score} av 10 på första försöket!`
              : `You solved ${score} out of 10 on the first try!`
            : lang === 'sv'
            ? `Du hann med ${score} rätt på ${speedrunSeconds} sekunder! (Rekord: ${mastery.bestSpeedrun})`
            : `You scored ${score} right in ${speedrunSeconds} seconds! (Best: ${mastery.bestSpeedrun})`}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {earnedInRound > 0 && (
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-pixel text-lg font-bold">
              <Gem className="w-5 h-5" /> +{earnedInRound}{' '}
              {lang === 'sv' ? 'Smaragder' : 'Emeralds'}
            </div>
          )}
          {earnedDiamondsInRound > 0 && (
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-pixel text-lg font-bold">
              💎 +{earnedDiamondsInRound}{' '}
              {lang === 'sv' ? 'Diamanter' : 'Diamonds'}
            </div>
          )}
        </div>

        {farmLimitHit && (
          <p className="text-xs sm:text-sm font-semibold text-amber-300 bg-amber-500/10 border border-amber-400/35 px-4 py-2.5 rounded-2xl max-w-md">
            {lang === 'sv'
              ? 'Haha, bra försök! Testa en svårare eller ny tabell (som ×6, ×7, ×8, ×9 eller Blandat) för att tjäna fler diamanter!'
              : 'Haha, nice try! Switch to a trickier or new table (like ×6, ×7, ×8, ×9, or All Mix) to earn more diamonds!'}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <button
            type="button"
            onClick={() => startRound(mode)}
            className="voxel-btn px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-block-emerald inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {lang === 'sv' ? 'Spela igen' : 'Play Again'}
          </button>
          <button
            type="button"
            onClick={() => setView('lobby')}
            className="voxel-btn px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold"
          >
            {lang === 'sv' ? 'Byt tabell' : 'Change Table'}
          </button>
        </div>
      </div>
    );
  }

  // --- MASTERY HEATMAP VIEW ---
  if (view === 'map') {
    return (
      <div className="max-w-3xl mx-auto flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setView('lobby')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === 'sv' ? 'Tillbaka till arenan' : 'Back to Arena'}
          </button>
          <span className="text-xs font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/40 px-3 py-1 rounded-full">
            {masteredCount} {lang === 'sv' ? 'bemästrade' : 'mastered'}
          </span>
        </div>

        <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border-2 border-slate-800 shadow-block overflow-x-auto">
          <h2 className="font-pixel text-2xl font-bold text-white mb-1">
            {lang === 'sv'
              ? 'Multiplikationstabellen (1–10)'
              : 'Multiplication Mastery Map (1–10)'}
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            {lang === 'sv'
              ? 'Gröna block = du har svarat rätt 2+ gånger! Klicka på en rad för att träna just den tabellen.'
              : 'Green blocks = answered right 2+ times! Click any row number to practice that table.'}
          </p>

          <div className="grid grid-cols-11 gap-1 min-w-[440px]">
            <div className="h-9 flex items-center justify-center font-pixel font-bold text-amber-300">
              ×
            </div>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((col) => (
              <div
                key={`h-${col}`}
                className="h-9 flex items-center justify-center font-mono text-xs font-bold text-slate-400"
              >
                {col}
              </div>
            ))}

            {Array.from({ length: 10 }, (_, rIdx) => rIdx + 1).map((row) => (
              <React.Fragment key={`r-${row}`}>
                <button
                  type="button"
                  onClick={() => {
                    setFilter({ kind: 'single', n: row });
                    setView('lobby');
                  }}
                  className="h-9 rounded-lg bg-slate-800 hover:bg-amber-500/30 font-mono text-xs font-bold text-amber-300"
                  title={`Practice ×${row}`}
                >
                  {row}
                </button>
                {Array.from({ length: 10 }, (_, cIdx) => cIdx + 1).map(
                  (col) => {
                    const key = `${Math.min(row, col)}*${Math.max(row, col)}`;
                    const level = mastery.mastered[key] ?? 0;
                    return (
                      <div
                        key={`${row}-${col}`}
                        className={`h-9 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                          level >= 2
                            ? 'bg-emerald-500/25 border-emerald-400/60 text-emerald-200'
                            : level === 1
                            ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                            : 'bg-slate-800/70 border-slate-700/70 text-slate-400'
                        }`}
                      >
                        {row * col}
                      </div>
                    );
                  }
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- PLAYING VIEW ---
  if (view === 'playing') {
    // Visual helper: split larger factor into 5 + rest if > 5 (mental math trick!)
    const showSplitTrick = question.a > 5 && question.b > 5;
    const splitA = 5;
    const restA = question.a - 5;

    return (
      <div className="max-w-2xl mx-auto flex flex-col gap-5">
        {/* Top HUD */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              clearTimers();
              setView('lobby');
            }}
            className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white hover:bg-slate-800/60"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === 'sv' ? 'Avsluta' : 'Quit'}
          </button>

          <div className="flex items-center gap-2.5">
            {mode === 'speedrun' ? (
              <div
                className={`px-3.5 py-1.5 rounded-xl border font-mono font-bold text-sm inline-flex items-center gap-1.5 ${
                  timeLeft <= 10
                    ? 'bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse'
                    : 'bg-sky-500/15 border-sky-400/40 text-sky-300'
                }`}
              >
                <Timer className="w-4 h-4" /> {timeLeft}s
              </div>
            ) : (
              <span className="text-xs font-mono font-bold text-slate-400">
                {answered}/10
              </span>
            )}

            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-mono text-sm font-bold">
              ✓ {score}
            </div>

            {combo >= 2 && (
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-300 font-mono text-sm font-bold inline-flex items-center gap-1">
                <Flame className="w-4 h-4" /> {combo}×
              </div>
            )}
          </div>
        </div>

        {/* Question Card — no remount on wrong answer so iPad keyboard stays open & confetti never replays! */}
        <div
          className={`relative p-6 sm:p-8 rounded-3xl workbench-surface border border-slate-700/80 shadow-block flex flex-col items-center gap-6 ${
            shaking ? 'animate-shake' : ''
          }`}
        >
          <CelebrationBurst triggerKey={burstKey} />
          <div className="font-pixel text-5xl sm:text-6xl font-extrabold text-white tracking-wider">
            {question.a}{' '}
            <span className="text-amber-400">×</span> {question.b} ={' '}
            <span className="text-emerald-400">
              {feedback === 'correct' ? question.answer : '?'}
            </span>
          </div>

          {/* Answer Input: Multiple Choice OR Type (stays in fixed position — never pushed by hint!) */}
          {inputStyle === 'choices' ? (
            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
              {question.choices.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => submitAnswer(c)}
                  className={`voxel-btn min-h-[60px] py-4 rounded-2xl border-2 font-pixel text-2xl font-bold transition-all ${
                    feedback === 'correct' && c === question.answer
                      ? 'bg-emerald-500 border-emerald-200 text-slate-950 shadow-block-emerald'
                      : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-white shadow-block-sm'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          ) : (
            <form
              onSubmit={handleTypeSubmit}
              className="flex items-center gap-3 w-full max-w-xs"
            >
              <input
                ref={inputRef}
                type="number"
                inputMode="numeric"
                autoFocus
                value={typed}
                onChange={(e) => {
                  setTyped(e.target.value);
                  if (feedback === 'wrong') setFeedback('idle');
                }}
                placeholder="?"
                className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-slate-950 border-2 border-slate-700 focus:border-amber-400 outline-none font-pixel text-2xl text-center text-white"
              />
              <button
                type="submit"
                className="voxel-btn min-h-[52px] px-5 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold shadow-block-emerald"
              >
                OK
              </button>
            </form>
          )}

          {/* Feedback + Hint Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 w-full pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setShowVisualHint((v) => !v)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-sm font-bold inline-flex items-center gap-1.5"
            >
              <Lightbulb className="w-4 h-4" />
              {showVisualHint
                ? lang === 'sv'
                  ? 'Dölj block'
                  : 'Hide Blocks'
                : lang === 'sv'
                ? 'Visa block-knep'
                : 'Show Block Visual'}
            </button>

            {feedback === 'correct' && (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold text-sm sm:text-base">
                <CheckCircle2 className="w-5 h-5" />
                {lang === 'sv' ? 'Helt rätt!' : 'Spot on!'}
              </span>
            )}
            {feedback === 'wrong' && (
              <span className="inline-flex items-center gap-1.5 text-rose-300 font-bold text-sm sm:text-base">
                <XCircle className="w-5 h-5" />
                {lang === 'sv'
                  ? 'Testa igen! Kolla blocken nedan.'
                  : 'Try again! Check the blocks below.'}
              </span>
            )}
          </div>

          {/* Visual Minecraft Block Array Hint — placed BELOW buttons so buttons NEVER shift! */}
          {showVisualHint && (
            <div className="w-full p-4 rounded-2xl bg-slate-950/80 border border-amber-400/40 flex flex-col items-center gap-3">
              <div className="text-sm font-bold text-amber-200 text-center">
                {showSplitTrick
                  ? lang === 'sv'
                    ? `Smart knep: (${splitA} × ${question.b}) + (${restA} × ${question.b}) = ${splitA * question.b} + ${restA * question.b}`
                    : `Mental trick: (${splitA} × ${question.b}) + (${restA} × ${question.b}) = ${splitA * question.b} + ${restA * question.b}`
                  : lang === 'sv'
                  ? `${question.a} rader med ${question.b} block i varje rad:`
                  : `${question.a} rows with ${question.b} blocks in each row:`}
              </div>

              <div className="flex flex-col gap-1">
                {Array.from({ length: Math.min(question.a, 12) }).map((_, r) => (
                  <div key={r} className="flex gap-1">
                    {Array.from({ length: Math.min(question.b, 12) }).map(
                      (__, c) => (
                        <div
                          key={c}
                          className={`w-4 h-4 sm:w-5 sm:h-5 rounded-sm border ${
                            showSplitTrick && r < 5
                              ? 'bg-emerald-500 border-emerald-300/80'
                              : 'bg-sky-500 border-sky-300/80'
                          }`}
                        />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- LOBBY VIEW ---
  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white hover:bg-slate-800/60"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Tillbaka till kartan' : 'Back to Quest Map'}
        </button>

        <button
          type="button"
          onClick={() => setView('map')}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-emerald-300 text-sm font-bold inline-flex items-center gap-1.5"
        >
          <Grid3X3 className="w-4 h-4" />
          {lang === 'sv' ? 'Visa tabellkarta' : 'Mastery Map'} ({masteredCount})
        </button>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border-2 border-amber-500/40 shadow-block flex flex-col gap-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 shrink-0">
            <Swords className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-pixel text-2xl sm:text-3xl font-bold text-white">
              {lang === 'sv'
                ? 'Multiplikationsarenan (1–12)'
                : 'Multiplication Arena (1–12)'}
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              {lang === 'sv'
                ? 'Välj vilken tabell du vill träna! Behöver du hjälp kan du alltid visa Minecraft-block och smarta knep.'
                : 'Pick which table to master! Need help? Pop open the Minecraft block array and mental math trick anytime.'}
            </p>
          </div>
        </div>

        {/* Table Picker */}
        <div className="flex flex-col gap-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {lang === 'sv' ? '1. Välj tabell' : '1. Choose table'}
          </span>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter({ kind: 'tricky' })}
              className={`px-3.5 py-2 rounded-xl border text-sm font-bold transition-all ${
                isSelectedFilter({ kind: 'tricky' })
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
            >
              🔥 {lang === 'sv' ? 'Svåra (6–9)' : 'Tricky (6–9)'}
            </button>
            <button
              type="button"
              onClick={() => setFilter({ kind: 'mix' })}
              className={`px-3.5 py-2 rounded-xl border text-sm font-bold transition-all ${
                isSelectedFilter({ kind: 'mix' })
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
            >
              🎲 {lang === 'sv' ? 'Blandat (2–10)' : 'All Mix (2–10)'}
            </button>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-1">
            {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setFilter({ kind: 'single', n })}
                className={`py-2 rounded-xl border font-pixel font-bold text-base flex flex-col items-center transition-all ${
                  isSelectedFilter({ kind: 'single', n })
                    ? 'bg-emerald-600 text-white border-emerald-300'
                    : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <span>×{n}</span>
                <span className="text-[10px] font-mono opacity-80 text-cyan-200">
                  +{getBaseDiamonds({ kind: 'single', n })}💎
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {lang === 'sv' ? '2. Svarssätt' : '2. Answer style'}
          </span>
          <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-700">
            <button
              type="button"
              onClick={() => setInputStyle('choices')}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-extrabold ${
                inputStyle === 'choices'
                  ? 'bg-sky-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {lang === 'sv' ? '4 knappar' : '4 Choices'}
            </button>
            <button
              type="button"
              onClick={() => setInputStyle('type')}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-extrabold ${
                inputStyle === 'type'
                  ? 'bg-sky-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {lang === 'sv' ? 'Skriv svar' : 'Type Answer'}
            </button>
          </div>
        </div>

        {/* High-Contrast Start Buttons (contrast > 10:1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => startRound('practice')}
            className="voxel-btn min-h-[52px] py-3.5 px-5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-base shadow-block-emerald flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-current" />
            {lang === 'sv' ? 'Träningsrunda (10 tal)' : 'Practice Round (10 Qs)'}
          </button>

          <button
            type="button"
            onClick={() => startRound('speedrun')}
            className="voxel-btn min-h-[52px] py-3.5 px-5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-base shadow-block-amber flex items-center justify-center gap-2"
          >
            <Timer className="w-5 h-5" />
            {lang === 'sv'
              ? `Speedrun ${speedrunSeconds}s (Rekord: ${mastery.bestSpeedrun})`
              : `${speedrunSeconds}s Speedrun (Best: ${mastery.bestSpeedrun})`}
          </button>
        </div>
      </div>
    </div>
  );
};
