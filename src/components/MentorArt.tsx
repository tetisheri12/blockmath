import React from 'react';

interface MentorProps {
  mood?: 'happy' | 'thinking' | 'celebrate';
  size?: 'sm' | 'md' | 'lg';
}

export const ProfessorVoxelAvatar: React.FC<MentorProps> = ({
  mood = 'happy',
  size = 'md',
}) => {
  const dims =
    size === 'sm' ? 'w-11 h-11' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';

  const glow =
    mood === 'celebrate'
      ? 'from-emerald-400 via-teal-400 to-cyan-400 shadow-[0_0_24px_rgba(52,211,153,0.45)]'
      : mood === 'thinking'
      ? 'from-amber-400 via-orange-400 to-rose-400 shadow-[0_0_20px_rgba(251,191,36,0.35)]'
      : 'from-sky-400 via-indigo-400 to-violet-400 shadow-[0_0_20px_rgba(56,189,248,0.3)]';

  const motionClass =
    mood === 'celebrate'
      ? 'animate-celebrate'
      : mood === 'thinking'
      ? 'animate-shake'
      : 'animate-float-fast';

  return (
    <div
      className={`${dims} ${motionClass} relative rounded-2xl bg-gradient-to-br ${glow} p-[2px] shrink-0`}
    >
      <div className="w-full h-full rounded-[14px] bg-[#0f172a] flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 64 64" className="w-full h-full">
          {/* Soft ambient halo */}
          <circle cx="32" cy="34" r="24" fill="rgba(56,189,248,0.14)" />
          {/* Explorer Crown Crystal */}
          <g className="animate-twinkle">
            <polygon points="32,5 38,15 32,20 26,15" fill="#34d399" />
            <polygon points="32,5 38,15 32,20" fill="#6ee7b7" />
          </g>
          {/* Voxel Head */}
          <rect
            x="16"
            y="18"
            width="32"
            height="30"
            rx="7"
            fill="#e2e8f0"
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
          {/* Goggles Strap */}
          <rect x="14" y="26" width="36" height="6" rx="2" fill="#334155" />
          {/* Left & Right Glowing Explorer Goggles */}
          <rect
            x="19"
            y="23"
            width="11"
            height="11"
            rx="3.5"
            fill="#0284c7"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          <rect
            x="34"
            y="23"
            width="11"
            height="11"
            rx="3.5"
            fill="#0284c7"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          {/* Goggle Highlights */}
          <circle cx="22.5" cy="26.5" r="2" fill="#e0f2fe" />
          <circle cx="37.5" cy="26.5" r="2" fill="#e0f2fe" />
          {/* Mouth by mood */}
          {mood === 'celebrate' ? (
            <path
              d="M25 39 Q32 46 39 39"
              fill="none"
              stroke="#059669"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ) : mood === 'thinking' ? (
            <line
              x1="27"
              y1="41"
              x2="37"
              y2="40"
              stroke="#d97706"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M26 39 Q32 44 38 39"
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}
          {/* Scarf */}
          <rect x="20" y="48" width="24" height="8" rx="4" fill="#6366f1" />
        </svg>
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
