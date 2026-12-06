import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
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
import {
  FractionBarTool,
  ManipulativeToolId,
  NumberPiecesTool,
  PartialProductTool,
} from './MathManipulativesLab';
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
import { NumberLineWidget } from './widgets/NumberLineWidget';

interface Props {
  quest: Quest;
  lang: Lang;
  loadout: MentorLoadout;
  initialStepIdx?: number;
  hasSuperWings?: boolean;
  alreadyCompleted?: boolean;
  hasEmeraldMagnet?: boolean;
  hasDiamondTurbo?: boolean;
  onStepChange?: (stepIdx: number) => void;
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
  initialStepIdx = 0,
  hasSuperWings = false,
  alreadyCompleted = false,
  hasEmeraldMagnet = false,
  hasDiamondTurbo = false,
  onStepChange,
  onExit,
  onComplete,
}) => {
  const safeInit = Math.min(Math.max(0, initialStepIdx), quest.steps.length - 1);
  const [stepIdx, setStepIdx] = useState(safeInit);
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [wrongCount, setWrongCount] = useState(0);
  const [wrongMsg, setWrongMsg] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showMathTool, setShowMathTool] = useState(false);
  const [finished, setFinished] = useState(false);
  const [completionSummary, setCompletionSummary] = useState<{
    wasReplay: boolean;
    emeralds: number;
    diamonds: number;
  } | null>(null);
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
  const [numberLineVal, setNumberLineVal] = useState<number>(0);

  const step = quest.steps[stepIdx];

  const resetStepState = (index: number) => {
    const s = quest.steps[index];
    setStatus('idle');
    setWrongCount(0);
    setWrongMsg('');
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
    } else if (s.type === 'number-line') {
      setNumberLineVal(s.startValue);
    }
  };

  useEffect(() => {
    resetStepState(stepIdx);
    onStepChange?.(stepIdx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIdx, quest.id]);

  const buildDiagnosticMessage = (): string => {
    const sv = lang === 'sv';
    if (step.type === 'grid-builder') {
      const { area, perimeter, connected } = computeGridMetrics(gridCells);
      if (area === 0) {
        return sv
          ? 'Du har inte placerat några block än — klicka på rutorna!'
          : 'You haven’t placed any blocks yet — tap the grid squares!';
      }
      if (step.requireConnected && !connected) {
        return sv
          ? 'Dina block sitter inte ihop! Alla block måste nudda varandra kant mot kant.'
          : 'Your blocks aren’t connected! All blocks must touch edge-to-edge.';
      }
      if (step.targetArea !== undefined && area !== step.targetArea) {
        return sv
          ? `Du har ${area} block, men du behöver exakt ${step.targetArea} block.`
          : `You have ${area} blocks, but you need exactly ${step.targetArea} blocks.`;
      }
      if (
        step.targetPerimeter !== undefined &&
        perimeter !== step.targetPerimeter
      ) {
        return sv
          ? `Din omkrets är ${perimeter}, men du behöver ${step.targetPerimeter} staketbitar!`
          : `Your perimeter is ${perimeter}, but you need ${step.targetPerimeter} fence edges!`;
      }
    } else if (step.type === 'chest-fraction') {
      const filled = chestSlots.size;
      return filled < step.targetFilled
        ? sv
          ? `Du har fyllt ${filled} av ${step.totalSlots} platser — för få för ${step.fractionLabel}! Lägg till fler.`
          : `You filled ${filled} of ${step.totalSlots} slots — too few for ${step.fractionLabel}! Add more.`
        : sv
        ? `Du har fyllt ${filled} av ${step.totalSlots} platser — för många för ${step.fractionLabel}! Ta bort några.`
        : `You filled ${filled} of ${step.totalSlots} slots — too many for ${step.fractionLabel}! Remove some.`;
    } else if (step.type === 'coord-explorer') {
      return sv
        ? `Du är på (${coordPos[0]}, ${coordPos[1]}), men målet är (${step.targetPos[0]}, ${step.targetPos[1]}). Kom ihåg: X går åt höger först, sedan Y uppåt!`
        : `You’re at (${coordPos[0]}, ${coordPos[1]}), and the target is (${step.targetPos[0]}, ${step.targetPos[1]}). Remember: X goes right first, then Y goes up!`;
    } else if (step.type === 'balance-scale') {
      const leftVal = step.leftX * scaleGuess + step.leftConst;
      return leftVal < step.rightConst
        ? sv
          ? `Med x = ${scaleGuess} väger vänster sida ${leftVal}, vilket är lättare än ${step.rightConst}. Prova ett större x!`
          : `With x = ${scaleGuess}, the left side is ${leftVal}, which is lighter than ${step.rightConst}. Try a bigger x!`
        : sv
        ? `Med x = ${scaleGuess} väger vänster sida ${leftVal}, vilket är tyngre än ${step.rightConst}. Prova ett mindre x!`
        : `With x = ${scaleGuess}, the left side is ${leftVal}, which is heavier than ${step.rightConst}. Try a smaller x!`;
    } else if (step.type === 'redstone-binary') {
      if (step.mode === 'binary') {
        const weights = step.bitWeights ?? [8, 4, 2, 1];
        const total = weights.reduce(
          (acc, w, i) => acc + (redstoneBits[i] ? w : 0),
          0
        );
        return sv
          ? `Dina lampor ger tillsammans ${total}, men du behöver ${step.targetNumber}!`
          : `Your lamps add up to ${total}, but you need ${step.targetNumber}!`;
      }
      return sv
        ? 'Dörren är fortfarande stängd — testa en annan kombination av spak A och spak B!'
        : 'The door is still closed — try a different combination of lever A and lever B!';
    } else if (step.type === 'stack-math') {
      const total = stackCount * step.stackSize + stackRem;
      if (total !== step.totalTarget) {
        return sv
          ? `Dina stackar ger totalt ${total}, men du behöver exakt ${step.totalTarget}!`
          : `Your stacks total ${total}, but you need exactly ${step.totalTarget}!`;
      }
      return sv
        ? `Totalen stämmer, men resten måste vara mindre än ${step.stackSize}!`
        : `Total matches, but the remainder must be less than ${step.stackSize}!`;
    } else if (step.type === 'symmetry-angle') {
      if (step.mode === 'angle') {
        return sv
          ? `Din vinkel är ${aimAngle}°, men målet är ${step.targetAngle}°!`
          : `Your angle is ${aimAngle}°, and the target is ${step.targetAngle}°!`;
      }
      return sv
        ? 'Jämför rad för rad — någon ruta på höger sida speglar inte vänster sida exakt ännu.'
        : 'Check row by row — some tiles on the right don’t mirror the left side yet.';
    } else if (step.type === 'loot-probability') {
      if (step.mode === 'loot-chance') {
        return sv
          ? `Du har ${probValue}/${step.totalSlots} diamanter — justera tills chansen matchar ${step.targetLabel}!`
          : `You set ${probValue}/${step.totalSlots} diamonds — adjust until it matches ${step.targetLabel}!`;
      }
      return sv
        ? `Medelvärdet är inte ${probValue}. Lägg ihop de 4 staplarna och dela summan med 4!`
        : `The average isn’t ${probValue}. Add all 4 bar numbers together and divide by 4!`;
    } else if (step.type === 'speedrun-decimal') {
      if (step.mode === 'potion-decimal') {
        return sv
          ? `Du mätte upp ${speedPrimary},${speedSecondary} L, men målet är ${step.targetWhole},${step.targetTenths} L!`
          : `You measured ${speedPrimary}.${speedSecondary} L, but the target is ${step.targetWhole}.${step.targetTenths} L!`;
      }
      const dist = (step.speed ?? 8) * speedPrimary;
      return sv
        ? `På ${speedPrimary}s åker du ${dist} block, men målet är ${step.targetDistance} block!`
        : `In ${speedPrimary}s you travel ${dist} blocks, but the target is ${step.targetDistance} blocks!`;
    } else if (step.type === 'pattern-loop') {
      if (step.mode === 'loop-rule') {
        const gen = (step.targetSequence ?? []).map(
          (_, i) => loopStart + i * loopStep
        );
        return sv
          ? `Din loop ger ${gen.join(', ')}. Jämför startvärde och steg med ${(step.targetSequence ?? []).join(', ')}!`
          : `Your loop outputs ${gen.join(', ')}. Compare start and step with ${(step.targetSequence ?? []).join(', ')}!`;
      }
      return patternChoice === null
        ? sv
          ? 'Välj ett av talen först!'
          : 'Tap one of the number choices first!'
        : sv
        ? `${patternChoice} stämmer inte riktigt med mönstret — kolla hur mycket talen ökar mellan varje steg!`
        : `${patternChoice} doesn’t fit the pattern — check how much the numbers jump each step!`;
    } else if (step.type === 'code-bot') {
      if (botProgram.length === 0) {
        return sv
          ? 'Lägg till kodblock i ditt program först!'
          : 'Add some code blocks to your program first!';
      }
      const sim = simulateCodeBot(step, botProgram);
      return sim.crashed
        ? sv
          ? 'Aj! Roboten gick in i lavan eller kanten. Tryck på "Kör kod" för att se var det gick fel!'
          : 'Oops! The Agent hit lava or the wall. Tap "Run Code" to watch where it went wrong!'
        : sv
        ? 'Roboten nådde inte fram till diamanten än. Tryck på "Kör kod" för att se var den stannar!'
        : 'The Agent didn’t reach the diamond yet. Tap "Run Code" to see where it stops!';
    } else if (step.type === 'code-logic') {
      return codeChoice === null
        ? sv
          ? 'Välj ett av svarsalternativen först!'
          : 'Tap one of the answer choices first!'
        : sv
        ? 'Inte riktigt — läs koden rad för rad och kolla snabbregeln ovanför!'
        : 'Not quite — read the code line by line and check the Learn First box above!';
    } else if (step.type === 'number-line') {
      return numberLineVal < step.targetValue
        ? sv
          ? `Du är på ${numberLineVal}${step.unit}, vilket är för lågt (för långt åt vänster). Gå åt höger mot plus!`
          : `You’re at ${numberLineVal}${step.unit}, which is too low (too far left). Move right toward positive!`
        : sv
        ? `Du är på ${numberLineVal > 0 ? `+${numberLineVal}` : numberLineVal}${step.unit}, vilket är för högt (för långt åt höger). Gå åt vänster mot minus!`
        : `You’re at ${numberLineVal > 0 ? `+${numberLineVal}` : numberLineVal}${step.unit}, which is too high (too far right). Move left toward negative!`;
    }
    return UI_TEXT.tryAgain[lang];
  };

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
    } else if (step.type === 'number-line') {
      ok = numberLineVal === step.targetValue;
    }

    setStatus(ok ? 'correct' : 'wrong');
    if (ok) {
      setBurstKey((k) => k + 1);
      setShaking(false);
      playCorrect();
    } else {
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);
      setWrongMsg(buildDiagnosticMessage());
      if (nextWrong >= 2) setShowHint(true);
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

  const buildWorkedGuide = (): string => {
    const sv = lang === 'sv';
    if (step.type === 'balance-scale') {
      if (step.leftConst > 0) {
        return sv
          ? `Steg 1: Ta bort ${step.leftConst} från båda sidor (${step.rightConst} − ${step.leftConst}). Steg 2: Dela svaret med ${step.leftX} för att hitta x!`
          : `Step 1: Subtract ${step.leftConst} from both sides (${step.rightConst} − ${step.leftConst}). Step 2: Divide that result by ${step.leftX} to find x!`;
      }
      return sv
        ? `Dela höger sida (${step.rightConst}) med antalet lådor (${step.leftX}) för att hitta vad en låda (x) väger!`
        : `Divide the right side (${step.rightConst}) by the number of boxes (${step.leftX}) to find what one box (x) weighs!`;
    }
    if (step.type === 'grid-builder') {
      return sv
        ? 'Räkna varje ifylld ruta för Area. Räkna sedan varje gul ytterkant runt figuren för Omkrets. Alla block måste sitta ihop kant mot kant!'
        : 'Count each filled square for Area. Then count each yellow outer edge around the shape for Perimeter. All blocks must connect edge-to-edge!';
    }
    if (step.type === 'chest-fraction') {
      return sv
        ? `Titta på antalet platser (${step.totalSlots}) och hur stor del ${step.fractionLabel} är av ${step.totalSlots}. Fyll exakt så många platser!`
        : `Look at the total slots (${step.totalSlots}) and find ${step.fractionLabel} of ${step.totalSlots}. Fill that exact number of slots!`;
    }
    if (step.type === 'stack-math') {
      return sv
        ? `Räkna hur många hela gånger ${step.stackSize} får plats i ${step.totalTarget} (fulla stackar). Det som blir kvar är resten!`
        : `Find how many full times ${step.stackSize} fits into ${step.totalTarget} (full stacks). Whatever is left over is the remainder!`;
    }
    if (step.type === 'number-line') {
      return sv
        ? `Börja vid ${step.startValue} på tallinjen. Gå åt höger (+) när talet ökar, och åt vänster (−) när det minskar!`
        : `Start at ${step.startValue} on the number line. Move right (+) when increasing, and left (−) when decreasing!`;
    }
    return step.hint[lang];
  };

  const handleNext = () => {
    if (stepIdx < quest.steps.length - 1) {
      setStepIdx((i) => i + 1);
    } else {
      // Snapshot reward BEFORE parent updates completedIds!
      setCompletionSummary({
        wasReplay: alreadyCompleted,
        emeralds: earnedEmeralds,
        diamonds: earnedDiamonds,
      });
      setFinished(true);
      playCelebrate();
      onComplete(quest.id, earnedEmeralds, earnedDiamonds);
    }
  };

  if (finished && completionSummary) {
    return (
      <div className="max-w-xl mx-auto mt-6 p-8 rounded-[28px] workbench-surface border border-emerald-400/40 text-center flex flex-col items-center gap-5">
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
        <p className="text-slate-300 text-base max-w-md">
          {completionSummary.wasReplay
            ? lang === 'sv'
              ? 'Bra övat! Du har redan klarat detta uppdrag — testa ett nytt uppdrag för fler smaragder och diamanter!'
              : 'Great practice! You already completed this quest — try a new quest for more emeralds and diamonds!'
            : UI_TEXT.questCompleteDesc[lang]}
        </p>
        {!completionSummary.wasReplay && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-pixel text-lg font-bold shadow-[0_0_24px_rgba(16,185,129,0.2)]">
              <Gem className="w-5 h-5" /> +{completionSummary.emeralds}{' '}
              {UI_TEXT.emeralds[lang]}
            </div>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-pixel text-lg font-bold">
              💎 +{completionSummary.diamonds}{' '}
              {lang === 'sv' ? 'Diamanter' : 'Diamonds'}
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onExit}
          className="voxel-btn mt-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-extrabold text-base shadow-[0_6px_20px_rgba(16,185,129,0.35)]"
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

  // Filter out redundant identical word chips like "Area ↔ Area"
  const meaningfulVocab = quest.vocab.filter(
    (v) => v.sv.trim().toLowerCase() !== v.en.trim().toLowerCase()
  );

  const recommendedTool: ManipulativeToolId | null =
    quest.id === 'decimal-forge'
      ? step.id === 'df-3'
        ? 'partial-product'
        : 'number-pieces'
      : quest.id === 'written-methods-tower'
      ? step.id === 'wm-2'
        ? 'partial-product'
        : 'number-pieces'
      : quest.id === 'chest-fractions' || quest.id === 'grade6-percent-scale'
      ? 'fractions'
      : quest.id === 'speedrun-decimals'
      ? 'number-pieces'
      : null;

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-5 pb-24">
      {/* Top Quest Navigation & Step Progress (44px+ touch targets) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3 sm:px-4 py-2 rounded-2xl quest-card border border-slate-700/70">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-200 hover:text-white hover:bg-slate-800/60 transition-colors"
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

        <div className="flex items-center gap-2">
          {recommendedTool && (
            <button
              type="button"
              onClick={() => setShowMathTool((v) => !v)}
              className={`min-h-[44px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold border transition-colors ${
                showMathTool
                  ? 'bg-emerald-400 text-slate-950 border-emerald-200'
                  : 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border-emerald-400/50'
              }`}
            >
              {showMathTool
                ? lang === 'sv'
                  ? 'Dölj verktyg'
                  : 'Hide Tool'
                : lang === 'sv'
                ? '🧰 Matteverktyg'
                : '🧰 Math Tool'}
            </button>
          )}
          <span className="text-xs sm:text-sm font-mono font-bold px-3 py-1.5 rounded-full bg-slate-800/90 text-sky-300 border border-slate-700">
            {UI_TEXT.stepOf[lang]} {stepIdx + 1}/{quest.steps.length}
          </span>
        </div>
      </div>

      {/* Collapsible Hands-On Math Tool Drawer */}
      {recommendedTool && showMathTool && (
        <div className="p-4 sm:p-5 rounded-3xl workbench-surface border border-emerald-400/45">
          {recommendedTool === 'number-pieces' && <NumberPiecesTool lang={lang} />}
          {recommendedTool === 'partial-product' && <PartialProductTool lang={lang} />}
          {recommendedTool === 'fractions' && <FractionBarTool lang={lang} />}
        </div>
      )}

      {/* AI Quests Split-Screen Simulation Layout */}
      <div
        key={step.id}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start animate-slide-up"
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
                <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Professor Voxel • {quest.lgrTag[lang]}
                </div>
                <h2 className="font-pixel text-xl sm:text-2xl font-bold text-white leading-tight mt-0.5">
                  {step.title[lang]}
                </h2>
              </div>
            </div>

            {/* Mission Prompt (~16px readable text) */}
            <p className="text-slate-100 text-base leading-relaxed">
              {step.prompt[lang]}
            </p>

            {/* Meaningful Bilingual Vocab Chips + 44px Hint Button */}
            <div className="flex flex-wrap items-center gap-2">
              {meaningfulVocab.map((v) => (
                <span
                  key={v.en}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-900/90 text-slate-200 border border-slate-800"
                >
                  {v.sv} <span className="text-emerald-400">↔</span> {v.en}
                </span>
              ))}
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="min-h-[44px] px-4 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-300 text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                {showHint ? UI_TEXT.hideHint[lang] : UI_TEXT.showHint[lang]}
              </button>
            </div>

            {/* Hint Box (auto-opens after 2 wrong tries) */}
            {showHint && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/40 text-amber-100 text-sm sm:text-base flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <p>{step.hint[lang]}</p>
              </div>
            )}

            {/* Specific Diagnostic Wrong Feedback */}
            {status === 'wrong' && (
              <div className="p-4 rounded-2xl bg-rose-500/12 border border-rose-400/45 text-rose-100 text-sm sm:text-base flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <p>{wrongMsg || UI_TEXT.tryAgain[lang]}</p>
              </div>
            )}

            {/* Worked Method Guide after 4 misses (never reveals "Nice!" or spoils answer) */}
            {status === 'wrong' && wrongCount >= 4 && (
              <div className="p-4 rounded-2xl bg-violet-500/15 border border-violet-400/45 text-violet-100 text-sm sm:text-base flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-violet-200 mb-1">
                    {lang === 'sv'
                      ? 'Steg-för-steg-metod:'
                      : 'Step-by-Step Method:'}
                  </div>
                  <p>{buildWorkedGuide()}</p>
                </div>
              </div>
            )}

            {/* Correct Feedback + Insight */}
            {status === 'correct' && (
              <div className="flex flex-col gap-3">
                <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-100 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm sm:text-base">
                    <div className="font-bold text-emerald-300">
                      {UI_TEXT.correct[lang]}
                    </div>
                    <div className="mt-1 text-slate-100 leading-relaxed">
                      <span className="font-semibold text-emerald-300">
                        {UI_TEXT.whyItWorks[lang]}:{' '}
                      </span>
                      {step.insight[lang]}
                    </div>
                  </div>
                </div>

                {step.codingTip && (
                  <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/40 text-sky-100 text-sm sm:text-base flex items-start gap-3">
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
          className={`relative lg:col-span-7 p-5 sm:p-7 rounded-[28px] workbench-surface border border-slate-700/70 flex flex-col gap-4 ${
            shaking ? 'animate-shake' : ''
          }`}
        >
          <CelebrationBurst triggerKey={burstKey} />

          {/* Active Widget Stage */}
          <div className="py-3 px-2 sm:px-4 rounded-2xl bg-[#070d1d]/70 border border-slate-800/90 flex justify-center min-h-[260px] items-center">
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
                showTilt={status !== 'idle'}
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

            {step.type === 'number-line' && (
              <NumberLineWidget
                step={step}
                lang={lang}
                value={numberLineVal}
                onChange={(next) => {
                  setNumberLineVal(next);
                  if (status === 'wrong') setStatus('idle');
                }}
                disabled={status === 'correct'}
              />
            )}
          </div>
        </section>
      </div>

      {/* FIXED BOTTOM ACTION BAR — Check & Next ALWAYS visible on upright & landscape iPad! */}
      <div className="fixed bottom-0 left-0 right-0 z-30 backdrop-blur-xl bg-[#070d1d]/92 border-t border-slate-800/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {status !== 'correct' ? (
            <button
              type="button"
              onClick={() => resetStepState(stepIdx)}
              className="min-h-[48px] px-4 rounded-full bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-bold inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              {UI_TEXT.reset[lang]}
            </button>
          ) : (
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm sm:text-base">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span className="truncate">{UI_TEXT.correct[lang]}</span>
            </div>
          )}

          {status === 'correct' ? (
            <button
              type="button"
              onClick={handleNext}
              className="voxel-btn min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-pixel font-extrabold text-base shadow-[0_6px_22px_rgba(16,185,129,0.35)] inline-flex items-center gap-2 shrink-0"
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
              className="voxel-btn min-h-[48px] px-8 py-3 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-pixel font-extrabold text-base shadow-[0_6px_22px_rgba(56,189,248,0.35)] shrink-0"
            >
              {UI_TEXT.checkAnswer[lang]}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
