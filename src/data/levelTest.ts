import { BiText } from '../types';

export type SkillDomain =
  | 'multiplication'
  | 'geometry'
  | 'fractions'
  | 'algebra'
  | 'redstone'
  | 'coding';

export interface DiagnosticQuestion {
  id: string;
  domain: SkillDomain;
  domainLabel: BiText;
  prompt: BiText;
  codeSnippet?: string[];
  choices: { id: string; label: BiText }[];
  correctId: string;
  relatedQuestIds: string[];
}

export interface PlacementResult {
  score: number;
  total: number;
  level: 1 | 2 | 3;
  levelTitle: BiText;
  summary: BiText;
  prioritizeTimesTables: boolean;
  weakDomains: SkillDomain[];
  strongDomains: SkillDomain[];
  pathQuestIds: string[];
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'dq-mult',
    domain: 'multiplication',
    domainLabel: { sv: 'Multiplikationstabellen', en: 'Times Tables' },
    prompt: {
      sv: 'Du bygger 7 rader med 8 träblock i varje rad. Hur många block är 7 × 8?',
      en: 'You build 7 rows with 8 oak blocks in each row. How many blocks is 7 × 8?',
    },
    choices: [
      { id: '48', label: { sv: '48', en: '48' } },
      { id: '54', label: { sv: '54', en: '54' } },
      { id: '56', label: { sv: '56', en: '56' } },
      { id: '64', label: { sv: '64', en: '64' } },
    ],
    correctId: '56',
    relatedQuestIds: ['stack-master'],
  },
  {
    id: 'dq-geo',
    domain: 'geometry',
    domainLabel: { sv: 'Geometri & Koordinater', en: 'Geometry & Coordinates' },
    prompt: {
      sv: 'Din rektangulära bas är 4 block bred och 3 block hög. Hur lång är OMKRETSEN (staketet runt hela utsidan)?',
      en: 'Your rectangular base is 4 blocks wide and 3 blocks tall. What is the PERIMETER (fence around the outside)?',
    },
    choices: [
      { id: '12', label: { sv: '12 staket', en: '12 fence edges' } },
      { id: '14', label: { sv: '14 staket', en: '14 fence edges' } },
      { id: '7', label: { sv: '7 staket', en: '7 fence edges' } },
      { id: '16', label: { sv: '16 staket', en: '16 fence edges' } },
    ],
    correctId: '14',
    relatedQuestIds: ['base-builder', 'world-coords', 'mirror-angles'],
  },
  {
    id: 'dq-frac',
    domain: 'fractions',
    domainLabel: { sv: 'Bråk & Procent', en: 'Fractions & Percentages' },
    prompt: {
      sv: 'En skattkista har 12 platser och 3/4 av dem är fyllda med smaragder. Hur många smaragder finns i kistan?',
      en: 'A loot chest has 12 slots and 3/4 of them are filled with emeralds. How many emeralds are inside?',
    },
    choices: [
      { id: '6', label: { sv: '6 smaragder', en: '6 emeralds' } },
      { id: '8', label: { sv: '8 smaragder', en: '8 emeralds' } },
      { id: '9', label: { sv: '9 smaragder', en: '9 emeralds' } },
      { id: '10', label: { sv: '10 smaragder', en: '10 emeralds' } },
    ],
    correctId: '9',
    relatedQuestIds: ['chest-fractions', 'loot-probability'],
  },
  {
    id: 'dq-alg',
    domain: 'algebra',
    domainLabel: { sv: 'Ekvationer & Decimaltal', en: 'Equations & Decimals' },
    prompt: {
      sv: 'På bybons balansvåg gäller ekvationen 2x + 3 = 11. Vad är x värt?',
      en: 'On the villager’s balance scale, 2x + 3 = 11. What is the value of x?',
    },
    choices: [
      { id: '3', label: { sv: 'x = 3', en: 'x = 3' } },
      { id: '4', label: { sv: 'x = 4', en: 'x = 4' } },
      { id: '5', label: { sv: 'x = 5', en: 'x = 5' } },
      { id: '7', label: { sv: 'x = 7', en: 'x = 7' } },
    ],
    correctId: '4',
    relatedQuestIds: ['trading-scale', 'speedrun-decimals'],
  },
  {
    id: 'dq-redstone',
    domain: 'redstone',
    domainLabel: { sv: 'Binärt & Mönster', en: 'Binary & Patterns' },
    prompt: {
      sv: 'Titta på mönstret: 2, 5, 8, 11, ... Vilket tal kommer härnäst?',
      en: 'Look at the pattern: 2, 5, 8, 11, ... What number comes next?',
    },
    choices: [
      { id: '13', label: { sv: '13', en: '13' } },
      { id: '14', label: { sv: '14', en: '14' } },
      { id: '15', label: { sv: '15', en: '15' } },
      { id: '16', label: { sv: '16', en: '16' } },
    ],
    correctId: '14',
    relatedQuestIds: ['redstone-logic', 'pattern-crafter'],
  },
  {
    id: 'dq-code',
    domain: 'coding',
    domainLabel: { sv: 'Kodning & Loopar', en: 'Coding & Loops' },
    prompt: {
      sv: 'Vad är hp värt när den här lilla spelkoden har kört klart?',
      en: 'What is hp equal to after this mini game script finishes?',
    },
    codeSnippet: [
      'let hp = 20;',
      'for (let i = 0; i < 3; i++) {',
      '  hp = hp - 4;',
      '}',
    ],
    choices: [
      { id: '8', label: { sv: '8 HP', en: '8 HP' } },
      { id: '12', label: { sv: '12 HP', en: '12 HP' } },
      { id: '16', label: { sv: '16 HP', en: '16 HP' } },
      { id: '4', label: { sv: '4 HP', en: '4 HP' } },
    ],
    correctId: '8',
    relatedQuestIds: ['agent-coder', 'if-else-crafter', 'variable-lab'],
  },
];

export function buildPlacementResult(
  answers: Record<string, string>
): PlacementResult {
  const weakDomains: SkillDomain[] = [];
  const strongDomains: SkillDomain[] = [];
  const priorityQuests: string[] = [];

  for (const q of DIAGNOSTIC_QUESTIONS) {
    const isRight = answers[q.id] === q.correctId;
    if (isRight) {
      strongDomains.push(q.domain);
    } else {
      weakDomains.push(q.domain);
      for (const qId of q.relatedQuestIds) {
        if (!priorityQuests.includes(qId)) priorityQuests.push(qId);
      }
    }
  }

  const score = strongDomains.length;
  const total = DIAGNOSTIC_QUESTIONS.length;
  const prioritizeTimesTables = weakDomains.includes('multiplication');

  let level: 1 | 2 | 3 = 1;
  let levelTitle: BiText;
  let summary: BiText;
  let defaultProgression: string[];

  if (score <= 2) {
    level = 1;
    levelTitle = { sv: 'Nivå 1: Grundbyggare', en: 'Level 1: Base Builder' };
    summary = {
      sv: 'Vi börjar med en stabil grund i multiplikation, geometri och bråk — sedan låser vi upp redstone och kodning!',
      en: 'We’ll build a rock-solid foundation in multiplication, geometry, and fractions — then unlock redstone & coding!',
    };
    defaultProgression = [
      'base-builder',
      'chest-fractions',
      'stack-master',
      'world-coords',
      'trading-scale',
      'agent-coder',
    ];
  } else if (score <= 4) {
    level = 2;
    levelTitle = { sv: 'Nivå 2: Redstone-spanare', en: 'Level 2: Redstone Scout' };
    summary = {
      sv: 'Bra koll! Vi fokuserar först på de områden du vill vässa, och tar sedan sikte på ekvationer, redstone och kodning!',
      en: 'Strong start! We’ll sharpen the exact spots you missed first, then dive into equations, redstone, and coding!',
    };
    defaultProgression = [
      'trading-scale',
      'redstone-logic',
      'speedrun-decimals',
      'agent-coder',
      'if-else-crafter',
      'pattern-crafter',
    ];
  } else {
    level = 3;
    levelTitle = {
      sv: 'Nivå 3: Mästerkodare (Åk 6 upplåst!)',
      en: 'Level 3: Master Coder (Grade 6 Unlocked!)',
    };
    summary = {
      sv: 'Grymt jobbat! Du klarade nivåtestet och har låst upp Årskurs 6-utmaningarna — avancerad algebra, procentrabatt, skala, vinkelsumma och funktioner!',
      en: 'Awesome work! You passed the level test and unlocked Grade 6 Challenges — advanced algebra, % discounts, map scale, triangle angles, and functions!',
    };
    defaultProgression = [
      'grade6-algebra',
      'grade6-percent-scale',
      'grade6-angles-procode',
      'agent-coder',
      'if-else-crafter',
      'variable-lab',
    ];
  }

  // Combine missed-topic quests first, then fill up to 5–6 quests from level progression
  const pathQuestIds = [...priorityQuests];
  for (const qId of defaultProgression) {
    if (!pathQuestIds.includes(qId)) pathQuestIds.push(qId);
  }

  return {
    score,
    total,
    level,
    levelTitle,
    summary,
    prioritizeTimesTables,
    weakDomains,
    strongDomains,
    pathQuestIds: pathQuestIds.slice(0, 6),
  };
}
