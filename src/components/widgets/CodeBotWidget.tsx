import React, { useEffect, useState } from 'react';
import { Flame, Gem, Play, Trash2 } from 'lucide-react';
import { BotCommand, BotDir, CodeBotStep, Lang } from '../../types';

interface Props {
  step: CodeBotStep;
  lang: Lang;
  program: BotCommand[];
  onChange: (next: BotCommand[]) => void;
  disabled?: boolean;
}

const CMD_LABELS: Record<BotCommand, string> = {
  FWD: 'move()',
  LEFT: 'turnLeft()',
  RIGHT: 'turnRight()',
  FWD_2: 'repeat(2): move()',
  FWD_3: 'repeat(3): move()',
  FWD_4: 'repeat(4): move()',
};

const CMD_COLORS: Record<BotCommand, string> = {
  FWD: 'bg-sky-600 border-sky-300/70 text-white',
  LEFT: 'bg-violet-600 border-violet-300/70 text-white',
  RIGHT: 'bg-violet-600 border-violet-300/70 text-white',
  FWD_2: 'bg-amber-600 border-amber-300/70 text-white',
  FWD_3: 'bg-amber-600 border-amber-300/70 text-white',
  FWD_4: 'bg-amber-600 border-amber-300/70 text-white',
};

const DIR_DELTA: Record<BotDir, [number, number]> = {
  0: [0, 1], // East
  1: [1, 0], // South
  2: [0, -1], // West
  3: [-1, 0], // North
};

const DIR_ROTATION: Record<BotDir, number> = {
  0: 0,
  1: 90,
  2: 180,
  3: 270,
};

export interface BotFrame {
  pos: [number, number];
  dir: BotDir;
  crashed: boolean;
}

export function simulateCodeBot(
  step: CodeBotStep,
  program: BotCommand[]
): { frames: BotFrame[]; reachedTarget: boolean; crashed: boolean } {
  const lavaSet = new Set((step.lava ?? []).map(([r, c]) => `${r},${c}`));
  let r = step.startPos[0];
  let c = step.startPos[1];
  let dir: BotDir = step.startDir;
  const frames: BotFrame[] = [{ pos: [r, c], dir, crashed: false }];
  let crashed = false;

  const expand: ('FWD' | 'LEFT' | 'RIGHT')[] = [];
  for (const cmd of program) {
    if (cmd === 'FWD_2') expand.push('FWD', 'FWD');
    else if (cmd === 'FWD_3') expand.push('FWD', 'FWD', 'FWD');
    else if (cmd === 'FWD_4') expand.push('FWD', 'FWD', 'FWD', 'FWD');
    else expand.push(cmd);
  }

  for (const act of expand) {
    if (crashed) break;
    if (act === 'RIGHT') {
      dir = ((dir + 1) % 4) as BotDir;
      frames.push({ pos: [r, c], dir, crashed: false });
    } else if (act === 'LEFT') {
      dir = ((dir + 3) % 4) as BotDir;
      frames.push({ pos: [r, c], dir, crashed: false });
    } else {
      const [dr, dc] = DIR_DELTA[dir];
      const nr = r + dr;
      const nc = c + dc;
      if (
        nr < 0 ||
        nr >= step.rows ||
        nc < 0 ||
        nc >= step.cols ||
        lavaSet.has(`${nr},${nc}`)
      ) {
        crashed = true;
        frames.push({ pos: [r, c], dir, crashed: true });
        break;
      }
      r = nr;
      c = nc;
      frames.push({ pos: [r, c], dir, crashed: false });
    }
  }

  const last = frames[frames.length - 1];
  const reachedTarget =
    !crashed &&
    last.pos[0] === step.targetPos[0] &&
    last.pos[1] === step.targetPos[1];

  return { frames, reachedTarget, crashed };
}

export const CodeBotWidget: React.FC<Props> = ({
  step,
  lang,
  program,
  onChange,
  disabled,
}) => {
  const [animIdx, setAnimIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const sim = simulateCodeBot(step, program);
  const currentFrame = isRunning
    ? sim.frames[Math.min(animIdx, sim.frames.length - 1)]
    : sim.frames[0];

  useEffect(() => {
    setIsRunning(false);
    setAnimIdx(0);
  }, [step.id, program]);

  useEffect(() => {
    if (!isRunning) return;
    if (animIdx >= sim.frames.length - 1) return;
    const t = window.setTimeout(() => setAnimIdx((i) => i + 1), 320);
    return () => window.clearTimeout(t);
  }, [isRunning, animIdx, sim.frames.length]);

  const lavaSet = new Set((step.lava ?? []).map(([r, c]) => `${r},${c}`));
  const trailSet = new Set(
    isRunning
      ? sim.frames.slice(0, animIdx + 1).map((f) => `${f.pos[0]},${f.pos[1]}`)
      : []
  );

  const addCmd = (cmd: BotCommand) => {
    if (disabled || program.length >= step.maxBlocks) return;
    onChange([...program, cmd]);
  };

  const removeAt = (idx: number) => {
    if (disabled) return;
    onChange(program.filter((_, i) => i !== idx));
  };

  return (
    <div className="flex flex-col items-center gap-5 select-none w-full">
      {/* Grid Stage */}
      <div
        className="p-3 rounded-2xl bg-slate-900 border-2 border-slate-700 shadow-inner"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${step.cols}, minmax(0, 1fr))`,
          gap: '6px',
        }}
      >
        {Array.from({ length: step.rows }).map((_, r) =>
          Array.from({ length: step.cols }).map((__, c) => {
            const isBot =
              currentFrame.pos[0] === r && currentFrame.pos[1] === c;
            const isTarget = step.targetPos[0] === r && step.targetPos[1] === c;
            const isLava = lavaSet.has(`${r},${c}`);
            const isTrail = trailSet.has(`${r},${c}`) && !isBot;

            return (
              <div
                key={`${r}-${c}`}
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-200 ${
                  isLava
                    ? 'bg-orange-600/80 border-orange-400/80'
                    : isBot
                    ? currentFrame.crashed
                      ? 'bg-rose-600 border-rose-300 animate-shake'
                      : 'bg-sky-500 border-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.6)] scale-105'
                    : isTarget
                    ? 'bg-cyan-500/20 border-cyan-400/70'
                    : isTrail
                    ? 'bg-emerald-500/20 border-emerald-400/40'
                    : 'bg-slate-800/80 border-slate-700'
                }`}
              >
                {isLava && <Flame className="w-6 h-6 text-amber-200" />}
                {isTarget && !isBot && (
                  <Gem className="w-6 h-6 text-cyan-300 animate-pulse" />
                )}
                {isBot && (
                  <div
                    className="w-7 h-7 rounded-md bg-slate-950/90 border border-sky-200 flex items-center justify-center text-sky-300 font-bold text-sm transition-transform duration-200"
                    style={{
                      transform: `rotate(${DIR_ROTATION[currentFrame.dir]}deg)`,
                    }}
                  >
                    ➤
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Command Palette */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {step.allowedCommands.map((cmd) => (
          <button
            key={cmd}
            type="button"
            disabled={disabled || program.length >= step.maxBlocks}
            onClick={() => addCmd(cmd)}
            className={`voxel-btn px-3.5 py-2.5 rounded-xl border font-mono text-xs sm:text-sm font-bold disabled:opacity-40 ${CMD_COLORS[cmd]}`}
          >
            + {CMD_LABELS[cmd]}
          </button>
        ))}
      </div>

      {/* Program Queue + Run Preview */}
      <div className="w-full max-w-md p-4 rounded-2xl bg-slate-950/80 border border-slate-700/90 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-slate-400">
            {lang === 'sv' ? 'Ditt program' : 'Your Program'} ({program.length}/
            {step.maxBlocks})
          </span>
          <button
            type="button"
            disabled={program.length === 0}
            onClick={() => {
              setAnimIdx(0);
              setIsRunning(true);
            }}
            className="voxel-btn px-3.5 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {lang === 'sv' ? 'Kör kod' : 'Run Code'}
          </button>
        </div>

        {program.length === 0 ? (
          <div className="text-xs text-slate-500 font-mono py-2 text-center">
            {lang === 'sv'
              ? '// Tryck på kodblocken ovan för att lägga till steg...'
              : '// Tap code blocks above to build your program...'}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {program.map((cmd, idx) => (
              <button
                key={`${cmd}-${idx}`}
                type="button"
                disabled={disabled}
                onClick={() => removeAt(idx)}
                className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-bold inline-flex items-center gap-1.5 ${CMD_COLORS[cmd]}`}
                title={lang === 'sv' ? 'Ta bort block' : 'Remove block'}
              >
                <span className="opacity-65">{idx + 1}.</span>
                {CMD_LABELS[cmd]}
                {!disabled && <Trash2 className="w-3 h-3 opacity-75" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
