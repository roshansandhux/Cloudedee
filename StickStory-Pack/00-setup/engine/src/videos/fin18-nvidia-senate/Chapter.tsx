// fin18 (from fin17) reusable chapter template: background + floor + Finn (left) + an auto "speaker slot" on the right that always shows whoever
// (tyler/ruth/gigi/gavin/swipe) spoke last in this chapter, so every speaker is on screen while talking. Camera glides between Finn and the slot.
// Each chapter passes its own painted set (bg) and its own animated visual (vis). Fictional characters only.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {Cam, K, prog, useSec} from '../../styles/stickstory/core';
import {Swipe} from '../fin08-nvidia/kit';
import {Gigi} from '../fin08-nvidia/kit';
import {ChapterCard, FINN18, Floor, Gavin, hold, Line, LINES, RUTH18, TYLER18, useTalk, Who} from './kit';

export type Ov = Record<string, {p?: string; e?: string; fp?: string; fe?: string}>;
const SIDE = ['tyler', 'ruth', 'gigi', 'gavin', 'swipe'];
const autoE = (l: Line) => /\?!|!\?/.test(l.text) ? 'shock' : l.text.includes('?') ? 'worried' : l.text.includes('!') ? 'laugh' : l.who === 'ruth' ? 'smirk' : 'focused';
const autoP = (l: Line, i: number) => l.who === 'ruth' ? (i % 2 ? 'point' : 'present') : l.text.includes('?') ? 'shrug' : l.text.includes('!') ? 'armsUp' : (i % 2 ? 'present' : 'idle');

export const Chapter: React.FC<{from: string; to?: string; n?: number; year?: string; title?: string; color?: string; bg: React.ReactNode; floor?: [string, string];
  vis?: React.ReactNode; over?: React.ReactNode; ov?: Ov; slotX?: number; finnX?: number; zoom?: number}> =
  ({from, to, n, year, title, color = '#ffcf3a', bg, floor = ['#3a3a44', '#5a5a64'], vis, over, ov = {}, slotX = 1720, finnX = 290, zoom = 1.06}) => {
  const {s} = useSec(); const i0 = LINES.findIndex((l) => l.id === from); const i1 = to ? LINES.findIndex((l) => l.id === to) : LINES.length;
  const lines = LINES.slice(i0, i1); const t0 = lines[0].t;
  const side = lines.filter((l) => SIDE.includes(l.who));
  const cur = [...side].reverse().find((l) => s >= l.t - 0.4);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, ...lines.map((l) => SIDE.includes(l.who) ? {t: l.t, x: 1130, y: 540, z: zoom} : {t: l.t, x: 960, y: 540, z: 1.0})];
  const finnL = lines.filter((l) => l.who === 'finn');
  const fPoses = [{t: 0, p: 'present'}, ...finnL.map((l, i) => ({t: l.t, p: ov[l.id]?.fp ?? (i % 3 === 1 ? 'point' : i % 3 === 2 ? 'shrug' : 'present')})), ...side.map((l) => ({t: l.t, p: ov[l.id]?.fp ?? 'idle'}))].sort((a, b) => a.t - b.t);
  const fExprs = [{t: 0, e: 'focused'}, ...finnL.map((l) => ({t: l.t, e: ov[l.id]?.fe ?? (l.text.includes('!') ? 'happy' : 'focused')})), ...side.map((l) => ({t: l.t, e: ov[l.id]?.fe ?? (l.text.includes('?') ? 'smirk' : 'laugh')}))].sort((a, b) => a.t - b.t);
  const gt = useTalk('gigi'); const vt = useTalk('gavin'); const st = useTalk('swipe');
  const slot = cur && (() => { const first = side.filter((l) => l.who === cur.who); const runStart = (() => { let k = side.indexOf(cur); while (k > 0 && side[k - 1].who === cur.who) k--; return side[k].t; })();
    const dx = interpolate(prog(s, runStart - 0.4, 0.4), [0, 1], [700, 0]);
    const myLines = side.filter((l) => l.who === cur.who);
    const poses = [{t: 0, p: autoP(myLines[0], 0)}, ...myLines.map((l, i) => ({t: l.t, p: ov[l.id]?.p ?? autoP(l, i)}))];
    const exprs = [{t: 0, e: autoE(myLines[0])}, ...myLines.map((l) => ({t: l.t, e: ov[l.id]?.e ?? autoE(l)}))];
    return <g key={cur.who + runStart} transform={`translate(${dx} 0)`}>
      {cur.who === 'tyler' && <Who id={`t-${from}`} who="tyler" x={slotX} y={660} R={84} L={TYLER18} clipY={1080} poses={poses} exprs={exprs} />}
      {cur.who === 'ruth' && <Who id={`r-${from}`} who="ruth" x={slotX} y={660} R={84} L={RUTH18} clipY={1080} poses={poses} exprs={exprs} />}
      {cur.who === 'gigi' && <Gigi x={slotX - 40} y={530} s={0.62} talk={gt} mood={/nothing|nowhere|cancelled/.test(cur.text) ? 'sad' : 'happy'} />}
      {cur.who === 'gavin' && <Gavin x={slotX - 30} y={470} s={0.6} talk={vt} bang={/Order|adjourned|banged/.test(cur.text) ? Math.max(0, Math.sin(s * 9)) : 0} />}
      {cur.who === 'swipe' && <Swipe x={slotX - 120} y={400} s={0.85} talk={st} mood="sly" />}
    </g>; })();
  return <AbsoluteFill style={{background: '#000'}}>
    <Cam keys={hold(cam)}>
      {bg}
      <Floor y={860} c={floor[0]} top={floor[1]} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {vis}
        <Who id={`f-${from}`} who="finn" x={finnX} y={650} R={86} L={FINN18} clipY={1080} poses={fPoses} exprs={fExprs} />
        {slot}
      </svg>
    </Cam>
    {over}
    {n != null && <ChapterCard t={t0 + 0.2} n={n} year={year ?? ''} title={title ?? ''} color={color} />}
  </AbsoluteFill>;
};
export const Paint: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: bg}} />;
