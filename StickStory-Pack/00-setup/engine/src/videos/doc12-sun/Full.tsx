// Documentary doc12: "What If the Sun Disappeared for One Week?" (~20 min), Finn Explains.
// Timing: documentaries/doc12-no-sun/audio/timing.json (copied here). Facts: documentaries/doc12-no-sun/research/sources.md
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
import {SCENES5} from './s5';
import {SunHud} from '../../doc/nosun';

const SCENES: Record<string, React.FC<SP>> = {...SCENES0, ...SCENES1, ...SCENES2, ...SCENES3, ...SCENES4, ...SCENES5};

type Ln = {id: string; scene: string; f0: number; f1: number};
const TL = timing as unknown as {frames: number; chapters: {n: number; title: string; f0: number; f1: number}[]; lines: Ln[]};
export const DOC12_FULL_DUR = TL.frames;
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

// "WITHOUT SUN" clock: [line id, label, °F in Kansas City] (temperatures: research/model.py)
const HUD: [string, string, number][] = [['b03', 'MINUTE 1', 80], ['b07', 'HOUR 1', 79], ['c01', 'HOUR 2', 78], ['d03', 'HOUR 3', 78], ['d05', 'HOUR 5', 76], ['e01', 'HOUR 12', 72], ['e07', 'DAY 2', 52], ['f01', 'DAY 3', 42], ['g01', 'DAY 4', 32], ['g03', 'DAY 5', 24], ['h08', 'DAY 6', 16], ['j01', 'DAY 7', 8]];
const Hud: React.FC = () => {
  const f = useCurrentFrame(); const at = (id: string) => TL.lines.find((l) => l.id === id)!.f0; const end = at('j07') - 4; let i = -1; HUD.forEach((h, k) => { if (f >= at(h[0]) - 6) i = k; });
  const inCard = TL.chapters.some((c) => f >= c.f0 - 6 && f <= c.f1 + 6); if (i < 0 || inCard || f > at('l01') - 80 || (f > at('e06') - 10 && f < at('e07') - 14)) return null;
  const a = at(HUD[i][0]); const prev = i > 0 ? HUD[i - 1][2] : 80; const temp = prev + (HUD[i][2] - prev) * ramp(f, a, a + 40); const back = f > end;
  return <SunHud day={HUD[i][1]} temp={back ? 8 + 8 * ramp(f, end, at('l01')) : temp} back={back} o={ramp(f, at('b03') - 6, at('b03') + 10)} />;
};

export const Doc12Full: React.FC<{withAudio?: boolean}> = ({withAudio}) => (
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
    {TL.chapters.map((c) => <LightLeak key={'lk' + c.n} at={c.f0 - 10} dur={30} color="217,180,106" />)}
    <Vignette strength={0.6} /><FastGrain opacity={0.045} />
    <Chrome /><Hud />
    {withAudio && <Audio src={staticFile('doc12/full_mix.wav')} />}
  </AbsoluteFill>
);

export const DOC12_WINS = WINS.map((w) => ({key: w.key, s0: w.s0, s1: w.s1}));
