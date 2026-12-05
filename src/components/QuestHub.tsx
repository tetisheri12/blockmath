import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Box,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Dices,
  Film,
  FlipHorizontal2,
  Gauge,
  Gem,
  Layers,
  MapPin,
  Pickaxe,
  Play,
  Repeat,
  Scale,
  Skull,
  Sparkles,
  Store,
  Swords,
  Table2,
  Target,
  Terminal,
  Thermometer,
  Trophy,
  Zap,
} from 'lucide-react';
import { BlockTheme, Lang, Quest } from '../types';
import { QUESTS, UI_TEXT } from '../data/quests';
import { MentorLoadout } from '../data/store';
import { PlacementResult } from '../data/levelTest';
import { ProfessorVoxelAvatar } from './MentorArt';
import { WorldMapExplorer } from './WorldMapExplorer';
import { RealmOpeningId } from './RealmOpeningPage';
import { STORY_POWERS, StoryPowerId } from '../data/storyPowers';

interface Props {
  lang: Lang;
  mode: 'play' | 'map';
  playerName: string;
  completedIds: string[];
  loadout: MentorLoadout;
  storyPowers: StoryPowerId[];
  clearedMineUnitsCount: number;
  canStartFinalBattle: boolean;
  storyCompleted: boolean;
  placement: PlacementResult | null;
  onSelectQuest: (quest: Quest) => void;
  onStartQuestWithOpening: (quest: Quest) => void;
  onOpenMultArena: () => void;
  onOpenStore: () => void;
  onOpenCinema: () => void;
  onOpenEndingFilm: () => void;
  onOpenFinalBattle: () => void;
  onOpenLevelTest: () => void;
  onOpenDailyMission: () => void;
  onOpenEquationMine: () => void;
  onOpenRealmOpening: (realmId: RealmOpeningId) => void;
  dailyDoneToday: boolean;
  onSwitchToMap: () => void;
}

const THEME_ACCENTS: Record<
  BlockTheme,
  { iconBg: string; btn: string; badge: string }
> = {
  emerald: {
    iconBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35',
    btn: 'bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950',
    badge: 'text-emerald-300',
  },
  amber: {
    iconBg: 'bg-amber-500/20 text-amber-300 border-amber-400/35',
    btn: 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950',
    badge: 'text-amber-300',
  },
  sky: {
    iconBg: 'bg-sky-500/20 text-sky-300 border-sky-400/35',
    btn: 'bg-gradient-to-r from-sky-400 to-cyan-400 text-slate-950',
    badge: 'text-sky-300',
  },
  violet: {
    iconBg: 'bg-violet-500/20 text-violet-300 border-violet-400/35',
    btn: 'bg-gradient-to-r from-violet-400 to-purple-400 text-slate-950',
    badge: 'text-violet-300',
  },
  rose: {
    iconBg: 'bg-rose-500/20 text-rose-300 border-rose-400/35',
    btn: 'bg-gradient-to-r from-rose-400 to-pink-400 text-slate-950',
    badge: 'text-rose-300',
  },
  orange: {
    iconBg: 'bg-orange-500/20 text-orange-300 border-orange-400/35',
    btn: 'bg-gradient-to-r from-orange-400 to-amber-400 text-slate-950',
    badge: 'text-orange-300',
  },
  teal: {
    iconBg: 'bg-teal-500/20 text-teal-300 border-teal-400/35',
    btn: 'bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950',
    badge: 'text-teal-300',
  },
  indigo: {
    iconBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/35',
    btn: 'bg-gradient-to-r from-indigo-400 to-sky-400 text-slate-950',
    badge: 'text-indigo-300',
  },
  lime: {
    iconBg: 'bg-lime-500/20 text-lime-300 border-lime-400/35',
    btn: 'bg-gradient-to-r from-lime-400 to-emerald-400 text-slate-950',
    badge: 'text-lime-300',
  },
  fuchsia: {
    iconBg: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/35',
    btn: 'bg-gradient-to-r from-fuchsia-400 to-purple-400 text-slate-950',
    badge: 'text-fuchsia-300',
  },
};

const REALMS = [
  {
    id: 'overworld',
    short: { sv: '1. Övervärlden', en: '1. Overworld' },
    title: { sv: 'Rike 1: Övervärlden', en: 'Realm 1: Overworld Builders' },
    desc: {
      sv: 'Geometri, basbyggen, koordinater och symmetri.',
      en: 'Geometry, base building, coordinates, and symmetry.',
    },
    questIds: ['base-builder', 'world-coords', 'mirror-angles'],
  },
  {
    id: 'market',
    short: { sv: '2. Marknadsdalen', en: '2. Market' },
    title: { sv: 'Rike 2: Marknadsdalen', en: 'Realm 2: Market Marshes' },
    desc: {
      sv: 'Bråk, stackar av 64, balansvågen och sannolikhet.',
      en: 'Fractions, stacks of 64, equations, and probability.',
    },
    questIds: [
      'chest-fractions',
      'stack-master',
      'trading-scale',
      'loot-probability',
    ],
  },
  {
    id: 'citadel',
    short: { sv: '3. Citadellet', en: '3. Citadel' },
    title: { sv: 'Rike 3: Redstone-citadellet', en: 'Realm 3: Redstone Citadel' },
    desc: {
      sv: 'Binära lampor, decimaltal, hastighet och mönster.',
      en: 'Binary lamps, decimals, speed, and sequences.',
    },
    questIds: ['redstone-logic', 'speedrun-decimals', 'pattern-crafter'],
  },
  {
    id: 'codelab',
    short: { sv: '4. Kodlabbet', en: '4. Code Lab' },
    title: { sv: 'Rike 4: Kodlabbet', en: 'Realm 4: Code Lab' },
    desc: {
      sv: 'Programmera Minecraft-roboten, if/else och variabler.',
      en: 'Program the Minecraft Agent, if/else, and variables.',
    },
    questIds: ['agent-coder', 'if-else-crafter', 'variable-lab'],
  },
  {
    id: 'grade6',
    short: { sv: '5. Årskurs 6', en: '5. Grade 6' },
    title: { sv: 'Rike 5: Mästartoppen (Åk 6)', en: 'Realm 5: Summit Peaks (Grade 6)' },
    desc: {
      sv: 'Tuffare ekvationer, procentrabatter, skala 1:50 & funktioner.',
      en: 'Tougher equations, % discounts, 1:50 map scale & functions.',
    },
    questIds: ['grade6-algebra', 'grade6-percent-scale', 'grade6-angles-procode'],
  },
  {
    id: 'chapter2',
    short: { sv: '6. Kap 2: Slutboss!', en: '6. Ch 2: Final Boss!' },
    title: { sv: 'Kapitel 2: Den Skenande Loopen', en: 'Chapter 2: The Runaway Loop' },
    desc: {
      sv: 'Negativa tal, tabeller, median/typvärde, 3D-volym, enheter & Slutbossen mot Glitchen!',
      en: 'Negative numbers, tables, median/mode, 3D volume, units & Final Boss against The Glitch!',
    },
    questIds: [
      'frost-negatives',
      'data-vault',
      'master-measurements',
      'boss-runaway-loop',
    ],
  },
];

const QuestIcon: React.FC<{ icon: Quest['icon'] }> = ({ icon }) => {
  if (icon === 'pickaxe') return <Pickaxe className="w-5 h-5" />;
  if (icon === 'chest') return <Box className="w-5 h-5" />;
  if (icon === 'compass') return <Compass className="w-5 h-5" />;
  if (icon === 'zap') return <Zap className="w-5 h-5" />;
  if (icon === 'layers') return <Layers className="w-5 h-5" />;
  if (icon === 'mirror') return <FlipHorizontal2 className="w-5 h-5" />;
  if (icon === 'dice') return <Dices className="w-5 h-5" />;
  if (icon === 'gauge') return <Gauge className="w-5 h-5" />;
  if (icon === 'repeat') return <Repeat className="w-5 h-5" />;
  if (icon === 'bot') return <Bot className="w-5 h-5" />;
  if (icon === 'cpu') return <Cpu className="w-5 h-5" />;
  if (icon === 'terminal') return <Terminal className="w-5 h-5" />;
  if (icon === 'thermometer') return <Thermometer className="w-5 h-5" />;
  if (icon === 'table') return <Table2 className="w-5 h-5" />;
  if (icon === 'cube') return <Box className="w-5 h-5" />;
  if (icon === 'skull') return <Skull className="w-5 h-5" />;
  return <Scale className="w-5 h-5" />;
};

export const QuestHub: React.FC<Props> = ({
  lang,
  mode,
  playerName,
  completedIds,
  loadout,
  storyPowers,
  clearedMineUnitsCount,
  canStartFinalBattle,
  storyCompleted,
  placement,
  onSelectQuest,
  onStartQuestWithOpening,
  onOpenMultArena,
  onOpenStore,
  onOpenCinema,
  onOpenEndingFilm,
  onOpenFinalBattle,
  onOpenLevelTest,
  onOpenDailyMission,
  onOpenEquationMine,
  onOpenRealmOpening,
  dailyDoneToday,
  onSwitchToMap,
}) => {
  // Default to Realm 1 (or Grade 6 if Level 3!) on the Map tab — NEVER dump 16 boxes at once!
  const [selectedRealm, setSelectedRealm] = useState<string>(
    placement?.level === 3 ? 'grade6' : 'overworld'
  );
  const realmQuestsRef = useRef<HTMLElement>(null);

  const handleSelectRealm = (id: string) => {
    const next = id === 'all' ? 'overworld' : id;
    setSelectedRealm(next);
    window.setTimeout(() => {
      realmQuestsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 60);
  };

  // Build active path quests (from Level Test or default starter path)
  const pathIds = placement?.pathQuestIds ?? [
    'base-builder',
    'chest-fractions',
    'world-coords',
    'trading-scale',
    'redstone-logic',
    'agent-coder',
  ];

  const pathQuests = pathIds
    .map((id) => QUESTS.find((q) => q.id === id))
    .filter((q): q is Quest => Boolean(q));

  const nextQuest =
    pathQuests.find((q) => !completedIds.includes(q.id)) ??
    pathQuests[0] ??
    QUESTS[0];

  const nextAccent = THEME_ACCENTS[nextQuest.theme];

  // =========================================================
  // TAB 1: FOCUSED "PLAY" JOURNEY (Clean, airy, zero box-overload)
  // =========================================================
  if (mode === 'play') {
    return (
      <div className="max-w-3xl mx-auto flex flex-col gap-7 animate-slide-up">
        {/* Open Borderless Mentor Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenStore}
              className="group relative"
              title={lang === 'sv' ? 'Uppgradera Professor Voxel' : 'Upgrade Professor Voxel'}
            >
              <ProfessorVoxelAvatar
                mood="happy"
                size="md"
                loadout={loadout}
                storyPowers={storyPowers}
              />
              <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <Store className="w-3.5 h-3.5" />
              </span>
            </button>

            <div>
              <h1 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {playerName
                  ? lang === 'sv'
                    ? `Hej ${playerName}!`
                    : `Hey ${playerName}!`
                  : lang === 'sv'
                  ? 'Redo för uppdrag?'
                  : 'Ready for a quest?'}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-xs font-semibold text-slate-400">
                <span className="text-emerald-300 font-bold">
                  {completedIds.length}/{QUESTS.length}{' '}
                  {UI_TEXT.questsDone[lang]}
                </span>
                {placement && (
                  <>
                    <span>•</span>
                    <span className="text-amber-300 font-bold inline-flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5" />
                      {placement.levelTitle[lang]}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Subtle Utility Pills */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCinema}
              className="px-3.5 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-violet-300 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Film className="w-3.5 h-3.5" />
              {lang === 'sv' ? 'Story' : 'Story'}
            </button>
            <button
              type="button"
              onClick={onOpenLevelTest}
              className="px-3.5 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-sky-300 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Target className="w-3.5 h-3.5" />
              {placement
                ? lang === 'sv'
                  ? 'Nytt test'
                  : 'Retake Test'
                : lang === 'sv'
                ? 'Nivåtest'
                : 'Level Test'}
            </button>
          </div>
        </div>

        {/* TODAY'S DAILY MISSION (Endless procedural Lgr22 generator: 5 core + 2 new topics + 1 Boss!) */}
        <button
          type="button"
          onClick={onOpenDailyMission}
          className="voxel-btn w-full text-left p-5 rounded-[24px] bg-gradient-to-r from-violet-500/20 via-indigo-950/90 to-emerald-950/70 border border-violet-400/45 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/25 border border-violet-300/50 text-violet-200 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-pixel text-base sm:text-lg font-extrabold text-white">
                  {lang === 'sv'
                    ? 'Dagens Uppdrag (8 nya tal)'
                    : 'Today’s Mission (8 Fresh Questions)'}
                </span>
                {dailyDoneToday && (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    ✓ {lang === 'sv' ? 'Klar idag' : 'Done today'}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-300 mt-0.5">
                {lang === 'sv'
                  ? 'Negativa tal, median, volym, enheter, avrundning & 1 Boss-problem — nya tal varje gång!'
                  : 'Negative numbers, median/mode, volume, units, rounding & 1 Boss problem — fresh numbers every run!'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-violet-300 shrink-0" />
        </button>

        {/* EQUATION MINE (7-unit algebra course + endless Deep Mine, typed answers!) */}
        <button
          type="button"
          onClick={onOpenEquationMine}
          className="voxel-btn w-full min-h-[44px] text-left p-5 rounded-[24px] bg-gradient-to-r from-amber-500/20 via-slate-900/95 to-cyan-950/70 border border-amber-400/45 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/25 border border-amber-300/50 text-amber-200 flex items-center justify-center shrink-0">
              <Pickaxe className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-pixel text-base sm:text-lg font-extrabold text-white">
                  {lang === 'sv'
                    ? 'Ekvationsgruvan (7 nivåer + Djupgruvan)'
                    : 'Equation Mine (7 Units + Deep Mine)'}
                </span>
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950">
                  {lang === 'sv' ? 'NY' : 'NEW'}
                </span>
              </div>
              <p className="text-sm sm:text-base text-slate-300 mt-0.5">
                {lang === 'sv'
                  ? 'Från x + 7 = 19 till två obekanta (x och y). Skriv svaret själv — ingen gissning!'
                  : 'From x + 7 = 19 up to two unknowns (x & y). Type your answers — no tapping until green!'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-amber-300 shrink-0" />
        </button>

        {/* STORY POWERS & FINAL BATTLE TRACKER (Separate from Store powers!) */}
        <div className="p-5 rounded-[24px] quest-card border border-fuchsia-400/35 flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-fuchsia-300" />
              <span className="font-pixel text-base sm:text-lg font-extrabold text-white">
                {storyCompleted
                  ? lang === 'sv'
                    ? 'Berättelsen klar! Smaragdfyren lyser!'
                    : 'Story Complete! The Beacon Shines!'
                  : lang === 'sv'
                  ? 'Professorns 5 krafter & Slutstriden'
                  : 'Professor’s 5 Powers & Final Battle'}
              </span>
            </div>
            <span className="text-xs sm:text-sm font-bold text-fuchsia-200">
              {storyPowers.length}/5 {lang === 'sv' ? 'krafter' : 'powers'} •{' '}
              {lang === 'sv' ? 'Gruvan' : 'Mine'} {clearedMineUnitsCount}/4
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {STORY_POWERS.map((p) => {
              const has = storyPowers.includes(p.id);
              return (
                <span
                  key={p.id}
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    has
                      ? 'text-[#2a2233] border-[#2a2233]'
                      : 'bg-slate-900/90 text-slate-400 border-slate-700'
                  }`}
                  style={has ? { backgroundColor: p.accentBg } : undefined}
                >
                  {has ? '✓ ' : '🔒 '}
                  {p.name[lang]}
                </span>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {canStartFinalBattle ? (
              <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onOpenFinalBattle}
                  className="voxel-btn min-h-[44px] px-5 py-2 rounded-full bg-gradient-to-r from-fuchsia-400 to-amber-300 text-slate-950 font-pixel font-extrabold text-sm inline-flex items-center gap-2"
                >
                  <Skull className="w-4 h-4" />
                  {storyCompleted
                    ? lang === 'sv'
                      ? 'Spela slutstriden igen'
                      : 'Replay Final Battle'
                    : lang === 'sv'
                    ? 'Starta Slutstriden mot Glitchen!'
                    : 'Start Final Battle: The Glitch!'}
                </button>
                {storyCompleted && (
                  <button
                    type="button"
                    onClick={onOpenEndingFilm}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-emerald-200 font-bold text-sm inline-flex items-center gap-1.5"
                  >
                    <Film className="w-4 h-4" />
                    {lang === 'sv' ? 'Se slutfilmen' : 'Watch Ending Film'}
                  </button>
                )}
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-300">
                {lang === 'sv'
                  ? 'Klara Rike 1–5 (5 krafter) + Ekvationsgruvan nivå 1–4 för att låsa upp slutstriden mot Glitchen.'
                  : 'Finish Realms 1–5 (all 5 powers) + Equation Mine units 1–4 to unlock the Final Battle against The Glitch.'}
              </p>
            )}
          </div>
        </div>

        {/* ONE HERO CARD: "UP NEXT" MISSION */}
        <div className="p-6 sm:p-8 rounded-[28px] workbench-surface border border-sky-400/30 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-sky-300">
              <Sparkles className="w-4 h-4" />
              {lang === 'sv' ? 'Nästa på din stig' : 'Up Next On Your Path'}
            </span>
            <span className="text-xs font-bold text-slate-400">
              {nextQuest.lgrTag[lang]}
            </span>
          </div>

          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 ${nextAccent.iconBg}`}
            >
              <QuestIcon icon={nextQuest.icon} />
            </div>
            <div>
              <h2 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {nextQuest.title[lang]}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                {nextQuest.subtitle[lang]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3 text-sm font-bold text-emerald-300">
              {completedIds.includes(nextQuest.id) ? (
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" />
                  {UI_TEXT.completed[lang]}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1">
                  <Gem className="w-4 h-4" /> +{nextQuest.emeraldReward}
                </span>
              )}
              <span className="text-slate-500">•</span>
              <span className="text-sky-300 inline-flex items-center gap-1">
                <Code2 className="w-4 h-4" /> {nextQuest.codingBridge[lang]}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onStartQuestWithOpening(nextQuest)}
              className={`voxel-btn w-full sm:w-auto px-7 py-3.5 rounded-full font-pixel font-extrabold text-base inline-flex items-center justify-center gap-2 shadow-lg ${nextAccent.btn}`}
            >
              <Play className="w-4 h-4 fill-current" />
              {completedIds.includes(nextQuest.id)
                ? UI_TEXT.replayQuest[lang]
                : UI_TEXT.startQuest[lang]}
            </button>
          </div>
        </div>

        {/* Clean Level Test Prompt (only if not taken yet) */}
        {!placement && (
          <button
            type="button"
            onClick={onOpenLevelTest}
            className="w-full text-left px-5 py-4 rounded-2xl bg-sky-500/10 hover:bg-sky-500/15 border border-sky-400/30 flex items-center justify-between gap-3 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-sky-300 shrink-0" />
              <div>
                <div className="text-sm font-bold text-white">
                  {lang === 'sv'
                    ? 'Gör 2-min nivåtestet (+25 💎)'
                    : 'Take the 2-min Level Test (+25 💎)'}
                </div>
                <div className="text-xs text-slate-400">
                  {lang === 'sv'
                    ? 'Se om du är redo för Årskurs 6 och få din personliga stig'
                    : 'See if you’re ready for Grade 6 & get your personalized path'}
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-sky-300 shrink-0" />
          </button>
        )}

        {/* Clean List: Your Journey Steps (no nested box walls!) */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              {placement
                ? lang === 'sv'
                  ? 'Din personliga stig'
                  : 'Your Learning Path'
                : lang === 'sv'
                ? 'Rekommenderad stig'
                : 'Recommended Path'}
            </h3>
            <button
              type="button"
              onClick={onSwitchToMap}
              className="text-xs font-bold text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
            >
              {lang === 'sv' ? 'Alla 6 riken' : 'All 6 Realms'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-3xl quest-card border border-slate-800/90 divide-y divide-slate-800/80 overflow-hidden">
            {/* Optional Daily Times Table Warmup Row */}
            <button
              type="button"
              onClick={onOpenMultArena}
              className="w-full px-5 py-4 hover:bg-amber-500/10 flex items-center justify-between gap-3 transition-colors text-left"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
                  <Swords className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-amber-200 truncate">
                    {lang === 'sv'
                      ? 'Daglig uppvärmning: Multiplikationsarenan'
                      : 'Daily Warmup: Multiplication Arena'}
                  </div>
                  <div className="text-xs text-slate-400 truncate">
                    {lang === 'sv'
                      ? 'Tabeller 1–12 • 60s Speedrun & blockknep'
                      : 'Times tables 1–12 • 60s Speedrun & block visuals'}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-amber-300/80 shrink-0" />
            </button>

            {pathQuests.map((quest, idx) => {
              const done = completedIds.includes(quest.id);
              const isCurrent = quest.id === nextQuest.id;
              return (
                <button
                  key={quest.id}
                  type="button"
                  onClick={() => onSelectQuest(quest)}
                  className="w-full px-5 py-4 hover:bg-slate-800/50 flex items-center justify-between gap-3 transition-colors text-left"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-full font-pixel font-bold text-xs flex items-center justify-center shrink-0 ${
                        done
                          ? 'bg-emerald-500 text-slate-950'
                          : isCurrent
                          ? 'bg-sky-400 text-slate-950'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">
                        {quest.title[lang]}
                      </div>
                      <div className="text-xs text-slate-400 truncate">
                        {quest.lgrTag[lang]} • {quest.steps.length}{' '}
                        {lang === 'sv' ? 'steg' : 'steps'}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Mobile Story & Level Test quick links */}
          <div className="flex sm:hidden items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenCinema}
              className="px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-violet-300 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Film className="w-3.5 h-3.5" />
              {lang === 'sv' ? 'Se Story' : 'Watch Story'}
            </button>
            <button
              type="button"
              onClick={onOpenLevelTest}
              className="px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-sky-300 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Target className="w-3.5 h-3.5" />
              {lang === 'sv' ? 'Nivåtest' : 'Level Test'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // TAB 2: "WORLDS / KARTA" (Interactive Map + 1 Selected Realm at a Time!)
  // =========================================================
  const activeRealmObj =
    REALMS.find((r) => r.id === selectedRealm) ?? REALMS[0];
  const activeRealmQuests = activeRealmObj.questIds
    .map((id) => QUESTS.find((q) => q.id === id))
    .filter((q): q is Quest => Boolean(q));

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6 animate-slide-up">
      {/* Interactive World Map & Lore Explorer */}
      <WorldMapExplorer
        lang={lang}
        selectedRealm={selectedRealm}
        onSelectRealm={handleSelectRealm}
        completedIds={completedIds}
        onOpenCinema={onOpenCinema}
      />

      {/* Horizontal Scrollable Realm Switcher (44px+ touch targets) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {REALMS.map((realm) => {
          const active = activeRealmObj.id === realm.id;
          return (
            <button
              key={realm.id}
              type="button"
              onClick={() => handleSelectRealm(realm.id)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-bold border whitespace-nowrap inline-flex items-center gap-1.5 transition-all ${
                active
                  ? 'bg-white text-slate-950 border-white shadow-sm'
                  : 'bg-slate-900/80 text-slate-200 border-slate-700/80 hover:border-slate-500'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              {realm.short[lang]}
            </button>
          );
        })}
      </div>

      {/* Selected Realm Quests (scrolls smoothly into view on realm pick!) */}
      <section ref={realmQuestsRef} className="flex flex-col gap-4 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-pixel text-xl sm:text-2xl font-bold text-white">
              {activeRealmObj.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-0.5">
              {activeRealmObj.desc[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenRealmOpening(activeRealmObj.id as RealmOpeningId)
            }
            className="min-h-[44px] px-5 py-2 rounded-full bg-[#c3b2ff] hover:brightness-105 text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_4px_0_#2a2233] active:translate-y-[2px] active:shadow-[0_2px_0_#2a2233] font-bold text-sm inline-flex items-center gap-2 transition-all shrink-0"
            style={{ fontFamily: "'Fredoka', 'Space Grotesk', sans-serif" }}
          >
            <Sparkles className="w-4 h-4" />
            {lang === 'sv' ? 'Öppna rikesskärm' : 'Mission Opening'}
          </button>
        </div>

        {activeRealmObj.id === 'chapter2' &&
          storyPowers.length < 5 &&
          !activeRealmObj.questIds.some((id) => completedIds.includes(id)) ? (
          <div className="p-6 rounded-3xl quest-card border border-fuchsia-400/40 text-center flex flex-col items-center gap-3">
            <Skull className="w-10 h-10 text-fuchsia-300" />
            <h3 className="font-pixel text-xl font-extrabold text-white">
              {lang === 'sv'
                ? 'Kapitel 2 öppnas när alla 5 krafter är tillbaka!'
                : 'Chapter 2 opens once Professor Voxel has all 5 powers!'}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 max-w-md">
              {lang === 'sv'
                ? `Du har återställt ${storyPowers.length} av 5 krafter. Klara Rike 1–5 för att låsa upp Kapitel 2!`
                : `You have restored ${storyPowers.length} of 5 powers. Finish Realms 1–5 to unlock Chapter 2!`}
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeRealmQuests.map((quest) => {
            const acc = THEME_ACCENTS[quest.theme];
            const isDone = completedIds.includes(quest.id);

            return (
              <div
                key={quest.id}
                className="p-5 rounded-3xl quest-card border border-slate-800 hover:border-sky-400/50 transition-all flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${acc.iconBg}`}
                    >
                      <QuestIcon icon={quest.icon} />
                    </div>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                        <CheckCircle2 className="w-4 h-4" />
                        {UI_TEXT.completed[lang]}
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-slate-400">
                        {quest.lgrTag[lang]}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-pixel text-lg font-bold text-white leading-snug">
                      {quest.title[lang]}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {quest.subtitle[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                  {isDone ? (
                    <span className="text-xs font-bold text-slate-400">
                      {lang === 'sv' ? 'Redan klar' : 'Already earned'}
                    </span>
                  ) : (
                    <span className="text-sm font-bold text-emerald-300 inline-flex items-center gap-1">
                      <Gem className="w-4 h-4" /> +{quest.emeraldReward}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectQuest(quest)}
                    className={`voxel-btn min-h-[44px] px-5 py-2 rounded-full text-sm font-extrabold inline-flex items-center gap-1.5 ${acc.btn}`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {isDone
                      ? UI_TEXT.replayQuest[lang]
                      : UI_TEXT.startQuest[lang]}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </section>
    </div>
  );
};
