// Generates every sound effect and music loop for the series, purely from maths.
// No samples, no stock audio. Usage:  npm run sfx
// Output: public/sfx/*.wav, public/music/*.wav and src/generated/audio-library.json (durations).
import fs from 'node:fs';
import path from 'node:path';
import {writeWav, SR} from './lib/wav.mjs';

// ---------- deterministic randomness (same files every run) ----------
let seed = 1234567;
const rnd = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const noise = () => rnd() * 2 - 1;

// ---------- building blocks ----------
const buf = (sec) => new Float32Array(Math.ceil(sec * SR));
const TAU = Math.PI * 2;
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

/** One-pole low-pass, in place. cutoff can be a function of time (s). */
function lowpass(x, cutoff) {
  let y = 0;
  for (let i = 0; i < x.length; i++) {
    const fc = typeof cutoff === 'function' ? cutoff(i / SR) : cutoff;
    const a = 1 - Math.exp((-TAU * fc) / SR);
    y += a * (x[i] - y);
    x[i] = y;
  }
  return x;
}
function highpass(x, cutoff) {
  const lp = lowpass(Float32Array.from(x), cutoff);
  for (let i = 0; i < x.length; i++) x[i] -= lp[i];
  return x;
}
/** Resonant band-pass (state variable filter). */
function bandpass(x, freq, q = 4) {
  let low = 0;
  let band = 0;
  for (let i = 0; i < x.length; i++) {
    const f = typeof freq === 'function' ? freq(i / SR) : freq;
    const F = 2 * Math.sin((Math.PI * Math.min(f, SR / 6)) / SR);
    const high = x[i] - low - band / q;
    band += F * high;
    low += F * band;
    x[i] = band;
  }
  return x;
}
/** Oscillator with a frequency function, returns array. */
function osc(sec, freq, shape = 'sine', amp = 1) {
  const out = buf(sec);
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const f = typeof freq === 'function' ? freq(t) : freq;
    ph += f / SR;
    const p = ph % 1;
    let v;
    if (shape === 'sine') v = Math.sin(TAU * p);
    else if (shape === 'tri') v = 1 - 4 * Math.abs(p - 0.5);
    else if (shape === 'saw') v = 2 * p - 1;
    else v = p < 0.5 ? 1 : -1; // square
    out[i] = v * (typeof amp === 'function' ? amp(t) : amp);
  }
  return out;
}
const noiseBuf = (sec) => buf(sec).map(() => noise());
function env(x, fn) {
  for (let i = 0; i < x.length; i++) x[i] *= fn(i / SR, x.length / SR);
  return x;
}
const expDecay = (k) => (t) => Math.exp(-t * k);
const adsr = (a, d, s, r) => (t, len) => {
  if (t < a) return t / a;
  if (t < a + d) return 1 - ((t - a) / d) * (1 - s);
  if (t > len - r) return s * Math.max(0, (len - t) / r);
  return s;
};
function mix(target, src, at = 0, gain = 1) {
  const o = Math.floor(at * SR);
  for (let i = 0; i < src.length && o + i < target.length; i++) if (o + i >= 0) target[o + i] += src[i] * gain;
  return target;
}
function normalize(x, peak = 0.89) {
  let m = 0;
  for (const v of x) m = Math.max(m, Math.abs(v));
  if (m > 0) for (let i = 0; i < x.length; i++) x[i] *= peak / m;
  return x;
}
/** gentle tanh saturation for warmth */
const warm = (x, drive = 1.5) => x.map((v) => Math.tanh(v * drive) / Math.tanh(drive));
/** Short fades so nothing clicks */
function fades(x, a = 0.003, r = 0.01) {
  const A = Math.floor(a * SR);
  const R = Math.floor(r * SR);
  for (let i = 0; i < A && i < x.length; i++) x[i] *= i / A;
  for (let i = 0; i < R && i < x.length; i++) x[x.length - 1 - i] *= i / R;
  return x;
}
/** Simple feedback-delay reverb (Schroeder-ish), returns new buffer with tail. */
function reverb(x, wet = 0.25, size = 1) {
  const tail = 1.2 * size;
  const out = new Float32Array(x.length + Math.floor(tail * SR));
  out.set(x);
  const combs = [1557, 1617, 1491, 1422].map((d) => Math.floor(d * size));
  const wetBuf = new Float32Array(out.length);
  for (const d of combs) {
    const line = new Float32Array(out.length);
    for (let i = 0; i < out.length; i++) {
      const fb = i >= d ? line[i - d] * 0.78 : 0;
      line[i] = (i < x.length ? x[i] : 0) + fb;
      wetBuf[i] += line[i] * 0.25;
    }
  }
  lowpass(wetBuf, 5000);
  for (let i = 0; i < out.length; i++) out[i] = out[i] * (1 - wet) + wetBuf[i] * wet;
  return out;
}
/** Karplus-Strong plucked string – lovely ukulele/pizzicato tones. */
function pluck(freq, sec, bright = 0.5, decay = 0.996) {
  const out = buf(sec);
  const N = Math.max(2, Math.round(SR / freq));
  const ring = new Float32Array(N).map(() => noise());
  lowpass(ring, 1500 + bright * 6000);
  let idx = 0;
  for (let i = 0; i < out.length; i++) {
    const a = ring[idx];
    const b = ring[(idx + 1) % N];
    ring[idx] = (a + b) * 0.5 * decay;
    out[i] = a;
    idx = (idx + 1) % N;
  }
  return fades(out, 0.001, 0.02);
}

// ---------- SOUND EFFECTS ----------
const sfx = {};

sfx.pop = () => env(osc(0.12, (t) => 900 * Math.exp(-t * 30) + 180), expDecay(35));
sfx.boing = () =>
  env(osc(0.8, (t) => 180 + 140 * Math.sin(TAU * 9 * t) * Math.exp(-t * 3) + 120 * t, 'tri'), expDecay(5));
sfx.whoosh = () => {
  const x = noiseBuf(0.55);
  bandpass(x, (t) => 400 + 2600 * Math.sin((Math.PI * t) / 0.55), 2.2);
  return env(x, (t, l) => Math.sin((Math.PI * t) / l) ** 2);
};
sfx.swish = () => {
  const x = noiseBuf(0.22);
  bandpass(x, (t) => 1500 + 6000 * (t / 0.22), 3);
  return env(x, (t, l) => Math.sin((Math.PI * t) / l));
};
sfx.thud = () => {
  const body = env(osc(0.35, (t) => 95 * Math.exp(-t * 6) + 38), expDecay(10));
  const hit = lowpass(env(noiseBuf(0.05), expDecay(80)), 900);
  return mix(body, hit, 0, 0.8);
};
sfx.bonk = () => {
  const x = env(osc(0.3, (t) => 520 * Math.exp(-t * 4) + 300, 'tri'), expDecay(14));
  return mix(x, env(osc(0.3, 1240), expDecay(25)), 0, 0.3);
};
sfx.ding = () => {
  const x = buf(1.6);
  [
    [1320, 1, 2.5],
    [2640, 0.4, 4],
    [3960, 0.2, 6],
    [1980, 0.15, 3],
  ].forEach(([f, a, k]) => mix(x, env(osc(1.6, f), expDecay(k)), 0, a));
  return x;
};
sfx.footstep = () => lowpass(env(noiseBuf(0.07), expDecay(60)), 700);
sfx.click = () => highpass(env(noiseBuf(0.012), expDecay(400)), 2000);
sfx.splat = () => {
  const x = lowpass(env(noiseBuf(0.4), expDecay(9)), (t) => 3000 * Math.exp(-t * 6) + 200);
  return mix(x, env(osc(0.25, (t) => 220 * Math.exp(-t * 9) + 50), expDecay(14)), 0, 0.7);
};
sfx.sparkle = () => {
  const x = buf(1.3);
  [0, 0.07, 0.13, 0.22, 0.3, 0.41, 0.5].forEach((t, i) =>
    mix(x, env(osc(0.6, midi(96 + [0, 4, 7, 12, 7, 11, 14][i])), expDecay(9)), t, 0.4),
  );
  return x;
};
sfx.slideUp = () => env(osc(0.7, (t) => 300 * Math.pow(4, t / 0.7) * (1 + 0.01 * Math.sin(TAU * 6 * t)), 'sine'), adsr(0.03, 0.1, 0.9, 0.08));
sfx.slideDown = () => env(osc(0.7, (t) => 1200 * Math.pow(0.25, t / 0.7) * (1 + 0.01 * Math.sin(TAU * 6 * t)), 'sine'), adsr(0.03, 0.1, 0.9, 0.08));
sfx.scratch = () => {
  const x = noiseBuf(0.45);
  bandpass(x, (t) => 600 + 1800 * Math.abs(Math.sin(TAU * 4.5 * t)), 3);
  return env(x, adsr(0.01, 0.05, 0.8, 0.1));
};
sfx.crickets = () => {
  const x = buf(4);
  for (let c = 0; c < 9; c++) {
    const at = c * 0.45 + (c % 3) * 0.05;
    for (let p = 0; p < 3; p++) mix(x, env(osc(0.04, 4600 + (c % 2) * 300), adsr(0.005, 0.01, 0.7, 0.02)), at + p * 0.055, 0.25);
  }
  return x;
};
sfx.drumroll = () => {
  const x = buf(2.2);
  for (let t = 0; t < 1.7; t += 0.035) mix(x, highpass(env(noiseBuf(0.08), expDecay(50)), 400), t, 0.25 + 0.5 * (t / 1.7));
  mix(x, env(highpass(noiseBuf(1.4), 3000), expDecay(3)), 1.72, 0.8); // cymbal
  mix(x, env(osc(0.4, (t) => 120 * Math.exp(-t * 8) + 45), expDecay(9)), 1.72, 1); // kick
  return x;
};
sfx.tada = () => {
  const x = buf(1.8);
  [60, 64, 67, 72].forEach((n) => {
    mix(x, env(osc(0.18, midi(n + 12), 'saw'), adsr(0.01, 0.05, 0.6, 0.05)), 0, 0.15);
    mix(x, env(osc(1.6, midi(n + 12), 'saw'), adsr(0.02, 0.3, 0.6, 0.6)), 0.22, 0.15);
  });
  lowpass(x, 3500);
  return x;
};
sfx.sadTrombone = () => {
  const x = buf(2.6);
  [
    [0, 0.45, 58],
    [0.5, 0.45, 57],
    [1.0, 0.45, 56],
    [1.5, 1.0, 55],
  ].forEach(([at, len, n], i) => {
    const tone = osc(len, (t) => midi(n) * (1 + (i === 3 ? 0.03 * Math.sin(TAU * 5 * t) : 0)), 'saw');
    mix(x, env(lowpass(tone, (t) => 500 + 900 * Math.sin((Math.PI * t) / len)), adsr(0.04, 0.1, 0.8, 0.12)), at, 0.5);
  });
  return x;
};
sfx.gulp = () => env(osc(0.25, (t) => 300 + 500 * Math.sin((Math.PI * t) / 0.25), 'sine'), (t, l) => Math.sin((Math.PI * t) / l));
sfx.honk = () => {
  const x = mix(osc(0.5, 415, 'saw'), osc(0.5, 523, 'saw'), 0, 1);
  return env(lowpass(x, 1800), adsr(0.02, 0.05, 0.8, 0.08));
};
sfx.knock = () => {
  const x = buf(0.9);
  [0, 0.22, 0.44].forEach((t) => mix(x, lowpass(env(mix(noiseBuf(0.1), osc(0.1, 180), 0, 0.7), expDecay(55)), 1200), t, 1));
  return x;
};
sfx.creak = () => {
  const x = buf(1.2);
  for (let t = 0; t < 1.1; t += 0.012 + 0.01 * Math.sin(t * 9) ** 2) mix(x, bandpass(env(noiseBuf(0.02), expDecay(300)), 900 + 500 * Math.sin(t * 3), 8), t, 0.7);
  return x;
};
sfx.phoneRing = () => {
  const x = buf(2.2);
  for (const start of [0, 1.1]) {
    const r = osc(0.8, (t) => (Math.floor(t * 20) % 2 ? 1400 : 1700), 'square');
    mix(x, lowpass(env(r, adsr(0.01, 0.05, 0.8, 0.02)), 4000), start, 0.25);
  }
  return x;
};
sfx.typing = () => {
  const x = buf(1.5);
  for (let t = 0; t < 1.4; t += 0.06 + rnd() * 0.07) mix(x, bandpass(env(noiseBuf(0.03), expDecay(180)), 2500 + rnd() * 1500, 2), t, 0.6);
  return x;
};
sfx.sting = () => {
  const x = buf(2);
  [36, 37, 43, 48].forEach((n) => mix(x, env(osc(2, midi(n), 'saw'), adsr(0.01, 0.3, 0.5, 1.2)), 0, 0.2));
  return lowpass(x, (t) => 2500 * Math.exp(-t * 1.5) + 300);
};
sfx.zap = () => env(osc(0.3, (t) => 1800 * Math.exp(-t * 14) + 200, 'square'), expDecay(10));
sfx.squeak = () => env(osc(0.18, (t) => 1800 + 900 * Math.sin((Math.PI * t) / 0.18), 'sine'), (t, l) => Math.sin((Math.PI * t) / l));
sfx.rumble = () => lowpass(env(noiseBuf(2.5), adsr(0.4, 0.4, 0.7, 0.8)), 160);
sfx.splash = () => {
  const x = env(noiseBuf(1.1), expDecay(4));
  bandpass(x, (t) => 2500 * Math.exp(-t * 2) + 600, 1.5);
  for (let t = 0.1; t < 0.8; t += 0.05 + rnd() * 0.06) mix(x, env(osc(0.05, 900 + rnd() * 1500), expDecay(60)), t, 0.25);
  return x;
};
sfx.heartbeat = () => {
  const x = buf(1);
  [0, 0.22].forEach((t, i) => mix(x, env(osc(0.18, (tt) => 70 * Math.exp(-tt * 6) + 40), expDecay(20)), t, i ? 0.7 : 1));
  return x;
};
sfx.gasp = () => {
  const x = noiseBuf(0.4);
  bandpass(x, (t) => 1400 + 1200 * (t / 0.4), 2.5);
  return env(x, adsr(0.05, 0.1, 0.6, 0.15));
};

// ---------- MUSIC (little sequencer) ----------
// Each track is a seamless loop. Drums + bass + chords + melody, mixed and slightly reverbed.
function drumKit() {
  return {
    kick: () => env(osc(0.35, (t) => 110 * Math.exp(-t * 20) + 45), expDecay(9)),
    snare: () => mix(highpass(env(noiseBuf(0.2), expDecay(22)), 900), env(osc(0.12, 190, 'tri'), expDecay(30)), 0, 0.5),
    hat: () => highpass(env(noiseBuf(0.05), expDecay(90)), 6000),
    shaker: () => highpass(env(noiseBuf(0.08), (t, l) => Math.sin((Math.PI * t) / l)), 5000),
  };
}
/**
 * spec: {bpm, bars, beatsPerBar, parts:[{fn(beatTime)->buffer, pattern:[[beat, arg, gain]] }]}
 * pattern beats are counted from loop start.
 */
function sequence({bpm, bars, beatsPerBar = 4}, events, opts = {}) {
  const beat = 60 / bpm;
  const len = bars * beatsPerBar * beat;
  const out = buf(len + 3); // extra room for tails, folded back for seamless loop
  for (const [b, make, gain] of events) mix(out, make(beat), b * beat, gain);
  let full = opts.reverb ? reverb(out, opts.reverb, 1.1) : out;
  const loop = buf(len);
  for (let i = 0; i < full.length; i++) loop[i % loop.length] += full[i];
  return normalize(warm(loop, 1.2), 0.7);
}
const chordsFrom = (prog, beatsEach, voicing) => prog.flatMap((root, i) => voicing.map((iv) => [i * beatsEach, root + iv]));

const music = {};

// Bright, bouncy series theme – ukulele plucks, bass, claps.
music.theme = () => {
  const ev = [];
  const k = drumKit();
  const prog = [60, 57, 53, 55, 60, 57, 53, 55]; // C Am F G
  prog.forEach((root, bar) => {
    const notes = [0, 4, 7, 12].map((iv) => root + (iv === 4 && [57].includes(root) ? 3 : iv));
    const minor = root === 57;
    const chord = [0, minor ? 3 : 4, 7, 12].map((i) => root + i);
    [0, 0.5, 1.5, 2, 2.5, 3.5].forEach((b, j) => ev.push([bar * 4 + b, () => pluck(midi(chord[j % 4]), 0.6, 0.6), 0.22]));
    ev.push([bar * 4, () => env(osc(0.5, midi(root - 24), 'tri'), adsr(0.01, 0.1, 0.7, 0.1)), 0.5]);
    ev.push([bar * 4 + 2, () => env(osc(0.5, midi(root - 17), 'tri'), adsr(0.01, 0.1, 0.7, 0.1)), 0.45]);
    [0, 2].forEach((b) => ev.push([bar * 4 + b, k.kick, 0.6]));
    [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.3]));
    [0.5, 1.5, 2.5, 3.5].forEach((b) => ev.push([bar * 4 + b, k.shaker, 0.12]));
  });
  const mel = [72, 74, 76, 79, 76, 74, 72, null, 69, 72, 74, 72, 71, 67, null, null];
  for (let r = 0; r < 2; r++)
    mel.forEach((n, i) => n && ev.push([r * 16 + i * 2, (b) => env(osc(b * 1.8, (t) => midi(n) * (1 + 0.004 * Math.sin(TAU * 5 * t)), 'tri'), adsr(0.02, 0.2, 0.5, 0.2)), 0.16]));
  return sequence({bpm: 112, bars: 8}, ev, {reverb: 0.18});
};

// Sneaky / curious – pizzicato minor walk, tiptoe vibe.
music.curious = () => {
  const ev = [];
  const walk = [57, 60, 64, 60, 56, 59, 64, 59, 53, 57, 60, 57, 52, 56, 59, 62];
  for (let r = 0; r < 2; r++)
    walk.forEach((n, i) => {
      ev.push([r * 16 + i, () => pluck(midi(n - 12), 0.5, 0.3, 0.99), 0.4]);
      if (i % 2 === 1) ev.push([r * 16 + i + 0.5, () => pluck(midi(n), 0.3, 0.7, 0.98), 0.18]);
    });
  [0, 4, 8, 12, 16, 20, 24, 28].forEach((b) => ev.push([b, () => env(osc(0.3, 55, 'sine'), expDecay(8)), 0.4]));
  const bell = [76, null, 75, null, 76, null, 71, null];
  bell.forEach((n, i) => n && ev.push([16 + i * 2, () => env(osc(1.2, midi(n)), expDecay(4)), 0.08]));
  return sequence({bpm: 96, bars: 8}, ev, {reverb: 0.22});
};

// Chase – fast, driving bass and drums.
music.chase = () => {
  const ev = [];
  const k = drumKit();
  const roots = [50, 50, 53, 48, 50, 50, 55, 52];
  roots.forEach((root, bar) => {
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(lowpass(osc(0.2, midi(root - 12 + (s === 6 ? 12 : 0)), 'saw'), 900), adsr(0.005, 0.05, 0.6, 0.05)), 0.35]);
    [0, 1, 2, 3].forEach((b) => ev.push([bar * 4 + b, k.kick, 0.55]));
    [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.4]));
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5 + 0.25, k.hat, 0.12]);
    if (bar % 2 === 1) [74, 72, 69, 67].forEach((n, i) => ev.push([bar * 4 + i * 0.5 + 2, () => env(osc(0.22, midi(n), 'square'), adsr(0.005, 0.05, 0.5, 0.05)), 0.07]));
  });
  return sequence({bpm: 152, bars: 8}, ev, {reverb: 0.1});
};

// Tender – slow arpeggios and soft pad.
music.tender = () => {
  const ev = [];
  const prog = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]];
  for (let r = 0; r < 2; r++)
    prog.forEach((ch, bi) => {
      const bar = r * 4 + bi;
      ch.forEach((n) => ev.push([bar * 4, (b) => env(osc(b * 4, midi(n), 'tri'), adsr(0.8, 0.5, 0.6, 1.2)), 0.05]));
      [0, 1, 2, 3, 2, 1, 0, 3].forEach((ix, j) => ev.push([bar * 4 + j * 0.5, () => env(osc(1.2, midi(ch[ix] + 12)), expDecay(3.5)), 0.1]));
      ev.push([bar * 4, (b) => env(osc(b * 4, midi(ch[0] - 24), 'sine'), adsr(0.3, 0.5, 0.7, 0.8)), 0.25]);
    });
  return sequence({bpm: 72, bars: 8}, ev, {reverb: 0.35});
};

// Tension – drone, heartbeat pulse, dissonant swells.
music.tension = () => {
  const ev = [];
  for (let bar = 0; bar < 8; bar++) {
    ev.push([bar * 4, (b) => lowpass(env(mix(osc(b * 4, midi(38), 'saw'), osc(b * 4, midi(38) * 1.006, 'saw')), adsr(1, 0.5, 0.8, 1)), 400), 0.25]);
    ev.push([bar * 4, sfx.heartbeat, 0.45]);
    ev.push([bar * 4 + 2, sfx.heartbeat, 0.35]);
    if (bar % 2) ev.push([bar * 4 + 1, (b) => env(osc(b * 3, midi(75), 'sine'), adsr(1.2, 0.5, 0.4, 1)), 0.05]);
  }
  return sequence({bpm: 80, bars: 8}, ev, {reverb: 0.3});
};

// Silly – oompah tuba + bouncy clarinet-ish square, for slapstick.
music.silly = () => {
  const ev = [];
  const k = drumKit();
  const roots = [55, 50, 55, 50, 48, 50, 55, 50];
  roots.forEach((root, bar) => {
    ev.push([bar * 4, () => env(lowpass(osc(0.35, midi(root - 24), 'saw'), 500), adsr(0.01, 0.1, 0.7, 0.08)), 0.6]);
    ev.push([bar * 4 + 2, () => env(lowpass(osc(0.35, midi(root - 17), 'saw'), 500), adsr(0.01, 0.1, 0.7, 0.08)), 0.5]);
    [1, 3].forEach((b) => ev.push([bar * 4 + b, () => mix(pluck(midi(root), 0.3, 0.8), pluck(midi(root + 4), 0.3, 0.8)), 0.2]));
    [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.15]));
  });
  const mel = [67, 71, 74, 71, 72, 69, 66, 69, 67, 71, 74, 79, 76, 72, 74, null];
  for (let r = 0; r < 2; r++) mel.forEach((n, i) => n && ev.push([r * 16 + i, () => env(lowpass(osc(0.45, midi(n), 'square'), 2200), adsr(0.02, 0.1, 0.6, 0.08)), 0.09]));
  return sequence({bpm: 126, bars: 8}, ev, {reverb: 0.12});
};

// ---------- ZOMBIE & ACTION SFX (added ep01) ----------
/** Formant "voice": glottal pulse through two vowel formants – used for groans and roars. */
function voice(sec, pitch, f1, f2, opts = {}) {
  const src = osc(sec, pitch, 'saw');
  const breath = noiseBuf(sec).map((v) => v * (opts.breath ?? 0.25));
  for (let i = 0; i < src.length; i++) src[i] = src[i] * 0.8 + breath[i];
  const a = bandpass(Float32Array.from(src), f1, 5);
  const b = bandpass(Float32Array.from(src), f2, 6);
  const out = buf(sec);
  for (let i = 0; i < out.length; i++) out[i] = a[i] + b[i] * 0.6 + src[i] * 0.05;
  return warm(lowpass(out, opts.lp ?? 2600), 2.2);
}
const groan = (len, base, f1, f2, wob) => () =>
  env(voice(len, (t) => base * (1 + 0.18 * Math.sin((Math.PI * t) / len) - 0.12 * (t / len)) * (1 + 0.03 * Math.sin(TAU * wob * t)) * (1 + 0.04 * noise()), (t) => f1 + 120 * Math.sin((Math.PI * t) / len), f2), adsr(0.15, 0.3, 0.8, 0.45));
sfx.groan1 = groan(1.6, 95, 620, 1080, 5.5);
sfx.groan2 = groan(1.9, 82, 700, 1150, 4);
sfx.groan3 = groan(1.3, 120, 520, 900, 7);
sfx.groanCrowd = () => {
  const x = buf(4.5);
  for (let i = 0; i < 9; i++) mix(x, groan(1.4 + rnd() * 1.2, 70 + rnd() * 60, 500 + rnd() * 250, 900 + rnd() * 400, 3 + rnd() * 5)(), rnd() * 2.4, 0.5);
  return lowpass(x, 2000);
};
sfx.roar = () => {
  const len = 2.6;
  const v = voice(len, (t) => 55 * (1 + 0.3 * Math.sin((Math.PI * t) / len)) * (1 + 0.08 * Math.sin(TAU * 13 * t)), 450, 800, {breath: 0.7, lp: 1800});
  const sub = osc(len, (t) => 38 + 10 * Math.sin((Math.PI * t) / len));
  return env(mix(v, sub, 0, 0.6), adsr(0.25, 0.4, 0.85, 0.8));
};
sfx.explosion = () => {
  const x = lowpass(env(noiseBuf(3.2), (t) => (t < 0.02 ? t / 0.02 : Math.exp(-t * 1.6))), (t) => 4000 * Math.exp(-t * 2.5) + 120);
  mix(x, env(osc(1.2, (t) => 70 * Math.exp(-t * 3) + 28), expDecay(2.5)), 0, 1.4);
  for (let t = 0.2; t < 2.4; t += 0.04 + rnd() * 0.12) mix(x, highpass(env(noiseBuf(0.03), expDecay(120)), 1500), t, 0.3 * Math.exp(-t));
  return warm(x, 2.5);
};
sfx.punch = () => mix(lowpass(env(noiseBuf(0.15), expDecay(40)), 2500), env(osc(0.2, (t) => 160 * Math.exp(-t * 18) + 60), expDecay(16)), 0, 1);
sfx.flame = () => {
  const x = noiseBuf(2.2);
  lowpass(x, (t) => 600 + 1800 * Math.sin((Math.PI * t) / 2.2));
  for (let t = 0; t < 2; t += 0.03 + rnd() * 0.06) mix(x, highpass(env(noiseBuf(0.02), expDecay(150)), 2000), t, 0.3);
  return env(x, adsr(0.15, 0.3, 0.8, 0.6));
};
sfx.squelch = () => {
  const x = noiseBuf(0.6);
  bandpass(x, (t) => 300 + 500 * Math.abs(Math.sin(TAU * 3 * t)), 6);
  return mix(env(x, adsr(0.02, 0.1, 0.6, 0.2)), env(osc(0.5, (t) => 120 + 80 * Math.sin(TAU * 6 * t)), expDecay(5)), 0, 0.6);
};
sfx.bite = () => {
  const x = buf(0.4);
  [0, 0.06, 0.11].forEach((t) => mix(x, bandpass(env(noiseBuf(0.06), expDecay(70)), 1800, 1.5), t, 1));
  return x;
};
sfx.rcCar = () => env(lowpass(osc(2.2, (t) => 140 + 30 * Math.sin(TAU * 3 * t), 'saw'), 1600), adsr(0.1, 0.2, 0.8, 0.3));
sfx.static = () => env(highpass(noiseBuf(1.4), 800), adsr(0.01, 0.1, 0.7, 0.2));
sfx.buzz = () => {
  const x = buf(2);
  [120, 240, 360, 480].forEach((f, i) => mix(x, osc(2, f, 'square'), 0, 0.12 / (i + 1)));
  for (let t = 0; t < 2; t += 0.15 + rnd() * 0.3) mix(x, highpass(env(noiseBuf(0.05), expDecay(80)), 3000), t, 0.4);
  return lowpass(x, 3000);
};
sfx.alarm = () => {
  const x = buf(2.6);
  for (let i = 0; i < 4; i++) mix(x, env(lowpass(osc(0.6, (t) => 600 + 300 * (t / 0.6), 'saw'), 2500), adsr(0.02, 0.1, 0.8, 0.1)), i * 0.65, 0.4);
  return x;
};
sfx.riser = () => {
  const len = 2.2;
  const x = noiseBuf(len);
  bandpass(x, (t) => 300 + 4000 * (t / len) ** 2, 3);
  return env(mix(x, osc(len, (t) => 150 * Math.pow(6, t / len), 'saw'), 0, 0.12), (t) => (t / len) ** 2);
};
sfx.gameOver = () => {
  const x = buf(1.6);
  [67, 64, 60, 55, 48].forEach((n, i) => mix(x, env(osc(0.3, midi(n), 'square'), adsr(0.005, 0.05, 0.7, 0.05)), i * 0.22, 0.4));
  return x;
};
sfx.pew = () => env(osc(0.25, (t) => 1600 * Math.exp(-t * 12) + 300, 'square'), expDecay(12));
sfx.beep = () => env(osc(0.18, 1046), adsr(0.005, 0.02, 0.8, 0.03));
sfx.rumbleBig = () => lowpass(env(mix(noiseBuf(3.5), osc(3.5, (t) => 32 + 6 * Math.sin(t * 5)), 0, 0.8), adsr(0.6, 0.5, 0.8, 1.2)), 220);
sfx.slam = () => mix(sfx.thud(), lowpass(env(noiseBuf(0.25), expDecay(25)), 1800), 0, 0.6);
sfx.crunch = () => {
  const x = buf(0.7);
  for (let t = 0; t < 0.55; t += 0.025 + rnd() * 0.03) mix(x, bandpass(env(noiseBuf(0.03), expDecay(140)), 1200 + rnd() * 2500, 2), t, 0.6);
  return x;
};

// ---------- ep01 MUSIC ----------
// Funny orchestral: pizzicato strings, bassoon-ish reed, glockenspiel, oom-pah.
const reed = (n, len) => env(lowpass(mix(osc(len, (t) => midi(n) * (1 + 0.006 * Math.sin(TAU * 5.5 * t)), 'square'), osc(len, midi(n) * 2, 'saw'), 0, 0.3), 1300), adsr(0.04, 0.1, 0.75, 0.08));
const glock = (n) => env(mix(osc(1.2, midi(n)), osc(1.2, midi(n) * 2.76), 0, 0.25), expDecay(4));
music.orchestral = () => {
  const ev = [];
  const roots = [48, 53, 55, 48, 45, 50, 55, 48];
  roots.forEach((r, bar) => {
    ev.push([bar * 4, () => pluck(midi(r - 12), 0.5, 0.25, 0.995), 0.5]);
    ev.push([bar * 4 + 2, () => pluck(midi(r - 5), 0.5, 0.25, 0.995), 0.45]);
    [1, 3].forEach((b) => ev.push([bar * 4 + b, () => mix(mix(pluck(midi(r + 4), 0.3, 0.4), pluck(midi(r + 7), 0.3, 0.4)), pluck(midi(r + 12), 0.3, 0.4)), 0.18]));
  });
  const mel = [[0, 64, 1], [1, 65, 0.5], [1.5, 67, 0.5], [2, 72, 1.5], [4, 71, 0.5], [4.5, 69, 0.5], [5, 67, 1], [6, 65, 2], [8, 64, 0.5], [8.5, 62, 0.5], [9, 60, 1], [10, 62, 0.5], [10.5, 64, 0.5], [11, 65, 1], [12, 67, 3], [16, 69, 1], [17, 67, 0.5], [17.5, 65, 0.5], [18, 64, 2], [20, 62, 1], [21, 64, 0.5], [21.5, 65, 0.5], [22, 67, 2], [24, 72, 0.5], [24.5, 71, 0.5], [25, 69, 0.5], [25.5, 67, 0.5], [26, 65, 1], [27, 64, 1], [28, 60, 3]];
  mel.forEach(([b, n, d]) => ev.push([b, (beat) => reed(n - 12, d * beat * 0.95), 0.22]));
  [3, 7, 11, 15, 19, 23, 27, 31].forEach((b, i) => ev.push([b + 0.5, () => glock(84 + [0, 4, 7, 4, 2, 5, 7, 12][i]), 0.1]));
  return sequence({bpm: 112, bars: 8}, ev, {reverb: 0.25});
};
// Dramatic action: string ostinato, brass stabs, taiko.
music.action = () => {
  const ev = [];
  const k = drumKit();
  const roots = [45, 45, 41, 43, 45, 45, 48, 44];
  const taiko = () => mix(env(osc(0.6, (t) => 90 * Math.exp(-t * 6) + 50), expDecay(6)), lowpass(env(noiseBuf(0.1), expDecay(40)), 600), 0, 0.5);
  roots.forEach((r, bar) => {
    for (let s = 0; s < 16; s++) {
      const n = r + (s % 4 === 2 ? 7 : s % 4 === 3 ? 12 : 0);
      ev.push([bar * 4 + s * 0.25, () => env(lowpass(mix(osc(0.14, midi(n - 12), 'saw'), osc(0.14, midi(n - 12) * 1.004, 'saw')), 1400), adsr(0.005, 0.04, 0.5, 0.03)), 0.2]);
    }
    [0, 1.5, 3].forEach((b) => ev.push([bar * 4 + b, taiko, 0.55]));
    ev.push([bar * 4 + 2, k.snare, 0.25]);
    if (bar % 2 === 1)
      [[0, r + 12], [0.75, r + 15], [1.5, r + 19]].forEach(([b, n]) =>
        ev.push([bar * 4 + 2 + b, () => env(lowpass(mix(mix(osc(0.5, midi(n), 'saw'), osc(0.5, midi(n) * 1.006, 'saw')), osc(0.5, midi(n + 7), 'saw'), 0, 0.5), (t) => 3500 * Math.exp(-t * 5) + 600), adsr(0.01, 0.15, 0.5, 0.1)), 0.14]),
      );
    if (bar === 7) ev.push([bar * 4, sfx.riser, 0.25]);
  });
  return sequence({bpm: 140, bars: 8}, ev, {reverb: 0.15});
};
// Eerie lab: drone + theremin + bubbly plinks.
music.lab = () => {
  const ev = [];
  for (let bar = 0; bar < 8; bar++) {
    ev.push([bar * 4, (b) => lowpass(env(mix(osc(b * 4, midi(33), 'saw'), osc(b * 4, midi(40) * 1.003, 'saw'), 0, 0.6), adsr(1, 0.5, 0.8, 1)), 500), 0.22]);
    const th = [76, 75, 79, 74, 76, 72, 71, 75][bar];
    ev.push([bar * 4 + 1, (b) => env(osc(b * 2.5, (t) => midi(th) * (1 + 0.012 * Math.sin(TAU * 6 * t)) * (t < 0.3 ? 0.97 + 0.1 * t : 1)), adsr(0.4, 0.3, 0.7, 0.6)), 0.08]);
    for (let p = 0; p < 3; p++) ev.push([bar * 4 + rnd() * 4, () => env(osc(0.3, (t) => 600 + 900 * t + rnd() * 400), expDecay(14)), 0.05]);
  }
  return sequence({bpm: 70, bars: 8}, ev, {reverb: 0.4});
};
// Victory fanfare loop: brass chords + timpani.
music.victory = () => {
  const ev = [];
  const brass = (n, len) => env(lowpass(mix(osc(len, midi(n), 'saw'), osc(len, midi(n) * 1.005, 'saw')), (t) => 1200 + 1600 * Math.min(1, t * 6)), adsr(0.03, 0.2, 0.7, 0.15));
  const chords = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74], [72, 76, 79]];
  chords.forEach((ch, bar) => {
    ch.forEach((n) => ev.push([bar * 4, (b) => brass(n - 12, b * 1.6), 0.09]));
    ch.forEach((n) => ev.push([bar * 4 + 2, (b) => brass(n - 12, b * 1.6), 0.08]));
    ev.push([bar * 4, () => env(osc(0.8, (t) => midi(ch[0] - 24) * (1 + 0.1 * Math.exp(-t * 20))), expDecay(4)), 0.5]);
    ev.push([bar * 4 + 3.5, () => env(osc(0.4, midi(ch[0] - 24)), expDecay(8)), 0.3]);
  });
  [[0, 72], [1, 76], [1.5, 79], [2, 84], [8, 77], [9, 81], [10, 84], [16, 79], [17, 83], [18, 86], [24, 84], [26, 88], [28, 84]].forEach(([b, n]) => ev.push([b, (beat) => brass(n - 12, beat * 0.9), 0.12]));
  return sequence({bpm: 104, bars: 8}, ev, {reverb: 0.25});
};
// 8-bit chiptune for the in-game TV.
music.chiptune = () => {
  const ev = [];
  const sq = (n, len, shape = 'square') => env(osc(len, midi(n), shape), adsr(0.003, 0.03, 0.6, 0.02));
  const bass = [45, 45, 48, 43];
  for (let bar = 0; bar < 8; bar++) {
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => sq(bass[bar % 4] - 12 + (s % 2) * 12, 0.2, 'tri'), 0.3]);
    const arp = [69, 72, 76, 81];
    for (let s = 0; s < 16; s++) ev.push([bar * 4 + s * 0.25, () => sq(arp[s % 4] + (bar % 4 === 2 ? 3 : 0), 0.1), 0.06]);
  }
  return sequence({bpm: 150, bars: 8}, ev);
};
// Terrible supermarket muzak: electric piano bossa.
music.muzak = () => {
  const ev = [];
  const ep = (n, len) => {
    const out = buf(len);
    let ph = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / SR;
      ph += midi(n) / SR;
      out[i] = Math.sin(TAU * ph + 1.4 * Math.exp(-t * 6) * Math.sin(TAU * ph * 2)) * Math.exp(-t * 2.2);
    }
    return out;
  };
  const prog = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    [0, 1.5, 3].forEach((b) => ch.forEach((n) => ev.push([bar * 4 + b, () => ep(n, 1.2), 0.05])));
    ev.push([bar * 4, () => env(osc(0.8, midi(ch[0] - 24), 'sine'), expDecay(3)), 0.35]);
    ev.push([bar * 4 + 2.5, () => env(osc(0.6, midi(ch[0] - 17), 'sine'), expDecay(3)), 0.3]);
    [0.5, 1, 2, 2.5, 3.5].forEach((b) => ev.push([bar * 4 + b, () => highpass(env(noiseBuf(0.05), expDecay(80)), 5000), 0.08]));
  }
  return sequence({bpm: 100, bars: 8}, ev, {reverb: 0.2});
};

// ---------- FINN STICKS: horror SFX + score (added fs01 "DEBT.") ----------
/** Soft felt piano: a few inharmonic partials, hammer thump, slow decay. */
function piano(n, len = 3, bright = 1) {
  const f = midi(n);
  const x = buf(len);
  [[1, 1], [2.003, 0.45 * bright], [3.01, 0.2 * bright], [4.02, 0.08 * bright], [0.5, 0.06]].forEach(([m, g], i) =>
    mix(x, env(osc(len, f * m), expDecay(1.1 + i * 0.9)), 0, g),
  );
  mix(x, lowpass(env(noiseBuf(0.03), expDecay(120)), 900), 0, 0.15);
  return env(x, adsr(0.004, 0.05, 1, 0.2));
}
/** Bowed low string (cello): detuned saws, slow attack, vibrato. */
function cello(n, len, vib = 5) {
  const f = (t) => midi(n) * (1 + 0.005 * Math.sin(TAU * vib * t) * Math.min(1, t * 1.5));
  const x = mix(osc(len, f, 'saw'), osc(len, (t) => f(t) * 1.004, 'saw'), 0, 0.7);
  return env(lowpass(x, 900), adsr(Math.min(0.5, len * 0.25), 0.3, 0.85, Math.min(0.8, len * 0.3)));
}
/** Breathy whisper: noise through moving vowel formants. */
function whisper(len, seedShift = 0) {
  const x = noiseBuf(len);
  const a = bandpass(Float32Array.from(x), (t) => 900 + 500 * Math.sin(TAU * (2.3 + seedShift) * t), 6);
  const b = bandpass(Float32Array.from(x), (t) => 2300 + 700 * Math.sin(TAU * (3.1 + seedShift) * t + 1), 7);
  const out = buf(len);
  for (let i = 0; i < out.length; i++) out[i] = a[i] + b[i] * 0.7;
  // syllable-ish amplitude chops
  return env(out, (t, l) => (0.35 + 0.65 * Math.abs(Math.sin(TAU * (2.6 + seedShift) * t))) * Math.sin((Math.PI * t) / l));
}
const reversed = (x) => Float32Array.from(x).reverse();
/** Rain bed (also used inside the night music). */
function rain(len) {
  const x = highpass(lowpass(noiseBuf(len), 5000), 400);
  for (let i = 0; i < x.length; i++) x[i] *= 0.25;
  for (let d = 0; d < len * 45; d++) mix(x, env(highpass(noiseBuf(0.02), 2500), expDecay(250)), rnd() * len, 0.25 + rnd() * 0.35);
  return x;
}
const tick = () => highpass(env(mix(noiseBuf(0.03), osc(0.03, 3200, 'sine'), 0, 0.4), expDecay(260)), 1500);

// Shadow Finn's signature: a reversed dark chord swelling into a low rumble. Use it whenever he appears.
// (No whisper/noise layer – owner asked to remove the "shhhh" behind the monster after fs02.)
sfx.shadowSig = () => {
  const x = buf(3.2);
  const chord = buf(1.6);
  [33, 34, 40].forEach((n) => mix(chord, env(lowpass(osc(1.6, midi(n), 'saw'), 520), expDecay(2.2)), 0, 0.22));
  mix(x, reversed(reverb(chord, 0.6, 1.4)), 0, 0.9);
  mix(x, env(mix(osc(3.2, (t) => 38 + 4 * Math.sin(t * 3)), osc(3.2, 57, 'sine'), 0, 0.25), adsr(1.2, 0.6, 0.6, 1)), 0, 0.8);
  return x;
};
sfx.bassImpact = () => {
  const x = buf(4.5);
  mix(x, env(osc(4.5, (t) => 30 + 55 * Math.exp(-t * 7)), expDecay(0.9)), 0, 1);
  mix(x, lowpass(env(noiseBuf(1), expDecay(5)), 400), 0, 0.6);
  return reverb(x, 0.35, 1.6);
};
sfx.stinger = () => {
  const x = buf(3);
  [34, 35, 40, 46, 47].forEach((n) => mix(x, env(osc(3, (t) => midi(n) * (1 + 0.01 * Math.sin(TAU * 7 * t)), 'saw'), adsr(0.005, 0.3, 0.4, 1.8)), 0, 0.18));
  mix(x, highpass(env(noiseBuf(1.2), expDecay(3)), 3000), 0, 0.3);
  return reverb(lowpass(x, (t) => 3000 * Math.exp(-t * 1.2) + 300), 0.4, 1.4);
};
sfx.cardBeep = () => {
  const x = buf(0.45);
  mix(x, env(osc(0.12, 1975), adsr(0.003, 0.02, 0.9, 0.02)), 0, 0.7);
  mix(x, env(osc(0.18, 2637), adsr(0.003, 0.02, 0.9, 0.04)), 0.16, 0.7);
  return x;
};
sfx.notify = () => {
  const x = buf(1.2);
  [[0, 88], [0.12, 93], [0.24, 100]].forEach(([t, n]) => mix(x, env(mix(osc(0.6, midi(n)), osc(0.6, midi(n) * 2), 0, 0.2), expDecay(9)), t, 0.6));
  return reverb(x, 0.2, 0.6);
};
sfx.buzzPhone = () => {
  const x = buf(1.1);
  [0, 0.55].forEach((t) => mix(x, env(lowpass(osc(0.4, (tt) => 160 + 10 * Math.sin(TAU * 30 * tt), 'square'), 600), adsr(0.01, 0.05, 0.8, 0.05)), t, 0.6));
  return x;
};
sfx.chains = () => {
  const x = buf(2.2);
  for (let i = 0; i < 26; i++) {
    const t = Math.pow(rnd(), 0.8) * 1.9;
    const f = 2500 + rnd() * 4500;
    mix(x, env(mix(osc(0.2, f), osc(0.2, f * 1.47), 0, 0.6), expDecay(30 + rnd() * 20)), t, 0.18 + rnd() * 0.2);
  }
  mix(x, lowpass(env(noiseBuf(2.2), adsr(0.05, 0.4, 0.3, 1)), 1200), 0, 0.3);
  return reverb(x, 0.3, 1.2);
};
sfx.paper = () => {
  const x = noiseBuf(0.6);
  bandpass(x, (t) => 2500 + 2000 * Math.sin(TAU * 5 * t), 1.5);
  return env(x, (t, l) => Math.sin((Math.PI * t) / l) * (0.5 + 0.5 * Math.abs(Math.sin(TAU * 9 * t))));
};
sfx.paperSlide = () => {
  const x = noiseBuf(1.1);
  bandpass(x, (t) => 1800 + 900 * t, 1.2);
  return env(x, adsr(0.05, 0.2, 0.7, 0.3));
};
sfx.shutter = () => {
  const x = buf(1.6);
  mix(x, lowpass(env(noiseBuf(0.35), expDecay(6)), 2500), 0, 0.4);
  mix(x, sfx.slam(), 0.18, 1);
  return reverb(x, 0.45, 1.6);
};
sfx.doorRattle = () => {
  const x = buf(1.4);
  for (let i = 0; i < 7; i++) mix(x, mix(lowpass(env(noiseBuf(0.08), expDecay(50)), 1500), env(osc(0.1, 2200 + rnd() * 600), expDecay(60)), 0, 0.3), i * 0.15 + rnd() * 0.04, 0.7);
  return reverb(x, 0.2, 0.8);
};
sfx.coins = () => {
  const x = buf(1.4);
  for (let i = 0; i < 9; i++) {
    const f = 3000 + rnd() * 3000;
    mix(x, env(mix(osc(0.4, f), osc(0.4, f * 2.4), 0, 0.4), expDecay(14)), i * 0.09 + rnd() * 0.05, 0.3);
  }
  return x;
};
sfx.chomp = () => {
  const x = buf(0.8);
  mix(x, sfx.bite(), 0, 0.8);
  mix(x, lowpass(env(osc(0.6, (t) => 70 - 30 * t, 'saw'), expDecay(6)), 300), 0.05, 0.8);
  return x;
};
sfx.pencil = () => {
  const x = buf(2.4);
  for (let i = 0; i < 9; i++) mix(x, env(bandpass(noiseBuf(0.18), 3500 + rnd() * 1500, 2), (t, l) => Math.sin((Math.PI * t) / l)), i * 0.25 + rnd() * 0.05, 0.5);
  return x;
};
sfx.birds = () => {
  const x = buf(4);
  for (let i = 0; i < 7; i++) {
    const t0 = rnd() * 3.4;
    const base = 2800 + rnd() * 1600;
    for (let k = 0; k < 3; k++) mix(x, env(osc(0.09, (t) => base + 1400 * Math.sin((Math.PI * t) / 0.09)), (t, l) => Math.sin((Math.PI * t) / l)), t0 + k * 0.12, 0.25);
  }
  return reverb(x, 0.25, 0.8);
};
sfx.swell = () => {
  const x = buf(3);
  [60, 64, 67, 72, 76].forEach((n) => mix(x, env(osc(3, midi(n), 'tri'), adsr(1.6, 0.4, 0.8, 0.9)), 0, 0.15));
  return reverb(x, 0.4, 1.4);
};
sfx.shrink = () => reverb(env(osc(1.6, (t) => 400 * Math.pow(0.2, t / 1.6), 'tri'), adsr(0.02, 0.3, 0.6, 0.6)), 0.4, 1.2);
sfx.tickTock = () => {
  const x = buf(2);
  [0, 0.5, 1, 1.5].forEach((t) => mix(x, tick(), t, 0.6));
  return x;
};

// Night bedroom: rain, a clock, a bass drone that never resolves.
music.nightRain = () => {
  const len = 16;
  const x = rain(len);
  for (let t = 0; t < len; t += 1) mix(x, tick(), t, 0.25);
  mix(x, lowpass(env(mix(osc(len, (t) => midi(26) * (1 + 0.003 * Math.sin(t))), osc(len, midi(33) * 1.002, 'saw'), 0, 0.25), adsr(3, 1, 0.9, 3)), 220), 0, 0.5);
  const loop = buf(len);
  for (let i = 0; i < x.length; i++) loop[i % loop.length] += x[i];
  return normalize(loop, 0.6);
};
// Flashback: warm piano with a minor note that doesn't belong.
music.warmPiano = () => {
  const ev = [];
  const prog = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 4), 0.35]);
    [0, 1, 2, 3].forEach((i) => ev.push([bar * 4 + i * 0.75 + (i > 1 ? 0.5 : 0), () => piano(ch[i] + 12, 2.5, 0.8), 0.16]));
    if (bar === 3 || bar === 7) ev.push([bar * 4 + 3, () => piano(ch[0] + 13, 3, 0.5), 0.12]); // the wrong note
  }
  ev.push([0, (b) => lowpass(env(osc(b * 32, midi(36), 'saw'), adsr(4, 1, 0.6, 4)), 200), 0.1]);
  return sequence({bpm: 84, bars: 8}, ev, {reverb: 0.4});
};
// Shopping montage: glossy, rhythmic, accelerating pulse.
music.shopping = () => {
  const ev = [];
  const k = drumKit();
  const prog = [57, 57, 53, 55, 57, 57, 53, 52];
  prog.forEach((r, bar) => {
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(lowpass(osc(0.25, midi(r - 24), 'saw'), 700), expDecay(9)), 0.4]);
    [0, 1, 2, 3].forEach((b) => ev.push([bar * 4 + b, k.kick, 0.5]));
    [0.5, 1.5, 2.5, 3.5].forEach((b) => ev.push([bar * 4 + b, k.hat, 0.2]));
    [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.25]));
    for (let s = 0; s < 16; s++) ev.push([bar * 4 + s * 0.25, () => env(osc(0.12, midi(r + [12, 15, 19, 24][s % 4]), 'tri'), expDecay(20)), 0.07]);
    if (bar % 2) ev.push([bar * 4 + 3.5, () => env(osc(0.6, (t) => midi(r + 24) * (1 + t), 'sine'), expDecay(5)), 0.06]);
  });
  return sequence({bpm: 128, bars: 8}, ev, {reverb: 0.15});
};
// Interest: clock, heartbeat, distorted whispers over a low drone.
music.interest = () => {
  const len = 12;
  const x = buf(len);
  for (let t = 0; t < len; t += 0.5) mix(x, tick(), t, 0.35);
  for (let t = 0; t < len; t += 1.5) mix(x, sfx.heartbeat(), t, 0.5);
  for (let i = 0; i < 6; i++) mix(x, reverb(rnd() > 0.5 ? reversed(whisper(1.2, rnd())) : whisper(1.2, rnd()), 0.5, 1.3), rnd() * (len - 2), 0.12);
  mix(x, lowpass(env(mix(osc(len, midi(29), 'saw'), osc(len, midi(30) * 1.001, 'saw'), 0, 0.7), adsr(2, 1, 0.9, 2)), 260), 0, 0.3);
  const loop = buf(len);
  for (let i = 0; i < x.length; i++) loop[i % loop.length] += x[i];
  return normalize(loop, 0.6);
};
// Debt prison: low cello, distant chains, echoes.
music.prison = () => {
  const ev = [];
  const notes = [38, 37, 38, 34, 38, 37, 41, 40];
  notes.forEach((n, bar) => {
    ev.push([bar * 4, (b) => cello(n, b * 4), 0.35]);
    if (bar % 2 === 0) ev.push([bar * 4 + 2, (b) => cello(n + 15, b * 2.2, 4), 0.12]);
    if (bar % 4 === 1) ev.push([bar * 4 + 1.5, () => sfx.chains(), 0.12]);
    ev.push([bar * 4, () => lowpass(env(osc(1.2, midi(n - 12)), expDecay(3)), 200), 0.4]);
  });
  return sequence({bpm: 60, bars: 8}, ev, {reverb: 0.5});
};
// Stolen future: slow, emotional piano.
music.sadPiano = () => {
  const ev = [];
  const prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  const mel = [76, 74, 72, 71, 72, 69, 67, null, 76, 74, 72, 74, 71, 69, 68, null];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 5, 0.7), 0.3]);
    ch.forEach((n, i) => ev.push([bar * 4 + 1 + i * 0.66, () => piano(n, 3, 0.6), 0.13]));
    [0, 2].forEach((h) => {
      const n = mel[(bar * 2 + h) % mel.length];
      if (n) ev.push([bar * 4 + h * 2, () => piano(n, 3.5, 0.9), 0.2]);
    });
  }
  return sequence({bpm: 66, bars: 8}, ev, {reverb: 0.5});
};
// Fighting back: rising strings, pulse, timpani – builds hope.
music.rising = () => {
  const ev = [];
  const prog = [[50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64], [45, 52, 57, 61], [50, 57, 62, 65], [46, 53, 58, 62], [43, 50, 55, 59], [45, 52, 57, 64]];
  prog.forEach((ch, bar) => {
    ch.forEach((n) => ev.push([bar * 4, (b) => cello(n, b * 4, 5.5), 0.08 + bar * 0.008]));
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(lowpass(osc(0.3, midi(ch[0] - 12), 'saw'), 900), expDecay(8)), 0.2 + bar * 0.02]);
    ev.push([bar * 4, () => env(osc(0.9, (t) => midi(ch[0] - 24) * (1 + 0.1 * Math.exp(-t * 20))), expDecay(4)), 0.4]);
    if (bar >= 4) ev.push([bar * 4 + 2, () => piano(ch[3] + 12, 2.5, 1), 0.18]);
  });
  return sequence({bpm: 92, bars: 8}, ev, {reverb: 0.35});
};
// Freedom / dawn: open major piano + pad.
music.dawn = () => {
  const ev = [];
  const prog = [[62, 66, 69, 74], [59, 62, 66, 71], [55, 59, 62, 67], [57, 61, 64, 69]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 4), 0.3]);
    ch.forEach((n, i) => ev.push([bar * 4 + i * 0.5, () => piano(n + 12, 3, 0.7), 0.12]));
    ev.push([bar * 4, (b) => env(mix(osc(b * 4, midi(ch[1]), 'tri'), osc(b * 4, midi(ch[2]) * 1.003, 'tri'), 0, 0.8), adsr(1.5, 0.5, 0.7, 1.5)), 0.08]);
  }
  return sequence({bpm: 76, bars: 8}, ev, {reverb: 0.45});
};


// ---------- FINN STICKS #2 "PANIC." (market crash) ----------
/** Murmuring panicked crowd: many formant voices + whispers. */
sfx.crowdPanic = () => {
  const len = 5;
  const x = buf(len);
  for (let i = 0; i < 22; i++) {
    const l = 0.5 + rnd() * 1.2;
    const p = 110 + rnd() * 140;
    mix(x, env(voice(l, (t) => p * (1 + 0.25 * Math.sin(TAU * (2 + rnd() * 3) * t)), 500 + rnd() * 400, 1100 + rnd() * 700, {breath: 0.5}), (t, L) => Math.sin((Math.PI * t) / L)), rnd() * (len - l), 0.18);
  }
  for (let i = 0; i < 8; i++) mix(x, whisper(1, rnd()), rnd() * (len - 1), 0.25);
  return reverb(lowpass(x, 2200), 0.3, 1);
};
/** Black ocean: slow swells of filtered noise. */
sfx.waves = () => {
  const len = 6;
  const n = noiseBuf(len);
  const x = lowpass(n, (t) => 300 + 900 * Math.pow(Math.sin((Math.PI * t) / 3), 2));
  return env(x, (t) => 0.25 + 0.75 * Math.pow(Math.sin((Math.PI * t) / 3), 2));
};
/** Howling wind. */
sfx.wind = () => {
  const len = 5;
  const x = bandpass(noiseBuf(len), (t) => 500 + 350 * Math.sin(TAU * 0.4 * t) + 150 * Math.sin(TAU * 1.3 * t), 5);
  return env(x, adsr(1, 0.5, 0.8, 1.5));
};
/** A distant scream that falls away into reverb. */
sfx.distantScream = () => {
  const len = 1.8;
  const v = voice(len, (t) => 520 * (1 + 0.25 * Math.sin((Math.PI * t) / len) - 0.45 * (t / len)) * (1 + 0.02 * Math.sin(TAU * 7 * t)), 900, 1500, {breath: 0.6, lp: 3200});
  return reverb(lowpass(env(v, adsr(0.08, 0.2, 0.8, 0.8)), 2600), 0.65, 1.8);
};
/** Was "many whispering voices"; now a dark low hum of many voices (no breath/hiss – owner's request). */
sfx.whisperSwarm = () => {
  const x = buf(4);
  for (let i = 0; i < 8; i++) {
    const n = [31, 33, 34, 36, 38][i % 5] + 12;
    mix(x, env(lowpass(osc(2.5, (t) => midi(n) * (1 + 0.012 * Math.sin(TAU * (4 + i) * t)), 'saw'), 700), adsr(0.6, 0.3, 0.7, 1)), rnd() * 1.5, 0.1);
  }
  return reverb(x, 0.5, 1.4);
};
/** Stock-ticker click train (falling pitch). */
sfx.tickerFall = () => {
  const x = buf(2.2);
  for (let i = 0; i < 18; i++) mix(x, env(osc(0.05, 1400 - i * 55, 'square'), expDecay(70)), i * 0.11, 0.25);
  return x;
};

// ---------- FINN STICKS #3 "CRYPTO." (hype, fall, discipline) ----------
/** Rocket launch: low engine roar rising into a whoosh. */
sfx.rocketLaunch = () => {
  const len = 3.2;
  const roar = lowpass(noiseBuf(len), (t) => 300 + 2200 * (t / len) ** 2);
  const x = env(roar, (t) => Math.min(1, t * 2) * (1 - Math.max(0, t - 2.6) / 0.6));
  mix(x, env(osc(len, (t) => 40 + 90 * (t / len) ** 2, 'saw'), adsr(0.3, 0.5, 0.8, 0.6)), 0, 0.25);
  return lowpass(x, 5000);
};
/** Happy crowd cheering "to the moon" (toned voices, no hiss). */
sfx.crowdCheer = () => {
  const len = 4;
  const x = buf(len);
  for (let i = 0; i < 26; i++) {
    const l = 0.6 + rnd() * 1.1;
    const p = 170 + rnd() * 220;
    mix(x, env(voice(l, (t) => p * (1 + 0.35 * (t / l)), 600 + rnd() * 500, 1300 + rnd() * 600, {breath: 0.15}), (t, L) => Math.sin((Math.PI * t) / L)), rnd() * (len - l), 0.16);
  }
  return reverb(lowpass(x, 3000), 0.3, 1);
};
/** Something big cracking (the rocket breaking). */
sfx.crack = () => {
  const x = buf(1.4);
  for (let i = 0; i < 9; i++) mix(x, env(lowpass(noiseBuf(0.08), 2500 - i * 150), expDecay(60)), i * 0.035 + rnd() * 0.02, 0.6);
  mix(x, env(osc(1.2, (t) => 70 * Math.exp(-t * 2)), expDecay(4)), 0, 0.7);
  return reverb(x, 0.3, 1.2);
};
/** Long fall: a deep descending whoosh. */
sfx.fall = () => {
  const len = 3;
  const x = bandpass(noiseBuf(len), (t) => 1400 * Math.pow(0.15, t / len) + 120, 2);
  mix(x, env(osc(len, (t) => 300 * Math.pow(0.2, t / len), 'sine'), adsr(0.2, 0.4, 0.7, 0.6)), 0, 0.25);
  return env(x, adsr(0.3, 0.5, 0.9, 0.8));
};
/** Group chat going off: rapid little pings. */
sfx.pings = () => {
  const x = buf(2.6);
  for (let i = 0; i < 11; i++) mix(x, env(osc(0.18, midi(84 + (i % 4) * 3)), expDecay(25)), i * 0.21 + rnd() * 0.05, 0.4);
  return reverb(x, 0.15, 0.6);
};
/** Inside a night bus: engine hum + soft road rumble. */
sfx.bus = () => {
  const len = 5;
  const x = lowpass(noiseBuf(len), 260);
  mix(x, osc(len, (t) => 52 + 3 * Math.sin(TAU * 0.3 * t), 'saw'), 0, 0.06);
  return env(lowpass(x, 400), (t) => 0.8 + 0.2 * Math.sin(TAU * 0.5 * t));
};

// Hype: glossy, euphoric four-on-the-floor (temptation).
music.hype = () => {
  const k = drumKit();
  const ev = [];
  const prog = [[57, 61, 64, 69], [52, 56, 59, 64], [54, 57, 61, 66], [50, 54, 57, 62]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    for (let b = 0; b < 4; b++) ev.push([bar * 4 + b, k.kick, 0.55]);
    for (let b = 0; b < 4; b++) ev.push([bar * 4 + b + 0.5, k.hat, 0.12]);
    [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.22]));
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(lowpass(osc(0.3, midi(ch[0] - 24), 'saw'), 700), expDecay(9)), 0.22]);
    [0, 1.5, 3].forEach((b) => ch.forEach((n) => ev.push([bar * 4 + b, () => env(lowpass(osc(0.35, midi(n), 'saw'), 2600), expDecay(7)), 0.05])));
    for (let s = 0; s < 16; s++) ev.push([bar * 4 + s * 0.25, () => env(osc(0.12, midi(ch[s % 4] + 12), 'tri'), expDecay(20)), 0.06]);
  }
  return sequence({bpm: 124, bars: 8}, ev, {reverb: 0.3});
};
// Grind: tired, gentle minor piano over a soft clock (daily struggle).
music.grind = () => {
  const ev = [];
  const prog = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 55]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 4, 0.6), 0.3]);
    [0, 1, 2, 3].forEach((b) => ev.push([bar * 4 + b, () => piano(ch[1 + (b % 3)] + 12, 1.5, 0.5), 0.1]));
    for (let b = 0; b < 8; b++) ev.push([bar * 4 + b * 0.5, () => highpass(env(osc(0.03, 2400, 'sine'), expDecay(200)), 1200), 0.05]);
  }
  return sequence({bpm: 72, bars: 8}, ev, {reverb: 0.4});
};
// Day One: motivational build – piano ostinato, then drums + strings climb (discipline montage).
music.dayOne = () => {
  const k = drumKit();
  const ev = [];
  const prog = [[50, 57, 62, 65], [46, 53, 58, 62], [53, 60, 65, 69], [48, 55, 60, 64]];
  for (let bar = 0; bar < 16; bar++) {
    const ch = prog[bar % 4];
    const lift = bar / 15;
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => piano(ch[(s % 3) + 1] + 12, 0.8, 0.8), 0.1 + lift * 0.04]);
    ev.push([bar * 4, () => piano(ch[0] - 12, 4), 0.28]);
    if (bar >= 4) ch.forEach((n) => ev.push([bar * 4, (b) => cello(n, b * 4, 5), 0.05 + lift * 0.05]));
    if (bar >= 8) {
      [0, 2.5].forEach((b) => ev.push([bar * 4 + b, k.kick, 0.5]));
      [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.3 + lift * 0.1]));
      for (let b = 0; b < 8; b++) ev.push([bar * 4 + b * 0.5, k.hat, 0.08]);
    }
    if (bar >= 12) ev.push([bar * 4, () => env(osc(0.9, (t) => midi(ch[0] - 24) * (1 + 0.1 * Math.exp(-t * 20))), expDecay(4)), 0.45]);
  }
  return sequence({bpm: 96, bars: 16}, ev, {reverb: 0.35});
};

// Panic: fast clock, ticker clicks, heartbeat, low pulsing strings that keep climbing.
music.panic = () => {
  const ev = [];
  const roots = [38, 38, 39, 39, 40, 40, 41, 42];
  roots.forEach((r, bar) => {
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(lowpass(osc(0.35, midi(r - 12), 'saw'), 600), expDecay(7)), 0.28 + bar * 0.02]);
    for (let s = 0; s < 16; s++) ev.push([bar * 4 + s * 0.25, tick, 0.12]);
    ev.push([bar * 4, () => sfx.heartbeat(), 0.35]);
    ev.push([bar * 4, (b) => cello(r + 12, b * 4, 7), 0.1]);
    if (bar % 2) ev.push([bar * 4 + 2, (b) => cello(r + 13, b * 2, 8), 0.07]);
  });
  return sequence({bpm: 120, bars: 8}, ev, {reverb: 0.25});
};
// Storm at sea: waves, wind and a drone that never resolves.
music.storm = () => {
  const len = 18;
  const x = buf(len);
  for (let t = 0; t < len; t += 3) mix(x, sfx.waves(), t, 0.5);
  for (let t = 0; t < len; t += 4.5) mix(x, sfx.wind(), t, 0.25);
  mix(x, lowpass(env(mix(osc(len, midi(25), 'saw'), osc(len, midi(32) * 1.003, 'saw'), 0, 0.6), adsr(3, 1, 0.9, 3)), 240), 0, 0.35);
  const loop = buf(len);
  for (let i = 0; i < x.length; i++) loop[i % loop.length] += x[i];
  return normalize(loop, 0.6);
};
// Waiting room: cheerful elevator music, slightly out of tune – wrong in a creepy way.
music.waitRoom = () => {
  const ev = [];
  const ep = (n, len) => {
    const out = buf(len);
    let ph = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / SR;
      ph += (midi(n) * (1 + 0.012 * Math.sin(TAU * 0.7 * t))) / SR;
      out[i] = Math.sin(TAU * ph + 1.2 * Math.exp(-t * 6) * Math.sin(TAU * ph * 2)) * Math.exp(-t * 2);
    }
    return out;
  };
  const prog = [[60, 64, 67, 71], [57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 66]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    [0, 2].forEach((b) => ch.forEach((n) => ev.push([bar * 4 + b, () => ep(n, 1.6), 0.05])));
    ev.push([bar * 4, () => env(osc(0.9, midi(ch[0] - 24)), expDecay(3)), 0.35]);
    ev.push([bar * 4 + 3, () => ep(ch[3] + 12, 1), 0.07]);
    [1, 3].forEach((b) => ev.push([bar * 4 + b, () => highpass(env(noiseBuf(0.06), expDecay(60)), 5000), 0.06]));
  }
  return sequence({bpm: 92, bars: 8}, ev, {reverb: 0.3});
};
// Planting / steady: patient plucked melody over a warm pad.
music.steady = () => {
  const ev = [];
  const prog = [[57, 61, 64, 69], [54, 57, 61, 66], [50, 54, 57, 62], [52, 56, 59, 64]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 4, 0.8), 0.3]);
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => pluck(midi(ch[s % 4] + 12), 1.2, 0.4), 0.1]);
    ev.push([bar * 4, (b) => env(mix(osc(b * 4, midi(ch[1]), 'tri'), osc(b * 4, midi(ch[2]) * 1.003, 'tri'), 0, 0.8), adsr(1.2, 0.5, 0.7, 1.2)), 0.07]);
  }
  return sequence({bpm: 84, bars: 8}, ev, {reverb: 0.4});
};

// ---------- FINN STICKS #4 "FREEDOM." (the last chain) ----------
/** Hammer on an anvil: bright metallic ring + thump. */
sfx.anvil = () => {
  const len = 1.6;
  const x = buf(len);
  [1, 2.76, 5.4, 8.9].forEach((m, i) => mix(x, env(osc(len, 620 * m), expDecay(3 + i * 2)), 0, 0.5 / (i + 1)));
  mix(x, env(osc(0.3, (t) => 120 * Math.exp(-t * 15) + 50), expDecay(14)), 0, 0.8);
  mix(x, highpass(env(noiseBuf(0.04), expDecay(120)), 2500), 0, 0.3);
  return reverb(lowpass(x, 6000), 0.3, 1.2);
};
/** A big key turning in a lock, then a heavy latch releasing. */
sfx.keyTurn = () => {
  const x = buf(1.6);
  for (let i = 0; i < 5; i++) mix(x, env(bandpass(noiseBuf(0.05), 2200 + i * 150, 6), expDecay(70)), 0.05 + i * 0.07, 0.6);
  mix(x, env(osc(0.5, (t) => 160 * Math.exp(-t * 6) + 60), expDecay(8)), 0.55, 0.9);
  mix(x, env(bandpass(noiseBuf(0.25), 900, 3), expDecay(14)), 0.55, 0.6);
  return reverb(x, 0.35, 1.1);
};
/** Laundromat at night: washer drum hum and soft tumbling thumps. */
sfx.laundry = () => {
  const len = 6;
  const x = lowpass(noiseBuf(len), 220);
  mix(x, osc(len, (t) => 48 + 2 * Math.sin(TAU * 0.25 * t), 'tri'), 0, 0.12);
  for (let t = 0.3; t < len; t += 0.85) mix(x, env(osc(0.2, 70), expDecay(18)), t, 0.25);
  return env(x, (t) => 0.85 + 0.15 * Math.sin(TAU * 0.4 * t));
};

// Cage: office muzak gone wrong – a numb, ticking minor loop with a low drone (the comfortable trap).
music.cage = () => {
  const ev = [];
  const prog = [[48, 55, 58, 63], [44, 51, 55, 60], [46, 53, 56, 62], [43, 50, 55, 59]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ch.forEach((n) => ev.push([bar * 4, (b) => env(lowpass(osc(b * 4, midi(n), 'saw'), 900), adsr(0.6, 0.4, 0.6, 1)), 0.035]));
    for (let s = 0; s < 4; s++) ev.push([bar * 4 + s, tick, 0.14]);
    ev.push([bar * 4 + 2, () => glock(ch[3] + 12), 0.08]);
    ev.push([bar * 4, () => env(osc(2, midi(ch[0] - 24)), adsr(0.2, 0.5, 0.5, 1)), 0.25]);
  }
  return sequence({bpm: 80, bars: 8}, ev, {reverb: 0.35});
};
// Forge: anvil-driven build – each bar heavier (forging the freedom key).
music.forge = () => {
  const k = drumKit();
  const ev = [];
  const prog = [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 62]];
  for (let bar = 0; bar < 16; bar++) {
    const ch = prog[bar % 4];
    const lift = bar / 15;
    [0, 1.5, 2, 3].forEach((b) => ev.push([bar * 4 + b, k.kick, 0.45 + lift * 0.15]));
    ev.push([bar * 4 + 1, () => env(mix(osc(0.6, 1240), osc(0.6, 3420), 0, 0.4), expDecay(9)), 0.06 + lift * 0.05]);
    ev.push([bar * 4 + 3, k.snare, 0.2 + lift * 0.15]);
    ch.forEach((n) => ev.push([bar * 4, (b) => cello(n, b * 4, 5), 0.05 + lift * 0.06]));
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(lowpass(osc(0.3, midi(ch[0] - 12), 'saw'), 500 + lift * 900), expDecay(8)), 0.2]);
    if (bar >= 8) for (let s = 0; s < 4; s++) ev.push([bar * 4 + s, () => piano(ch[(s % 3) + 1] + 12, 1, 1), 0.1]);
  }
  return sequence({bpm: 100, bars: 16}, ev, {reverb: 0.3});
};
// Finale: warm, open major – piano + strings + soft bells (freedom, sunrise).
music.finale = () => {
  const ev = [];
  const prog = [[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 4, 0.7), 0.3]);
    [0, 1, 2, 3].forEach((b) => ev.push([bar * 4 + b, () => piano(ch[(b % 3) + 1] + 12, 2, 0.6), 0.1]));
    ch.forEach((n) => ev.push([bar * 4, (b) => cello(n + 12, b * 4, 4), 0.045]));
    if (bar % 2) ev.push([bar * 4 + 2, () => glock(ch[2] + 24), 0.06]);
  }
  return sequence({bpm: 76, bars: 8}, ev, {reverb: 0.45});
};

// ---------- FINN STICKS #5 "SCAM." (the call) ----------
/** Grocery store: fridge hum, soft distant till beeps. */
sfx.storeHum = () => {
  const len = 6;
  const x = lowpass(noiseBuf(len), 400);
  mix(x, osc(len, 60, 'tri'), 0, 0.05);
  mix(x, osc(len, 120, 'sine'), 0, 0.03);
  [0.8, 2.9, 4.6].forEach((t, i) => mix(x, env(osc(0.12, 1900 + i * 80), expDecay(30)), t, 0.06));
  return x;
};
/** The world freezing: a reversed swell that stops dead, plus a glassy shimmer. */
sfx.freeze = () => {
  const len = 2.4;
  const sw = env(mix(osc(len, (t) => 200 + 600 * (t / len), 'saw'), lowpass(noiseBuf(len), 1500), 0, 0.3), (t) => (t / len) ** 2);
  const x = lowpass(sw, 2200);
  for (let i = 0; i < 6; i++) mix(x, env(osc(1.2, midi(84 + i * 2)), expDecay(4)), 1.9 + i * 0.03, 0.08);
  return reverb(x, 0.4, 1.3);
};
/** Line goes dead: click, then the flat disconnect tone. */
sfx.lineDead = () => {
  const x = buf(2.2);
  mix(x, env(noiseBuf(0.02), expDecay(200)), 0, 0.6);
  for (let i = 0; i < 3; i++) mix(x, env(osc(0.35, 480, 'sine'), adsr(0.01, 0.02, 0.8, 0.02)), 0.3 + i * 0.6, 0.35);
  return x;
};
/** "This number is not in service": three rising tones, then a cold hum. */
sfx.notInService = () => {
  const x = buf(3);
  [913.8, 1370.6, 1776.7].forEach((f, i) => mix(x, env(osc(0.3, f), adsr(0.01, 0.02, 0.9, 0.03)), i * 0.33, 0.25));
  mix(x, env(lowpass(osc(2, 55, 'saw'), 200), adsr(0.3, 0.2, 0.7, 0.5)), 1.0, 0.3);
  return x;
};

// Scam pulse: a polite, glossy "hold music" pulse with a clock that never stops (calm on top, wrong underneath).
music.scamPulse = () => {
  const ev = [];
  const prog = [[50, 57, 62, 65], [49, 56, 61, 64], [47, 54, 59, 62], [46, 53, 58, 65]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(lowpass(osc(0.3, midi(ch[0] - 12), 'saw'), 500), expDecay(8)), 0.2]);
    for (let s = 0; s < 4; s++) ev.push([bar * 4 + s, tick, 0.16]);
    ch.forEach((n) => ev.push([bar * 4, (b) => env(osc(b * 4, midi(n + 12), 'tri'), adsr(1, 0.4, 0.6, 1)), 0.03]));
    ev.push([bar * 4 + 2, () => glock(ch[2] + 24), 0.05]);
    ev.push([bar * 4, () => sfx.heartbeat(), 0.18]);
  }
  return sequence({bpm: 96, bars: 8}, ev, {reverb: 0.3});
};
// Fight back: determined minor drive – steady drums, rising cello line.
music.fightBack = () => {
  const k = drumKit();
  const ev = [];
  const prog = [[45, 52, 57, 60], [48, 55, 60, 64], [43, 50, 55, 59], [41, 48, 53, 57]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    [0, 1.5, 2.5].forEach((b) => ev.push([bar * 4 + b, k.kick, 0.45]));
    [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.22]));
    for (let b = 0; b < 8; b++) ev.push([bar * 4 + b * 0.5, k.hat, 0.07]);
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => piano(ch[(s % 3) + 1] + 12, 0.7, 0.9), 0.08]);
    ev.push([bar * 4, (b) => cello(ch[1] + 12, b * 4, 5), 0.07]);
  }
  return sequence({bpm: 104, bars: 8}, ev, {reverb: 0.3});
};
// Home light: small, warm, a little sad – piano and soft pad (calling Mum at night).
music.homeLight = () => {
  const ev = [];
  const prog = [[53, 60, 65, 69], [48, 55, 60, 64], [50, 57, 62, 65], [46, 53, 58, 62]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 4, 0.6), 0.28]);
    [0, 1.5, 2, 3].forEach((b, i) => ev.push([bar * 4 + b, () => piano(ch[(i % 3) + 1] + 12, 2, 0.5), 0.09]));
    ev.push([bar * 4, (b) => env(mix(osc(b * 4, midi(ch[1]), 'tri'), osc(b * 4, midi(ch[2]) * 1.003, 'tri'), 0, 0.8), adsr(1.2, 0.5, 0.7, 1.2)), 0.05]);
  }
  return sequence({bpm: 70, bars: 8}, ev, {reverb: 0.45});
};

// ---------- FINN STICKS #6 "GIFTS." (guilt) ----------
/** Ribbon pulled tight: a fast rising zip of filtered noise, then a soft snap. */
sfx.ribbonPull = () => {
  const len = 0.7;
  const x = env(bandpass(noiseBuf(len), 2400, 3), (t) => (t / len) ** 1.5);
  for (let i = 0; i < x.length; i++) x[i] *= 1 + 0.5 * Math.sin(TAU * (30 + 60 * (i / x.length)) * (i / SR));
  mix(x, highpass(env(noiseBuf(0.04), expDecay(120)), 1500), len - 0.05, 0.6);
  return x;
};
/** Wrapping paper torn open: crackly noise bursts. */
sfx.paperRip = () => {
  const len = 0.9;
  const x = buf(len);
  for (let i = 0; i < 26; i++) {
    const t = (i / 26) * 0.75 + rnd() * 0.02;
    mix(x, bandpass(env(noiseBuf(0.05), expDecay(70)), 1800 + rnd() * 2500, 2), t, 0.5 + rnd() * 0.5);
  }
  return highpass(x, 600);
};
/** Sleigh-bell shimmer that falls into a low hit (horror Christmas sting). */
sfx.sleighSting = () => {
  const len = 2.6;
  const x = buf(len);
  for (let i = 0; i < 18; i++) mix(x, highpass(env(mix(osc(0.25, 3100 + rnd() * 900), osc(0.25, 4700 + rnd() * 700), 0, 0.6), expDecay(18)), 2000), i * 0.035, 0.25 * (1 - i / 18));
  mix(x, env(osc(2, (t) => 70 * Math.exp(-t * 0.6) + 30, 'sine'), expDecay(1.6)), 0.6, 0.9);
  mix(x, env(lowpass(noiseBuf(1.5), 300), expDecay(3)), 0.6, 0.4);
  return reverb(x, 0.35, 1.2);
};
/** Cash register: drawer thunk + bright bell. */
sfx.tillRing = () => {
  const x = buf(1.2);
  mix(x, env(lowpass(noiseBuf(0.1), 600), expDecay(40)), 0, 0.7);
  mix(x, env(osc(0.1, 90, 'tri'), expDecay(30)), 0, 0.5);
  mix(x, env(mix(osc(1, 2093), osc(1, 2093 * 2.4), 0, 0.3), expDecay(5)), 0.08, 0.5);
  return x;
};

// Mall carol: a glossy music-box tune in a minor key that keeps slipping out of tune (temptation with a smile).
music.mallCarol = () => {
  const k = drumKit();
  const ev = [];
  const prog = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 56]];
  const tune = [76, 74, 72, 74, 76, 76, 76, null, 74, 74, 76, 74, 72, 71, 72, null];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 3, 0.5), 0.22]);
    for (let b = 0; b < 4; b++) ev.push([bar * 4 + b, k.shaker, 0.08]);
    [1, 3].forEach((b) => ev.push([bar * 4 + b, () => piano(ch[2], 1, 0.6), 0.08]));
    for (let q = 0; q < 2; q++) {
      const n = tune[((bar * 2 + q) * 1) % tune.length];
      if (n) ev.push([bar * 4 + q * 2, () => {
        const detune = bar % 4 === 3 ? 0.985 : 1;
        return env(mix(osc(1.4, midi(n) * detune), osc(1.4, midi(n) * 2.76 * detune), 0, 0.22), expDecay(3.5));
      }, 0.16]);
    }
    if (bar % 2) ev.push([bar * 4 + 3, () => glock(ch[3] + 24), 0.05]);
  }
  return sequence({bpm: 92, bars: 8}, ev, {reverb: 0.4});
};
// Music box: small, warm, major – the coupon day and the ending.
music.musicBox = () => {
  const ev = [];
  const prog = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]];
  const tune = [72, 76, 79, 76, 77, 74, 72, 71];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 4, 0.5), 0.24]);
    [0, 1, 2, 3].forEach((b) => ev.push([bar * 4 + b + 0.5, () => piano(ch[(b % 3) + 1] + 12, 1.5, 0.4), 0.06]));
    [0, 2].forEach((b, i) => ev.push([bar * 4 + b, () => glock(tune[(bar * 2 + i) % tune.length]), 0.09]));
    ev.push([bar * 4, (b) => env(mix(osc(b * 4, midi(ch[1]), 'tri'), osc(b * 4, midi(ch[2]) * 1.003, 'tri'), 0, 0.8), adsr(1.2, 0.5, 0.7, 1.2)), 0.04]);
  }
  return sequence({bpm: 74, bars: 8}, ev, {reverb: 0.5});
};

// ---------- FINN STICKS #7 "COSIGN." (loyalty) – silent-film style, no voices ----------
/** Ballpoint signature: quick scratchy loops of filtered noise. */
sfx.penScratch = () => {
  const len = 1.3;
  const x = buf(len);
  for (let i = 0; i < 9; i++) {
    const t0 = i * 0.13 + rnd() * 0.02;
    const d = 0.09 + rnd() * 0.05;
    mix(x, env(bandpass(noiseBuf(d), 3200 + rnd() * 1800, 4), (t, l) => Math.sin((Math.PI * t) / l)), t0, 0.5 + rnd() * 0.4);
  }
  return highpass(x, 1200);
};
/** Rubber stamp: dull thump + paper slap. */
sfx.stamp = () => {
  const x = env(osc(0.35, (t) => 110 * Math.exp(-t * 9) + 50, 'sine'), expDecay(14));
  mix(x, lowpass(env(noiseBuf(0.08), expDecay(60)), 2200), 0, 0.7);
  return x;
};
/** Car keys jingling. */
sfx.keysJingle = () => {
  const len = 0.9;
  const x = buf(len);
  for (let i = 0; i < 14; i++) mix(x, highpass(env(mix(osc(0.18, 2600 + rnd() * 2400), osc(0.18, 5200 + rnd() * 1500), 0, 0.5), expDecay(30)), 1800), rnd() * 0.6, 0.18 + rnd() * 0.12);
  return x;
};
/** Soft chat-bubble pop (incoming message). */
sfx.msgPop = () => {
  const x = env(osc(0.16, (t) => 520 + 900 * Math.exp(-t * 40), 'sine'), expDecay(26));
  mix(x, env(osc(0.12, 1240, 'sine'), expDecay(40)), 0.04, 0.35);
  return x;
};
/** Shadow's red words breaking apart: a tiny dark shimmer that falls away. */
sfx.textBreak = () => {
  const len = 1.6;
  const x = buf(len);
  for (let i = 0; i < 16; i++) mix(x, env(osc(0.5, 1400 - i * 60 + rnd() * 80, 'sine'), expDecay(7)), i * 0.06 + rnd() * 0.02, 0.06 * (1 - i / 16));
  mix(x, env(osc(1.2, (t) => 90 - t * 30, 'sine'), (t, l) => Math.sin((Math.PI * t) / l) * 0.6), 0.1, 0.25);
  return reverb(x, 0.4, 1.1);
};
/** Warm, nostalgic felt piano (friendship). */
music.friends = () => {
  const ev = [];
  const prog = [[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57]];
  const mel = [[76, 0], [74, 1], [72, 1.5], [74, 2.5], [76, 3], [79, 4.5], [76, 5], [74, 6], [72, 8], [71, 9], [72, 10], [74, 10.5], [69, 12], [67, 13.5], [69, 14]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, () => piano(ch[0] - 12, 4, 0.55), 0.26]);
    [0.5, 1, 2, 2.5, 3.5].forEach((b, i) => ev.push([bar * 4 + b, () => piano(ch[(i % 3) + 1], 2, 0.45), 0.08]));
  }
  for (let r = 0; r < 2; r++) mel.forEach(([n, b]) => ev.push([r * 16 + b, () => piano(n, 2.5, 0.8), 0.13]));
  return sequence({bpm: 84, bars: 8}, ev, {reverb: 0.5});
};
/** Uneasy hook bed: low cello drone, a lone high piano note, slow heartbeat. */
music.unease = () => {
  const ev = [];
  for (let bar = 0; bar < 4; bar++) {
    ev.push([bar * 4, (b) => cello(36 + (bar % 2), b * 4.2, 3.5), 0.22]);
    ev.push([bar * 4 + 1, () => piano(bar % 2 ? 87 : 86, 3, 0.4), 0.07]);
    [0, 0.35].forEach((o) => ev.push([bar * 4 + 2 + o, () => env(osc(0.25, (t) => 55 * Math.exp(-t * 6) + 35, 'sine'), expDecay(16)), 0.4]));
  }
  return sequence({bpm: 60, bars: 4}, ev, {reverb: 0.55});
};

// ---------- FINN STICKS #8 "BET." (the frozen shot, the streak, the house) ----------
/** Arena roar: a big crowd on its feet (toned voices + low stadium rumble, no hiss). */
sfx.arenaRoar = () => {
  const len = 3.4;
  const x = buf(len);
  for (let i = 0; i < 40; i++) {
    const l = 0.9 + rnd() * 1.6;
    const p = 150 + rnd() * 260;
    mix(x, env(voice(l, (t) => p * (1 + 0.25 * (t / l)), 550 + rnd() * 500, 1200 + rnd() * 700, {breath: 0.1}), (t, L) => Math.sin((Math.PI * t) / L)), rnd() * (len - l), 0.13);
  }
  mix(x, env(lowpass(noiseBuf(len), 160), adsr(0.4, 0.5, 0.8, 0.8)), 0, 0.5);
  return reverb(lowpass(x, 2800), 0.35, 1.4);
};
/** The crowd's long "ohhhh" when the ball rolls out (falling voices). */
sfx.crowdGroan = () => {
  const len = 3.2;
  const x = buf(len);
  for (let i = 0; i < 30; i++) {
    const l = 1.6 + rnd() * 1.4;
    const p = 120 + rnd() * 140;
    mix(x, env(voice(l, (t) => p * (1.15 - 0.4 * (t / l)), 500 + rnd() * 200, 900 + rnd() * 200, {breath: 0.08}), adsr(0.2, 0.4, 0.8, 0.6)), rnd() * 0.5, 0.14);
  }
  return reverb(lowpass(x, 2200), 0.4, 1.4);
};
/** Referee whistle: a bright trilled blast. */
sfx.whistle = () => {
  const len = 0.9;
  const tr = (t) => 1 + 0.035 * Math.sin(TAU * 38 * t);
  const x = env(osc(len, (t) => 2950 * tr(t), 'sine'), adsr(0.02, 0.1, 0.85, 0.12));
  mix(x, env(osc(len, (t) => 5900 * tr(t), 'sine'), adsr(0.02, 0.1, 0.8, 0.12)), 0, 0.15);
  mix(x, env(bandpass(noiseBuf(len), 3000, 3), adsr(0.02, 0.1, 0.6, 0.1)), 0, 0.12);
  return reverb(x, 0.25, 1.2);
};
/** VHS rewind: warbling tape squeals racing backwards. */
sfx.rewind = () => {
  const len = 1.8;
  const x = buf(len);
  for (let i = 0; i < 14; i++) mix(x, env(osc(0.16, (t) => 900 + i * 90 + 1500 * t * 6, 'tri'), (t, l) => Math.sin((Math.PI * t) / l)), i * 0.12, 0.18);
  mix(x, env(osc(len, (t) => 60 + 40 * Math.sin(TAU * 7 * t), 'saw'), adsr(0.05, 0.2, 0.6, 0.3)), 0, 0.15);
  mix(x, env(lowpass(noiseBuf(len), 1800), adsr(0.05, 0.2, 0.5, 0.3)), 0, 0.08);
  return lowpass(x, 5000);
};
/** Ball on the rim: metallic clank + wobble. */
sfx.rimClank = () => {
  const x = buf(1.6);
  [0, 0.32, 0.55].forEach((t0, i) => {
    mix(x, env(mix(osc(0.8, 523, 'sine'), osc(0.8, 1397, 'sine'), 0, 0.5), expDecay(7 + i * 2)), t0, 0.5 - i * 0.12);
    mix(x, env(lowpass(noiseBuf(0.05), 3000), expDecay(80)), t0, 0.3);
  });
  return reverb(x, 0.3, 1);
};
/** Betting chips clattering down. */
sfx.chips = () => {
  const x = buf(1.8);
  for (let i = 0; i < 22; i++) {
    const t0 = rnd() * 1.3;
    mix(x, env(mix(osc(0.06, 1800 + rnd() * 1600, 'sine'), highpass(noiseBuf(0.03), 2500), 0, 0.6), expDecay(60)), t0, 0.25 + rnd() * 0.15);
  }
  return reverb(x, 0.2, 0.7);
};
/** The winning streak: bright, cocky trap-pop loop. */
music.streak = () => {
  const k = drumKit();
  const ev = [];
  const prog = [[55, 59, 62, 66], [52, 55, 59, 62], [48, 52, 55, 59], [50, 54, 57, 60]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    [0, 1.75, 2.5].forEach((b) => ev.push([bar * 4 + b, k.kick, 0.6]));
    [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.25]));
    for (let s = 0; s < 16; s++) ev.push([bar * 4 + s * 0.25, k.hat, s % 4 === 3 ? 0.05 : 0.1]);
    ev.push([bar * 4, () => env(lowpass(osc(1.8, midi(ch[0] - 24), 'sine'), 300), adsr(0.01, 0.3, 0.6, 0.4)), 0.5]);
    [0, 0.75, 1.5, 2.25, 3].forEach((b, i) => ev.push([bar * 4 + b, () => env(osc(0.3, midi(ch[(i % 3) + 1] + 12), 'tri'), expDecay(10)), 0.07]));
    ev.push([bar * 4 + 3.5, () => env(osc(0.4, midi(ch[3] + 24), 'sine'), expDecay(6)), 0.05]);
  }
  return sequence({bpm: 104, bars: 8}, ev, {reverb: 0.25});
};
/** The house: slow, cold casino lounge – a detuned vibraphone over a ticking roulette. */
music.house = () => {
  const ev = [];
  const prog = [[45, 52, 55, 60], [44, 51, 55, 59], [41, 48, 52, 57], [40, 47, 52, 56]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    ev.push([bar * 4, (b) => cello(ch[0] - 12, b * 4.2, 3), 0.18]);
    [0, 1.5, 3].forEach((b, i) => ev.push([bar * 4 + b, () => env(mix(osc(2, midi(ch[i + 1] + 12) * 1.004), osc(2, midi(ch[i + 1] + 24) * 0.997), 0, 0.3), expDecay(2.5)), 0.08]));
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(osc(0.03, 2400 + (s % 2) * 300, 'square'), expDecay(200)), 0.03 * (1 - (bar % 4) * 0.15)]);
  }
  return sequence({bpm: 70, bars: 8}, ev, {reverb: 0.6});
};

// ---------- FINN STICKS #9 "GURU." (the live stream, the fake timer, the bakery) ----------
/** Live-stream hearts: a quick burst of bubbly pops rising in pitch. */
sfx.liveHearts = () => {
  const x = buf(1.4);
  for (let i = 0; i < 12; i++) {
    const t0 = i * 0.09 + rnd() * 0.04;
    const f0 = 700 + i * 60 + rnd() * 200;
    mix(x, env(osc(0.12, (t) => f0 * (1 + 3 * t), 'sine'), expDecay(30)), t0, 0.35);
  }
  return reverb(x, 0.2, 0.6);
};
/** Page refresh: a tiny swish + UI tick. */
sfx.refresh = () => {
  const x = buf(0.5);
  mix(x, env(bandpass(noiseBuf(0.25), 2200, 2), (t, l) => Math.sin((Math.PI * t) / l)), 0, 0.35);
  mix(x, env(osc(0.05, 1800, 'sine'), expDecay(90)), 0.24, 0.5);
  return x;
};
/** Applause on the live stream (soft clap cloud). */
sfx.applause = () => {
  const len = 2.6;
  const x = buf(len);
  for (let i = 0; i < 260; i++) {
    const t0 = rnd() * (len - 0.1);
    mix(x, env(bandpass(noiseBuf(0.03), 1200 + rnd() * 1400, 1.5), expDecay(120)), t0, 0.25 * Math.sin((Math.PI * t0) / len));
  }
  return reverb(x, 0.3, 1);
};
/** Fake-inspirational guru anthem: big bright pads, four-on-the-floor, rising arps. */
music.guruHype = () => {
  const k = drumKit();
  const ev = [];
  const prog = [[48, 55, 60, 64], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    for (let b = 0; b < 4; b++) ev.push([bar * 4 + b, k.kick, 0.5]);
    [1, 3].forEach((b) => ev.push([bar * 4 + b, k.snare, 0.18]));
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5 + 0.5, k.hat, 0.07]);
    ch.forEach((n) => ev.push([bar * 4, () => env(mix(osc(3.8, midi(n) * 1.003, 'saw'), osc(3.8, midi(n) * 0.997, 'saw'), 0, 1), adsr(0.3, 0.5, 0.6, 0.6)), 0.025]));
    ev.push([bar * 4, () => env(lowpass(osc(3.6, midi(ch[0] - 12), 'saw'), 400), adsr(0.02, 0.3, 0.7, 0.4)), 0.12]);
    for (let s = 0; s < 8; s++) ev.push([bar * 4 + s * 0.5, () => env(osc(0.25, midi(ch[s % 4] + 12), 'tri'), expDecay(9)), 0.05]);
  }
  return sequence({bpm: 120, bars: 8}, ev, {reverb: 0.35});
};
/** Early-morning bakery: warm plucked guitar-ish loop, gentle and hopeful. */
music.bakery = () => {
  const ev = [];
  const prog = [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5].forEach((b, i) => ev.push([bar * 4 + b, () => pluck(midi(ch[[0, 2, 1, 3, 2, 1, 3, 2][i]]), 1.4, 0.4), 0.18]));
    ev.push([bar * 4, () => env(osc(3.8, midi(ch[0] - 12), 'sine'), adsr(0.05, 0.5, 0.6, 0.6)), 0.12]);
    if (bar % 2 === 1) ev.push([bar * 4 + 2, () => glock(ch[3] + 12), 0.06]);
  }
  return sequence({bpm: 84, bars: 8}, ev, {reverb: 0.3});
};

// ---------- FINN STICKS #10 "DOPAMINE." (the rush, the boxes, the craving) ----------
/** "Order confirmed!" – a glossy rising sparkle chime (the hit). */
sfx.orderDing = () => {
  const x = buf(1.6);
  [76, 80, 83, 88, 92].forEach((n, i) => mix(x, env(mix(osc(1.2, midi(n)), osc(1.2, midi(n) * 2.01), 0, 0.3), expDecay(4)), i * 0.06, 0.32));
  for (let i = 0; i < 16; i++) mix(x, env(osc(0.1, 3000 + rnd() * 3000), expDecay(40)), 0.2 + rnd() * 0.8, 0.08);
  return reverb(x, 0.35, 1.1);
};
/** Two-tone doorbell. */
sfx.doorbell = () => {
  const x = buf(1.6);
  [[76, 0], [72, 0.45]].forEach(([n, t0]) => mix(x, env(mix(osc(1.1, midi(n)), osc(1.1, midi(n) * 2.76), 0, 0.2), expDecay(3)), t0, 0.5));
  return reverb(x, 0.3, 0.9);
};
/** Packing tape ripped off a box. */
sfx.tapeRip = () => {
  const len = 0.7;
  const x = buf(len);
  for (let i = 0; i < 70; i++) mix(x, env(bandpass(noiseBuf(0.02), 1500 + rnd() * 2500, 2), expDecay(90)), (i / 70) * 0.55 + rnd() * 0.01, 0.35);
  return x;
};
/** Craving: a low throbbing pulse under thin glassy tones that never resolve. */
music.craving = () => {
  const ev = [];
  const prog = [[40, 59, 66], [40, 60, 67], [38, 57, 64], [41, 60, 65]];
  for (let bar = 0; bar < 8; bar++) {
    const ch = prog[bar % 4];
    [0, 0.45, 2, 2.45].forEach((b, i) => ev.push([bar * 4 + b, () => env(lowpass(osc(0.5, midi(ch[0] - 12), 'sine'), 200), expDecay(9)), i % 2 ? 0.25 : 0.4]));
    ev.push([bar * 4, () => env(mix(osc(4, midi(ch[1] + 12) * 1.003), osc(4, midi(ch[2] + 12) * 0.997), 0, 0.7), adsr(1.2, 0.5, 0.6, 1)), 0.05]);
    if (bar % 2) ev.push([bar * 4 + 3, () => glock(ch[2] + 12), 0.04]);
  }
  return sequence({bpm: 72, bars: 8}, ev, {reverb: 0.6});
};

// ---------- write everything ----------
const lib = {sfx: {}, music: {}};
for (const [group, table] of [['sfx', sfx], ['music', music]]) {
  const dir = path.join('public', group);
  fs.mkdirSync(dir, {recursive: true});
  for (const [name, make] of Object.entries(table)) {
    let x = make();
    if (group === 'sfx') x = normalize(fades(x), 0.85);
    writeWav(path.join(dir, `${name}.wav`), x);
    lib[group][name] = {file: `${group}/${name}.wav`, duration: Math.round((x.length / SR) * 1000) / 1000};
    console.log(`${group}/${name}.wav  ${(x.length / SR).toFixed(2)}s`);
  }
}
// Free CC0 / public-domain files (Finn Sticks only; every file logged in public/sfx-free/LICENSES.md)
const freeDir = path.join('public', 'sfx-free');
if (fs.existsSync(freeDir)) {
  for (const f of fs.readdirSync(freeDir).filter((n) => n.endsWith('.wav')).sort()) {
    const b = fs.readFileSync(path.join(freeDir, f));
    let byteRate = 0;
    let dataLen = 0;
    for (let o = 12; o + 8 <= b.length; ) {
      const id = b.toString('ascii', o, o + 4);
      const size = b.readUInt32LE(o + 4);
      if (id === 'fmt ') byteRate = b.readUInt32LE(o + 16);
      if (id === 'data') {
        dataLen = Math.min(size, b.length - o - 8);
        break;
      }
      o += 8 + size + (size % 2);
    }
    const name = f.replace(/\.wav$/, '');
    if (lib.sfx[name]) throw new Error(`free sound ${f} clashes with a generated sfx name`);
    lib.sfx[name] = {file: `sfx-free/${f}`, duration: byteRate ? Math.round((dataLen / byteRate) * 1000) / 1000 : 1};
    console.log(`sfx-free/${f}  ${lib.sfx[name].duration}s (CC0)`);
  }
}
fs.mkdirSync('src/generated', {recursive: true});
fs.writeFileSync('src/generated/audio-library.json', JSON.stringify(lib, null, 2));
console.log('wrote src/generated/audio-library.json');
