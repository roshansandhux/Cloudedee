// Runs the HyperFrames CLI with usage tracking switched off (the owner has not agreed to send usage data).
// Usage:  npm run hf -- <command> ...     e.g.  npm run hf -- render hyperframes/title-card
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const pkg = require.resolve('hyperframes/package.json');
const bin = path.join(path.dirname(pkg), require('hyperframes/package.json').bin.hyperframes ?? 'bin/hyperframes.js');
let ffmpeg;
try {
  ffmpeg = require('ffmpeg-static');
} catch {}
const env = {...process.env, HYPERFRAMES_NO_TELEMETRY: '1', DO_NOT_TRACK: '1'};
if (ffmpeg && !env.FFMPEG_PATH) env.FFMPEG_PATH = ffmpeg;
const r = spawnSync(process.execPath, [bin, ...process.argv.slice(2)], {stdio: 'inherit', env});
process.exit(r.status ?? 1);
