// Sketchfab: find, check and download 3D models.
//   node scripts/sketchfab.mjs search "woolly mammoth" [count]
//   node scripts/sketchfab.mjs info <modelId>
//   node scripts/sketchfab.mjs download <modelId> <folder>     (needs a Sketchfab API token)
// The token is never stored here: the cloud environment adds it to requests to api.sketchfab.com.
import {execFileSync} from 'node:child_process';
import {mkdirSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';

const API = 'https://api.sketchfab.com/v3';
const curl = (args) => execFileSync('curl', ['-sS', '--fail-with-body', '-m', '300', ...args], {maxBuffer: 1 << 28, encoding: 'utf8'});
const get = (path) => JSON.parse(curl([API + path]));
const die = (m) => { console.error(m); process.exit(1); };
const modelId = (s) => (/^[0-9a-f]{32}$/.test(s || '') ? s : die('Give a 32-character model id (from search).'));
const credit = (m) => `"${m.name}" by ${m.user?.displayName || m.user?.username} (${m.viewerUrl}), licence: ${m.license?.label || 'not stated'}`;

const [cmd, arg, extra] = process.argv.slice(2);
if (cmd === 'search' && arg) {
  const q = new URLSearchParams({type: 'models', q: arg, downloadable: 'true', count: String(Math.min(24, Number(extra) || 10))});
  for (const m of get(`/search?${q}`).results) console.log(`${m.uid}  ${credit(m)}, ${m.faceCount} faces`);
} else if (cmd === 'info') {
  const m = get(`/models/${modelId(arg)}`);
  console.log(credit(m));
  console.log(`downloadable: ${m.isDownloadable}, faces: ${m.faceCount}, animations: ${m.animationCount}`);
  console.log(m.license?.requirements || '');
} else if (cmd === 'download' && extra) {
  const id = modelId(arg), m = get(`/models/${id}`), links = get(`/models/${id}/download`);
  const kind = links.glb ? 'glb' : links.gltf ? 'gltf' : die('No glTF download for this model.');
  const dir = resolve(extra), file = join(dir, kind === 'glb' ? `${id}.glb` : `${id}.zip`);
  mkdirSync(dir, {recursive: true});
  curl(['-L', '-o', file, links[kind].url]);
  writeFileSync(join(dir, `${id}.credit.txt`), credit(m) + '\n');
  console.log(`Saved ${file}\n${credit(m)}`);
} else die('Use: search "words" [count] | info <modelId> | download <modelId> <folder>');
