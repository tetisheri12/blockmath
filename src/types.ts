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
  | 'teal';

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
  // Symmetry mode: leftHalf cells on a rows x (halfCols*2) grid
  rows?: number;
  halfCols?: number;
  leftPattern?: [number, number][]; // [row, col] where col in 0..halfCols-1
  // Angle mode: rotate aim to targetAngle (in degrees, step 15)
  targetAngle?: number;
  angleStep?: number;
}

export type LessonStep =
  | GridBuilderStep
  | ChestFractionStep
  | CoordExplorerStep
  | BalanceScaleStep
  | RedstoneBinaryStep
  | StackMathStep
  | SymmetryAngleStep;

export interface Quest {
  id: string;
  theme: BlockTheme;
  icon: 'pickaxe' | 'chest' | 'compass' | 'scale' | 'zap' | 'layers' | 'mirror';
  title: BiText;
  subtitle: BiText;
  lgrTag: BiText;
  codingBridge: BiText;
  vocab: VocabPair[];
  emeraldReward: number;
  steps: LessonStep[];
}
