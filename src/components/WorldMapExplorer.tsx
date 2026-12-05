import React from 'react';
import { Compass, Film, Shield, Sparkles } from 'lucide-react';
import { Lang } from '../types';
import { REALM_LORE } from '../data/lore';

interface Props {
  lang: Lang;
  selectedRealm: string;
  onSelectRealm: (realmId: string) => void;
  completedIds: string[];
  onOpenCinema: () => void;
}

/** Renders a row of mini diamond crystals above an island — dim when uncompleted, glowing when restored! */
const IslandCrystals: React.FC<{
  questIds: string[];
  completedIds: string[];
  cx: number;
  y: number;
  litColor: string;
  litStroke: string;
}> = ({ questIds, completedIds, cx, y, litColor, litStroke }) => {
  const spacing = 16;
  const startX = cx - ((questIds.length - 1) * spacing) / 2;

  return (
    <g>
      {questIds.map((id, i) => {
        const lit = completedIds.includes(id);
        const x = startX + i * spacing;
        return (
          <g key={id} className={lit ? 'animate-twinkle' : ''}>
            {lit && (
              <circle cx={x} cy={y} r="8" fill={litColor} fillOpacity="0.28" />
            )}
            <polygon
              points={`${x},${y - 7} ${x + 5},${y} ${x},${y + 7} ${x - 5},${y}`}
              fill={lit ? litColor : '#1e293b'}
              stroke={lit ? litStroke : '#475569'}
              strokeWidth="1.3"
            />
          </g>
        );
      })}
    </g>
  );
};

export const WorldMapExplorer: React.FC<Props> = ({
  lang,
  selectedRealm,
  onSelectRealm,
  completedIds,
  onOpenCinema,
}) => {
  const activeLore =
    REALM_LORE.find((r) => r.id === selectedRealm) ?? REALM_LORE[0];

  const getRealm = (id: string) =>
    REALM_LORE.find((r) => r.id === id) ?? REALM_LORE[0];

  const getRealmDone = (questIds: string[]) =>
    questIds.filter((id) => completedIds.includes(id)).length;

  const totalDone = completedIds.length;
  const totalQuests = REALM_LORE.reduce((s, r) => s + r.questIds.length, 0);
  const beaconPower = totalDone / Math.max(1, totalQuests);
  const allRestored = totalDone >= totalQuests;

  return (
    <div className="p-5 sm:p-6 rounded-[28px] workbench-surface border border-sky-400/20 flex flex-col gap-5">
      {/* 16/16 BEACON RESTORED FINALE BANNER */}
      {allRestored && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/25 via-amber-500/20 to-sky-500/25 border-2 border-amber-300/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-slide-up">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
              🏆 {lang === 'sv' ? 'KAPITEL 1 AVKLARAT!' : 'CHAPTER 1 COMPLETE!'}
            </div>
            <h3 className="font-pixel text-xl font-extrabold text-white mt-0.5">
              {lang === 'sv'
                ? 'Den Stora Smaragdfyren lyser igen — Glitch-stormen är besegrad!'
                : 'The Great Emerald Beacon Is Restored — The Glitch Storm Is Defeated!'}
            </h3>
            <p className="text-sm text-slate-200 mt-1">
              {lang === 'sv'
                ? 'Alla 16 kristaller är tända! Håll fyren stark med Dagens Uppdrag varje dag.'
                : 'All 16 crystals are lit! Keep the Beacon charged with Today’s Daily Mission.'}
            </p>
          </div>
        </div>
      )}
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-pixel text-lg sm:text-xl font-bold text-white leading-tight">
              {lang === 'sv'
                ? 'Voxelvärldens karta'
                : 'The Voxelverse Map'}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === 'sv'
                ? 'Varje avklarat uppdrag tänder en kristall över sin ö och laddar Smaragdfyren!'
                : 'Every completed quest lights up a crystal above its island and powers the Beacon!'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenCinema}
          className="voxel-btn px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/25 to-sky-500/25 hover:from-violet-500/35 hover:to-sky-500/35 border border-violet-400/50 text-violet-200 text-xs font-bold inline-flex items-center gap-1.5"
        >
          <Film className="w-4 h-4 text-violet-300" />
          {lang === 'sv' ? 'Se berättelsefilmen' : 'Watch Story Intro'}
        </button>
      </div>

      {/* Interactive Map + Lore Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Interactive Clickable 5-Realm Map SVG */}
        <div className="lg:col-span-7 rounded-2xl bg-[#060c1b]/85 border border-slate-800 p-2 overflow-hidden">
          <svg
            viewBox="0 0 560 285"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive Voxelverse Map"
          >
            <defs>
              <radialGradient id="beaconAura" cx="50%" cy="50%" r="50%">
                <stop
                  offset="0%"
                  stopColor="#34d399"
                  stopOpacity={0.25 + beaconPower * 0.55}
                />
                <stop offset="100%" stopColor="#060c1b" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="beaconBeamUp" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#34d399" stopOpacity={0.15 + beaconPower * 0.55} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Topographical Orbit Rings */}
            <ellipse
              cx="280"
              cy="158"
              rx="230"
              ry="102"
              fill="none"
              stroke="rgba(56,189,248,0.16)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <ellipse
              cx="280"
              cy="158"
              rx="150"
              ry="65"
              fill="none"
              stroke="rgba(167,139,250,0.18)"
              strokeWidth="1.5"
            />

            {/* Flowing Paths connecting all 5 Realms to the Center Beacon */}
            <path d="M 118 102 Q 195 115 268 150" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
            <path d="M 122 222 Q 198 202 268 168" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
            <path d="M 438 102 Q 365 115 292 150" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
            <path d="M 436 222 Q 365 202 292 168" fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
            <path d="M 280 76 L 280 124" fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="5 5" className="animate-dash" />

            {/* Center Great Emerald Beacon (grows brighter as crystals light up!) */}
            <g>
              {totalDone > 0 && (
                <polygon
                  points="268,150 292,150 310,40 250,40"
                  fill="url(#beaconBeamUp)"
                  className="animate-beacon"
                />
              )}
              <circle
                cx="280"
                cy="158"
                r={30 + totalDone * 2}
                fill="url(#beaconAura)"
                className="animate-beacon"
              />
              <polygon
                points="280,126 300,158 280,190 260,158"
                fill={totalDone > 0 ? '#10b981' : '#334155'}
                stroke={totalDone > 0 ? '#a7f3d0' : '#64748b'}
                strokeWidth="2"
              />
              {totalDone > 0 && (
                <polygon
                  points="280,126 300,158 280,190"
                  fill="#6ee7b7"
                  fillOpacity="0.45"
                />
              )}
              <text
                x="280"
                y="209"
                textAnchor="middle"
                fill={totalDone > 0 ? '#a7f3d0' : '#94a3b8'}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {totalDone}/{totalQuests} ✨
              </text>
            </g>

            {/* ISLAND 5: GRADE 6 SUMMIT PEAKS (Top Center) */}
            <g
              onClick={() => onSelectRealm('grade6')}
              className="cursor-pointer animate-float-fast"
            >
              {selectedRealm === 'grade6' && (
                <circle cx="280" cy="48" r="40" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="2" />
              )}
              <IslandCrystals
                questIds={getRealm('grade6').questIds}
                completedIds={completedIds}
                cx={280}
                y={16}
                litColor="#fbbf24"
                litStroke="#fef3c7"
              />
              <polygon points="280,28 312,46 280,62 248,46" fill="#eab308" />
              <polygon points="248,46 280,62 280,74 248,58" fill="#854d0e" />
              <polygon points="312,46 280,62 280,74 312,58" fill="#713f12" />
              <text x="280" y="88" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="bold">
                {lang === 'sv' ? '5. Årskurs 6' : '5. Grade 6'}
              </text>
            </g>

            {/* ISLAND 1: OVERWORLD (Top Left) */}
            <g
              onClick={() => onSelectRealm('overworld')}
              className="cursor-pointer animate-float-slow"
            >
              {selectedRealm === 'overworld' && (
                <circle cx="106" cy="96" r="46" fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth="2.5" />
              )}
              <IslandCrystals
                questIds={getRealm('overworld').questIds}
                completedIds={completedIds}
                cx={106}
                y={46}
                litColor="#34d399"
                litStroke="#a7f3d0"
              />
              <polygon points="106,66 148,86 106,106 64,86" fill="#10b981" />
              <polygon points="64,86 106,106 106,122 64,102" fill="#065f46" />
              <polygon points="148,86 106,106 106,122 148,102" fill="#064e3b" />
              <text x="106" y="138" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">
                {lang === 'sv' ? '1. Övervärlden' : '1. Overworld'}
              </text>
            </g>

            {/* ISLAND 2: MARKET MARSHES (Bottom Left) */}
            <g
              onClick={() => onSelectRealm('market')}
              className="cursor-pointer animate-float-mid"
            >
              {selectedRealm === 'market' && (
                <circle cx="112" cy="214" r="46" fill="rgba(245,158,11,0.16)" stroke="#fbbf24" strokeWidth="2.5" />
              )}
              <IslandCrystals
                questIds={getRealm('market').questIds}
                completedIds={completedIds}
                cx={112}
                y={168}
                litColor="#fbbf24"
                litStroke="#fef3c7"
              />
              <polygon points="112,188 154,208 112,228 70,208" fill="#f59e0b" />
              <polygon points="70,208 112,228 112,244 70,224" fill="#92400e" />
              <polygon points="154,208 112,228 112,244 154,224" fill="#78350f" />
              <text x="112" y="260" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">
                {lang === 'sv' ? '2. Marknadsdalen' : '2. Market'}
              </text>
            </g>

            {/* ISLAND 3: REDSTONE CITADEL (Top Right) */}
            <g
              onClick={() => onSelectRealm('citadel')}
              className="cursor-pointer animate-float-fast"
            >
              {selectedRealm === 'citadel' && (
                <circle cx="452" cy="96" r="46" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="2.5" />
              )}
              <IslandCrystals
                questIds={getRealm('citadel').questIds}
                completedIds={completedIds}
                cx={452}
                y={46}
                litColor="#38bdf8"
                litStroke="#bae6fd"
              />
              <polygon points="452,66 494,86 452,106 410,86" fill="#0ea5e9" />
              <polygon points="410,86 452,106 452,122 410,102" fill="#075985" />
              <polygon points="494,86 452,106 452,122 494,102" fill="#0c4a6e" />
              <text x="452" y="138" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">
                {lang === 'sv' ? '3. Citadellet' : '3. Citadel'}
              </text>
            </g>

            {/* ISLAND 4: CODE LAB SATELLITE (Bottom Right) */}
            <g
              onClick={() => onSelectRealm('codelab')}
              className="cursor-pointer animate-float-slow"
            >
              {selectedRealm === 'codelab' && (
                <circle cx="448" cy="214" r="46" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" strokeWidth="2.5" />
              )}
              <IslandCrystals
                questIds={getRealm('codelab').questIds}
                completedIds={completedIds}
                cx={448}
                y={168}
                litColor="#c084fc"
                litStroke="#f3e8ff"
              />
              <polygon points="448,188 490,208 448,228 406,208" fill="#8b5cf6" />
              <polygon points="406,208 448,228 448,244 406,224" fill="#4c1d95" />
              <polygon points="490,208 448,228 448,244 490,224" fill="#3b0764" />
              <text x="448" y="260" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">
                {lang === 'sv' ? '4. Kodlabbet' : '4. Code Lab'}
              </text>
            </g>
          </svg>
        </div>

        {/* Right: Active Realm Lore Codex Card */}
        <div
          key={activeLore.id}
          className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/80 border border-slate-700/80 flex flex-col gap-3.5 animate-slide-up"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${activeLore.badgeColor}`}
            >
              {activeLore.name[lang]}
            </span>
            <span className="text-xs font-mono font-bold text-emerald-300 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              {getRealmDone(activeLore.questIds)}/{activeLore.questIds.length}{' '}
              {lang === 'sv' ? 'kristaller' : 'crystals'}
            </span>
          </div>

          <p className="text-xs font-bold text-sky-300 inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            {activeLore.guardian[lang]}
          </p>

          <p className="text-sm text-slate-200 leading-relaxed">
            {activeLore.loreStory[lang]}
          </p>
        </div>
      </div>
    </div>
  );
};
