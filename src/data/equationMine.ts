import { BiText } from '../types';

export interface MineProblem {
  id: string;
  equationLines: string[]; // 1 line for single equation, 2 lines for systems!
  askVariable: 'x';
  answer: number;
  hint: BiText;
  solutionSteps: BiText;
}

export interface MineUnit {
  id: number; // 1..7
  title: BiText;
  example: string;
  lessonTitle: BiText;
  lessonSteps: BiText[];
  workedExample: {
    equation: string;
    steps: BiText[];
  };
}

export const MINE_UNITS: MineUnit[] = [
  {
    id: 1,
    title: { sv: 'Nivå 1: Addition (x + a = b)', en: 'Unit 1: Addition (x + a = b)' },
    example: 'x + 7 = 19',
    lessonTitle: { sv: 'Gör motsatsen: minus!', en: 'Do the Opposite: Subtract!' },
    lessonSteps: [
      {
        sv: 'Målet är att få x helt ensamt på ena sidan av likhetstecknet (=).',
        en: 'Your goal is to get x all alone on one side of the equals sign (=).',
      },
      {
        sv: 'När något ADDERAS till x (som + 7), subtraherar vi 7 från BÅDA sidor!',
        en: 'When something is ADDED to x (like + 7), subtract 7 from BOTH sides!',
      },
    ],
    workedExample: {
      equation: 'x + 7 = 19',
      steps: [
        { sv: 'Ta bort 7 från båda sidor: x = 19 − 7', en: 'Subtract 7 from both sides: x = 19 − 7' },
        { sv: 'Svar: x = 12 (Kolla: 12 + 7 = 19 ✓)', en: 'Answer: x = 12 (Check: 12 + 7 = 19 ✓)' },
      ],
    },
  },
  {
    id: 2,
    title: { sv: 'Nivå 2: Subtraktion (x − a = b)', en: 'Unit 2: Subtraction (x − a = b)' },
    example: 'x − 6 = 14',
    lessonTitle: { sv: 'Gör motsatsen: plus!', en: 'Do the Opposite: Add!' },
    lessonSteps: [
      {
        sv: 'När något DRAS BORT från x (som − 6), gör vi motsatsen: lägg till 6 på BÅDA sidor!',
        en: 'When something is SUBTRACTED from x (like − 6), do the opposite: add 6 to BOTH sides!',
      },
    ],
    workedExample: {
      equation: 'x − 6 = 14',
      steps: [
        { sv: 'Lägg till 6 på båda sidor: x = 14 + 6', en: 'Add 6 to both sides: x = 14 + 6' },
        { sv: 'Svar: x = 20 (Kolla: 20 − 6 = 14 ✓)', en: 'Answer: x = 20 (Check: 20 − 6 = 14 ✓)' },
      ],
    },
  },
  {
    id: 3,
    title: { sv: 'Nivå 3: Multiplikation (ax = b)', en: 'Unit 3: Multiplication (ax = b)' },
    example: '4x = 28',
    lessonTitle: { sv: 'Gör motsatsen: division!', en: 'Do the Opposite: Divide!' },
    lessonSteps: [
      {
        sv: '4x betyder "4 gånger x". För att få 1 ensamt x delar vi BÅDA sidor med 4!',
        en: '4x means "4 times x". To get a single x, divide BOTH sides by 4!',
      },
    ],
    workedExample: {
      equation: '4x = 28',
      steps: [
        { sv: 'Dela båda sidor med 4: x = 28 ÷ 4', en: 'Divide both sides by 4: x = 28 ÷ 4' },
        { sv: 'Svar: x = 7 (Kolla: 4 × 7 = 28 ✓)', en: 'Answer: x = 7 (Check: 4 × 7 = 28 ✓)' },
      ],
    },
  },
  {
    id: 4,
    title: { sv: 'Nivå 4: Två steg med plus (ax + b = c)', en: 'Unit 4: Two-Step Add (ax + b = c)' },
    example: '3x + 5 = 26',
    lessonTitle: { sv: 'Packa upp baklänges!', en: 'Unwrap in Reverse!' },
    lessonSteps: [
      {
        sv: 'Steg 1: Ta bort det lösa talet (+ 5) från båda sidor först.',
        en: 'Step 1: Remove the loose number (+ 5) from both sides first.',
      },
      {
        sv: 'Steg 2: Dela sedan med talet framför x.',
        en: 'Step 2: Then divide by the number in front of x.',
      },
    ],
    workedExample: {
      equation: '3x + 5 = 26',
      steps: [
        { sv: 'Ta bort 5: 3x = 21', en: 'Subtract 5: 3x = 21' },
        { sv: 'Dela med 3: x = 7 (Kolla: 3 × 7 + 5 = 26 ✓)', en: 'Divide by 3: x = 7 (Check: 3 × 7 + 5 = 26 ✓)' },
      ],
    },
  },
  {
    id: 5,
    title: { sv: 'Nivå 5: Två steg med minus (ax − b = c)', en: 'Unit 5: Two-Step Subtract (ax − b = c)' },
    example: '4x − 7 = 21',
    lessonTitle: { sv: 'Addera först, dela sen!', en: 'Add First, Divide Second!' },
    lessonSteps: [
      {
        sv: 'Steg 1: Lägg till det som dras bort (− 7) på båda sidor.',
        en: 'Step 1: Add the subtracted number (− 7) to both sides.',
      },
      {
        sv: 'Steg 2: Dela med talet framför x.',
        en: 'Step 2: Divide by the number in front of x.',
      },
    ],
    workedExample: {
      equation: '4x − 7 = 21',
      steps: [
        { sv: 'Lägg till 7: 4x = 28', en: 'Add 7: 4x = 28' },
        { sv: 'Dela med 4: x = 7 (Kolla: 4 × 7 − 7 = 21 ✓)', en: 'Divide by 4: x = 7 (Check: 4 × 7 − 7 = 21 ✓)' },
      ],
    },
  },
  {
    id: 6,
    title: { sv: 'Nivå 6: x på båda sidor (ax + b = cx + d)', en: 'Unit 6: x on Both Sides' },
    example: '3x + 4 = x + 16',
    lessonTitle: { sv: 'Samla alla x på en sida!', en: 'Collect All x on One Side!' },
    lessonSteps: [
      {
        sv: 'Steg 1: Ta bort det mindre antalet x från BÅDA sidor.',
        en: 'Step 1: Subtract the smaller x-term from BOTH sides.',
      },
      {
        sv: 'Steg 2: Lös den enkla tvåstegsekvationen som blir kvar!',
        en: 'Step 2: Solve the simple two-step equation that remains!',
      },
    ],
    workedExample: {
      equation: '3x + 4 = x + 16',
      steps: [
        { sv: 'Ta bort 1x från båda sidor: 2x + 4 = 16', en: 'Subtract 1x from both sides: 2x + 4 = 16' },
        { sv: 'Ta bort 4: 2x = 12 → Dela med 2: x = 6 ✓', en: 'Subtract 4: 2x = 12 → Divide by 2: x = 6 ✓' },
      ],
    },
  },
  {
    id: 7,
    title: { sv: 'Nivå 7: Två okända (x och y)', en: 'Unit 7: Two Unknowns (x & y)' },
    example: 'x + y = 14,  x − y = 4',
    lessonTitle: { sv: 'Lägg ihop båda ekvationerna!', en: 'Add Both Equations Together!' },
    lessonSteps: [
      {
        sv: 'När du har x + y och x − y kan du ADDERA båda ekvationerna: +y och −y tar ut varandra!',
        en: 'When you have x + y and x − y, ADD both equations together: +y and −y cancel each other out!',
      },
      {
        sv: 'Kvar blir 2x = summan → dela med 2 för att få x!',
        en: 'That leaves 2x = the sum → divide by 2 to get x!',
      },
    ],
    workedExample: {
      equation: 'x + y = 14  &  x − y = 4',
      steps: [
        { sv: 'Addera raderna: (x + x) + (y − y) = 14 + 4 → 2x = 18', en: 'Add the lines: (x + x) + (y − y) = 14 + 4 → 2x = 18' },
        { sv: 'Dela med 2: x = 9 (och y = 5, kolla: 9+5=14, 9−5=4 ✓)', en: 'Divide by 2: x = 9 (and y = 5, check: 9+5=14, 9−5=4 ✓)' },
      ],
    },
  },
];

function rInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateMineProblem(
  unitId: number,
  deepScale = 1
): MineProblem {
  const uid = `mine-${unitId}-${Date.now()}-${Math.random()}`;
  const mult = Math.max(1, deepScale);

  if (unitId === 1) {
    const x = rInt(3 * mult, 18 * mult);
    const a = rInt(4 * mult, 15 * mult);
    const b = x + a;
    return {
      id: uid,
      equationLines: [`x + ${a} = ${b}`],
      askVariable: 'x',
      answer: x,
      hint: {
        sv: `Ta bort ${a} från båda sidor: ${b} − ${a}`,
        en: `Subtract ${a} from both sides: ${b} − ${a}`,
      },
      solutionSteps: {
        sv: `x = ${b} − ${a} = ${x}`,
        en: `x = ${b} − ${a} = ${x}`,
      },
    };
  }

  if (unitId === 2) {
    const a = rInt(4 * mult, 16 * mult);
    const b = rInt(5 * mult, 20 * mult);
    const x = a + b;
    return {
      id: uid,
      equationLines: [`x − ${a} = ${b}`],
      askVariable: 'x',
      answer: x,
      hint: {
        sv: `Lägg till ${a} på båda sidor: ${b} + ${a}`,
        en: `Add ${a} to both sides: ${b} + ${a}`,
      },
      solutionSteps: {
        sv: `x = ${b} + ${a} = ${x}`,
        en: `x = ${b} + ${a} = ${x}`,
      },
    };
  }

  if (unitId === 3) {
    const a = rInt(2, 9 + Math.min(4, mult));
    const x = rInt(3, 12 * mult);
    const b = a * x;
    return {
      id: uid,
      equationLines: [`${a}x = ${b}`],
      askVariable: 'x',
      answer: x,
      hint: {
        sv: `Dela båda sidor med ${a}: ${b} ÷ ${a}`,
        en: `Divide both sides by ${a}: ${b} ÷ ${a}`,
      },
      solutionSteps: {
        sv: `x = ${b} ÷ ${a} = ${x}`,
        en: `x = ${b} ÷ ${a} = ${x}`,
      },
    };
  }

  if (unitId === 4) {
    const a = rInt(2, 6 + Math.min(3, mult));
    const x = rInt(2, 10 * mult);
    const b = rInt(3, 15 * mult);
    const c = a * x + b;
    return {
      id: uid,
      equationLines: [`${a}x + ${b} = ${c}`],
      askVariable: 'x',
      answer: x,
      hint: {
        sv: `Steg 1: ${c} − ${b} = ${c - b}. Steg 2: dela med ${a}.`,
        en: `Step 1: ${c} − ${b} = ${c - b}. Step 2: divide by ${a}.`,
      },
      solutionSteps: {
        sv: `${a}x = ${c - b} → x = ${x}`,
        en: `${a}x = ${c - b} → x = ${x}`,
      },
    };
  }

  if (unitId === 5) {
    const a = rInt(2, 6 + Math.min(3, mult));
    const x = rInt(3, 10 * mult);
    const b = rInt(3, 14 * mult);
    const c = a * x - b;
    return {
      id: uid,
      equationLines: [`${a}x − ${b} = ${c}`],
      askVariable: 'x',
      answer: x,
      hint: {
        sv: `Steg 1: ${c} + ${b} = ${c + b}. Steg 2: dela med ${a}.`,
        en: `Step 1: ${c} + ${b} = ${c + b}. Step 2: divide by ${a}.`,
      },
      solutionSteps: {
        sv: `${a}x = ${c + b} → x = ${x}`,
        en: `${a}x = ${c + b} → x = ${x}`,
      },
    };
  }

  if (unitId === 6) {
    const c = rInt(1, 3 + Math.min(2, mult));
    const diffCoeff = rInt(2, 4);
    const a = c + diffCoeff;
    const x = rInt(2, 9 * mult);
    const b = rInt(2, 12 * mult);
    const d = diffCoeff * x + b;
    const rightX = c === 1 ? 'x' : `${c}x`;
    return {
      id: uid,
      equationLines: [`${a}x + ${b} = ${rightX} + ${d}`],
      askVariable: 'x',
      answer: x,
      hint: {
        sv: `Ta bort ${rightX} från båda sidor → ${diffCoeff}x + ${b} = ${d}. Ta sedan bort ${b} och dela med ${diffCoeff}!`,
        en: `Subtract ${rightX} from both sides → ${diffCoeff}x + ${b} = ${d}. Then subtract ${b} and divide by ${diffCoeff}!`,
      },
      solutionSteps: {
        sv: `${diffCoeff}x = ${d - b} → x = ${x}`,
        en: `${diffCoeff}x = ${d - b} → x = ${x}`,
      },
    };
  }

  // Unit 7: Two unknowns (x + y = sum, x - y = diff) -> find x
  const y = rInt(2, 8 * mult);
  const diff = rInt(2, 8 * mult);
  const x = y + diff;
  const sum = x + y;
  return {
    id: uid,
    equationLines: [`x + y = ${sum}`, `x − y = ${diff}`],
    askVariable: 'x',
    answer: x,
    hint: {
      sv: `Addera båda raderna så y försvinner: 2x = ${sum} + ${diff} = ${sum + diff}. Dela sedan med 2!`,
      en: `Add both equations so y cancels: 2x = ${sum} + ${diff} = ${sum + diff}. Then divide by 2!`,
    },
    solutionSteps: {
      sv: `2x = ${sum + diff} → x = ${x} (och y = ${y})`,
      en: `2x = ${sum + diff} → x = ${x} (and y = ${y})`,
    },
  };
}

export function generateDeepMineProblem(depthLevel: number): MineProblem {
  // Depth scales from 1 upward: picks units 4..7 with larger numbers!
  const unitPick = rInt(4, 7);
  const scale = depthLevel >= 8 ? 3 : depthLevel >= 4 ? 2 : 1;
  return generateMineProblem(unitPick, scale);
}
