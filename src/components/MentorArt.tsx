import React from 'react';
import { DEFAULT_LOADOUT, MentorLoadout } from '../data/store';
import { StoryPowerId } from '../data/storyPowers';

interface MentorProps {
  mood?: 'happy' | 'thinking' | 'celebrate';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loadout?: MentorLoadout;
  hasSuperWings?: boolean;
  storyPowers?: StoryPowerId[];
  frameless?: boolean;
}

export const ProfessorVoxelAvatar: React.FC<MentorProps> = ({
  mood = 'happy',
  size = 'md',
  loadout = DEFAULT_LOADOUT,
  hasSuperWings = false,
  storyPowers = [],
  frameless = false,
}) => {
  const hasShield = storyPowers.includes('builder-shield');
  const hasBeam = storyPowers.includes('balance-beam');
  const hasSpark = storyPowers.includes('redstone-spark');
  const hasLoopBreaker = storyPowers.includes('loop-breaker');
  const hasScaleLens = storyPowers.includes('scale-lens');
  const dims =
    size === 'sm'
      ? 'w-12 h-14'
      : size === 'lg'
      ? 'w-24 h-28'
      : size === 'xl'
      ? 'w-44 h-52'
      : 'w-16 h-20';

  const auraGlow =
    loadout.aura === 'redstone-sparks'
      ? 'from-rose-500 via-orange-400 to-amber-400 shadow-[0_0_28px_rgba(244,63,94,0.5)]'
      : loadout.aura === 'enchanted-glint'
      ? 'from-fuchsia-500 via-violet-400 to-cyan-400 shadow-[0_0_30px_rgba(192,132,252,0.55)]'
      : loadout.aura === 'mini-companion'
      ? 'from-cyan-400 via-emerald-400 to-sky-400 shadow-[0_0_30px_rgba(34,211,238,0.5)]'
      : mood === 'celebrate'
      ? 'from-emerald-400 via-teal-400 to-cyan-400 shadow-[0_0_24px_rgba(52,211,153,0.45)]'
      : mood === 'thinking'
      ? 'from-amber-400 via-orange-400 to-rose-400 shadow-[0_0_20px_rgba(251,191,36,0.35)]'
      : 'from-sky-400 via-indigo-400 to-violet-400 shadow-[0_0_20px_rgba(56,189,248,0.3)]';

  const outerMotion =
    mood === 'celebrate'
      ? 'animate-celebrate'
      : mood === 'thinking'
      ? 'animate-shake'
      : '';

  const isCyber = loadout.outfit === 'cyber-coder';
  const isNetherite = loadout.outfit === 'netherite';
  const isDiamondArmor = loadout.outfit === 'diamond-armor';

  // Costume-matched colors for arms, legs, boots
  const sleeveColor = isDiamondArmor
    ? '#06b6d4'
    : isNetherite
    ? '#1e1b4b'
    : isCyber
    ? '#065f46'
    : '#4f46e5';
  const sleeveStroke = isDiamondArmor
    ? '#a5f3fc'
    : isNetherite
    ? '#fbbf24'
    : isCyber
    ? '#34d399'
    : '#818cf8';
  const pantColor = isDiamondArmor
    ? '#0891b2'
    : isNetherite
    ? '#17153b'
    : isCyber
    ? '#0f172a'
    : '#334155';
  const bootColor = isDiamondArmor
    ? '#22d3ee'
    : isNetherite
    ? '#fbbf24'
    : isCyber
    ? '#34d399'
    : '#78350f';

  const svgMarkup = (
        <svg viewBox="0 0 84 106" className="w-full h-full">
          {/* Background Aura Effects */}
          {loadout.aura === 'enchanted-glint' && (
            <>
              <ellipse cx="42" cy="54" rx="34" ry="42" fill="rgba(192,132,252,0.16)" />
              <circle cx="14" cy="22" r="2.4" fill="#e879f9" className="animate-twinkle" />
              <circle cx="70" cy="28" r="2.2" fill="#c084fc" className="animate-twinkle" style={{ animationDelay: '0.6s' }} />
              <circle cx="16" cy="74" r="2" fill="#67e8f9" className="animate-twinkle" style={{ animationDelay: '1.1s' }} />
            </>
          )}
          {loadout.aura === 'redstone-sparks' && (
            <>
              <ellipse cx="42" cy="54" rx="34" ry="42" fill="rgba(244,63,94,0.16)" />
              <circle cx="14" cy="30" r="2.6" fill="#fb7185" className="animate-twinkle" />
              <circle cx="70" cy="48" r="2.6" fill="#fbbf24" className="animate-twinkle" style={{ animationDelay: '0.5s' }} />
              <circle cx="16" cy="80" r="2.2" fill="#f43f5e" className="animate-twinkle" style={{ animationDelay: '1s' }} />
            </>
          )}
          {loadout.aura === 'none' && (
            <ellipse cx="42" cy="52" rx="32" ry="38" fill="rgba(56,189,248,0.1)" />
          )}

          {/* Ground Shadow (pulses in sync with bob) */}
          <ellipse
            cx="42"
            cy="98"
            rx="22"
            ry="4.5"
            fill="#020617"
            className="animate-shadow-pulse"
          />

          {/* FULL ARTICULATED BODY */}
          <g className="animate-body-bob">
            {/* STORY POWER 4: LOOP BREAKER HOLOGRAPHIC CODE HALO */}
            {hasLoopBreaker && (
              <g>
                <ellipse
                  cx="42"
                  cy="28"
                  rx="27"
                  ry="9"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  className="animate-dash"
                />
                <circle cx="15" cy="28" r="2.2" fill="#7dd3fc" />
                <circle cx="69" cy="28" r="2.2" fill="#7dd3fc" />
              </g>
            )}

            {/* GOLDEN ENERGY WINGS SUPERPOWER */}
            {hasSuperWings && (
              <g className="animate-beacon">
                <polygon
                  points="28,54 4,34 8,54 14,66 28,64"
                  fill="#fbbf24"
                  fillOpacity="0.85"
                  stroke="#fef3c7"
                  strokeWidth="1.2"
                />
                <polygon
                  points="56,54 80,34 76,54 70,66 56,64"
                  fill="#fbbf24"
                  fillOpacity="0.85"
                  stroke="#fef3c7"
                  strokeWidth="1.2"
                />
              </g>
            )}

            {/* LEFT LEG + BOOT */}
            <g className="animate-leg-l">
              <rect
                x="30"
                y="72"
                width="10"
                height="16"
                rx="3"
                fill={pantColor}
                stroke="#475569"
                strokeWidth="1.2"
              />
              <rect
                x="29"
                y="85"
                width="12"
                height="8"
                rx="2.5"
                fill={bootColor}
                stroke="#e2e8f0"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
            </g>

            {/* RIGHT LEG + BOOT */}
            <g className="animate-leg-r">
              <rect
                x="44"
                y="72"
                width="10"
                height="16"
                rx="3"
                fill={pantColor}
                stroke="#475569"
                strokeWidth="1.2"
              />
              <rect
                x="43"
                y="85"
                width="12"
                height="8"
                rx="2.5"
                fill={bootColor}
                stroke="#e2e8f0"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
            </g>

            {/* LEFT ARM (raises up on celebrate, gentle rest otherwise) */}
            <g className={mood === 'celebrate' ? 'animate-arm-cheer-l' : ''}>
              <rect
                x="16"
                y="49"
                width="10"
                height="22"
                rx="4"
                fill={sleeveColor}
                stroke={sleeveStroke}
                strokeWidth="1.3"
              />
              {/* Hand */}
              <rect x="17" y="67" width="8" height="6" rx="2.5" fill="#e2e8f0" />
            </g>

            {/* RIGHT ARM (waves hello or cheers with glowing emerald crystal!) */}
            <g
              className={
                mood === 'celebrate'
                  ? 'animate-arm-cheer-r'
                  : 'animate-arm-wave'
              }
            >
              <rect
                x="58"
                y="49"
                width="10"
                height="22"
                rx="4"
                fill={sleeveColor}
                stroke={sleeveStroke}
                strokeWidth="1.3"
              />
              {/* Hand */}
              <rect x="59" y="67" width="8" height="6" rx="2.5" fill="#e2e8f0" />
              {/* Mini Glowing Emerald Wand/Staff */}
              <line
                x1="65"
                y1="71"
                x2="73"
                y2="56"
                stroke="#d97706"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <polygon
                points="74,50 78,55 74,60 70,55"
                fill="#34d399"
                stroke="#a7f3d0"
                strokeWidth="0.8"
              />
            </g>

            {/* TORSO / COSTUME */}
            {isDiamondArmor ? (
              <g>
                <rect
                  x="27"
                  y="48"
                  width="30"
                  height="26"
                  rx="5"
                  fill="#06b6d4"
                  stroke="#a5f3fc"
                  strokeWidth="1.8"
                />
                <polygon points="42,53 48,60 42,67 36,60" fill="#e0f2fe" />
                <line x1="28" y1="69" x2="56" y2="69" stroke="#0e7490" strokeWidth="2.5" />
              </g>
            ) : isNetherite ? (
              <g>
                <rect
                  x="27"
                  y="48"
                  width="30"
                  height="26"
                  rx="5"
                  fill="#1e1b4b"
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                />
                <rect x="36" y="54" width="12" height="8" rx="2" fill="#fbbf24" />
                <line x1="28" y1="68" x2="56" y2="68" stroke="#f59e0b" strokeWidth="2" />
              </g>
            ) : isCyber ? (
              <g>
                <rect
                  x="27"
                  y="48"
                  width="30"
                  height="26"
                  rx="5"
                  fill="#065f46"
                  stroke="#34d399"
                  strokeWidth="1.8"
                />
                <text
                  x="42"
                  y="64"
                  textAnchor="middle"
                  fill="#6ee7b7"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {'</>'}
                </text>
              </g>
            ) : (
              <g>
                <rect
                  x="27"
                  y="48"
                  width="30"
                  height="26"
                  rx="5"
                  fill="#4338ca"
                  stroke="#818cf8"
                  strokeWidth="1.5"
                />
                {/* Explorer Scarf & Belt */}
                <rect x="26" y="47" width="32" height="7" rx="3.5" fill="#6366f1" />
                <rect x="27" y="67" width="30" height="4" fill="#78350f" />
                <rect x="39" y="66.5" width="6" height="5" rx="1" fill="#fbbf24" />
              </g>
            )}

            {/* VOXEL HEAD */}
            <rect
              x="26"
              y="19"
              width="32"
              height="29"
              rx="7"
              fill={isNetherite ? '#cbd5e1' : '#e2e8f0'}
              stroke="#94a3b8"
              strokeWidth="1.5"
            />

            {/* HATS */}
            {loadout.hat === 'crystal' && (
              <g className="animate-twinkle">
                <polygon points="42,4 48,14 42,19 36,14" fill="#34d399" />
                <polygon points="42,4 48,14 42,19" fill="#6ee7b7" />
              </g>
            )}
            {loadout.hat === 'diamond-helmet' && (
              <g>
                <path
                  d="M24 25 V16 Q24 11 30 11 H54 Q60 11 60 16 V25 H54 V18 H30 V25 Z"
                  fill="#22d3ee"
                  stroke="#a5f3fc"
                  strokeWidth="1.5"
                />
                <rect x="39" y="13" width="6" height="9" rx="1" fill="#06b6d4" />
              </g>
            )}
            {loadout.hat === 'golden-crown' && (
              <g>
                <polygon
                  points="27,20 27,9 35,15 42,7 49,15 57,9 57,20"
                  fill="#fbbf24"
                  stroke="#fef3c7"
                  strokeWidth="1.4"
                />
                <circle cx="42" cy="15" r="2.2" fill="#f43f5e" />
                <circle cx="33" cy="17" r="1.6" fill="#34d399" />
                <circle cx="51" cy="17" r="1.6" fill="#34d399" />
              </g>
            )}
            {loadout.hat === 'wizard-hat' && (
              <g>
                <ellipse
                  cx="42"
                  cy="19"
                  rx="22"
                  ry="4"
                  fill="#4f46e5"
                  stroke="#a5b4fc"
                  strokeWidth="1.2"
                />
                <polygon
                  points="28,19 44,2 55,19"
                  fill="#4338ca"
                  stroke="#818cf8"
                  strokeWidth="1.2"
                />
                <circle cx="41" cy="12" r="2" fill="#fde047" className="animate-twinkle" />
                <circle cx="48" cy="15" r="1.3" fill="#38bdf8" />
              </g>
            )}

            {/* GOGGLES / CYBER VISOR */}
            {isCyber ? (
              <g>
                <rect
                  x="24"
                  y="25"
                  width="36"
                  height="10"
                  rx="4"
                  fill="#052e16"
                  stroke="#4ade80"
                  strokeWidth="1.8"
                />
                <line
                  x1="29"
                  y1="30"
                  x2="55"
                  y2="30"
                  stroke="#86efac"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                <rect x="24" y="27" width="36" height="6" rx="2" fill="#334155" />
                <rect
                  x="29"
                  y="24"
                  width="11"
                  height="11"
                  rx="3.5"
                  fill="#0284c7"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <rect
                  x="44"
                  y="24"
                  width="11"
                  height="11"
                  rx="3.5"
                  fill="#0284c7"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <circle cx="32.5" cy="27.5" r="2" fill="#e0f2fe" />
                <circle cx="47.5" cy="27.5" r="2" fill="#e0f2fe" />
              </g>
            )}

            {/* MOUTH BY MOOD */}
            {mood === 'celebrate' ? (
              <path
                d="M35 40 Q42 47 49 40"
                fill="none"
                stroke="#059669"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            ) : mood === 'thinking' ? (
              <line
                x1="37"
                y1="42"
                x2="47"
                y2="41"
                stroke="#d97706"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M36 40 Q42 45 48 40"
                fill="none"
                stroke="#0f172a"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            )}
            {/* STORY POWER 1: BUILDER SHIELD (left arm) */}
            {hasShield && (
              <g>
                <polygon
                  points="13,52 22,55 21,67 13,72 5,67 4,55"
                  fill="#10b981"
                  stroke="#a7f3d0"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <polygon
                  points="13,56 18,58 17,65 13,68 9,65 8,58"
                  fill="#fde047"
                  fillOpacity="0.85"
                />
              </g>
            )}

            {/* STORY POWER 2: BALANCE BEAM (right hand golden staff) */}
            {hasBeam && (
              <g>
                <line
                  x1="71"
                  y1="72"
                  x2="75"
                  y2="45"
                  stroke="#fbbf24"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <line
                  x1="67"
                  y1="47"
                  x2="82"
                  y2="45"
                  stroke="#fde047"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="68" cy="50" r="2.3" fill="#fef08a" />
                <circle cx="81" cy="48" r="2.3" fill="#fef08a" />
              </g>
            )}

            {/* STORY POWER 3: REDSTONE SPARK (shoulder sparks) */}
            {hasSpark && (
              <g className="animate-twinkle">
                <polygon
                  points="12,41 16,35 14,41 18,41 13,47 15,42"
                  fill="#fb7185"
                  stroke="#ffe4e6"
                  strokeWidth="0.6"
                />
                <polygon
                  points="70,38 74,32 72,38 76,38 71,44 73,39"
                  fill="#f43f5e"
                  stroke="#ffe4e6"
                  strokeWidth="0.6"
                />
              </g>
            )}

            {/* STORY POWER 5: SCALE LENS (glowing targeting lens over right goggle) */}
            {hasScaleLens && (
              <g>
                <circle
                  cx="49.5"
                  cy="29.5"
                  r="7.8"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
                <line x1="49.5" y1="20" x2="49.5" y2="23" stroke="#fde047" strokeWidth="1.5" />
                <line x1="57" y1="29.5" x2="60" y2="29.5" stroke="#fde047" strokeWidth="1.5" />
              </g>
            )}
          </g>

          {/* FLOATING MINI-BOT COMPANION PET */}
          {loadout.aura === 'mini-companion' && (
            <g className="animate-float-mid">
              <rect
                x="64"
                y="24"
                width="15"
                height="12"
                rx="3.5"
                fill="#38bdf8"
                stroke="#e0f2fe"
                strokeWidth="1.2"
              />
              <circle cx="69" cy="30" r="1.5" fill="#0f172a" />
              <circle cx="74" cy="30" r="1.5" fill="#0f172a" />
              <line x1="71.5" y1="24" x2="71.5" y2="20" stroke="#fde047" strokeWidth="1.4" />
              <circle cx="71.5" cy="19" r="1.6" fill="#fde047" />
            </g>
          )}
        </svg>
  );

  if (frameless) {
    return (
      <div className={`${dims} ${outerMotion} relative shrink-0`}>
        {svgMarkup}
      </div>
    );
  }

  return (
    <div
      className={`${dims} ${outerMotion} relative rounded-2xl bg-gradient-to-br ${auraGlow} p-[2.5px] shrink-0`}
    >
      <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-[#111c36] to-[#0a1022] flex items-center justify-center overflow-hidden relative">
        {svgMarkup}
      </div>
    </div>
  );
};

/**
 * Animated Adventure World Hero SVG inspired by Google Research AI Quests:
 * Levitating voxel islands, pulsing emerald beacon, flowing adventure paths & twinkling stars.
 */
export const WorldHeroIllustration: React.FC = () => (
  <svg
    viewBox="0 0 420 235"
    className="w-full h-full max-w-md drop-shadow-[0_14px_30px_rgba(14,165,233,0.22)]"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="skyGlow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
        <stop offset="50%" stopColor="#818cf8" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#34d399" stopOpacity="0.28" />
      </linearGradient>
      <linearGradient id="islandTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#34d399" />
        <stop offset="100%" stopColor="#0d9488" />
      </linearGradient>
      <linearGradient id="islandSide" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#34d399" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Topographical contour rings */}
    <ellipse
      cx="210"
      cy="132"
      rx="185"
      ry="76"
      fill="url(#skyGlow)"
      stroke="rgba(148,163,184,0.2)"
      strokeWidth="1.5"
      strokeDasharray="6 6"
    />
    <ellipse
      cx="210"
      cy="132"
      rx="132"
      ry="52"
      fill="none"
      stroke="rgba(56,189,248,0.26)"
      strokeWidth="1.5"
    />

    {/* Flowing Dotted Adventure Paths */}
    <path
      d="M 105 112 Q 150 96 175 120"
      fill="none"
      stroke="#fbbf24"
      strokeWidth="2.5"
      strokeDasharray="6 6"
      className="animate-dash"
    />
    <path
      d="M 248 120 Q 278 96 312 106"
      fill="none"
      stroke="#38bdf8"
      strokeWidth="2.5"
      strokeDasharray="6 6"
      className="animate-dash"
    />

    {/* Floating Mini Island Left (Market Marshes) */}
    <g className="animate-float-mid">
      <g transform="translate(36, 74)">
        <polygon points="36,18 72,34 36,50 0,34" fill="#fbbf24" />
        <polygon points="0,34 36,50 36,68 0,50" fill="#78350f" />
        <polygon points="72,34 36,50 36,68 72,50" fill="#451a03" />
        {/* Mini chest */}
        <rect
          x="26"
          y="18"
          width="20"
          height="14"
          rx="2"
          fill="#d97706"
          stroke="#fde68a"
          strokeWidth="1.5"
        />
        <rect x="33" y="23" width="6" height="4" rx="1" fill="#fef3c7" />
      </g>
    </g>

    {/* Floating Mini Island Right (Redstone Citadel) */}
    <g className="animate-float-fast">
      <g transform="translate(308, 64)">
        <polygon points="38,16 76,34 38,52 0,34" fill="#818cf8" />
        <polygon points="0,34 38,52 38,70 0,52" fill="#312e81" />
        <polygon points="76,34 38,52 38,70 76,52" fill="#1e1b4b" />
        {/* Glowing Redstone Cube */}
        <rect
          x="28"
          y="10"
          width="20"
          height="20"
          rx="4"
          fill="#f43f5e"
          stroke="#fda4af"
          strokeWidth="1.5"
        />
      </g>
    </g>

    {/* Center Main Voxel Island + Pulsing Beacon */}
    <g className="animate-float-slow">
      {/* Luminous Beacon Beam */}
      <polygon
        points="196,114 224,114 246,16 174,16"
        fill="url(#beam)"
        className="animate-beacon"
      />
      <g transform="translate(124, 98)">
        <polygon points="86,12 172,52 86,92 0,52" fill="url(#islandTop)" />
        <polygon points="0,52 86,92 86,122 0,80" fill="url(#islandSide)" />
        <polygon points="172,52 86,92 86,122 172,80" fill="#1e293b" />

        {/* Voxel Pine Trees */}
        <rect x="36" y="28" width="8" height="16" fill="#78350f" />
        <polygon points="40,6 54,30 26,30" fill="#10b981" />
        <rect x="128" y="34" width="7" height="14" fill="#78350f" />
        <polygon points="131.5,14 143,36 120,36" fill="#059669" />

        {/* Glowing Emerald Crystal Beacon */}
        <polygon points="86,0 100,24 86,42 72,24" fill="#34d399" />
        <polygon points="86,0 100,24 86,42" fill="#a7f3d0" />
      </g>
    </g>

    {/* Twinkling Sparkle Stars */}
    <circle cx="88" cy="40" r="3.2" fill="#fde68a" className="animate-twinkle" />
    <circle
      cx="348"
      cy="36"
      r="2.8"
      fill="#7dd3fc"
      className="animate-twinkle"
      style={{ animationDelay: '0.7s' }}
    />
    <circle
      cx="288"
      cy="182"
      r="3.2"
      fill="#a5b4fc"
      className="animate-twinkle"
      style={{ animationDelay: '1.3s' }}
    />
    <circle
      cx="116"
      cy="186"
      r="2.8"
      fill="#6ee7b7"
      className="animate-twinkle"
      style={{ animationDelay: '1.9s' }}
    />
  </svg>
);
