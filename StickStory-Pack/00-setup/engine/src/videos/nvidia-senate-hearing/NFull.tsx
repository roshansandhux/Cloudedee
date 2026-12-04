// Full video: cold open + 10 chapters (3 s chapter cards) + outro
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ChapterCard } from "./NKit";
import { N00, N00_DUR, N01, N01_DUR, N02, N02_DUR } from "./N1";
import { N03, N03_DUR, N04, N04_DUR, N05, N05_DUR, N06, N06_DUR } from "./N2";
import { N07, N07_DUR, N08, N08_DUR, N09, N09_DUR, N10, N10_DUR, N11, N11_DUR } from "./N3";
export const NV_SLUG = "nvidia-senate-hearing";
export const NCARD = 3;
export const NCH: { key: string; title?: string; C: React.FC; d: number }[] = [
  { key: "n00", C: N00, d: N00_DUR },
  { key: "n01", title: "How we got here", C: N01, d: N01_DUR },
  { key: "n02", title: "Three hours under oath", C: N02, d: N02_DUR },
  { key: "n03", title: "The smuggling question", C: N03, d: N03_DUR },
  { key: "n04", title: "The personal questions", C: N04, d: N04_DUR },
  { key: "n05", title: "The credibility clash", C: N05, d: N05_DUR },
  { key: "n06", title: "The Washington connection", C: N06, d: N06_DUR },
  { key: "n07", title: "How the stock reacted", C: N07, d: N07_DUR },
  { key: "n08", title: "What it means for your stock", C: N08, d: N08_DUR },
  { key: "n09", title: "Three possible paths", C: N09, d: N09_DUR },
  { key: "n10", title: "What you can do", C: N10, d: N10_DUR },
  { key: "n11", C: N11, d: N11_DUR },
];
const f = (sec: number) => Math.round(sec * 30);
let t = 0; let n = 0;
export const NSCHEDULE = NCH.map((c) => { const card = c.title ? t : -1; const start = c.title ? t + NCARD : t; if (c.title) n++; t = start + c.d; return { key: c.key, title: c.title ?? "", n: c.title ? n : 0, card, start, end: t, C: c.C }; });
export const NFULL_DUR = t;
export const NvFull: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  {NSCHEDULE.map((c) => <React.Fragment key={c.key}>
    {c.card >= 0 && <Sequence from={f(c.card)} durationInFrames={f(NCARD)}><ChapterCard n={c.n} title={c.title} /></Sequence>}
    <Sequence from={f(c.start)} durationInFrames={f(c.end) - f(c.start)}><c.C /></Sequence>
  </React.Fragment>)}
  <Audio src={staticFile(`${NV_SLUG}/full_mix.wav`)} />
</AbsoluteFill>;
