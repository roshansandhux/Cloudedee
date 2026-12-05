// Builds the sung/spoken vocal track for abc01 ("What's in My Alphabet Lunchbox?").
// Usage: node scripts/build-abc01-vocal.mjs   (then `npm run sfx` mixes it into music/lunchbox.wav)
//
// Inputs:
//   src/generated/abc01-song.json      word beats of every lyric line (written by `npm run sfx`)
//   episodes/abc01/vocal-lines.json    which voice clip sings which lyric line
//   episodes/abc01/clips.json          ElevenLabs word timestamps per clip ([word, start, end] in seconds)
//   public/voices/abc01/<id>.wav       the imported voice clips (npm run voices:import -- abc01)
// Output:
//   public/voices/abc01/vocal.wav      one mono track as long as the song, every word placed on its beat
//
// Each word of a clip is cut out and dropped on the beat where the karaoke strip lights that word, so the
// voice, the highlighted word and the lunchbox wiggles all land together. A word that is longer than its slot
// is sped up a little (ffmpeg atempo, keeps the pitch); anything still longer is faded out under the next word.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {ffmpegPath} from './lib/ffmpeg.mjs';
import {readWav, writeWav, SR} from './lib/wav.mjs';

const timing = JSON.parse(fs.readFileSync('src/generated/abc01-song.json', 'utf8'));
const lines = JSON.parse(fs.readFileSync('episodes/abc01/vocal-lines.json', 'utf8')).lines;
const clips = JSON.parse(fs.readFileSync('episodes/abc01/clips.json', 'utf8'));
const SPB = 60 / timing.bpm;
const FF = ffmpegPath();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'abcvocal-'));

const norm = (t) => t.toLowerCase().replace(/[^a-z]/g, '');
const byText = Object.fromEntries(Object.entries(lines).map(([id, l]) => [norm(l.text), id]));

/** Clip id for a lyric line. Round sounds ("d… d…") reuse the hint clip of that letter ("d… d… d…"). */
function clipFor(text) {
  const id = byText[norm(text)];
  if (id) return id;
  const m = text.match(/^([a-e])…/i);
  if (m) return `h_${m[1].toLowerCase()}`;
  return null;
}

const audio = {};
const load = (id) => (audio[id] ??= readWav(`public/voices/abc01/${id}.wav`).data);

/** Word segments of a clip in samples: [start, end) from ElevenLabs timestamps, gaps split between words. */
function segments(id) {
  const data = load(id);
  const w = clips[id].words;
  const n = w.length;
  const starts = w.map(([, s], i) => (i === 0 ? 0 : s));
  // a word ends where the next one starts (keeps breaths/consonant tails), the last one at the clip's end
  return w.map(([text], i) => {
    const s = Math.max(0, Math.floor(starts[i] * SR) - Math.floor(0.02 * SR));
    const e = i + 1 < n ? Math.floor(starts[i + 1] * SR) - Math.floor(0.02 * SR) : data.length;
    return {text, s, e: Math.max(s + 1, e)};
  });
}

/** Speed a chunk up by `factor` (> 1) with ffmpeg atempo, keeping the pitch. */
let k = 0;
function faster(x, factor) {
  const a = path.join(tmp, `in${k}.wav`);
  const b = path.join(tmp, `out${k++}.wav`);
  writeWav(a, x);
  const chain = [];
  let f = factor;
  while (f > 2) {
    chain.push('atempo=2');
    f /= 2;
  }
  chain.push(`atempo=${f.toFixed(4)}`);
  execFileSync(FF, ['-y', '-loglevel', 'error', '-i', a, '-filter:a', chain.join(','), '-ar', String(SR), '-ac', '1', b]);
  return readWav(b).data;
}

const total = timing.totalBeats * SPB + 2.5;
const out = new Float32Array(Math.ceil(total * SR));
const place = (x, at) => {
  const o = Math.round(at * SR);
  for (let i = 0; i < x.length && o + i < out.length; i++) if (o + i >= 0) out[o + i] += x[i];
};
const fadeEdges = (x, inS = 0.004, outS = 0.03) => {
  const a = Math.min(x.length, Math.floor(inS * SR));
  const r = Math.min(x.length, Math.floor(outS * SR));
  for (let i = 0; i < a; i++) x[i] *= i / a;
  for (let i = 0; i < r; i++) x[x.length - 1 - i] *= i / r;
  return x;
};

let placed = 0;
let squeezed = 0;
const missing = [];
for (const sec of timing.sections) {
  for (const line of sec.lines) {
    const id = clipFor(line.text);
    if (!id || !clips[id] || !fs.existsSync(`public/voices/abc01/${id}.wav`)) {
      missing.push(line.text);
      continue;
    }
    const data = load(id);
    const segs = segments(id);
    const words = line.words;
    const t0 = (sec.startBeat + line.at) * SPB;
    if (segs.length < words.length) {
      // can't match words one-to-one: place the clip as a whole at the line start
      place(fadeEdges(data.slice()), (sec.startBeat + words[0].beat) * SPB);
      placed++;
      continue;
    }
    for (let i = 0; i < words.length; i++) {
      const at = (sec.startBeat + words[i].beat) * SPB;
      const next = i + 1 < words.length ? (sec.startBeat + words[i + 1].beat) * SPB : t0 + (line.span + 1) * SPB;
      const slot = next - at;
      // the last song word takes the rest of the clip only if the clip has extra words (round reuses hint clip)
      const seg = segs[i];
      let x = data.slice(seg.s, i === words.length - 1 && segs.length > words.length ? segs[i].e : seg.e);
      let dur = x.length / SR;
      if (dur > slot * 0.97) {
        const factor = Math.min(1.45, dur / (slot * 0.95));
        if (factor > 1.03) {
          x = faster(x, factor);
          squeezed++;
        }
        dur = x.length / SR;
        if (dur > slot) x = x.slice(0, Math.floor(slot * SR));
      }
      place(fadeEdges(x), at);
    }
    placed++;
  }
}

// gentle peak limit
let peak = 0;
for (const v of out) peak = Math.max(peak, Math.abs(v));
if (peak > 0.95) for (let i = 0; i < out.length; i++) out[i] *= 0.95 / peak;
writeWav('public/voices/abc01/vocal.wav', out);
fs.rmSync(tmp, {recursive: true, force: true});
console.log(`vocal.wav ${total.toFixed(1)}s · ${placed} lines placed · ${squeezed} words sped up`);
if (missing.length) console.log(`no clip for: ${missing.join(' | ')}`);
