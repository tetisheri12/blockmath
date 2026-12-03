import React, { useEffect, useState } from 'react';
import { Flame, Gem, Globe } from 'lucide-react';
import { Lang, Quest } from './types';
import { UI_TEXT } from './data/quests';
import { QuestHub } from './components/QuestHub';
import { QuestPlayer } from './components/QuestPlayer';
import { MultiplicationArena } from './components/MultiplicationArena';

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
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveQuest(null);
              setShowMultArena(false);
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 border-2 border-emerald-300/70 shadow-block-emerald flex items-center justify-center font-pixel font-extrabold text-white text-lg">
              B
            </div>
            <span className="font-pixel font-bold text-xl text-white tracking-tight">
              {UI_TEXT.appName[lang]}
            </span>
          </button>

          {/* Right HUD: Emeralds, Streak, Language Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-bold text-sm"
              title={UI_TEXT.emeralds[lang]}
            >
              <Gem className="w-4 h-4" />
              <span className="font-pixel">{progress.emeralds}</span>
            </div>

            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 font-bold text-sm"
              title={UI_TEXT.streak[lang]}
            >
              <Flame className="w-4 h-4" />
              <span className="font-pixel">{progress.streak}</span>
            </div>

            {/* Instant Bilingual SV / EN Toggle */}
            <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-700">
              <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('sv')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  lang === 'sv'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                SV
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  lang === 'en'
                    ? 'bg-sky-600 text-white'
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
      <main className="flex-1 px-4 sm:px-6 py-8">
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
