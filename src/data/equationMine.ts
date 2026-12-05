import { BiText as Bilingual, Lang } from '../types';

export type LessonVisualType =
  | 'scale'
  | 'groups'
  | 'story'
  | 'numberline'
  | 'chests';

export interface ScaleState {
  leftX: number;
  leftConst: number;
  rightX: number;
  rightConst: number;
}

export interface GroupsState {
  groups: number;
  innerExpr: string; // e.g. "x − 2"
  total: number;
  splitDone?: boolean;
}

export interface NumberLineState {
  from: number;
  to: number;
  min: number;
  max: number;
  label: string;
}

export interface ChestsState {
  eq1: string;
  eq2: string;
  combined?: string;
  xFound?: number;
  yFound?: number;
}

export interface LessonChoice {
  id: string;
  label: Bilingual;
  isCorrect: boolean;
  wrongHint: Bilingual;
}

export interface LessonScreen {
  id: string;
  title: Bilingual;
  prompt: Bilingual;
  equationDisplay: string;
  afterEquationDisplay: string;
  visualType: LessonVisualType;
  scaleBefore?: ScaleState;
  scaleAfter?: ScaleState;
  groupsBefore?: GroupsState;
  groupsAfter?: GroupsState;
  storyText?: Bilingual;
  numberLineBefore?: NumberLineState;
  numberLineAfter?: NumberLineState;
  chestsBefore?: ChestsState;
  chestsAfter?: ChestsState;
  choices: LessonChoice[];
  afterNote: Bilingual;
}

export interface MineUnit {
  id: number; // 1..7
  title: Bilingual;
  example: string;
  exampleAnswer: Bilingual;
  visualLabel: Bilingual;
  emeraldReward: number;
  diamondReward: number;
  lessonScreens: LessonScreen[];
}

export interface SideCheckResult {
  isCorrect: boolean;
  feedback: Bilingual;
}

export interface MineProblem {
  id: string;
  unitId: number;
  /** Story text for Unit 5 word problems (optional) */
  story?: Bilingual;
  /** Main equation line(s) displayed to the learner */
  equationLines: string[];
  /** Whether this problem requires both x and y inputs (Unit 7) */
  twoUnknowns: boolean;
  answerX: number;
  answerY?: number;
  /** Shown on 2nd wrong try in Practice (does NOT give away the final answer) */
  firstStepHint: Bilingual;
  /** Shown on 3rd wrong try in Practice (full worked solution) */
  fullSolution: Bilingual;
  /** Evaluates the learner's typed value(s) on each side / both equations */
  checkValues: (guessX: number, guessY?: number) => SideCheckResult;
}

export const PRACTICE_TARGET = 6;
export const CHECKPOINT_TOTAL = 5;
export const CHECKPOINT_PASS = 4;
export const DEEP_MINE_STEP = 5;

export const MINE_UNITS: MineUnit[] = [
  {
    id: 1,
    title: { sv: 'Ett steg', en: 'One step' },
    example: 'x + 7 = 19',
    exampleAnswer: { sv: '12', en: '12' },
    visualLabel: { sv: 'Balansvåg', en: 'Balance scale' },
    emeraldReward: 40,
    diamondReward: 20,
    lessonScreens: [
      {
        id: 'u1-s1',
        title: { sv: 'Håll vågen i balans', en: 'Keep the scale balanced' },
        prompt: {
          sv: 'Vågen visar x + 7 = 19. Gör samma sak på båda sidor så att x blir ensamt!',
          en: 'The scale shows x + 7 = 19. Do the same thing to both sides so x is alone!',
        },
        equationDisplay: 'x + 7 = 19',
        afterEquationDisplay: 'x = 12',
        visualType: 'scale',
        scaleBefore: { leftX: 1, leftConst: 7, rightX: 0, rightConst: 19 },
        scaleAfter: { leftX: 1, leftConst: 0, rightX: 0, rightConst: 12 },
        choices: [
          {
            id: 'sub7',
            label: { sv: 'Ta bort 7 från båda sidor (− 7)', en: 'Subtract 7 from both sides (− 7)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'add7',
            label: { sv: 'Lägg till 7 på båda sidor (+ 7)', en: 'Add 7 to both sides (+ 7)' },
            isCorrect: false,
            wrongHint: {
              sv: 'Om vi lägger till 7 blir vänster sida x + 14. Vi vill få bort +7!',
              en: 'Adding 7 makes the left side x + 14. We want to remove +7!',
            },
          },
          {
            id: 'div7',
            label: { sv: 'Dela båda sidor med 7 (÷ 7)', en: 'Divide both sides by 7 (÷ 7)' },
            isCorrect: false,
            wrongHint: {
              sv: '7 är adderat (+ 7), inte multiplicerat. Motsatsen till + är −.',
              en: '7 is added (+ 7), not multiplied. The opposite of + is −.',
            },
          },
        ],
        afterNote: {
          sv: 'Snyggt! 19 − 7 = 12, så x = 12.',
          en: 'Nice! 19 − 7 = 12, so x = 12.',
        },
      },
      {
        id: 'u1-s2',
        title: { sv: 'Motsatsen till minus', en: 'The opposite of minus' },
        prompt: {
          sv: 'Nu har vi x − 5 = 11. Vad gör vi på båda sidor för att få x ensamt?',
          en: 'Now we have x − 5 = 11. What do we do to both sides to get x alone?',
        },
        equationDisplay: 'x − 5 = 11',
        afterEquationDisplay: 'x = 16',
        visualType: 'scale',
        scaleBefore: { leftX: 1, leftConst: -5, rightX: 0, rightConst: 11 },
        scaleAfter: { leftX: 1, leftConst: 0, rightX: 0, rightConst: 16 },
        choices: [
          {
            id: 'add5',
            label: { sv: 'Lägg till 5 på båda sidor (+ 5)', en: 'Add 5 to both sides (+ 5)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'sub5',
            label: { sv: 'Ta bort 5 från båda sidor (− 5)', en: 'Subtract 5 from both sides (− 5)' },
            isCorrect: false,
            wrongHint: {
              sv: 'x − 5 − 5 blir x − 10. Motsatsen till − 5 är + 5.',
              en: 'x − 5 − 5 gives x − 10. The opposite of − 5 is + 5.',
            },
          },
        ],
        afterNote: {
          sv: '−5 och +5 tar ut varandra! 11 + 5 = 16, så x = 16.',
          en: '−5 and +5 cancel out! 11 + 5 = 16, so x = 16.',
        },
      },
      {
        id: 'u1-s3',
        title: { sv: 'Flera x på vågen', en: 'Several x’s on the scale' },
        prompt: {
          sv: 'Vågen visar 4x = 24 (fyra lika tunga x-kistor väger 24). Hur hittar vi EN x-kista?',
          en: 'The scale shows 4x = 24 (four equal x-chests weigh 24). How do we find ONE x-chest?',
        },
        equationDisplay: '4x = 24',
        afterEquationDisplay: 'x = 6',
        visualType: 'scale',
        scaleBefore: { leftX: 4, leftConst: 0, rightX: 0, rightConst: 24 },
        scaleAfter: { leftX: 1, leftConst: 0, rightX: 0, rightConst: 6 },
        choices: [
          {
            id: 'div4',
            label: { sv: 'Dela båda sidor med 4 (÷ 4)', en: 'Divide both sides by 4 (÷ 4)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'sub4',
            label: { sv: 'Ta bort 4 från båda sidor (− 4)', en: 'Subtract 4 from both sides (− 4)' },
            isCorrect: false,
            wrongHint: {
              sv: '4x betyder 4 gånger x, inte x + 4. Dela istället i 4 lika delar!',
              en: '4x means 4 times x, not x + 4. Divide into 4 equal parts instead!',
            },
          },
        ],
        afterNote: {
          sv: '24 ÷ 4 = 6, så varje x-kista väger 6!',
          en: '24 ÷ 4 = 6, so each x-chest weighs 6!',
        },
      },
    ],
  },
  {
    id: 2,
    title: { sv: 'Två steg', en: 'Two steps' },
    example: '3x + 5 = 26',
    exampleAnswer: { sv: '7', en: '7' },
    visualLabel: { sv: 'Balansvåg', en: 'Balance scale' },
    emeraldReward: 50,
    diamondReward: 25,
    lessonScreens: [
      {
        id: 'u2-s1',
        title: { sv: 'Steg 1: Ta bort lösa block först', en: 'Step 1: Remove loose blocks first' },
        prompt: {
          sv: 'Vi har 3x + 5 = 26. Vad är smartast att ta bort först från båda sidor?',
          en: 'We have 3x + 5 = 26. What should we remove first from both sides?',
        },
        equationDisplay: '3x + 5 = 26',
        afterEquationDisplay: '3x = 21',
        visualType: 'scale',
        scaleBefore: { leftX: 3, leftConst: 5, rightX: 0, rightConst: 26 },
        scaleAfter: { leftX: 3, leftConst: 0, rightX: 0, rightConst: 21 },
        choices: [
          {
            id: 'sub5',
            label: { sv: 'Ta bort 5 från båda sidor (− 5)', en: 'Subtract 5 from both sides (− 5)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'div3',
            label: { sv: 'Dela med 3 direkt (÷ 3)', en: 'Divide by 3 right away (÷ 3)' },
            isCorrect: false,
            wrongHint: {
              sv: '5 är svårt att dela med 3. Ta bort +5 först så blir talen jämna!',
              en: '5 does not divide evenly by 3. Remove +5 first to keep whole numbers!',
            },
          },
        ],
        afterNote: {
          sv: 'Perfekt! 26 − 5 = 21, så vågen visar 3x = 21.',
          en: 'Perfect! 26 − 5 = 21, so the scale shows 3x = 21.',
        },
      },
      {
        id: 'u2-s2',
        title: { sv: 'Steg 2: Dela för att få ett x', en: 'Step 2: Divide to get one x' },
        prompt: {
          sv: 'Nu har vi 3x = 21. Hur får vi fram vad ett enda x är?',
          en: 'Now we have 3x = 21. How do we find a single x?',
        },
        equationDisplay: '3x = 21',
        afterEquationDisplay: 'x = 7',
        visualType: 'scale',
        scaleBefore: { leftX: 3, leftConst: 0, rightX: 0, rightConst: 21 },
        scaleAfter: { leftX: 1, leftConst: 0, rightX: 0, rightConst: 7 },
        choices: [
          {
            id: 'div3',
            label: { sv: 'Dela båda sidor med 3 (÷ 3)', en: 'Divide both sides by 3 (÷ 3)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'sub3',
            label: { sv: 'Ta bort 3 från båda sidor (− 3)', en: 'Subtract 3 from both sides (− 3)' },
            isCorrect: false,
            wrongHint: {
              sv: 'Det står 3 gånger x. För att få ett x delar vi med 3.',
              en: 'It says 3 times x. To get one x, divide by 3.',
            },
          },
        ],
        afterNote: {
          sv: '21 ÷ 3 = 7! Kolla: 3 · 7 + 5 = 21 + 5 = 26.',
          en: '21 ÷ 3 = 7! Check: 3 · 7 + 5 = 21 + 5 = 26.',
        },
      },
      {
        id: 'u2-s3',
        title: { sv: 'Två steg med minus', en: 'Two steps with minus' },
        prompt: {
          sv: 'Vad gör du först i 4x − 6 = 18?',
          en: 'What do you do first in 4x − 6 = 18?',
        },
        equationDisplay: '4x − 6 = 18',
        afterEquationDisplay: '4x = 24  →  x = 6',
        visualType: 'scale',
        scaleBefore: { leftX: 4, leftConst: -6, rightX: 0, rightConst: 18 },
        scaleAfter: { leftX: 4, leftConst: 0, rightX: 0, rightConst: 24 },
        choices: [
          {
            id: 'add6',
            label: { sv: 'Lägg till 6 på båda sidor (+ 6)', en: 'Add 6 to both sides (+ 6)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'sub6',
            label: { sv: 'Ta bort 6 från båda sidor (− 6)', en: 'Subtract 6 from both sides (− 6)' },
            isCorrect: false,
            wrongHint: {
              sv: 'Det står − 6 på vänster sida. För att få bort − 6 lägger vi till 6!',
              en: 'There is − 6 on the left. To cancel − 6, add 6!',
            },
          },
        ],
        afterNote: {
          sv: '4x = 24, och sedan 24 ÷ 4 = 6!',
          en: '4x = 24, and then 24 ÷ 4 = 6!',
        },
      },
    ],
  },
  {
    id: 3,
    title: { sv: 'x på båda sidor', en: 'x on both sides' },
    example: '5x + 7 = 2x + 31',
    exampleAnswer: { sv: '8', en: '8' },
    visualLabel: { sv: 'Balansvåg (båda sidor)', en: 'Balance scale (both sides)' },
    emeraldReward: 60,
    diamondReward: 30,
    lessonScreens: [
      {
        id: 'u3-s1',
        title: { sv: 'Samla alla x på en sida', en: 'Gather all x’s on one side' },
        prompt: {
          sv: 'Nu finns det x-kistor på BÅDA skålarna: 5x + 7 = 2x + 31. Ta bort lika många x från båda sidor!',
          en: 'Now there are x-chests on BOTH pans: 5x + 7 = 2x + 31. Remove the same number of x’s from both sides!',
        },
        equationDisplay: '5x + 7 = 2x + 31',
        afterEquationDisplay: '3x + 7 = 31',
        visualType: 'scale',
        scaleBefore: { leftX: 5, leftConst: 7, rightX: 2, rightConst: 31 },
        scaleAfter: { leftX: 3, leftConst: 7, rightX: 0, rightConst: 31 },
        choices: [
          {
            id: 'sub2x',
            label: { sv: 'Ta bort 2x från båda sidor (− 2x)', en: 'Subtract 2x from both sides (− 2x)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'add2x',
            label: { sv: 'Lägg till 2x på båda sidor (+ 2x)', en: 'Add 2x to both sides (+ 2x)' },
            isCorrect: false,
            wrongHint: {
              sv: 'Då får vi 7x + 7 = 4x + 31 — fortfarande x på båda sidor! Ta bort 2x istället.',
              en: 'That gives 7x + 7 = 4x + 31 — still x on both sides! Subtract 2x instead.',
            },
          },
        ],
        afterNote: {
          sv: '5x − 2x = 3x på vänster sida, och 0x kvar på höger! Nu är det en vanlig tvåstegsekvation.',
          en: '5x − 2x = 3x on the left, and 0x left on the right! Now it’s a regular two-step equation.',
        },
      },
      {
        id: 'u3-s2',
        title: { sv: 'Ta bort de lösa blocken', en: 'Remove the loose blocks' },
        prompt: {
          sv: 'Vågen visar 3x + 7 = 31. Vad är nästa steg?',
          en: 'The scale shows 3x + 7 = 31. What is the next step?',
        },
        equationDisplay: '3x + 7 = 31',
        afterEquationDisplay: '3x = 24',
        visualType: 'scale',
        scaleBefore: { leftX: 3, leftConst: 7, rightX: 0, rightConst: 31 },
        scaleAfter: { leftX: 3, leftConst: 0, rightX: 0, rightConst: 24 },
        choices: [
          {
            id: 'sub7',
            label: { sv: 'Ta bort 7 från båda sidor (− 7)', en: 'Subtract 7 from both sides (− 7)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'add7',
            label: { sv: 'Lägg till 7 på båda sidor (+ 7)', en: 'Add 7 to both sides (+ 7)' },
            isCorrect: false,
            wrongHint: {
              sv: 'Vi vill få bort +7 från vänster sida. Använd − 7!',
              en: 'We want to remove +7 from the left side. Use − 7!',
            },
          },
        ],
        afterNote: {
          sv: '31 − 7 = 24, så 3x = 24.',
          en: '31 − 7 = 24, so 3x = 24.',
        },
      },
      {
        id: 'u3-s3',
        title: { sv: 'Sista steget: hitta ett x', en: 'Final step: find one x' },
        prompt: {
          sv: '3x = 24. Hur hittar vi x?',
          en: '3x = 24. How do we find x?',
        },
        equationDisplay: '3x = 24',
        afterEquationDisplay: 'x = 8',
        visualType: 'scale',
        scaleBefore: { leftX: 3, leftConst: 0, rightX: 0, rightConst: 24 },
        scaleAfter: { leftX: 1, leftConst: 0, rightX: 0, rightConst: 8 },
        choices: [
          {
            id: 'div3',
            label: { sv: 'Dela båda sidor med 3 (÷ 3)', en: 'Divide both sides by 3 (÷ 3)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'sub3',
            label: { sv: 'Ta bort 3 från båda sidor (− 3)', en: 'Subtract 3 from both sides (− 3)' },
            isCorrect: false,
            wrongHint: {
              sv: 'Dela 24 i 3 lika delar för att hitta ett x!',
              en: 'Split 24 into 3 equal parts to find one x!',
            },
          },
        ],
        afterNote: {
          sv: 'x = 8! Kolla: 5·8 + 7 = 47 och 2·8 + 31 = 47. Båda sidor = 47!',
          en: 'x = 8! Check: 5·8 + 7 = 47 and 2·8 + 31 = 47. Both sides = 47!',
        },
      },
    ],
  },
  {
    id: 4,
    title: { sv: 'Parenteser', en: 'Brackets' },
    example: '3(x − 2) = 21',
    exampleAnswer: { sv: '9', en: '9' },
    visualLabel: { sv: 'Lika grupper', en: 'Equal groups' },
    emeraldReward: 70,
    diamondReward: 35,
    lessonScreens: [
      {
        id: 'u4-s1',
        title: { sv: 'Tre lika stora grupper', en: 'Three equal groups' },
        prompt: {
          sv: '3(x − 2) = 21 betyder 3 likadana lådor med (x − 2) som tillsammans är 21. Hur stor är EN låda?',
          en: '3(x − 2) = 21 means 3 identical boxes of (x − 2) totaling 21. How much is ONE box?',
        },
        equationDisplay: '3(x − 2) = 21',
        afterEquationDisplay: 'x − 2 = 7',
        visualType: 'groups',
        groupsBefore: { groups: 3, innerExpr: 'x − 2', total: 21, splitDone: false },
        groupsAfter: { groups: 3, innerExpr: 'x − 2', total: 21, splitDone: true },
        choices: [
          {
            id: 'div3',
            label: { sv: 'Dela båda sidor med 3 (÷ 3)', en: 'Divide both sides by 3 (÷ 3)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'add2',
            label: { sv: 'Lägg till 2 på båda sidor (+ 2)', en: 'Add 2 to both sides (+ 2)' },
            isCorrect: false,
            wrongHint: {
              sv: '−2 sitter inuti alla 3 lådor! Dela först med 3 för att öppna en låda.',
              en: '−2 is trapped inside all 3 boxes! Divide by 3 first to open one box.',
            },
          },
        ],
        afterNote: {
          sv: '21 ÷ 3 = 7, så varje låda (x − 2) är värd 7!',
          en: '21 ÷ 3 = 7, so each box (x − 2) is worth 7!',
        },
      },
      {
        id: 'u4-s2',
        title: { sv: 'Öppna lådan och lös ut x', en: 'Open the box and solve for x' },
        prompt: {
          sv: 'En låda är x − 2 = 7. Vad gör vi på båda sidor för att få x?',
          en: 'One box is x − 2 = 7. What do we do to both sides to get x?',
        },
        equationDisplay: 'x − 2 = 7',
        afterEquationDisplay: 'x = 9',
        visualType: 'groups',
        groupsBefore: { groups: 1, innerExpr: 'x − 2', total: 7, splitDone: false },
        groupsAfter: { groups: 1, innerExpr: 'x = 9', total: 9, splitDone: true },
        choices: [
          {
            id: 'add2',
            label: { sv: 'Lägg till 2 på båda sidor (+ 2)', en: 'Add 2 to both sides (+ 2)' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'sub2',
            label: { sv: 'Ta bort 2 från båda sidor (− 2)', en: 'Subtract 2 from both sides (− 2)' },
            isCorrect: false,
            wrongHint: {
              sv: 'Motsatsen till − 2 är + 2!',
              en: 'The opposite of − 2 is + 2!',
            },
          },
        ],
        afterNote: {
          sv: '7 + 2 = 9! Kolla: 3 · (9 − 2) = 3 · 7 = 21.',
          en: '7 + 2 = 9! Check: 3 · (9 − 2) = 3 · 7 = 21.',
        },
      },
      {
        id: 'u4-s3',
        title: { sv: 'Prova en till med plus i parentesen', en: 'Try one with plus inside brackets' },
        prompt: {
          sv: '4(x + 3) = 32. Dela först i 4 lika grupper — vad blir en grupp?',
          en: '4(x + 3) = 32. First divide into 4 equal groups — what is one group?',
        },
        equationDisplay: '4(x + 3) = 32',
        afterEquationDisplay: 'x + 3 = 8  →  x = 5',
        visualType: 'groups',
        groupsBefore: { groups: 4, innerExpr: 'x + 3', total: 32, splitDone: false },
        groupsAfter: { groups: 4, innerExpr: 'x + 3', total: 32, splitDone: true },
        choices: [
          {
            id: 'div4',
            label: { sv: 'Dela med 4 → x + 3 = 8', en: 'Divide by 4 → x + 3 = 8' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'sub3',
            label: { sv: 'Ta bort 3 direkt → 4x = 29', en: 'Subtract 3 right away → 4x = 29' },
            isCorrect: false,
            wrongHint: {
              sv: 'Kom ihåg: +3 finns i alla 4 grupper (4 · 3 = 12). Dela med 4 först!',
              en: 'Remember: +3 is in all 4 groups (4 · 3 = 12). Divide by 4 first!',
            },
          },
        ],
        afterNote: {
          sv: 'x + 3 = 8, och 8 − 3 = 5, så x = 5!',
          en: 'x + 3 = 8, and 8 − 3 = 5, so x = 5!',
        },
      },
    ],
  },
  {
    id: 5,
    title: { sv: 'Gör din egen ekvation', en: 'Make your own equation' },
    example: '4 pickaxes + 15 = 63',
    exampleAnswer: { sv: '12', en: '12' },
    visualLabel: { sv: 'Berättelse → ekvation', en: 'Story, then equation' },
    emeraldReward: 80,
    diamondReward: 40,
    lessonScreens: [
      {
        id: 'u5-s1',
        title: { sv: 'Översätt berättelsen till mattespråk', en: 'Translate the story into math' },
        prompt: {
          sv: 'Kalla priset på EN hacka för x. Vilken ekvation passar berättelsen?',
          en: 'Call the price of ONE pickaxe x. Which equation matches the story?',
        },
        storyText: {
          sv: '4 hackor och ett fackelpaket för 15 smaragder kostar totalt 63 smaragder. Vad kostar en hacka?',
          en: '4 pickaxes and a 15-emerald torch pack cost 63 emeralds in total. What does one pickaxe cost?',
        },
        equationDisplay: '? = 63',
        afterEquationDisplay: '4x + 15 = 63',
        visualType: 'story',
        choices: [
          {
            id: 'eq-correct',
            label: { sv: '4x + 15 = 63', en: '4x + 15 = 63' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'eq-wrong1',
            label: { sv: '15x + 4 = 63', en: '15x + 4 = 63' },
            isCorrect: false,
            wrongHint: {
              sv: 'Vi köper 4 hackor (4x) och ETT fackelpaket för 15 (+ 15).',
              en: 'We buy 4 pickaxes (4x) and ONE torch pack for 15 (+ 15).',
            },
          },
          {
            id: 'eq-wrong2',
            label: { sv: '4x − 15 = 63', en: '4x − 15 = 63' },
            isCorrect: false,
            wrongHint: {
              sv: 'Fackelpaketet läggs TILL priset (+ 15), det dras inte ifrån.',
              en: 'The torch pack is ADDED to the cost (+ 15), not subtracted.',
            },
          },
        ],
        afterNote: {
          sv: '4 hackor = 4x, plus 15 smaragder = 63 totalt → 4x + 15 = 63!',
          en: '4 pickaxes = 4x, plus 15 emeralds = 63 total → 4x + 15 = 63!',
        },
      },
      {
        id: 'u5-s2',
        title: { sv: 'Lös ekvationen du skapade', en: 'Solve the equation you wrote' },
        prompt: {
          sv: 'Nu löser vi 4x + 15 = 63. Vad gör vi först?',
          en: 'Now let’s solve 4x + 15 = 63. What do we do first?',
        },
        storyText: {
          sv: '4 hackor och 15 smaragder = 63 smaragder.',
          en: '4 pickaxes and 15 emeralds = 63 emeralds.',
        },
        equationDisplay: '4x + 15 = 63',
        afterEquationDisplay: '4x = 48  →  x = 12',
        visualType: 'story',
        choices: [
          {
            id: 'sub15',
            label: { sv: 'Ta bort 15 från båda sidor → 4x = 48', en: 'Subtract 15 from both sides → 4x = 48' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'add15',
            label: { sv: 'Lägg till 15 → 4x = 78', en: 'Add 15 → 4x = 78' },
            isCorrect: false,
            wrongHint: {
              sv: 'Ta bort fackelpaketets 15 smaragder för att se vad bara de 4 hackorna kostar!',
              en: 'Subtract the 15-emerald torch pack to see what just the 4 pickaxes cost!',
            },
          },
        ],
        afterNote: {
          sv: '48 ÷ 4 = 12! En hacka kostar 12 smaragder.',
          en: '48 ÷ 4 = 12! One pickaxe costs 12 emeralds.',
        },
      },
    ],
  },
  {
    id: 6,
    title: { sv: 'Negativa svar', en: 'Negative answers' },
    example: '2x + 11 = 3',
    exampleAnswer: { sv: '−4', en: '−4' },
    visualLabel: { sv: 'Tallinje', en: 'Number line' },
    emeraldReward: 90,
    diamondReward: 45,
    lessonScreens: [
      {
        id: 'u6-s1',
        title: { sv: 'Passera noll på tallinjen', en: 'Cross zero on the number line' },
        prompt: {
          sv: 'I 2x + 11 = 3 gör vi precis som vanligt: ta bort 11 från båda sidor. Var hamnar 3 − 11?',
          en: 'In 2x + 11 = 3 we use the exact same rule: subtract 11 from both sides. Where does 3 − 11 land?',
        },
        equationDisplay: '2x + 11 = 3',
        afterEquationDisplay: '2x = −8',
        visualType: 'numberline',
        numberLineBefore: { from: 3, to: 3, min: -12, max: 6, label: '3' },
        numberLineAfter: { from: 3, to: -8, min: -12, max: 6, label: '3 − 11 = −8' },
        choices: [
          {
            id: 'neg8',
            label: { sv: 'Hoppa 11 steg åt vänster → 2x = −8', en: 'Jump 11 steps left → 2x = −8' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'pos8',
            label: { sv: '2x = 8', en: '2x = 8' },
            isCorrect: false,
            wrongHint: {
              sv: '11 − 3 är 8, men här tar vi 3 − 11! Vi går förbi 0 in på minussidan.',
              en: '11 − 3 is 8, but here we do 3 − 11! We cross past 0 into negative numbers.',
            },
          },
        ],
        afterNote: {
          sv: 'Från 3 ner till 0 är 3 steg, och 8 steg till åt vänster ger −8!',
          en: 'From 3 down to 0 is 3 steps, and 8 more steps left lands at −8!',
        },
      },
      {
        id: 'u6-s2',
        title: { sv: 'Dela ett negativt tal', en: 'Divide a negative number' },
        prompt: {
          sv: 'Nu har vi 2x = −8. Dela båda sidor med 2 — vad blir x?',
          en: 'Now we have 2x = −8. Divide both sides by 2 — what is x?',
        },
        equationDisplay: '2x = −8',
        afterEquationDisplay: 'x = −4',
        visualType: 'numberline',
        numberLineBefore: { from: -8, to: -8, min: -12, max: 6, label: '−8' },
        numberLineAfter: { from: -8, to: -4, min: -12, max: 6, label: '−8 ÷ 2 = −4' },
        choices: [
          {
            id: 'neg4',
            label: { sv: 'Dela med 2 → x = −4', en: 'Divide by 2 → x = −4' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'pos4',
            label: { sv: 'x = 4', en: 'x = 4' },
            isCorrect: false,
            wrongHint: {
              sv: '2 · 4 = +8, inte −8! Halva av −8 ligger fortfarande på minussidan: −4.',
              en: '2 · 4 = +8, not −8! Half of −8 is still negative: −4.',
            },
          },
        ],
        afterNote: {
          sv: 'Kolla: 2 · (−4) + 11 = −8 + 11 = 3. Stämmer exakt!',
          en: 'Check: 2 · (−4) + 11 = −8 + 11 = 3. Exact match!',
        },
      },
    ],
  },
  {
    id: 7,
    title: { sv: 'Två obekanta', en: 'Two unknowns' },
    example: 'x + y = 20, x − y = 4',
    exampleAnswer: { sv: '12 och 8', en: '12 and 8' },
    visualLabel: { sv: 'Två kistor', en: 'Two chests' },
    emeraldReward: 120,
    diamondReward: 60,
    lessonScreens: [
      {
        id: 'u7-s1',
        title: { sv: 'Lägg ihop båda ekvationerna!', en: 'Add both equations together!' },
        prompt: {
          sv: 'Vi har två hemliga kistor x och y: x + y = 20 och x − y = 4. Vad händer om vi lägger ihop ekvationerna?',
          en: 'We have two secret chests x and y: x + y = 20 and x − y = 4. What happens if we add the two equations?',
        },
        equationDisplay: 'x + y = 20   och   x − y = 4',
        afterEquationDisplay: '2x = 24',
        visualType: 'chests',
        chestsBefore: { eq1: 'x + y = 20', eq2: 'x − y = 4' },
        chestsAfter: { eq1: 'x + y = 20', eq2: 'x − y = 4', combined: '2x = 24' },
        choices: [
          {
            id: 'add-eqs',
            label: {
              sv: 'Lägg ihop dem: +y och −y tar ut varandra → 2x = 24',
              en: 'Add them: +y and −y cancel out → 2x = 24',
            },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'guess-half',
            label: {
              sv: 'Dela 20 på 2 direkt → x = 10, y = 10',
              en: 'Divide 20 by 2 right away → x = 10, y = 10',
            },
            isCorrect: false,
            wrongHint: {
              sv: 'Om x = 10 och y = 10 blir x − y = 0, inte 4! Lägg ihop ekvationerna istället.',
              en: 'If x = 10 and y = 10 then x − y = 0, not 4! Add the equations instead.',
            },
          },
        ],
        afterNote: {
          sv: 'Magiskt! (x + y) + (x − y) = 2x, och 20 + 4 = 24 → 2x = 24.',
          en: 'Magic! (x + y) + (x − y) = 2x, and 20 + 4 = 24 → 2x = 24.',
        },
      },
      {
        id: 'u7-s2',
        title: { sv: 'Hitta först x, sedan y', en: 'Find x first, then y' },
        prompt: {
          sv: 'Från 2x = 24 får vi x = 12. Sätt in x = 12 i x + y = 20. Vad blir y?',
          en: 'From 2x = 24 we get x = 12. Plug x = 12 into x + y = 20. What is y?',
        },
        equationDisplay: '12 + y = 20',
        afterEquationDisplay: 'x = 12,  y = 8',
        visualType: 'chests',
        chestsBefore: { eq1: '12 + y = 20', eq2: '12 − y = 4', xFound: 12 },
        chestsAfter: { eq1: '12 + 8 = 20', eq2: '12 − 8 = 4', xFound: 12, yFound: 8 },
        choices: [
          {
            id: 'sub12',
            label: { sv: 'Ta bort 12 → y = 8', en: 'Subtract 12 → y = 8' },
            isCorrect: true,
            wrongHint: { sv: '', en: '' },
          },
          {
            id: 'add12',
            label: { sv: 'Lägg till 12 → y = 32', en: 'Add 12 → y = 32' },
            isCorrect: false,
            wrongHint: {
              sv: '12 + 32 = 44, inte 20. Ta 20 − 12!',
              en: '12 + 32 = 44, not 20. Do 20 − 12!',
            },
          },
        ],
        afterNote: {
          sv: 'Kolla båda: 12 + 8 = 20 ✓ och 12 − 8 = 4 ✓!',
          en: 'Check both: 12 + 8 = 20 ✓ and 12 − 8 = 4 ✓!',
        },
      },
    ],
  },
];

// ---- Helpers ----

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fmtNum(n: number): string {
  return n < 0 ? `−${Math.abs(n)}` : String(n);
}

function makeSideCheck(
  evalLeft: (x: number) => number,
  evalRight: (x: number) => number,
  answerX: number
): (guessX: number) => SideCheckResult {
  return (guessX: number) => {
    const leftVal = evalLeft(guessX);
    const rightVal = evalRight(guessX);
    const isCorrect = guessX === answerX && leftVal === rightVal;
    return {
      isCorrect,
      feedback: {
        sv: `x = ${fmtNum(guessX)}: vänster ${fmtNum(leftVal)}, höger ${fmtNum(rightVal)}`,
        en: `x = ${fmtNum(guessX)}: left ${fmtNum(leftVal)}, right ${fmtNum(rightVal)}`,
      },
    };
  };
}

let seqCounter = 0;
function nextProblemId(unitId: number): string {
  seqCounter += 1;
  return `mine-u${unitId}-${Date.now()}-${seqCounter}`;
}

// ---- Unit 1: One step ----
function genUnit1(scale: number): MineProblem {
  const variant = randInt(0, 2);
  if (variant === 0) {
    // x + a = b
    const x = randInt(4 + scale * 3, 18 + scale * 10);
    const a = randInt(3 + scale * 2, 16 + scale * 8);
    const b = x + a;
    return {
      id: nextProblemId(1),
      unitId: 1,
      equationLines: [`x + ${a} = ${b}`],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Ta bort ${a} från båda sidor: x = ${b} − ${a}.`,
        en: `Subtract ${a} from both sides: x = ${b} − ${a}.`,
      },
      fullSolution: {
        sv: `x + ${a} = ${b}  →  x = ${b} − ${a}  →  x = ${x}`,
        en: `x + ${a} = ${b}  →  x = ${b} − ${a}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => v + a, () => b, x),
    };
  }
  if (variant === 1) {
    // x - a = b
    const a = randInt(3 + scale * 2, 15 + scale * 7);
    const b = randInt(4 + scale * 3, 18 + scale * 10);
    const x = a + b;
    return {
      id: nextProblemId(1),
      unitId: 1,
      equationLines: [`x − ${a} = ${b}`],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Lägg till ${a} på båda sidor: x = ${b} + ${a}.`,
        en: `Add ${a} to both sides: x = ${b} + ${a}.`,
      },
      fullSolution: {
        sv: `x − ${a} = ${b}  →  x = ${b} + ${a}  →  x = ${x}`,
        en: `x − ${a} = ${b}  →  x = ${b} + ${a}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => v - a, () => b, x),
    };
  }
  // a * x = b
  const a = randInt(2, 7 + Math.min(scale * 2, 6));
  const x = randInt(3 + scale * 2, 12 + scale * 6);
  const b = a * x;
  return {
    id: nextProblemId(1),
    unitId: 1,
    equationLines: [`${a}x = ${b}`],
    twoUnknowns: false,
    answerX: x,
    firstStepHint: {
      sv: `Dela båda sidor med ${a}: x = ${b} ÷ ${a}.`,
      en: `Divide both sides by ${a}: x = ${b} ÷ ${a}.`,
    },
    fullSolution: {
      sv: `${a}x = ${b}  →  x = ${b} ÷ ${a}  →  x = ${x}`,
      en: `${a}x = ${b}  →  x = ${b} ÷ ${a}  →  x = ${x}`,
    },
    checkValues: makeSideCheck((v) => a * v, () => b, x),
  };
}

// ---- Unit 2: Two steps ----
function genUnit2(scale: number): MineProblem {
  const isPlus = randInt(0, 1) === 0;
  const a = randInt(2, 6 + Math.min(scale * 2, 5));
  const x = randInt(3 + scale * 2, 11 + scale * 5);
  const b = randInt(3 + scale * 2, 14 + scale * 6);

  if (isPlus) {
    const c = a * x + b;
    return {
      id: nextProblemId(2),
      unitId: 2,
      equationLines: [`${a}x + ${b} = ${c}`],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Första steget: ta bort ${b} från båda sidor → ${a}x = ${c - b}.`,
        en: `First step: subtract ${b} from both sides → ${a}x = ${c - b}.`,
      },
      fullSolution: {
        sv: `${a}x + ${b} = ${c}  →  ${a}x = ${c - b}  →  x = ${c - b} ÷ ${a} = ${x}`,
        en: `${a}x + ${b} = ${c}  →  ${a}x = ${c - b}  →  x = ${c - b} ÷ ${a} = ${x}`,
      },
      checkValues: makeSideCheck((v) => a * v + b, () => c, x),
    };
  }

  const c = a * x - b;
  // Ensure c > 0 in Unit 2 (negatives come in Unit 6)
  if (c <= 0) return genUnit2(scale);
  return {
    id: nextProblemId(2),
    unitId: 2,
    equationLines: [`${a}x − ${b} = ${c}`],
    twoUnknowns: false,
    answerX: x,
    firstStepHint: {
      sv: `Första steget: lägg till ${b} på båda sidor → ${a}x = ${c + b}.`,
      en: `First step: add ${b} to both sides → ${a}x = ${c + b}.`,
    },
    fullSolution: {
      sv: `${a}x − ${b} = ${c}  →  ${a}x = ${c + b}  →  x = ${c + b} ÷ ${a} = ${x}`,
      en: `${a}x − ${b} = ${c}  →  ${a}x = ${c + b}  →  x = ${c + b} ÷ ${a} = ${x}`,
    },
    checkValues: makeSideCheck((v) => a * v - b, () => c, x),
  };
}

// ---- Unit 3: x on both sides ----
function genUnit3(scale: number): MineProblem {
  const c = randInt(1, 4 + Math.min(scale, 4));
  const diff = randInt(2, 5 + Math.min(scale, 3));
  const a = c + diff;
  const x = randInt(3 + scale * 2, 10 + scale * 5);
  const b = randInt(2 + scale, 12 + scale * 5);
  const d = diff * x + b; // so a*x + b = c*x + d

  return {
    id: nextProblemId(3),
    unitId: 3,
    equationLines: [`${a}x + ${b} = ${c === 1 ? 'x' : `${c}x`} + ${d}`],
    twoUnknowns: false,
    answerX: x,
    firstStepHint: {
      sv: `Första steget: ta bort ${c === 1 ? 'x' : `${c}x`} från båda sidor → ${diff}x + ${b} = ${d}.`,
      en: `First step: subtract ${c === 1 ? 'x' : `${c}x`} from both sides → ${diff}x + ${b} = ${d}.`,
    },
    fullSolution: {
      sv: `${a}x + ${b} = ${c === 1 ? 'x' : `${c}x`} + ${d}  →  ${diff}x + ${b} = ${d}  →  ${diff}x = ${d - b}  →  x = ${x}`,
      en: `${a}x + ${b} = ${c === 1 ? 'x' : `${c}x`} + ${d}  →  ${diff}x + ${b} = ${d}  →  ${diff}x = ${d - b}  →  x = ${x}`,
    },
    checkValues: makeSideCheck((v) => a * v + b, (v) => c * v + d, x),
  };
}

// ---- Unit 4: Brackets ----
function genUnit4(scale: number): MineProblem {
  const isMinus = randInt(0, 1) === 0;
  const k = randInt(2, 6 + Math.min(scale, 3));
  const innerConst = randInt(2, 8 + scale * 3);

  if (isMinus) {
    const innerVal = randInt(3 + scale, 10 + scale * 4);
    const x = innerVal + innerConst;
    const total = k * innerVal;
    return {
      id: nextProblemId(4),
      unitId: 4,
      equationLines: [`${k}(x − ${innerConst}) = ${total}`],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Första steget: dela båda sidor med ${k} → x − ${innerConst} = ${innerVal}.`,
        en: `First step: divide both sides by ${k} → x − ${innerConst} = ${innerVal}.`,
      },
      fullSolution: {
        sv: `${k}(x − ${innerConst}) = ${total}  →  x − ${innerConst} = ${innerVal}  →  x = ${innerVal} + ${innerConst} = ${x}`,
        en: `${k}(x − ${innerConst}) = ${total}  →  x − ${innerConst} = ${innerVal}  →  x = ${innerVal} + ${innerConst} = ${x}`,
      },
      checkValues: makeSideCheck((v) => k * (v - innerConst), () => total, x),
    };
  }

  const x = randInt(2 + scale, 10 + scale * 4);
  const innerVal = x + innerConst;
  const total = k * innerVal;
  return {
    id: nextProblemId(4),
    unitId: 4,
    equationLines: [`${k}(x + ${innerConst}) = ${total}`],
    twoUnknowns: false,
    answerX: x,
    firstStepHint: {
      sv: `Första steget: dela båda sidor med ${k} → x + ${innerConst} = ${innerVal}.`,
      en: `First step: divide both sides by ${k} → x + ${innerConst} = ${innerVal}.`,
    },
    fullSolution: {
      sv: `${k}(x + ${innerConst}) = ${total}  →  x + ${innerConst} = ${innerVal}  →  x = ${innerVal} − ${innerConst} = ${x}`,
      en: `${k}(x + ${innerConst}) = ${total}  →  x + ${innerConst} = ${innerVal}  →  x = ${innerVal} − ${innerConst} = ${x}`,
    },
    checkValues: makeSideCheck((v) => k * (v + innerConst), () => total, x),
  };
}

// ---- Unit 5: Make your own equation (8 distinct word problem kinds!) ----
function genUnit5(scale: number): MineProblem {
  const kind = randInt(0, 7);

  if (kind === 0) {
    // 1. Pickaxes + torch pack: a*x + b = total
    const a = randInt(3, 6 + Math.min(scale, 3));
    const x = randInt(5 + scale * 2, 14 + scale * 5);
    const b = randInt(6 + scale * 2, 20 + scale * 5);
    const total = a * x + b;
    return {
      id: nextProblemId(5),
      unitId: 5,
      story: {
        sv: `${a} hackor och ett fackelpaket för ${b} smaragder kostar totalt ${total} smaragder. Vad kostar en hacka (x)?`,
        en: `${a} pickaxes and a ${b}-emerald torch pack cost ${total} emeralds in total. How much is one pickaxe (x)?`,
      },
      equationLines: ['x = ?'],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Skriv ekvationen ${a}x + ${b} = ${total}. Ta sedan bort ${b} från båda sidor.`,
        en: `Write the equation ${a}x + ${b} = ${total}. Then subtract ${b} from both sides.`,
      },
      fullSolution: {
        sv: `${a}x + ${b} = ${total}  →  ${a}x = ${total - b}  →  x = ${x}`,
        en: `${a}x + ${b} = ${total}  →  ${a}x = ${total - b}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => a * v + b, () => total, x),
    };
  }

  if (kind === 1) {
    // 2. Enchanted books with discount: a*x - b = total
    const a = randInt(3, 6 + Math.min(scale, 3));
    const x = randInt(6 + scale * 2, 15 + scale * 5);
    const b = randInt(4 + scale, 14 + scale * 4);
    const total = a * x - b;
    return {
      id: nextProblemId(5),
      unitId: 5,
      story: {
        sv: `Du köper ${a} förtrollade böcker och får ${b} smaragder rabatt. Du betalar ${total} smaragder. Vad kostar en bok (x)?`,
        en: `You buy ${a} enchanted books and get a ${b}-emerald discount. You pay ${total} emeralds. What does one book (x) cost?`,
      },
      equationLines: ['x = ?'],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Skriv ekvationen ${a}x − ${b} = ${total}. Lägg till ${b} på båda sidor.`,
        en: `Write the equation ${a}x − ${b} = ${total}. Add ${b} to both sides.`,
      },
      fullSolution: {
        sv: `${a}x − ${b} = ${total}  →  ${a}x = ${total + b}  →  x = ${x}`,
        en: `${a}x − ${b} = ${total}  →  ${a}x = ${total + b}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => a * v - b, () => total, x),
    };
  }

  if (kind === 2) {
    // 3. Equal loot chests with bonus: k*(x + b) = total
    const k = randInt(2, 5 + Math.min(scale, 2));
    const x = randInt(4 + scale * 2, 12 + scale * 4);
    const b = randInt(2, 7 + scale * 2);
    const total = k * (x + b);
    return {
      id: nextProblemId(5),
      unitId: 5,
      story: {
        sv: `${k} likadana skattkistor innehåller varsin hög diamanter (x) plus ${b} bonusdiamanter. Totalt finns ${total} diamanter. Hur många diamanter (x) är i varje hög?`,
        en: `${k} identical loot chests each hold a pile of diamonds (x) plus ${b} bonus diamonds. There are ${total} diamonds in total. How many diamonds (x) are in each pile?`,
      },
      equationLines: ['x = ?'],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Ekvation: ${k}(x + ${b}) = ${total}. Dela först med ${k} för att se innehållet i en kista.`,
        en: `Equation: ${k}(x + ${b}) = ${total}. First divide by ${k} to see what is inside one chest.`,
      },
      fullSolution: {
        sv: `${k}(x + ${b}) = ${total}  →  x + ${b} = ${x + b}  →  x = ${x}`,
        en: `${k}(x + ${b}) = ${total}  →  x + ${b} = ${x + b}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => k * (v + b), () => total, x),
    };
  }

  if (kind === 3) {
    // 4. Two traders equal value: a*x + b = c*x + d
    const c = randInt(2, 4 + Math.min(scale, 2));
    const diff = randInt(2, 4);
    const a = c + diff;
    const x = randInt(4 + scale * 2, 11 + scale * 4);
    const b = randInt(3 + scale, 12 + scale * 4);
    const d = diff * x + b;
    return {
      id: nextProblemId(5),
      unitId: 5,
      story: {
        sv: `Handlare A erbjuder ${a} guldtackor och ${b} smaragder. Handlare B erbjuder ${c} guldtackor och ${d} smaragder. Båda högarna är värda exakt lika mycket! Hur många smaragder är en guldtacka (x) värd?`,
        en: `Trader A offers ${a} gold ingots and ${b} emeralds. Trader B offers ${c} gold ingots and ${d} emeralds. Both piles are worth the exact same! How many emeralds is one gold ingot (x) worth?`,
      },
      equationLines: ['x = ?'],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Ekvation: ${a}x + ${b} = ${c}x + ${d}. Ta bort ${c}x från båda sidor.`,
        en: `Equation: ${a}x + ${b} = ${c}x + ${d}. Subtract ${c}x from both sides.`,
      },
      fullSolution: {
        sv: `${a}x + ${b} = ${c}x + ${d}  →  ${diff}x + ${b} = ${d}  →  ${diff}x = ${d - b}  →  x = ${x}`,
        en: `${a}x + ${b} = ${c}x + ${d}  →  ${diff}x + ${b} = ${d}  →  ${diff}x = ${d - b}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => a * v + b, (v) => c * v + d, x),
    };
  }

  if (kind === 4) {
    // 5. Saving emeralds each day: start + days * x = total
    const days = randInt(3, 7 + Math.min(scale, 3));
    const x = randInt(4 + scale * 2, 12 + scale * 4);
    const start = randInt(8 + scale * 3, 25 + scale * 6);
    const total = start + days * x;
    return {
      id: nextProblemId(5),
      unitId: 5,
      story: {
        sv: `Alex börjar med ${start} smaragder och bryter lika många (x) varje dag i ${days} dagar. Efteråt har Alex ${total} smaragder. Hur många smaragder bryter Alex per dag (x)?`,
        en: `Alex starts with ${start} emeralds and mines the same number (x) every day for ${days} days. Afterwards Alex has ${total} emeralds. How many emeralds does Alex mine each day (x)?`,
      },
      equationLines: ['x = ?'],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Ekvation: ${days}x + ${start} = ${total}. Ta bort ${start} från båda sidor.`,
        en: `Equation: ${days}x + ${start} = ${total}. Subtract ${start} from both sides.`,
      },
      fullSolution: {
        sv: `${days}x + ${start} = ${total}  →  ${days}x = ${total - start}  →  x = ${x}`,
        en: `${days}x + ${start} = ${total}  →  ${days}x = ${total - start}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => days * v + start, () => total, x),
    };
  }

  if (kind === 5) {
    // 6. Potion crates with broken bottles: k*(x - a) = total
    const k = randInt(2, 5 + Math.min(scale, 2));
    const broken = randInt(2, 5 + scale);
    const keptPerCrate = randInt(4 + scale, 11 + scale * 4);
    const x = keptPerCrate + broken;
    const total = k * keptPerCrate;
    return {
      id: nextProblemId(5),
      unitId: 5,
      story: {
        sv: `Du packar ${k} likadana lådor med x drycker i varje, men ${broken} flaskor går sönder i varje låda. Det finns ${total} hela flaskor kvar totalt. Hur många flaskor (x) låg i varje låda från början?`,
        en: `You pack ${k} identical crates with x potions each, but ${broken} bottles break in every crate. There are ${total} whole bottles left in total. How many bottles (x) started in each crate?`,
      },
      equationLines: ['x = ?'],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Ekvation: ${k}(x − ${broken}) = ${total}. Dela först med ${k}.`,
        en: `Equation: ${k}(x − ${broken}) = ${total}. Divide by ${k} first.`,
      },
      fullSolution: {
        sv: `${k}(x − ${broken}) = ${total}  →  x − ${broken} = ${keptPerCrate}  →  x = ${x}`,
        en: `${k}(x − ${broken}) = ${total}  →  x − ${broken} = ${keptPerCrate}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => k * (v - broken), () => total, x),
    };
  }

  if (kind === 6) {
    // 7. Castle walls + corner towers: a*x + b = total
    const walls = randInt(4, 6);
    const x = randInt(5 + scale * 2, 16 + scale * 5);
    const towers = randInt(8 + scale * 2, 24 + scale * 6);
    const total = walls * x + towers;
    return {
      id: nextProblemId(5),
      unitId: 5,
      story: {
        sv: `En borg har ${walls} lika långa murar (x block vardera) och ${towers} hörnblock. Hela borgen använder ${total} block. Hur många block lång är varje mur (x)?`,
        en: `A fortress has ${walls} equal walls (x blocks each) plus ${towers} corner blocks. The whole fortress uses ${total} blocks. How many blocks long is each wall (x)?`,
      },
      equationLines: ['x = ?'],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Ekvation: ${walls}x + ${towers} = ${total}. Ta bort ${towers} från båda sidor.`,
        en: `Equation: ${walls}x + ${towers} = ${total}. Subtract ${towers} from both sides.`,
      },
      fullSolution: {
        sv: `${walls}x + ${towers} = ${total}  →  ${walls}x = ${total - towers}  →  x = ${x}`,
        en: `${walls}x + ${towers} = ${total}  →  ${walls}x = ${total - towers}  →  x = ${x}`,
      },
      checkValues: makeSideCheck((v) => walls * v + towers, () => total, x),
    };
  }

  // 8. Minecart rails with shortcut: a*x - b = total
  const segments = randInt(3, 6 + Math.min(scale, 2));
  const x = randInt(7 + scale * 2, 16 + scale * 5);
  const shortcut = randInt(5 + scale, 15 + scale * 4);
  const total = segments * x - shortcut;
  return {
    id: nextProblemId(5),
    unitId: 5,
    story: {
      sv: `En räls har ${segments} lika långa sektioner (x block vardera), men en genväg sparar ${shortcut} block. Rälsen blir ${total} block lång. Hur lång är en sektion (x)?`,
      en: `A minecart rail has ${segments} equal sections (x blocks each), but a shortcut saves ${shortcut} blocks. The rail is ${total} blocks long. How long is one section (x)?`,
    },
    equationLines: ['x = ?'],
    twoUnknowns: false,
    answerX: x,
    firstStepHint: {
      sv: `Ekvation: ${segments}x − ${shortcut} = ${total}. Lägg till ${shortcut} på båda sidor.`,
      en: `Equation: ${segments}x − ${shortcut} = ${total}. Add ${shortcut} to both sides.`,
    },
    fullSolution: {
      sv: `${segments}x − ${shortcut} = ${total}  →  ${segments}x = ${total + shortcut}  →  x = ${x}`,
      en: `${segments}x − ${shortcut} = ${total}  →  ${segments}x = ${total + shortcut}  →  x = ${x}`,
    },
    checkValues: makeSideCheck((v) => segments * v - shortcut, () => total, x),
  };
}

// ---- Unit 6: Negative answers ----
function genUnit6(scale: number): MineProblem {
  const variant = randInt(0, 2);
  const x = -randInt(2 + scale, 9 + scale * 4);

  if (variant === 0) {
    // x + a = b (where b < a)
    const a = randInt(Math.abs(x) + 2, Math.abs(x) + 12 + scale * 4);
    const b = x + a;
    return {
      id: nextProblemId(6),
      unitId: 6,
      equationLines: [`x + ${a} = ${fmtNum(b)}`],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Ta bort ${a} från båda sidor: x = ${fmtNum(b)} − ${a} (går förbi 0!).`,
        en: `Subtract ${a} from both sides: x = ${fmtNum(b)} − ${a} (crosses 0!).`,
      },
      fullSolution: {
        sv: `x + ${a} = ${fmtNum(b)}  →  x = ${fmtNum(b)} − ${a} = ${fmtNum(x)}`,
        en: `x + ${a} = ${fmtNum(b)}  →  x = ${fmtNum(b)} − ${a} = ${fmtNum(x)}`,
      },
      checkValues: makeSideCheck((v) => v + a, () => b, x),
    };
  }

  if (variant === 1) {
    // a*x + b = c
    const a = randInt(2, 5 + Math.min(scale, 3));
    const b = randInt(Math.abs(a * x) + 1, Math.abs(a * x) + 12 + scale * 4);
    const c = a * x + b;
    return {
      id: nextProblemId(6),
      unitId: 6,
      equationLines: [`${a}x + ${b} = ${fmtNum(c)}`],
      twoUnknowns: false,
      answerX: x,
      firstStepHint: {
        sv: `Första steget: ta bort ${b} från båda sidor → ${a}x = ${fmtNum(c - b)}.`,
        en: `First step: subtract ${b} from both sides → ${a}x = ${fmtNum(c - b)}.`,
      },
      fullSolution: {
        sv: `${a}x + ${b} = ${fmtNum(c)}  →  ${a}x = ${fmtNum(c - b)}  →  x = ${fmtNum(x)}`,
        en: `${a}x + ${b} = ${fmtNum(c)}  →  ${a}x = ${fmtNum(c - b)}  →  x = ${fmtNum(x)}`,
      },
      checkValues: makeSideCheck((v) => a * v + b, () => c, x),
    };
  }

  // a*x + b = c*x + d with negative x
  const c = randInt(1, 3 + Math.min(scale, 2));
  const diff = randInt(2, 4);
  const a = c + diff;
  const d = randInt(2, 10 + scale * 3);
  const b = d - diff * x; // positive because x < 0
  return {
    id: nextProblemId(6),
    unitId: 6,
    equationLines: [`${a}x + ${b} = ${c === 1 ? 'x' : `${c}x`} + ${d}`],
    twoUnknowns: false,
    answerX: x,
    firstStepHint: {
      sv: `Ta bort ${c === 1 ? 'x' : `${c}x`} från båda sidor → ${diff}x + ${b} = ${d}.`,
      en: `Subtract ${c === 1 ? 'x' : `${c}x`} from both sides → ${diff}x + ${b} = ${d}.`,
    },
    fullSolution: {
      sv: `${diff}x + ${b} = ${d}  →  ${diff}x = ${fmtNum(d - b)}  →  x = ${fmtNum(x)}`,
      en: `${diff}x + ${b} = ${d}  →  ${diff}x = ${fmtNum(d - b)}  →  x = ${fmtNum(x)}`,
    },
    checkValues: makeSideCheck((v) => a * v + b, (v) => c * v + d, x),
  };
}

// ---- Unit 7: Two unknowns ----
function genUnit7(scale: number): MineProblem {
  const variant = randInt(0, 1);

  if (variant === 0) {
    // x + y = S  and  x - y = D
    const y = randInt(2 + scale * 2, 11 + scale * 5);
    const diff = randInt(2, 10 + scale * 4);
    const x = y + diff;
    const sum = x + y;
    return {
      id: nextProblemId(7),
      unitId: 7,
      equationLines: [`x + y = ${sum}`, `x − y = ${diff}`],
      twoUnknowns: true,
      answerX: x,
      answerY: y,
      firstStepHint: {
        sv: `Lägg ihop ekvationerna så att +y och −y tar ut varandra: 2x = ${sum} + ${diff} = ${2 * x}.`,
        en: `Add the two equations so +y and −y cancel out: 2x = ${sum} + ${diff} = ${2 * x}.`,
      },
      fullSolution: {
        sv: `2x = ${2 * x} → x = ${x}. Sätt in i x + y = ${sum} → y = ${sum} − ${x} = ${y}.`,
        en: `2x = ${2 * x} → x = ${x}. Plug into x + y = ${sum} → y = ${sum} − ${x} = ${y}.`,
      },
      checkValues: (gx: number, gy = 0) => {
        const sVal = gx + gy;
        const dVal = gx - gy;
        const isCorrect = gx === x && gy === y;
        return {
          isCorrect,
          feedback: {
            sv: `x = ${fmtNum(gx)}, y = ${fmtNum(gy)} → x + y = ${fmtNum(sVal)} (mål ${sum}), x − y = ${fmtNum(dVal)} (mål ${diff})`,
            en: `x = ${fmtNum(gx)}, y = ${fmtNum(gy)} → x + y = ${fmtNum(sVal)} (target ${sum}), x − y = ${fmtNum(dVal)} (target ${diff})`,
          },
        };
      },
    };
  }

  // 2x + y = A  and  x + y = B  (subtract eq2 from eq1 -> x = A - B!)
  const x = randInt(3 + scale * 2, 12 + scale * 5);
  const y = randInt(2 + scale * 2, 12 + scale * 5);
  const B = x + y;
  const A = 2 * x + y;
  return {
    id: nextProblemId(7),
    unitId: 7,
    equationLines: [`2x + y = ${A}`, `x + y = ${B}`],
    twoUnknowns: true,
    answerX: x,
    answerY: y,
    firstStepHint: {
      sv: `Skillnaden mellan 2x + y och x + y är bara ett x! Så x = ${A} − ${B}.`,
      en: `The difference between 2x + y and x + y is just one x! So x = ${A} − ${B}.`,
    },
    fullSolution: {
      sv: `(2x + y) − (x + y) = ${A} − ${B} → x = ${x}. Sedan y = ${B} − ${x} = ${y}.`,
      en: `(2x + y) − (x + y) = ${A} − ${B} → x = ${x}. Then y = ${B} − ${x} = ${y}.`,
    },
    checkValues: (gx: number, gy = 0) => {
      const eq1Val = 2 * gx + gy;
      const eq2Val = gx + gy;
      const isCorrect = gx === x && gy === y;
      return {
        isCorrect,
        feedback: {
          sv: `x = ${fmtNum(gx)}, y = ${fmtNum(gy)} → 2x + y = ${fmtNum(eq1Val)} (mål ${A}), x + y = ${fmtNum(eq2Val)} (mål ${B})`,
          en: `x = ${fmtNum(gx)}, y = ${fmtNum(gy)} → 2x + y = ${fmtNum(eq1Val)} (target ${A}), x + y = ${fmtNum(eq2Val)} (target ${B})`,
        },
      };
    },
  };
}

export function generateMineProblem(unitId: number, deepScale = 0): MineProblem {
  switch (unitId) {
    case 1:
      return genUnit1(deepScale);
    case 2:
      return genUnit2(deepScale);
    case 3:
      return genUnit3(deepScale);
    case 4:
      return genUnit4(deepScale);
    case 5:
      return genUnit5(deepScale);
    case 6:
      return genUnit6(deepScale);
    case 7:
    default:
      return genUnit7(deepScale);
  }
}

export function generateDeepMineProblem(depthLevel: number): MineProblem {
  const unitId = randInt(1, 7);
  const scale = Math.max(1, depthLevel);
  return generateMineProblem(unitId, scale);
}

export function formatMineNumber(n: number, _lang?: Lang): string {
  return fmtNum(n);
}
