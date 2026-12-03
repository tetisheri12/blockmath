const MUTE_KEY = 'blockmath-sound-muted-v1';

let audioCtx: AudioContext | null = null;
let muted = loadMuted();

function loadMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function isSoundMuted(): boolean {
  return muted;
}

export function setSoundMuted(next: boolean): void {
  muted = next;
  try {
    localStorage.setItem(MUTE_KEY, String(next));
  } catch {
    // ignore
  }
}

function getCtx(): AudioContext | null {
  if (muted) return null;
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.14,
  delay = 0,
  endFreq?: number
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Crisp Minecraft-style soft voxel pop */
export function playTap() {
  playTone(420, 0.055, 'triangle', 0.1, 0, 560);
}

/** Bright happy emerald chime for right answers */
export function playCorrect() {
  playTone(523.25, 0.11, 'triangle', 0.15, 0); // C5
  playTone(659.25, 0.12, 'triangle', 0.15, 0.08); // E5
  playTone(783.99, 0.2, 'triangle', 0.16, 0.16); // G5
}

/** Gentle, encouraging low wood boop for wrong tries */
export function playWrong() {
  playTone(230, 0.12, 'sine', 0.14, 0, 175);
  playTone(175, 0.16, 'sine', 0.12, 0.1, 145);
}

/** Sparkling diamond clink for store & combos */
export function playCoin() {
  playTone(987.77, 0.09, 'sine', 0.13, 0); // B5
  playTone(1318.51, 0.22, 'sine', 0.15, 0.07); // E6
}

/** Joyful 4-note level-up fanfare for quest wins & purchases */
export function playCelebrate() {
  playTone(523.25, 0.12, 'triangle', 0.15, 0); // C5
  playTone(659.25, 0.12, 'triangle', 0.15, 0.09); // E5
  playTone(783.99, 0.14, 'triangle', 0.16, 0.18); // G5
  playTone(1046.5, 0.34, 'triangle', 0.18, 0.28); // C6
}
