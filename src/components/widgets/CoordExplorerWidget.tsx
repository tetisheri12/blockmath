import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Gem, Flame } from 'lucide-react';
import { CoordExplorerStep, Lang } from '../../types';
import { UI_TEXT } from '../../data/quests';

interface Props {
  step: CoordExplorerStep;
  lang: Lang;
  pos: [number, number];
  trail: [number, number][];
  onMove: (nextPos: [number, number]) => void;
  disabled?: boolean;
}

export const CoordExplorerWidget: React.FC<Props> = ({
  step,
  lang,
  pos,
  trail,
  onMove,
  disabled,
}) => {
  const obstacleSet = new Set(
    (step.obstacles ?? []).map(([x, y]) => `${x},${y}`)
  );
  const trailSet = new Set(trail.map(([x, y]) => `${x},${y}`));

  const tryStep = (dx: number, dy: number) => {
    if (disabled) return;
    const nx = pos[0] + dx;
    const ny = pos[1] + dy;
    if (nx < 0 || nx >= step.gridSize || ny < 0 || ny >= step.gridSize) return;
    if (obstacleSet.has(`${nx},${ny}`)) return;
    onMove([nx, ny]);
  };

  // Y goes from gridSize-1 down to 0 (standard math coordinate plane!)
  const yRows = Array.from({ length: step.gridSize }, (_, i) => step.gridSize - 1 - i);
  const xCols = Array.from({ length: step.gridSize }, (_, i) => i);

  return (
    <div className="flex flex-col items-center gap-5 select-none">
      {/* F3 Coordinate HUD */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-slate-900 border border-sky-500/40 text-sky-300 font-mono text-sm font-bold">
          F3 • {UI_TEXT.yourPos[lang]}: ({pos[0]}, {pos[1]})
        </div>
        <div className="px-4 py-2 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 font-mono text-sm font-bold">
          {UI_TEXT.targetLabel[lang]}: ({step.targetPos[0]}, {step.targetPos[1]})
        </div>
      </div>

      {/* Coordinate Plane */}
      <div className="flex items-center gap-2">
        {/* Y-axis label */}
        <div className="flex flex-col items-center justify-between h-full text-xs font-bold text-sky-400 pr-1">
          <span>Y</span>
        </div>

        <div className="flex flex-col gap-1">
          {yRows.map((y) => (
            <div key={y} className="flex items-center gap-1">
              <span className="w-5 text-right text-xs font-mono text-slate-400 mr-1">
                {y}
              </span>
              {xCols.map((x) => {
                const isPlayer = pos[0] === x && pos[1] === y;
                const isTarget = step.targetPos[0] === x && step.targetPos[1] === y;
                const isLava = obstacleSet.has(`${x},${y}`);
                const isTrail = trailSet.has(`${x},${y}`) && !isPlayer;

                return (
                  <button
                    key={`${x},${y}`}
                    type="button"
                    disabled={disabled || step.mode === 'step-buttons' || isLava}
                    onClick={() => {
                      if (step.mode === 'click-target') onMove([x, y]);
                    }}
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg border transition-all flex items-center justify-center relative ${
                      isLava
                        ? 'bg-orange-600/80 border-orange-400/80 cursor-not-allowed'
                        : isPlayer
                        ? 'bg-emerald-500 border-emerald-200 shadow-[0_0_14px_rgba(16,185,129,0.65)] scale-105 z-10'
                        : isTarget && step.showTargetHint
                        ? 'bg-cyan-500/25 border-cyan-400/70'
                        : isTrail
                        ? 'bg-emerald-500/15 border-emerald-500/30'
                        : step.mode === 'click-target'
                        ? 'bg-slate-800/80 border-slate-700 hover:bg-sky-500/20 hover:border-sky-400/60 cursor-pointer'
                        : 'bg-slate-800/80 border-slate-700'
                    }`}
                    title={`(${x}, ${y})`}
                  >
                    {isLava && <Flame className="w-5 h-5 text-amber-200" />}
                    {isPlayer && (
                      <div className="w-5 h-5 rounded-sm bg-slate-950/90 border border-emerald-200 flex items-center justify-center text-[10px] font-bold text-emerald-300">
                        P
                      </div>
                    )}
                    {!isPlayer && isTarget && step.showTargetHint && (
                      <Gem className="w-5 h-5 text-cyan-300 animate-pulse" />
                    )}
                    {!isPlayer && !isLava && !(isTarget && step.showTargetHint) && x === 0 && y === 0 && (
                      <span className="text-[9px] font-mono text-slate-500">0,0</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}

          {/* X-axis numbers */}
          <div className="flex items-center gap-1 mt-1">
            <span className="w-5 mr-1" />
            {xCols.map((x) => (
              <span
                key={x}
                className="w-10 sm:w-11 text-center text-xs font-mono text-slate-400"
              >
                {x}
              </span>
            ))}
          </div>
          <div className="text-center text-xs font-bold text-sky-400">X</div>
        </div>
      </div>

      {/* Step Controls for step-buttons mode */}
      {step.mode === 'step-buttons' && (
        <div className="flex flex-col items-center gap-2 pt-1">
          <button
            type="button"
            disabled={disabled}
            onClick={() => tryStep(0, 1)}
            className="voxel-btn px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-block-sky flex items-center gap-1.5"
          >
            <ArrowUp className="w-4 h-4" /> Y + 1
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={disabled}
              onClick={() => tryStep(-1, 0)}
              className="voxel-btn px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-block-sky flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> X - 1
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => tryStep(0, -1)}
              className="voxel-btn px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-block-sky flex items-center gap-1.5"
            >
              <ArrowDown className="w-4 h-4" /> Y - 1
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => tryStep(1, 0)}
              className="voxel-btn px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-block-sky flex items-center gap-1.5"
            >
              X + 1 <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
