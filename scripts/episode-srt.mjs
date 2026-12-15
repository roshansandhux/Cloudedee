// Writes out/<ep>.srt (every spoken line with its exact time) – used by AutoClip and for YouTube's own subtitle upload.
// Usage: npm run srt -- fs02
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {build} from 'esbuild';

const ep = process.argv[2];
if (!ep) throw new Error('usage: npm run srt -- <episode id>');
fs.mkdirSync('out', {recursive: true});
const tmp = path.resolve('out', `.srt-${ep}.cjs`);
await build({entryPoints: ['scripts/lib/srt-entry.tsx'], bundle: true, platform: 'node', outfile: tmp, logLevel: 'error', external: ['remotion', 'react', '@remotion/*'], loader: {'.json': 'json'}});
let raw;
try {
  raw = execFileSync(process.execPath, ['--unhandled-rejections=warn', tmp], {env: {...process.env, EP_ID: ep}, stdio: ['ignore', 'pipe', 'ignore']}).toString();
} finally {
  fs.rmSync(tmp, {force: true});
}
const data = JSON.parse(raw.split('@@JSON')[1].split('\n')[0]);
const ts = (s) => {
  const ms = Math.round(s * 1000);
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
const srt = data.lines.map((l, i) => `${i + 1}\n${ts(l.start)} --> ${ts(l.end)}\n${l.text}\n`).join('\n');
fs.writeFileSync(`out/${ep}.srt`, srt);
fs.writeFileSync(`out/${ep}.lines.json`, JSON.stringify(data, null, 1));
console.log(`out/${ep}.srt  (${data.lines.length} lines, ${data.duration.toFixed(1)} s)`);
if (data.chapters) console.log(`chapters:\n${data.chapters.join("\n")}`);
