import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Diamond,
  FastForward,
  Gem,
  Lock,
  Pickaxe,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { Lang } from '../types';
import {
  CHECKPOINT_PASS,
  CHECKPOINT_TOTAL,
  DEEP_MINE_STEP,
  formatMineNumber,
  generateDeepMineProblem,
  generateMineProblem,
  MINE_UNITS,
  MineProblem,
  PRACTICE_TARGET,
} from '../data/equationMine';
import { LessonVisualCard, MineNumberPad } from './EquationMineVisuals';
import {
  playCelebrate as playFanfare,
  playCorrect as playSuccess,
  playTap,
  playWrong as playTryAgain,
} from '../utils/sounds';

const PATH_STORAGE_KEY = 'blockmath-path-v1';

export type MineMode =
  | 'map'
  | 'lesson'
  | 'practice'
  | 'checkpoint'
  | 'unit-result'
  | 'deep';

interface ActiveMineSession {
  mode: Exclude<MineMode, 'map' | 'unit-result'>;
  unitId: number;
  lessonIdx: number;
  practiceDone: number;
  wrongCount: number;
  cpIdx: number;
  cpScore: number;
  deepLevel: number;
  deepProgress: number;
}

interface PathProgress {
  completedUnits: number[];
  deepestLevel: number;
  activeSession: ActiveMineSession | null;
}

function loadPathProgress(): PathProgress {
  try {
    const raw = localStorage.getItem(PATH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completedUnits: Array.isArray(parsed.completedUnits)
          ? parsed.completedUnits
          : [],
        deepestLevel:
          typeof parsed.deepestLevel === 'number' ? parsed.deepestLevel : 0,
        activeSession: parsed.activeSession ?? null,
      };
    }
  } catch {
    // ignore
  }
  return { completedUnits: [], deepestLevel: 0, activeSession: null };
}

function savePathProgress(p: PathProgress) {
  try {
    localStorage.setItem(PATH_STORAGE_KEY, JSON.stringify(p));
  } catch {
    // ignore
  }
}

export function hasActiveEquationMineSession(): boolean {
  return loadPathProgress().activeSession !== null;
}

export function clearEquationMineSession(): void {
  const cur = loadPathProgress();
  if (cur.activeSession !== null) {
    savePathProgress({ ...cur, activeSession: null });
  }
}

interface Props {
  lang: Lang;
  hasEmeraldMagnet?: boolean;
  hasDiamondTurbo?: boolean;
  onEarnRewards: (emeralds: number, diamonds: number) => void;
  onStoryContinue?: () => void;
  onExit: () => void;
}

export const EquationMine: React.FC<Props> = ({
  lang,
  hasEmeraldMagnet = false,
  hasDiamondTurbo = false,
  onEarnRewards,
  onStoryContinue,
  onExit,
}) => {
  const [pathState, setPathState] = useState<PathProgress>(loadPathProgress);

  const initial = pathState.activeSession;
  const [mode, setMode] = useState<MineMode>(() => initial?.mode ?? 'map');
  const [activeUnitId, setActiveUnitId] = useState<number>(
    () => initial?.unitId ?? 1
  );

  // Lesson state
  const [lessonIdx, setLessonIdx] = useState<number>(
    () => initial?.lessonIdx ?? 0
  );
  const [lessonSolved, setLessonSolved] = useState(false);
  const [lessonWrongMsg, setLessonWrongMsg] = useState<string | null>(null);

  // Problem & typed answer state (Practice, Checkpoint, Deep Mine)
  const [problem, setProblem] = useState<MineProblem>(() => {
    if (initial?.mode === 'deep') {
      return generateDeepMineProblem(initial.deepLevel || 1);
    }
    return generateMineProblem(initial?.unitId ?? 1, 0);
  });
  const [inputX, setInputX] = useState('');
  const [inputY, setInputY] = useState('');
  const [activeField, setActiveField] = useState<'x' | 'y'>('x');

  // Practice / Deep Mine feedback ladder
  const [practiceDone, setPracticeDone] = useState<number>(
    () => initial?.practiceDone ?? 0
  );
  const [wrongCount, setWrongCount] = useState<number>(
    () => initial?.wrongCount ?? 0
  );
  const [sideFeedback, setSideFeedback] = useState<string | null>(null);
  const [stepStatus, setStepStatus] = useState<
    'idle' | 'correct' | 'shown-solution' | 'cp-wrong'
  >('idle');

  // Checkpoint state (if reloaded right after Q5 was graded, clamp and finalize cleanly)
  const [cpIdx, setCpIdx] = useState<number>(() =>
    Math.min(initial?.cpIdx ?? 0, CHECKPOINT_TOTAL - 1)
  );
  const [cpScore, setCpScore] = useState<number>(() => initial?.cpScore ?? 0);

  // Unit Checkpoint result summary
  const [resultSummary, setResultSummary] = useState<{
    unitId: number;
    passed: boolean;
    score: number;
    firstTime: boolean;
    emeralds: number;
    diamonds: number;
  } | null>(null);

  // Deep Mine state
  const [deepLevel, setDeepLevel] = useState<number>(
    () => initial?.deepLevel ?? Math.max(1, pathState.deepestLevel)
  );
  const [deepProgress, setDeepProgress] = useState<number>(
    () => initial?.deepProgress ?? 0
  );
  const [deepRewardBanner, setDeepRewardBanner] = useState<{
    level: number;
    emeralds: number;
    diamonds: number;
  } | null>(null);

  // Persist pathState + activeSession on every change so reload returns to the exact unit & stage
  // without allowing checkpoint reload-scumming or losing practice credit.
  useEffect(() => {
    const activeSession: ActiveMineSession | null =
      mode === 'map' || mode === 'unit-result'
        ? null
        : {
            mode,
            unitId: activeUnitId,
            lessonIdx,
            practiceDone,
            wrongCount: stepStatus === 'idle' ? wrongCount : 0,
            // In Checkpoint, as soon as Check is pressed (right or wrong), advance saved cpIdx
            // so reloading NEVER replays the same question or grants a retry!
            cpIdx:
              mode === 'checkpoint' && stepStatus !== 'idle'
                ? cpIdx + 1
                : cpIdx,
            cpScore,
            deepLevel,
            deepProgress,
          };
    const next: PathProgress = {
      completedUnits: pathState.completedUnits,
      deepestLevel: pathState.deepestLevel,
      activeSession,
    };
    savePathProgress(next);
  }, [
    pathState.completedUnits,
    pathState.deepestLevel,
    mode,
    activeUnitId,
    lessonIdx,
    practiceDone,
    wrongCount,
    stepStatus,
    cpIdx,
    cpScore,
    deepLevel,
    deepProgress,
  ]);

  // If reloaded right after Q5 of a checkpoint was already graded, finalize immediately
  useEffect(() => {
    if (
      initial?.mode === 'checkpoint' &&
      initial.cpIdx >= CHECKPOINT_TOTAL &&
      mode === 'checkpoint'
    ) {
      const passed = initial.cpScore >= CHECKPOINT_PASS;
      const firstTime =
        passed && !pathState.completedUnits.includes(initial.unitId);
      let earnedEm = 0;
      let earnedDia = 0;
      if (firstTime) {
        const u =
          MINE_UNITS.find((m) => m.id === initial.unitId) ?? MINE_UNITS[0];
        earnedEm = hasEmeraldMagnet ? u.emeraldReward * 2 : u.emeraldReward;
        earnedDia = hasDiamondTurbo ? u.diamondReward * 2 : u.diamondReward;
        setPathState((prev) => ({
          ...prev,
          completedUnits: [...prev.completedUnits, initial.unitId],
        }));
        onEarnRewards(earnedEm, earnedDia);
      }
      setResultSummary({
        unitId: initial.unitId,
        passed,
        score: initial.cpScore,
        firstTime,
        emeralds: earnedEm,
        diamonds: earnedDia,
      });
      setMode('unit-result');
    }
    // Run once on mount if resuming a completed checkpoint
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeUnit =
    MINE_UNITS.find((u) => u.id === activeUnitId) ?? MINE_UNITS[0];

  const highestUnlockedUnit = Math.min(
    MINE_UNITS.length,
    pathState.completedUnits.reduce((max, id) => Math.max(max, id), 0) + 1
  );
  const allUnitsDone = MINE_UNITS.every((u) =>
    pathState.completedUnits.includes(u.id)
  );

  const resetInputs = useCallback(() => {
    setInputX('');
    setInputY('');
    setActiveField('x');
    setWrongCount(0);
    setSideFeedback(null);
    setStepStatus('idle');
  }, []);

  const openLesson = (unitId: number) => {
    playTap();
    setActiveUnitId(unitId);
    setLessonIdx(0);
    setLessonSolved(false);
    setLessonWrongMsg(null);
    setMode('lesson');
  };

  const openPractice = (unitId: number) => {
    playTap();
    setActiveUnitId(unitId);
    setPracticeDone(0);
    setProblem(generateMineProblem(unitId, 0));
    resetInputs();
    setMode('practice');
  };

  const openCheckpoint = (unitId: number) => {
    playTap();
    setActiveUnitId(unitId);
    setCpIdx(0);
    setCpScore(0);
    setProblem(generateMineProblem(unitId, 0));
    resetInputs();
    setMode('checkpoint');
  };

  const openDeepMine = () => {
    playTap();
    const startLvl = Math.max(1, pathState.deepestLevel);
    setDeepLevel(startLvl);
    setDeepProgress(0);
    setDeepRewardBanner(null);
    setProblem(generateDeepMineProblem(startLvl));
    resetInputs();
    setMode('deep');
  };

  const leaveToPlay = () => {
    playTap();
    savePathProgress({
      completedUnits: pathState.completedUnits,
      deepestLevel: pathState.deepestLevel,
      activeSession: null,
    });
    onExit();
  };

  // ---- Number pad & physical keyboard handlers ----
  const handleDigit = useCallback(
    (d: string) => {
      if (stepStatus !== 'idle') return;
      playTap();
      const updater = (prev: string) => {
        if (prev.replace('-', '').length >= 5) return prev;
        if (prev === '0') return d;
        if (prev === '-0') return `-${d}`;
        return prev + d;
      };
      if (activeField === 'y' && problem.twoUnknowns) setInputY(updater);
      else setInputX(updater);
    },
    [activeField, problem.twoUnknowns, stepStatus]
  );

  const handleToggleMinus = useCallback(() => {
    if (stepStatus !== 'idle') return;
    playTap();
    const updater = (prev: string) =>
      prev.startsWith('-') ? prev.slice(1) : `-${prev}`;
    if (activeField === 'y' && problem.twoUnknowns) setInputY(updater);
    else setInputX(updater);
  }, [activeField, problem.twoUnknowns, stepStatus]);

  const handleBackspace = useCallback(() => {
    if (stepStatus !== 'idle') return;
    playTap();
    const updater = (prev: string) => prev.slice(0, -1);
    if (activeField === 'y' && problem.twoUnknowns) setInputY(updater);
    else setInputX(updater);
  }, [activeField, problem.twoUnknowns, stepStatus]);

  const parseNum = (raw: string): number | null => {
    const cleaned = raw.trim().replace('−', '-');
    if (cleaned === '' || cleaned === '-') return null;
    const n = Number(cleaned);
    return Number.isInteger(n) ? n : null;
  };

  const canCheck =
    stepStatus === 'idle' &&
    parseNum(inputX) !== null &&
    (!problem.twoUnknowns || parseNum(inputY) !== null);

  const handleCheck = useCallback(() => {
    if (!canCheck) return;
    const gx = parseNum(inputX)!;
    const gy = problem.twoUnknowns ? parseNum(inputY)! : undefined;
    const res = problem.checkValues(gx, gy);

    if (res.isCorrect) {
      playSuccess();
      setStepStatus('correct');
      setSideFeedback(null);
      if (mode === 'checkpoint') {
        setCpScore((s) => s + 1);
      } else if (mode === 'practice') {
        // Credit immediately on Check so reloading before pressing Next never loses credit!
        setPracticeDone((d) => Math.min(PRACTICE_TARGET, d + 1));
      } else if (mode === 'deep') {
        const nextProg = deepProgress + 1;
        if (nextProg >= DEEP_MINE_STEP) {
          const nextLvl = deepLevel + 1;
          setDeepLevel(nextLvl);
          setDeepProgress(0);
          if (nextLvl > pathState.deepestLevel) {
            playFanfare();
            const em = hasEmeraldMagnet ? 50 : 25;
            const dia = hasDiamondTurbo ? 30 : 15;
            setPathState((prev) => ({ ...prev, deepestLevel: nextLvl }));
            onEarnRewards(em, dia);
            setDeepRewardBanner({ level: nextLvl, emeralds: em, diamonds: dia });
          }
        } else {
          setDeepProgress(nextProg);
        }
      }
      return;
    }

    playTryAgain();
    setSideFeedback(res.feedback[lang]);

    if (mode === 'checkpoint') {
      // Checkpoint: 1 try per question, no hints!
      setStepStatus('cp-wrong');
      return;
    }

    // Practice / Deep Mine: 1st wrong -> side eval, 2nd wrong -> 1st step, 3rd wrong -> full solution (doesn't count)
    const nextWrong = wrongCount + 1;
    setWrongCount(nextWrong);
    if (nextWrong >= 3) {
      setStepStatus('shown-solution');
    }
  }, [canCheck, inputX, inputY, lang, mode, problem, wrongCount]);

  const handleNextQuestion = useCallback(() => {
    playTap();

    if (mode === 'practice') {
      if (practiceDone >= PRACTICE_TARGET) {
        // Move straight to Checkpoint!
        setCpIdx(0);
        setCpScore(0);
        setProblem(generateMineProblem(activeUnitId, 0));
        resetInputs();
        setMode('checkpoint');
        return;
      }
      setProblem(generateMineProblem(activeUnitId, 0));
      resetInputs();
      return;
    }

    if (mode === 'checkpoint') {
      if (cpIdx + 1 >= CHECKPOINT_TOTAL) {
        const passed = cpScore >= CHECKPOINT_PASS;
        const firstTime =
          passed && !pathState.completedUnits.includes(activeUnitId);
        let earnedEm = 0;
        let earnedDia = 0;

        if (firstTime) {
          playFanfare();
          earnedEm = hasEmeraldMagnet
            ? activeUnit.emeraldReward * 2
            : activeUnit.emeraldReward;
          earnedDia = hasDiamondTurbo
            ? activeUnit.diamondReward * 2
            : activeUnit.diamondReward;
          setPathState((prev) => ({
            ...prev,
            completedUnits: [...prev.completedUnits, activeUnitId],
          }));
          onEarnRewards(earnedEm, earnedDia);
        } else if (passed) {
          playSuccess();
        }

        setResultSummary({
          unitId: activeUnitId,
          passed,
          score: cpScore,
          firstTime,
          emeralds: earnedEm,
          diamonds: earnedDia,
        });
        setMode('unit-result');
        return;
      }

      setCpIdx((i) => i + 1);
      setProblem(generateMineProblem(activeUnitId, 0));
      resetInputs();
      return;
    }

    if (mode === 'deep') {
      setDeepRewardBanner(null);
      setProblem(generateDeepMineProblem(deepLevel));
      resetInputs();
    }
  }, [
    activeUnit,
    activeUnitId,
    cpIdx,
    cpScore,
    deepLevel,
    hasDiamondTurbo,
    hasEmeraldMagnet,
    mode,
    onEarnRewards,
    pathState.completedUnits,
    practiceDone,
    resetInputs,
  ]);

  // Optional physical keyboard support on desktop / iPad keyboard
  useEffect(() => {
    if (mode !== 'practice' && mode !== 'checkpoint' && mode !== 'deep') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === '-') {
        handleToggleMinus();
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Tab' && problem.twoUnknowns) {
        e.preventDefault();
        setActiveField((f) => (f === 'x' ? 'y' : 'x'));
      } else if (e.key === 'Enter') {
        if (stepStatus === 'idle' && canCheck) handleCheck();
        else if (stepStatus !== 'idle') handleNextQuestion();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    canCheck,
    handleBackspace,
    handleCheck,
    handleDigit,
    handleNextQuestion,
    handleToggleMinus,
    mode,
    problem.twoUnknowns,
    stepStatus,
  ]);

  // =========================================================
  // VIEW 1: EQUATION MINE MAP (Matches Screen Sketch!)
  // =========================================================
  if (mode === 'map') {
    return (
      <div className="max-w-3xl mx-auto flex flex-col gap-5 animate-slide-up pb-10">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={leaveToPlay}
            className="min-h-[44px] px-3 py-2 -ml-3 rounded-xl inline-flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800/60 text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === 'sv' ? 'Tillbaka' : 'Back'}
          </button>

          <div className="px-4 py-2 rounded-full bg-slate-900 border border-slate-700 font-mono text-sm font-bold text-amber-300">
            {lang === 'sv' ? 'djupast:' : 'deepest:'}{' '}
            {pathState.deepestLevel > 0 ? pathState.deepestLevel : '–'}
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-3xl workbench-surface border border-amber-400/35 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/50 text-amber-300 flex items-center justify-center shrink-0">
            <Pickaxe className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {lang === 'sv' ? 'EKVATIONSGRUVAN' : 'EQUATION MINE'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-0.5">
              {lang === 'sv'
                ? 'Från x + 7 = 19 till två obekanta. Skriv svaret på knappsatsen — inget lyser grönt innan Kontrollera.'
                : 'From x + 7 = 19 to two unknowns. Type your answer on the keypad — nothing turns green before Check.'}
            </p>
          </div>
        </div>

        {/* Clean 7-unit + Deep Mine list */}
        <div className="rounded-3xl quest-card border border-slate-800 divide-y divide-slate-800/90 overflow-hidden">
          {MINE_UNITS.map((unit) => {
            const done = pathState.completedUnits.includes(unit.id);
            const unlocked = unit.id <= highestUnlockedUnit;
            const isCurrent = unlocked && !done;

            return (
              <div
                key={unit.id}
                className={`px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isCurrent ? 'bg-amber-500/8' : ''
                } ${!unlocked ? 'opacity-60' : ''}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-pixel font-extrabold text-sm ${
                      done
                        ? 'bg-emerald-500 text-slate-950'
                        : isCurrent
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : unlocked ? (
                      <Play className="w-4 h-4 fill-current" />
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-pixel text-base sm:text-lg font-extrabold text-white">
                        {unit.id}. {unit.title[lang]}
                      </span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-sky-300">
                        {unit.example}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm text-slate-400 mt-0.5">
                      {unit.visualLabel[lang]}
                      {!done && unlocked && (
                        <span className="ml-2 text-emerald-300 font-bold">
                          • +{unit.emeraldReward} 💎/💚
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {unlocked && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openLesson(unit.id)}
                      className={`voxel-btn min-h-[44px] px-4 py-2 rounded-xl font-pixel font-extrabold text-sm inline-flex items-center gap-1.5 ${
                        isCurrent
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                          : 'bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white'
                      }`}
                    >
                      {done
                        ? lang === 'sv'
                          ? 'Lektion'
                          : 'Lesson'
                        : lang === 'sv'
                        ? 'Starta'
                        : 'Start'}
                    </button>

                    {done ? (
                      <button
                        type="button"
                        onClick={() => openPractice(unit.id)}
                        className="voxel-btn min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 font-bold text-sm"
                      >
                        {lang === 'sv' ? 'Öva' : 'Practice'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openCheckpoint(unit.id)}
                        className="voxel-btn min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-sky-200 font-bold text-sm inline-flex items-center gap-1.5"
                      >
                        <FastForward className="w-4 h-4" />
                        {lang === 'sv' ? 'Jag kan detta' : 'I know this'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* Deep Mine Row */}
          <div
            className={`px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              allUnitsDone ? 'bg-cyan-500/10' : 'opacity-60'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  allUnitsDone
                    ? 'bg-cyan-400 text-slate-950'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                {allUnitsDone ? (
                  <Pickaxe className="w-5 h-5" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </div>
              <div>
                <div className="font-pixel text-base sm:text-lg font-extrabold text-white">
                  ⛏ {lang === 'sv' ? 'Djupgruvan' : 'Deep Mine'}
                </div>
                <div className="text-xs sm:text-sm text-slate-400">
                  {allUnitsDone
                    ? lang === 'sv'
                      ? 'Blandade tal från alla 7 nivåer. Var 5:e rätt tar dig 1 nivå djupare!'
                      : 'Mixed questions from all 7 units. Every 5 correct goes 1 level deeper!'
                    : lang === 'sv'
                    ? 'Klara nivå 1–7 för att låsa upp Djupgruvan.'
                    : 'Pass units 1–7 to unlock the Deep Mine.'}
                </div>
              </div>
            </div>

            {allUnitsDone && (
              <button
                type="button"
                onClick={openDeepMine}
                className="voxel-btn min-h-[44px] px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-pixel font-extrabold text-sm inline-flex items-center gap-1.5 shrink-0"
              >
                <Pickaxe className="w-4 h-4" />
                {lang === 'sv' ? 'Gräv djupare' : 'Enter Deep Mine'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // VIEW 2: HANDS-ON INTERACTIVE LESSON (2 to 4 screens)
  // =========================================================
  if (mode === 'lesson') {
    const screens = activeUnit.lessonScreens;
    const screen = screens[lessonIdx] ?? screens[0];
    const isLastScreen = lessonIdx + 1 >= screens.length;

    return (
      <div className="max-w-4xl mx-auto flex flex-col gap-4 pb-28">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              playTap();
              setMode('map');
            }}
            className="min-h-[44px] px-3 py-2 -ml-3 rounded-xl inline-flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800/60 text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === 'sv' ? 'Gruvkarta' : 'Mine Map'}
          </button>

          <span className="text-xs sm:text-sm font-bold text-amber-300">
            {lang === 'sv' ? 'Lektion' : 'Lesson'} {lessonIdx + 1}/
            {screens.length} • {activeUnit.id}. {activeUnit.title[lang]}
          </span>
        </div>

        <div className="p-5 sm:p-7 rounded-3xl workbench-surface border border-slate-700/80 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Prompt, Equation & Interactive Visual */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <div className="text-center md:text-left">
              <h2 className="font-pixel text-xl sm:text-2xl font-extrabold text-white">
                {screen.title[lang]}
              </h2>
              <p className="text-base text-slate-200 mt-1.5 leading-relaxed">
                {screen.prompt[lang]}
              </p>
            </div>

            <div className="text-center font-pixel text-2xl sm:text-3xl font-extrabold text-amber-300">
              {lessonSolved ? screen.afterEquationDisplay : screen.equationDisplay}
            </div>

            <LessonVisualCard screen={screen} solved={lessonSolved} lang={lang} />
          </div>

          {/* Right: Interactive Step Choices & Feedback (side-by-side on iPad!) */}
          <div className="md:col-span-5 flex flex-col gap-3">
            {!lessonSolved ? (
              <div className="flex flex-col gap-2.5">
                {screen.choices.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      if (ch.isCorrect) {
                        playSuccess();
                        setLessonSolved(true);
                        setLessonWrongMsg(null);
                      } else {
                        playTryAgain();
                        setLessonWrongMsg(ch.wrongHint[lang]);
                      }
                    }}
                    className="voxel-btn min-h-[54px] w-full px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-left text-base font-bold text-white"
                  >
                    {ch.label[lang]}
                  </button>
                ))}

                {lessonWrongMsg && (
                  <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/50 text-amber-100 text-sm sm:text-base font-medium">
                    {lessonWrongMsg}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-100 text-base font-bold text-center">
                ✓ {screen.afterNote[lang]}
              </div>
            )}
          </div>
        </div>

        {/* Fixed bottom action bar so iPad users never have to scroll for Next */}
        <div className="fixed bottom-0 left-0 right-0 z-30 backdrop-blur-xl bg-[#070d1d]/95 border-t border-slate-800 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => openCheckpoint(activeUnitId)}
              className="min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
            >
              <FastForward className="w-4 h-4" />
              {lang === 'sv' ? 'Jag kan detta' : 'I know this'}
            </button>

            <button
              type="button"
              disabled={!lessonSolved}
              onClick={() => {
                playTap();
                if (!isLastScreen) {
                  setLessonIdx((i) => i + 1);
                  setLessonSolved(false);
                  setLessonWrongMsg(null);
                } else {
                  openPractice(activeUnitId);
                }
              }}
              className="voxel-btn min-h-[48px] px-6 py-2.5 rounded-full bg-emerald-400 hover:bg-emerald-300 disabled:opacity-40 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
            >
              {isLastScreen
                ? lang === 'sv'
                  ? 'Starta övning (6 rätt)'
                  : 'Start Practice (6 correct)'
                : lang === 'sv'
                ? 'Nästa'
                : 'Next'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // VIEW 3: UNIT CHECKPOINT RESULT (Pass or Fail)
  // =========================================================
  if (mode === 'unit-result' && resultSummary) {
    const nextUnit = MINE_UNITS.find((u) => u.id === resultSummary.unitId + 1);

    return (
      <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl workbench-surface border border-slate-700 text-center flex flex-col items-center gap-5 animate-slide-up">
        {resultSummary.passed ? (
          <Trophy className="w-16 h-16 text-amber-400" />
        ) : (
          <ShieldCheck className="w-16 h-16 text-sky-400" />
        )}

        <h2 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white">
          {resultSummary.passed
            ? lang === 'sv'
              ? `Nivå ${resultSummary.unitId} klarad!`
              : `Unit ${resultSummary.unitId} Passed!`
            : lang === 'sv'
            ? 'Inte riktigt än!'
            : 'Almost there!'}
        </h2>

        <p className="text-base text-slate-300">
          {lang === 'sv'
            ? `Du fick ${resultSummary.score} av ${CHECKPOINT_TOTAL} rätt (${CHECKPOINT_PASS} krävs för att låsa upp nästa nivå).`
            : `You scored ${resultSummary.score} of ${CHECKPOINT_TOTAL} (${CHECKPOINT_PASS} needed to unlock the next unit).`}
        </p>

        {resultSummary.passed && resultSummary.firstTime ? (
          <div className="flex items-center justify-center gap-3">
            <span className="px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 font-pixel font-extrabold inline-flex items-center gap-1.5">
              <Gem className="w-4 h-4" /> +{resultSummary.emeralds}
            </span>
            <span className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-pixel font-extrabold inline-flex items-center gap-1.5">
              <Diamond className="w-4 h-4" /> +{resultSummary.diamonds}
            </span>
          </div>
        ) : resultSummary.passed ? (
          <p className="text-sm text-slate-400">
            {lang === 'sv'
              ? 'Du har redan hämtat belöningen för denna nivå.'
              : 'You already earned the reward for this unit.'}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {resultSummary.passed ? (
            <>
              <button
                type="button"
                onClick={() => setMode('map')}
                className="min-h-[48px] px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-sm"
              >
                {lang === 'sv' ? 'Gruvkarta' : 'Mine Map'}
              </button>
              {onStoryContinue &&
                (resultSummary.unitId === 2 || resultSummary.unitId === 4) && (
                  <button
                    type="button"
                    onClick={() => {
                      clearEquationMineSession();
                      onStoryContinue();
                    }}
                    className="voxel-btn min-h-[48px] px-6 py-2.5 rounded-full bg-[#c3b2ff] text-[#2a2233] border-[2.5px] border-[#2a2233] shadow-[0_4px_0_#2a2233] font-bold text-base inline-flex items-center gap-2"
                  >
                    {lang === 'sv'
                      ? 'Nyckeldel hittad! Nästa stopp'
                      : 'Key Piece Found! Next Story Stop'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              {nextUnit ? (
                <button
                  type="button"
                  onClick={() => openLesson(nextUnit.id)}
                  className="voxel-btn min-h-[48px] px-6 py-2.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
                >
                  {lang === 'sv'
                    ? `Nästa: ${nextUnit.id}. ${nextUnit.title.sv}`
                    : `Next: ${nextUnit.id}. ${nextUnit.title.en}`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openDeepMine}
                  className="voxel-btn min-h-[48px] px-6 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
                >
                  <Pickaxe className="w-4 h-4" />
                  {lang === 'sv' ? 'Öppna Djupgruvan!' : 'Enter Deep Mine!'}
                </button>
              )}
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openPractice(resultSummary.unitId)}
                className="voxel-btn min-h-[48px] px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-pixel font-extrabold text-sm"
              >
                {lang === 'sv' ? 'Öva mer först' : 'More practice'}
              </button>
              <button
                type="button"
                onClick={() => openCheckpoint(resultSummary.unitId)}
                className="voxel-btn min-h-[48px] px-5 py-2.5 rounded-full bg-sky-400 hover:bg-sky-300 text-slate-950 font-pixel font-extrabold text-sm inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                {lang === 'sv'
                  ? 'Nytt prov (nya tal)'
                  : 'New try (fresh numbers)'}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // =========================================================
  // VIEW 4: PRACTICE (6 right) / CHECKPOINT (5 Qs, no hints) / DEEP MINE
  // =========================================================
  const stageBadge =
    mode === 'practice'
      ? lang === 'sv'
        ? `Övning ${practiceDone}/${PRACTICE_TARGET}`
        : `Practice ${practiceDone}/${PRACTICE_TARGET}`
      : mode === 'checkpoint'
      ? lang === 'sv'
        ? `Prov ${cpIdx + 1}/${CHECKPOINT_TOTAL} • Inga ledtrådar`
        : `Checkpoint ${cpIdx + 1}/${CHECKPOINT_TOTAL} • No hints`
      : lang === 'sv'
      ? `Djupgruvan Nivå ${deepLevel} (${deepProgress}/${DEEP_MINE_STEP})`
      : `Deep Mine Level ${deepLevel} (${deepProgress}/${DEEP_MINE_STEP})`;

  const fmtDisplay = (val: string) =>
    val === '' ? '?' : val.replace('-', '−');

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-4 pb-28">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            playTap();
            setMode('map');
          }}
          className="min-h-[44px] px-3 py-2 -ml-3 rounded-xl inline-flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800/60 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Gruvkarta' : 'Mine Map'}
        </button>

        <span
          className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold border ${
            mode === 'checkpoint'
              ? 'bg-rose-500/15 border-rose-400/40 text-rose-200'
              : mode === 'deep'
              ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
              : 'bg-amber-500/15 border-amber-400/40 text-amber-200'
          }`}
        >
          {stageBadge}
        </span>
      </div>

      {deepRewardBanner && (
        <div className="p-3.5 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-100 text-sm sm:text-base font-bold flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-300" />
          {lang === 'sv'
            ? `Nytt djuprekord: Nivå ${deepRewardBanner.level}! +${deepRewardBanner.emeralds} 💚 +${deepRewardBanner.diamonds} 💎`
            : `New Deepest Level: ${deepRewardBanner.level}! +${deepRewardBanner.emeralds} 💚 +${deepRewardBanner.diamonds} 💎`}
        </div>
      )}

      {/* iPad Split Layout: Problem + Answer + Feedback (Left 7) & In-App Keypad (Right 5) */}
      <div className="p-5 sm:p-6 rounded-3xl workbench-surface border border-slate-700/80 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 flex flex-col gap-4">
          {problem.story && (
            <p className="text-base sm:text-lg text-amber-100 bg-amber-500/10 border border-amber-400/35 rounded-2xl p-4 leading-relaxed text-center">
              {problem.story[lang]}
            </p>
          )}

          {/* Equation display */}
          <div className="flex flex-col items-center gap-1 py-1">
            {problem.equationLines.map((line, i) => (
              <div
                key={i}
                className="font-pixel text-2xl sm:text-4xl font-extrabold text-white tracking-wide text-center"
              >
                {line}
              </div>
            ))}
          </div>

          {/* Typed Answer Box(es) — neutral before Check, NO pre-Check green! */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={stepStatus !== 'idle'}
              onClick={() => setActiveField('x')}
              className={`min-w-[130px] min-h-[56px] px-4 py-2 rounded-2xl border-2 font-pixel text-2xl font-extrabold flex items-center justify-center gap-2 transition-colors ${
                stepStatus === 'correct'
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : activeField === 'x'
                  ? 'bg-slate-900 border-sky-400 text-white'
                  : 'bg-slate-900/70 border-slate-700 text-slate-300'
              }`}
            >
              <span className="text-amber-300">x =</span>
              <span>{fmtDisplay(inputX)}</span>
            </button>

            {problem.twoUnknowns && (
              <button
                type="button"
                disabled={stepStatus !== 'idle'}
                onClick={() => setActiveField('y')}
                className={`min-w-[130px] min-h-[56px] px-4 py-2 rounded-2xl border-2 font-pixel text-2xl font-extrabold flex items-center justify-center gap-2 transition-colors ${
                  stepStatus === 'correct'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : activeField === 'y'
                    ? 'bg-slate-900 border-sky-400 text-white'
                    : 'bg-slate-900/70 border-slate-700 text-slate-300'
                }`}
              >
                <span className="text-cyan-300">y =</span>
                <span>{fmtDisplay(inputY)}</span>
              </button>
            )}
          </div>

          {/* Feedback Ladder (Only after Check!) */}
          {stepStatus === 'correct' && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-base font-bold text-center flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              {lang === 'sv' ? 'Rätt!' : 'Correct!'}
            </div>
          )}

          {stepStatus === 'cp-wrong' && (
            <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-400/50 text-rose-100 text-sm sm:text-base font-medium text-center flex flex-col gap-1">
              <div className="font-bold flex items-center justify-center gap-1.5 text-rose-200">
                <XCircle className="w-5 h-5" />
                {lang === 'sv' ? 'Inte rätt på denna fråga.' : 'Not quite on this one.'}
              </div>
              {sideFeedback && <div className="font-mono text-sm">{sideFeedback}</div>}
            </div>
          )}

          {stepStatus === 'idle' && (sideFeedback || wrongCount >= 2) && (
            <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-400/50 text-amber-100 text-sm sm:text-base flex flex-col gap-2">
              {sideFeedback && (
                <div className="font-mono font-bold text-amber-200">
                  {sideFeedback}
                </div>
              )}
              {wrongCount >= 2 && (
                <div
                  className={`${
                    sideFeedback ? 'pt-2 border-t border-amber-400/30 ' : ''
                  }text-sky-200 font-medium`}
                >
                  {problem.firstStepHint[lang]}
                </div>
              )}
            </div>
          )}

          {stepStatus === 'shown-solution' && (
            <div className="p-4 rounded-2xl bg-sky-500/15 border border-sky-400/50 text-sky-100 text-sm sm:text-base flex flex-col gap-2">
              <div className="font-bold text-sky-200">
                {lang === 'sv'
                  ? 'Lösning (denna räknas inte — du får ett nytt tal!):'
                  : 'Solution (this one doesn’t count — you’ll get a new question!):'}
              </div>
              <div className="font-mono font-bold text-white">
                {problem.fullSolution[lang]}
              </div>
              <div className="text-xs text-slate-300">
                {lang === 'sv' ? 'Svar:' : 'Answer:'} x ={' '}
                {formatMineNumber(problem.answerX)}
                {problem.twoUnknowns && problem.answerY !== undefined
                  ? `, y = ${formatMineNumber(problem.answerY)}`
                  : ''}
              </div>
            </div>
          )}
        </div>

        {/* Right: In-App Number Pad (side-by-side on iPad so zero scrolling!) */}
        <div className="md:col-span-5 flex items-center justify-center">
          <MineNumberPad
            onDigit={handleDigit}
            onToggleMinus={handleToggleMinus}
            onBackspace={handleBackspace}
            disabled={stepStatus !== 'idle'}
            lang={lang}
          />
        </div>
      </div>

      {/* Fixed Bottom Check / Next Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 backdrop-blur-xl bg-[#070d1d]/95 border-t border-slate-800 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="max-w-4xl mx-auto flex items-center justify-end gap-3">
          {stepStatus === 'idle' ? (
            <button
              type="button"
              disabled={!canCheck}
              onClick={handleCheck}
              className="voxel-btn w-full sm:w-auto min-h-[48px] px-8 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 font-pixel font-extrabold text-base"
            >
              {lang === 'sv' ? 'Kontrollera' : 'Check'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="voxel-btn w-full sm:w-auto min-h-[48px] px-8 py-2.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center justify-center gap-2"
            >
              {stepStatus === 'shown-solution'
                ? lang === 'sv'
                  ? 'Nytt tal'
                  : 'New question'
                : lang === 'sv'
                ? 'Nästa'
                : 'Next'}
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
