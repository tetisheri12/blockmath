import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert, Zap } from 'lucide-react';
import { BiText, Lang } from '../types';
import { MentorLoadout } from '../data/store';
import { STORY_POWERS, StoryPowerId } from '../data/storyPowers';
import { ProfessorVoxelAvatar } from './MentorArt';
import { MineNumberPad } from './EquationMineVisuals';
import { playCelebrate, playCorrect, playTap, playWrong } from '../utils/sounds';

interface GlitchShield {
  id: string;
  requiredPower: StoryPowerId;
  shieldName: BiText;
  shieldClue: BiText;
  wrongPowerHint: BiText;
  problemPrompt: BiText;
  equationLine?: string;
  answer: number;
  problemHint: BiText;
}

const GLITCH_SHIELDS: GlitchShield[] = [
  {
    id: 'shield-overworld',
    requiredPower: 'builder-shield',
    shieldName: { sv: 'Sköld 1: Stenblocksmuren', en: 'Shield 1: Stone Fortress Wall' },
    shieldClue: {
      sv: 'Glitchen reser en gigantisk rektangulär fästningsmur av stenblock!',
      en: 'The Glitch raises a massive geometric stone fortress barrier!',
    },
    wrongPowerHint: {
      sv: 'Den här skölden är byggd av geometri och block — prova kraften från Rike 1 (Övervärlden)!',
      en: 'This shield is made of geometry & fortress blocks — try the power from Realm 1 (Overworld)!',
    },
    problemPrompt: {
      sv: 'Fästningsgolvet består av ett rum som är 8×6 block plus en hall som är 3×4 block. Hur stor är totala arean i block?',
      en: 'The fortress floor is an 8×6 room plus a 3×4 hallway. What is the total area in blocks?',
    },
    answer: 60,
    problemHint: {
      sv: 'Räkna varje rektangel för sig: 8 × 6 = 48 och 3 × 4 = 12. Lägg ihop 48 + 12!',
      en: 'Calculate each rectangle separately: 8 × 6 = 48 and 3 × 4 = 12. Now add 48 + 12!',
    },
  },
  {
    id: 'shield-market',
    requiredPower: 'balance-beam',
    shieldName: { sv: 'Sköld 2: Ekvationsvalvet', en: 'Shield 2: Equation Vault' },
    shieldClue: {
      sv: 'Glitchen låser sig bakom en tung balansvåg med x på båda sidor!',
      en: 'The Glitch locks behind a heavy balance scale with x on both sides!',
    },
    wrongPowerHint: {
      sv: 'En låst balansvåg kräver kraften från Rike 2 (Marknadsdalen)!',
      en: 'A locked balance scale needs the power from Realm 2 (Market Marshes)!',
    },
    problemPrompt: {
      sv: 'Lös ekvationen för att avfyra Balansstaven! Vad är x?',
      en: 'Solve the equation to fire the Balance Beam! What is x?',
    },
    equationLine: '4x + 9 = 2x + 25',
    answer: 8,
    problemHint: {
      sv: 'Ta bort 2x från båda sidor → 2x + 9 = 25. Ta sedan bort 9 → 2x = 16!',
      en: 'Subtract 2x from both sides → 2x + 9 = 25. Then subtract 9 → 2x = 16!',
    },
  },
  {
    id: 'shield-citadel',
    requiredPower: 'redstone-spark',
    shieldName: { sv: 'Sköld 3: Binära Brandväggen', en: 'Shield 3: Binary Firewall' },
    shieldClue: {
      sv: 'Fem röda redstone-lampor blinkar i binär kod: 1 0 1 1 0!',
      en: 'Five redstone lamps flash in binary code: 1 0 1 1 0!',
    },
    wrongPowerHint: {
      sv: 'Binära lampor och kretsar kräver kraften från Rike 3 (Redstone-citadellet)!',
      en: 'Binary lamps and circuits need the power from Realm 3 (Redstone Citadel)!',
    },
    problemPrompt: {
      sv: 'Lamporna har värdena 16, 8, 4, 2, 1. Vilket tal visar den binära koden 10110?',
      en: 'The lamps have values 16, 8, 4, 2, 1. What decimal number is binary 10110?',
    },
    equationLine: '16 · 1  +  8 · 0  +  4 · 1  +  2 · 1  +  1 · 0 = ?',
    answer: 22,
    problemHint: {
      sv: 'Lägg bara ihop lamporna som är PÅ (1): 16 + 4 + 2!',
      en: 'Add only the lamps that are ON (1): 16 + 4 + 2!',
    },
  },
  {
    id: 'shield-codelab',
    requiredPower: 'loop-breaker',
    shieldName: { sv: 'Sköld 4: Den Skenande Loopen', en: 'Shield 4: Runaway Loop' },
    shieldClue: {
      sv: 'Glitchen snurrar en kodloop om och om igen för att laga sin sköld!',
      en: 'The Glitch spins a code loop over and over to recharge its shield!',
    },
    wrongPowerHint: {
      sv: 'För att bryta en skenande kodloop behöver vi kraften från Rike 4 (Kodlabbet)!',
      en: 'To break a runaway code loop we need the power from Realm 4 (Code Lab)!',
    },
    problemPrompt: {
      sv: 'Följ loopen exakt för att stoppa den! Vad blir s när loopen är klar?',
      en: 'Trace the loop to break it! What is s when the loop finishes?',
    },
    equationLine: 's = 3;  repeat 4 times: s = s + 6',
    answer: 27,
    problemHint: {
      sv: '4 gånger +6 är 24. Börja på 3 och lägg till 24: 3 + 24!',
      en: '4 times +6 is 24. Start at 3 and add 24: 3 + 24!',
    },
  },
  {
    id: 'shield-summit',
    requiredPower: 'scale-lens',
    shieldName: { sv: 'Sköld 5: Fantom-procenten', en: 'Shield 5: Phantom Percentage' },
    shieldClue: {
      sv: 'Sista skölden! Glitchen döljer sin kärna bakom en procent-illusion!',
      en: 'Final shield! The Glitch hides its core behind a percentage illusion!',
    },
    wrongPowerHint: {
      sv: 'Procent och skala avslöjas av kraften från Rike 5 (Mästartoppen)!',
      en: 'Percentages and scale are revealed by the power from Realm 5 (Summit Peaks)!',
    },
    problemPrompt: {
      sv: 'Skölden har 150 kraftpoäng men försvagas med 20%. Hur många poäng återstår?',
      en: 'The shield has 150 power points, weakened by 20%. How many points remain?',
    },
    answer: 120,
    problemHint: {
      sv: '10% av 150 är 15, så 20% är 30. Räkna 150 − 30!',
      en: '10% of 150 is 15, so 20% is 30. Now compute 150 − 30!',
    },
  },
];

interface Props {
  lang: Lang;
  loadout: MentorLoadout;
  earnedPowers: StoryPowerId[];
  onVictory: () => void;
  onExit: () => void;
}

export const GlitchFinalBattle: React.FC<Props> = ({
  lang,
  loadout,
  earnedPowers,
  onVictory,
  onExit,
}) => {
  const [shieldIdx, setShieldIdx] = useState(0);
  const [phase, setPhase] = useState<'pick-power' | 'solve' | 'shattered'>(
    'pick-power'
  );
  const [powerHint, setPowerHint] = useState<string | null>(null);
  const [inputVal, setInputVal] = useState('');
  const [solveHint, setSolveHint] = useState<string | null>(null);

  const shield = GLITCH_SHIELDS[shieldIdx] ?? GLITCH_SHIELDS[0];
  const activePowerDef = STORY_POWERS.find(
    (p) => p.id === shield.requiredPower
  )!;

  const parseNum = (raw: string): number | null => {
    const cleaned = raw.trim().replace('−', '-');
    if (cleaned === '' || cleaned === '-') return null;
    const n = Number(cleaned);
    return Number.isInteger(n) ? n : null;
  };

  const handleDigit = useCallback(
    (d: string) => {
      if (phase !== 'solve') return;
      playTap();
      setInputVal((prev) => {
        if (prev.replace('-', '').length >= 5) return prev;
        if (prev === '0') return d;
        return prev + d;
      });
    },
    [phase]
  );

  const handleToggleMinus = useCallback(() => {
    if (phase !== 'solve') return;
    playTap();
    setInputVal((prev) => (prev.startsWith('-') ? prev.slice(1) : `-${prev}`));
  }, [phase]);

  const handleBackspace = useCallback(() => {
    if (phase !== 'solve') return;
    playTap();
    setInputVal((prev) => prev.slice(0, -1));
  }, [phase]);

  const handleFirePower = useCallback(() => {
    if (phase !== 'solve') return;
    const num = parseNum(inputVal);
    if (num === null) return;

    if (num === shield.answer) {
      playCelebrate();
      setSolveHint(null);
      setPhase('shattered');
    } else {
      playWrong();
      setSolveHint(shield.problemHint[lang]);
    }
  }, [inputVal, lang, phase, shield]);

  const handleNextShield = useCallback(() => {
    playTap();
    if (shieldIdx + 1 >= GLITCH_SHIELDS.length) {
      onVictory();
      return;
    }
    setShieldIdx((i) => i + 1);
    setPhase('pick-power');
    setPowerHint(null);
    setInputVal('');
    setSolveHint(null);
  }, [onVictory, shieldIdx]);

  useEffect(() => {
    if (phase !== 'solve' && phase !== 'shattered') return;
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'solve') {
        if (e.key >= '0' && e.key <= '9') handleDigit(e.key);
        else if (e.key === '-') handleToggleMinus();
        else if (e.key === 'Backspace') handleBackspace();
        else if (e.key === 'Enter') handleFirePower();
      } else if (phase === 'shattered' && e.key === 'Enter') {
        handleNextShield();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    handleBackspace,
    handleDigit,
    handleFirePower,
    handleNextShield,
    handleToggleMinus,
    phase,
  ]);

  const shieldsBroken =
    phase === 'shattered' ? shieldIdx + 1 : shieldIdx;

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-4 pb-28">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            playTap();
            onExit();
          }}
          className="min-h-[44px] px-3 py-2 -ml-3 rounded-xl inline-flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800/60 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Tillbaka' : 'Back'}
        </button>

        <span className="px-3.5 py-1.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/50 text-fuchsia-200 text-xs sm:text-sm font-bold">
          {lang === 'sv' ? 'Slutstrid • Glitchen' : 'Final Battle • The Glitch'}
        </span>
      </div>

      {/* THE GLITCH BOSS HEADER WITH 5 SHIELD SQUARES (Matches user sketch!) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#1d1633] border-[3px] border-[#2a2233] shadow-[0_8px_0_#110c21] flex flex-col items-center gap-4">
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-6 h-6 text-fuchsia-400" />
            <span className="font-pixel text-xl sm:text-2xl font-extrabold text-white tracking-wider">
              THE GLITCH
            </span>
          </div>

          {/* 5 Shield Blocks: ▣ intact, □ shattered */}
          <div className="flex items-center gap-2" aria-label="Glitch shields">
            {GLITCH_SHIELDS.map((s, i) => {
              const broken = i < shieldsBroken;
              return (
                <div
                  key={s.id}
                  className={`w-7 h-7 rounded-md border-2 flex items-center justify-center font-mono text-xs font-bold transition-all ${
                    broken
                      ? 'bg-slate-900/50 border-slate-700 text-slate-600'
                      : i === shieldIdx
                      ? 'bg-fuchsia-500 border-fuchsia-200 text-slate-950 shadow-[0_0_12px_rgba(232,121,249,0.7)]'
                      : 'bg-violet-500/40 border-violet-300 text-violet-100'
                  }`}
                >
                  {broken ? '□' : '▣'}
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full p-3.5 rounded-2xl bg-fuchsia-500/15 border border-fuchsia-400/40 text-center">
          <div className="font-pixel text-base sm:text-lg font-extrabold text-fuchsia-200">
            {shield.shieldName[lang]}
          </div>
          <p className="text-sm sm:text-base text-slate-200 mt-1">
            {shield.shieldClue[lang]}
          </p>
        </div>

        {/* Professor Voxel (frameless with all 5 powers!) + Speech Bubble */}
        <div className="flex items-center justify-center gap-3 pt-1">
          <div
            style={{
              filter:
                'drop-shadow(2px 0 0 #2a2233) drop-shadow(-2px 0 0 #2a2233) drop-shadow(0 2px 0 #2a2233)',
            }}
          >
            <ProfessorVoxelAvatar
              frameless
              mood={phase === 'shattered' ? 'celebrate' : 'happy'}
              size="lg"
              loadout={loadout}
              storyPowers={earnedPowers}
            />
          </div>
          <div className="max-w-sm px-4 py-3 rounded-2xl rounded-bl-sm bg-white text-[#2a2233] border-[3px] border-[#2a2233] shadow-[0_4px_0_#2a2233] text-sm sm:text-base font-bold leading-snug">
            {phase === 'pick-power'
              ? lang === 'sv'
                ? 'Vilken kraft bryter den här skölden?'
                : 'Which power breaks this shield?'
              : phase === 'solve'
              ? lang === 'sv'
                ? `${activePowerDef.name.sv} laddad! Lös talet för att avfyra!`
                : `${activePowerDef.name.en} charged! Solve to fire it!`
              : lang === 'sv'
              ? 'PANG! Skölden splittrades!'
              : 'BOOM! Shield shattered!'}
          </div>
        </div>
      </div>

      {/* PHASE 1: PICK THE RIGHT STORY POWER */}
      {phase === 'pick-power' && (
        <div className="p-5 rounded-3xl workbench-surface border border-slate-700/80 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {STORY_POWERS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  if (p.id === shield.requiredPower) {
                    playCorrect();
                    setPowerHint(null);
                    setPhase('solve');
                  } else {
                    playWrong();
                    setPowerHint(shield.wrongPowerHint[lang]);
                  }
                }}
                className="voxel-btn min-h-[56px] px-4 py-3 rounded-2xl border-[2.5px] border-[#2a2233] text-[#2a2233] font-bold text-base shadow-[0_4px_0_#2a2233] flex items-center justify-between gap-2"
                style={{ backgroundColor: p.accentBg }}
              >
                <span className="inline-flex items-center gap-2">
                  <Zap className="w-4 h-4 shrink-0" />
                  {p.name[lang]}
                </span>
                <span className="text-xs opacity-75 font-semibold">
                  {p.shortName[lang]}
                </span>
              </button>
            ))}
          </div>

          {powerHint && (
            <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/50 text-amber-100 text-sm sm:text-base font-medium">
              {powerHint}
            </div>
          )}
        </div>
      )}

      {/* PHASE 2: SOLVE THE HARDER REALM PROBLEM TO FIRE THE POWER (iPad split layout!) */}
      {(phase === 'solve' || phase === 'shattered') && (
        <div className="p-5 sm:p-6 rounded-3xl workbench-surface border border-slate-700/80 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div
            className={`${
              phase === 'solve' ? 'md:col-span-7' : 'md:col-span-12'
            } flex flex-col gap-4`}
          >
            <p className="text-base sm:text-lg text-slate-100 text-center leading-relaxed font-medium">
              {shield.problemPrompt[lang]}
            </p>

            {shield.equationLine && (
              <div className="font-pixel text-2xl sm:text-3xl font-extrabold text-amber-300 text-center">
                {shield.equationLine}
              </div>
            )}

            <div className="flex justify-center">
              <div
                className={`min-w-[150px] min-h-[56px] px-6 py-2 rounded-2xl border-2 font-pixel text-3xl font-extrabold flex items-center justify-center ${
                  phase === 'shattered'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-slate-900 border-sky-400 text-white'
                }`}
              >
                {inputVal === '' ? '?' : inputVal.replace('-', '−')}
              </div>
            </div>

            {solveHint && phase === 'solve' && (
              <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/50 text-amber-100 text-sm sm:text-base font-medium text-center">
                {solveHint}
              </div>
            )}

            {phase === 'shattered' && (
              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-100 text-base font-bold text-center flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                {lang === 'sv'
                  ? `${activePowerDef.name.sv} träffade rakt i prick!`
                  : `${activePowerDef.name.en} scored a direct hit!`}
              </div>
            )}
          </div>

          {phase === 'solve' && (
            <div className="md:col-span-5 flex items-center justify-center">
              <MineNumberPad
                onDigit={handleDigit}
                onToggleMinus={handleToggleMinus}
                onBackspace={handleBackspace}
                lang={lang}
              />
            </div>
          )}
        </div>
      )}

      {/* Fixed Bottom Action Bar */}
      {(phase === 'solve' || phase === 'shattered') && (
        <div className="fixed bottom-0 left-0 right-0 z-30 backdrop-blur-xl bg-[#070d1d]/95 border-t border-slate-800 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="max-w-4xl mx-auto flex justify-end">
            {phase === 'solve' ? (
              <button
                type="button"
                disabled={parseNum(inputVal) === null}
                onClick={handleFirePower}
                className="voxel-btn w-full sm:w-auto min-h-[48px] px-8 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                {lang === 'sv' ? 'Avfyra kraften!' : 'Fire Power!'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextShield}
                className="voxel-btn w-full sm:w-auto min-h-[48px] px-8 py-2.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-pixel font-extrabold text-base inline-flex items-center justify-center gap-2"
              >
                {shieldIdx + 1 >= GLITCH_SHIELDS.length
                  ? lang === 'sv'
                    ? 'Återställ Fyren!'
                    : 'Restore the Beacon!'
                  : lang === 'sv'
                  ? 'Nästa sköld'
                  : 'Next Shield'}
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
