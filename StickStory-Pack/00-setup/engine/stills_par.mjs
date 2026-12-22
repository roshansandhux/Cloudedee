// parallel stills: node stills_par.mjs <comp> <outdir> <frames> <scale>
import {bundle} from '@remotion/bundler'; import {openBrowser, renderStill, selectComposition} from '@remotion/renderer'; import fs from 'node:fs'; import path from 'node:path';
const [comp, out, frames, scale = '0.33'] = process.argv.slice(2);
const b = fs.readdirSync('/opt/pw-browsers').filter((d) => /^chromium_headless_shell-\d/.test(d)).map((d) => { const base = `/opt/pw-browsers/${d}`; const sub = fs.readdirSync(base).find((x) => x.startsWith('chrome-headless-shell')); return `${base}/${sub}/chrome-headless-shell`; })[0];
const serveUrl = await bundle({entryPoint: path.join(process.cwd(), 'src/index.ts'), publicDir: process.env.PUBLIC_DIR || 'public'});
const br = await openBrowser('chrome', {browserExecutable: b}); const c = await selectComposition({serveUrl, id: comp, puppeteerInstance: br, inputProps: {withAudio: false}});
const q = frames.split(',').map(Number);
await Promise.all(Array.from({length: Number(process.env.STILL_W || 4)}).map(async () => { while (q.length) { const f = q.shift(); try { await renderStill({serveUrl, composition: c, frame: f, output: `${out}/${comp}_${String(f).padStart(5, '0')}.jpg`, imageFormat: 'jpeg', jpegQuality: 80, scale: Number(scale), puppeteerInstance: br, inputProps: {withAudio: false}}); } catch (e) { console.log('ERR', f, String(e).slice(0, 300)); } } }));
await br.close({silent: true}); fs.rmSync(serveUrl, {recursive: true, force: true}); console.log('done');
