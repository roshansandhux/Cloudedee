// Full video: Fed hike 2027: cold open + 9 chapters (3 s chapter cards) + outro
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ChapterCard } from "./FKit";
import { F00, F00_DUR, F01, F01_DUR, F02, F02_DUR, F03, F03_DUR } from "./F1";
import { F04, F04_DUR, F05, F05_DUR, F06, F06_DUR, F07, F07_DUR } from "./F2";
import { F08, F08_DUR, F09, F09_DUR, F10, F10_DUR } from "./F3";
export const FD_SLUG = "fed-hike-2027";
export const FCARD = 3;
export const FCH: { key: string; title?: string; C: React.FC; d: number }[] = [
  { key: "f00", C: F00, d: F00_DUR },
  { key: "f01", title: "What the Fed just did", C: F01, d: F01_DUR },
  { key: "f02", title: "Why hike now?", C: F02, d: F02_DUR },
  { key: "f03", title: "How a hike reaches your wallet", C: F03, d: F03_DUR },
  { key: "f04", title: "Credit cards and car loans", C: F04, d: F04_DUR },
  { key: "f05", title: "Mortgages: the twist", C: F05, d: F05_DUR },
  { key: "f06", title: "The good news for savers", C: F06, d: F06_DUR },
  { key: "f07", title: "Stocks, gold and crypto", C: F07, d: F07_DUR },
  { key: "f08", title: "What comes in 2027", C: F08, d: F08_DUR },
  { key: "f09", title: "Your game plan", C: F09, d: F09_DUR },
  { key: "f10", C: F10, d: F10_DUR },
];
const f = (sec: number) => Math.round(sec * 30);
let t = 0; let n = 0;
export const FSCHEDULE = FCH.map((c) => { const card = c.title ? t : -1; const start = c.title ? t + FCARD : t; if (c.title) n++; t = start + c.d; return { key: c.key, title: c.title ?? "", n: c.title ? n : 0, card, start, end: t, C: c.C }; });
export const FFULL_DUR = t;
export const FdFull: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  {FSCHEDULE.map((c) => <React.Fragment key={c.key}>
    {c.card >= 0 && <Sequence from={f(c.card)} durationInFrames={f(FCARD)}><ChapterCard n={c.n} title={c.title} /></Sequence>}
    <Sequence from={f(c.start)} durationInFrames={f(c.end) - f(c.start)}><c.C /></Sequence>
  </React.Fragment>)}
  <Audio src={staticFile(`${FD_SLUG}/full_mix.wav`)} />
</AbsoluteFill>;
