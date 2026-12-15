// Finds an ffmpeg to use, best first:
//   1. $FFMPEG_PATH (if you want a specific one)
//   2. the full FFmpeg build from the `ffmpeg-static` npm package (installed by `npm install`, every filter incl. aecho/equalizer/tile)
//   3. a system ffmpeg on the PATH
//   4. the small ffmpeg inside node_modules/@remotion/compositor-* (always there, but missing some filters)
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {execFileSync, spawnSync} from 'node:child_process';

const require = createRequire(import.meta.url);
let cached;

function works(bin) {
  try {
    execFileSync(bin, ['-version'], {stdio: 'ignore', env: envFor(bin)});
    return true;
  } catch {
    return false;
  }
}

function remotionFfmpeg() {
  const base = path.resolve('node_modules/@remotion');
  if (!fs.existsSync(base)) return null;
  for (const d of fs.readdirSync(base).filter((x) => x.startsWith('compositor-'))) {
    const bin = path.join(base, d, process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg');
    if (fs.existsSync(bin) && works(bin)) return bin;
  }
  return null;
}

export function ffmpegPath() {
  if (cached) return cached;
  const candidates = [];
  if (process.env.FFMPEG_PATH) candidates.push(process.env.FFMPEG_PATH);
  try {
    const p = require('ffmpeg-static');
    if (p) candidates.push(p);
  } catch {}
  candidates.push('ffmpeg');
  for (const c of candidates) if (works(c)) return (cached = c);
  const r = remotionFfmpeg();
  if (r) return (cached = r);
  throw new Error('No working ffmpeg found (run `npm install` to get ffmpeg-static)');
}

/** true when the ffmpeg in use has the full filter set (aecho, equalizer, tile …). */
export function hasFilter(name) {
  const bin = ffmpegPath();
  const r = spawnSync(bin, ['-hide_banner', '-filters'], {env: envFor(bin)});
  return new RegExp(`\\s${name}\\s`).test(String(r.stdout ?? ''));
}

export function envFor(bin) {
  if (!bin.includes('compositor-')) return process.env;
  const dir = path.dirname(bin);
  return {...process.env, LD_LIBRARY_PATH: [dir, process.env.LD_LIBRARY_PATH].filter(Boolean).join(':'), DYLD_LIBRARY_PATH: dir};
}

export function ffmpeg(args) {
  const bin = ffmpegPath();
  execFileSync(bin, ['-hide_banner', '-loglevel', 'error', '-y', ...args], {stdio: ['ignore', 'inherit', 'inherit'], env: envFor(bin)});
}

/** Run ffmpeg and return its log output (stderr) – used for measurement passes. */
export function ffmpegCapture(args) {
  const bin = ffmpegPath();
  const r = spawnSync(bin, ['-hide_banner', '-y', ...args], {env: envFor(bin), maxBuffer: 64 * 1024 * 1024});
  return String(r.stderr ?? '');
}
