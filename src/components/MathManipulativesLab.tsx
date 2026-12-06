import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Blocks,
  Grid2x2,
  Minus,
  PieChart,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Lang } from '../types';
import { playCoin, playTap } from '../utils/sounds';

export type ManipulativeToolId = 'number-pieces' | 'partial-product' | 'fractions';

// =========================================================
// 1. NUMBER PIECES (Base-10 Blocks: 100, 10, 1, 0.1, 0.01)
//    Merge 10 -> 1, Break 1 -> 10, Slide ×10 / ÷10
// =========================================================

interface PlaceCounts {
  hundreds: number;
  tens: number;
  ones: number;
  tenths: number;
  hundredths: number;
}

const PLACE_ORDER: (keyof PlaceCounts)[] = [
  'hundreds',
  'tens',
  'ones',
  'tenths',
  'hundredths',
];

const PLACE_META: Record<
  keyof PlaceCounts,
  { labelSv: string; labelEn: string; value: number; color: string; chip: string }
> = {
  hundreds: {
    labelSv: '100',
    labelEn: '100',
    value: 100,
    color: 'bg-emerald-500 border-emerald-200 text-slate-950',
    chip: 'w-7 h-7 rounded-md',
  },
  tens: {
    labelSv: '10',
    labelEn: '10',
    value: 10,
    color: 'bg-amber-400 border-amber-100 text-slate-950',
    chip: 'w-2.5 h-7 rounded-sm',
  },
  ones: {
    labelSv: '1',
    labelEn: '1',
    value: 1,
    color: 'bg-sky-400 border-sky-100 text-slate-950',
    chip: 'w-4 h-4 rounded-sm',
  },
  tenths: {
    labelSv: '0,1',
    labelEn: '0.1',
    value: 0.1,
    color: 'bg-cyan-400 border-cyan-100 text-slate-950',
    chip: 'w-2 h-4 rounded-sm',
  },
  hundredths: {
    labelSv: '0,01',
    labelEn: '0.01',
    value: 0.01,
    color: 'bg-violet-400 border-violet-100 text-slate-950',
    chip: 'w-2.5 h-2.5 rounded-full',
  },
};

export const NumberPiecesTool: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [counts, setCounts] = useState<PlaceCounts>({
    hundreds: 0,
    tens: 0,
    ones: 3,
    tenths: 4,
    hundredths: 0,
  });

  const total =
    counts.hundreds * 100 +
    counts.tens * 10 +
    counts.ones * 1 +
    counts.tenths * 0.1 +
    counts.hundredths * 0.01;

  const formattedTotal =
    lang === 'sv'
      ? Number(total.toFixed(2)).toString().replace('.', ',')
      : Number(total.toFixed(2)).toString();

  const adjust = (key: keyof PlaceCounts, delta: number) => {
    playTap();
    setCounts((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(20, prev[key] + delta)),
    }));
  };

  const mergeUp = (key: keyof PlaceCounts) => {
    const idx = PLACE_ORDER.indexOf(key);
    if (idx <= 0) return;
    const upperKey = PLACE_ORDER[idx - 1];
    playCoin();
    setCounts((prev) => {
      if (prev[key] < 10) return prev;
      return {
        ...prev,
        [key]: prev[key] - 10,
        [upperKey]: prev[upperKey] + 1,
      };
    });
  };

  const breakDown = (key: keyof PlaceCounts) => {
    const idx = PLACE_ORDER.indexOf(key);
    if (idx < 0 || idx >= PLACE_ORDER.length - 1) return;
    const lowerKey = PLACE_ORDER[idx + 1];
    playTap();
    setCounts((prev) => {
      if (prev[key] < 1) return prev;
      return {
        ...prev,
        [key]: prev[key] - 1,
        [lowerKey]: prev[lowerKey] + 10,
      };
    });
  };

  const shiftTimes10 = () => {
    if (counts.hundreds > 0) return; // keep within 100s column cleanly
    playCoin();
    setCounts((prev) => ({
      hundreds: prev.tens,
      tens: prev.ones,
      ones: prev.tenths,
      tenths: prev.hundredths,
      hundredths: 0,
    }));
  };

  const shiftDivide10 = () => {
    if (counts.hundredths > 0) return;
    playCoin();
    setCounts((prev) => ({
      hundreds: 0,
      tens: prev.hundreds,
      ones: prev.tens,
      tenths: prev.ones,
      hundredths: prev.tenths,
    }));
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Total & ×10 / ÷10 Shift Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/90 border border-slate-700">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {lang === 'sv' ? 'Värde på brädet' : 'Value on board'}
          </div>
          <div className="font-pixel text-3xl sm:text-4xl font-extrabold text-white">
            {formattedTotal}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={counts.hundreds > 0}
            onClick={shiftTimes10}
            className="voxel-btn min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 disabled:opacity-40 border border-emerald-400/50 text-emerald-200 font-bold text-sm inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            × 10
          </button>
          <button
            type="button"
            disabled={counts.hundredths > 0}
            onClick={shiftDivide10}
            className="voxel-btn min-h-[44px] px-4 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 disabled:opacity-40 border border-sky-400/50 text-sky-200 font-bold text-sm inline-flex items-center gap-1.5"
          >
            ÷ 10
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              playTap();
              setCounts({ hundreds: 0, tens: 0, ones: 0, tenths: 0, hundredths: 0 });
            }}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-sm font-bold inline-flex items-center gap-1"
          >
            <RotateCcw className="w-4 h-4" />
            {lang === 'sv' ? 'Rensa' : 'Clear'}
          </button>
        </div>
      </div>

      {/* 5 Place-Value Columns */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {PLACE_ORDER.map((key, idx) => {
          const meta = PLACE_META[key];
          const count = counts[key];
          const canMerge = idx > 0 && count >= 10;
          const canBreak = idx < PLACE_ORDER.length - 1 && count >= 1;

          return (
            <div
              key={key}
              className={`p-3 rounded-2xl bg-slate-900/80 border flex flex-col justify-between gap-2.5 ${
                idx === 3 ? 'border-cyan-400/60' : 'border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-pixel text-sm font-extrabold text-white">
                  {lang === 'sv' ? meta.labelSv : meta.labelEn}
                </span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-200">
                  ×{count}
                </span>
              </div>

              {/* Visual Blocks */}
              <div className="min-h-[76px] p-2 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-wrap content-start gap-1">
                {Array.from({ length: Math.min(count, 15) }).map((_, i) => (
                  <span
                    key={i}
                    className={`${meta.chip} ${meta.color} border inline-block`}
                  />
                ))}
                {count > 15 && (
                  <span className="text-xs font-mono text-slate-300">
                    +{count - 15}
                  </span>
                )}
                {count === 0 && (
                  <span className="text-xs text-slate-600 m-auto">—</span>
                )}
              </div>

              {/* + / - Controls */}
              <div className="flex items-center justify-between gap-1.5">
                <button
                  type="button"
                  disabled={count <= 0}
                  onClick={() => adjust(key, -1)}
                  aria-label={`Remove ${meta.labelEn}`}
                  className="voxel-btn min-h-[44px] flex-1 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-35 border border-slate-600 text-white flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={count >= 20}
                  onClick={() => adjust(key, 1)}
                  aria-label={`Add ${meta.labelEn}`}
                  className="voxel-btn min-h-[44px] flex-1 rounded-xl bg-slate-700 hover:bg-slate-600 disabled:opacity-35 border border-slate-500 text-white flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Merge 10->1 or Break 1->10 (44px+ iPad tap targets) */}
              {canMerge ? (
                <button
                  type="button"
                  onClick={() => mergeUp(key)}
                  className="voxel-btn min-h-[44px] w-full px-2 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs"
                >
                  {lang === 'sv' ? 'Slå ihop 10→1' : 'Merge 10→1'}
                </button>
              ) : canBreak ? (
                <button
                  type="button"
                  onClick={() => breakDown(key)}
                  className="min-h-[44px] w-full px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold text-xs"
                >
                  {lang === 'sv' ? 'Växla 1→10' : 'Break 1→10'}
                </button>
              ) : (
                <div className="min-h-[44px]" />
              )}
            </div>
          );
        })}
      </div>

      <p className="text-xs sm:text-sm text-slate-300 text-center">
        {lang === 'sv'
          ? 'Tips: 10 block i en kolumn slås ihop till 1 block åt vänster. Tryck ×10 eller ÷10 för att flytta alla block!'
          : 'Tip: 10 blocks in any column merge into 1 block to the left. Tap ×10 or ÷10 to slide every block!'}
      </p>
    </div>
  );
};

// =========================================================
// 2. PARTIAL PRODUCT FINDER (Split Rectangular Area Arrays)
//    Links Area -> Column Multiplication & Decimal Multiplication
// =========================================================

export const PartialProductTool: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [width, setWidth] = useState(37);
  const [height, setHeight] = useState(6);
  const [decimalWidth, setDecimalWidth] = useState(false);

  const tensW = Math.floor(width / 10) * 10;
  const onesW = width % 10;
  const tensH = Math.floor(height / 10) * 10;
  const onesH = height % 10;

  const scale = decimalWidth ? 0.1 : 1;
  const fmt = (n: number) => {
    const clean = Number(n.toFixed(2));
    return lang === 'sv' ? String(clean).replace('.', ',') : String(clean);
  };

  const wParts = [tensW, onesW].filter((v) => v > 0);
  const hParts = [tensH, onesH].filter((v) => v > 0);

  const cells: { w: number; h: number; area: number; color: string }[] = [];
  const palette = [
    'bg-emerald-500/30 border-emerald-400 text-emerald-100',
    'bg-amber-500/30 border-amber-400 text-amber-100',
    'bg-sky-500/30 border-sky-400 text-sky-100',
    'bg-violet-500/30 border-violet-400 text-violet-100',
  ];

  hParts.forEach((hp, r) => {
    wParts.forEach((wp, c) => {
      cells.push({
        w: wp * scale,
        h: hp,
        area: wp * scale * hp,
        color: palette[(r * 2 + c) % palette.length],
      });
    });
  });

  const totalArea = width * scale * height;

  return (
    <div className="flex flex-col gap-4">
      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/90 border border-slate-700 items-center">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs font-bold text-emerald-300">
            <span>{lang === 'sv' ? 'Bredd' : 'Width'}</span>
            <span className="font-mono text-sm">{fmt(width * scale)}</span>
          </div>
          <input
            type="range"
            min={12}
            max={45}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            aria-label={lang === 'sv' ? 'Välj bredd' : 'Choose width'}
            className="w-full accent-emerald-400"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs font-bold text-sky-300">
            <span>{lang === 'sv' ? 'Höjd' : 'Height'}</span>
            <span className="font-mono text-sm">{height}</span>
          </div>
          <input
            type="range"
            min={2}
            max={18}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            aria-label={lang === 'sv' ? 'Välj höjd' : 'Choose height'}
            className="w-full accent-sky-400"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            playTap();
            setDecimalWidth((d) => !d);
          }}
          className={`min-h-[44px] px-4 py-2 rounded-xl border font-bold text-sm transition-colors ${
            decimalWidth
              ? 'bg-cyan-400 text-slate-950 border-cyan-200'
              : 'bg-slate-800 text-slate-200 border-slate-600 hover:bg-slate-700'
          }`}
        >
          {decimalWidth
            ? lang === 'sv'
              ? 'Decimalläge: PÅ (×0,1)'
              : 'Decimal Mode: ON (×0.1)'
            : lang === 'sv'
            ? 'Växla till decimaltal'
            : 'Switch to Decimals'}
        </button>
      </div>

      {/* Split Area Model */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-700 flex flex-col gap-3">
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns:
              wParts.length === 2
                ? `${Math.max(2, tensW)}fr ${Math.max(1, onesW)}fr`
                : '1fr',
          }}
        >
          {cells.map((cell, i) => (
            <div
              key={i}
              className={`min-h-[82px] p-3 rounded-xl border-2 flex flex-col items-center justify-center text-center ${cell.color}`}
            >
              <div className="text-xs sm:text-sm font-mono font-bold opacity-90">
                {fmt(cell.w)} × {cell.h}
              </div>
              <div className="font-pixel text-xl sm:text-2xl font-extrabold text-white">
                {fmt(cell.area)}
              </div>
            </div>
          ))}
        </div>

        {/* Sum of Partial Products */}
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 text-center font-mono text-sm sm:text-base font-bold text-white">
          <span className="text-amber-300">
            {fmt(width * scale)} × {height}
          </span>{' '}
          = {cells.map((c) => fmt(c.area)).join(' + ')} ={' '}
          <span className="text-emerald-300 text-lg font-pixel">
            {fmt(totalArea)}
          </span>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 3. FRACTIONS BAR / CHEST (Denominators 1 to 100)
//    Live Fraction, Decimal & Percent synchronized!
// =========================================================

export const FractionBarTool: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [denom, setDenom] = useState(4);
  const [numer, setNumer] = useState(3);

  const safeNumer = Math.min(numer, denom);
  const decVal = safeNumer / denom;
  const pctVal = decVal * 100;

  const decStr =
    lang === 'sv'
      ? Number(decVal.toFixed(3)).toString().replace('.', ',')
      : Number(decVal.toFixed(3)).toString();
  const pctStr =
    lang === 'sv'
      ? `${Number(pctVal.toFixed(1)).toString().replace('.', ',')}%`
      : `${Number(pctVal.toFixed(1))}%`;

  const presets = [2, 4, 5, 8, 10, 20, 25, 100];

  return (
    <div className="flex flex-col gap-4">
      {/* Synchronized Fraction / Decimal / Percent Readout */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/45 text-center">
          <div className="text-xs font-bold uppercase text-emerald-300">
            {lang === 'sv' ? 'Bråk' : 'Fraction'}
          </div>
          <div className="font-pixel text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
            {safeNumer}/{denom}
          </div>
        </div>
        <div className="p-3.5 rounded-2xl bg-sky-500/15 border border-sky-400/45 text-center">
          <div className="text-xs font-bold uppercase text-sky-300">
            {lang === 'sv' ? 'Decimaltal' : 'Decimal'}
          </div>
          <div className="font-pixel text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
            {decStr}
          </div>
        </div>
        <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/45 text-center">
          <div className="text-xs font-bold uppercase text-amber-300">
            {lang === 'sv' ? 'Procent' : 'Percent'}
          </div>
          <div className="font-pixel text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
            {pctStr}
          </div>
        </div>
      </div>

      {/* Visual Cut Bar (1..20) or 10-column Chest Grid (21..100) */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-700">
        {denom <= 20 ? (
          <div
            className="grid gap-1 h-16"
            style={{ gridTemplateColumns: `repeat(${denom}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: denom }).map((_, i) => {
              const filled = i < safeNumer;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    playTap();
                    setNumer(i + 1 === safeNumer ? i : i + 1);
                  }}
                  aria-label={`Part ${i + 1} of ${denom}`}
                  className={`rounded-md border-2 transition-all ${
                    filled
                      ? 'bg-emerald-400 border-emerald-200'
                      : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                  }`}
                />
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-10 gap-1 max-w-md mx-auto">
            {Array.from({ length: denom }).map((_, i) => {
              const filled = i < safeNumer;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    playTap();
                    setNumer(i + 1);
                  }}
                  aria-label={`Part ${i + 1} of ${denom}`}
                  className={`h-5 rounded-sm border transition-colors ${
                    filled
                      ? 'bg-emerald-400 border-emerald-200'
                      : 'bg-slate-800 border-slate-700'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Preset Denominators + Dual Sliders */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              playTap();
              setDenom(p);
              setNumer((n) => Math.min(n, p));
            }}
            className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-bold border ${
              denom === p
                ? 'bg-emerald-400 text-slate-950 border-emerald-200'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-slate-500'
            }`}
          >
            /{p}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-700">
        <div>
          <div className="flex justify-between text-xs font-bold text-emerald-300 mb-1">
            <span>{lang === 'sv' ? 'Täljare (fyllda delar)' : 'Numerator (filled)'}</span>
            <span className="font-mono text-sm">{safeNumer}</span>
          </div>
          <input
            type="range"
            min={0}
            max={denom}
            value={safeNumer}
            onChange={(e) => setNumer(Number(e.target.value))}
            aria-label={lang === 'sv' ? 'Välj täljare' : 'Choose numerator'}
            className="w-full accent-emerald-400"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold text-sky-300 mb-1">
            <span>{lang === 'sv' ? 'Nämnare (totalt antal delar 1–100)' : 'Denominator (total parts 1–100)'}</span>
            <span className="font-mono text-sm">{denom}</span>
          </div>
          <input
            type="range"
            min={1}
            max={100}
            value={denom}
            onChange={(e) => {
              const nextD = Number(e.target.value);
              setDenom(nextD);
              setNumer((n) => Math.min(n, nextD));
            }}
            aria-label={lang === 'sv' ? 'Välj nämnare' : 'Choose denominator'}
            className="w-full accent-sky-400"
          />
        </div>
      </div>
    </div>
  );
};

// =========================================================
// FULL-PAGE MATH TOOLS LAB (All 3 Tools in One Place!)
// =========================================================

export const MathManipulativesLab: React.FC<{
  lang: Lang;
  initialTool?: ManipulativeToolId;
  onExit: () => void;
}> = ({ lang, initialTool = 'number-pieces', onExit }) => {
  const [tool, setTool] = useState<ManipulativeToolId>(initialTool);

  const tabs: { id: ManipulativeToolId; icon: React.ReactNode; label: string }[] = [
    {
      id: 'number-pieces',
      icon: <Blocks className="w-4 h-4" />,
      label: lang === 'sv' ? 'Bas-10-block' : 'Number Pieces',
    },
    {
      id: 'partial-product',
      icon: <Grid2x2 className="w-4 h-4" />,
      label: lang === 'sv' ? 'Delprodukter (Area)' : 'Partial Products',
    },
    {
      id: 'fractions',
      icon: <PieChart className="w-4 h-4" />,
      label: lang === 'sv' ? 'Bråk (1–100)' : 'Fractions (1–100)',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-5 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-3 py-2 -ml-3 rounded-xl inline-flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800/60 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'sv' ? 'Tillbaka' : 'Back'}
        </button>

        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-300">
          <Sparkles className="w-4 h-4" />
          {lang === 'sv' ? 'Interaktiva Matteverktyg' : 'Hands-On Math Tools'}
        </div>
      </div>

      {/* Tool Switcher Tabs (44px+ iPad touch targets) */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = tool === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                playTap();
                setTool(t.id);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-bold border inline-flex items-center gap-2 transition-all ${
                active
                  ? 'bg-white text-slate-950 border-white shadow-sm'
                  : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-slate-500'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-6 rounded-3xl workbench-surface border border-slate-700/80">
        {tool === 'number-pieces' && <NumberPiecesTool lang={lang} />}
        {tool === 'partial-product' && <PartialProductTool lang={lang} />}
        {tool === 'fractions' && <FractionBarTool lang={lang} />}
      </div>
    </div>
  );
};
