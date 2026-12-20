// Documentary doc07: "What Did Humans Do Before Marriage Existed?" (~35 min), Finn Explains.
// Timing: documentaries/doc07-before-marriage/audio/timing.json (copied here). Facts: documentaries/doc07-before-marriage/research/sources.md
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import timing from './timing.json';
import {T, ramp, Grain, Vignette, LightLeak} from '../../doc/lib';
import {ChapterCard, ChapterChip, Lines} from '../../doc/kit';
import {WordmarkFE} from '../../doc/ins';
import {SP} from './common';
import {SCENES0} from './s0';
import {SCENES1} from './s1';
import {SCENES2} from './s2';
import {SCENES3} from './s3';
import {SCENES4} from './s4';
import {SCENES5} from './s5';
import {SCENES6} from './s6';

const SCENES: Record<string, React.FC<SP>> = {...SCENES0, ...SCENES1, ...SCENES2, ...SCENES3, ...SCENES4, ...SCENES5, ...SCENES6};

type Ln = {id: string; scene: string; f0: number; f1: number};
const TL = timing as unknown as {frames: number; chapters: {n: number; title: string; f0: number; f1: number}[]; lines: Ln[]};
export const DOC07_FULL_DUR = TL.frames;
const XF = 16;

type Win = {key: string; s0: number; s1: number; L: Lines; chap: number};
const WINS: Win[] = (() => {
  const order: string[] = []; const by: Record<string, Ln[]> = {};
  TL.lines.forEach((l) => { if (!by[l.scene]) { by[l.scene] = []; order.push(l.scene); } by[l.scene].push(l); });
  const chapAt: Record<string, {n: number; f0: number; f1: number}> = {};
  TL.chapters.forEach((c) => { const first = TL.lines.find((l) => l.f0 >= c.f1 - 2); if (first) chapAt[first.scene] = c; });
  const wins: Win[] = []; let chap = 0;
  order.forEach((k, i) => {
    const ls = by[k]; const c = chapAt[k]; if (c) chap = c.n;
    const prevEnd = i > 0 ? by[order[i - 1]][by[order[i - 1]].length - 1].f1 : 0;
    const s0 = i === 0 ? 0 : c ? c.f1 - 10 : Math.max(prevEnd + 4, ls[0].f0 - 16);
    wins.push({key: k, s0, s1: 0, L: {}, chap});
  });
  wins.forEach((w, i) => {
    const next = wins[i + 1]; const nextChap = TL.chapters.find((c) => c.f0 >= w.s0 && (!next || c.f0 <= next.s0));
    w.s1 = nextChap ? nextChap.f0 + 14 : next ? next.s0 + XF : TL.frames;
    const L: Lines = {}; by[w.key].forEach((l) => { L[l.id] = {a: l.f0 - w.s0, b: l.f1 - w.s0}; }); w.L = L;
  });
  return wins;
})();

const Placeholder: React.FC<{name: string}> = ({name}) => (
  <AbsoluteFill style={{background: '#0a1322', color: '#fff', fontSize: 60, justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif'}}>{name}</AbsoluteFill>
);

const Fade: React.FC<{d: number; children: React.ReactNode; first?: boolean}> = ({d, children, first}) => {
  const f = useCurrentFrame(); const o = Math.min(first ? ramp(f, 0, 30) : ramp(f, 0, XF), 1 - ramp(f, d - XF, d));
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

const Chrome: React.FC = () => {
  const f = useCurrentFrame();
  const inCard = TL.chapters.some((c) => f >= c.f0 - 6 && f <= c.f1 + 6);
  const w = [...WINS].reverse().find((x) => f >= x.s0);
  const c = w && w.chap > 0 ? TL.chapters.find((cc) => cc.n === w.chap) : undefined;
  const o = inCard ? 0 : 1;
  return <><WordmarkFE o={o} />{c ? <ChapterChip n={c.n} title={c.title} o={o} /> : null}</>;
};

export const Doc07Full: React.FC<{withAudio?: boolean}> = ({withAudio}) => (
  <AbsoluteFill style={{background: '#05080f'}}>
    {WINS.map((w, i) => {
      const C = SCENES[w.key];
      return (
        <Sequence key={w.key} from={w.s0} durationInFrames={w.s1 - w.s0} name={w.key}>
          <Fade d={w.s1 - w.s0} first={i === 0}>{C ? <C d={w.s1 - w.s0} L={w.L} /> : <Placeholder name={w.key} />}</Fade>
        </Sequence>
      );
    })}
    {TL.chapters.map((c) => (
      <Sequence key={'ch' + c.n} from={c.f0 - 4} durationInFrames={c.f1 - c.f0 + 16} name={'chapter' + c.n}>
        <ChapterCard n={c.n} title={c.title} d={c.f1 - c.f0 + 16} />
      </Sequence>
    ))}
    {TL.chapters.map((c) => <LightLeak key={'lk' + c.n} at={c.f0 - 10} dur={30} color="233,170,120" />)}
    <Vignette strength={0.6} /><Grain opacity={0.045} />
    <Chrome />
    {withAudio && <Audio src={staticFile('doc07/full_mix.wav')} />}
  </AbsoluteFill>
);

export const DOC07_WINS = WINS.map((w) => ({key: w.key, s0: w.s0, s1: w.s1}));
