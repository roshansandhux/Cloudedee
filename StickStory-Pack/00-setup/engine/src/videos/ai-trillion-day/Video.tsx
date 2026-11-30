// "The Day AI Lost $2.5 Trillion" - full video assembly (12 min). Timing comes from the voice paragraphs (paras.json).
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { clamp, Finish, Shot, Tr, useSec } from "../../styles/stickstory/core";
import { END, T } from "./kit";
import { Bill, Club, ColdOpen, CrashDay, Ending, OracleScene, TitleCard } from "./scenesA";
import { Bubble, Boardroom, Dashboard, IndexChart, Leverage, LivingRoom, MapScene, PhoneNight } from "./scenesB";

export const DURATION = END;
const L = 0.25; // shots start a little before their first line
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const C1: React.FC = () => <Club mode="party" />, C2: React.FC = () => <Club mode="crack" />, C3: React.FC = () => <Club mode="fall" />;
const I1: React.FC = () => <IndexChart part={1} />, I2: React.FC = () => <IndexChart part={2} />;
const ROWS: Row[] = [
  ["cold", 0, T(4) - L, ColdOpen, "cut", "zoom"],
  ["title", T(4) - L, T(6) - L, TitleCard, "zoom", "whip"],
  ["club", T(6) - L, T(12) - L, C1, "whip", "whip"],
  ["bill", T(12) - L, T(20) - L, Bill, "whip", "whip", -1],
  ["oracle", T(20) - L, T(24) - L, OracleScene, "whip", "cut"],
  ["crack", T(24) - L, T(25) - L, C2, "cut", "zoom"],
  ["map", T(25) - L, T(37) - L, MapScene, "zoom", "whip"],
  ["phone", T(37) - L, T(44) - L, PhoneNight, "whip", "zoom"],
  ["crash", T(44) - L, T(54) - L, CrashDay, "zoom", "cut"],
  ["lev", T(54) - L, T(64) - L, Leverage, "cut", "whip"],
  ["fall", T(64) - L, T(65) - L, C3, "whip", "whip", -1],
  ["chart1", T(65) - L, T(70) - L, I1, "whip", "zoom"],
  ["board", T(70) - L, T(81) - L, Boardroom, "zoom", "whip"],
  ["chart2", T(81) - L, T(87) - L, I2, "whip", "whip", -1],
  ["living", T(87) - L, T(94) - L, LivingRoom, "whip", "whip"],
  ["bubble", T(94) - L, T(102) - L, Bubble, "whip", "zoom"],
  ["dash", T(102) - L, T(107) - L, Dashboard, "zoom", "whip", -1],
  ["end", T(107) - L, END + 1, Ending, "whip", "cut"],
];
export const TrillionVideo: React.FC = () => {
  const { s } = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000" }}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("ai-trillion-day/mix.wav")} />
  </AbsoluteFill>;
};
