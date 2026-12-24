// Documentary doc13: "Why Are We the Only Human Species Left?" (~19 min), Finn Explains.
// Timing: documentaries/doc13-only-humans/audio/timing.json (copied here). Facts: research/sources.md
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
import {FIRES, FiresHud} from './common';

const SCENES: Record<string, React.FC<SP>> = {...SCENES0, ...SCENES1, ...SCENES2, ...SCENES3};

type Ln = {id: string; scene: string; f0: number; f1: number};
const TL = timing as unknown as {frames: number; chapters: {n: number; title: string; f0: number; f1: number}[]; lines: Ln[]};
export const DOC13_FULL_DUR = TL.frames;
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

// six-fires tracker: shown for a moment around each turning point
const at = (id: string) => TL.lines.find((l) => l.id === id)!; const SHOW: [string, string][] = [['a08', 'a08'], ['b12', 'b12'], ['d10', 'd10'], ['e10', 'e11'], ['h10', 'h10'], ['l07', 'l07']];
const Hud: React.FC = () => {
  const f = useCurrentFrame(); let o = 0; SHOW.forEach(([a, b]) => { const s = at(a).f0 + (a === b ? 0 : 0), e = at(b).f1 + 24; o = Math.max(o, Math.min(ramp(f, s - 6, s + 10), 1 - ramp(f, e, e + 12))); });
  return <FiresHud o={o} frame={f} embers={ramp(f, at('l07').f0 + 40, at('l07').f0 + 80)} items={FIRES.map((x) => ({k: x.k, label: x.label, last: x.last, out: x.line ? (x.k === 'nea' ? at('h01').f0 : Math.round(at(x.line).f0 + (at(x.line).f1 - at(x.line).f0) * (x.line === 'a08' ? 0.7 : 0.3))) : undefined}))} />;
};

export const Doc13Full: React.FC<{withAudio?: boolean}> = ({withAudio}) => (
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
    {TL.chapters.map((c) => <LightLeak key={'lk' + c.n} at={c.f0 - 10} dur={30} color="255,150,60" />)}
    <Vignette strength={0.6} /><FastGrain opacity={0.045} />
    <Chrome /><Hud />
    {withAudio && <Audio src={staticFile('doc13/full_mix.wav')} />}
  </AbsoluteFill>
);

export const DOC13_WINS = WINS.map((w) => ({key: w.key, s0: w.s0, s1: w.s1}));
