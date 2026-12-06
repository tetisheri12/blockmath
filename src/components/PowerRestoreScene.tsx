import React, { useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Lang } from '../types';
import { MentorLoadout } from '../data/store';
import { STORY_POWERS, StoryPowerId } from '../data/storyPowers';
import { ProfessorVoxelAvatar } from './MentorArt';
import { playCelebrate } from '../utils/sounds';

interface Props {
  powerId: StoryPowerId;
  earnedPowers: StoryPowerId[];
  nextStopLabel?: string;
  nextStopWhy?: string;
  lang: Lang;
  loadout: MentorLoadout;
  onContinue: () => void;
}

export const PowerRestoreScene: React.FC<Props> = ({
  powerId,
  earnedPowers,
  nextStopLabel,
  nextStopWhy,
  lang,
  loadout,
  onContinue,
}) => {
  const power =
    STORY_POWERS.find((p) => p.id === powerId) ?? STORY_POWERS[0];

  useEffect(() => {
    playCelebrate();
  }, [powerId]);

  return (
    <div
      className="max-w-2xl mx-auto p-6 sm:p-8 rounded-[32px] border-[3px] border-[#2a2233] shadow-[0_12px_0_#161b29] bg-[#242b3d] text-center flex flex-col items-center gap-5 animate-slide-up"
      style={{ fontFamily: "'Fredoka', 'Space Grotesk', sans-serif" }}
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#2a2233] border-[2.5px] border-[#2a2233] shadow-[0_4px_0_#2a2233] text-sm font-bold">
        <Sparkles className="w-4 h-4 text-amber-500" />
        {power.realmName[lang]}
      </div>

      <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight drop-shadow-[0_3px_0_#2a2233]">
        {power.sceneTitle[lang]}
      </h1>

      {/* Frameless Professor Voxel wearing the newly restored power + Speech Bubble */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-2">
        <div
          style={{
            filter:
              'drop-shadow(3px 0 0 #2a2233) drop-shadow(-3px 0 0 #2a2233) drop-shadow(0 3px 0 #2a2233)',
          }}
        >
          <ProfessorVoxelAvatar
            frameless
            mood="celebrate"
            size="xl"
            loadout={loadout}
            storyPowers={earnedPowers}
          />
        </div>

        <div className="max-w-xs px-5 py-3.5 rounded-2xl rounded-bl-sm bg-white text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_5px_0_#2a2233] text-base font-bold text-left leading-snug">
          “{power.sceneQuote[lang]}”
        </div>
      </div>

      {/* 5 Story Power Progress Pips */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {STORY_POWERS.map((p) => {
          const has = earnedPowers.includes(p.id);
          return (
            <span
              key={p.id}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-bold border-2 border-[#2a2233] ${
                has
                  ? 'text-[#2a2233] shadow-[0_3px_0_#2a2233]'
                  : 'bg-[#161b29] text-slate-400'
              }`}
              style={has ? { backgroundColor: p.accentBg } : undefined}
            >
              {has ? '✓ ' : '🔒 '}
              {p.name[lang]}
            </span>
          );
        })}
      </div>

      {/* Next Stop Preview — Professor tells him what's next and why */}
      {nextStopWhy && (
        <div className="w-full max-w-md p-3.5 rounded-2xl bg-[#161b29]/90 border-2 border-[#2a2233] text-slate-100 text-sm sm:text-base font-semibold">
          {nextStopLabel && (
            <div className="text-xs uppercase tracking-wider text-amber-300 font-bold mb-0.5">
              {lang === 'sv' ? 'Nästa på stigen:' : 'Up next on the path:'}{' '}
              {nextStopLabel}
            </div>
          )}
          <div>{nextStopWhy}</div>
        </div>
      )}

      <button
        type="button"
        onClick={onContinue}
        className="mt-1 min-w-[220px] min-h-[56px] px-8 py-3 rounded-full border-[3px] border-[#2a2233] text-[#2a2233] font-bold text-xl shadow-[0_6px_0_#2a2233] active:translate-y-[3px] active:shadow-[0_2px_0_#2a2233] inline-flex items-center justify-center gap-2 transition-all"
        style={{ backgroundColor: power.accentBg }}
      >
        {lang === 'sv' ? 'Nästa uppdrag' : 'Next Mission'}
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};
