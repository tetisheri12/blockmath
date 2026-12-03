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

export const WorldMapExplorer: React.FC<Props> = ({
  lang,
  selectedRealm,
  onSelectRealm,
  completedIds,
  onOpenCinema,
}) => {
  const activeLore =
    REALM_LORE.find((r) => r.id === selectedRealm) ?? REALM_LORE[0];

  const getRealmDone = (questIds: string[]) =>
    questIds.filter((id) => completedIds.includes(id)).length;

  const totalDone = completedIds.length;
  const totalQuests = REALM_LORE.reduce((s, r) => s + r.questIds.length, 0);

  return (
    <div className="p-5 sm:p-6 rounded-[28px] workbench-surface border border-sky-400/20 flex flex-col gap-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-pixel text-lg sm:text-xl font-bold text-white leading-tight">
              {lang === 'sv'
                ? 'Utforska Voxelvärldens karta'
                : 'Explore the Voxelverse Map'}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === 'sv'
                ? 'Tryck på en svävande ö för att läsa dess berättelse och se uppdragen!'
                : 'Tap any floating island to read its lore and inspect its quests!'}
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
        {/* Interactive Clickable 4-Island Map SVG */}
        <div className="lg:col-span-7 rounded-2xl bg-[#060c1b]/85 border border-slate-800 p-2 overflow-hidden">
          <svg
            viewBox="0 0 560 270"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive Voxelverse Map"
          >
            <defs>
              <radialGradient id="beaconAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#060c1b" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Topographical Orbit Rings */}
            <ellipse
              cx="280"
              cy="138"
              rx="230"
              ry="102"
              fill="none"
              stroke="rgba(56,189,248,0.16)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <ellipse
              cx="280"
              cy="138"
              rx="150"
              ry="65"
              fill="none"
              stroke="rgba(167,139,250,0.18)"
              strokeWidth="1.5"
            />

            {/* Flowing Paths connecting all 4 Realms to the Center Beacon */}
            <path
              d="M 118 82 Q 195 95 268 130"
              fill="none"
              stroke="#34d399"
              strokeWidth="2.2"
              strokeDasharray="6 6"
              className="animate-dash"
            />
            <path
              d="M 122 204 Q 198 184 268 148"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.2"
              strokeDasharray="6 6"
              className="animate-dash"
            />
            <path
              d="M 438 82 Q 365 95 292 130"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.2"
              strokeDasharray="6 6"
              className="animate-dash"
            />
            <path
              d="M 436 204 Q 365 184 292 148"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="2.2"
              strokeDasharray="6 6"
              className="animate-dash"
            />

            {/* Center Great Emerald Beacon */}
            <g
              onClick={() => onSelectRealm('all')}
              className="cursor-pointer"
            >
              <circle
                cx="280"
                cy="138"
                r={36 + totalDone * 1.5}
                fill="url(#beaconAura)"
                className="animate-beacon"
              />
              <polygon
                points="280,104 300,138 280,172 260,138"
                fill="#10b981"
                stroke="#a7f3d0"
                strokeWidth="2"
              />
              <polygon
                points="280,104 300,138 280,172"
                fill="#6ee7b7"
                fillOpacity="0.45"
              />
              <text
                x="280"
                y="192"
                textAnchor="middle"
                fill="#a7f3d0"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {totalDone}/{totalQuests} 💎
              </text>
            </g>

            {/* ISLAND 1: OVERWORLD (Top Left) */}
            <g
              onClick={() => onSelectRealm('overworld')}
              className="cursor-pointer animate-float-slow"
            >
              {selectedRealm === 'overworld' && (
                <circle
                  cx="106"
                  cy="76"
                  r="48"
                  fill="rgba(16,185,129,0.16)"
                  stroke="#34d399"
                  strokeWidth="2.5"
                />
              )}
              <polygon points="106,46 148,66 106,86 64,66" fill="#10b981" />
              <polygon points="64,66 106,86 106,102 64,82" fill="#065f46" />
              <polygon points="148,66 106,86 106,102 148,82" fill="#064e3b" />
              <polygon points="106,30 118,54 94,54" fill="#6ee7b7" />
              <text
                x="106"
                y="118"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="11.5"
                fontWeight="bold"
              >
                {lang === 'sv' ? '1. Övervärlden' : '1. Overworld'}
              </text>
            </g>

            {/* ISLAND 2: MARKET MARSHES (Bottom Left) */}
            <g
              onClick={() => onSelectRealm('market')}
              className="cursor-pointer animate-float-mid"
            >
              {selectedRealm === 'market' && (
                <circle
                  cx="112"
                  cy="196"
                  r="48"
                  fill="rgba(245,158,11,0.16)"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                />
              )}
              <polygon points="112,168 154,188 112,208 70,188" fill="#f59e0b" />
              <polygon points="70,188 112,208 112,224 70,204" fill="#92400e" />
              <polygon points="154,188 112,208 112,224 154,204" fill="#78350f" />
              <rect
                x="102"
                y="164"
                width="20"
                height="14"
                rx="2"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="1.5"
              />
              <text
                x="112"
                y="240"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="11.5"
                fontWeight="bold"
              >
                {lang === 'sv' ? '2. Marknadsdalen' : '2. Market'}
              </text>
            </g>

            {/* ISLAND 3: REDSTONE CITADEL (Top Right) */}
            <g
              onClick={() => onSelectRealm('citadel')}
              className="cursor-pointer animate-float-fast"
            >
              {selectedRealm === 'citadel' && (
                <circle
                  cx="452"
                  cy="76"
                  r="48"
                  fill="rgba(56,189,248,0.16)"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />
              )}
              <polygon points="452,46 494,66 452,86 410,66" fill="#0ea5e9" />
              <polygon points="410,66 452,86 452,102 410,82" fill="#075985" />
              <polygon points="494,66 452,86 452,102 494,82" fill="#0c4a6e" />
              <rect
                x="443"
                y="40"
                width="18"
                height="18"
                rx="3"
                fill="#f43f5e"
                stroke="#fda4af"
                strokeWidth="1.5"
              />
              <text
                x="452"
                y="118"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="11.5"
                fontWeight="bold"
              >
                {lang === 'sv' ? '3. Citadellet' : '3. Citadel'}
              </text>
            </g>

            {/* ISLAND 4: CODE LAB SATELLITE (Bottom Right) */}
            <g
              onClick={() => onSelectRealm('codelab')}
              className="cursor-pointer animate-float-slow"
            >
              {selectedRealm === 'codelab' && (
                <circle
                  cx="448"
                  cy="196"
                  r="48"
                  fill="rgba(167,139,250,0.16)"
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                />
              )}
              <polygon points="448,168 490,188 448,208 406,188" fill="#8b5cf6" />
              <polygon points="406,188 448,208 448,224 406,204" fill="#4c1d95" />
              <polygon points="490,188 448,208 448,224 490,204" fill="#3b0764" />
              <text
                x="448"
                y="191"
                textAnchor="middle"
                fill="#f5f3ff"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {'</>'}
              </text>
              <text
                x="448"
                y="240"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="11.5"
                fontWeight="bold"
              >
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
              {getRealmDone(activeLore.questIds)}/{activeLore.questIds.length}
            </span>
          </div>

          <p className="text-xs font-bold text-sky-300 inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            {activeLore.guardian[lang]}
          </p>

          <p className="text-sm text-slate-200 leading-relaxed">
            {activeLore.loreStory[lang]}
          </p>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => onSelectRealm(activeLore.id)}
              className="px-3.5 py-1.5 rounded-full bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 text-xs font-bold"
            >
              {lang === 'sv' ? 'Visa bara detta rike' : 'Focus This Realm'}
            </button>
            {selectedRealm !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectRealm('all')}
                className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold"
              >
                {lang === 'sv' ? 'Visa alla riken' : 'Show All Realms'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
