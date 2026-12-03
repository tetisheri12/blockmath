import React, { useMemo, useState } from 'react';
import { GridBuilderStep, Lang } from '../../types';
import { UI_TEXT } from '../../data/quests';
import { playTap } from '../../utils/sounds';

interface Props {
  step: GridBuilderStep;
  lang: Lang;
  cells: Set<string>;
  onChange: (next: Set<string>) => void;
  disabled?: boolean;
}

const BLOCK_STYLES = {
  oak: 'bg-amber-600 border-amber-400/70 shadow-inner',
  grass: 'bg-emerald-600 border-emerald-400/70 shadow-inner',
  stone: 'bg-slate-500 border-slate-300/60 shadow-inner',
  diamond: 'bg-cyan-500 border-cyan-200/80 shadow-inner',
};

export function computeGridMetrics(cells: Set<string>) {
  const area = cells.size;
  let perimeter = 0;

  cells.forEach((key) => {
    const [r, c] = key.split(',').map(Number);
    const neighbors = [
      `${r - 1},${c}`,
      `${r + 1},${c}`,
      `${r},${c - 1}`,
      `${r},${c + 1}`,
    ];
    for (const n of neighbors) {
      if (!cells.has(n)) perimeter += 1;
    }
  });

  // Connectivity check via BFS
  let connected = true;
  if (area > 1) {
    const first = cells.values().next().value as string;
    const visited = new Set<string>([first]);
    const queue = [first];
    while (queue.length > 0) {
      const curr = queue.shift()!;
      const [r, c] = curr.split(',').map(Number);
      for (const n of [
        `${r - 1},${c}`,
        `${r + 1},${c}`,
        `${r},${c - 1}`,
        `${r},${c + 1}`,
      ]) {
        if (cells.has(n) && !visited.has(n)) {
          visited.add(n);
          queue.push(n);
        }
      }
    }
    connected = visited.size === area;
  }

  return { area, perimeter, connected };
}

export const GridBuilderWidget: React.FC<Props> = ({
  step,
  lang,
  cells,
  onChange,
  disabled,
}) => {
  const [dragMode, setDragMode] = useState<'add' | 'remove' | null>(null);

  const { area, perimeter, connected } = useMemo(
    () => computeGridMetrics(cells),
    [cells]
  );

  const toggleCell = (key: string, forceMode?: 'add' | 'remove') => {
    if (disabled) return;
    const next = new Set(cells);
    const mode = forceMode ?? (next.has(key) ? 'remove' : 'add');
    const changed =
      (mode === 'add' && !next.has(key)) || (mode === 'remove' && next.has(key));
    if (mode === 'add') next.add(key);
    else next.delete(key);
    if (changed) {
      playTap();
      onChange(next);
    }
    return mode;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragMode || disabled) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const cellKey = el?.getAttribute('data-cell');
    if (cellKey) {
      toggleCell(cellKey, dragMode);
    }
  };

  return (
    <div
      className="flex flex-col items-center gap-5 select-none"
      onPointerUp={() => setDragMode(null)}
      onPointerCancel={() => setDragMode(null)}
      onPointerLeave={() => setDragMode(null)}
    >
      {/* Live HUD */}
      <div className="flex flex-wrap items-center justify-center gap-3 w-full">
        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold ${
            step.targetArea !== undefined && area === step.targetArea
              ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-200'
          }`}
        >
          <span>{UI_TEXT.areaLabel[lang]}:</span>
          <span className="font-pixel text-lg">{area}</span>
          {step.targetArea !== undefined && (
            <span className="text-xs opacity-75">/ {step.targetArea}</span>
          )}
        </div>

        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold ${
            step.targetPerimeter !== undefined && perimeter === step.targetPerimeter
              ? 'bg-amber-500/20 border-amber-400/60 text-amber-300'
              : 'bg-slate-800/90 border-slate-700 text-slate-200'
          }`}
        >
          <span>{UI_TEXT.perimeterLabel[lang]}:</span>
          <span className="font-pixel text-lg">{perimeter}</span>
          {step.targetPerimeter !== undefined && (
            <span className="text-xs opacity-75">/ {step.targetPerimeter}</span>
          )}
        </div>
      </div>

      {/* Warning if disconnected */}
      {step.requireConnected && area > 1 && !connected && (
        <div className="text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-lg">
          {lang === 'sv'
            ? 'Tips: Alla block måste sitta ihop (kant mot kant)!'
            : 'Tip: All blocks must be connected (edge-to-edge)!'}
        </div>
      )}

      {/* Voxel Grid — touch-none enables smooth iPad finger / Apple Pencil painting */}
      <div
        onPointerMove={handlePointerMove}
        className="touch-none p-3 rounded-2xl bg-slate-900/90 border-2 border-slate-700/80 shadow-inner"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${step.cols}, minmax(0, 1fr))`,
          gap: '6px',
        }}
      >
        {Array.from({ length: step.rows }).map((_, r) =>
          Array.from({ length: step.cols }).map((__, c) => {
            const key = `${r},${c}`;
            const filled = cells.has(key);
            const topEdge = filled && !cells.has(`${r - 1},${c}`);
            const bottomEdge = filled && !cells.has(`${r + 1},${c}`);
            const leftEdge = filled && !cells.has(`${r},${c - 1}`);
            const rightEdge = filled && !cells.has(`${r},${c + 1}`);

            return (
              <button
                key={key}
                data-cell={key}
                type="button"
                disabled={disabled}
                onPointerDown={(e) => {
                  e.preventDefault();
                  const m = toggleCell(key);
                  if (m) setDragMode(m);
                }}
                className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg transition-all duration-100 flex items-center justify-center ${
                  filled
                    ? `${BLOCK_STYLES[step.blockStyle]} scale-[0.98]`
                    : 'bg-slate-800/70 hover:bg-slate-700/70 border border-slate-700/60'
                }`}
                aria-label={`Row ${r + 1} Col ${c + 1}`}
              >
                {/* Pixel inner highlight for Minecraft block vibe */}
                {filled && (
                  <div className="w-6 h-6 rounded-sm bg-white/15 pointer-events-none" />
                )}

                {/* Perimeter fence highlight edges */}
                {topEdge && (
                  <span className="absolute -top-[3px] left-0 right-0 h-[4px] bg-amber-300 rounded-full pointer-events-none" />
                )}
                {bottomEdge && (
                  <span className="absolute -bottom-[3px] left-0 right-0 h-[4px] bg-amber-300 rounded-full pointer-events-none" />
                )}
                {leftEdge && (
                  <span className="absolute top-0 bottom-0 -left-[3px] w-[4px] bg-amber-300 rounded-full pointer-events-none" />
                )}
                {rightEdge && (
                  <span className="absolute top-0 bottom-0 -right-[3px] w-[4px] bg-amber-300 rounded-full pointer-events-none" />
                )}
              </button>
            );
          })
        )}
      </div>

      <p className="text-xs text-slate-400 text-center">
        {lang === 'sv'
          ? 'Klicka eller dra över rutorna. Gula kanter visar omkretsen (staketet)!'
          : 'Click or drag across squares. Yellow borders show the perimeter (fence)!'}
      </p>
    </div>
  );
};
