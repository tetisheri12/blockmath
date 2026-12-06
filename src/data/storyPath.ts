import { BiText } from '../types';
import { StoryPowerId } from './storyPowers';
import { RealmOpeningId } from '../components/RealmOpeningPage';

export type StoryStopId =
  | 'overworld'
  | 'market'
  | 'mine-1-2'
  | 'citadel'
  | 'codelab'
  | 'mine-3-4'
  | 'summit'
  | 'chapter2'
  | 'final';

export interface StoryPathStop {
  id: StoryStopId;
  order: number; // 1..9
  kind: 'realm' | 'mine' | 'final';
  openingRealmId: RealmOpeningId;
  title: BiText;
  shortTitle: BiText;
  rewardLabel: BiText;
  whyNext: BiText;
  questIds?: string[];
  requiredMineUnits?: number[];
  storyPowerId?: StoryPowerId;
}

export const STORY_PATH_STOPS: StoryPathStop[] = [
  {
    id: 'overworld',
    order: 1,
    kind: 'realm',
    openingRealmId: 'overworld',
    title: { sv: 'Övervärlden', en: 'Overworld Builders' },
    shortTitle: { sv: '1. Övervärlden', en: '1. Overworld' },
    rewardLabel: { sv: 'Byggarsköld', en: 'Builder Shield' },
    whyNext: {
      sv: 'Börja i Övervärlden för att vinna tillbaka min Byggarsköld!',
      en: 'Start in the Overworld to win back my Builder Shield!',
    },
    questIds: ['base-builder', 'world-coords', 'mirror-angles'],
    storyPowerId: 'builder-shield',
  },
  {
    id: 'market',
    order: 2,
    kind: 'realm',
    openingRealmId: 'market',
    title: { sv: 'Marknadsdalen', en: 'Market Marshes' },
    shortTitle: { sv: '2. Marknadsdalen', en: '2. Market' },
    rewardLabel: { sv: 'Balansstaven', en: 'Balance Beam' },
    whyNext: {
      sv: 'Nästa stopp: Marknadsdalen — där ligger min Balansstav!',
      en: 'Next stop: Market Marshes — my Balance Beam is waiting there!',
    },
    questIds: [
      'chest-fractions',
      'stack-master',
      'trading-scale',
      'clock-and-scales',
      'loot-probability',
    ],
    storyPowerId: 'balance-beam',
  },
  {
    id: 'mine-1-2',
    order: 3,
    kind: 'mine',
    openingRealmId: 'equation-mine',
    title: { sv: 'Ekvationsgruvan (Nivå 1–2)', en: 'Equation Mine (Units 1–2)' },
    shortTitle: { sv: '3. Gruvan 1–2', en: '3. Mine 1–2' },
    rewardLabel: { sv: 'Nyckeldel 1/2', en: 'Vault Key 1/2' },
    whyNext: {
      sv: 'Dags att gräva fram första delen av nyckeln i Ekvationsgruvan (nivå 1–2)!',
      en: 'Time to dig out the first half of the Final Battle key in Equation Mine (units 1–2)!',
    },
    requiredMineUnits: [1, 2],
  },
  {
    id: 'citadel',
    order: 4,
    kind: 'realm',
    openingRealmId: 'citadel',
    title: { sv: 'Redstone-citadellet', en: 'Redstone Citadel' },
    shortTitle: { sv: '4. Citadellet', en: '4. Citadel' },
    rewardLabel: { sv: 'Redstone-gnista', en: 'Redstone Spark' },
    whyNext: {
      sv: 'Mot Redstone-citadellet för att väcka min Redstone-gnista!',
      en: 'Head to Redstone Citadel to rekindle my Redstone Spark!',
    },
    questIds: [
      'redstone-logic',
      'speedrun-decimals',
      'decimal-forge',
      'pattern-crafter',
    ],
    storyPowerId: 'redstone-spark',
  },
  {
    id: 'codelab',
    order: 5,
    kind: 'realm',
    openingRealmId: 'codelab',
    title: { sv: 'Kodlabbet', en: 'Code Lab' },
    shortTitle: { sv: '5. Kodlabbet', en: '5. Code Lab' },
    rewardLabel: { sv: 'Loop-brytaren', en: 'Loop Breaker' },
    whyNext: {
      sv: 'Upp till Kodlabbet — vi behöver Loop-brytaren för att stoppa Glitchen!',
      en: 'Up to Code Lab — we need the Loop Breaker to stop The Glitch!',
    },
    questIds: ['agent-coder', 'if-else-crafter', 'variable-lab', 'bug-hunter-spec'],
    storyPowerId: 'loop-breaker',
  },
  {
    id: 'mine-3-4',
    order: 6,
    kind: 'mine',
    openingRealmId: 'equation-mine',
    title: { sv: 'Ekvationsgruvan (Nivå 3–4)', en: 'Equation Mine (Units 3–4)' },
    shortTitle: { sv: '6. Gruvan 3–4', en: '6. Mine 3–4' },
    rewardLabel: { sv: 'Nyckeldel 2/2', en: 'Vault Key 2/2' },
    whyNext: {
      sv: 'Tillbaka ner i Ekvationsgruvan (nivå 3–4) för att färdigställa nyckeln!',
      en: 'Back into Equation Mine (units 3–4) to finish forging the Vault Key!',
    },
    requiredMineUnits: [3, 4],
  },
  {
    id: 'summit',
    order: 7,
    kind: 'realm',
    openingRealmId: 'grade6',
    title: { sv: 'Mästartoppen', en: 'Summit Peaks' },
    shortTitle: { sv: '7. Mästartoppen', en: '7. Summit' },
    rewardLabel: { sv: 'Skal-linsen', en: 'Scale Lens' },
    whyNext: {
      sv: 'Sista kraften! Klättra upp till Mästartoppen och hämta min Skal-lins!',
      en: 'The final power! Climb Summit Peaks to win back my Scale Lens!',
    },
    questIds: [
      'grade6-algebra',
      'grade6-percent-scale',
      'written-methods-tower',
      'grade6-angles-procode',
    ],
    storyPowerId: 'scale-lens',
  },
  {
    id: 'chapter2',
    order: 8,
    kind: 'realm',
    openingRealmId: 'chapter2',
    title: { sv: 'Kapitel 2: Skenande Loopen', en: 'Chapter 2: Runaway Loop' },
    shortTitle: { sv: '8. Kapitel 2', en: '8. Chapter 2' },
    rewardLabel: { sv: 'Glitchens port', en: 'Glitch’s Gate' },
    whyNext: {
      sv: 'Alla fem krafter är tillbaka! Ta dig igenom Kapitel 2 fram till Glitchen!',
      en: 'All five powers are back! Break through Chapter 2 to reach The Glitch!',
    },
    questIds: [
      'frost-negatives',
      'data-vault',
      'chart-observatory',
      'master-measurements',
      'boss-runaway-loop',
    ],
  },
  {
    id: 'final',
    order: 9,
    kind: 'final',
    openingRealmId: 'chapter2',
    title: { sv: 'Slutstriden: The Glitch', en: 'Final Battle: The Glitch' },
    shortTitle: { sv: '9. SLUTSTRID', en: '9. FINAL' },
    rewardLabel: { sv: 'Smaragdfyren', en: 'Emerald Beacon' },
    whyNext: {
      sv: 'Allt du har lärt dig leder hit — dags att krossa Glitchens fem sköldar!',
      en: 'Everything you earned leads here — time to shatter The Glitch’s five shields!',
    },
  },
];

export type StopStatus = 'done' | 'current' | 'locked';

export interface StopEvaluation {
  stop: StoryPathStop;
  status: StopStatus;
  doneCount: number;
  totalCount: number;
}

export function evaluateStoryPath(
  completedQuestIds: string[],
  clearedMineUnits: number[],
  storyCompleted: boolean
): {
  stops: StopEvaluation[];
  currentStop: StoryPathStop;
  allDone: boolean;
} {
  const qSet = new Set(completedQuestIds);
  const mSet = new Set(clearedMineUnits);

  const rawDone = STORY_PATH_STOPS.map((stop) => {
    if (stop.kind === 'realm' && stop.questIds) {
      const doneCount = stop.questIds.filter((id) => qSet.has(id)).length;
      return {
        stop,
        isDone: doneCount >= stop.questIds.length,
        doneCount,
        totalCount: stop.questIds.length,
      };
    }
    if (stop.kind === 'mine' && stop.requiredMineUnits) {
      const doneCount = stop.requiredMineUnits.filter((u) => mSet.has(u)).length;
      return {
        stop,
        isDone: doneCount >= stop.requiredMineUnits.length,
        doneCount,
        totalCount: stop.requiredMineUnits.length,
      };
    }
    return {
      stop,
      isDone: storyCompleted,
      doneCount: storyCompleted ? 1 : 0,
      totalCount: 1,
    };
  });

  const firstIncompleteIdx = rawDone.findIndex((r) => !r.isDone);
  const allDone = firstIncompleteIdx === -1;

  const stops: StopEvaluation[] = rawDone.map((r, idx) => {
    let status: StopStatus;
    if (r.isDone) status = 'done';
    else if (idx === firstIncompleteIdx) status = 'current';
    else status = 'locked';
    return {
      stop: r.stop,
      status,
      doneCount: r.doneCount,
      totalCount: r.totalCount,
    };
  });

  const currentStop =
    firstIncompleteIdx >= 0
      ? STORY_PATH_STOPS[firstIncompleteIdx]
      : STORY_PATH_STOPS[STORY_PATH_STOPS.length - 1];

  return { stops, currentStop, allDone };
}
