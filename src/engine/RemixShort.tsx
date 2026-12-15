import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {buildEpisode} from './episode';
import {getEpisode} from '../episodes/registry';
import {AudioTracks, EpisodePlayer} from './EpisodePlayer';
import {FPS, type Line, type MusicName, type Schedule, type VoiceManifest} from './timeline';
import {Letterbox} from '../components/Letterbox';
import {FullEpisodeButton} from '../fx/fx';
import {useCurrentFrame} from 'remotion';

/**
 * A 9:16 Short REWRITTEN for social: the pictures come from windows of a finished episode (re-framed vertically
 * by Stage), the old narration is dropped, and a NEW narration (its own voices file) is laid on top.
 * Original character lines can be kept per part; the episode's sfx in each window are kept; music is one new bed.
 */
export type RemixPart = {
  from: number; // seconds into the episode
  to: number;
  narr?: {id: string; at: number}[]; // new narration lines, seconds into the part
  keep?: string[]; // original line ids whose audio stays (e.g. a character line)
  music?: MusicName | null; // switch the music bed at the start of this part
  musicVol?: number;
  sfx?: boolean; // keep the episode's sfx in this window (default true)
  sfxVol?: number;
};
export type RemixDef = {id: string; episode: string; voices: VoiceManifest; parts: RemixPart[]; tail?: number};

export function buildRemix(def: RemixDef) {
  const ep = buildEpisode(getEpisode(def.episode));
  const g = ep.global;
  const lines: Line[] = [];
  const sfx: Schedule['sfx'] = [];
  const music: Schedule['music'] = [];
  const parts: {start: number; len: number; from: number}[] = [];
  let t = 0;
  for (const p of def.parts) {
    const from = Math.round(p.from * FPS);
    let len = Math.round((p.to - p.from) * FPS);
    // new narration
    for (const n of p.narr ?? []) {
      const clip = def.voices[n.id];
      if (!clip) continue;
      const s = t + Math.round(n.at * FPS);
      const dur = Math.ceil(clip.duration * FPS);
      lines.push({id: n.id, who: 'fsNarrator', text: '', start: s, end: s + dur, audioStart: s, clip, missing: false});
    }
    // kept character lines
    for (const id of p.keep ?? []) {
      const l = g.lines.find((x) => x.id === id);
      if (l) lines.push({...l, start: l.start - from + t, end: l.end - from + t, audioStart: l.audioStart - from + t});
    }
    if (p.sfx !== false)
      for (const x of g.sfx) if (x.start >= from && x.start < from + len - 6) sfx.push({...x, start: x.start - from + t, vol: x.vol * (p.sfxVol ?? 1)});
    if (p.music !== undefined) music.push({name: p.music, start: t, vol: p.musicVol ?? 0.5});
    parts.push({start: t, len, from});
    t += len;
  }
  const duration = t + Math.round((def.tail ?? 0) * FPS);
  const schedule: Schedule = {duration, lines, sfx, music, cues: {}, beats: {}};
  return {parts, schedule, duration};
}

export const RemixShort: React.FC<{def: RemixDef}> = ({def}) => {
  const r = useMemo(() => buildRemix(def), [def]);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {r.parts.map((p, i) => (
        <Sequence key={i} from={p.start} durationInFrames={p.len} name={`part${i + 1}`}>
          <Sequence from={-p.from} layout="absolute-fill">
            <EpisodePlayer episodeId={def.episode} letterbox={false} audio={false} />
          </Sequence>
        </Sequence>
      ))}
      <AudioTracks schedule={r.schedule} />
      {f > r.duration - 7 * FPS && <FullEpisodeButton frame={f} />}
      <Letterbox size={22} />
    </AbsoluteFill>
  );
};
