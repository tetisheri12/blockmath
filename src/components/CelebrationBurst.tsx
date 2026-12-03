import React from 'react';

interface BurstProps {
  triggerKey: number;
}

const PARTICLES = [
  { tx: '-110px', ty: '-95px', rot: '-160deg', color: 'bg-emerald-400', size: 'w-3 h-3' },
  { tx: '-75px', ty: '-130px', rot: '120deg', color: 'bg-cyan-300', size: 'w-2.5 h-2.5' },
  { tx: '-35px', ty: '-145px', rot: '-90deg', color: 'bg-amber-300', size: 'w-3.5 h-3.5' },
  { tx: '15px', ty: '-150px', rot: '140deg', color: 'bg-emerald-300', size: 'w-3 h-3' },
  { tx: '65px', ty: '-135px', rot: '-120deg', color: 'bg-sky-400', size: 'w-2.5 h-2.5' },
  { tx: '105px', ty: '-100px', rot: '180deg', color: 'bg-amber-400', size: 'w-3 h-3' },
  { tx: '-130px', ty: '-45px', rot: '95deg', color: 'bg-violet-400', size: 'w-2.5 h-2.5' },
  { tx: '130px', ty: '-50px', rot: '-135deg', color: 'bg-teal-300', size: 'w-3 h-3' },
  { tx: '-90px', ty: '-65px', rot: '200deg', color: 'bg-amber-200', size: 'w-2 h-2' },
  { tx: '90px', ty: '-70px', rot: '-190deg', color: 'bg-emerald-400', size: 'w-2.5 h-2.5' },
  { tx: '-20px', ty: '-115px', rot: '80deg', color: 'bg-pink-400', size: 'w-2.5 h-2.5' },
  { tx: '40px', ty: '-110px', rot: '-75deg', color: 'bg-cyan-400', size: 'w-3 h-3' },
  { tx: '-60px', ty: '-30px', rot: '145deg', color: 'bg-lime-300', size: 'w-2.5 h-2.5' },
  { tx: '60px', ty: '-25px', rot: '-145deg', color: 'bg-amber-300', size: 'w-2.5 h-2.5' },
];

export const CelebrationBurst: React.FC<BurstProps> = ({ triggerKey }) => {
  if (triggerKey === 0) return null;

  return (
    <div
      key={triggerKey}
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-20"
      aria-hidden="true"
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-sm ${p.color} ${p.size} animate-confetti shadow-[0_0_10px_currentColor]`}
          style={
            {
              '--tx': p.tx,
              '--ty': p.ty,
              '--rot': p.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

const MOTES = [
  { left: '8%', size: 'w-2 h-2', color: 'bg-emerald-400/50', dur: '16s', delay: '0s' },
  { left: '22%', size: 'w-1.5 h-1.5', color: 'bg-sky-400/50', dur: '21s', delay: '3s' },
  { left: '38%', size: 'w-2.5 h-2.5', color: 'bg-indigo-400/40', dur: '19s', delay: '7s' },
  { left: '54%', size: 'w-2 h-2', color: 'bg-teal-300/45', dur: '23s', delay: '2s' },
  { left: '71%', size: 'w-1.5 h-1.5', color: 'bg-amber-300/45', dur: '17s', delay: '5s' },
  { left: '86%', size: 'w-2 h-2', color: 'bg-cyan-400/50', dur: '20s', delay: '9s' },
  { left: '94%', size: 'w-2.5 h-2.5', color: 'bg-emerald-300/40', dur: '18s', delay: '4s' },
];

export const AmbientSkyMotes: React.FC = () => (
  <div
    className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    aria-hidden="true"
  >
    {MOTES.map((m, i) => (
      <span
        key={i}
        className={`absolute -bottom-6 rounded-sm ${m.size} ${m.color} animate-mote`}
        style={{
          left: m.left,
          animationDuration: m.dur,
          animationDelay: m.delay,
        }}
      />
    ))}
  </div>
);
