import React from 'react';
import {
  Box,
  CheckCircle2,
  Code2,
  Compass,
  Dices,
  FlipHorizontal2,
  Gauge,
  Gem,
  Layers,
  Pickaxe,
  Play,
  Repeat,
  Scale,
  Swords,
  Zap,
} from 'lucide-react';
import { BlockTheme, Lang, Quest } from '../types';
import { QUESTS, UI_TEXT } from '../data/quests';

interface Props {
  lang: Lang;
  completedIds: string[];
  onSelectQuest: (quest: Quest) => void;
  onOpenMultArena: () => void;
}

const THEME_STYLES: Record<
  BlockTheme,
  { border: string; iconBg: string; btn: string; badge: string }
> = {
  emerald: {
    border: 'hover:border-emerald-400/60',
    iconBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    btn: 'bg-emerald-600 hover:bg-emerald-500 shadow-block-emerald',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  },
  amber: {
    border: 'hover:border-amber-400/60',
    iconBg: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
    btn: 'bg-amber-600 hover:bg-amber-500 shadow-block-amber',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  },
  sky: {
    border: 'hover:border-sky-400/60',
    iconBg: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
    btn: 'bg-sky-600 hover:bg-sky-500 shadow-block-sky',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  },
  violet: {
    border: 'hover:border-violet-400/60',
    iconBg: 'bg-violet-500/20 text-violet-300 border-violet-400/40',
    btn: 'bg-violet-600 hover:bg-violet-500 shadow-block-violet',
    badge: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  },
  rose: {
    border: 'hover:border-rose-400/60',
    iconBg: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
    btn: 'bg-rose-600 hover:bg-rose-500 shadow-[0_4px_0_0_#9f1239]',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
  },
  orange: {
    border: 'hover:border-orange-400/60',
    iconBg: 'bg-orange-500/20 text-orange-300 border-orange-400/40',
    btn: 'bg-orange-600 hover:bg-orange-500 shadow-[0_4px_0_0_#9a3412]',
    badge: 'bg-orange-500/15 text-orange-300 border-orange-400/30',
  },
  teal: {
    border: 'hover:border-teal-400/60',
    iconBg: 'bg-teal-500/20 text-teal-300 border-teal-400/40',
    btn: 'bg-teal-600 hover:bg-teal-500 shadow-[0_4px_0_0_#115e59]',
    badge: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
  },
  indigo: {
    border: 'hover:border-indigo-400/60',
    iconBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40',
    btn: 'bg-indigo-600 hover:bg-indigo-500 shadow-[0_4px_0_0_#3730a3]',
    badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
  },
  lime: {
    border: 'hover:border-lime-400/60',
    iconBg: 'bg-lime-500/20 text-lime-300 border-lime-400/40',
    btn: 'bg-lime-600 hover:bg-lime-500 shadow-[0_4px_0_0_#3f6212]',
    badge: 'bg-lime-500/15 text-lime-300 border-lime-400/30',
  },
  fuchsia: {
    border: 'hover:border-fuchsia-400/60',
    iconBg: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/40',
    btn: 'bg-fuchsia-600 hover:bg-fuchsia-500 shadow-[0_4px_0_0_#86198f]',
    badge: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30',
  },
};

const QuestIcon: React.FC<{ icon: Quest['icon'] }> = ({ icon }) => {
  if (icon === 'pickaxe') return <Pickaxe className="w-6 h-6" />;
  if (icon === 'chest') return <Box className="w-6 h-6" />;
  if (icon === 'compass') return <Compass className="w-6 h-6" />;
  if (icon === 'zap') return <Zap className="w-6 h-6" />;
  if (icon === 'layers') return <Layers className="w-6 h-6" />;
  if (icon === 'mirror') return <FlipHorizontal2 className="w-6 h-6" />;
  if (icon === 'dice') return <Dices className="w-6 h-6" />;
  if (icon === 'gauge') return <Gauge className="w-6 h-6" />;
  if (icon === 'repeat') return <Repeat className="w-6 h-6" />;
  return <Scale className="w-6 h-6" />;
};

export const QuestHub: React.FC<Props> = ({
  lang,
  completedIds,
  onSelectQuest,
  onOpenMultArena,
}) => {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8">
      {/* Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border-2 border-slate-800 shadow-block">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold mb-3">
          <span>⛏️</span> {UI_TEXT.tagline[lang]}
        </div>
        <h1 className="font-pixel text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {UI_TEXT.heroTitle[lang]}
        </h1>
        <p className="mt-2 text-slate-300 max-w-2xl text-base">
          {UI_TEXT.heroDesc[lang]}
        </p>

        {/* Overall Quest Progress Bar */}
        <div className="mt-5 max-w-md flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-emerald-300">
              {completedIds.length} / {QUESTS.length} {UI_TEXT.questsDone[lang]}
            </span>
            <span className="text-slate-400 font-mono">
              {Math.round((completedIds.length / QUESTS.length) * 100)}%
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-800 border border-slate-700 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-violet-400 transition-all duration-300"
              style={{
                width: `${(completedIds.length / QUESTS.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Featured Daily Trainer: Multiplication Arena */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border-2 border-amber-500/50 shadow-block flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border-2 border-amber-400/60 flex items-center justify-center text-amber-300 shrink-0">
            <Swords className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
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
          className="voxel-btn px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold shadow-block-amber inline-flex items-center gap-2 shrink-0"
        >
          <Play className="w-4 h-4 fill-current" />
          {lang === 'sv' ? 'Öppna arenan' : 'Enter Arena'}
        </button>
      </div>

      {/* Quest Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {QUESTS.map((quest) => {
          const t = THEME_STYLES[quest.theme];
          const isDone = completedIds.includes(quest.id);

          return (
            <div
              key={quest.id}
              className={`p-6 rounded-3xl bg-slate-900/90 border-2 border-slate-800 ${t.border} transition-all flex flex-col justify-between gap-5 shadow-block`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${t.iconBg}`}
                  >
                    <QuestIcon icon={quest.icon} />
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${t.badge}`}
                    >
                      {quest.lgrTag[lang]}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {UI_TEXT.completed[lang]}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="font-pixel text-xl font-bold text-white">
                    {quest.title[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                    {quest.subtitle[lang]}
                  </p>
                </div>

                {/* Coding bridge pill */}
                <div className="inline-flex items-center gap-1.5 text-xs text-sky-300/90 font-semibold">
                  <Code2 className="w-4 h-4 text-sky-400" />
                  <span>
                    {UI_TEXT.codingLink[lang]}: {quest.codingBridge[lang]}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-300">
                  <Gem className="w-4 h-4" /> +{quest.emeraldReward}
                  <span className="text-slate-500 font-normal ml-1">
                    • {quest.steps.length} {lang === 'sv' ? 'steg' : 'steps'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectQuest(quest)}
                  className={`voxel-btn px-4 py-2.5 rounded-xl text-white text-sm font-bold inline-flex items-center gap-1.5 ${t.btn}`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  {isDone ? UI_TEXT.replayQuest[lang] : UI_TEXT.startQuest[lang]}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
