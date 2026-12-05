import React from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import { Lang, SymmetryAngleStep } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: SymmetryAngleStep;
  lang: Lang;
  rightCells: Set<string>;
  onRightCellsChange: (next: Set<string>) => void;
  angle: number;
  onAngleChange: (next: number) => void;
  disabled?: boolean;
}

export function getExpectedMirrorSet(
  leftPattern: [number, number][],
  halfCols: number
): Set<string> {
  const expected = new Set<string>();
  for (const [r, c] of leftPattern) {
    const mirrorCol = halfCols - 1 - c;
    expected.add(`${r},${mirrorCol}`);
  }
  return expected;
}

export const SymmetryAngleWidget: React.FC<Props> = ({
  step,
  lang,
  rightCells,
  onRightCellsChange,
  angle,
  onAngleChange,
  disabled,
}) => {
  if (step.mode === 'symmetry') {
    const rows = step.rows ?? 5;
    const halfCols = step.halfCols ?? 3;
    const leftSet = new Set(
      (step.leftPattern ?? []).map(([r, c]) => `${r},${c}`)
    );

    const toggleRight = (key: string) => {
      if (disabled) return;
      const next = new Set(rightCells);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      onRightCellsChange(next);
    };

    return (
      <div className="flex flex-col items-center gap-4 select-none">
        <div className="text-xs font-bold uppercase tracking-wider text-teal-300 bg-teal-500/15 border border-teal-400/40 px-3 py-1 rounded-full">
          {UI_TEXT.symmetryAxis[lang]}
        </div>

        <div className="p-3 rounded-2xl bg-slate-900 border-2 border-slate-700 flex items-center gap-2">
          {/* Left Fixed Half */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${halfCols}, minmax(0, 1fr))`,
              gap: '4px',
            }}
          >
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: halfCols }).map((__, c) => {
                const filled = leftSet.has(`${r},${c}`);
                return (
                  <div
                    key={`L-${r}-${c}`}
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-md border flex items-center justify-center ${
                      filled
                        ? 'bg-teal-500 border-teal-200/80 shadow-inner'
                        : 'bg-slate-800/50 border-slate-700/50'
                    }`}
                  >
                    {filled && (
                      <div className="w-5 h-5 rounded-sm bg-white/15" />
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Glowing Symmetry Line */}
          <div className="w-1 self-stretch border-r-2 border-dashed border-amber-400 mx-1" />

          {/* Right Interactive Mirror Half */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${halfCols}, minmax(0, 1fr))`,
              gap: '4px',
            }}
          >
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: halfCols }).map((__, c) => {
                const key = `${r},${c}`;
                const filled = rightCells.has(key);
                return (
                  <button
                    key={`R-${r}-${c}`}
                    type="button"
                    disabled={disabled}
                    onClick={() => toggleRight(key)}
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-md border transition-all flex items-center justify-center ${
                      filled
                        ? 'bg-emerald-500 border-emerald-200/80 scale-[0.98]'
                        : 'bg-slate-800/80 hover:bg-teal-500/20 border-slate-700 hover:border-teal-400/60'
                    }`}
                    aria-label={`Mirror row ${r + 1} col ${c + 1}`}
                  >
                    {filled && (
                      <div className="w-5 h-5 rounded-sm bg-white/15" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    );
  }

  // Angle mode
  const stepDeg = step.angleStep ?? 15;
  const target = step.targetAngle ?? 90;
  const cx = 140;
  const cy = 145;
  const radius = 100;

  const rad = (angle * Math.PI) / 180;
  const aimX = cx + Math.cos(rad) * radius;
  const aimY = cy - Math.sin(rad) * radius;

  const targetRad = (target * Math.PI) / 180;
  const targetX = cx + Math.cos(targetRad) * radius;
  const targetY = cy - Math.sin(targetRad) * radius;

  // Arc path for angle wedge
  const arcR = 44;
  const arcEndX = cx + Math.cos(rad) * arcR;
  const arcEndY = cy - Math.sin(rad) * arcR;
  const largeArc = angle > 180 ? 1 : 0;

  return (
    <div className="flex flex-col items-center gap-5 select-none w-full">
      <div className="flex items-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-teal-500/15 border border-teal-400/40 text-teal-200 font-bold text-sm">
          {UI_TEXT.targetLabel[lang]}:{' '}
          <span className="font-pixel text-lg text-teal-300 ml-1">
            {target}°
          </span>
        </div>
        <div
          className={`px-4 py-2 rounded-xl border font-bold text-sm ${
            disabled && angle === target
              ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
              : 'bg-slate-800 border-slate-700 text-slate-200'
          }`}
        >
          {UI_TEXT.currentAngle[lang]}:{' '}
          <span className="font-pixel text-lg ml-1">{angle}°</span>
        </div>
      </div>

      {/* SVG Protractor & Aim Line */}
      <svg
        viewBox="0 0 280 175"
        className="w-full max-w-sm bg-slate-900/90 rounded-2xl border-2 border-slate-700"
      >
        {/* Semicircle protractor arc */}
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke="#334155"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Reference 0°, 90°, 180° lines & labels */}
        <line x1={cx - radius - 10} y1={cy} x2={cx + radius + 10} y2={cy} stroke="#475569" strokeWidth="2" />
        <line x1={cx} y1={cy} x2={cx} y2={cy - radius - 10} stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x={cx + radius + 12} y={cy + 4} fill="#94a3b8" fontSize="11" fontFamily="monospace">0°</text>
        <text x={cx - 10} y={cy - radius - 14} fill="#94a3b8" fontSize="11" fontFamily="monospace">90°</text>
        <text x={cx - radius - 34} y={cy + 4} fill="#94a3b8" fontSize="11" fontFamily="monospace">180°</text>

        {/* Angle fill wedge */}
        {angle > 0 && (
          <path
            d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcEndX} ${arcEndY} Z`}
            fill="rgba(45, 212, 191, 0.22)"
            stroke="#2dd4bf"
            strokeWidth="2"
          />
        )}

        {/* Target Block only shown once solved so user reads degrees instead of lining up visually */}
        {disabled && (
          <rect
            x={targetX - 9}
            y={targetY - 9}
            width="18"
            height="18"
            rx="4"
            fill="#f59e0b"
            stroke="#fef3c7"
            strokeWidth="2"
          />
        )}

        {/* Aim Ray */}
        <line
          x1={cx}
          y1={cy}
          x2={aimX}
          y2={aimY}
          stroke={disabled && angle === target ? '#34d399' : '#2dd4bf'}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="6" fill="#e2e8f0" />
      </svg>

      {/* Controls */}
      <div className="flex flex-col items-center gap-3 w-full max-w-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={disabled || angle <= 0}
            onClick={() => onAngleChange(Math.max(0, angle - stepDeg))}
            className="voxel-btn px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 text-white font-bold text-sm inline-flex items-center gap-1.5"
          >
            <RotateCw className="w-4 h-4" /> -{stepDeg}°
          </button>
          <button
            type="button"
            disabled={disabled || angle >= 180}
            onClick={() => onAngleChange(Math.min(180, angle + stepDeg))}
            className="voxel-btn px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-40 border border-teal-400/60 text-white font-bold text-sm inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> +{stepDeg}°
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={180}
          step={stepDeg}
          value={angle}
          disabled={disabled}
          onChange={(e) => onAngleChange(Number(e.target.value))}
          aria-label={lang === 'sv' ? 'Välj vinkel i grader' : 'Choose angle in degrees'}
          className="w-full accent-teal-400 cursor-pointer"
        />
      </div>
    </div>
  );
};
