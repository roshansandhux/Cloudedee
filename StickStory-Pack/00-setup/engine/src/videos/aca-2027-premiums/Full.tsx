// Full episode master: cold open (sample) + 10 chapters, each preceded by a 3 s chapter card
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ChapterCard, SLUG } from "./Kit";
import { AcaSample, SAMPLE_DURATION } from "./Sample";
import { Ch1, CH1_DUR } from "./Ch1"; import { Ch2, CH2_DUR } from "./Ch2"; import { Ch3, CH3_DUR } from "./Ch3";
import { Ch4, CH4_DUR } from "./Ch4"; import { Ch5, CH5_DUR } from "./Ch5";
import { Ch6, CH6_DUR, Ch6b, CH6B_DUR, ChX, CHX_DUR } from "./Ch6"; import { Ch7, CH7_DUR, Ch8, CH8_DUR } from "./Ch7";

export const CARD = 3;
const CH: { key: string; title: string; sub?: string; C: React.FC; d: number }[] = [
  { key: "ch1", title: "How the help worked", sub: "2010 → 2025", C: Ch1, d: CH1_DUR },
  { key: "ch2", title: "The cliff is back", C: Ch2, d: CH2_DUR },
  { key: "ch3", title: "2.6 million fewer", C: Ch3, d: CH3_DUR },
  { key: "ch4", title: "Why 2027 costs more", C: Ch4, d: CH4_DUR },
  { key: "ch5", title: "Insurers are leaving", C: Ch5, d: CH5_DUR },
  { key: "ch6", title: "New rules this year", C: Ch6, d: CH6_DUR },
  { key: "ch6b", title: "Will the help come back?", C: Ch6b, d: CH6B_DUR },
  { key: "chx", title: "Three people, three bills", C: ChX, d: CHX_DUR },
  { key: "ch7", title: "How to get out of the trap", C: Ch7, d: CH7_DUR },
  { key: "ch8", title: "The bottom line", C: Ch8, d: CH8_DUR },
];
const f = (sec: number) => Math.round(sec * 30);
let t = SAMPLE_DURATION;
export const SCHEDULE = CH.map((c, i) => { const card = t; const start = t + CARD; t = start + c.d; return { ...c, n: i + 1, card, start, end: t }; });
export const FULL_DUR = t;

export const AcaFull: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Sequence from={0} durationInFrames={f(SAMPLE_DURATION)}><AcaSample noAudio /></Sequence>
  {SCHEDULE.map((c) => <React.Fragment key={c.key}>
    <Sequence from={f(c.card)} durationInFrames={f(CARD)}><ChapterCard n={c.n} title={c.title} sub={c.sub} /></Sequence>
    <Sequence from={f(c.start)} durationInFrames={f(c.end) - f(c.start)}><c.C /></Sequence>
  </React.Fragment>)}
  <Audio src={staticFile(`${SLUG}/full_mix.wav`)} />
</AbsoluteFill>;
