// bundled ad hoc – prints every scene's cues, beats and lines with episode times (seconds), for cutting Shorts
import {getEpisode} from '../../src/episodes/registry';
import {buildEpisode} from '../../src/engine/episode';

const ep = buildEpisode(getEpisode(process.env.EP_ID as string));
for (const sc of ep.scenes as any[]) {
  const rows: [number, string][] = [];
  for (const [k, v] of Object.entries(sc.local.cues as Record<string, number>)) rows.push([(sc.from + v) / 30, 'cue ' + k]);
  for (const [k, v] of Object.entries(sc.local.beats as Record<string, {start: number; end: number}>)) rows.push([(sc.from + v.start) / 30, `beat ${k} → ${((sc.from + v.end) / 30).toFixed(1)}`]);
  for (const l of sc.local.lines) rows.push([(sc.from + l.start) / 30, `LINE ${l.id} → ${((sc.from + l.end) / 30).toFixed(1)} ${l.text}`]);
  rows.sort((a, b) => a[0] - b[0]);
  console.log(`== ${sc.title} @ ${(sc.from / 30).toFixed(1)}`);
  for (const [t, s] of rows) console.log(`  ${t.toFixed(1)}  ${s}`);
}
