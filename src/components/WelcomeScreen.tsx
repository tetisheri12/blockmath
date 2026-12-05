import React, { useState } from 'react';
import {
  ArrowRight,
  Diamond,
  Film,
  Globe,
  Share,
  Sparkles,
  Swords,
  Target,
} from 'lucide-react';
import { Lang } from '../types';
import { QUESTS } from '../data/quests';
import { MentorLoadout } from '../data/store';
import { ProfessorVoxelAvatar } from './MentorArt';
import { CelebrationBurst } from './CelebrationBurst';
import { playCelebrate } from '../utils/sounds';

interface Props {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  playerName: string;
  loadout: MentorLoadout;
  onStart: (name: string) => void;
  onWatchStory: (name: string) => void;
  onTakeLevelTest: (name: string) => void;
}

export const WelcomeScreen: React.FC<Props> = ({
  lang,
  onLangChange,
  playerName,
  loadout,
  onStart,
  onWatchStory,
  onTakeLevelTest,
}) => {
  const [nameInput, setNameInput] = useState(playerName);
  const [burstKey, setBurstKey] = useState(0);
  const [celebrating, setCelebrating] = useState(false);

  const handleLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    playCelebrate();
    setBurstKey((k) => k + 1);
    setCelebrating(true);
    window.setTimeout(() => {
      onStart(nameInput.trim());
    }, 360);
  };

  const displayName = nameInput.trim();

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-8 animate-slide-up">
      <div className="relative w-full max-w-3xl p-6 sm:p-10 rounded-[32px] workbench-surface border border-sky-400/25 overflow-hidden">
        <CelebrationBurst triggerKey={burstKey} />

        {/* Top Language Switcher */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            BlockMath • {lang === 'sv' ? 'Äventyrsmatte' : 'Math Quests'}
          </div>

          <div className="flex items-center p-1 rounded-full bg-slate-900/90 border border-slate-700/80">
            <Globe className="w-3.5 h-3.5 text-sky-400 ml-2 mr-1" />
            <button
              type="button"
              onClick={() => onLangChange('sv')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'sv'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Svenska
            </button>
            <button
              type="button"
              onClick={() => onLangChange('en')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Center Hero: Full-body Professor Voxel + Speech Bubble */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Full-Body Animated Mentor */}
          <div className="md:col-span-5 flex flex-col items-center gap-3">
            <ProfessorVoxelAvatar
              mood={celebrating ? 'celebrate' : 'happy'}
              size="xl"
              loadout={loadout}
            />
            <span className="text-xs font-bold uppercase tracking-widest text-sky-300">
              Professor Voxel
            </span>
          </div>

          {/* Right: Welcome Speech + Name + Start CTA */}
          <form
            onSubmit={handleLaunch}
            className="md:col-span-7 flex flex-col gap-5"
          >
            <div>
              <h1 className="font-pixel text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-emerald-300 leading-tight">
                {displayName
                  ? lang === 'sv'
                    ? `Hej ${displayName}! Redo för äventyr?`
                    : `Hey ${displayName}! Ready to explore?`
                  : lang === 'sv'
                  ? 'Hej utforskare! Välkommen till BlockMath!'
                  : 'Hey Explorer! Welcome to BlockMath!'}
              </h1>

              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {lang === 'sv'
                  ? 'Jag är Professor Voxel! Tillsammans bygger vi baser, löser redstone-pussel, tränar multiplikationstabellen och samlar diamanter till coola dräkter!'
                  : 'I’m Professor Voxel! Together we’ll build bases, solve redstone puzzles, master times tables, and earn diamonds for epic mentor gear!'}
              </p>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-emerald-300 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {lang === 'sv'
                  ? `${QUESTS.length} uppdrag (Åk 5–6 & Kod)`
                  : `${QUESTS.length} Quests (Grade 5–6 & Code)`}
              </span>
              <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-amber-300 inline-flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5" />
                {lang === 'sv' ? 'Tabellarenan 1–12' : 'Times Tables 1–12'}
              </span>
              <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-cyan-300 inline-flex items-center gap-1.5">
                <Diamond className="w-3.5 h-3.5 fill-cyan-300" />
                {lang === 'sv' ? 'Diamantbutik' : 'Diamond Store'}
              </span>
            </div>

            {/* Explorer Name Input */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="explorer-name"
                className="text-xs font-bold uppercase tracking-wider text-slate-400"
              >
                {lang === 'sv'
                  ? 'Ditt utforskarnamn (valfritt)'
                  : 'Your Explorer Name (optional)'}
              </label>
              <input
                id="explorer-name"
                type="text"
                maxLength={20}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={
                  lang === 'sv' ? 'Skriv ditt namn här...' : 'Type your name...'
                }
                className="w-full px-4 py-3 rounded-2xl bg-slate-950/90 border-2 border-slate-700 focus:border-emerald-400 outline-none text-white font-bold text-base placeholder:text-slate-500 transition-colors"
              />
            </div>

            {/* Big Glowing Start CTA + Story Cinema CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="voxel-btn px-7 py-3.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 text-slate-950 font-pixel font-extrabold text-base sm:text-lg shadow-[0_8px_28px_rgba(52,211,153,0.35)] inline-flex items-center justify-center gap-2"
              >
                {lang === 'sv' ? 'Starta äventyret' : 'Start Adventure'}
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onTakeLevelTest(nameInput.trim())}
                className="voxel-btn px-5 py-3.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 font-bold text-sm inline-flex items-center gap-2"
              >
                <Target className="w-4 h-4 text-amber-300" />
                {lang === 'sv' ? 'Nivåtest (2 min)' : 'Level Test (2 min)'}
              </button>

              <button
                type="button"
                onClick={() => onWatchStory(nameInput.trim())}
                className="voxel-btn px-5 py-3.5 rounded-full bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/50 text-violet-200 font-bold text-sm inline-flex items-center gap-2"
              >
                <Film className="w-4 h-4 text-violet-300" />
                {lang === 'sv' ? 'Se berättelsefilmen' : 'Watch Story Intro'}
              </button>
            </div>
          </form>
        </div>

        {/* Subtle iPad Install Tip */}
        <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-center gap-2 text-xs text-slate-400 text-center">
          <Share className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span>
            {lang === 'sv'
              ? 'iPad-tips: Tryck på Dela-knappen i Safari → "Lägg till på hemskärmen" för helskärmsapp!'
              : 'iPad Tip: Tap Share in Safari → "Add to Home Screen" to play full-screen like an app!'}
          </span>
        </div>
      </div>
    </div>
  );
};
