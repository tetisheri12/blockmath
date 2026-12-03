import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Crown,
  Diamond,
  Lock,
  Shirt,
  Sparkles,
  Store,
} from 'lucide-react';
import { Lang } from '../types';
import {
  MentorLoadout,
  STORE_ITEMS,
  StoreItem,
  getMentorRank,
} from '../data/store';
import { ProfessorVoxelAvatar } from './MentorArt';
import { CelebrationBurst } from './CelebrationBurst';
import { playCelebrate, playCoin } from '../utils/sounds';

interface Props {
  lang: Lang;
  diamonds: number;
  ownedIds: string[];
  loadout: MentorLoadout;
  onBuy: (item: StoreItem) => void;
  onEquip: (item: StoreItem) => void;
  onExit: () => void;
}

const RARITY_STYLES = {
  common: 'bg-slate-700/60 text-slate-300 border-slate-600',
  rare: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
  epic: 'bg-violet-500/20 text-violet-300 border-violet-400/40',
  legendary: 'bg-amber-500/20 text-amber-300 border-amber-400/50',
};

export const DiamondStore: React.FC<Props> = ({
  lang,
  diamonds,
  ownedIds,
  loadout,
  onBuy,
  onEquip,
  onExit,
}) => {
  const [activeTab, setActiveTab] = useState<'hat' | 'outfit' | 'aura'>('hat');
  const [burstKey, setBurstKey] = useState(0);
  const [celebrating, setCelebrating] = useState(false);

  const rank = getMentorRank(ownedIds.length);
  const filteredItems = STORE_ITEMS.filter((i) => i.slot === activeTab);

  const isEquipped = (item: StoreItem) => loadout[item.slot] === item.itemId;

  const triggerHype = () => {
    setBurstKey((k) => k + 1);
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 1200);
  };

  const handleBuy = (item: StoreItem) => {
    if (diamonds < item.price) return;
    onBuy(item);
    playCelebrate();
    triggerHype();
  };

  const handleEquip = (item: StoreItem) => {
    onEquip(item);
    playCoin();
    triggerHype();
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-6 animate-slide-up">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 rounded-2xl quest-card border border-cyan-400/25">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Tillbaka till kartan' : 'Back to Quest Map'}
        </button>

        <div className="inline-flex items-center gap-2 font-pixel font-bold text-cyan-200">
          <Store className="w-5 h-5 text-cyan-400" />
          {lang === 'sv' ? 'Diamantbutiken' : 'Diamond Store'}
        </div>

        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-pixel font-bold text-sm shadow-[0_0_16px_rgba(34,211,238,0.25)]">
          <Diamond className="w-4 h-4 fill-cyan-300 text-cyan-200" />
          {diamonds} {lang === 'sv' ? 'Diamanter' : 'Diamonds'}
        </div>
      </div>

      {/* Split Layout: Live Mentor Preview (Left) + Shop Shelves (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Live Professor Voxel Wardrobe Preview */}
        <aside className="lg:col-span-4 relative p-6 sm:p-7 rounded-[28px] workbench-surface border border-cyan-400/30 flex flex-col items-center text-center gap-4 overflow-hidden">
          <CelebrationBurst triggerKey={burstKey} />

          <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300">
            ★ {rank[lang]}
          </span>

          <div className="py-4">
            <ProfessorVoxelAvatar
              mood={celebrating ? 'celebrate' : 'happy'}
              size="xl"
              loadout={loadout}
            />
          </div>

          <div>
            <h2 className="font-pixel text-2xl font-bold text-white">
              Professor Voxel
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-xs">
              {lang === 'sv'
                ? 'Klara matteuppdrag & multiplikationsrundor för att tjäna diamanter och låsa upp nya dräkter!'
                : 'Complete math quests & multiplication rounds to earn diamonds and unlock epic costumes!'}
            </p>
          </div>

          {/* Unlocked Count Progress */}
          <div className="w-full pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold">
            <span className="text-slate-400">
              {lang === 'sv' ? 'Upplåsta prylar' : 'Unlocked gear'}
            </span>
            <span className="text-cyan-300 font-mono">
              {ownedIds.length} / {STORE_ITEMS.length}
            </span>
          </div>
        </aside>

        {/* RIGHT: Store Category Tabs & Items */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          {/* Category Tabs */}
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
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border inline-flex items-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 border-cyan-300 shadow-[0_4px_16px_rgba(34,211,238,0.3)]'
                    : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Item Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredItems.map((item) => {
              const owned = ownedIds.includes(item.id);
              const equipped = isEquipped(item);
              const canAfford = diamonds >= item.price;

              // Build preview loadout showing how this item looks!
              const previewLoadout: MentorLoadout = {
                ...loadout,
                [item.slot]: item.itemId,
              };

              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-[24px] quest-card border transition-all flex flex-col justify-between gap-4 ${
                    equipped
                      ? 'border-emerald-400/70 shadow-[0_0_24px_rgba(16,185,129,0.18)]'
                      : 'border-slate-700/80 hover:border-cyan-400/50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <ProfessorVoxelAvatar
                      mood="happy"
                      size="md"
                      loadout={previewLoadout}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${RARITY_STYLES[item.rarity]}`}
                        >
                          {item.rarity}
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

                  {/* Action Button */}
                  <div className="pt-2 border-t border-slate-800/80 flex justify-end">
                    {equipped ? (
                      <span className="px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-extrabold inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        {lang === 'sv' ? 'Utrustad' : 'Equipped'}
                      </span>
                    ) : owned ? (
                      <button
                        type="button"
                        onClick={() => handleEquip(item)}
                        className="voxel-btn px-5 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-xs font-extrabold"
                      >
                        {lang === 'sv' ? 'Använd' : 'Equip'}
                      </button>
                    ) : canAfford ? (
                      <button
                        type="button"
                        onClick={() => handleBuy(item)}
                        className="voxel-btn px-5 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 shadow-[0_4px_16px_rgba(34,211,238,0.3)]"
                      >
                        <Diamond className="w-3.5 h-3.5 fill-slate-950" />
                        {lang === 'sv'
                          ? `Köp (${item.price})`
                          : `Buy (${item.price})`}
                      </button>
                    ) : (
                      <span className="px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-500 text-xs font-bold inline-flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        {lang === 'sv'
                          ? `Behöver ${item.price} 💎`
                          : `Need ${item.price} 💎`}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
