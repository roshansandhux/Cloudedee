// Full video: Bond market warning: cold open + 8 chapters (3 s chapter cards) + outro
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ChapterCard } from "./BdKit";
import { B00, B00_DUR, B01, B01_DUR, B02, B02_DUR, B03, B03_DUR } from "./B1";
import { B04, B04_DUR, B05, B05_DUR, B06, B06_DUR } from "./B2";
import { B07, B07_DUR, B08, B08_DUR, B09, B09_DUR } from "./B3";
export const BD_SLUG = "bond-market-warning";
export const BCARD = 3;
export const BCH: { key: string; title?: string; C: React.FC; d: number }[] = [
  { key: "b00", C: B00, d: B00_DUR },
  { key: "b01", title: "What a bond really is", C: B01, d: B01_DUR },
  { key: "b02", title: "What's happening right now", C: B02, d: B02_DUR },
  { key: "b03", title: "The yield curve warning", C: B03, d: B03_DUR },
  { key: "b04", title: "Three suspects", C: B04, d: B04_DUR },
  { key: "b05", title: "What it means for you", C: B05, d: B05_DUR },
  { key: "b06", title: "Is the future bleak?", C: B06, d: B06_DUR },
  { key: "b07", title: "Three possible paths", C: B07, d: B07_DUR },
  { key: "b08", title: "What you can do", C: B08, d: B08_DUR },
  { key: "b09", C: B09, d: B09_DUR },
];
const f = (sec: number) => Math.round(sec * 30);
let t = 0; let n = 0;
export const BSCHEDULE = BCH.map((c) => { const card = c.title ? t : -1; const start = c.title ? t + BCARD : t; if (c.title) n++; t = start + c.d; return { key: c.key, title: c.title ?? "", n: c.title ? n : 0, card, start, end: t, C: c.C }; });
export const BFULL_DUR = t;
export const BdFull: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  {BSCHEDULE.map((c) => <React.Fragment key={c.key}>
    {c.card >= 0 && <Sequence from={f(c.card)} durationInFrames={f(BCARD)}><ChapterCard n={c.n} title={c.title} /></Sequence>}
    <Sequence from={f(c.start)} durationInFrames={f(c.end) - f(c.start)}><c.C /></Sequence>
  </React.Fragment>)}
  <Audio src={staticFile(`${BD_SLUG}/full_mix.wav`)} />
</AbsoluteFill>;
