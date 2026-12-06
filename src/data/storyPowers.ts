import { BiText } from '../types';

export type StoryPowerId =
  | 'builder-shield'
  | 'balance-beam'
  | 'redstone-spark'
  | 'loop-breaker'
  | 'scale-lens';

export interface StoryPowerDef {
  id: StoryPowerId;
  realmId: 'overworld' | 'market' | 'citadel' | 'codelab' | 'grade6';
  realmName: BiText;
  questIds: string[];
  name: BiText;
  shortName: BiText;
  color: string;
  accentBg: string;
  sceneTitle: BiText;
  sceneQuote: BiText;
  description: BiText;
}

export const STORY_POWERS: StoryPowerDef[] = [
  {
    id: 'builder-shield',
    realmId: 'overworld',
    realmName: { sv: 'Rike 1: Övervärlden', en: 'Realm 1: Overworld' },
    questIds: ['base-builder', 'world-coords', 'mirror-angles'],
    name: { sv: 'Byggarsköld', en: 'Builder Shield' },
    shortName: { sv: 'Sköld', en: 'Shield' },
    color: '#34d399',
    accentBg: '#86efac',
    sceneTitle: {
      sv: 'Byggarskölden återställd!',
      en: 'Builder Shield Restored!',
    },
    sceneQuote: {
      sv: 'Min gamla Byggarsköld! Nu kan vi blockera Glitchens stenmurar!',
      en: 'My old Builder Shield! Now we can block the Glitch’s stone barriers!',
    },
    description: {
      sv: 'Skyddar mot geometri- och blockbarriärer.',
      en: 'Breaks geometry & fortress block shields.',
    },
  },
  {
    id: 'balance-beam',
    realmId: 'market',
    realmName: { sv: 'Rike 2: Marknadsdalen', en: 'Realm 2: Market' },
    questIds: [
      'chest-fractions',
      'stack-master',
      'trading-scale',
      'clock-and-scales',
      'loot-probability',
    ],
    name: { sv: 'Balansstaven', en: 'Balance Beam' },
    shortName: { sv: 'Stav', en: 'Beam' },
    color: '#fbbf24',
    accentBg: '#fde047',
    sceneTitle: {
      sv: 'Balansstaven återställd!',
      en: 'Balance Beam Restored!',
    },
    sceneQuote: {
      sv: 'Balansstaven lyser igen! Ingen ekvation kan stoppa oss nu!',
      en: 'The Balance Beam shines again! No equation can stop us now!',
    },
    description: {
      sv: 'Jämnar ut och krossar ekvationssköldar.',
      en: 'Balances and shatters equation shields.',
    },
  },
  {
    id: 'redstone-spark',
    realmId: 'citadel',
    realmName: { sv: 'Rike 3: Redstone-citadellet', en: 'Realm 3: Citadel' },
    questIds: [
      'redstone-logic',
      'speedrun-decimals',
      'decimal-forge',
      'pattern-crafter',
    ],
    name: { sv: 'Redstone-gnista', en: 'Redstone Spark' },
    shortName: { sv: 'Gnista', en: 'Spark' },
    color: '#fb7185',
    accentBg: '#fda4af',
    sceneTitle: {
      sv: 'Redstone-gnistan återställd!',
      en: 'Redstone Spark Restored!',
    },
    sceneQuote: {
      sv: 'Känn kraften! Redstone-gnistan knäcker alla binära lås!',
      en: 'Feel that charge! The Redstone Spark cracks every binary lock!',
    },
    description: {
      sv: 'Kortsluter binära och redstone-sköldar.',
      en: 'Short-circuits binary & redstone shields.',
    },
  },
  {
    id: 'loop-breaker',
    realmId: 'codelab',
    realmName: { sv: 'Rike 4: Kodlabbet', en: 'Realm 4: Code Lab' },
    questIds: ['agent-coder', 'if-else-crafter', 'variable-lab', 'bug-hunter-spec'],
    name: { sv: 'Loop-brytaren', en: 'Loop Breaker' },
    shortName: { sv: 'Loop', en: 'Breaker' },
    color: '#38bdf8',
    accentBg: '#7dd3fc',
    sceneTitle: {
      sv: 'Loop-brytaren återställd!',
      en: 'Loop Breaker Restored!',
    },
    sceneQuote: {
      sv: 'Äntligen! Med Loop-brytaren kan vi stoppa Glitchens skenande kod!',
      en: 'At last! With the Loop Breaker we can stop the Glitch’s runaway code!',
    },
    description: {
      sv: 'Bryter oändliga kodloopar och buggar.',
      en: 'Breaks runaway code loops & bugs.',
    },
  },
  {
    id: 'scale-lens',
    realmId: 'grade6',
    realmName: { sv: 'Rike 5: Mästartoppen', en: 'Realm 5: Summit Peaks' },
    questIds: [
      'grade6-algebra',
      'grade6-percent-scale',
      'written-methods-tower',
      'grade6-angles-procode',
    ],
    name: { sv: 'Skal-linsen', en: 'Scale Lens' },
    shortName: { sv: 'Lins', en: 'Lens' },
    color: '#f59e0b',
    accentBg: '#fed7aa',
    sceneTitle: {
      sv: 'Skal-linsen återställd!',
      en: 'Scale Lens Restored!',
    },
    sceneQuote: {
      sv: 'Alla fem krafter är tillbaka! Nu är vi redo för Kapitel 2 och Glitchen!',
      en: 'All five powers are back! Now we’re ready for Chapter 2 and The Glitch!',
    },
    description: {
      sv: 'Avslöjar procent, skala och dolda svagheter.',
      en: 'Reveals percentages, map scale & weak points.',
    },
  },
];

/** Realms already finished grant their Story Powers right away! */
export function getEarnedStoryPowers(completedIds: string[]): StoryPowerId[] {
  const done = new Set(completedIds);
  return STORY_POWERS.filter((p) =>
    p.questIds.every((qId) => done.has(qId))
  ).map((p) => p.id);
}

/** Reads Equation Mine completed unit IDs from blockmath-path-v1 (never mutates it) */
export function getClearedEquationMineUnits(): number[] {
  try {
    const raw = localStorage.getItem('blockmath-path-v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.completedUnits)) {
        return parsed.completedUnits.filter((n: unknown) => typeof n === 'number');
      }
    }
  } catch {
    // ignore
  }
  return [];
}

export function hasEquationMineUnits1To4(): boolean {
  const units = new Set(getClearedEquationMineUnits());
  return [1, 2, 3, 4].every((id) => units.has(id));
}
