// Full video: Tesla–SpaceX merger called off: cold open + 8 chapters (3 s chapter cards) + outro
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ChapterCard } from "./TKit";
import { T00, T00_DUR, T01, T01_DUR, T02, T02_DUR, T03, T03_DUR, T04, T04_DUR } from "./T1";
import { T05, T05_DUR, T06, T06_DUR, T07, T07_DUR, T08, T08_DUR, T09, T09_DUR } from "./T2";
export const TS_SLUG = "tesla-spacex-merger";
export const TCARD = 3;
export const TCH: { key: string; title?: string; C: React.FC; d: number }[] = [
  { key: "t00", C: T00, d: T00_DUR },
  { key: "t01", title: "What happened", C: T01, d: T01_DUR },
  { key: "t02", title: "Why price killed the deal", C: T02, d: T02_DUR },
  { key: "t03", title: "Why Tesla fell so much more", C: T03, d: T03_DUR },
  { key: "t04", title: "The fortune", C: T04, d: T04_DUR },
  { key: "t05", title: "The date most people missed", C: T05, d: T05_DUR },
  { key: "t06", title: "What it means for you", C: T06, d: T06_DUR },
  { key: "t07", title: "Your game plan", C: T07, d: T07_DUR },
  { key: "t08", title: "Could the deal come back?", C: T08, d: T08_DUR },
  { key: "t09", C: T09, d: T09_DUR },
];
const f = (sec: number) => Math.round(sec * 30);
let t = 0; let n = 0;
export const TSCHEDULE = TCH.map((c) => { const card = c.title ? t : -1; const start = c.title ? t + TCARD : t; if (c.title) n++; t = start + c.d; return { key: c.key, title: c.title ?? "", n: c.title ? n : 0, card, start, end: t, C: c.C }; });
export const TFULL_DUR = t;
export const TsFull: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  {TSCHEDULE.map((c) => <React.Fragment key={c.key}>
    {c.card >= 0 && <Sequence from={f(c.card)} durationInFrames={f(TCARD)}><ChapterCard n={c.n} title={c.title} /></Sequence>}
    <Sequence from={f(c.start)} durationInFrames={f(c.end) - f(c.start)}><c.C /></Sequence>
  </React.Fragment>)}
  <Audio src={staticFile(`${TS_SLUG}/full_mix.wav`)} />
</AbsoluteFill>;
