// Documentary doc16: "Why the Deep Ocean Is So Terrifying", Finn Explains.
// Timing: documentaries/doc16-deep-ocean/audio/timing.json (copied here). Facts: research/sources.md
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import timing from './timing.json';
import {T, ramp, FastGrain, Vignette, LightLeak} from '../../doc/lib';
import {ChapterCard, ChapterChip, Lines} from '../../doc/kit';
import {WordmarkFE} from '../../doc/ins';
import {SP} from './common';
import {SCENES0} from './s0';
import {SCENES1} from './s1';
import {SCENES2} from './s2';
import {SCENES3} from './s3';
import {SCENES4} from './s4';
import {FloorHud} from '../../doc/deep';

const SCENES: Record<string, React.FC<SP>> = {...SCENES0, ...SCENES1, ...SCENES2, ...SCENES3, ...SCENES4};

type Ln = {id: string; scene: string; f0: number; f1: number};
const TL = timing as unknown as {frames: number; chapters: {n: number; title: string; f0: number; f1: number}[]; lines: Ln[]};
export const DOC16_FULL_DUR = TL.frames;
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

/** depth strip: metres at line starts (linear between keys); strip hidden outside the dive */
const DEPTH: [string, number][] = [['a01', 0], ['a03', 5], ['a04', 20], ['a06', 40], ['a08', 332], ['a10', 200], ['a12', 260], ['b04', 450], ['b07', 600], ['b10', 923], ['b12', 630], ['b15', 800], ['b16', 1000], ['c01', 1040], ['c06', 1500], ['c13', 1900], ['c15', 2000], ['c16', 2992], ['c18', 3000], ['d00a', 3000], ['d07', 3300], ['d10', 3800], ['d11', 3346], ['d12', 3800], ['e01', 4000], ['e07', 4200], ['e08', 2500], ['e14', 2500], ['e16', 5000], ['f01', 6000], ['f05', 7600], ['f06', 8336], ['f10', 8400], ['f11', 9000], ['f14', 9800], ['f14a', 10641], ['f15', 10935], ['f17', 10935]];
const RISE: [string, number][] = [['j01', 10935], ['j02', 4300], ['j09', 4300], ['j10', 4000], ['l01', 3000], ['l02', 200]];
const depthAt = (f: number): number | null => { for (const K of [DEPTH, RISE]) { const k = K.map(([id, m]) => [TL.lines.find((l) => l.id === id)!.f0, m] as const); const end = TL.lines.find((l) => l.id === K[K.length - 1][0])!.f1; if (f < k[0][0] - 10 || f > end) continue; for (let i = k.length - 1; i >= 0; i--) if (f >= k[i][0]) { const n = k[i + 1]; if (!n) return k[i][1]; const t = ramp(f, Math.max(k[i][0], n[0] - 70), n[0]); return k[i][1] + (n[1] - k[i][1]) * t; } return k[0][1]; } return null; };

const Chrome: React.FC = () => {
  const f = useCurrentFrame();
  const inCard = TL.chapters.some((c) => f >= c.f0 - 6 && f <= c.f1 + 6);
  const w = [...WINS].reverse().find((x) => f >= x.s0);
  const c = w && w.chap > 0 ? TL.chapters.find((cc) => cc.n === w.chap) : undefined;
  const o = inCard ? 0 : 1; const dm = depthAt(f);
  return <><WordmarkFE o={o} />{c ? <ChapterChip n={c.n} title={c.title} o={o} /> : null}{dm !== null && <FloorHud m={dm} o={o} />}</>;
};


export const Doc16Full: React.FC<{withAudio?: boolean}> = ({withAudio}) => (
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
    {TL.chapters.map((c) => <LightLeak key={'lk' + c.n} at={c.f0 - 10} dur={30} color="120,190,255" />)}
    <Vignette strength={0.6} /><FastGrain opacity={0.045} />
    <Chrome />
    {withAudio && <Audio src={staticFile('doc16/full_mix.wav')} />}
  </AbsoluteFill>
);

export const DOC16_WINS = WINS.map((w) => ({key: w.key, s0: w.s0, s1: w.s1}));
