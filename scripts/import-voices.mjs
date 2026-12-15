// Usage: npm run voices:import -- ep01
// 1. reads episodes/<ep>/downloads.json  ({ "lineId": "https://...content_url" })
// 2. downloads each clip with curl into episodes/<ep>/raw/ (skips ones already downloaded)
// 3. converts to mono 44.1 kHz 16-bit WAV in public/voices/<ep>/<lineId>.wav
// 4. writes src/generated/voices/<ep>.json with duration + per-frame loudness (for lip-sync)
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {ffmpeg} from './lib/ffmpeg.mjs';
import {readWav, writeWav} from './lib/wav.mjs';

const FPS = 30;
const ep = process.argv[2];
if (!ep) {
  console.error('Usage: npm run voices:import -- <episode-id>  (e.g. ep01)');
  process.exit(1);
}
const epDir = path.join('episodes', ep);
const dlFile = path.join(epDir, 'downloads.json');
const downloads = fs.existsSync(dlFile) ? JSON.parse(fs.readFileSync(dlFile, 'utf8')) : {};
// Optional: urls.txt (one ElevenLabs content_url per line) + sessions.json ({lineId: session_id}).
// The session id is part of each content_url, so URLs can be pasted in any order.
const urlsFile = path.join(epDir, 'urls.txt');
const sessFile = path.join(epDir, 'sessions.json');
if (fs.existsSync(urlsFile) && fs.existsSync(sessFile)) {
  const bySession = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(sessFile, 'utf8'))).map(([id, s]) => [s, id]));
  for (const url of fs.readFileSync(urlsFile, 'utf8').split(/\s+/).filter(Boolean)) {
    const m = url.match(/content_generation\/([^/]+)\//);
    const id = m && bySession[m[1]];
    if (id && !downloads[id]) downloads[id] = url;
    else if (!id) console.warn(`no line for url ${url.slice(0, 90)}...`);
  }
}
const rawDir = path.join(epDir, 'raw');
const outDir = path.join('public', 'voices', ep);
const manifestFile = path.join('src', 'generated', 'voices', `${ep}.json`);
fs.mkdirSync(rawDir, {recursive: true});
fs.mkdirSync(outDir, {recursive: true});
fs.mkdirSync(path.dirname(manifestFile), {recursive: true});

// Free local TTS (scripts/tts-local.py) leaves WAVs in raw/ – import those too.
for (const f of fs.existsSync(rawDir) ? fs.readdirSync(rawDir) : []) {
  const m = f.match(/^(.+)\.wav$/);
  if (m && !downloads[m[1]]) downloads[m[1]] = 'local';
}
// Per-character voice effects (cast.json "voiceFx"). Shadow Finn = Finn pitched down 4 semitones + ghostly echo.
const cast = JSON.parse(fs.readFileSync('src/cast.json', 'utf8'));
const linesFile = path.join(epDir, 'lines.json');
const whoOf = fs.existsSync(linesFile) ? Object.fromEntries(JSON.parse(fs.readFileSync(linesFile, 'utf8')).map((l) => [l.id, l.who])) : {};
// ffmpeg part (pitch) + JS part (echo/warmth – the ffmpeg inside Remotion has no echo/EQ filters).
const VOICE_FX = {
  shadow: {
    af: 'aresample=24000,asetrate=24000*0.7937,aresample=44100,atempo=1.26,',
    js: (x, sr) => echo(onePole(x, sr, 4800), sr, [[0.09, 0.32], [0.21, 0.2], [0.37, 0.12], [0.55, 0.07]]),
  },
  // fs02+: "horror voice" – same pitch-down, plus a demonic ring-modulated undertone and a breathy whisper double.
  shadowDemon: {
    af: 'aresample=24000,asetrate=24000*0.7937,aresample=44100,atempo=1.26,',
    js: (x, sr) => echo(demon(onePole(x, sr, 5200), sr), sr, [[0.09, 0.3], [0.21, 0.19], [0.37, 0.11], [0.55, 0.06], [0.8, 0.035]]),
  },
  // fs02 re-render+ (owner picked sample "B – Demon Double"): Finn −4 semitones (clean, rubberband) + a growl one octave lower
  // underneath, presence EQ so words stay clear, only a short room (the old long echo smeared the words).
  shadowDemon2: {
    af:
      'aresample=44100,asplit[a][b];[a]rubberband=pitch=0.794:pitchq=quality[x];' +
      '[b]rubberband=pitch=0.5:pitchq=quality,lowpass=f=1400,volume=4,asoftclip=type=tanh,volume=0.3[y];' +
      '[x][y]amix=inputs=2:weights=1 0.6:normalize=0,highpass=f=55,equalizer=f=320:t=o:w=1:g=-3,' +
      'equalizer=f=2900:t=o:w=1.2:g=5,acompressor=threshold=-22dB:ratio=3:attack=5:release=120:makeup=3,' +
      'aecho=0.85:0.6:32|58:0.13|0.08,',
    js: (x) => x,
  },
  narrator: {af: '', js: (x, sr) => echo(warmth(x, sr, 0.35), sr, [[0.035, 0.07], [0.06, 0.05]])},
};
function onePole(x, sr, fc) {
  const a = 1 - Math.exp((-2 * Math.PI * fc) / sr);
  let y = 0;
  return x.map((v) => (y += a * (v - y)));
}
/** add a low-passed copy = gentle bass warmth */
function warmth(x, sr, amt) {
  const lo = onePole(x, sr, 180);
  return x.map((v, i) => v + lo[i] * amt);
}
/** demonic layers: ring-mod growl (sub-audio wobble) + whisper made from the voice's own envelope */
function demon(x, sr) {
  let seed = 99;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
  let envF = 0;
  const lo = onePole(x, sr, 220);
  const out = new Float32Array(x.length);
  let n1 = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / sr;
    envF += (Math.abs(x[i]) - envF) * 0.004;
    const growl = x[i] * Math.sin(2 * Math.PI * 47 * t) * 0.32 + lo[i] * Math.sin(2 * Math.PI * 23 * t) * 0.5;
    const nz = rnd();
    n1 += (nz - n1) * 0.35; // darker noise
    const breath = (nz - n1) * envF * 1.6;
    out[i] = x[i] + growl + breath;
  }
  return out;
}
function echo(x, sr, taps) {
  const out = Float32Array.from(x);
  for (const [d, g] of taps) {
    const o = Math.round(d * sr);
    for (let i = o; i < out.length; i++) out[i] += x[i - o] * g;
  }
  return out;
}

const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};

/** Per-frame loudness 0..100, normalised to the clip's own loud parts, smoothed for nice mouth shapes. */
function envelope(data, sr) {
  const hop = sr / FPS;
  const frames = Math.ceil(data.length / hop);
  const rms = [];
  for (let f = 0; f < frames; f++) {
    const s = Math.floor(f * hop);
    const e = Math.min(data.length, Math.floor((f + 1) * hop));
    let sum = 0;
    for (let i = s; i < e; i++) sum += data[i] * data[i];
    rms.push(Math.sqrt(sum / Math.max(1, e - s)));
  }
  const sorted = [...rms].sort((a, b) => a - b);
  const ref = sorted[Math.floor(sorted.length * 0.95)] || 1;
  const gate = ref * 0.12;
  const out = [];
  let prev = 0;
  for (const v of rms) {
    let x = v < gate ? 0 : Math.min(1, (v - gate) / (ref - gate));
    x = Math.pow(x, 0.7);
    // fast attack, slower release
    prev = x > prev ? x : prev * 0.55 + x * 0.45;
    out.push(Math.round(prev * 100));
  }
  return out;
}

/** Trim leading/trailing silence info (seconds) so timing can ignore dead air. */
function trimInfo(data, sr) {
  const th = 0.01;
  let a = 0;
  while (a < data.length && Math.abs(data[a]) < th) a++;
  let b = data.length - 1;
  while (b > a && Math.abs(data[b]) < th) b--;
  return {lead: a / sr, tail: (data.length - 1 - b) / sr};
}

for (const [id, url] of Object.entries(downloads)) {
  if (!url) continue;
  if (manifest[id] && fs.existsSync(path.join(outDir, `${id}.wav`))) continue; // already imported
  const local = url === 'local';
  const raw = path.join(rawDir, local ? `${id}.wav` : `${id}.mp3`);
  const wav = path.join(outDir, `${id}.wav`);
  if (!fs.existsSync(raw)) {
    console.log(`downloading ${id}`);
    execFileSync('curl', ['-sSL', '--fail', '--retry', '3', '-o', raw, url], {stdio: 'inherit'});
  }
  // mono, 44.1 kHz, loudness-matched so every character sits at the same level
  const fx = VOICE_FX[cast[whoOf[id]]?.voiceFx];
  if (fx) {
    // 1) pitch + padding (so echoes are not cut off)  2) echo/warmth in JS  3) loudness below
    const tmp = path.join(rawDir, `${id}.fx.wav`);
    ffmpeg(['-i', raw, '-af', `${fx.af}apad=pad_dur=0.6`, '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', tmp]);
    const w = readWav(tmp);
    writeWav(tmp, fx.js(w.data, w.sampleRate).map((v) => v * 0.7), w.sampleRate);
    ffmpeg(['-i', tmp, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', wav]);
    fs.rmSync(tmp);
  } else ffmpeg(['-i', raw, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', wav]);
  const {sampleRate, data} = readWav(wav);
  const duration = data.length / sampleRate;
  manifest[id] = {
    file: `voices/${ep}/${id}.wav`,
    duration: Math.round(duration * 1000) / 1000,
    ...Object.fromEntries(Object.entries(trimInfo(data, sampleRate)).map(([k, v]) => [k, Math.round(v * 1000) / 1000])),
    env: envelope(data, sampleRate),
  };
  console.log(`  ${id}: ${duration.toFixed(2)}s`);
}

fs.writeFileSync(manifestFile, JSON.stringify(manifest));
console.log(`wrote ${manifestFile} (${Object.keys(manifest).length} lines)`);
