// Full video: Gold crash 2026: cold open + 10 chapters (3 s chapter cards) + outro
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ChapterCard } from "./GKit";
import { G00, G00_DUR, G01, G01_DUR, G02, G02_DUR, G03, G03_DUR } from "./G1";
import { G04, G04_DUR, G05, G05_DUR, G06, G06_DUR, G07, G07_DUR } from "./G2";
import { G08, G08_DUR, G09, G09_DUR, G10, G10_DUR, G11, G11_DUR } from "./G3";
export const GD_SLUG = "gold-crash-2026";
export const GCARD = 3;
export const GCH: { key: string; title?: string; C: React.FC; d: number }[] = [
  { key: "g00", C: G00, d: G00_DUR },
  { key: "g01", title: "How gold got so high", C: G01, d: G01_DUR },
  { key: "g02", title: "Why the story flipped", C: G02, d: G02_DUR },
  { key: "g03", title: "The village with two boxes", C: G03, d: G03_DUR },
  { key: "g04", title: "Real yields, simply", C: G04, d: G04_DUR },
  { key: "g05", title: "December 9: the Fed", C: G05, d: G05_DUR },
  { key: "g06", title: "Are banks dumping gold?", C: G06, d: G06_DUR },
  { key: "g07", title: "Why central banks sell", C: G07, d: G07_DUR },
  { key: "g08", title: "Three possible paths", C: G08, d: G08_DUR },
  { key: "g09", title: "Your plan matters most", C: G09, d: G09_DUR },
  { key: "g10", title: "What you can do", C: G10, d: G10_DUR },
  { key: "g11", C: G11, d: G11_DUR },
];
const f = (sec: number) => Math.round(sec * 30);
let t = 0; let n = 0;
export const GSCHEDULE = GCH.map((c) => { const card = c.title ? t : -1; const start = c.title ? t + GCARD : t; if (c.title) n++; t = start + c.d; return { key: c.key, title: c.title ?? "", n: c.title ? n : 0, card, start, end: t, C: c.C }; });
export const GFULL_DUR = t;
export const GdFull: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  {GSCHEDULE.map((c) => <React.Fragment key={c.key}>
    {c.card >= 0 && <Sequence from={f(c.card)} durationInFrames={f(GCARD)}><ChapterCard n={c.n} title={c.title} /></Sequence>}
    <Sequence from={f(c.start)} durationInFrames={f(c.end) - f(c.start)}><c.C /></Sequence>
  </React.Fragment>)}
  <Audio src={staticFile(`${GD_SLUG}/full_mix.wav`)} />
</AbsoluteFill>;
