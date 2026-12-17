// Finnomics documentary – episode 1 (full): "How Money Travels Around the World" (~21 min).
// Timing comes from documentaries/doc01-money-travels/full/audio/timing.json (copied here as timing.json).
// Cold open = the approved 60-second sample. Every figure on screen is sourced in research/sources.md.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import timing from './timing.json';
import {T, ramp, Grain, Vignette, Wordmark, LightLeak} from '../../../doc/lib';
import {ChapterCard, ChapterChip, Lines} from '../../../doc/kit';
import {Doc01Sample} from '../Sample';
import {SP} from './common';
import {Players, Fresno, Fees} from './ch1';
import {LedgerScene, Central, Fedwire, FedwireNum, Netting} from './ch2';
import {SCENES3} from './ch3';
import {SCENES4} from './ch4';
import {SCENES5} from './ch5';
import {SCENES6} from './ch6';
import {SCENES7} from './ch7';
import {SCENES8} from './ch8';
import {SCENES9} from './ch9';

const SCENES: Record<string, React.FC<SP>> = {
  players: Players, fresno: Fresno, fees: Fees, ledger: LedgerScene, central: Central, fedwire: Fedwire, fedwirenum: FedwireNum, netting: Netting,
  ...SCENES3, ...SCENES4, ...SCENES5, ...SCENES6, ...SCENES7, ...SCENES8, ...SCENES9,
};

type Ln = {id: string; scene: string; f0: number; f1: number};
const TL = timing as unknown as {frames: number; chapters: {n: number; title: string; f0: number; f1: number}[]; lines: Ln[]};
export const DOC01_FULL_DUR = TL.frames;
const COLD_END = 1890; const XF = 16;

type Win = {key: string; s0: number; s1: number; L: Lines; chap: number};
const WINS: Win[] = (() => {
  const order: string[] = []; const by: Record<string, Ln[]> = {};
  TL.lines.forEach((l) => { if (l.scene === 'cold') return; if (!by[l.scene]) { by[l.scene] = []; order.push(l.scene); } by[l.scene].push(l); });
  const chapAt: Record<string, {n: number; f0: number; f1: number}> = {};
  TL.chapters.forEach((c) => { const first = TL.lines.find((l) => l.f0 >= c.f1 - 2); if (first) chapAt[first.scene] = c; });
  const wins: Win[] = []; let chap = 1;
  order.forEach((k, i) => {
    const ls = by[k]; const c = chapAt[k]; if (c) chap = c.n;
    const prevEnd = i > 0 ? by[order[i - 1]][by[order[i - 1]].length - 1].f1 : COLD_END;
    const s0 = c ? c.f1 - 10 : Math.max(prevEnd + 4, ls[0].f0 - 16);
    wins.push({key: k, s0, s1: 0, L: {}, chap});
  });
  wins.forEach((w, i) => {
    const next = wins[i + 1]; const nextChap = TL.chapters.find((c) => c.f0 >= w.s0 && (!next || c.f0 <= next.s0));
    w.s1 = nextChap ? nextChap.f0 + 14 : next ? next.s0 + XF : TL.frames;
    const L: Lines = {}; by[w.key].forEach((l) => { L[l.id] = {a: l.f0 - w.s0, b: l.f1 - w.s0}; }); w.L = L;
  });
  return wins;
})();

const Placeholder: React.FC<SP & {name: string}> = ({name}) => (
  <AbsoluteFill style={{background: '#0a1322', color: '#fff', fontSize: 60, justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif'}}>{name}</AbsoluteFill>
);

const Fade: React.FC<{d: number; children: React.ReactNode; first?: boolean}> = ({d, children, first}) => {
  const f = useCurrentFrame(); const o = Math.min(first ? 1 : ramp(f, 0, XF), 1 - ramp(f, d - XF, d));
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

const Chrome: React.FC = () => {
  const f = useCurrentFrame();
  if (f < COLD_END) return null;
  const inCard = TL.chapters.some((c) => f >= c.f0 - 6 && f <= c.f1 + 6);
  const w = [...WINS].reverse().find((x) => f >= x.s0);
  const c = w ? TL.chapters.find((cc) => cc.n === w.chap) : undefined;
  const o = inCard ? 0 : 1;
  return <>
    <Wordmark o={o} />
    {c && <ChapterChip n={c.n} title={c.title} o={o} />}
  </>;
};

export const Doc01Full: React.FC<{withAudio?: boolean}> = ({withAudio}) => (
  <AbsoluteFill style={{background: T.bg}}>
    <Sequence from={0} durationInFrames={COLD_END}><Doc01Sample /></Sequence>
    {WINS.map((w) => {
      const C = SCENES[w.key];
      return (
        <Sequence key={w.key} from={w.s0} durationInFrames={w.s1 - w.s0} name={w.key}>
          <Fade d={w.s1 - w.s0}>{C ? <C d={w.s1 - w.s0} L={w.L} /> : <Placeholder d={0} L={{}} name={w.key} />}</Fade>
        </Sequence>
      );
    })}
    {TL.chapters.map((c) => (
      <Sequence key={'ch' + c.n} from={c.n === 1 ? COLD_END - 4 : c.f0 - 4} durationInFrames={c.f1 - (c.n === 1 ? COLD_END - 4 : c.f0 - 4) + 12} name={'chapter' + c.n}>
        <ChapterCard n={c.n} title={c.title} d={c.f1 - (c.n === 1 ? COLD_END - 4 : c.f0 - 4) + 12} />
      </Sequence>
    ))}
    {TL.chapters.map((c) => <LightLeak key={'lk' + c.n} at={c.f0 - 10} dur={30} color="120,170,255" />)}
    <Sequence from={COLD_END}><Vignette strength={0.55} /><Grain opacity={0.05} /></Sequence>
    <Chrome />
    {withAudio && <Audio src={staticFile('doc01/full_mix.wav')} />}
  </AbsoluteFill>
);

/** list of scene windows (for stills / QA) */
export const DOC01_WINS = WINS.map((w) => ({key: w.key, s0: w.s0, s1: w.s1}));
