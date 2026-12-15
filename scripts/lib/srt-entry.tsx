// bundled by scripts/episode-srt.mjs – prints every spoken line of an episode with its exact time (JSON)
import {getEpisode} from '../../src/episodes/registry';
import {buildEpisode, chapters} from '../../src/engine/episode';

const ep = buildEpisode(getEpisode(process.env.EP_ID as string));
const out: {id: string; who: string; text: string; start: number; end: number}[] = [];
for (const sc of ep.scenes as any[]) {
  for (const l of sc.local.lines) out.push({id: l.id, who: l.who, text: String(l.text).replace(/\[[^\]]*\]\s*/g, ''), start: (sc.from + l.start) / 30, end: (sc.from + l.end) / 30});
}
console.log('@@JSON' + JSON.stringify({duration: ep.duration / 30, chapters: chapters(ep), lines: out}));
