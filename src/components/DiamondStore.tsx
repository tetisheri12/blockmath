import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Crown,
  Diamond,
  Flame,
  Gem,
  Lock,
  Magnet,
  Shirt,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react';
import { Lang } from '../types';
import {
  EMERALD_POWERS,
  EmeraldPower,
  LoreScrollId,
  MentorLoadout,
  PowerId,
  SECRET_LORE_SCROLLS,
  STORE_ITEMS,
  SecretLoreScroll,
  StoreItem,
  getMentorRank,
} from '../data/store';
import { ProfessorVoxelAvatar } from './MentorArt';
import { CelebrationBurst } from './CelebrationBurst';
import { playCelebrate, playCoin } from '../utils/sounds';

interface Props {
  lang: Lang;
  initialSection?: 'diamonds' | 'emeralds';
  diamonds: number;
  emeralds: number;
  ownedIds: string[];
  unlockedPowers: PowerId[];
  unlockedLore: LoreScrollId[];
  loadout: MentorLoadout;
  onBuy: (item: StoreItem) => void;
  onEquip: (item: StoreItem) => void;
  onBuyPower: (power: EmeraldPower) => void;
  onBuyLore: (scroll: SecretLoreScroll) => void;
  onExit: () => void;
}

const RARITY_STYLES = {
  common: 'bg-slate-700/60 text-slate-300 border-slate-600',
  rare: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
  epic: 'bg-violet-500/20 text-violet-300 border-violet-400/40',
  legendary: 'bg-amber-500/20 text-amber-300 border-amber-400/50',
};

const RARITY_LABELS = {
  common: { sv: 'Vanlig', en: 'Common' },
  rare: { sv: 'Sällsynt', en: 'Rare' },
  epic: { sv: 'Episk', en: 'Epic' },
  legendary: { sv: 'Legendarisk', en: 'Legendary' },
};

export const DiamondStore: React.FC<Props> = ({
  lang,
  initialSection = 'diamonds',
  diamonds,
  emeralds,
  ownedIds,
  unlockedPowers,
  unlockedLore,
  loadout,
  onBuy,
  onEquip,
  onBuyPower,
  onBuyLore,
  onExit,
}) => {
  const [section, setSection] = useState<'diamonds' | 'emeralds'>(
    initialSection
  );
  const [activeTab, setActiveTab] = useState<'hat' | 'outfit' | 'aura'>('hat');
  const [emeraldSubTab, setEmeraldSubTab] = useState<'powers' | 'lore'>(
    'powers'
  );
  const [readingLoreId, setReadingLoreId] = useState<LoreScrollId | null>(null);
  const [confirmBuyId, setConfirmBuyId] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [celebrating, setCelebrating] = useState(false);

  const hasSuperWings = unlockedPowers.includes('power-super-wings');
  const rank = getMentorRank(ownedIds.length + unlockedPowers.length);
  const filteredItems = STORE_ITEMS.filter((i) => i.slot === activeTab);

  const isEquipped = (item: StoreItem) => loadout[item.slot] === item.itemId;

  const triggerHype = () => {
    setBurstKey((k) => k + 1);
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 1200);
  };

  const handleBuy = (item: StoreItem) => {
    if (diamonds < item.price) return;
    setConfirmBuyId(null);
    onBuy(item);
    playCelebrate();
    triggerHype();
  };

  const handleEquip = (item: StoreItem) => {
    setConfirmBuyId(null);
    onEquip(item);
    playCoin();
    triggerHype();
  };

  const handleBuyPower = (power: EmeraldPower) => {
    if (emeralds < power.price) return;
    setConfirmBuyId(null);
    onBuyPower(power);
    playCelebrate();
    triggerHype();
  };

  const handleBuyLore = (scroll: SecretLoreScroll) => {
    if (emeralds < scroll.price) return;
    setConfirmBuyId(null);
    onBuyLore(scroll);
    setReadingLoreId(scroll.id);
    playCelebrate();
    triggerHype();
  };

  const renderPowerIcon = (icon: EmeraldPower['icon']) => {
    if (icon === 'zap') return <Zap className="w-5 h-5" />;
    if (icon === 'timer') return <Timer className="w-5 h-5" />;
    if (icon === 'magnet') return <Magnet className="w-5 h-5" />;
    return <Flame className="w-5 h-5" />;
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6 animate-slide-up">
      {/* Top Bar: Back + Dual Store Switcher (44px+ touch targets) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-3 rounded-xl inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white hover:bg-slate-800/60 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Tillbaka' : 'Back'}
        </button>

        {/* Diamond vs Emerald Store Switcher */}
        <div className="flex items-center p-1 rounded-full bg-slate-900/90 border border-slate-700/80">
          <button
            type="button"
            onClick={() => {
              setSection('diamonds');
              setConfirmBuyId(null);
            }}
            className={`min-h-[40px] px-4 py-1.5 rounded-full text-sm font-bold inline-flex items-center gap-1.5 transition-all ${
              section === 'diamonds'
                ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Diamond className="w-4 h-4 fill-current" />
            {lang === 'sv' ? 'Diamantbutik' : 'Diamond Wardrobe'} ({diamonds})
          </button>
          <button
            type="button"
            onClick={() => {
              setSection('emeralds');
              setConfirmBuyId(null);
            }}
            className={`min-h-[40px] px-4 py-1.5 rounded-full text-sm font-bold inline-flex items-center gap-1.5 transition-all ${
              section === 'emeralds'
                ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Gem className="w-4 h-4" />
            {lang === 'sv' ? 'Smaragdvalvet' : 'Emerald Powers'} ({emeralds})
          </button>
        </div>
      </div>

      {/* Split Layout: Live Mentor Preview (Left) + Active Store (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Live Professor Voxel Showcase */}
        <aside className="lg:col-span-4 relative p-6 rounded-[28px] workbench-surface border border-slate-700/80 flex flex-col items-center text-center gap-4 overflow-hidden">
          <CelebrationBurst triggerKey={burstKey} />

          <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300">
            ★ {rank[lang]}
          </span>

          <div className="py-2">
            <ProfessorVoxelAvatar
              mood={celebrating ? 'celebrate' : 'happy'}
              size="xl"
              loadout={loadout}
              hasSuperWings={hasSuperWings}
            />
          </div>

          <div>
            <h2 className="font-pixel text-2xl font-bold text-white">
              Professor Voxel
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-xs">
              {section === 'diamonds'
                ? lang === 'sv'
                  ? 'Använd diamanter för nya hattar, rustningar och robot-pet!'
                  : 'Spend diamonds on new hats, armor, and your Mini-Bot pet!'
                : lang === 'sv'
                ? 'Använd smaragder för riktiga superkrafter och hemlig Voxel-lore!'
                : 'Spend emeralds on real superpowers and secret Voxelverse lore!'}
            </p>
          </div>

          {/* Active Powers Pills */}
          {unlockedPowers.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-800 w-full">
              {EMERALD_POWERS.filter((p) => unlockedPowers.includes(p.id)).map(
                (p) => (
                  <span
                    key={p.id}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300"
                  >
                    ⚡ {p.effectBadge[lang]}
                  </span>
                )
              )}
            </div>
          )}
        </aside>

        {/* RIGHT: DIAMOND WARDROBE OR EMERALD VAULT */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          {section === 'diamonds' ? (
            <>
              {/* Diamond Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    id: 'hat' as const,
                    icon: <Crown className="w-4 h-4" />,
                    label: lang === 'sv' ? 'Hattar & Hjälmar' : 'Hats & Helmets',
                  },
                  {
                    id: 'outfit' as const,
                    icon: <Shirt className="w-4 h-4" />,
                    label: lang === 'sv' ? 'Dräkter & Rustningar' : 'Costumes & Armor',
                  },
                  {
                    id: 'aura' as const,
                    icon: <Sparkles className="w-4 h-4" />,
                    label: lang === 'sv' ? 'Auror & Robot-pet' : 'Auras & Mini-Bot',
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border inline-flex items-center gap-2 transition-all ${
                      activeTab === tab.id
                        ? 'bg-white text-slate-950 border-white'
                        : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Diamond Item Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredItems.map((item) => {
                  const owned = ownedIds.includes(item.id);
                  const equipped = isEquipped(item);
                  const canAfford = diamonds >= item.price;
                  const previewLoadout: MentorLoadout = {
                    ...loadout,
                    [item.slot]: item.itemId,
                  };

                  return (
                    <div
                      key={item.id}
                      className={`p-5 rounded-3xl quest-card border transition-all flex flex-col justify-between gap-4 ${
                        equipped
                          ? 'border-emerald-400/70'
                          : 'border-slate-800 hover:border-cyan-400/50'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <ProfessorVoxelAvatar
                          mood="happy"
                          size="md"
                          loadout={previewLoadout}
                          hasSuperWings={hasSuperWings}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${RARITY_STYLES[item.rarity]}`}
                            >
                              {RARITY_LABELS[item.rarity][lang]}
                            </span>
                            {!owned && (
                              <span className="inline-flex items-center gap-1 text-xs font-pixel font-bold text-cyan-300">
                                <Diamond className="w-3.5 h-3.5 fill-cyan-300" />
                                {item.price}
                              </span>
                            )}
                          </div>
                          <h3 className="font-pixel text-base font-bold text-white mt-1.5">
                            {item.name[lang]}
                          </h3>
                          <p className="text-xs text-slate-300/90 mt-1 leading-relaxed">
                            {item.desc[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 flex justify-end gap-2">
                        {equipped ? (
                          <span className="min-h-[44px] px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-sm font-extrabold inline-flex items-center gap-1.5">
                            <Check className="w-4 h-4" />
                            {lang === 'sv' ? 'Utrustad' : 'Equipped'}
                          </span>
                        ) : owned ? (
                          <button
                            type="button"
                            onClick={() => handleEquip(item)}
                            className="voxel-btn min-h-[44px] px-5 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-sm font-extrabold"
                          >
                            {lang === 'sv' ? 'Använd' : 'Equip'}
                          </button>
                        ) : canAfford ? (
                          confirmBuyId === item.id ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setConfirmBuyId(null)}
                                className="min-h-[44px] px-3.5 py-2 rounded-full bg-slate-800 text-slate-300 text-xs font-bold"
                              >
                                {lang === 'sv' ? 'Avbryt' : 'Cancel'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleBuy(item)}
                                className="voxel-btn min-h-[44px] px-4 py-2 rounded-full bg-amber-400 text-slate-950 text-sm font-extrabold"
                              >
                                {lang === 'sv' ? 'Köp nu?' : 'Buy this?'}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmBuyId(item.id)}
                              className="voxel-btn min-h-[44px] px-5 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 text-sm font-extrabold inline-flex items-center gap-1.5"
                            >
                              <Diamond className="w-3.5 h-3.5 fill-slate-950" />
                              {lang === 'sv'
                                ? `Köp (${item.price})`
                                : `Buy (${item.price})`}
                            </button>
                          )
                        ) : (
                          <span className="min-h-[44px] px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-sm font-bold inline-flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5" />
                            {item.price} 💎
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              {/* Emerald Sub-Tabs: Superpowers vs Secret Lore */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setEmeraldSubTab('powers')}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border inline-flex items-center gap-2 transition-all ${
                    emeraldSubTab === 'powers'
                      ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                      : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  {lang === 'sv' ? 'Superkrafter' : 'Superpowers'} (
                  {unlockedPowers.length}/{EMERALD_POWERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setEmeraldSubTab('lore')}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border inline-flex items-center gap-2 transition-all ${
                    emeraldSubTab === 'lore'
                      ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                      : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  {lang === 'sv' ? 'Hemlig Lore' : 'Secret Lore'} (
                  {unlockedLore.length}/{SECRET_LORE_SCROLLS.length})
                </button>
              </div>

              {/* EMERALD SUPERPOWERS GRID */}
              {emeraldSubTab === 'powers' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {EMERALD_POWERS.map((power) => {
                    const owned = unlockedPowers.includes(power.id);
                    const canAfford = emeralds >= power.price;

                    return (
                      <div
                        key={power.id}
                        className={`p-5 rounded-3xl quest-card border transition-all flex flex-col justify-between gap-4 ${
                          owned
                            ? 'border-emerald-400/70'
                            : 'border-slate-800 hover:border-emerald-400/40'
                        }`}
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between">
                            <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center">
                              {renderPowerIcon(power.icon)}
                            </div>
                            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300">
                              {power.effectBadge[lang]}
                            </span>
                          </div>

                          <div>
                            <h3 className="font-pixel text-base font-bold text-white">
                              {power.name[lang]}
                            </h3>
                            <p className="text-xs text-slate-300/90 mt-1 leading-relaxed">
                              {power.desc[lang]}
                            </p>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                          <span className="text-xs font-pixel font-bold text-emerald-300 inline-flex items-center gap-1">
                            <Gem className="w-3.5 h-3.5" /> {power.price}
                          </span>

                          {owned ? (
                            <span className="min-h-[44px] px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-sm font-extrabold inline-flex items-center gap-1">
                              <Check className="w-4 h-4" />
                              {lang === 'sv' ? 'Aktiv!' : 'Active!'}
                            </span>
                          ) : canAfford ? (
                            confirmBuyId === power.id ? (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setConfirmBuyId(null)}
                                  className="min-h-[44px] px-3 py-2 rounded-full bg-slate-800 text-slate-300 text-xs font-bold"
                                >
                                  {lang === 'sv' ? 'Avbryt' : 'Cancel'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleBuyPower(power)}
                                  className="voxel-btn min-h-[44px] px-4 py-2 rounded-full bg-amber-400 text-slate-950 text-sm font-extrabold"
                                >
                                  {lang === 'sv' ? 'Köp nu?' : 'Buy this?'}
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmBuyId(power.id)}
                                className="voxel-btn min-h-[44px] px-5 py-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 text-sm font-extrabold"
                              >
                                {lang === 'sv' ? 'Lås upp kraft' : 'Unlock Power'}
                              </button>
                            )
                          ) : (
                            <span className="min-h-[44px] px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-sm font-bold inline-flex items-center gap-1">
                              <Lock className="w-3.5 h-3.5" />
                              {power.price} 💚
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* SECRET LORE SCROLLS */
                <div className="flex flex-col gap-4">
                  {SECRET_LORE_SCROLLS.map((scroll) => {
                    const owned = unlockedLore.includes(scroll.id);
                    const canAfford = emeralds >= scroll.price;
                    const isOpen = readingLoreId === scroll.id;

                    return (
                      <div
                        key={scroll.id}
                        className={`p-5 rounded-3xl quest-card border transition-all flex flex-col gap-3 ${
                          owned
                            ? 'border-violet-400/50'
                            : 'border-slate-800 hover:border-emerald-400/40'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-widest text-violet-300">
                              📜 {scroll.chapterTag[lang]}
                            </span>
                            <h3 className="font-pixel text-lg font-bold text-white mt-0.5">
                              {scroll.title[lang]}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-400 mt-1">
                              {scroll.teaser[lang]}
                            </p>
                          </div>

                          {owned ? (
                            <button
                              type="button"
                              onClick={() =>
                                setReadingLoreId(isOpen ? null : scroll.id)
                              }
                              className="voxel-btn px-4 py-2 rounded-full bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/50 text-violet-200 text-xs font-bold inline-flex items-center gap-1.5"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              {isOpen
                                ? lang === 'sv'
                                  ? 'Stäng'
                                  : 'Close'
                                : lang === 'sv'
                                ? 'Läs berättelsen'
                                : 'Read Scroll'}
                            </button>
                          ) : canAfford ? (
                            confirmBuyId === scroll.id ? (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setConfirmBuyId(null)}
                                  className="min-h-[44px] px-3 py-2 rounded-full bg-slate-800 text-slate-300 text-xs font-bold"
                                >
                                  {lang === 'sv' ? 'Avbryt' : 'Cancel'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleBuyLore(scroll)}
                                  className="voxel-btn min-h-[44px] px-4 py-2 rounded-full bg-amber-400 text-slate-950 text-sm font-extrabold"
                                >
                                  {lang === 'sv' ? 'Lås upp nu?' : 'Unlock now?'}
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmBuyId(scroll.id)}
                                className="voxel-btn min-h-[44px] px-4 py-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 text-sm font-extrabold inline-flex items-center gap-1.5"
                              >
                                <Gem className="w-3.5 h-3.5" />
                                {lang === 'sv'
                                  ? `Lås upp (${scroll.price})`
                                  : `Unlock (${scroll.price})`}
                              </button>
                            )
                          ) : (
                            <span className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-500 text-xs font-bold inline-flex items-center gap-1">
                              <Lock className="w-3.5 h-3.5" />
                              {scroll.price} 💚
                            </span>
                          )}
                        </div>

                        {owned && isOpen && (
                          <div className="p-4 rounded-2xl bg-[#070d1d]/90 border border-violet-400/35 text-slate-200 text-sm leading-relaxed animate-slide-up">
                            {scroll.story[lang]}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
};
