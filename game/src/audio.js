// Procedural WebAudio: bell tolls, splashes, reel clicks. No audio files.

let ctx = null;
let master = null;

export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  } catch { ctx = null; }
  return ctx;
}

function tone(freq, dur, type, gain, slideTo) {
  if (!ensureAudio()) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g); g.connect(master);
  osc.start(t); osc.stop(t + dur + 0.05);
}

function noiseBurst(dur, gain, lowpass) {
  if (!ensureAudio()) return;
  const t = ctx.currentTime;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = lowpass;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter); filter.connect(g); g.connect(master);
  src.start(t);
}

// A tower bell: inharmonic partials with a long decay.
export function playBellToll(big = false) {
  const base = big ? 146.8 : 196;
  tone(base, 2.6, 'sine', 0.34);
  tone(base * 2.02, 1.9, 'sine', 0.18);
  tone(base * 2.74, 1.2, 'sine', 0.1);
  tone(base * 3.76, 0.7, 'sine', 0.05);
  noiseBurst(0.08, 0.05, 3000);
}

export function playSplash(big = false) {
  noiseBurst(big ? 0.55 : 0.28, big ? 0.4 : 0.2, big ? 1400 : 2000);
  tone(big ? 220 : 330, 0.18, 'sine', 0.06, 90);
}

export function playPlip() { tone(720, 0.12, 'sine', 0.1, 240); }
export function playNibble() { tone(520, 0.07, 'triangle', 0.07, 380); }
export function playBite() { tone(880, 0.14, 'triangle', 0.16, 1320); noiseBurst(0.15, 0.12, 2400); }
export function playHook() { tone(440, 0.1, 'square', 0.05, 660); playSplash(false); }
export function playReelClick() { noiseBurst(0.03, 0.06, 4200); }
export function playLineSnap() { tone(1400, 0.16, 'sawtooth', 0.12, 180); noiseBurst(0.12, 0.14, 3500); }
export function playCatchChime(rare = false) {
  tone(659, 0.35, 'sine', 0.14);
  setTimeout(() => tone(880, 0.4, 'sine', 0.14), 110);
  if (rare) setTimeout(() => playBellToll(true), 240);
}
export function playCoin() {
  tone(1320, 0.09, 'square', 0.05);
  setTimeout(() => tone(1760, 0.16, 'square', 0.05), 70);
}
export function playCastWhoosh() { noiseBurst(0.22, 0.08, 900); }
