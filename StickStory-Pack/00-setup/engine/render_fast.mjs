// usage (from engine/): PUBLIC_DIR=<dir> node render_fast.mjs <CompId> <out.mp4> <mix.wav> [chunk seconds=60]
// Same result as tools/render_long.sh (muted chunks, resumable, lossless join, one audio mux) but uses the Remotion API directly: about 2x faster than the CLI here.
import {createRequire} from 'node:module'; const r = createRequire(import.meta.url);
import fs from 'node:fs'; import path from 'node:path'; import {execFileSync} from 'node:child_process';
const {bundle} = r('@remotion/bundler'), {openBrowser, renderMedia, selectComposition} = r('@remotion/renderer');
const [id, out, mix, ch = '60'] = process.argv.slice(2); const D = path.join(path.dirname(out), '.chunks_' + id); fs.mkdirSync(D, {recursive: true});
const root = '/opt/pw-browsers'; let browserExecutable;
try { const b = path.join(root, fs.readdirSync(root).find((d) => /^chromium_headless_shell-\d/.test(d))); browserExecutable = path.join(b, fs.readdirSync(b).find((x) => x.startsWith('chrome-headless-shell')), 'chrome-headless-shell'); } catch {}
const B = path.join(D, 'bundle_fast'); fs.rmSync(B, {recursive: true, force: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: process.env.PUBLIC_DIR, outDir: B});
const inputProps = {withAudio: false}; const composition = await selectComposition({serveUrl, id, inputProps, browserExecutable});
const N = composition.durationInFrames, n = +ch * composition.fps, list = [];
for (let i = 0, s = 0; s < N; i++, s += n) {
  const e = Math.min(N - 1, s + n - 1), f = path.join(D, `part_${String(i).padStart(3, '0')}.mp4`); list.push(`file '${f}'`);
  if (fs.existsSync(f) && fs.statSync(f).size) continue;
  const t = Date.now(), tmp = path.join(D, 'tmp_fast.mp4');
  const br = await openBrowser('chrome', {browserExecutable}); // fresh browser per chunk keeps memory low
  await renderMedia({serveUrl, composition, inputProps, puppeteerInstance: br, frameRange: [s, e], codec: 'h264', crf: 23, imageFormat: 'jpeg', jpegQuality: 92, muted: true, concurrency: 4, outputLocation: tmp});
  await br.close({silent: true}); fs.renameSync(tmp, f); console.log(`part ${i} (${s}-${e} of ${N}) ${((Date.now() - t) / 1000).toFixed(0)} s`);
}
fs.writeFileSync(path.join(D, 'list.txt'), list.join('\n') + '\n');
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(D, 'list.txt'), '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', out]);
fs.rmSync(B, {recursive: true, force: true}); console.log('DONE', out); process.exit(0);
