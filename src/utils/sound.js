/**
 * RETRO AUDIO SYNTHESIS (Web Audio API)
 * ---------------------------------------------------------------
 * Semua efek 8-bit dihasilkan dari osilator browser, tanpa file MP3.
 * AudioContext dibuat tertunda agar sesuai kebijakan autoplay browser.
 */

let audioCtx = null;
let enabled = true;

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, type, duration, gainValue = 0.08) {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(gainValue, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function playHover() {
  playTone(520, 'square', 0.05, 0.05);
}

export function playClick() {
  playTone(660, 'square', 0.07, 0.08);
  setTimeout(() => playTone(880, 'square', 0.1, 0.07), 60);
}

export function playToggle() {
  playTone(440, 'square', 0.06, 0.07);
  setTimeout(() => playTone(660, 'square', 0.09, 0.07), 55);
}

export function isSfxEnabled() {
  return enabled;
}

export function setSfxEnabled(value) {
  enabled = Boolean(value);
  if (enabled) playClick();
  return enabled;
}