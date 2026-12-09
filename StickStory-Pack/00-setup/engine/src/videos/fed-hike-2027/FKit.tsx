// Kit for "The Fed raised rates again" (16:9). Reuses the bond + gold kits; adds a Fed building, rate meter, thermostat, credit card, car and a step chain.
import React from "react";
import { Easing } from "remotion";
import { prog, S, useSec } from "../../styles/stickstory/core";
export { Actor, Beacon, big, BLUE, Card, chap, ChapterCard, Claim, Country, DarkStage, Driver, dur, ease, GOLD, GREEN, ip, LineChart, LivingRoom, Pt, RED, Seesaw, Slam, Source, Stamp, svgFull, Thermo, TwoBars, YieldCurve } from "../bond-market-warning/BdKit";
export type { ChData } from "../bond-market-warning/BdKit";
export { Coin, House, Jar } from "../gold-crash-2026/GKit";
export { Sil } from "../nvidia-senate-hearing/NKit";
import { GOLD, GREEN, RED, BLUE } from "../bond-market-warning/BdKit";

/** Fed building (svg), base centre (0,0) */
export const FedBuilding: React.FC<{ k?: number; label?: string }> = ({ k = 1, label = "THE FED" }) => <g transform={`scale(${k})`} fill="#e9e4d8" stroke={S.ink} strokeWidth={6}>
  <rect x={-420} y={-40} width={840} height={40} /><rect x={-440} y={-14} width={880} height={14} fill="#d8d2c2" />
  {[...Array(8)].map((_, i) => <rect key={i} x={-380 + i * 102} y={-330} width={46} height={290} fill="#d8d2c2" />)}
  <rect x={-420} y={-360} width={840} height={30} /><path d="M-450,-360 L0,-500 L450,-360Z" />
  <text y={-385} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={48} fill="#2b2333" stroke="none">{label}</text></g>;

/** big rate meter (HTML): range text that flips from old to new */
export const RateBoard: React.FC<{ x: number; y: number; t: number; t2: number; from: string; to: string; label?: string }> = ({ x, y, t, t2, from, to, label = "FED FUNDS TARGET RANGE" }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.4), q = prog(s, t2, 0.5, Easing.out(Easing.back(1.6)));
  return <div style={{ position: "absolute", left: x, top: y, width: 900, opacity: p, background: "rgba(10,12,22,0.94)", border: `5px solid ${GOLD}`, borderRadius: 24, padding: "26px 34px", fontFamily: S.bold, boxShadow: "0 30px 60px rgba(0,0,0,0.5)", boxSizing: "border-box" }}>
    <div style={{ fontSize: 30, fontWeight: 900, color: GOLD, letterSpacing: 2 }}>{label}</div>
    <div style={{ position: "relative", height: 130, marginTop: 10 }}>
      <div style={{ position: "absolute", fontSize: 100, fontWeight: 900, color: "#fff", opacity: 1 - q, transform: `translateY(${-q * 60}px)` }}>{from}</div>
      <div style={{ position: "absolute", fontSize: 100, fontWeight: 900, color: RED, opacity: q, transform: `translateY(${(1 - q) * 60}px)` }}>{to} <span style={{ fontSize: 70 }}>↑</span></div></div></div>; };

/** thermostat dial (svg) centre (0,0); v 0..1 = hot */
export const Thermostat: React.FC<{ v: number; r?: number }> = ({ v, r = 220 }) => { const a = -135 + 270 * v;
  return <g><circle r={r + 30} fill="#2b2f3e" stroke={S.ink} strokeWidth={8} /><circle r={r} fill="#f4f1ea" stroke={S.ink} strokeWidth={6} />
    <path d={`M${-r * 0.78 * Math.cos(Math.PI / 4)},${r * 0.78 * Math.sin(Math.PI / 4)} A${r * 0.78},${r * 0.78} 0 1,1 ${r * 0.78 * Math.cos(Math.PI / 4)},${r * 0.78 * Math.sin(Math.PI / 4)}`} fill="none" stroke="url(#thg)" strokeWidth={30} strokeLinecap="round" />
    <defs><linearGradient id="thg" x1="0" x2="1"><stop offset="0" stopColor={BLUE} /><stop offset="1" stopColor={RED} /></linearGradient></defs>
    <g transform={`rotate(${a})`}><path d={`M-14,0 L0,${-r * 0.7} L14,0Z`} fill={S.ink} /></g><circle r={26} fill={S.ink} />
    <text y={r * 0.45} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#2b2333">ECONOMY</text>
    <text x={-r * 0.62} y={r * 0.85} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill={BLUE}>COOL</text>
    <text x={r * 0.62} y={r * 0.85} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill={RED}>HOT</text></g>; };

/** credit card (svg), centre (0,0) */
export const CreditCard: React.FC<{ w?: number; c?: string; apr?: string }> = ({ w = 520, c = "#2b2f6e", apr }) => { const h = w * 0.63;
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.06} fill={c} stroke={S.ink} strokeWidth={7} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.06} fill="url(#ccg)" /><defs><linearGradient id="ccg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="rgba(255,255,255,0.25)" /><stop offset="1" stopColor="rgba(255,255,255,0)" /></linearGradient></defs>
    <rect x={-w * 0.38} y={-h * 0.18} width={w * 0.16} height={h * 0.2} rx={8} fill="#e8c66a" stroke={S.ink} strokeWidth={4} />
    <text x={-w * 0.38} y={h * 0.25} fontFamily={S.bold} fontWeight={900} fontSize={w * 0.065} fill="rgba(255,255,255,0.85)">4000 1234 5678 9010</text>
    {apr && <text x={w * 0.42} y={-h * 0.28} textAnchor="end" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.11} fill={GOLD}>{apr}</text>}</g>; };

/** simple car (svg), base centre (0,0) */
export const Car: React.FC<{ c?: string; k?: number }> = ({ c = RED, k = 1 }) => <g transform={`scale(${k})`}>
  <path d="M-200,-40 L-190,-100 L-110,-110 L-60,-170 L90,-170 L150,-110 L200,-95 L205,-40Z" fill={c} stroke={S.ink} strokeWidth={7} strokeLinejoin="round" />
  <path d="M-45,-155 L80,-155 L125,-112 L-85,-112Z" fill="#bfe3ff" stroke={S.ink} strokeWidth={5} /><line x1={20} y1={-155} x2={20} y2={-112} stroke={S.ink} strokeWidth={5} />
  {[-120, 125].map((x) => <g key={x} transform={`translate(${x},-40)`}><circle r={44} fill="#2b2333" /><circle r={18} fill="#aaa" /></g>)}</g>;

/** a numbered step in a horizontal chain (HTML) */
export const ChainStep: React.FC<{ x: number; y: number; t: number; n: number; title: string; sub: string; c: string; w?: number }> = ({ x, y, t, n, title, sub, c, w = 520 }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.4, Easing.out(Easing.back(1.4)));
  return <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${p})`, background: "rgba(10,12,22,0.92)", border: `4px solid ${c}`, borderRadius: 20, padding: "22px 24px", fontFamily: S.bold, boxSizing: "border-box", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
    <div style={{ display: "flex", alignItems: "center" }}><div style={{ width: 64, height: 64, borderRadius: 32, background: c, color: "#fff", fontSize: 40, fontWeight: 900, textAlign: "center", lineHeight: "64px", marginRight: 18, flexShrink: 0 }}>{n}</div>
      <div style={{ fontSize: 38, fontWeight: 900, color: "#fff", lineHeight: 1.05 }}>{title}</div></div>
    <div style={{ fontSize: 28, fontWeight: 800, color: "rgba(255,255,255,0.75)", marginTop: 12, lineHeight: 1.25 }}>{sub}</div></div>; };

