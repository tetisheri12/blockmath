import React from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Diamond, Gem } from 'lucide-react';
import { BiText, Lang } from '../types';
import { MentorLoadout } from '../data/store';
import { StoryPowerId } from '../data/storyPowers';
import { ProfessorVoxelAvatar } from './MentorArt';

export type RealmOpeningId =
  | 'equation-mine'
  | 'overworld'
  | 'market'
  | 'citadel'
  | 'codelab'
  | 'grade6'
  | 'chapter2';

interface RealmSceneConfig {
  id: RealmOpeningId;
  eyebrow: BiText;
  titleLine1: BiText;
  titleLine2: BiText;
  shortLabel: BiText;
  skyBg: string;
  planetFill: string;
  landMain: string;
  landLight: string;
  cloudFill: string;
  buttonBg: string;
  ctaLabel: BiText;
  voxelQuote: BiText;
}

export const REALM_OPENINGS: RealmSceneConfig[] = [
  {
    id: 'equation-mine',
    eyebrow: { sv: 'DITT NÄSTA UPPDRAG', en: 'YOUR NEXT MISSION' },
    titleLine1: { sv: 'Ekvations-', en: 'Equation' },
    titleLine2: { sv: 'gruvan', en: 'Mine' },
    shortLabel: { sv: '⛏ Gruvan', en: '⛏ Mine' },
    skyBg: '#242b3d',
    planetFill: '#79b8e8',
    landMain: '#69b45a',
    landLight: '#8fce7a',
    cloudFill: '#f2f0ea',
    buttonBg: '#c3b2ff',
    ctaLabel: { sv: 'Starta', en: 'Start' },
    voxelQuote: {
      sv: 'Redo att gräva fram x? Inga gissningar — bara ren hjärnkraft!',
      en: 'Ready to dig for x? No guessing — pure brainpower!',
    },
  },
  {
    id: 'overworld',
    eyebrow: { sv: 'RIKE 1 • ÖVERVÄRLDEN', en: 'REALM 1 • OVERWORLD' },
    titleLine1: { sv: 'Över-', en: 'Overworld' },
    titleLine2: { sv: 'världen', en: 'Builders' },
    shortLabel: { sv: '1. Övervärlden', en: '1. Overworld' },
    skyBg: '#213047',
    planetFill: '#6ec4f0',
    landMain: '#58b964',
    landLight: '#8be07e',
    cloudFill: '#f7f5ef',
    buttonBg: '#86efac',
    ctaLabel: { sv: 'Starta', en: 'Start' },
    voxelQuote: {
      sv: 'Dags att bygga baser, läsa kartor och tända kristallerna!',
      en: 'Time to build bases, read coords, and light the crystals!',
    },
  },
  {
    id: 'market',
    eyebrow: { sv: 'RIKE 2 • MARKNADSDALEN', en: 'REALM 2 • MARKET' },
    titleLine1: { sv: 'Marknads-', en: 'Market' },
    titleLine2: { sv: 'dalen', en: 'Marshes' },
    shortLabel: { sv: '2. Marknad', en: '2. Market' },
    skyBg: '#253140',
    planetFill: '#5ec2c6',
    landMain: '#76b95c',
    landLight: '#b8dc72',
    cloudFill: '#fef6e4',
    buttonBg: '#fde047',
    ctaLabel: { sv: 'Starta', en: 'Start' },
    voxelQuote: {
      sv: 'Byt smaragder smart med bråk, stackar och balansvågen!',
      en: 'Trade emeralds smartly with fractions, stacks & the scale!',
    },
  },
  {
    id: 'citadel',
    eyebrow: { sv: 'RIKE 3 • CITADELLET', en: 'REALM 3 • CITADEL' },
    titleLine1: { sv: 'Redstone-', en: 'Redstone' },
    titleLine2: { sv: 'citadellet', en: 'Citadel' },
    shortLabel: { sv: '3. Redstone', en: '3. Citadel' },
    skyBg: '#262134',
    planetFill: '#5b5272',
    landMain: '#844252',
    landLight: '#a65764',
    cloudFill: '#e7dbe2',
    buttonBg: '#fda4af',
    ctaLabel: { sv: 'Starta', en: 'Start' },
    voxelQuote: {
      sv: 'Slå på redstone-lamporna och knäck de hemliga mönstren!',
      en: 'Power up the redstone lamps and crack the secret patterns!',
    },
  },
  {
    id: 'codelab',
    eyebrow: { sv: 'RIKE 4 • KODLABBET', en: 'REALM 4 • CODE LAB' },
    titleLine1: { sv: 'Kod-', en: 'Code' },
    titleLine2: { sv: 'labbet', en: 'Lab' },
    shortLabel: { sv: '4. Kodlabb', en: '4. Code Lab' },
    skyBg: '#1c2640',
    planetFill: '#4564a8',
    landMain: '#38a3b8',
    landLight: '#67d2e4',
    cloudFill: '#e2f1fb',
    buttonBg: '#7dd3fc',
    ctaLabel: { sv: 'Starta', en: 'Start' },
    voxelQuote: {
      sv: 'Programmera roboten med loopar, if/else och variabler!',
      en: 'Program the Agent with loops, if/else, and variables!',
    },
  },
  {
    id: 'grade6',
    eyebrow: { sv: 'RIKE 5 • ÅRSKURS 6', en: 'REALM 5 • GRADE 6' },
    titleLine1: { sv: 'Mästar-', en: 'Summit' },
    titleLine2: { sv: 'toppen', en: 'Peaks' },
    shortLabel: { sv: '5. Åk 6', en: '5. Grade 6' },
    skyBg: '#202b44',
    planetFill: '#8bbcf0',
    landMain: '#a6b7ce',
    landLight: '#e6eef8',
    cloudFill: '#ffffff',
    buttonBg: '#fed7aa',
    ctaLabel: { sv: 'Starta', en: 'Start' },
    voxelQuote: {
      sv: 'Välkommen till toppen! Klar för procent, skala och algebra?',
      en: 'Welcome to the peaks! Ready for percent, scale & algebra?',
    },
  },
  {
    id: 'chapter2',
    eyebrow: { sv: 'KAPITEL 2 • SLUTBOSS', en: 'CHAPTER 2 • FINAL BOSS' },
    titleLine1: { sv: 'Skenande', en: 'Runaway' },
    titleLine2: { sv: 'Loopen', en: 'Loop' },
    shortLabel: { sv: '6. Slutboss', en: '6. Boss' },
    skyBg: '#1d1933',
    planetFill: '#5d4791',
    landMain: '#3b2d63',
    landLight: '#7b5fc4',
    cloudFill: '#dfd4f8',
    buttonBg: '#f0abfc',
    ctaLabel: { sv: 'Starta', en: 'Start' },
    voxelQuote: {
      sv: 'Glitchen har tagit över portalen — dags att stoppa loopen!',
      en: 'The Glitch hijacked the portal — time to stop the loop!',
    },
  },
];

// Deterministic D1 starfield coordinates
const STARS: { cx: number; cy: number; r: number }[] = Array.from(
  { length: 48 },
  (_, i) => ({
    cx: (i * 197 + 23) % 1160,
    cy: (i * 131 + 19) % 560,
    r: i % 3 === 0 ? 1.2 : i % 3 === 1 ? 2.0 : 2.7,
  })
);

const RealmLandmark: React.FC<{ realmId: RealmOpeningId }> = ({ realmId }) => {
  const ink = '#2a2233';

  if (realmId === 'equation-mine') {
    // Exact D1 stone mountain + timber mine entrance + red minecart with cyan & gold gems
    return (
      <g>
        <polygon
          points="420,430 450,300 540,250 650,300 680,450"
          fill="#8b8f9c"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="470,300 540,250 600,290 540,330"
          fill="#a6aab6"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="495,440 495,350 600,350 600,445"
          fill="#1b1622"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="480" y="338" width="135" height="22" fill="#a56a38" stroke={ink} strokeWidth="3" />
        <rect x="482" y="355" width="18" height="92" fill="#8a542b" stroke={ink} strokeWidth="3" />
        <rect x="595" y="355" width="18" height="92" fill="#8a542b" stroke={ink} strokeWidth="3" />
        {/* Minecart with glowing gems */}
        <polygon
          points="630,455 720,462 708,505 642,500"
          fill="#b5533c"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="652" cy="508" r="13" fill="#444" stroke={ink} strokeWidth="3" />
        <circle cx="696" cy="512" r="13" fill="#444" stroke={ink} strokeWidth="3" />
        <polygon
          points="648,455 662,430 678,455"
          fill="#4ee0c0"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="674,458 692,438 706,462"
          fill="#ffd24a"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (realmId === 'overworld') {
    // Timber watchtower + blocky oak trees + emerald beacon crystal
    return (
      <g>
        {/* Oak tree left */}
        <rect x="455" y="370" width="22" height="58" fill="#8a542b" stroke={ink} strokeWidth="3" />
        <rect x="430" y="325" width="72" height="54" rx="6" fill="#4ea84f" stroke={ink} strokeWidth="3" />
        <rect x="444" y="305" width="44" height="30" rx="4" fill="#6fd167" stroke={ink} strokeWidth="3" />
        {/* Stone & oak watchtower */}
        <rect x="520" y="290" width="102" height="150" fill="#9ca3af" stroke={ink} strokeWidth="3" />
        <rect x="508" y="274" width="126" height="24" fill="#a56a38" stroke={ink} strokeWidth="3" />
        {/* Battlements */}
        <rect x="514" y="256" width="24" height="20" fill="#a56a38" stroke={ink} strokeWidth="3" />
        <rect x="558" y="256" width="24" height="20" fill="#a56a38" stroke={ink} strokeWidth="3" />
        <rect x="602" y="256" width="24" height="20" fill="#a56a38" stroke={ink} strokeWidth="3" />
        {/* Arch door */}
        <rect x="553" y="380" width="36" height="58" rx="4" fill="#4b2e19" stroke={ink} strokeWidth="3" />
        {/* Floating emerald beacon */}
        <polygon
          points="570,192 592,222 570,250 548,222"
          fill="#34d399"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon points="570,192 592,222 570,250" fill="#6ee7b7" stroke={ink} strokeWidth="2" />
      </g>
    );
  }

  if (realmId === 'market') {
    // Market stall with striped awning + golden balance scale + treasure chest
    return (
      <g>
        {/* Stall posts */}
        <rect x="478" y="340" width="14" height="96" fill="#8a542b" stroke={ink} strokeWidth="3" />
        <rect x="612" y="340" width="14" height="96" fill="#8a542b" stroke={ink} strokeWidth="3" />
        {/* Counter */}
        <rect x="472" y="396" width="160" height="42" fill="#b4743d" stroke={ink} strokeWidth="3" />
        {/* Striped awning */}
        <polygon points="462,344 484,296 620,296 642,344" fill="#ef4444" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <polygon points="496,344 510,296 540,296 534,344" fill="#fef3c7" stroke={ink} strokeWidth="2.5" />
        <polygon points="568,344 568,296 598,296 606,344" fill="#fef3c7" stroke={ink} strokeWidth="2.5" />
        {/* Golden Balance Scale on counter */}
        <rect x="547" y="346" width="10" height="50" fill="#fbbf24" stroke={ink} strokeWidth="2.5" />
        <line x1="510" y1="354" x2="594" y2="354" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" />
        <line x1="510" y1="354" x2="594" y2="354" stroke={ink} strokeWidth="2" />
        <polygon points="496,374 524,374 518,386 502,386" fill="#fde047" stroke={ink} strokeWidth="2.5" />
        <polygon points="580,374 608,374 602,386 586,386" fill="#fde047" stroke={ink} strokeWidth="2.5" />
        {/* Treasure chest beside stall */}
        <rect x="646" y="424" width="64" height="48" rx="4" fill="#a56a38" stroke={ink} strokeWidth="3" />
        <rect x="646" y="440" width="64" height="8" fill={ink} />
        <rect x="672" y="436" width="12" height="16" rx="2" fill="#fbbf24" stroke={ink} strokeWidth="2" />
      </g>
    );
  }

  if (realmId === 'citadel') {
    // Obsidian Redstone Citadel tower + glowing redstone lamps + circuit beam
    return (
      <g>
        <polygon
          points="488,438 504,264 604,264 620,438"
          fill="#3b334a"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="514,264 554,208 594,264"
          fill="#4c4260"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Glowing redstone lamps */}
        <rect x="524" y="290" width="24" height="24" rx="4" fill="#fb7185" stroke={ink} strokeWidth="3" />
        <rect x="560" y="290" width="24" height="24" rx="4" fill="#f43f5e" stroke={ink} strokeWidth="3" />
        <rect x="524" y="330" width="24" height="24" rx="4" fill="#f43f5e" stroke={ink} strokeWidth="3" />
        <rect x="560" y="330" width="24" height="24" rx="4" fill="#fda4af" stroke={ink} strokeWidth="3" />
        {/* Redstone spire orb */}
        <circle cx="554" cy="196" r="18" fill="#fb7185" stroke={ink} strokeWidth="3" />
        <circle cx="549" cy="191" r="6" fill="#ffe4e6" />
        {/* Powered redstone torch on right */}
        <rect x="652" y="424" width="12" height="44" fill="#8a542b" stroke={ink} strokeWidth="3" />
        <rect x="646" y="406" width="24" height="22" rx="4" fill="#f43f5e" stroke={ink} strokeWidth="3" />
      </g>
    );
  }

  if (realmId === 'codelab') {
    // Code Terminal Monolith + cute Agent Bot
    return (
      <g>
        {/* Terminal screen */}
        <rect x="480" y="280" width="150" height="122" rx="14" fill="#1e293b" stroke={ink} strokeWidth="3.5" />
        <rect x="494" y="294" width="122" height="86" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        {/* Code bars */}
        <rect x="508" y="310" width="52" height="10" rx="4" fill="#38bdf8" />
        <rect x="508" y="328" width="84" height="10" rx="4" fill="#34d399" />
        <rect x="522" y="346" width="60" height="10" rx="4" fill="#c084fc" />
        <rect x="536" y="402" width="38" height="36" fill="#475569" stroke={ink} strokeWidth="3" />
        {/* Cute Agent Robot */}
        <rect x="646" y="378" width="52" height="46" rx="10" fill="#64748b" stroke={ink} strokeWidth="3" />
        <rect x="656" y="390" width="12" height="12" rx="3" fill="#38bdf8" stroke={ink} strokeWidth="2" />
        <rect x="676" y="390" width="12" height="12" rx="3" fill="#38bdf8" stroke={ink} strokeWidth="2" />
        <rect x="654" y="424" width="36" height="34" rx="6" fill="#475569" stroke={ink} strokeWidth="3" />
      </g>
    );
  }

  if (realmId === 'grade6') {
    // Jagged alpine mountain peaks + snow caps + golden crown beacon
    return (
      <g>
        <polygon points="432,436 510,256 592,436" fill="#7c8ea6" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <polygon points="484,316 510,256 536,316 518,306 502,316" fill="#f8fafc" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="528,442 612,232 696,442" fill="#64748b" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <polygon points="582,306 612,232 642,306 624,294 600,308" fill="#ffffff" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
        {/* Floating golden crown */}
        <polygon
          points="584,210 592,184 606,198 612,178 618,198 632,184 640,210"
          fill="#fbbf24"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  // chapter2: The Runaway Loop — glowing obsidian portal + floating violet glitch shards
  return (
    <g>
      <rect x="490" y="274" width="128" height="164" rx="10" fill="#2e1f47" stroke={ink} strokeWidth="3.5" />
      <rect x="512" y="296" width="84" height="126" rx="6" fill="#c084fc" stroke={ink} strokeWidth="3" />
      <polygon points="554,314 582,358 554,404 526,358" fill="#f5d0fe" stroke={ink} strokeWidth="2.5" />
      {/* Floating shards */}
      <polygon points="452,292 470,264 484,296" fill="#e879f9" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="632,312 652,282 668,318" fill="#38bdf8" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="642,418 670,398 684,434 654,444" fill="#a855f7" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  );
};

interface Props {
  realmId: RealmOpeningId;
  lang: Lang;
  loadout: MentorLoadout;
  storyPowers?: StoryPowerId[];
  emeralds: number;
  diamonds: number;
  progressText: string;
  subtitleText?: string;
  onSelectRealm: (next: RealmOpeningId) => void;
  onStart: () => void;
  onBack: () => void;
}

export const RealmOpeningPage: React.FC<Props> = ({
  realmId,
  lang,
  loadout,
  storyPowers = [],
  emeralds,
  diamonds,
  progressText,
  subtitleText,
  onSelectRealm,
  onStart,
  onBack,
}) => {
  const idx = Math.max(
    0,
    REALM_OPENINGS.findIndex((r) => r.id === realmId)
  );
  const cfg = REALM_OPENINGS[idx];

  const goPrev = () => {
    const prevIdx = (idx - 1 + REALM_OPENINGS.length) % REALM_OPENINGS.length;
    onSelectRealm(REALM_OPENINGS[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (idx + 1) % REALM_OPENINGS.length;
    onSelectRealm(REALM_OPENINGS[nextIdx].id);
  };

  const planetSceneSvg = (viewBox: string, className: string) => (
    <svg
      role="img"
      aria-label={`${cfg.titleLine1[lang]} ${cfg.titleLine2[lang]}`}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMax slice"
      className={className}
    >
      {/* Starfield */}
      {STARS.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#cfd6ee" />
      ))}

      {/* Floating low-poly asteroids */}
      <polygon
        points="740,560 767,520 820,547 800,580 760,586"
        fill="#575b6b"
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="816,610 832,586 864,602 852,622 828,626"
        fill="#575b6b"
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="40,300 60,270 100,290 85,315 55,320"
        fill="#575b6b"
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="1062,730 1094,682 1158,714 1134,754 1086,762"
        fill="#575b6b"
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Giant curved D1 Planet */}
      <circle
        cx="360"
        cy="900"
        r="520"
        fill={cfg.planetFill}
        stroke="#2a2233"
        strokeWidth="5"
      />

      {/* Continents / Biome Landmasses */}
      <polygon
        points="60,560 190,520 250,580 200,660 90,660"
        fill={cfg.landMain}
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="420,430 560,470 600,560 500,590 450,520"
        fill={cfg.landMain}
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="250,720 400,700 470,800 300,820 220,790"
        fill={cfg.landLight}
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="640,640 760,700 800,820 690,820"
        fill={cfg.landMain}
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Chunky D1 Polygonal Clouds */}
      <polygon
        points="130,500 160,474 230,470 260,500 234,518 154,520"
        fill={cfg.cloudFill}
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="380,640 410,614 510,610 540,640 514,658 404,660"
        fill={cfg.cloudFill}
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="560,430 590,404 620,400 650,430 624,448 584,450"
        fill={cfg.cloudFill}
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="40,740 70,714 130,710 160,740 134,758 64,760"
        fill={cfg.cloudFill}
        stroke="#2a2233"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Realm-specific Minecraft Landmark on the planet curve */}
      <RealmLandmark realmId={cfg.id} />
    </svg>
  );

  return (
    <div
      className="relative w-full max-w-6xl mx-auto rounded-[32px] overflow-hidden border-[3px] border-[#2a2233] shadow-[0_14px_0_#161b29] select-none animate-slide-up"
      style={{
        backgroundColor: cfg.skyBg,
        fontFamily: "'Fredoka', 'Space Grotesk', sans-serif",
      }}
    >
      {/* Desktop / iPad Landscape (lg+): Full-bleed D1 Planet SVG Background */}
      {planetSceneSvg(
        '0 0 1180 820',
        'hidden lg:block absolute inset-0 w-full h-full pointer-events-none'
      )}

      {/* Foreground Responsive Content Layer */}
      <div className="relative z-10 lg:min-h-[660px] p-4 sm:p-7 flex flex-col justify-between gap-5">
        {/* Top Bar: D1 Tactile White Pills (Back + Gems + Prev/Next) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[46px] px-4 sm:px-5 py-2 rounded-full bg-white hover:bg-slate-100 text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_5px_0_#2a2233] active:translate-y-[3px] active:shadow-[0_2px_0_#2a2233] font-bold text-sm sm:text-base inline-flex items-center gap-1.5 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              {lang === 'sv' ? 'Tillbaka' : 'Back'}
            </button>

            <div className="min-h-[46px] px-4 sm:px-5 py-2 rounded-full bg-white text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_5px_0_#2a2233] font-bold text-sm sm:text-base inline-flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Gem className="w-4 h-4 text-emerald-600" />
                {emeralds}
              </span>
              <span className="inline-flex items-center gap-1">
                <Diamond className="w-4 h-4 text-cyan-600 fill-cyan-300" />
                {diamonds}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label={lang === 'sv' ? 'Föregående rike' : 'Previous realm'}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-slate-100 text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_5px_0_#2a2233] active:translate-y-[3px] active:shadow-[0_2px_0_#2a2233] flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={lang === 'sv' ? 'Nästa rike' : 'Next realm'}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-slate-100 text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_5px_0_#2a2233] active:translate-y-[3px] active:shadow-[0_2px_0_#2a2233] flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Phone & Upright iPad (< lg): Dedicated unobstructed Planet + Landmark + Voxel Stage */}
        <div className="lg:hidden relative w-full h-[250px] sm:h-[320px] rounded-3xl overflow-hidden border-[3px] border-[#2a2233] bg-[#1b2234]">
          {planetSceneSvg(
            '110 175 650 400',
            'absolute inset-0 w-full h-full pointer-events-none'
          )}

          {/* Frameless Professor Voxel + Comic Speech Bubble perched on the left of the planet */}
          <div className="absolute left-3 sm:left-6 bottom-2 flex items-end gap-2 max-w-[92%]">
            <div
              className="shrink-0"
              style={{
                filter:
                  'drop-shadow(3px 0 0 #2a2233) drop-shadow(-3px 0 0 #2a2233) drop-shadow(0 3px 0 #2a2233)',
              }}
            >
              <ProfessorVoxelAvatar
                frameless
                mood="happy"
                size="lg"
                loadout={loadout}
                storyPowers={storyPowers}
              />
            </div>
            <div className="mb-10 sm:mb-14 max-w-[210px] sm:max-w-[260px] px-3.5 py-2 rounded-2xl rounded-bl-sm bg-white text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_4px_0_#2a2233] text-xs sm:text-sm font-bold leading-snug">
              {cfg.voxelQuote[lang]}
            </div>
          </div>
        </div>

        {/* Middle Hero Grid: Landscape Voxel+Bubble (Left) + Title & Start CTA (Right / Full below on portrait) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 py-1">
          {/* Landscape Only (lg+): Frameless Professor Voxel standing right on the planet + Speech Bubble */}
          <div className="hidden lg:flex lg:col-span-6 flex-col items-start justify-end pl-10 pt-10 gap-3">
            <div className="ml-6 max-w-[270px] px-4 py-2.5 rounded-2xl rounded-bl-sm bg-white text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_5px_0_#2a2233] text-sm font-bold leading-snug">
              {cfg.voxelQuote[lang]}
            </div>
            <div
              className="scale-125 origin-bottom-left ml-4"
              style={{
                filter:
                  'drop-shadow(3px 0 0 #2a2233) drop-shadow(-3px 0 0 #2a2233) drop-shadow(0 3px 0 #2a2233)',
              }}
            >
              <ProfessorVoxelAvatar
                frameless
                mood="happy"
                size="xl"
                loadout={loadout}
                storyPowers={storyPowers}
              />
            </div>
          </div>

          {/* Right (or Bottom on Portrait/Phone): D1 Eyebrow + Giant Title + Tactile Start Pill + High-Contrast Progress */}
          <div className="lg:col-span-6 flex flex-col items-center text-center gap-3.5 px-2">
            <div className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#cfd6ee]">
              {cfg.eyebrow[lang]}
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-bold text-white leading-[0.98] tracking-tight drop-shadow-[0_4px_0_#2a2233]">
              {cfg.titleLine1[lang]}
              <br />
              {cfg.titleLine2[lang]}
            </h1>

            <button
              type="button"
              onClick={onStart}
              className="mt-2 min-w-[200px] min-h-[60px] px-10 py-3 rounded-full border-[3px] border-[#2a2233] text-[#2a2233] font-bold text-2xl sm:text-3xl shadow-[0_6px_0_#2a2233] hover:brightness-105 active:translate-y-[4px] active:shadow-[0_2px_0_#2a2233] transition-all cursor-pointer"
              style={{ backgroundColor: cfg.buttonBg }}
            >
              {cfg.ctaLabel[lang]}
            </button>

            {/* High-contrast twilight pills so progress is always crystal clear */}
            <div className="flex flex-col items-center gap-2 mt-1">
              <div className="px-4 py-1.5 rounded-full bg-[#151a28]/92 border-2 border-[#2a2233] text-white text-sm sm:text-base font-bold shadow-sm">
                {progressText}
              </div>
              {subtitleText && (
                <div className="px-4 py-1 rounded-full bg-[#151a28]/88 border border-white/20 text-slate-100 text-xs sm:text-sm font-semibold max-w-sm">
                  {subtitleText}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Planet Switcher Strip (Explore all 7 Realm Opening Pages!) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 justify-start lg:justify-center">
          {REALM_OPENINGS.map((r) => {
            const active = r.id === cfg.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectRealm(r.id)}
                className={`min-h-[44px] px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap border-[2.5px] border-[#2a2233] transition-all ${
                  active
                    ? 'text-[#2a2233] shadow-[0_4px_0_#2a2233] -translate-y-0.5'
                    : 'bg-[#1a2030]/90 text-slate-100 hover:bg-[#2a334a]'
                }`}
                style={active ? { backgroundColor: r.buttonBg } : undefined}
              >
                {r.shortLabel[lang]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
