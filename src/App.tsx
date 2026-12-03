import React, { useEffect, useState } from 'react';
import { Flame, Gem, Globe } from 'lucide-react';
import { Lang, Quest } from './types';
import { UI_TEXT } from './data/quests';
import { QuestHub } from './components/QuestHub';
import { QuestPlayer } from './components/QuestPlayer';
import { MultiplicationArena } from './components/MultiplicationArena';
import { AmbientSkyMotes } from './components/CelebrationBurst';

interface ProgressState {
  emeralds: number;
  streak: number;
  completedIds: string[];
}

const STORAGE_KEY = 'blockmath-progress-v1';

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { emeralds: 0, streak: 1, completedIds: [] };
}

export function App() {
  const [lang, setLang] = useState<Lang>('sv');
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);
  const [showMultArena, setShowMultArena] = useState(false);
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const handleQuestComplete = (questId: string, reward: number) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedIds.includes(questId);
      return {
        emeralds: prev.emeralds + (alreadyDone ? 10 : reward),
        streak: alreadyDone ? prev.streak : prev.streak + 1,
        completedIds: alreadyDone
          ? prev.completedIds
          : [...prev.completedIds, questId],
      };
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <AmbientSkyMotes />
      {/* Top Navbar — AI Quests floating luminous glass bar */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#070d1d]/75 border-b border-sky-400/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveQuest(null);
              setShowMultArena(false);
            }}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-sky-500 p-[2px] shadow-[0_0_20px_rgba(52,211,153,0.35)]">
              <div className="w-full h-full rounded-[14px] bg-[#0b1328] flex items-center justify-center font-pixel font-extrabold text-emerald-300 text-lg group-hover:scale-105 transition-transform">
                B
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-pixel font-bold text-lg sm:text-xl text-white tracking-tight leading-none">
                {UI_TEXT.appName[lang]}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300/80 hidden sm:block mt-0.5">
                {lang === 'sv' ? 'Äventyrsmatte • Åk 5' : 'Math Quests • Grade 5'}
              </span>
            </div>
          </button>

          {/* Right HUD: Emeralds, Streak, Language Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              key={progress.emeralds}
              className="animate-pop flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-bold text-sm shadow-[0_0_15px_rgba(16,185,129,0.15)]"
              title={UI_TEXT.emeralds[lang]}
            >
              <Gem className="w-4 h-4" />
              <span className="font-pixel">{progress.emeralds}</span>
            </div>

            <div
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 font-bold text-sm"
              title={UI_TEXT.streak[lang]}
            >
              <Flame className="w-4 h-4" />
              <span className="font-pixel">{progress.streak}</span>
            </div>

            {/* Instant Bilingual SV / EN Pill Toggle */}
            <div className="flex items-center p-1 rounded-full bg-slate-900/90 border border-slate-700/80">
              <Globe className="w-3.5 h-3.5 text-sky-400 ml-2 mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('sv')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  lang === 'sv'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                SV
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  lang === 'en'
                    ? 'bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 px-4 sm:px-6 py-8">
        {showMultArena ? (
          <MultiplicationArena
            lang={lang}
            onExit={() => setShowMultArena(false)}
            onEarnEmeralds={(amount) =>
              setProgress((prev) => ({
                ...prev,
                emeralds: prev.emeralds + amount,
              }))
            }
          />
        ) : activeQuest ? (
          <QuestPlayer
            quest={activeQuest}
            lang={lang}
            onExit={() => setActiveQuest(null)}
            onComplete={handleQuestComplete}
          />
        ) : (
          <QuestHub
            lang={lang}
            completedIds={progress.completedIds}
            onSelectQuest={setActiveQuest}
            onOpenMultArena={() => setShowMultArena(true)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
