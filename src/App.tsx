import React, { useEffect, useState } from 'react';
import {
  Compass,
  Diamond,
  Flame,
  Gem,
  Globe,
  Map,
  Store,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { isSoundMuted, playTap, setSoundMuted } from './utils/sounds';
import { Lang, Quest } from './types';
import { QUESTS, UI_TEXT } from './data/quests';
import {
  DEFAULT_LOADOUT,
  LoreScrollId,
  MentorLoadout,
  PowerId,
  SecretLoreScroll,
  StoreItem,
} from './data/store';
import { QuestHub } from './components/QuestHub';
import { QuestPlayer } from './components/QuestPlayer';
import { MultiplicationArena } from './components/MultiplicationArena';
import { DiamondStore } from './components/DiamondStore';
import { WelcomeScreen } from './components/WelcomeScreen';
import { StoryCinema } from './components/StoryCinema';
import { LevelTest } from './components/LevelTest';
import { DailyMission } from './components/DailyMission';
import {
  clearEquationMineSession,
  EquationMine,
  hasActiveEquationMineSession,
} from './components/EquationMine';
import {
  RealmOpeningId,
  RealmOpeningPage,
} from './components/RealmOpeningPage';
import { PowerRestoreScene } from './components/PowerRestoreScene';
import { GlitchFinalBattle } from './components/GlitchFinalBattle';
import { MathManipulativesLab } from './components/MathManipulativesLab';
import {
  getClearedEquationMineUnits,
  getEarnedStoryPowers,
  StoryPowerId,
} from './data/storyPowers';
import {
  evaluateStoryPath,
  STORY_PATH_STOPS,
  StoryPathStop,
} from './data/storyPath';
import { AmbientSkyMotes } from './components/CelebrationBurst';
import { PlacementResult } from './data/levelTest';

function getLocalTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function getLocalYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function computeNextDayStreak(
  prevStreak: number,
  lastActiveDate?: string
): { streak: number; lastActiveDate: string } {
  const today = getLocalTodayKey();
  if (lastActiveDate === today) {
    return { streak: Math.max(1, prevStreak), lastActiveDate: today };
  }
  if (lastActiveDate === getLocalYesterdayKey()) {
    return { streak: prevStreak + 1, lastActiveDate: today };
  }
  return { streak: 1, lastActiveDate: today };
}

interface ProgressState {
  playerName: string;
  hasOnboarded: boolean;
  emeralds: number;
  diamonds: number;
  streak: number;
  lastActiveDate?: string;
  dailyMissionDate?: string;
  dailyChargeDate?: string;
  dailyChargePct?: number;
  dailyChargeBonusDate?: string;
  hasSeenIntroFilm?: boolean;
  completedIds: string[];
  ownedItems: string[];
  unlockedPowers: PowerId[];
  unlockedLore: LoreScrollId[];
  loadout: MentorLoadout;
  placement: PlacementResult | null;
  seenPowerScenes?: StoryPowerId[];
  storyCompleted?: boolean;
}

interface ActiveSession {
  questId: string;
  stepIdx: number;
}

const STORAGE_KEY = 'blockmath-progress-v1';
const LANG_KEY = 'blockmath-lang-v1';
const SESSION_KEY = 'blockmath-session-v1';
const DEFAULT_OWNED = ['hat-crystal', 'outfit-explorer', 'aura-none'];

function loadSession(): ActiveSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.questId === 'string') {
        return {
          questId: parsed.questId,
          stepIdx: Number(parsed.stepIdx) || 0,
        };
      }
    }
  } catch {
    // ignore
  }
  return null;
}

function saveSession(session: ActiveSession | null) {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

function loadLang(): Lang {
  try {
    const raw = localStorage.getItem(LANG_KEY);
    if (raw === 'en' || raw === 'sv') return raw;
  } catch {
    // ignore
  }
  return 'sv';
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const returning =
        Boolean(parsed.hasOnboarded) ||
        Boolean(parsed.playerName) ||
        (parsed.completedIds?.length ?? 0) > 0 ||
        Boolean(parsed.placement);
      return {
        playerName: parsed.playerName ?? '',
        hasOnboarded: returning,
        emeralds: parsed.emeralds ?? 0,
        diamonds: parsed.diamonds ?? 40,
        streak: parsed.streak ?? 0,
        lastActiveDate: parsed.lastActiveDate,
        dailyMissionDate: parsed.dailyMissionDate,
        dailyChargeDate: parsed.dailyChargeDate,
        dailyChargePct:
          typeof parsed.dailyChargePct === 'number' ? parsed.dailyChargePct : 0,
        dailyChargeBonusDate: parsed.dailyChargeBonusDate,
        hasSeenIntroFilm: Boolean(parsed.hasSeenIntroFilm),
        completedIds: parsed.completedIds ?? [],
        ownedItems: parsed.ownedItems ?? DEFAULT_OWNED,
        unlockedPowers: parsed.unlockedPowers ?? [],
        unlockedLore: parsed.unlockedLore ?? [],
        loadout: parsed.loadout ?? DEFAULT_LOADOUT,
        placement: parsed.placement ?? null,
        seenPowerScenes: Array.isArray(parsed.seenPowerScenes)
          ? parsed.seenPowerScenes
          : [],
        storyCompleted: Boolean(parsed.storyCompleted),
      };
    }
  } catch {
    // ignore
  }
  return {
    playerName: '',
    hasOnboarded: false,
    emeralds: 0,
    diamonds: 40,
    streak: 1,
    completedIds: [],
    ownedItems: DEFAULT_OWNED,
    unlockedPowers: [],
    unlockedLore: [],
    loadout: DEFAULT_LOADOUT,
    placement: null,
    seenPowerScenes: [],
    storyCompleted: false,
  };
}

type MainTab = 'play' | 'map' | 'mult' | 'store';
type OverlayScreen =
  | 'none'
  | 'cinema'
  | 'ending'
  | 'leveltest'
  | 'daily'
  | 'mine'
  | 'realm-intro'
  | 'power-restore'
  | 'final-battle'
  | 'tools';

const REALM_QUEST_IDS: Record<Exclude<RealmOpeningId, 'equation-mine'>, string[]> = {
  overworld: ['base-builder', 'world-coords', 'mirror-angles'],
  market: ['chest-fractions', 'stack-master', 'trading-scale', 'clock-and-scales', 'loot-probability'],
  citadel: ['redstone-logic', 'speedrun-decimals', 'decimal-forge', 'pattern-crafter'],
  codelab: ['agent-coder', 'if-else-crafter', 'variable-lab', 'bug-hunter-spec'],
  grade6: ['grade6-algebra', 'grade6-percent-scale', 'written-methods-tower', 'grade6-angles-procode'],
  chapter2: [
    'frost-negatives',
    'data-vault',
    'chart-observatory',
    'master-measurements',
    'boss-runaway-loop',
  ],
};

function findRealmForQuestId(questId: string): RealmOpeningId {
  for (const [realmId, qIds] of Object.entries(REALM_QUEST_IDS)) {
    if (qIds.includes(questId)) return realmId as RealmOpeningId;
  }
  return 'overworld';
}

function getEquationMineCompletedCount(): number {
  try {
    const raw = localStorage.getItem('blockmath-path-v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.completedUnits)) {
        return parsed.completedUnits.length;
      }
    }
  } catch {
    // ignore
  }
  return 0;
}

export function App() {
  const [lang, setLang] = useState<Lang>(loadLang);
  const [muted, setMuted] = useState<boolean>(isSoundMuted);
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [initialSession] = useState<ActiveSession | null>(loadSession);
  const [showWelcome, setShowWelcome] = useState<boolean>(
    () =>
      !loadProgress().hasOnboarded &&
      !loadSession() &&
      !hasActiveEquationMineSession()
  );
  const [activeQuest, setActiveQuest] = useState<Quest | null>(() => {
    if (!initialSession) return null;
    return QUESTS.find((q) => q.id === initialSession.questId) ?? null;
  });
  const [activeStepIdx, setActiveStepIdx] = useState<number>(
    () => initialSession?.stepIdx ?? 0
  );
  const [activeTab, setActiveTab] = useState<MainTab>('play');
  const [storeSection, setStoreSection] = useState<'diamonds' | 'emeralds'>(
    'diamonds'
  );
  const [storeNavTick, setStoreNavTick] = useState(0);
  const [overlay, setOverlay] = useState<OverlayScreen>(() =>
    hasActiveEquationMineSession() ? 'mine' : 'none'
  );
  const [openingRealm, setOpeningRealm] =
    useState<RealmOpeningId>('overworld');
  const [openingStop, setOpeningStop] = useState<StoryPathStop | null>(null);
  const [openingQuest, setOpeningQuest] = useState<Quest | null>(null);
  const [pendingPowerScene, setPendingPowerScene] =
    useState<StoryPowerId | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const confirmLeaveQuestIfNeeded = (): boolean => {
    if (!activeQuest) return true;
    const msg =
      lang === 'sv'
        ? 'Vill du lämna uppdraget? Dina framsteg i det här uppdraget sparas inte.'
        : 'Leave this quest? Your current progress in this quest will be lost.';
    return window.confirm(msg);
  };

  const handleQuestComplete = (
    questId: string,
    earnedEmeralds: number,
    earnedDiamonds: number
  ) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedIds.includes(questId);
      if (alreadyDone) return prev;
      const prevPowers = getEarnedStoryPowers(prev.completedIds);
      const nextCompletedIds = [...prev.completedIds, questId];
      const nextPowers = getEarnedStoryPowers(nextCompletedIds);
      const newlyUnlocked = nextPowers.find(
        (p) =>
          !prevPowers.includes(p) && !(prev.seenPowerScenes ?? []).includes(p)
      );
      if (newlyUnlocked) {
        setPendingPowerScene(newlyUnlocked);
      }
      const dayStreak = computeNextDayStreak(prev.streak, prev.lastActiveDate);
      return {
        ...prev,
        emeralds: prev.emeralds + earnedEmeralds,
        diamonds: prev.diamonds + earnedDiamonds,
        streak: dayStreak.streak,
        lastActiveDate: dayStreak.lastActiveDate,
        completedIds: nextCompletedIds,
      };
    });
  };

  const addDailyCharge = (amount: number) => {
    const today = getLocalTodayKey();
    setProgress((prev) => {
      const current = prev.dailyChargeDate === today ? prev.dailyChargePct ?? 0 : 0;
      const nextCharge = Math.min(100, current + amount);
      const awardFullBonus =
        nextCharge >= 100 && prev.dailyChargeBonusDate !== today;
      return {
        ...prev,
        emeralds: awardFullBonus ? prev.emeralds + 25 : prev.emeralds,
        diamonds: awardFullBonus ? prev.diamonds + 15 : prev.diamonds,
        dailyChargeDate: today,
        dailyChargePct: nextCharge,
        dailyChargeBonusDate: awardFullBonus
          ? today
          : prev.dailyChargeBonusDate,
      };
    });
  };

  const handleBuyLore = (scroll: SecretLoreScroll) => {
    setProgress((prev) => {
      if (
        prev.emeralds < scroll.price ||
        prev.unlockedLore.includes(scroll.id)
      ) {
        return prev;
      }
      return {
        ...prev,
        emeralds: prev.emeralds - scroll.price,
        unlockedLore: [...prev.unlockedLore, scroll.id],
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

  const startQuest = (quest: Quest) => {
    setActiveQuest(quest);
    setActiveStepIdx(0);
    saveSession({ questId: quest.id, stepIdx: 0 });
  };

  const goHome = (tab: MainTab = 'play', skipConfirm = false) => {
    if (!skipConfirm && !confirmLeaveQuestIfNeeded()) return;
    clearEquationMineSession();
    setShowWelcome(false);
    setActiveQuest(null);
    saveSession(null);
    setOpeningQuest(null);
    setOverlay('none');
    setActiveTab(tab);
  };

  const openStoreSection = (section: 'diamonds' | 'emeralds') => {
    if (!confirmLeaveQuestIfNeeded()) return;
    clearEquationMineSession();
    setStoreSection(section);
    setStoreNavTick((t) => t + 1);
    setShowWelcome(false);
    setActiveQuest(null);
    saveSession(null);
    setOpeningQuest(null);
    setOverlay('none');
    setActiveTab('store');
  };

  const showTabBar = !showWelcome && !activeQuest && overlay === 'none';

  const navItems: { id: MainTab; icon: React.ReactNode; label: string }[] = [
    {
      id: 'play',
      icon: <Compass className="w-5 h-5" />,
      label: lang === 'sv' ? 'Spela' : 'Play',
    },
    {
      id: 'map',
      icon: <Map className="w-5 h-5" />,
      label: lang === 'sv' ? 'Karta' : 'Worlds',
    },
    {
      id: 'mult',
      icon: <Swords className="w-5 h-5" />,
      label: lang === 'sv' ? 'Tabeller' : 'Tables',
    },
    {
      id: 'store',
      icon: <Store className="w-5 h-5" />,
      label: lang === 'sv' ? 'Butik' : 'Store',
    },
  ];

  const hasSuperWings = progress.unlockedPowers.includes('power-super-wings');
  const hasEmeraldMagnet = progress.unlockedPowers.includes('power-emerald-magnet');
  const hasDiamondTurbo = progress.unlockedPowers.includes('power-diamond-boost');
  const earnedStoryPowers = getEarnedStoryPowers(progress.completedIds);
  const clearedMineUnits = getClearedEquationMineUnits();
  const todayKey = getLocalTodayKey();
  const dailyChargePct =
    progress.dailyChargeDate === todayKey ? progress.dailyChargePct ?? 0 : 0;
  const pathEval = evaluateStoryPath(
    progress.completedIds,
    clearedMineUnits,
    Boolean(progress.storyCompleted)
  );

  const openStopOpeningPage = (stop: StoryPathStop) => {
    setOpeningStop(stop);
    setOpeningRealm(stop.openingRealmId);
    setOpeningQuest(null);
    setOverlay('realm-intro');
  };

  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      <AmbientSkyMotes />

      {/* Minimal, uncluttered Top Navbar — safe for 390px phones & iPad portrait/landscape */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#070d1d]/85 border-b border-slate-800/70 pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 sm:h-[68px] flex items-center justify-between gap-2">
          {/* Brand (44px+ iPad touch target) */}
          <button
            type="button"
            onClick={() => goHome('play')}
            className="min-h-[44px] py-1 pr-2 flex items-center gap-2 text-left group shrink-0"
          >
            <img
              src="./icon.svg"
              alt="Professor Voxel"
              className="w-10 h-10 rounded-xl shadow-[0_0_16px_rgba(56,189,248,0.3)] group-hover:scale-105 transition-transform"
            />
            <span className="hidden sm:inline font-pixel font-bold text-lg text-white tracking-tight">
              {UI_TEXT.appName[lang]}
            </span>
          </button>

          {/* Desktop / iPad Landscape Segmented Tabs (44px+ touch targets) */}
          {showTabBar && (
            <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-900/90 border border-slate-800 shrink-0">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-bold inline-flex items-center gap-1.5 transition-all ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right HUD: 44px+ Touch Targets for Diamonds, Emeralds, Sound, Lang */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              key={`dia-${progress.diamonds}`}
              onClick={() => openStoreSection('diamonds')}
              className="voxel-btn animate-pop min-h-[44px] flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 font-bold text-sm"
              title={lang === 'sv' ? 'Diamantbutiken' : 'Diamond Store'}
            >
              <Diamond className="w-4 h-4 fill-cyan-300 text-cyan-200 shrink-0" />
              <span className="font-pixel">{progress.diamonds}</span>
            </button>

            <button
              type="button"
              key={`em-${progress.emeralds}`}
              onClick={() => openStoreSection('emeralds')}
              className="voxel-btn animate-pop min-h-[44px] flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-300 font-bold text-sm"
              title={
                lang === 'sv'
                  ? 'Smaragdvalvet (Superkrafter & Lore)'
                  : 'Emerald Vault (Powers & Lore)'
              }
            >
              <Gem className="w-4 h-4 shrink-0" />
              <span className="font-pixel">{progress.emeralds}</span>
            </button>

            <div
              className="hidden xl:flex items-center gap-1 min-h-[44px] px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300 font-bold text-sm"
              title={UI_TEXT.streak[lang]}
            >
              <Flame className="w-4 h-4" />
              <span className="font-pixel">{progress.streak}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                setSoundMuted(next);
                if (!next) playTap();
              }}
              className="min-w-[44px] min-h-[44px] rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center shrink-0"
              title={muted ? 'Unmute sounds' : 'Mute sounds'}
              aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-slate-500" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setLang((l) => (l === 'sv' ? 'en' : 'sv'))}
              className="min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-sm font-bold text-slate-200 hover:text-white inline-flex items-center justify-center gap-1 shrink-0"
              title="Switch language"
            >
              <Globe className="w-4 h-4 text-sky-400 hidden sm:block" />
              {lang.toUpperCase()}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`relative z-10 flex-1 px-4 sm:px-6 pt-5 sm:pt-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] ${
          showTabBar ? 'pb-24 lg:pb-10' : 'pb-10'
        }`}
      >
        {showWelcome ? (
          <WelcomeScreen
            lang={lang}
            onLangChange={setLang}
            playerName={progress.playerName}
            loadout={progress.loadout}
            onStart={(name) => {
              setProgress((prev) => ({
                ...prev,
                playerName: name,
                hasOnboarded: true,
              }));
              setShowWelcome(false);
              setOverlay('cinema');
            }}
            onWatchStory={(name) => {
              setProgress((prev) => ({
                ...prev,
                playerName: name,
                hasOnboarded: true,
              }));
              setShowWelcome(false);
              setOverlay('cinema');
            }}
            onTakeLevelTest={(name) => {
              setProgress((prev) => ({
                ...prev,
                playerName: name,
                hasOnboarded: true,
              }));
              setShowWelcome(false);
              setOverlay('leveltest');
            }}
          />
        ) : overlay === 'leveltest' ? (
          <LevelTest
            lang={lang}
            loadout={progress.loadout}
            alreadyTaken={progress.placement !== null}
            onComplete={(placement, bonusDiamonds) => {
              setProgress((prev) => ({
                ...prev,
                placement,
                diamonds: prev.diamonds + bonusDiamonds,
              }));
            }}
            onExit={() => openStopOpeningPage(pathEval.currentStop)}
          />
        ) : overlay === 'daily' ? (
          <DailyMission
            lang={lang}
            level={progress.placement?.level ?? 2}
            loadout={progress.loadout}
            hasSuperWings={hasSuperWings}
            alreadyDoneToday={progress.dailyMissionDate === getLocalTodayKey()}
            hasEmeraldMagnet={hasEmeraldMagnet}
            hasDiamondTurbo={hasDiamondTurbo}
            onComplete={(em, dia) => {
              const today = getLocalTodayKey();
              setProgress((prev) => {
                const dayStreak = computeNextDayStreak(
                  prev.streak,
                  prev.lastActiveDate
                );
                const curCharge =
                  prev.dailyChargeDate === today ? prev.dailyChargePct ?? 0 : 0;
                const nextCharge = Math.min(100, curCharge + 50);
                const awardFullBonus =
                  nextCharge >= 100 && prev.dailyChargeBonusDate !== today;
                return {
                  ...prev,
                  emeralds: prev.emeralds + em + (awardFullBonus ? 25 : 0),
                  diamonds: prev.diamonds + dia + (awardFullBonus ? 15 : 0),
                  streak: dayStreak.streak,
                  lastActiveDate: dayStreak.lastActiveDate,
                  dailyMissionDate: today,
                  dailyChargeDate: today,
                  dailyChargePct: nextCharge,
                  dailyChargeBonusDate: awardFullBonus
                    ? today
                    : prev.dailyChargeBonusDate,
                };
              });
            }}
            onExit={() => goHome('play', true)}
          />
        ) : overlay === 'realm-intro' ? (
          (() => {
            const activeStop =
              openingStop ??
              STORY_PATH_STOPS.find((s) => s.openingRealmId === openingRealm) ??
              pathEval.currentStop;

            if (activeStop.kind === 'final') {
              return (
                <RealmOpeningPage
                  realmId="chapter2"
                  lang={lang}
                  loadout={progress.loadout}
                  storyPowers={earnedStoryPowers}
                  emeralds={progress.emeralds}
                  diamonds={progress.diamonds}
                  dailyChargePct={dailyChargePct}
                  customEyebrow={
                    lang === 'sv'
                      ? 'STOPP 9 AV 9 • SLUTSTRID'
                      : 'STOP 9 OF 9 • FINAL BATTLE'
                  }
                  customTitleLine1="The"
                  customTitleLine2="Glitch"
                  customQuote={activeStop.whyNext[lang]}
                  progressText={
                    lang === 'sv'
                      ? '5/5 krafter redo • 5 sköldar att krossa'
                      : '5/5 powers ready • 5 shields to break'
                  }
                  onStart={() => setOverlay('final-battle')}
                  onBack={() => goHome('play', true)}
                />
              );
            }

            if (activeStop.kind === 'mine' || openingRealm === 'equation-mine') {
              const req = activeStop.requiredMineUnits ?? [1, 2, 3, 4];
              const doneUnits = req.filter((u) =>
                clearedMineUnits.includes(u)
              ).length;
              return (
                <RealmOpeningPage
                  realmId="equation-mine"
                  lang={lang}
                  loadout={progress.loadout}
                  storyPowers={earnedStoryPowers}
                  emeralds={progress.emeralds}
                  diamonds={progress.diamonds}
                  dailyChargePct={dailyChargePct}
                  customEyebrow={
                    lang === 'sv'
                      ? `STOPP ${activeStop.order} AV 9 • NYCKELJAKT`
                      : `STOP ${activeStop.order} OF 9 • KEY DIG`
                  }
                  customQuote={activeStop.whyNext[lang]}
                  progressText={
                    lang === 'sv'
                      ? `${doneUnits} av ${req.length} nivåer klara (${activeStop.rewardLabel.sv})`
                      : `${doneUnits} of ${req.length} units done (${activeStop.rewardLabel.en})`
                  }
                  onStart={() => setOverlay('mine')}
                  onBack={() => goHome('play', true)}
                />
              );
            }

            const realmKey = openingRealm as Exclude<
              RealmOpeningId,
              'equation-mine'
            >;
            const qIds = REALM_QUEST_IDS[realmKey];
            const realmQuests = qIds
              .map((id) => QUESTS.find((q) => q.id === id))
              .filter((q): q is Quest => Boolean(q));
            const doneCount = realmQuests.filter((q) =>
              progress.completedIds.includes(q.id)
            ).length;
            const targetQuest =
              openingQuest && qIds.includes(openingQuest.id)
                ? openingQuest
                : realmQuests.find((q) => !progress.completedIds.includes(q.id)) ??
                  realmQuests[0];

            return (
              <RealmOpeningPage
                realmId={openingRealm}
                lang={lang}
                loadout={progress.loadout}
                storyPowers={earnedStoryPowers}
                emeralds={progress.emeralds}
                diamonds={progress.diamonds}
                dailyChargePct={dailyChargePct}
                customQuote={activeStop.whyNext[lang]}
                progressText={
                  lang === 'sv'
                    ? `${doneCount} av ${realmQuests.length} uppdrag klara`
                    : `${doneCount} of ${realmQuests.length} missions done`
                }
                subtitleText={
                  targetQuest
                    ? `${lang === 'sv' ? 'Nästa:' : 'Up next:'} ${
                        targetQuest.title[lang]
                      }`
                    : undefined
                }
                onStart={() => {
                  if (targetQuest) {
                    setOpeningQuest(null);
                    setOverlay('none');
                    startQuest(targetQuest);
                  }
                }}
                onBack={() => goHome(activeTab, true)}
              />
            );
          })()
        ) : overlay === 'mine' ? (
          <EquationMine
            lang={lang}
            hasEmeraldMagnet={hasEmeraldMagnet}
            hasDiamondTurbo={hasDiamondTurbo}
            onEarnRewards={(em, dia) => {
              if (em <= 0 && dia <= 0) return;
              setProgress((prev) => {
                const dayStreak = computeNextDayStreak(
                  prev.streak,
                  prev.lastActiveDate
                );
                return {
                  ...prev,
                  emeralds: prev.emeralds + em,
                  diamonds: prev.diamonds + dia,
                  streak: dayStreak.streak,
                  lastActiveDate: dayStreak.lastActiveDate,
                };
              });
            }}
            onStoryContinue={() => {
              const latestMineUnits = getClearedEquationMineUnits();
              const latestEval = evaluateStoryPath(
                progress.completedIds,
                latestMineUnits,
                Boolean(progress.storyCompleted)
              );
              openStopOpeningPage(latestEval.currentStop);
            }}
            onExit={() => goHome('play', true)}
          />
        ) : overlay === 'power-restore' && pendingPowerScene ? (
          <PowerRestoreScene
            powerId={pendingPowerScene}
            earnedPowers={earnedStoryPowers}
            nextStopLabel={pathEval.currentStop.title[lang]}
            nextStopWhy={pathEval.currentStop.whyNext[lang]}
            lang={lang}
            loadout={progress.loadout}
            onContinue={() => {
              const seen = pendingPowerScene;
              setProgress((prev) => ({
                ...prev,
                seenPowerScenes: Array.from(
                  new Set([...(prev.seenPowerScenes ?? []), seen])
                ),
              }));
              setPendingPowerScene(null);
              openStopOpeningPage(pathEval.currentStop);
            }}
          />
        ) : overlay === 'final-battle' ? (
          <GlitchFinalBattle
            lang={lang}
            loadout={progress.loadout}
            earnedPowers={earnedStoryPowers}
            onVictory={() => {
              setProgress((prev) => ({
                ...prev,
                storyCompleted: true,
                emeralds: prev.storyCompleted ? prev.emeralds : prev.emeralds + 150,
                diamonds: prev.storyCompleted ? prev.diamonds : prev.diamonds + 100,
              }));
              setOverlay('ending');
            }}
            onExit={() => goHome('play', true)}
          />
        ) : overlay === 'tools' ? (
          <MathManipulativesLab
            lang={lang}
            onExit={() => goHome('play', true)}
          />
        ) : overlay === 'cinema' || overlay === 'ending' ? (
          <StoryCinema
            lang={lang}
            mode={overlay === 'ending' ? 'ending' : 'intro'}
            playerName={progress.playerName}
            loadout={progress.loadout}
            storyPowers={earnedStoryPowers}
            onClose={() => {
              if (overlay === 'cinema') {
                setProgress((prev) => ({
                  ...prev,
                  hasOnboarded: true,
                  hasSeenIntroFilm: true,
                }));
                if (!progress.placement && !progress.hasSeenIntroFilm) {
                  setOverlay('leveltest');
                  return;
                }
              }
              goHome('play', true);
            }}
          />
        ) : activeQuest ? (
          <QuestPlayer
            quest={activeQuest}
            lang={lang}
            loadout={progress.loadout}
            initialStepIdx={activeStepIdx}
            hasSuperWings={hasSuperWings}
            alreadyCompleted={progress.completedIds.includes(activeQuest.id)}
            hasEmeraldMagnet={hasEmeraldMagnet}
            hasDiamondTurbo={hasDiamondTurbo}
            onStepChange={(idx) => {
              setActiveStepIdx(idx);
              saveSession({ questId: activeQuest.id, stepIdx: idx });
            }}
            onExit={() => {
              const finishedId = activeQuest.id;
              saveSession(null);
              setActiveQuest(null);
              if (pendingPowerScene) {
                setOverlay('power-restore');
              } else if (progress.completedIds.includes(finishedId)) {
                openStopOpeningPage(pathEval.currentStop);
              }
            }}
            onComplete={(id, em, dia) => {
              saveSession(null);
              handleQuestComplete(id, em, dia);
            }}
          />
        ) : activeTab === 'store' ? (
          <DiamondStore
            key={`${storeSection}-${storeNavTick}`}
            lang={lang}
            initialSection={storeSection}
            diamonds={progress.diamonds}
            emeralds={progress.emeralds}
            ownedIds={progress.ownedItems}
            unlockedPowers={progress.unlockedPowers}
            unlockedLore={progress.unlockedLore}
            loadout={progress.loadout}
            storyPowers={earnedStoryPowers}
            onBuy={handleBuyItem}
            onEquip={handleEquipItem}
            onBuyLore={handleBuyLore}
            onExit={() => goHome('play', true)}
          />
        ) : activeTab === 'mult' ? (
          <MultiplicationArena
            lang={lang}
            speedrunSeconds={
              progress.unlockedPowers.includes('power-time-shield') ? 75 : 60
            }
            onExit={() => goHome('play', true)}
            onEarnRewards={(emeralds, diamonds) => {
              setProgress((prev) => ({
                ...prev,
                emeralds: prev.emeralds + emeralds,
                diamonds: prev.diamonds + diamonds,
              }));
              if (emeralds > 0 || diamonds > 0) {
                addDailyCharge(50);
              }
            }}
          />
        ) : (
          <QuestHub
            lang={lang}
            mode={activeTab}
            playerName={progress.playerName}
            completedIds={progress.completedIds}
            clearedMineUnits={clearedMineUnits}
            loadout={progress.loadout}
            storyPowers={earnedStoryPowers}
            dailyChargePct={dailyChargePct}
            storyCompleted={Boolean(progress.storyCompleted)}
            placement={progress.placement}
            onOpenEndingFilm={() => setOverlay('ending')}
            onSelectQuest={startQuest}
            onOpenStop={openStopOpeningPage}
            onOpenMultArena={() => setActiveTab('mult')}
            onOpenStore={() => openStoreSection('diamonds')}
            onOpenCinema={() => setOverlay('cinema')}
            onOpenLevelTest={() => setOverlay('leveltest')}
            onOpenDailyMission={() => setOverlay('daily')}
            onOpenEquationMine={() => setOverlay('mine')}
            onOpenMathTools={() => setOverlay('tools')}
            onOpenRealmOpening={(realmId) => {
              const matchingStop =
                STORY_PATH_STOPS.find((s) => s.openingRealmId === realmId) ??
                null;
              setOpeningStop(matchingStop);
              setOpeningRealm(realmId);
              setOverlay('realm-intro');
            }}
            dailyDoneToday={progress.dailyMissionDate === getLocalTodayKey()}
          />
        )}
      </main>

      {/* Mobile & iPad Portrait Native Bottom Tab Bar (shown on < 1024px) */}
      {showTabBar && (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 backdrop-blur-xl bg-[#070d1d]/92 border-t border-slate-800/90 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <div className="max-w-md mx-auto grid grid-cols-4 gap-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`min-h-[48px] flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition-all ${
                    active
                      ? 'text-emerald-300 bg-emerald-500/15'
                      : 'text-slate-300 hover:text-slate-100'
                  }`}
                >
                  {item.icon}
                  <span className="text-xs font-bold">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}

export default App;
