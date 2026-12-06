import React, { useRef, useState } from 'react';
import {
  Bot,
  Box,
  CheckCircle2,
  ChevronRight,
  Compass,
  Cpu,
  Dices,
  Film,
  FlipHorizontal2,
  Gauge,
  Gem,
  Layers,
  Lock,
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
import {
  evaluateStoryPath,
  StoryPathStop,
} from '../data/storyPath';

interface Props {
  lang: Lang;
  mode: 'play' | 'map';
  playerName: string;
  completedIds: string[];
  clearedMineUnits: number[];
  loadout: MentorLoadout;
  storyPowers: StoryPowerId[];
  dailyChargePct: number;
  storyCompleted: boolean;
  placement: PlacementResult | null;
  onSelectQuest: (quest: Quest) => void;
  onOpenStop: (stop: StoryPathStop) => void;
  onOpenMultArena: () => void;
  onOpenStore: () => void;
  onOpenCinema: () => void;
  onOpenEndingFilm: () => void;
  onOpenLevelTest: () => void;
  onOpenDailyMission: () => void;
  onOpenEquationMine: () => void;
  onOpenMathTools: () => void;
  onOpenRealmOpening: (realmId: RealmOpeningId) => void;
  dailyDoneToday: boolean;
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
      'clock-and-scales',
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
    questIds: ['redstone-logic', 'speedrun-decimals', 'decimal-forge', 'pattern-crafter'],
  },
  {
    id: 'codelab',
    short: { sv: '4. Kodlabbet', en: '4. Code Lab' },
    title: { sv: 'Rike 4: Kodlabbet', en: 'Realm 4: Code Lab' },
    desc: {
      sv: 'Programmera Minecraft-roboten, if/else och variabler.',
      en: 'Program the Minecraft Agent, if/else, and variables.',
    },
    questIds: ['agent-coder', 'if-else-crafter', 'variable-lab', 'bug-hunter-spec'],
  },
  {
    id: 'grade6',
    short: { sv: '5. Årskurs 6', en: '5. Grade 6' },
    title: { sv: 'Rike 5: Mästartoppen (Åk 6)', en: 'Realm 5: Summit Peaks (Grade 6)' },
    desc: {
      sv: 'Tuffare ekvationer, procentrabatter, skala 1:50 & funktioner.',
      en: 'Tougher equations, % discounts, 1:50 map scale & functions.',
    },
    questIds: ['grade6-algebra', 'grade6-percent-scale', 'written-methods-tower', 'grade6-angles-procode'],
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
      'chart-observatory',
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
  clearedMineUnits,
  loadout,
  storyPowers,
  dailyChargePct,
  storyCompleted,
  placement,
  onSelectQuest,
  onOpenStop,
  onOpenMultArena,
  onOpenStore,
  onOpenCinema,
  onOpenEndingFilm,
  onOpenLevelTest,
  onOpenDailyMission,
  onOpenEquationMine,
  onOpenMathTools,
  onOpenRealmOpening,
  dailyDoneToday,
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

  const pathEval = evaluateStoryPath(
    completedIds,
    clearedMineUnits,
    storyCompleted
  );

  // =========================================================
  // TAB 1: UNIFIED LINEAR STORY PATH MAP (One Goal, Zero Competing Cards!)
  // =========================================================
  if (mode === 'play') {
    const currentStop = pathEval.currentStop;
    const completedStopsCount = pathEval.stops.filter(
      (s) => s.status === 'done'
    ).length;

    return (
      <div className="max-w-3xl mx-auto flex flex-col gap-6 animate-slide-up">
        {/* Compact Mentor Header + Story Power Count */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenStore}
              className="group relative"
              title={
                lang === 'sv'
                  ? 'Ändra Professor Voxels utseende'
                  : 'Customize Professor Voxel’s look'
              }
            >
              <ProfessorVoxelAvatar
                mood={storyCompleted ? 'celebrate' : 'happy'}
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
                  ? 'Rädda Smaragdfyren!'
                  : 'Restore the Beacon!'}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-xs sm:text-sm font-semibold text-slate-400">
                <span className="text-emerald-300 font-bold">
                  {completedStopsCount}/{pathEval.stops.length}{' '}
                  {lang === 'sv' ? 'stopp klara' : 'stops done'}
                </span>
                <span>•</span>
                <span className="text-fuchsia-300 font-bold">
                  {storyPowers.length}/5 {lang === 'sv' ? 'krafter' : 'powers'}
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

          {/* Subtle Utility Pills (44px+ iPad targets) */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={storyCompleted ? onOpenEndingFilm : onOpenCinema}
              className="min-h-[44px] px-4 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-violet-300 text-sm font-bold inline-flex items-center gap-1.5"
            >
              <Film className="w-4 h-4" />
              {storyCompleted
                ? lang === 'sv'
                  ? 'Slutfilm'
                  : 'Ending'
                : lang === 'sv'
                ? 'Introfilm'
                : 'Story'}
            </button>
            {!placement && (
              <button
                type="button"
                onClick={onOpenLevelTest}
                className="min-h-[44px] px-4 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-sky-300 text-sm font-bold inline-flex items-center gap-1.5"
              >
                <Target className="w-4 h-4" />
                {lang === 'sv' ? 'Nivåtest' : 'Skills Check'}
              </button>
            )}
          </div>
        </div>

        {/* ONE SINGLE PRIMARY GOAL CARD: Current Stop on the Story Path */}
        <div className="p-6 sm:p-7 rounded-[28px] workbench-surface border border-amber-400/35 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-300">
              <Sparkles className="w-4 h-4" />
              {pathEval.allDone
                ? lang === 'sv'
                  ? 'Berättelsen är klar!'
                  : 'Story Complete!'
                : lang === 'sv'
                ? `Nästa stopp (${currentStop.order}/9)`
                : `Your Next Stop (${currentStop.order}/9)`}
            </span>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-emerald-300">
              {lang === 'sv' ? 'Belöning:' : 'Reward:'}{' '}
              {currentStop.rewardLabel[lang]}
            </span>
          </div>

          <div>
            <h2 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {pathEval.allDone
                ? lang === 'sv'
                  ? 'Smaragdfyren lyser igen!'
                  : 'The Emerald Beacon Shines!'
                : currentStop.title[lang]}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-200 leading-relaxed">
              {pathEval.allDone
                ? lang === 'sv'
                  ? 'Du återställde alla 5 krafter och besegrade Glitchen! Dagens Laddning och Djupgruvan är alltid öppna.'
                  : 'You restored all 5 powers and defeated The Glitch! Daily Charge and Deep Mine stay open whenever you want more.'
                : currentStop.whyNext[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {pathEval.allDone ? (
              <>
                <button
                  type="button"
                  onClick={onOpenEndingFilm}
                  className="voxel-btn min-h-[48px] px-6 py-3 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center gap-2"
                >
                  <Film className="w-4 h-4" />
                  {lang === 'sv' ? 'Se slutfilmen' : 'Watch Ending Film'}
                </button>
                <button
                  type="button"
                  onClick={onOpenEquationMine}
                  className="voxel-btn min-h-[48px] px-5 py-3 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-pixel font-extrabold text-sm inline-flex items-center gap-2"
                >
                  <Pickaxe className="w-4 h-4" />
                  {lang === 'sv' ? 'Djupgruvan' : 'Deep Mine'}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onOpenStop(currentStop)}
                className="voxel-btn w-full sm:w-auto min-h-[52px] px-8 py-3 rounded-full bg-[#c3b2ff] hover:brightness-105 text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_5px_0_#2a2233] font-bold text-lg inline-flex items-center justify-center gap-2"
                style={{ fontFamily: "'Fredoka', 'Space Grotesk', sans-serif" }}
              >
                <Play className="w-5 h-5 fill-current" />
                {lang === 'sv' ? 'Öppna uppdraget' : 'Open Mission'}
              </button>
            )}
          </div>
        </div>

        {/* THE 9-STOP LINEAR STORY PATH MAP */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              {lang === 'sv'
                ? 'Huvudstigen: 9 steg till Smaragdfyren'
                : 'Story Path: 9 Stops to the Beacon'}
            </h3>
            <div className="flex items-center gap-1">
              {STORY_POWERS.map((p) => {
                const has = storyPowers.includes(p.id);
                return (
                  <span
                    key={p.id}
                    title={p.name[lang]}
                    className={`w-3 h-3 rounded-full border border-slate-900 ${
                      has ? '' : 'bg-slate-700'
                    }`}
                    style={has ? { backgroundColor: p.color } : undefined}
                  />
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl quest-card border border-slate-800/90 divide-y divide-slate-800/80 overflow-hidden">
            {pathEval.stops.map(({ stop, status, doneCount, totalCount }) => {
              const isLocked = status === 'locked';
              const isCurrent = status === 'current';
              const isDone = status === 'done';

              return (
                <button
                  key={stop.id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => onOpenStop(stop)}
                  className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors ${
                    isCurrent
                      ? 'bg-amber-500/12 hover:bg-amber-500/18'
                      : isDone
                      ? 'hover:bg-slate-800/50'
                      : 'opacity-55 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl font-pixel font-extrabold text-sm flex items-center justify-center shrink-0 ${
                        isDone
                          ? 'bg-emerald-500 text-slate-950'
                          : isCurrent
                          ? 'bg-amber-400 text-slate-950'
                          : stop.kind === 'mine'
                          ? 'bg-amber-500/20 border border-amber-400/50 text-amber-300'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isDone ? (
                        '✓'
                      ) : stop.kind === 'mine' ? (
                        <Pickaxe className="w-4 h-4" />
                      ) : isLocked ? (
                        <Lock className="w-4 h-4" />
                      ) : (
                        stop.order
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm sm:text-base font-bold text-white truncate">
                          {stop.title[lang]}
                        </span>
                        {stop.kind === 'mine' && (
                          <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/60 text-amber-200">
                            ⛏ {lang === 'sv' ? 'NYCKELJAKT' : 'KEY DIG'}
                          </span>
                        )}
                        {isCurrent && (
                          <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950">
                            {lang === 'sv' ? 'HÄR ÄR DU' : 'HERE'}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 truncate">
                        {stop.rewardLabel[lang]} • {doneCount}/{totalCount}
                      </div>
                    </div>
                  </div>
                  {!isLocked && (
                    <ChevronRight
                      className={`w-5 h-5 shrink-0 ${
                        isCurrent ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* DAILY POWER CHARGE & SIDE PATHS (Clear, prominent & explains the 100% reward!) */}
        <div className="p-5 rounded-3xl quest-card border border-amber-400/30 flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-pixel text-base sm:text-lg font-extrabold text-white inline-flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
                {lang === 'sv'
                  ? 'Daglig kraftladdning'
                  : 'Daily Power Charge'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {dailyChargePct >= 100
                  ? lang === 'sv'
                    ? '✓ Fulladdad idag! Du fick +25 💚 och +15 💎 i bonus.'
                    : '✓ Fully charged today! You earned +25 💚 and +15 💎 bonus.'
                  : lang === 'sv'
                  ? 'Nå 100% idag med Dagens Uppdrag & Tabellträning för +25 💚 +15 💎 i bonus!'
                  : 'Reach 100% today with Daily Mission & Tables for a +25 💚 +15 💎 bonus!'}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-sm font-pixel font-extrabold text-amber-200">
              {dailyChargePct}%
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-900 border border-slate-700 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 transition-all duration-500"
              style={{ width: `${Math.min(100, dailyChargePct)}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onOpenDailyMission}
              className="voxel-btn min-h-[68px] p-4 rounded-2xl bg-violet-500/15 hover:bg-violet-500/25 border border-violet-400/45 text-left flex items-center gap-3 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-500/25 text-violet-200 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-white truncate">
                  {lang === 'sv' ? 'Dagens Uppdrag' : 'Daily Mission'}
                </div>
                <div className="text-xs font-semibold text-violet-200 truncate">
                  {dailyDoneToday
                    ? lang === 'sv'
                      ? '✓ Klar idag'
                      : '✓ Done today'
                    : lang === 'sv'
                    ? '+50% laddning'
                    : '+50% charge'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenMultArena}
              className="voxel-btn min-h-[68px] p-4 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/45 text-left flex items-center gap-3 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/25 text-amber-200 flex items-center justify-center shrink-0">
                <Swords className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-white truncate">
                  {lang === 'sv' ? 'Tabellträning' : 'Tables Training'}
                </div>
                <div className="text-xs font-semibold text-amber-200 truncate">
                  {lang === 'sv' ? '+50% laddning' : '+50% charge'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenEquationMine}
              className="voxel-btn min-h-[68px] p-4 rounded-2xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/45 text-left flex items-center gap-3 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/25 text-cyan-200 flex items-center justify-center shrink-0">
                <Pickaxe className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-white truncate">
                  {lang === 'sv' ? 'Extra Gruva (5–7)' : 'Extra Mine (5–7)'}
                </div>
                <div className="text-xs font-semibold text-cyan-200 truncate">
                  {lang === 'sv' ? '& Djupgruvan' : '& Deep Mine'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenMathTools}
              className="voxel-btn min-h-[68px] p-4 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-left flex items-center gap-3 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/25 text-emerald-200 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-white truncate">
                  {lang === 'sv' ? 'Matteverktyg' : 'Math Tools'}
                </div>
                <div className="text-xs font-semibold text-emerald-200 truncate">
                  {lang === 'sv'
                    ? 'Bas-10, Delprodukter & Bråk'
                    : 'Number Pieces, Area & Fractions'}
                </div>
              </div>
            </button>
          </div>

          {/* Mobile Story & Skills Check links (44px+ touch targets, 14px text) */}
          <div className="flex sm:hidden items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={storyCompleted ? onOpenEndingFilm : onOpenCinema}
              className="min-h-[44px] px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-violet-300 text-sm font-bold inline-flex items-center gap-1.5"
            >
              <Film className="w-4 h-4" />
              {storyCompleted
                ? lang === 'sv'
                  ? 'Slutfilm'
                  : 'Ending'
                : lang === 'sv'
                ? 'Introfilm'
                : 'Story'}
            </button>
            {!placement && (
              <button
                type="button"
                onClick={onOpenLevelTest}
                className="min-h-[44px] px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-sky-300 text-sm font-bold inline-flex items-center gap-1.5"
              >
                <Target className="w-4 h-4" />
                {lang === 'sv' ? 'Nivåtest' : 'Skills Check'}
              </button>
            )}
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
