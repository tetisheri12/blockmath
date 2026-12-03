import React, { useState } from 'react';
import {
  Bot,
  Box,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Dices,
  FlipHorizontal2,
  Gauge,
  Gem,
  Layers,
  MapPin,
  Pickaxe,
  Play,
  Repeat,
  Scale,
  Sparkles,
  Store,
  Swords,
  Target,
  Terminal,
  Trophy,
  Zap,
} from 'lucide-react';
import { BlockTheme, Lang, Quest } from '../types';
import { QUESTS, UI_TEXT } from '../data/quests';
import { MentorLoadout } from '../data/store';
import { PlacementResult } from '../data/levelTest';
import { ProfessorVoxelAvatar, WorldHeroIllustration } from './MentorArt';
import { WorldMapExplorer } from './WorldMapExplorer';

interface Props {
  lang: Lang;
  playerName: string;
  completedIds: string[];
  loadout: MentorLoadout;
  placement: PlacementResult | null;
  onSelectQuest: (quest: Quest) => void;
  onOpenMultArena: () => void;
  onOpenStore: () => void;
  onOpenCinema: () => void;
  onOpenLevelTest: () => void;
}

const THEME_STYLES: Record<
  BlockTheme,
  {
    headerGrad: string;
    border: string;
    iconBg: string;
    btn: string;
    badge: string;
  }
> = {
  emerald: {
    headerGrad: 'from-emerald-500/30 via-teal-500/10 to-transparent',
    border: 'hover:border-emerald-400/60',
    iconBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    btn: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-[0_4px_16px_rgba(16,185,129,0.3)]',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  },
  amber: {
    headerGrad: 'from-amber-500/30 via-orange-500/10 to-transparent',
    border: 'hover:border-amber-400/60',
    iconBg: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
    btn: 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-[0_4px_16px_rgba(245,158,11,0.3)]',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  },
  sky: {
    headerGrad: 'from-sky-500/30 via-cyan-500/10 to-transparent',
    border: 'hover:border-sky-400/60',
    iconBg: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
    btn: 'bg-gradient-to-r from-sky-400 to-cyan-400 text-slate-950 shadow-[0_4px_16px_rgba(56,189,248,0.3)]',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  },
  violet: {
    headerGrad: 'from-violet-500/30 via-purple-500/10 to-transparent',
    border: 'hover:border-violet-400/60',
    iconBg: 'bg-violet-500/20 text-violet-300 border-violet-400/40',
    btn: 'bg-gradient-to-r from-violet-400 to-purple-400 text-slate-950 shadow-[0_4px_16px_rgba(167,139,250,0.3)]',
    badge: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  },
  rose: {
    headerGrad: 'from-rose-500/30 via-pink-500/10 to-transparent',
    border: 'hover:border-rose-400/60',
    iconBg: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
    btn: 'bg-gradient-to-r from-rose-400 to-pink-400 text-slate-950 shadow-[0_4px_16px_rgba(244,63,94,0.3)]',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
  },
  orange: {
    headerGrad: 'from-orange-500/30 via-amber-500/10 to-transparent',
    border: 'hover:border-orange-400/60',
    iconBg: 'bg-orange-500/20 text-orange-300 border-orange-400/40',
    btn: 'bg-gradient-to-r from-orange-400 to-amber-400 text-slate-950 shadow-[0_4px_16px_rgba(249,115,22,0.3)]',
    badge: 'bg-orange-500/15 text-orange-300 border-orange-400/30',
  },
  teal: {
    headerGrad: 'from-teal-500/30 via-emerald-500/10 to-transparent',
    border: 'hover:border-teal-400/60',
    iconBg: 'bg-teal-500/20 text-teal-300 border-teal-400/40',
    btn: 'bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 shadow-[0_4px_16px_rgba(20,184,166,0.3)]',
    badge: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
  },
  indigo: {
    headerGrad: 'from-indigo-500/30 via-blue-500/10 to-transparent',
    border: 'hover:border-indigo-400/60',
    iconBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40',
    btn: 'bg-gradient-to-r from-indigo-400 to-sky-400 text-slate-950 shadow-[0_4px_16px_rgba(129,140,248,0.3)]',
    badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
  },
  lime: {
    headerGrad: 'from-lime-500/30 via-emerald-500/10 to-transparent',
    border: 'hover:border-lime-400/60',
    iconBg: 'bg-lime-500/20 text-lime-300 border-lime-400/40',
    btn: 'bg-gradient-to-r from-lime-400 to-emerald-400 text-slate-950 shadow-[0_4px_16px_rgba(132,204,22,0.3)]',
    badge: 'bg-lime-500/15 text-lime-300 border-lime-400/30',
  },
  fuchsia: {
    headerGrad: 'from-fuchsia-500/30 via-violet-500/10 to-transparent',
    border: 'hover:border-fuchsia-400/60',
    iconBg: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/40',
    btn: 'bg-gradient-to-r from-fuchsia-400 to-purple-400 text-slate-950 shadow-[0_4px_16px_rgba(217,70,239,0.3)]',
    badge: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30',
  },
};

const REALMS = [
  {
    id: 'overworld',
    badgeColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
    title: { sv: 'Rike 1: Övervärlden', en: 'Realm 1: Overworld Builders' },
    desc: {
      sv: 'Utforska kartor, bygg säkra baser och bemästra geometri & koordinater.',
      en: 'Explore maps, build secure bases, and master geometry & coordinates.',
    },
    questIds: ['base-builder', 'world-coords', 'mirror-angles'],
  },
  {
    id: 'market',
    badgeColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
    title: { sv: 'Rike 2: Marknadsdalen', en: 'Realm 2: Market Marshes' },
    desc: {
      sv: 'Packa kistor, väg mystiska lådor och räkna ut drop-chanser & stackar.',
      en: 'Pack loot chests, weigh mystery boxes, and calculate drop odds & stacks.',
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
    badgeColor: 'text-sky-300 bg-sky-500/15 border-sky-400/30',
    title: { sv: 'Rike 3: Redstone-citadellet', en: 'Realm 3: Redstone Citadel' },
    desc: {
      sv: 'Tänd binära kretsar, speedrunna med decimaltal och programmera mönsterloopar.',
      en: 'Power binary circuits, speedrun with decimals, and program pattern loops.',
    },
    questIds: ['redstone-logic', 'speedrun-decimals', 'pattern-crafter'],
  },
  {
    id: 'codelab',
    badgeColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
    title: { sv: 'Rike 4: Kodlabbet (Programmering)', en: 'Realm 4: Code Lab (Programming)' },
    desc: {
      sv: 'Styr en Minecraft-robot med kodblock, bygg if/else-regler och spåra riktig spelkod!',
      en: 'Program a Minecraft Agent with code blocks, build if/else rules, and trace real game code!',
    },
    questIds: ['agent-coder', 'if-else-crafter', 'variable-lab'],
  },
  {
    id: 'grade6',
    badgeColor: 'text-amber-300 bg-amber-500/20 border-amber-400/50',
    title: { sv: 'Rike 5: Mästartoppen (Årskurs 6)', en: 'Realm 5: Summit Peaks (Grade 6)' },
    desc: {
      sv: 'För dig som klarade nivåtestet! Tuffare ekvationer, procentrabatter, skala 1:50, triangelns vinkelsumma och funktioner.',
      en: 'For explorers ready for Grade 6! Tougher equations, % discounts, 1:50 map scale, triangle angle sum, and functions.',
    },
    questIds: ['grade6-algebra', 'grade6-percent-scale', 'grade6-angles-procode'],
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
  return <Scale className="w-5 h-5" />;
};

export const QuestHub: React.FC<Props> = ({
  lang,
  playerName,
  completedIds,
  loadout,
  placement,
  onSelectQuest,
  onOpenMultArena,
  onOpenStore,
  onOpenCinema,
  onOpenLevelTest,
}) => {
  const [selectedRealm, setSelectedRealm] = useState<string>('all');

  const visibleRealms =
    selectedRealm === 'all'
      ? REALMS
      : REALMS.filter((r) => r.id === selectedRealm);

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-8 animate-slide-up">
      {/* AI Quests-Inspired Illustrated Adventure Hero */}
      <div className="relative overflow-hidden p-6 sm:p-9 rounded-[28px] workbench-surface border border-sky-400/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Mentor Dialogue + Title + Progress */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Professor Voxel Greeting Pill + Quick Store Link */}
            <div className="flex flex-wrap items-center gap-3 p-3 pr-4 rounded-2xl bg-slate-900/80 border border-sky-400/25 w-fit max-w-full">
              <ProfessorVoxelAvatar mood="happy" size="sm" loadout={loadout} />
              <div className="text-xs sm:text-sm text-slate-200 leading-snug max-w-md">
                <span className="font-bold text-sky-300">Professor Voxel: </span>
                {playerName
                  ? lang === 'sv'
                    ? `Hej ${playerName}! Välj ett rike nedan och lös riktiga mattepussel.`
                    : `Hey ${playerName}! Pick a realm below and solve hands-on math quests.`
                  : lang === 'sv'
                  ? 'Välkommen utforskare! Välj ett rike nedan och lös riktiga mattepussel.'
                  : 'Welcome, Explorer! Pick a realm below and solve hands-on math quests.'}
              </div>
              <button
                type="button"
                onClick={onOpenStore}
                className="voxel-btn px-3 py-1.5 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-[11px] font-bold inline-flex items-center gap-1"
              >
                <Store className="w-3.5 h-3.5" />
                {lang === 'sv' ? 'Byt dräkt' : 'Upgrade'}
              </button>
            </div>

            <div>
              <h1 className="font-pixel text-3xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-emerald-300 leading-tight">
                {UI_TEXT.heroTitle[lang]}
              </h1>
              <p className="mt-3 text-slate-300/90 max-w-xl text-base leading-relaxed">
                {UI_TEXT.heroDesc[lang]}
              </p>
            </div>

            {/* Adventure Progress Bar */}
            <div className="max-w-md flex flex-col gap-2 pt-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  {completedIds.length} / {QUESTS.length}{' '}
                  {UI_TEXT.questsDone[lang]}
                </span>
                <span className="text-sky-300 font-mono">
                  {Math.round((completedIds.length / QUESTS.length) * 100)}%
                </span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-900 border border-slate-700/80 p-0.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400 transition-all duration-500"
                  style={{
                    width: `${Math.max(
                      4,
                      (completedIds.length / QUESTS.length) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right: Illustrated Floating Islands World Map */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <WorldHeroIllustration />
          </div>
        </div>
      </div>

      {/* Personalized Learning Path (from Level Test) OR Level Test CTA */}
      {placement ? (
        <div className="p-5 sm:p-6 rounded-[26px] workbench-surface border border-emerald-400/35 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                  {placement.levelTitle[lang]} •{' '}
                  {lang === 'sv' ? 'Din personliga stig' : 'Your Custom Path'}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {placement.summary[lang]}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenLevelTest}
              className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Target className="w-3.5 h-3.5 text-amber-300" />
              {lang === 'sv' ? 'Gör om nivåtestet' : 'Retake Level Test'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {placement.pathQuestIds
              .map((id) => QUESTS.find((q) => q.id === id))
              .filter((q): q is Quest => Boolean(q))
              .map((quest, idx, arr) => {
                const done = completedIds.includes(quest.id);
                const firstUnfinishedIdx = arr.findIndex(
                  (item) => !completedIds.includes(item.id)
                );
                const isNextUp = idx === firstUnfinishedIdx;

                return (
                  <button
                    key={quest.id}
                    type="button"
                    onClick={() => onSelectQuest(quest)}
                    className={`voxel-btn text-left p-4 rounded-2xl border transition-all flex items-center gap-3 ${
                      done
                        ? 'bg-emerald-500/10 border-emerald-400/40'
                        : isNextUp
                        ? 'bg-sky-500/15 border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.22)]'
                        : 'bg-slate-900/80 border-slate-700/80 hover:border-slate-500'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl font-pixel font-extrabold text-sm flex items-center justify-center shrink-0 ${
                        done
                          ? 'bg-emerald-500 text-slate-950'
                          : isNextUp
                          ? 'bg-sky-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        {isNextUp && (
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-sky-400 text-slate-950">
                            {lang === 'sv' ? 'Nästa' : 'Next'}
                          </span>
                        )}
                        <span className="text-[11px] text-slate-400 truncate">
                          {quest.lgrTag[lang]}
                        </span>
                      </div>
                      <div className="font-pixel text-sm font-bold text-white truncate mt-0.5">
                        {quest.title[lang]}
                      </div>
                    </div>
                  </button>
                );
              })}
          </div>
        </div>
      ) : (
        <div className="p-5 rounded-[24px] bg-gradient-to-r from-sky-500/15 via-slate-900/90 to-emerald-950/60 border border-sky-400/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-pixel text-lg font-bold text-white">
                {lang === 'sv'
                  ? 'Osäker på var du ska börja? Gör nivåtestet!'
                  : 'Not sure where to start? Take the 2-min Level Test!'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {lang === 'sv'
                  ? '6 snabba frågor bygger din egen matte- & kodstig + ger dig 25 bonusdiamanter!'
                  : '6 quick questions build your custom math & coding path + earn 25 bonus diamonds!'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenLevelTest}
            className="voxel-btn px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0"
          >
            <Target className="w-4 h-4" />
            {lang === 'sv' ? 'Starta nivåtest' : 'Start Level Test'}
          </button>
        </div>
      )}

      {/* Featured Daily Colosseum: Multiplication Arena */}
      <div className="relative overflow-hidden p-5 sm:p-6 rounded-[24px] bg-gradient-to-r from-amber-500/15 via-slate-900/90 to-indigo-950/80 border border-amber-400/40 shadow-[0_12px_40px_-15px_rgba(245,158,11,0.25)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400/25 to-orange-500/20 border border-amber-300/50 flex items-center justify-center text-amber-300 shrink-0 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
            <Swords className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-300">
              🔥 {lang === 'sv' ? 'Daglig träning • 1–12' : 'Daily Trainer • 1–12'}
            </div>
            <h2 className="font-pixel text-xl sm:text-2xl font-bold text-white">
              {lang === 'sv'
                ? 'Multiplikationsarenan (Tabellträning)'
                : 'Multiplication Arena (Times Tables)'}
            </h2>
            <p className="text-sm text-slate-300 mt-0.5">
              {lang === 'sv'
                ? 'Träna enskilda tabeller, svåra tal (6–9), 60s Speedrun & se din tabellkarta med visuella blockknep!'
                : 'Train specific tables, tricky facts (6–9), 60s Speedrun & track your mastery map with block visuals!'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenMultArena}
          className="voxel-btn px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-extrabold text-sm shadow-[0_6px_20px_rgba(245,158,11,0.35)] inline-flex items-center gap-2 shrink-0"
        >
          <Play className="w-4 h-4 fill-current" />
          {lang === 'sv' ? 'Öppna arenan' : 'Enter Arena'}
        </button>
      </div>

      {/* Interactive World Map Explorer & Lore Codex */}
      <WorldMapExplorer
        lang={lang}
        selectedRealm={selectedRealm}
        onSelectRealm={setSelectedRealm}
        completedIds={completedIds}
        onOpenCinema={onOpenCinema}
      />

      {/* Realm Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedRealm('all')}
          className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
            selectedRealm === 'all'
              ? 'bg-white text-slate-950 border-white shadow-sm'
              : 'bg-slate-900/70 text-slate-300 border-slate-700/80 hover:border-slate-500'
          }`}
        >
          {lang === 'sv' ? `Alla riken (${QUESTS.length})` : `All Realms (${QUESTS.length})`}
        </button>
        {REALMS.map((realm) => (
          <button
            key={realm.id}
            type="button"
            onClick={() => setSelectedRealm(realm.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
              selectedRealm === realm.id
                ? 'bg-sky-400 text-slate-950 border-sky-300 shadow-sm'
                : 'bg-slate-900/70 text-slate-300 border-slate-700/80 hover:border-slate-500'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            {realm.title[lang]}
          </button>
        ))}
      </div>

      {/* Realm Sections */}
      <div className="flex flex-col gap-10">
        {visibleRealms.map((realm) => {
          const realmQuests = realm.questIds
            .map((id) => QUESTS.find((q) => q.id === id))
            .filter((q): q is Quest => Boolean(q));

          return (
            <section key={realm.id} className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${realm.badgeColor}`}
                  >
                    <MapPin className="w-3 h-3" />
                    {realm.title[lang]}
                  </span>
                  <p className="text-sm text-slate-400 mt-1.5">
                    {realm.desc[lang]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {realmQuests.map((quest) => {
                  const t = THEME_STYLES[quest.theme];
                  const isDone = completedIds.includes(quest.id);

                  return (
                    <div
                      key={quest.id}
                      className={`group relative overflow-hidden rounded-[24px] quest-card border border-slate-700/70 ${t.border} transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between`}
                    >
                      {/* Luminous Top Realm Band */}
                      <div
                        className={`h-2 w-full bg-gradient-to-r ${t.headerGrad}`}
                      />

                      <div className="p-6 flex flex-col justify-between flex-1 gap-5">
                        <div className="flex flex-col gap-3.5">
                          <div className="flex items-start justify-between gap-2">
                            <div
                              className={`w-11 h-11 rounded-2xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 ${t.iconBg}`}
                            >
                              <QuestIcon icon={quest.icon} />
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-1.5">
                              <span
                                className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${t.badge}`}
                              >
                                {quest.lgrTag[lang]}
                              </span>
                              {isDone && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  {UI_TEXT.completed[lang]}
                                </span>
                              )}
                            </div>
                          </div>

                          <div>
                            <h3 className="font-pixel text-lg font-bold text-white leading-snug">
                              {quest.title[lang]}
                            </h3>
                            <p className="mt-1.5 text-sm text-slate-300/90 leading-relaxed">
                              {quest.subtitle[lang]}
                            </p>
                          </div>

                          {/* Coding bridge pill */}
                          <div className="inline-flex items-center gap-1.5 text-xs text-sky-300/90 font-semibold">
                            <Code2 className="w-4 h-4 text-sky-400 shrink-0" />
                            <span>{quest.codingBridge[lang]}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3.5 border-t border-slate-800/90">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                            <Gem className="w-4 h-4" /> +{quest.emeraldReward}
                            <span className="text-slate-500 font-normal">
                              • {quest.steps.length}{' '}
                              {lang === 'sv' ? 'steg' : 'steps'}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectQuest(quest)}
                            className={`voxel-btn px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 ${t.btn}`}
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            {isDone
                              ? UI_TEXT.replayQuest[lang]
                              : UI_TEXT.startQuest[lang]}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
