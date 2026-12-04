// Kit for "Gold Crash 2026" (16:9). Reuses the Nvidia kit (stages, cards, Maya's living room) and the Shorts props (boxes, houses, jars).
import React from "react";
import { Easing } from "remotion";
import { prog, S, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, Look2 } from "../../styles/stickstory/rig2";
export { big, Card, chap, ChapterCard, Claim, DarkStage, LineChart, LivingRoom, Quote, Sil, Slam, Source, Stamp, svgFull } from "../nvidia-senate-hearing/NKit";
export type { ChData } from "../nvidia-senate-hearing/NKit";
export { ip } from "../blackstone-explained/BKit";
export { Pt } from "../nvidia-senate-hearing/N2";
export { BANKER, BankBox, Coin, F1, F2, F3, GoldBox, House, Jar, Person, Pie, Pill } from "../gold-fed-shorts/SKit";
export const GOLD = "#ffc23d", RED = "#ff4d4d", GREEN = "#3fcf6a", BLUE = "#2c6fb3";
export const dur = (C: { END: number }, pad = 0.9) => Math.ceil((C.END + pad) * 10) / 10;

/** stack of gold bars (svg), base centre (0,0) */
export const Bars: React.FC<{ n?: number; k?: number }> = ({ n = 6, k = 1 }) => { const rows = [3, 2, 1]; let c = 0;
  return <g transform={`scale(${k})`}>{rows.map((r, ri) => [...Array(r)].map((_, i) => { c++; if (c > n) return null; const x = (i - (r - 1) / 2) * 130, y = -ri * 56;
    return <g key={`${ri}${i}`} transform={`translate(${x},${y})`}><path d="M-60,0 L60,0 L44,-50 L-44,-50Z" fill="#f2b630" stroke={S.ink} strokeWidth={5} /><path d="M-44,-50 L44,-50 L36,-44 L-36,-44Z" fill="#ffe08a" /><path d="M-30,-12 L30,-12" stroke="#c98a1a" strokeWidth={4} /></g>; }))}</g>; };

/** wooden table across the frame (svg) */
export const Table: React.FC<{ y?: number }> = ({ y = 820 }) => <g><rect x={-60} y={y} width={2040} height={34} fill="#a86e33" stroke={S.ink} strokeWidth={6} /><rect x={-60} y={y + 34} width={2040} height={400} fill="#7a4b2a" /></g>;

/** thermometer (svg) base bulb at (0,0) */
export const Thermo: React.FC<{ v: number; h?: number; label?: string }> = ({ v, h = 520, label }) => <g>
  <rect x={-36} y={-h} width={72} height={h} rx={36} fill="#fff" stroke={S.ink} strokeWidth={7} /><rect x={-22} y={-h * v} width={44} height={h * v} rx={22} fill={RED} />
  <circle r={64} fill={RED} stroke={S.ink} strokeWidth={7} />{label && <text x={70} y={-h + 30} fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">{label}</text>}</g>;

/** big animated arrow tile (HTML) */
export const Driver: React.FC<{ x: number; y: number; t: number; title: string; sub: string; c: string; icon: string }> = ({ x, y, t, title, sub, c, icon }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.4, Easing.out(Easing.back(1.6)));
  return <div style={{ position: "absolute", left: x, top: y, width: 540, height: 190, transform: `scale(${p})`, background: "rgba(10,12,22,0.9)", border: `4px solid ${c}`, borderRadius: 20, display: "flex", alignItems: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
    <div style={{ width: 130, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: c }}>{icon}</div>
    <div><div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: "#fff", lineHeight: 1.05 }}>{title}</div><div style={{ fontFamily: S.bold, fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>{sub}</div></div></div>; };

/** a rig character keyed with poses (svg) */
export const Actor: React.FC<{ id: string; x: number; y: number; R: number; L: Look2; keys: { t: number; p: string; stiff?: number }[]; ex: { t: number; e: any }[]; clipY?: number; sweat?: boolean }> = ({ id, x, y, R, L, keys, ex, clipY, sweat }) => {
  const p = usePose2(keys); const e = useExpr2(ex);
  return <Character id={id} x={x} y={y} R={R} L={L} pose={p.pose} impact={p.impact} expr={e} clipY={clipY} rim="#ffcf8a" sweat={sweat} />; };
