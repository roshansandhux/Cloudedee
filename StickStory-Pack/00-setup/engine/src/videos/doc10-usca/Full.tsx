// Documentary doc10: "The Entire Financial Life of an American vs a Canadian" (~35 min), Finn Explains.
// Timing: documentaries/doc10-america-vs-canada/audio/timing.json (copied here). Facts: documentaries/doc10-america-vs-canada/research/sources.md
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
import dash from './dash.json';
import {DashPanel, dashAt, DashV} from '../../doc/usca';

const SCENES: Record<string, React.FC<SP>> = {...SCENES0, ...SCENES1, ...SCENES2, ...SCENES3, ...SCENES4};

type Ln = {id: string; scene: string; f0: number; f1: number};
const TL = timing as unknown as {frames: number; chapters: {n: number; title: string; f0: number; f1: number}[]; lines: Ln[]};
export const DOC10_FULL_DUR = TL.frames;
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

// ---- dual dashboards (bottom corners) on the scenes listed in DASH
export const DASH = new Set(['dash', 'dash1', 'stacks', 'daydash', 'mesp', 'fica', 'cppei', 'uslo', 'osap', 'grads', 'offer', 'median', 'cardash', 'paidoff', 'down', 'usmort', 'camort', 'squeeze', 'snowball', 'at65', 'crash', 'samehab', 'fund', 'party', 'drawdown', 'eighty']);
const DK = dash as unknown as Record<string, {U: DashV; C: DashV}>;
const KF_U: [number, DashV][] = []; const KF_C: [number, DashV][] = [];
TL.lines.forEach((l) => { const k = DK[l.id]; if (k) { KF_U.push([l.f0, k.U]); KF_C.push([l.f0, k.C]); } });
const DashOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const w = [...WINS].reverse().find((x) => f >= x.s0); if (!w) return null;
  let o = 0;
  WINS.forEach((x) => { if (DASH.has(x.key)) o = Math.max(o, Math.min(ramp(f, x.s0 + 6, x.s0 + 24), 1 - ramp(f, x.s1 - 24, x.s1 - 6))); });
  if (o <= 0) return null;
  const u = dashAt(f, KF_U); const c = dashAt(f, KF_C);
  return <><DashPanel who="U" v={u.v} flash={u.flash} x={40} y={742} o={o} /><DashPanel who="C" v={c.v} flash={c.flash} x={1540} y={742} o={o} /></>;
};

const Chrome: React.FC = () => {
  const f = useCurrentFrame();
  const inCard = TL.chapters.some((c) => f >= c.f0 - 6 && f <= c.f1 + 6);
  const w = [...WINS].reverse().find((x) => f >= x.s0);
  const c = w && w.chap > 0 ? TL.chapters.find((cc) => cc.n === w.chap) : undefined;
  const o = inCard ? 0 : 1;
  return <><WordmarkFE o={o} />{c ? <ChapterChip n={c.n} title={c.title} o={o} /> : null}</>;
};

export const Doc10Full: React.FC<{withAudio?: boolean}> = ({withAudio}) => (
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
    {TL.chapters.map((c) => <LightLeak key={'lk' + c.n} at={c.f0 - 10} dur={30} color="200,190,170" />)}
    <Vignette strength={0.6} /><Grain opacity={0.045} />
    <DashOverlay />
    <Chrome />
    {withAudio && <Audio src={staticFile('doc10/full_mix.wav')} />}
  </AbsoluteFill>
);

export const DOC10_WINS = WINS.map((w) => ({key: w.key, s0: w.s0, s1: w.s1}));
