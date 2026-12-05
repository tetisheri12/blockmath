import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Gem,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { BotCommand, Lang, Quest } from '../types';
import { UI_TEXT } from '../data/quests';
import { MentorLoadout } from '../data/store';
import { ProfessorVoxelAvatar } from './MentorArt';
import { CelebrationBurst } from './CelebrationBurst';
import { playCelebrate, playCorrect, playWrong } from '../utils/sounds';
import {
  GridBuilderWidget,
  computeGridMetrics,
} from './widgets/GridBuilderWidget';
import { ChestFractionWidget } from './widgets/ChestFractionWidget';
import { CoordExplorerWidget } from './widgets/CoordExplorerWidget';
import { BalanceScaleWidget } from './widgets/BalanceScaleWidget';
import {
  RedstoneBinaryWidget,
  evaluateGate,
} from './widgets/RedstoneBinaryWidget';
import { StackMathWidget } from './widgets/StackMathWidget';
import {
  SymmetryAngleWidget,
  getExpectedMirrorSet,
} from './widgets/SymmetryAngleWidget';
import { LootProbabilityWidget } from './widgets/LootProbabilityWidget';
import { SpeedrunDecimalWidget } from './widgets/SpeedrunDecimalWidget';
import { PatternLoopWidget } from './widgets/PatternLoopWidget';
import { CodeBotWidget, simulateCodeBot } from './widgets/CodeBotWidget';
import { CodeLogicWidget } from './widgets/CodeLogicWidget';

interface Props {
  quest: Quest;
  lang: Lang;
  loadout: MentorLoadout;
  hasSuperWings?: boolean;
  alreadyCompleted?: boolean;
  hasEmeraldMagnet?: boolean;
  hasDiamondTurbo?: boolean;
  onExit: () => void;
  onComplete: (
    questId: string,
    earnedEmeralds: number,
    earnedDiamonds: number
  ) => void;
}

export const QuestPlayer: React.FC<Props> = ({
  quest,
  lang,
  loadout,
  hasSuperWings = false,
  alreadyCompleted = false,
  hasEmeraldMagnet = false,
  hasDiamondTurbo = false,
  onExit,
  onComplete,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [shaking, setShaking] = useState(false);

  // Per-widget state
  const [gridCells, setGridCells] = useState<Set<string>>(new Set());
  const [chestSlots, setChestSlots] = useState<Set<number>>(new Set());
  const [coordPos, setCoordPos] = useState<[number, number]>([0, 0]);
  const [coordTrail, setCoordTrail] = useState<[number, number][]>([]);
  const [scaleGuess, setScaleGuess] = useState<number>(1);
  const [redstoneBits, setRedstoneBits] = useState<boolean[]>([
    false,
    false,
    false,
    false,
  ]);
  const [stackCount, setStackCount] = useState<number>(0);
  const [stackRem, setStackRem] = useState<number>(0);
  const [mirrorCells, setMirrorCells] = useState<Set<string>>(new Set());
  const [aimAngle, setAimAngle] = useState<number>(0);
  const [probValue, setProbValue] = useState<number>(1);
  const [speedPrimary, setSpeedPrimary] = useState<number>(0);
  const [speedSecondary, setSpeedSecondary] = useState<number>(0);
  const [patternChoice, setPatternChoice] = useState<number | null>(null);
  const [loopStart, setLoopStart] = useState<number>(1);
  const [loopStep, setLoopStep] = useState<number>(1);
  const [botProgram, setBotProgram] = useState<BotCommand[]>([]);
  const [codeChoice, setCodeChoice] = useState<string | null>(null);

  const step = quest.steps[stepIdx];

  const resetStepState = (index: number) => {
    const s = quest.steps[index];
    setStatus('idle');
    setShowHint(false);
    setBurstKey(0);
    setShaking(false);
    if (s.type === 'grid-builder') {
      const init = new Set<string>(
        (s.initialCells ?? []).map(([r, c]) => `${r},${c}`)
      );
      setGridCells(init);
    } else if (s.type === 'chest-fraction') {
      setChestSlots(new Set());
    } else if (s.type === 'coord-explorer') {
      setCoordPos(s.startPos);
      setCoordTrail([s.startPos]);
    } else if (s.type === 'balance-scale') {
      setScaleGuess(s.minGuess);
    } else if (s.type === 'redstone-binary') {
      const len = s.mode === 'binary' ? (s.bitWeights?.length ?? 4) : 2;
      setRedstoneBits(Array(len).fill(false));
    } else if (s.type === 'stack-math') {
      setStackCount(0);
      setStackRem(0);
    } else if (s.type === 'symmetry-angle') {
      setMirrorCells(new Set());
      setAimAngle(0);
    } else if (s.type === 'loot-probability') {
      setProbValue(s.mode === 'loot-chance' ? 1 : (s.minAvg ?? 1));
    } else if (s.type === 'speedrun-decimal') {
      setSpeedPrimary(0);
      setSpeedSecondary(0);
    } else if (s.type === 'pattern-loop') {
      setPatternChoice(null);
      setLoopStart(1);
      setLoopStep(1);
    } else if (s.type === 'code-bot') {
      setBotProgram([]);
    } else if (s.type === 'code-logic') {
      setCodeChoice(null);
    }
  };

  useEffect(() => {
    resetStepState(stepIdx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIdx, quest.id]);

  const checkAnswer = () => {
    let ok = false;
    if (step.type === 'grid-builder') {
      const { area, perimeter, connected } = computeGridMetrics(gridCells);
      const areaOk = step.targetArea === undefined || area === step.targetArea;
      const perimOk =
        step.targetPerimeter === undefined || perimeter === step.targetPerimeter;
      const connOk = !step.requireConnected || (area > 0 && connected);
      ok = areaOk && perimOk && connOk;
    } else if (step.type === 'chest-fraction') {
      ok = chestSlots.size === step.targetFilled;
    } else if (step.type === 'coord-explorer') {
      ok =
        coordPos[0] === step.targetPos[0] && coordPos[1] === step.targetPos[1];
    } else if (step.type === 'balance-scale') {
      ok = scaleGuess === step.solution;
    } else if (step.type === 'redstone-binary') {
      if (step.mode === 'binary') {
        const weights = step.bitWeights ?? [8, 4, 2, 1];
        const total = weights.reduce(
          (acc, w, i) => acc + (redstoneBits[i] ? w : 0),
          0
        );
        ok = total === step.targetNumber;
      } else {
        const out = evaluateGate(
          step.gateType ?? 'AND',
          !!redstoneBits[0],
          !!redstoneBits[1]
        );
        ok = out === (step.targetOutput ?? true);
      }
    } else if (step.type === 'stack-math') {
      ok =
        stackCount === step.expectedStacks &&
        stackRem === step.expectedRemainder;
    } else if (step.type === 'symmetry-angle') {
      if (step.mode === 'symmetry') {
        const expected = getExpectedMirrorSet(
          step.leftPattern ?? [],
          step.halfCols ?? 3
        );
        ok =
          mirrorCells.size === expected.size &&
          Array.from(expected).every((k) => mirrorCells.has(k));
      } else {
        ok = aimAngle === step.targetAngle;
      }
    } else if (step.type === 'loot-probability') {
      ok =
        step.mode === 'loot-chance'
          ? probValue === step.targetRare
          : probValue === step.targetAverage;
    } else if (step.type === 'speedrun-decimal') {
      ok =
        step.mode === 'potion-decimal'
          ? speedPrimary === step.targetWhole &&
            speedSecondary === step.targetTenths
          : speedPrimary === step.expectedTime;
    } else if (step.type === 'pattern-loop') {
      ok =
        step.mode === 'next-number'
          ? patternChoice === step.answer
          : loopStart === step.expectedStart && loopStep === step.expectedStep;
    } else if (step.type === 'code-bot') {
      const sim = simulateCodeBot(step, botProgram);
      ok = sim.reachedTarget;
    } else if (step.type === 'code-logic') {
      ok = codeChoice === step.correctChoiceId;
    }

    setStatus(ok ? 'correct' : 'wrong');
    if (ok) {
      setBurstKey((k) => k + 1);
      setShaking(false);
      playCorrect();
    } else {
      setShaking(true);
      window.setTimeout(() => setShaking(false), 380);
      playWrong();
    }
  };

  const earnedEmeralds = alreadyCompleted
    ? 0
    : quest.emeraldReward + (hasEmeraldMagnet ? 20 : 0);
  const baseDiamonds = Math.round(quest.emeraldReward * 0.6);
  const earnedDiamonds = alreadyCompleted
    ? 0
    : hasDiamondTurbo
    ? Math.round(baseDiamonds * 1.25)
    : baseDiamonds;

  const handleNext = () => {
    if (stepIdx < quest.steps.length - 1) {
      setStepIdx((i) => i + 1);
    } else {
      setFinished(true);
      playCelebrate();
      onComplete(quest.id, earnedEmeralds, earnedDiamonds);
    }
  };

  if (finished) {
    return (
      <div className="max-w-xl mx-auto mt-8 p-8 rounded-[28px] workbench-surface border border-emerald-400/40 text-center flex flex-col items-center gap-5">
        <ProfessorVoxelAvatar
          mood="celebrate"
          size="lg"
          loadout={loadout}
          hasSuperWings={hasSuperWings}
        />
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-full">
          <Trophy className="w-3.5 h-3.5" />
          {quest.title[lang]}
        </div>
        <h2 className="font-pixel text-3xl font-extrabold text-white">
          {UI_TEXT.questCompleteTitle[lang]}
        </h2>
        <p className="text-slate-300 max-w-md">
          {alreadyCompleted
            ? lang === 'sv'
              ? 'Bra övat! Du har redan klarat detta uppdrag — testa ett nytt uppdrag för fler smaragder och diamanter!'
              : 'Great practice! You already completed this quest — try a new quest for more emeralds and diamonds!'
            : UI_TEXT.questCompleteDesc[lang]}
        </p>
        {!alreadyCompleted && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-pixel text-lg font-bold shadow-[0_0_24px_rgba(16,185,129,0.2)]">
              <Gem className="w-5 h-5" /> +{earnedEmeralds}{' '}
              {UI_TEXT.emeralds[lang]}
            </div>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-pixel text-lg font-bold">
              💎 +{earnedDiamonds} {lang === 'sv' ? 'Diamanter' : 'Diamonds'}
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onExit}
          className="voxel-btn mt-2 px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-extrabold shadow-[0_6px_20px_rgba(16,185,129,0.35)]"
        >
          {UI_TEXT.backToHub[lang]}
        </button>
      </div>
    );
  }

  const mentorMood =
    status === 'correct'
      ? 'celebrate'
      : status === 'wrong'
      ? 'thinking'
      : 'happy';

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-5">
      {/* Top Quest Navigation & Step Progress */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 rounded-2xl quest-card border border-slate-700/70">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {UI_TEXT.backToHub[lang]}
        </button>

        <div className="flex items-center gap-2 flex-1 max-w-sm">
          {quest.steps.map((s, i) => (
            <div
              key={s.id}
              className={`h-2.5 flex-1 rounded-full transition-all duration-300 ${
                i < stepIdx
                  ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                  : i === stepIdx
                  ? 'bg-gradient-to-r from-sky-400 to-indigo-400'
                  : 'bg-slate-800'
              }`}
            />
          ))}
        </div>

        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-800/90 text-sky-300 border border-slate-700">
          {UI_TEXT.stepOf[lang]} {stepIdx + 1}/{quest.steps.length}
        </span>
      </div>

      {/* AI Quests Split-Screen Simulation Layout */}
      <div
        key={step.id}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-slide-up"
      >
        {/* LEFT COLUMN (5 cols): Professor Voxel Narrative & Briefing Panel */}
        <aside className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-5 sm:p-6 rounded-[24px] quest-card border border-slate-800 flex flex-col gap-4">
            {/* Mentor Header */}
            <div className="flex items-center gap-3.5">
              <ProfessorVoxelAvatar
                mood={mentorMood}
                size="md"
                loadout={loadout}
                hasSuperWings={hasSuperWings}
              />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
                  Professor Voxel • {quest.lgrTag[lang]}
                </div>
                <h2 className="font-pixel text-lg sm:text-2xl font-bold text-white leading-tight mt-0.5">
                  {step.title[lang]}
                </h2>
              </div>
            </div>

            {/* Mission Prompt (Clean borderless typography — no nested box!) */}
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {step.prompt[lang]}
            </p>

            {/* Bilingual Math Vocab Chips + Hint Toggle on one clean row */}
            <div className="flex flex-wrap items-center gap-1.5">
              {quest.vocab.map((v) => (
                <span
                  key={v.en}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-900/90 text-slate-300 border border-slate-800"
                >
                  {v.sv} <span className="text-emerald-400">↔</span> {v.en}
                </span>
              ))}
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="px-3 py-1 rounded-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/35 text-amber-300 text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {showHint ? UI_TEXT.hideHint[lang] : UI_TEXT.showHint[lang]}
              </button>
            </div>

            {showHint && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/40 text-amber-200 text-sm flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <p>{step.hint[lang]}</p>
              </div>
            )}

            {/* Wrong Feedback */}
            {status === 'wrong' && (
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-400/40 text-rose-200 text-sm flex items-center gap-3">
                <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <p>{UI_TEXT.tryAgain[lang]}</p>
              </div>
            )}

            {/* Correct Feedback + Brilliant/AI-Quests Insight */}
            {status === 'correct' && (
              <div className="flex flex-col gap-3">
                <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-200 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-emerald-300">
                      {UI_TEXT.correct[lang]}
                    </div>
                    <div className="mt-1 text-sm text-slate-200 leading-relaxed">
                      <span className="font-semibold text-emerald-300">
                        {UI_TEXT.whyItWorks[lang]}:{' '}
                      </span>
                      {step.insight[lang]}
                    </div>
                  </div>
                </div>

                {step.codingTip && (
                  <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/40 text-sky-200 text-sm flex items-start gap-3">
                    <Code2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-sky-300">
                        {UI_TEXT.codingLink[lang]}:{' '}
                      </span>
                      {step.codingTip[lang]}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT COLUMN (7 cols): Interactive Simulation Workbench */}
        <section
          className={`relative lg:col-span-7 p-6 sm:p-8 rounded-[28px] workbench-surface border border-slate-700/70 flex flex-col gap-6 ${
            shaking ? 'animate-shake' : ''
          }`}
        >
          <CelebrationBurst triggerKey={burstKey} />
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              {lang === 'sv' ? 'Interaktiv labb-bänk' : 'Interactive Workbench'}
            </span>
            {status !== 'correct' && (
              <button
                type="button"
                onClick={() => resetStepState(stepIdx)}
                className="px-3 py-1.5 rounded-full bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {UI_TEXT.reset[lang]}
              </button>
            )}
          </div>

          {/* Active Widget Stage */}
          <div className="py-4 px-2 sm:px-4 rounded-2xl bg-[#070d1d]/70 border border-slate-800/90 flex justify-center min-h-[290px] items-center">
            {step.type === 'grid-builder' && (
              <GridBuilderWidget
                step={step}
                lang={lang}
                cells={gridCells}
                onChange={(next) => {
                  setGridCells(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'chest-fraction' && (
              <ChestFractionWidget
                step={step}
                lang={lang}
                filledSlots={chestSlots}
                onChange={(next) => {
                  setChestSlots(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'coord-explorer' && (
              <CoordExplorerWidget
                step={step}
                lang={lang}
                pos={coordPos}
                trail={coordTrail}
                onMove={(nextPos) => {
                  setCoordPos(nextPos);
                  setCoordTrail((t) => [...t, nextPos]);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'balance-scale' && (
              <BalanceScaleWidget
                step={step}
                lang={lang}
                guess={scaleGuess}
                onChange={(next) => {
                  setScaleGuess(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'redstone-binary' && (
              <RedstoneBinaryWidget
                step={step}
                lang={lang}
                bits={redstoneBits}
                onChange={(next) => {
                  setRedstoneBits(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'stack-math' && (
              <StackMathWidget
                step={step}
                lang={lang}
                stacks={stackCount}
                remainder={stackRem}
                onChange={(s, r) => {
                  setStackCount(s);
                  setStackRem(r);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'symmetry-angle' && (
              <SymmetryAngleWidget
                step={step}
                lang={lang}
                rightCells={mirrorCells}
                onRightCellsChange={(next) => {
                  setMirrorCells(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                angle={aimAngle}
                onAngleChange={(next) => {
                  setAimAngle(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'loot-probability' && (
              <LootProbabilityWidget
                step={step}
                lang={lang}
                value={probValue}
                onChange={(next) => {
                  setProbValue(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'speedrun-decimal' && (
              <SpeedrunDecimalWidget
                step={step}
                lang={lang}
                primary={speedPrimary}
                secondary={speedSecondary}
                onChange={(p, s) => {
                  setSpeedPrimary(p);
                  setSpeedSecondary(s);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'pattern-loop' && (
              <PatternLoopWidget
                step={step}
                lang={lang}
                selectedChoice={patternChoice}
                onSelectChoice={(val) => {
                  setPatternChoice(val);
                  if (status === 'wrong') setStatus('idle');
                }}
                loopStart={loopStart}
                loopStep={loopStep}
                onLoopChange={(st, sp) => {
                  setLoopStart(st);
                  setLoopStep(sp);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'code-bot' && (
              <CodeBotWidget
                step={step}
                lang={lang}
                program={botProgram}
                onChange={(next) => {
                  setBotProgram(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}

            {step.type === 'code-logic' && (
              <CodeLogicWidget
                step={step}
                lang={lang}
                selectedId={codeChoice}
                onSelect={(id) => {
                  setCodeChoice(id);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}
          </div>

          {/* Primary Action Footer */}
          <div className="flex items-center justify-end gap-3 pt-1">
            {status === 'correct' ? (
              <button
                type="button"
                onClick={handleNext}
                className="voxel-btn px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-extrabold shadow-[0_6px_22px_rgba(16,185,129,0.35)] inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {stepIdx < quest.steps.length - 1
                  ? UI_TEXT.nextStep[lang]
                  : UI_TEXT.finishQuest[lang]}
              </button>
            ) : (
              <button
                type="button"
                onClick={checkAnswer}
                className="voxel-btn px-7 py-3 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-extrabold shadow-[0_6px_22px_rgba(56,189,248,0.35)]"
              >
                {UI_TEXT.checkAnswer[lang]}
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
