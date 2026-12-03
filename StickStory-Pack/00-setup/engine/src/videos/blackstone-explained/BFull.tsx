// Full video: cold open + 12 chapters (3 s chapter cards) + ending
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ChapterCard } from "./BKit";
import { B00, B00_DUR, B01, B01_DUR, B02, B02_DUR } from "./B1";
import { B03, B03_DUR, B04, B04_DUR, B05, B05_DUR, B06, B06_DUR } from "./B2";
import { B07, B07_DUR, B08, B08_DUR, B09, B09_DUR } from "./B3";
import { B10, B10_DUR, B11, B11_DUR, B12, B12_DUR, B13, B13_DUR } from "./B4";
export const BX_SLUG = "blackstone-explained";
export const BCARD = 3;
const CH: { key: string; title?: string; C: React.FC; d: number }[] = [
  { key: "b00", C: B00, d: B00_DUR },
  { key: "b01", title: "The giant jar", C: B01, d: B01_DUR },
  { key: "b02", title: "Whose money is in the jar?", C: B02, d: B02_DUR },
  { key: "b03", title: "How it started", C: B03, d: B03_DUR },
  { key: "b04", title: "Three buckets", C: B04, d: B04_DUR },
  { key: "b05", title: "The borrowing trick", C: B05, d: B05_DUR },
  { key: "b06", title: "Money waiting in the jar", C: B06, d: B06_DUR },
  { key: "b07", title: "How Blackstone gets paid", C: B07, d: B07_DUR },
  { key: "b08", title: "The Hilton story", C: B08, d: B08_DUR },
  { key: "b09", title: "The exit door", C: B09, d: B09_DUR },
  { key: "b10", title: "Coming to your 401(k)", C: B10, d: B10_DUR },
  { key: "b11", title: "Where you meet Blackstone", C: B11, d: B11_DUR },
  { key: "b12", title: "What it means for you", C: B12, d: B12_DUR },
  { key: "b13", C: B13, d: B13_DUR },
];
const f = (sec: number) => Math.round(sec * 30);
let t = 0; let n = 0;
export const BSCHEDULE = CH.map((c) => { const card = c.title ? t : -1; const start = c.title ? t + BCARD : t; if (c.title) n++; t = start + c.d; return { key: c.key, title: c.title ?? "", n: c.title ? n : 0, card, start, end: t, C: c.C }; });
export const BFULL_DUR = t;
export const BxFull: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  {BSCHEDULE.map((c) => <React.Fragment key={c.key}>
    {c.card >= 0 && <Sequence from={f(c.card)} durationInFrames={f(BCARD)}><ChapterCard n={c.n} title={c.title} /></Sequence>}
    <Sequence from={f(c.start)} durationInFrames={f(c.end) - f(c.start)}><c.C /></Sequence>
  </React.Fragment>)}
  <Audio src={staticFile(`${BX_SLUG}/full_mix.wav`)} />
</AbsoluteFill>;
