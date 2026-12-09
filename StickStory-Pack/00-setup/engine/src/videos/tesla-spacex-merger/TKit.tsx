// Kit for "Tesla–SpaceX merger called off" (16:9). Reuses Fed/bond/gold kits; adds a car factory, rocket, stock ticker,
// SEC-style filing, deal-premium balloon, padlock, index-fund pie, fortune bars and a calendar tile.
import React from "react";
import { Easing } from "remotion";
import { prog, S, useSec } from "../../styles/stickstory/core";
export { BLUE, Card, chap, ChapterCard, DarkStage, Driver, dur, GOLD, GREEN, ip, LineChart, LivingRoom, RED, Seesaw, Sil, Slam, Source, Stamp, svgFull, TwoBars, Coin, Car } from "../fed-hike-2027/FKit";
export type { ChData } from "../fed-hike-2027/FKit";
import { GOLD, GREEN, RED, BLUE } from "../fed-hike-2027/FKit";

/** EV factory (svg), base centre (0,0), ~600 wide */
export const Factory: React.FC<{ k?: number; label?: string; glow?: string }> = ({ k = 1, label = "TESLA", glow = RED }) => <g transform={`scale(${k})`} stroke={S.ink} strokeWidth={6}>
  <rect x={-300} y={-260} width={600} height={260} fill="#d9dde6" />
  <path d="M-300,-260 L-200,-330 L-100,-260 L0,-330 L100,-260 L200,-330 L300,-260Z" fill="#b9c0cc" />
  <rect x={180} y={-420} width={60} height={160} fill="#9aa3b2" />
  {[...Array(4)].map((_, i) => <rect key={i} x={-260 + i * 120} y={-200} width={80} height={60} fill="#7fb6ff" />)}
  <rect x={-90} y={-110} width={180} height={110} fill="#5b6475" />
  <rect x={-300} y={-260} width={600} height={34} fill={glow} />
  <text y={-234} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={28} fill="#fff" stroke="none" letterSpacing={6}>{label}</text></g>;

/** rocket (svg), base centre (0,0), ~520 tall; flame flickers when lit */
export const Rocket: React.FC<{ k?: number; label?: string; lit?: boolean }> = ({ k = 1, label = "SPACEX", lit }) => { const { f } = useSec();
  const fl = 1 + Math.sin(f * 1.7) * 0.12;
  return <g transform={`scale(${k})`} stroke={S.ink} strokeWidth={6}>
    {lit && <path d={`M-40,0 Q0,${160 * fl} 40,0Z`} fill={GOLD} stroke="none" />}
    {lit && <path d={`M-22,0 Q0,${95 * fl} 22,0Z`} fill="#fff6c8" stroke="none" />}
    <path d="M-60,-20 L-110,40 L-110,-60 L-60,-130Z" fill="#c9ced8" /><path d="M60,-20 L110,40 L110,-60 L60,-130Z" fill="#c9ced8" />
    <rect x={-60} y={-430} width={120} height={430} fill="#f2f4f8" />
    <path d="M-60,-430 Q0,-560 60,-430Z" fill="#e3e7ee" />
    <circle cx={0} cy={-340} r={30} fill="#7fb6ff" />
    <text transform="translate(12,-60) rotate(-90)" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#2b2333" stroke="none" letterSpacing={4}>{label}</text></g>; };

/** stock ticker card (HTML): symbol, price, % move with a mini sparkline drawn in */
export const Ticker: React.FC<{ x: number; y: number; t: number; sym: string; name: string; price: string; chg: string; up?: boolean; pts?: number[]; w?: number }> = ({ x, y, t, sym, name, price, chg, up, pts = [5, 6, 5.5, 7, 6.8, 7.2, 4], w = 620 }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.4, Easing.out(Easing.back(1.4))), d = prog(s, t + 0.3, 1.2); const c = up ? GREEN : RED;
  const mn = Math.min(...pts), mx = Math.max(...pts), W = w - 80, H = 120;
  const path = pts.map((v, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * W},${H - ((v - mn) / (mx - mn || 1)) * H}`).join(" ");
  return <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${p})`, transformOrigin: "50% 50%", background: "rgba(10,12,22,0.94)", border: `4px solid ${c}`, borderRadius: 22, padding: "22px 40px", boxSizing: "border-box", fontFamily: S.bold, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><div style={{ fontSize: 50, fontWeight: 900, color: "#fff" }}>{sym}</div><div style={{ fontSize: 26, fontWeight: 800, color: "rgba(255,255,255,0.6)" }}>{name}</div></div>
    <svg width={W} height={H + 10} style={{ display: "block", margin: "12px 0" }}><path d={path} stroke={c} strokeWidth={6} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} /></svg>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><div style={{ fontSize: 58, fontWeight: 900, color: "#fff" }}>{price}</div><div style={{ fontSize: 50, fontWeight: 900, color: c }}>{up ? "▲" : "▼"} {chg}</div></div></div>; };

/** SEC-style filing sheet (HTML) */
export const Filing: React.FC<{ x: number; y: number; t: number; form?: string; who: string; date: string; line: string; rot?: number }> = ({ x, y, t, form = "FORM 8-K", who, date, line, rot = -3 }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.5, Easing.out(Easing.cubic));
  return <div style={{ position: "absolute", left: x, top: y, width: 560, height: 700, transform: `translateY(${(1 - p) * 500}px) rotate(${rot}deg)`, opacity: p, background: "linear-gradient(180deg,#fffef9,#efeadf)", borderRadius: 10, boxShadow: "0 30px 70px rgba(0,0,0,0.55)", padding: "40px 46px", boxSizing: "border-box", fontFamily: S.bold, color: "#2b2333" }}>
    <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 3, color: "#777" }}>SECURITIES FILING</div>
    <div style={{ fontSize: 54, fontWeight: 900, marginTop: 6 }}>{form}</div>
    <div style={{ fontSize: 30, fontWeight: 900, marginTop: 14 }}>{who}</div><div style={{ fontSize: 24, fontWeight: 800, color: "#777" }}>{date}</div>
    <div style={{ height: 4, background: "#2b2333", margin: "22px 0" }} />
    <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.35 }}>{line}</div>
    {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ height: 14, background: "#d9d3c6", borderRadius: 7, margin: "16px 0", width: `${90 - i * 9}%` }} />)}</div>; };

/** deal-premium balloon tied to a price bar; pops at tp */
export const Balloon: React.FC<{ x: number; y: number; t: number; tp: number; label?: string }> = ({ x, y, t, tp, label = "DEAL PREMIUM" }) => { const { s, f } = useSec(); if (s < t) return null;
  const g = prog(s, t, 0.8, Easing.out(Easing.back(1.5))); const bob = Math.sin(f / 9) * 8;
  if (s >= tp) { const q = prog(s, tp, 0.35); return <g transform={`translate(${x},${y})`} opacity={1 - q}>
    {[...Array(10)].map((_, i) => { const a = (i / 10) * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * 60 * (1 + q * 3)},${Math.sin(a) * 60 * (1 + q * 3) - 160} l${Math.cos(a) * 40},${Math.sin(a) * 40}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />; })}
    <text y={-150} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={90} fill="#fff">POP!</text></g>; }
  return <g transform={`translate(${x},${y + bob})`}>
    <path d="M0,0 Q20,-60 0,-90" stroke="#ddd" strokeWidth={4} fill="none" />
    <ellipse cx={0} cy={-90 - 130 * g} rx={115 * g} ry={130 * g} fill={GOLD} stroke={S.ink} strokeWidth={6} />
    <ellipse cx={-40 * g} cy={-90 - 175 * g} rx={22 * g} ry={34 * g} fill="#fff" opacity={0.5} />
    {g > 0.6 && <text y={-90 - 125 * g} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#2b2333">{label.split(" ").map((w, i) => <tspan key={i} x={0} dy={i ? 36 : -10}>{w}</tspan>)}</text>}</g>; };

/** padlock (svg) centred; open 0..1 lifts the shackle */
export const Padlock: React.FC<{ open: number; k?: number; c?: string }> = ({ open, k = 1, c = GOLD }) => <g transform={`scale(${k})`} stroke={S.ink} strokeWidth={8}>
  <path d="M-90,20 L-90,-150 A90,90 0 0 1 90,-150 L90,20" transform={`translate(0,${-open * 70}) rotate(${-open * 35},-90,20)`} fill="none" stroke="#9aa3b2" strokeWidth={34} strokeLinecap="round" />
  <rect x={-150} y={-50} width={300} height={240} rx={30} fill={c} />
  <circle cx={0} cy={50} r={26} fill="#2b2333" stroke="none" /><rect x={-10} y={56} width={20} height={60} fill="#2b2333" stroke="none" /></g>;

/** donut "index fund" with one highlighted slice (svg) */
export const Donut: React.FC<{ r?: number; parts: { v: number; c: string }[]; p: number; hi?: number; label?: string }> = ({ r = 200, parts, p, hi = -1, label }) => {
  const tot = parts.reduce((a, b) => a + b.v, 0); let acc = 0;
  return <g>{parts.map((pt, i) => { const a0 = (acc / tot) * Math.PI * 2 * p - Math.PI / 2; acc += pt.v; const a1 = (acc / tot) * Math.PI * 2 * p - Math.PI / 2;
    const off = i === hi ? 30 : 0, am = (a0 + a1) / 2, ox = Math.cos(am) * off, oy = Math.sin(am) * off, R = r, ri = r * 0.55, lg = a1 - a0 > Math.PI ? 1 : 0;
    return <path key={i} transform={`translate(${ox},${oy})`} d={`M${Math.cos(a0) * R},${Math.sin(a0) * R} A${R},${R} 0 ${lg} 1 ${Math.cos(a1) * R},${Math.sin(a1) * R} L${Math.cos(a1) * ri},${Math.sin(a1) * ri} A${ri},${ri} 0 ${lg} 0 ${Math.cos(a0) * ri},${Math.sin(a0) * ri}Z`} fill={pt.c} stroke={S.ink} strokeWidth={4} />; })}
    {label && <text y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">{label}</text>}</g>; };

/** calendar tile (HTML) */
export const CalTile: React.FC<{ x: number; y: number; t: number; mon: string; day: string; c?: string; rot?: number; note?: string }> = ({ x, y, t, mon, day, c = RED, rot = -3, note }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.4, Easing.out(Easing.back(1.6)));
  return <div style={{ position: "absolute", left: x, top: y, width: 260, transform: `scale(${p}) rotate(${rot}deg)`, fontFamily: S.bold, textAlign: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", borderRadius: 16, overflow: "hidden", background: "#fffef9" }}>
    <div style={{ background: c, color: "#fff", fontSize: 34, fontWeight: 900, padding: "10px 0", letterSpacing: 2 }}>{mon}</div>
    <div style={{ fontSize: 140, fontWeight: 900, color: "#2b2333", lineHeight: 1.1 }}>{day}</div>
    {note && <div style={{ fontSize: 22, fontWeight: 900, color: "#777", paddingBottom: 12 }}>{note}</div>}</div>; };

/** big number line (HTML) */
export const BigNum: React.FC<{ x: number; y: number; t: number; v: string; sub: string; c?: string; w?: number; size?: number }> = ({ x, y, t, v, sub, c = RED, w = 900, size = 170 }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.35, Easing.out(Easing.back(1.8)));
  return <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: S.bold, transform: `scale(${p})` }}>
    <div style={{ fontSize: size, fontWeight: 900, color: c, lineHeight: 1, textShadow: "0 10px 40px rgba(0,0,0,0.6)" }}>{v}</div>
    <div style={{ fontSize: 40, fontWeight: 900, color: "#fff", marginTop: 12 }}>{sub}</div></div>; };
