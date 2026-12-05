export type Lang = 'sv' | 'en';

export interface BiText {
  sv: string;
  en: string;
}

export interface VocabPair {
  sv: string;
  en: string;
}

export type BlockTheme =
  | 'emerald'
  | 'amber'
  | 'sky'
  | 'violet'
  | 'rose'
  | 'orange'
  | 'teal'
  | 'indigo'
  | 'lime'
  | 'fuchsia';

export interface GridBuilderStep {
  id: string;
  type: 'grid-builder';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  rows: number;
  cols: number;
  initialCells?: [number, number][];
  targetArea?: number;
  targetPerimeter?: number;
  requireConnected?: boolean;
  blockStyle: 'grass' | 'oak' | 'diamond' | 'stone';
}

export interface ChestFractionStep {
  id: string;
  type: 'chest-fraction';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  totalSlots: number;
  cols: number;
  targetFilled: number;
  fractionLabel: string;
  itemType: 'emerald' | 'diamond' | 'gold' | 'redstone';
}

export interface CoordExplorerStep {
  id: string;
  type: 'coord-explorer';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  gridSize: number;
  startPos: [number, number];
  targetPos: [number, number];
  obstacles?: [number, number][];
  mode: 'click-target' | 'step-buttons';
  showTargetHint?: boolean;
}

export interface BalanceScaleStep {
  id: string;
  type: 'balance-scale';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  leftX: number;
  leftConst: number;
  rightConst: number;
  solution: number;
  minGuess: number;
  maxGuess: number;
}

export interface RedstoneBinaryStep {
  id: string;
  type: 'redstone-binary';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  mode: 'binary' | 'gate';
  // For binary mode: bit weights e.g. [8, 4, 2, 1] and target decimal number
  bitWeights?: number[];
  targetNumber?: number;
  // For gate mode: gate type and whether output door should be ON (true) or OFF (false)
  gateType?: 'AND' | 'OR' | 'XOR';
  requireNotAllOn?: boolean;
  targetOutput?: boolean;
}

export interface StackMathStep {
  id: string;
  type: 'stack-math';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  stackSize: number; // e.g., 16 or 64
  totalTarget: number; // e.g., 70
  expectedStacks: number; // e.g., 4
  expectedRemainder: number; // e.g., 6
  itemLabel: BiText;
  itemStyle: 'iron' | 'oak' | 'pearl' | 'torch';
}

export interface SymmetryAngleStep {
  id: string;
  type: 'symmetry-angle';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  mode: 'symmetry' | 'angle';
  rows?: number;
  halfCols?: number;
  leftPattern?: [number, number][];
  targetAngle?: number;
  angleStep?: number;
}

export interface LootProbabilityStep {
  id: string;
  type: 'loot-probability';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  mode: 'loot-chance' | 'average-towers';
  // loot-chance mode: adjust rare items out of totalSlots to hit targetRare
  totalSlots?: number;
  targetRare?: number;
  targetLabel?: string;
  // average-towers mode: given daily loot array, pick the true average (mean)
  towers?: number[];
  targetAverage?: number;
  minAvg?: number;
  maxAvg?: number;
}

export interface SpeedrunDecimalStep {
  id: string;
  type: 'speedrun-decimal';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  mode: 'potion-decimal' | 'minecart-speed';
  // potion-decimal mode: build decimal using whole (1) and tenths (0.1)
  targetWhole?: number;
  targetTenths?: number;
  // minecart-speed mode: speed (blocks/sec) * time (sec) = targetDistance
  speed?: number;
  targetDistance?: number;
  expectedTime?: number;
  maxTime?: number;
}

export interface PatternLoopStep {
  id: string;
  type: 'pattern-loop';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  mode: 'next-number' | 'loop-rule';
  // next-number mode: given sequence, choose next number
  sequence?: number[];
  answer?: number;
  choices?: number[];
  // loop-rule mode: configure start and step to match targetSequence
  targetSequence?: number[];
  expectedStart?: number;
  expectedStep?: number;
}

export type BotCommand = 'FWD' | 'LEFT' | 'RIGHT' | 'FWD_2' | 'FWD_3' | 'FWD_4';
export type BotDir = 0 | 1 | 2 | 3; // 0=East, 1=South, 2=West, 3=North

export interface CodeBotStep {
  id: string;
  type: 'code-bot';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  rows: number;
  cols: number;
  startPos: [number, number];
  startDir: BotDir;
  targetPos: [number, number];
  lava?: [number, number][];
  allowedCommands: BotCommand[];
  maxBlocks: number;
}

export interface CodeLogicStep {
  id: string;
  type: 'code-logic';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  conceptCard?: {
    title: BiText;
    bullets: BiText[];
  };
  codeLines: string[];
  questionLabel: BiText;
  choices: { id: string; label: BiText }[];
  correctChoiceId: string;
}

export interface NumberLineStep {
  id: string;
  type: 'number-line';
  title: BiText;
  prompt: BiText;
  hint: BiText;
  insight: BiText;
  codingTip?: BiText;
  min: number;
  max: number;
  startValue: number;
  targetValue: number;
  unit: string; // e.g. "°C" or "Y"
}

export type LessonStep =
  | GridBuilderStep
  | ChestFractionStep
  | CoordExplorerStep
  | BalanceScaleStep
  | RedstoneBinaryStep
  | StackMathStep
  | SymmetryAngleStep
  | LootProbabilityStep
  | SpeedrunDecimalStep
  | PatternLoopStep
  | CodeBotStep
  | CodeLogicStep
  | NumberLineStep;

export interface Quest {
  id: string;
  theme: BlockTheme;
  icon:
    | 'pickaxe'
    | 'chest'
    | 'compass'
    | 'scale'
    | 'zap'
    | 'layers'
    | 'mirror'
    | 'dice'
    | 'gauge'
    | 'repeat'
    | 'bot'
    | 'terminal'
    | 'cpu'
    | 'thermometer'
    | 'table'
    | 'cube'
    | 'skull';
  title: BiText;
  subtitle: BiText;
  lgrTag: BiText;
  codingBridge: BiText;
  vocab: VocabPair[];
  emeraldReward: number;
  steps: LessonStep[];
}
