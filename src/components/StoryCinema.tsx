import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { Lang } from '../types';
import { ENDING_SCENES, STORY_SCENES } from '../data/lore';
import { MentorLoadout } from '../data/store';
import { StoryPowerId } from '../data/storyPowers';
import { ProfessorVoxelAvatar } from './MentorArt';

interface Props {
  lang: Lang;
  mode?: 'intro' | 'ending';
  playerName: string;
  loadout: MentorLoadout;
  storyPowers?: StoryPowerId[];
  onClose: () => void;
}

const SCENE_MS = 6500;

export const StoryCinema: React.FC<Props> = ({
  lang,
  mode = 'intro',
  playerName,
  loadout,
  storyPowers = [],
  onClose,
}) => {
  const scenes = mode === 'ending' ? ENDING_SCENES : STORY_SCENES;
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    setSceneIdx(0);
  }, [mode]);

  useEffect(() => {
    if (!playing) return;
    if (sceneIdx >= scenes.length - 1) return;
    const t = window.setTimeout(() => {
      setSceneIdx((i) => Math.min(scenes.length - 1, i + 1));
    }, SCENE_MS);
    return () => window.clearTimeout(t);
  }, [sceneIdx, playing, scenes.length]);

  const scene = scenes[sceneIdx] ?? scenes[0];
  const isLast = sceneIdx === scenes.length - 1;

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-5 animate-slide-up">
      {/* Theater Card */}
      <div className="relative rounded-[32px] workbench-surface border border-sky-400/30 overflow-hidden shadow-2xl">
        {/* Top Controls + Chapter Progress */}
        <div className="px-5 py-4 bg-[#060b18]/80 border-b border-slate-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 max-w-md">
            {scenes.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSceneIdx(i)}
                className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden"
                aria-label={`Scene ${i + 1}`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    i < sceneIdx
                      ? 'w-full bg-emerald-400'
                      : i === sceneIdx
                      ? 'w-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400'
                      : 'w-0'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="min-h-[44px] px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-bold inline-flex items-center gap-1.5"
            >
              {playing ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  {lang === 'sv' ? 'Pausa' : 'Pause'}
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  {lang === 'sv' ? 'Spela' : 'Play'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 hover:text-white text-sm font-bold inline-flex items-center gap-1.5"
              aria-label={lang === 'sv' ? 'Hoppa över film' : 'Skip film'}
            >
              {lang === 'sv' ? 'Hoppa över' : 'Skip'}
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Kurzgesagt-Style Animated Vector Cinema Canvas */}
        <div
          key={scene.id}
          className="relative h-64 sm:h-80 w-full bg-gradient-to-b from-[#08122b] via-[#0b1636] to-[#070d1d] flex items-center justify-center overflow-hidden animate-slide-up"
        >
          {/* SCENE 1: THE VOXELVERSE (Professor Voxel with all 5 powers guarding the Beacon!) */}
          {scene.id === 'voxelverse' && (
            <div className="relative w-full h-full flex items-center justify-center">
              <svg viewBox="0 0 640 300" className="absolute inset-0 w-full h-full">
                <defs>
                  <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#34d399" stopOpacity="0.65" />
                    <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#070d1d" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="400" cy="150" r="135" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="2" strokeDasharray="8 8" className="animate-dash" />
                <circle cx="400" cy="150" r="95" fill="none" stroke="rgba(167,139,250,0.25)" strokeWidth="2" />
                <circle cx="400" cy="150" r="65" fill="url(#sunHalo)" className="animate-beacon" />

                {/* Central Great Emerald Beacon */}
                <g className="animate-float-slow">
                  <polygon points="400,92 434,150 400,208 366,150" fill="#10b981" stroke="#a7f3d0" strokeWidth="2.5" />
                  <polygon points="400,92 434,150 400,208" fill="#6ee7b7" fillOpacity="0.55" />
                </g>

                {/* Orbiting Realm Worlds */}
                <g className="animate-float-fast">
                  <circle cx="530" cy="95" r="24" fill="#059669" stroke="#6ee7b7" strokeWidth="3" />
                  <polygon points="530,78 541,98 519,98" fill="#a7f3d0" />
                </g>
                <g className="animate-float-mid">
                  <circle cx="520" cy="215" r="24" fill="#6d28d9" stroke="#c4b5fd" strokeWidth="3" />
                  <text x="520" y="220" textAnchor="middle" fill="#e9d5ff" fontSize="13" fontFamily="monospace" fontWeight="bold">{'</>'}</text>
                </g>

                <circle cx="90" cy="50" r="3" fill="#fde68a" className="animate-twinkle" />
                <circle cx="560" cy="55" r="3.5" fill="#7dd3fc" className="animate-twinkle" style={{ animationDelay: '0.6s' }} />
                <circle cx="80" cy="250" r="2.5" fill="#a5b4fc" className="animate-twinkle" style={{ animationDelay: '1.2s' }} />
              </svg>

              {/* Professor Voxel narrating right from Scene 1! */}
              <div className="relative z-10 flex items-center gap-3 mr-auto pl-6 sm:pl-14">
                <div
                  style={{
                    filter:
                      'drop-shadow(2px 0 0 #0f172a) drop-shadow(-2px 0 0 #0f172a) drop-shadow(0 2px 0 #0f172a)',
                  }}
                >
                  <ProfessorVoxelAvatar
                    frameless
                    mood="happy"
                    size="xl"
                    loadout={loadout}
                    storyPowers={[
                      'builder-shield',
                      'balance-beam',
                      'redstone-spark',
                      'loop-breaker',
                      'scale-lens',
                    ]}
                  />
                </div>
                <div className="hidden sm:block max-w-[190px] px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white text-[#2a2233] border-[2.5px] border-[#2a2233] shadow-[0_4px_0_#2a2233] text-xs font-bold leading-snug">
                  {lang === 'sv'
                    ? 'Välkommen! Det här är vår Smaragdfyr!'
                    : 'Welcome! This is our Great Emerald Beacon!'}
                </div>
              </div>
            </div>
          )}

          {/* SCENE 2: THE GLITCH STORM (Professor loses his 5 powers!) */}
          {scene.id === 'glitch' && (
            <div className="relative w-full h-full flex items-center justify-center">
              <svg viewBox="0 0 640 300" className="absolute inset-0 w-full h-full">
                <defs>
                  <radialGradient id="glitchCore" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.65" />
                    <stop offset="55%" stopColor="#7c3aed" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#070d1d" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="400" cy="150" r="130" fill="url(#glitchCore)" className="animate-beacon" />
                <circle cx="400" cy="150" r="110" fill="none" stroke="#fb7185" strokeWidth="3" strokeDasharray="16 10" className="animate-dash" />
                <circle cx="400" cy="150" r="74" fill="none" stroke="#c084fc" strokeWidth="2.5" strokeDasharray="10 12" className="animate-dash" />

                <g className="animate-float-fast">
                  <polygon points="290,80 306,95 290,115 276,95" fill="#34d399" stroke="#a7f3d0" strokeWidth="1.5" />
                </g>
                <g className="animate-float-mid">
                  <polygon points="515,75 530,92 515,112 500,92" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.5" />
                </g>
                <g className="animate-float-slow">
                  <polygon points="275,205 292,220 275,238 260,220" fill="#fbbf24" stroke="#fef3c7" strokeWidth="1.5" />
                </g>
                <g className="animate-float-fast">
                  <polygon points="525,200 542,216 525,236 510,216" fill="#c084fc" stroke="#f3e8ff" strokeWidth="1.5" />
                </g>

                <g className="animate-shake">
                  <rect x="372" y="122" width="56" height="56" rx="10" fill="#1e1b4b" stroke="#f43f5e" strokeWidth="3.5" />
                  <text x="400" y="159" textAnchor="middle" fill="#fda4af" fontSize="28" fontFamily="monospace" fontWeight="bold">?!</text>
                </g>
              </svg>

              <div className="relative z-10 flex items-center gap-3 mr-auto pl-6 sm:pl-14">
                <ProfessorVoxelAvatar
                  frameless
                  mood="thinking"
                  size="lg"
                  loadout={loadout}
                  storyPowers={[]}
                />
                <div className="hidden sm:block max-w-[180px] px-3.5 py-2 rounded-2xl rounded-bl-sm bg-white text-[#2a2233] border-[2.5px] border-[#2a2233] shadow-[0_4px_0_#2a2233] text-xs font-bold leading-snug">
                  {lang === 'sv'
                    ? 'Åh nej! Mina 5 krafter är borta!'
                    : 'Oh no! My 5 powers are gone!'}
                </div>
              </div>
            </div>
          )}

          {/* SCENE 3: PROFESSOR VOXEL CALLS YOU */}
          {scene.id === 'mentor' && (
            <div className="relative flex flex-col items-center justify-center gap-3 z-10">
              <div className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-emerald-500/25 via-sky-400/25 to-violet-500/25 blur-2xl animate-beacon" />
              <ProfessorVoxelAvatar
                mood="celebrate"
                size="xl"
                loadout={loadout}
                storyPowers={storyPowers}
              />
              <span className="px-4 py-1 rounded-full bg-sky-500/20 border border-sky-400/50 text-sky-200 text-xs font-bold">
                Professor Voxel • {lang === 'sv' ? 'Nödsignal aktiv!' : 'Signal Active!'}
              </span>
            </div>
          )}

          {/* SCENE 4: YOUR MISSION BEGINS */}
          {scene.id === 'mission' && (
            <div className="relative flex flex-col items-center justify-center gap-4 px-4 text-center z-10">
              <div className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-emerald-400/25 via-cyan-400/20 to-amber-400/25 blur-2xl animate-beacon" />
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/25 border-2 border-emerald-300 flex items-center justify-center text-xl animate-float-fast">
                  ⛏️
                </div>
                <div className="w-14 h-14 rounded-2xl bg-amber-500/25 border-2 border-amber-300 flex items-center justify-center text-2xl animate-float-mid">
                  💎
                </div>
                <div className="w-14 h-14 rounded-2xl bg-sky-500/25 border-2 border-sky-300 flex items-center justify-center text-2xl animate-float-slow">
                  ⚡
                </div>
                <div className="w-12 h-12 rounded-2xl bg-violet-500/25 border-2 border-violet-300 flex items-center justify-center text-xl animate-float-fast">
                  🤖
                </div>
              </div>
              <div className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-400/20 via-sky-400/20 to-violet-400/20 border border-emerald-300/50 font-pixel font-extrabold text-xl sm:text-2xl text-white">
                {playerName
                  ? lang === 'sv'
                    ? `Utforskare ${playerName} — Redo!`
                    : `Explorer ${playerName} — Ready!`
                  : lang === 'sv'
                  ? '5 krafter väntar på dig!'
                  : '5 Powers Await You!'}
              </div>
            </div>
          )}

          {/* ENDING SCENES: GLITCH SHATTERED & BEACON RESTORED */}
          {scene.id === 'ending-shatter' && (
            <svg viewBox="0 0 640 300" className="w-full h-full">
              <circle cx="320" cy="150" r="120" fill="rgba(52,211,153,0.16)" className="animate-beacon" />
              <g className="animate-float-fast">
                <polygon points="180,80 210,110 175,130" fill="#e879f9" stroke="#f5d0fe" strokeWidth="2" />
                <polygon points="460,85 490,115 445,125" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
                <polygon points="210,210 240,235 195,245" fill="#fbbf24" stroke="#fef3c7" strokeWidth="2" />
                <polygon points="435,205 470,225 425,245" fill="#fb7185" stroke="#ffe4e6" strokeWidth="2" />
              </g>
              <polygon points="320,84 364,150 320,216 276,150" fill="#34d399" stroke="#d1fae5" strokeWidth="3" />
              <text x="320" y="158" textAnchor="middle" fill="#022c22" fontSize="22" fontWeight="bold" fontFamily="monospace">OK!</text>
            </svg>
          )}

          {(scene.id === 'ending-beacon' || scene.id === 'ending-forever') && (
            <div className="relative flex flex-col items-center justify-center gap-3 z-10 px-4 text-center">
              <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-emerald-400/35 via-cyan-400/30 to-amber-300/35 blur-2xl animate-beacon" />
              <ProfessorVoxelAvatar
                frameless
                mood="celebrate"
                size="xl"
                loadout={loadout}
                storyPowers={storyPowers}
              />
              <div className="px-5 py-1.5 rounded-full bg-emerald-400 text-slate-950 font-pixel font-extrabold text-base sm:text-lg shadow-lg">
                {playerName
                  ? lang === 'sv'
                    ? `${playerName} — Voxelvärldens hjälte!`
                    : `${playerName} — Hero of the Voxelverse!`
                  : lang === 'sv'
                  ? 'Smaragdfyren lyser igen!'
                  : 'The Emerald Beacon Shines Again!'}
              </div>
            </div>
          )}
        </div>

        {/* Narration Footer */}
        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
              {scene.chapter[lang]}
            </span>
            <h2 className="font-pixel text-2xl sm:text-3xl font-extrabold text-white mt-1">
              {scene.title[lang]}
            </h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
              {scene.narration[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={sceneIdx === 0}
                onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}
                className="min-h-[44px] px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 text-slate-200 text-sm font-bold inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                {lang === 'sv' ? 'Föregående' : 'Prev'}
              </button>

              {isLast && (
                <button
                  type="button"
                  onClick={() => {
                    setSceneIdx(0);
                    setPlaying(true);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  {lang === 'sv' ? 'Se igen' : 'Replay'}
                </button>
              )}
            </div>

            {isLast ? (
              <button
                type="button"
                onClick={onClose}
                className="voxel-btn min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 text-slate-950 font-pixel font-extrabold text-base shadow-[0_6px_22px_rgba(52,211,153,0.35)] inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {lang === 'sv' ? 'Utforska Voxelvärlden!' : 'Explore the Voxelverse!'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSceneIdx((i) => i + 1)}
                className="voxel-btn min-h-[48px] px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-extrabold text-base inline-flex items-center gap-1.5"
              >
                {lang === 'sv' ? 'Nästa scen' : 'Next Scene'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
