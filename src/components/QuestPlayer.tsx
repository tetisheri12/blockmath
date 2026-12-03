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
import { Lang, Quest } from '../types';
import { UI_TEXT } from '../data/quests';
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

interface Props {
  quest: Quest;
  lang: Lang;
  onExit: () => void;
  onComplete: (questId: string, reward: number) => void;
}

export const QuestPlayer: React.FC<Props> = ({
  quest,
  lang,
  onExit,
  onComplete,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  // Per-widget state
  const [gridCells, setGridCells] = useState<Set<string>>(new Set());
  const [chestSlots, setChestSlots] = useState<Set<number>>(new Set());
  const [coordPos, setCoordPos] = useState<[number, number]>([0, 0]);
  const [coordTrail, setCoordTrail] = useState<[number, number][]>([]);
  const [scaleGuess, setScaleGuess] = useState<number>(1);
  const [redstoneBits, setRedstoneBits] = useState<boolean[]>([false, false, false, false]);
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

  const step = quest.steps[stepIdx];

  const resetStepState = (index: number) => {
    const s = quest.steps[index];
    setStatus('idle');
    setShowHint(false);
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
    }

    setStatus(ok ? 'correct' : 'wrong');
  };

  const handleNext = () => {
    if (stepIdx < quest.steps.length - 1) {
      setStepIdx((i) => i + 1);
    } else {
      setFinished(true);
      onComplete(quest.id, quest.emeraldReward);
    }
  };

  if (finished) {
    return (
      <div className="max-w-xl mx-auto mt-8 p-8 rounded-3xl bg-slate-900/90 border-2 border-emerald-500/50 shadow-block text-center flex flex-col items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400/60 flex items-center justify-center">
          <Trophy className="w-10 h-10 text-emerald-300" />
        </div>
        <h2 className="font-pixel text-3xl font-bold text-white">
          {UI_TEXT.questCompleteTitle[lang]}
        </h2>
        <p className="text-slate-300 max-w-md">
          {UI_TEXT.questCompleteDesc[lang]}
        </p>
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-pixel text-xl font-bold">
          <Gem className="w-5 h-5" /> +{quest.emeraldReward}{' '}
          {UI_TEXT.emeralds[lang]}
        </div>
        <button
          type="button"
          onClick={onExit}
          className="voxel-btn mt-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-block-emerald"
        >
          {UI_TEXT.backToHub[lang]}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-5">
      {/* Top Bar: Back + Step Progress */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {UI_TEXT.backToHub[lang]}
        </button>

        <div className="flex items-center gap-2 flex-1 max-w-xs">
          {quest.steps.map((s, i) => (
            <div
              key={s.id}
              className={`h-2.5 flex-1 rounded-full transition-all ${
                i < stepIdx
                  ? 'bg-emerald-400'
                  : i === stepIdx
                  ? 'bg-sky-400'
                  : 'bg-slate-800'
              }`}
            />
          ))}
        </div>

        <span className="text-xs font-mono font-bold text-slate-400">
          {UI_TEXT.stepOf[lang]} {stepIdx + 1}/{quest.steps.length}
        </span>
      </div>

      {/* Bilingual Math Vocab Bar */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900/70 border border-slate-800">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
          {UI_TEXT.vocabTitle[lang]}:
        </span>
        {quest.vocab.map((v) => (
          <span
            key={v.en}
            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 border border-slate-700"
          >
            {v.sv} <span className="text-emerald-400">↔</span> {v.en}
          </span>
        ))}
      </div>

      {/* Main Brilliant-style Lesson Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border-2 border-slate-800 shadow-block flex flex-col gap-6">
        <div>
          <h2 className="font-pixel text-2xl font-bold text-white">
            {step.title[lang]}
          </h2>
          <p className="mt-2 text-slate-300 text-base leading-relaxed">
            {step.prompt[lang]}
          </p>
        </div>

        {/* Interactive Widget Area */}
        <div className="py-4 px-3 rounded-2xl bg-slate-950/60 border border-slate-800/90 flex justify-center">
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
        </div>

        {/* Hint Box */}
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

        {/* Correct Feedback + Brilliant-style Insight */}
        {status === 'correct' && (
          <div className="flex flex-col gap-3">
            <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-emerald-300">
                  {UI_TEXT.correct[lang]}
                </div>
                <div className="mt-1 text-sm text-slate-200">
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

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? UI_TEXT.hideHint[lang] : UI_TEXT.showHint[lang]}
            </button>

            {status !== 'correct' && (
              <button
                type="button"
                onClick={() => resetStepState(stepIdx)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-semibold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                {UI_TEXT.reset[lang]}
              </button>
            )}
          </div>

          {status === 'correct' ? (
            <button
              type="button"
              onClick={handleNext}
              className="voxel-btn px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-block-emerald inline-flex items-center gap-2"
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
              className="voxel-btn px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold shadow-block-sky"
            >
              {UI_TEXT.checkAnswer[lang]}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
