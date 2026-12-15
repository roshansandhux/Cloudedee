// fin29 version B timing kit: lines/env from the B voice track (fin29_lines.json / fin29_env.json), Finn narrator in the corner.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {clamp, useSec} from '../../styles/stickstory/core';
import {Egg} from '../fin23-later/kit';
import L25 from './fin29_lines.json';
import E25 from './fin29_env.json';
export type Line = {id: string; who: string; t: number; t2: number; text: string};
export const LINES: Line[] = (L25 as any).lines;
export const ENV: number[] = (E25 as any).v;
export const DUR: number = (L25 as any).duration;
const IDX: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
export const T = (id: string, frac = 0) => { const l = IDX[id]; if (!l) throw new Error('no line ' + id); return l.t + (l.t2 - l.t) * frac; };
export const T2 = (id: string) => IDX[id].t2;
export const W = (id: string, word: string) => { const l = IDX[id]; const k = l.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? l.t : l.t + (l.t2 - l.t) * (k / l.text.length); };
export const END = DUR + 0.6;
export const useTalk = (who: string) => { const {s, f} = useSec();
  const on = LINES.some((l) => l.who === who && s >= l.t - 0.03 && s <= l.t2 + 0.03); if (!on) return 0;
  const v = ENV[Math.min(ENV.length - 1, Math.max(0, f))] ?? 0; return v < 0.06 ? 0 : Math.min(1, 0.12 + v * 0.95); };
/** Finn narrator peeking in bottom-left while he talks (lip-synced) */
export const Narrator: React.FC<{hide?: boolean}> = ({hide}) => { const {s} = useSec(); const talk = useTalk('finn');
  let vis = 0; for (const q of LINES) if (q.who === 'finn') vis = Math.max(vis, Math.min(interpolate(s, [q.t - 0.7, q.t - 0.15], [0, 1], clamp), interpolate(s, [q.t2 + 1.2, q.t2 + 1.7], [1, 0], clamp)));
  if (hide || vis <= 0) return null;
  return <AbsoluteFill style={{pointerEvents: 'none'}}><svg width={1920} height={1080}>
    <g transform={`translate(${120 - (1 - vis) * 300},${1120 + (1 - vis) * 40}) rotate(${10 - vis * 5 + Math.sin(s * 1.3) * 1.5})`}>
      <Egg x={0} y={0} s={0.82} look="finn" mood="neutral" talk={talk} pose={talk > 0.5 && Math.sin(s * 2) > 0.6 ? 'point' : 'down'} lookX={0.6} lookY={-0.2} />
    </g></svg></AbsoluteFill>; };
