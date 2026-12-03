import React, { useEffect, useState } from 'react';
import { Diamond, Flame, Gem, Globe, Store } from 'lucide-react';
import { Lang, Quest } from './types';
import { UI_TEXT } from './data/quests';
import {
  DEFAULT_LOADOUT,
  MentorLoadout,
  StoreItem,
} from './data/store';
import { QuestHub } from './components/QuestHub';
import { QuestPlayer } from './components/QuestPlayer';
import { MultiplicationArena } from './components/MultiplicationArena';
import { DiamondStore } from './components/DiamondStore';
import { WelcomeScreen } from './components/WelcomeScreen';
import { StoryCinema } from './components/StoryCinema';
import { LevelTest } from './components/LevelTest';
import { AmbientSkyMotes } from './components/CelebrationBurst';
import { PlacementResult } from './data/levelTest';

interface ProgressState {
  playerName: string;
  emeralds: number;
  diamonds: number;
  streak: number;
  completedIds: string[];
  ownedItems: string[];
  loadout: MentorLoadout;
  placement: PlacementResult | null;
}

const STORAGE_KEY = 'blockmath-progress-v1';
const DEFAULT_OWNED = ['hat-crystal', 'outfit-explorer', 'aura-none'];

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        playerName: parsed.playerName ?? '',
        emeralds: parsed.emeralds ?? 0,
        diamonds: parsed.diamonds ?? 40,
        streak: parsed.streak ?? 1,
        completedIds: parsed.completedIds ?? [],
        ownedItems: parsed.ownedItems ?? DEFAULT_OWNED,
        loadout: parsed.loadout ?? DEFAULT_LOADOUT,
        placement: parsed.placement ?? null,
      };
    }
  } catch {
    // ignore
  }
  return {
    playerName: '',
    emeralds: 0,
    diamonds: 40, // Starter gift so learner can test the Diamond Store right away!
    streak: 1,
    completedIds: [],
    ownedItems: DEFAULT_OWNED,
    loadout: DEFAULT_LOADOUT,
    placement: null,
  };
}

export function App() {
  const [lang, setLang] = useState<Lang>('sv');
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);
  const [activeScreen, setActiveScreen] = useState<
    'hub' | 'mult' | 'store' | 'cinema' | 'leveltest'
  >('hub');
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
      const earnedEmeralds = alreadyDone ? 10 : reward;
      const earnedDiamonds = alreadyDone ? 10 : Math.round(reward * 0.6);
      return {
        ...prev,
        emeralds: prev.emeralds + earnedEmeralds,
        diamonds: prev.diamonds + earnedDiamonds,
        streak: alreadyDone ? prev.streak : prev.streak + 1,
        completedIds: alreadyDone
          ? prev.completedIds
          : [...prev.completedIds, questId],
      };
    });
  };

  const handleBuyItem = (item: StoreItem) => {
    setProgress((prev) => {
      if (prev.diamonds < item.price || prev.ownedItems.includes(item.id)) {
        return prev;
      }
      return {
        ...prev,
        diamonds: prev.diamonds - item.price,
        ownedItems: [...prev.ownedItems, item.id],
        loadout: {
          ...prev.loadout,
          [item.slot]: item.itemId,
        },
      };
    });
  };

  const handleEquipItem = (item: StoreItem) => {
    setProgress((prev) => {
      if (!prev.ownedItems.includes(item.id)) return prev;
      return {
        ...prev,
        loadout: {
          ...prev.loadout,
          [item.slot]: item.itemId,
        },
      };
    });
  };

  const goHome = () => {
    setShowWelcome(false);
    setActiveQuest(null);
    setActiveScreen('hub');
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
            onClick={goHome}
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

          {/* Right HUD: Diamond Store Button, Emeralds, Streak, Language Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              key={`dia-${progress.diamonds}`}
              onClick={() => {
                setShowWelcome(false);
                setActiveQuest(null);
                setActiveScreen('store');
              }}
              className="voxel-btn animate-pop flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 font-bold text-sm shadow-[0_0_18px_rgba(34,211,238,0.22)]"
              title={lang === 'sv' ? 'Öppna Diamantbutiken' : 'Open Diamond Store'}
            >
              <Diamond className="w-4 h-4 fill-cyan-300 text-cyan-200" />
              <span className="font-pixel">{progress.diamonds}</span>
              <span className="hidden md:inline-flex items-center gap-1 text-xs text-cyan-100 border-l border-cyan-400/35 pl-2 ml-0.5">
                <Store className="w-3.5 h-3.5" />
                {lang === 'sv' ? 'Butik' : 'Store'}
              </span>
            </button>

            <div
              key={`em-${progress.emeralds}`}
              className="animate-pop hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-bold text-sm"
              title={UI_TEXT.emeralds[lang]}
            >
              <Gem className="w-4 h-4" />
              <span className="font-pixel">{progress.emeralds}</span>
            </div>

            <div
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 font-bold text-sm"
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
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-all ${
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
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-all ${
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
        {showWelcome ? (
          <WelcomeScreen
            lang={lang}
            onLangChange={setLang}
            playerName={progress.playerName}
            loadout={progress.loadout}
            onStart={(name) => {
              setProgress((prev) => ({ ...prev, playerName: name }));
              setShowWelcome(false);
            }}
            onWatchStory={(name) => {
              setProgress((prev) => ({ ...prev, playerName: name }));
              setShowWelcome(false);
              setActiveScreen('cinema');
            }}
            onTakeLevelTest={(name) => {
              setProgress((prev) => ({ ...prev, playerName: name }));
              setShowWelcome(false);
              setActiveScreen('leveltest');
            }}
          />
        ) : activeScreen === 'leveltest' ? (
          <LevelTest
            lang={lang}
            loadout={progress.loadout}
            onComplete={(placement) => {
              setProgress((prev) => ({
                ...prev,
                placement,
                diamonds: prev.diamonds + (prev.placement ? 5 : 25),
              }));
            }}
            onExit={goHome}
          />
        ) : activeScreen === 'cinema' ? (
          <StoryCinema
            lang={lang}
            playerName={progress.playerName}
            loadout={progress.loadout}
            onClose={goHome}
          />
        ) : activeScreen === 'store' ? (
          <DiamondStore
            lang={lang}
            diamonds={progress.diamonds}
            ownedIds={progress.ownedItems}
            loadout={progress.loadout}
            onBuy={handleBuyItem}
            onEquip={handleEquipItem}
            onExit={goHome}
          />
        ) : activeScreen === 'mult' ? (
          <MultiplicationArena
            lang={lang}
            onExit={goHome}
            onEarnEmeralds={(amount) =>
              setProgress((prev) => ({
                ...prev,
                emeralds: prev.emeralds + amount,
                diamonds: prev.diamonds + Math.max(5, Math.round(amount * 0.5)),
              }))
            }
          />
        ) : activeQuest ? (
          <QuestPlayer
            quest={activeQuest}
            lang={lang}
            loadout={progress.loadout}
            onExit={goHome}
            onComplete={handleQuestComplete}
          />
        ) : (
          <QuestHub
            lang={lang}
            playerName={progress.playerName}
            completedIds={progress.completedIds}
            loadout={progress.loadout}
            placement={progress.placement}
            onSelectQuest={setActiveQuest}
            onOpenMultArena={() => setActiveScreen('mult')}
            onOpenStore={() => setActiveScreen('store')}
            onOpenCinema={() => setActiveScreen('cinema')}
            onOpenLevelTest={() => setActiveScreen('leveltest')}
          />
        )}
      </main>
    </div>
  );
}

export default App;
