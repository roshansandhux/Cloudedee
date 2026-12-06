// Kit for "Is the bond market warning us?" (16:9). Reuses the gold kit + new bond props: flags, warning beacon, yield curve, seesaw, country tile.
import React from "react";
import { Easing, interpolate } from "remotion";
import { prog, S, useSec } from "../../styles/stickstory/core";
export { Actor, big, BLUE, Card, chap, ChapterCard, Claim, DarkStage, Driver, dur, GOLD, GREEN, ip, LineChart, LivingRoom, Pill, Pt, RED, Slam, Source, Stamp, svgFull, Thermo } from "../gold-crash-2026/GKit";
export type { ChData } from "../gold-crash-2026/GKit";
import { GOLD, GREEN, RED, BLUE } from "../gold-crash-2026/GKit";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** simple drawn flag, top-left (0,0), w x 2/3 w */
export const Flag: React.FC<{ c: "us" | "jp" | "uk" | "de"; w?: number }> = ({ c, w = 180 }) => { const h = (w * 2) / 3;
  const frame = <rect width={w} height={h} fill="none" stroke={S.ink} strokeWidth={5} rx={6} />;
  if (c === "jp") return <g><rect width={w} height={h} fill="#fff" rx={6} /><circle cx={w / 2} cy={h / 2} r={h * 0.3} fill="#bc002d" />{frame}</g>;
  if (c === "de") return <g><rect width={w} height={h / 3} fill="#111" /><rect y={h / 3} width={w} height={h / 3} fill="#dd0000" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#ffce00" />{frame}</g>;
  if (c === "us") return <g><rect width={w} height={h} fill="#fff" rx={6} />{[0, 2, 4, 6, 8, 10, 12].map((i) => <rect key={i} y={(i * h) / 13} width={w} height={h / 13} fill="#b22234" />)}<rect width={w * 0.42} height={(7 * h) / 13} fill="#3c3b6e" />
    {[...Array(12)].map((_, i) => <circle key={i} cx={w * 0.05 + (i % 4) * w * 0.1} cy={h * 0.07 + Math.floor(i / 4) * h * 0.16} r={w * 0.018} fill="#fff" />)}{frame}</g>;
  return <g><rect width={w} height={h} fill="#012169" rx={6} /><path d={`M0,0 L${w},${h} M${w},0 L0,${h}`} stroke="#fff" strokeWidth={h * 0.2} /><path d={`M0,0 L${w},${h} M${w},0 L0,${h}`} stroke="#c8102e" strokeWidth={h * 0.07} />
    <path d={`M${w / 2},0 V${h} M0,${h / 2} H${w}`} stroke="#fff" strokeWidth={h * 0.32} /><path d={`M${w / 2},0 V${h} M0,${h / 2} H${w}`} stroke="#c8102e" strokeWidth={h * 0.18} />{frame}</g>; };

/** country tile (HTML) with an svg flag */
export const Country: React.FC<{ x: number; y: number; t: number; c: "us" | "jp" | "uk" | "de"; name: string; big: string; sub: string; col?: string; w?: number }> = ({ x, y, t, c, name, big, sub, col = RED, w = 400 }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.4, Easing.out(Easing.back(1.5)));
  return <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${p})`, background: "rgba(10,12,22,0.92)", border: `4px solid ${col}`, borderRadius: 22, padding: "24px 20px", textAlign: "center", fontFamily: S.bold, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
    <svg width={150} height={100}><Flag c={c} w={150} /></svg>
    <div style={{ fontSize: 40, fontWeight: 900, color: "#fff", marginTop: 10 }}>{name}</div>
    <div style={{ fontSize: 62, fontWeight: 900, color: col, lineHeight: 1.1, marginTop: 6 }}>{big}</div>
    <div style={{ fontSize: 26, fontWeight: 800, color: "rgba(255,255,255,0.75)", marginTop: 6 }}>{sub}</div></div>; };

/** rotating warning beacon (svg), base centre (0,0) */
export const Beacon: React.FC<{ on: boolean; k?: number }> = ({ on, k = 1 }) => { const { f } = useSec(); const a = (f * 9) % 360;
  return <g transform={`scale(${k})`}>
    {on && <g opacity={0.55}><path d={`M0,-110 L${700 * Math.cos((a * Math.PI) / 180)},${-110 + 220 * Math.sin((a * Math.PI) / 180) - 120} L${700 * Math.cos(((a + 18) * Math.PI) / 180)},${-110 + 220 * Math.sin(((a + 18) * Math.PI) / 180) - 120}Z`} fill="rgba(255,60,60,0.5)" style={{ filter: "blur(6px)" }} />
      <circle cy={-110} r={180} fill="rgba(255,50,50,0.25)" style={{ filter: "blur(30px)" }} /></g>}
    <rect x={-90} y={-30} width={180} height={30} rx={8} fill="#3a3a48" stroke={S.ink} strokeWidth={6} />
    <path d="M-70,-30 L-70,-150 Q0,-210 70,-150 L70,-30Z" fill={on ? (Math.sin(f / 3) > 0 ? "#ff4040" : "#c42020") : "#6a2a2a"} stroke={S.ink} strokeWidth={6} />
    <path d="M-40,-60 L-40,-140" stroke="rgba(255,255,255,0.5)" strokeWidth={12} strokeLinecap="round" /></g>; };

/** yield curve chart (svg). shape: -1 inverted … 0 flat … 1 normal. yields drawn from a base. */
export const YieldCurve: React.FC<{ x: number; y: number; w: number; h: number; shape: number; label?: string; col?: string }> = ({ x, y, w, h, shape, label, col = GOLD }) => {
  const M = ["3 MO", "2 YR", "5 YR", "10 YR", "30 YR"], fx = [0, 0.4, 0.62, 0.8, 1];
  const Y = (i: number) => { const base = 0.5; const slope = shape * 0.32; const v = base + slope * (Math.sqrt(fx[i]) - 0.5); return y + h - v * h; };
  const X = (i: number) => x + fx[i] * w;
  const d = M.map((_, i) => `${i ? "L" : "M"}${X(i)},${Y(i)}`).join(" ");
  return <g><rect x={x - 30} y={y - 30} width={w + 60} height={h + 90} rx={18} fill="rgba(10,12,22,0.7)" />
    {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={x} x2={x + w} y1={y + h * g} y2={y + h * g} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />)}
    <text x={x} y={y - 4} fontFamily={S.bold} fontWeight={900} fontSize={24} fill="rgba(255,255,255,0.6)">YIELD ↑</text>
    <path d={d} stroke={col} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${col})` }} />
    {M.map((m, i) => <g key={m}><circle cx={X(i)} cy={Y(i)} r={12} fill="#fff" stroke={S.ink} strokeWidth={4} /><text x={X(i)} y={y + h + 44} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={26} fill="#fff">{m}</text></g>)}
    {label && <text x={x + w} y={y - 4} textAnchor="end" fontFamily={S.bold} fontWeight={900} fontSize={30} fill={col}>{label}</text>}</g>; };

/** price vs yield seesaw (svg), pivot base (0,0). tilt>0 = price side down */
export const Seesaw: React.FC<{ tilt: number }> = ({ tilt }) => <g>
  <path d="M-90,0 L90,0 L0,-140Z" fill="#c9a24e" stroke={S.ink} strokeWidth={6} />
  <g transform={`translate(0,-140) rotate(${tilt})`}><rect x={-640} y={-16} width={1280} height={32} rx={12} fill="#8a6a42" stroke={S.ink} strokeWidth={6} />
    <g transform="translate(-480,-16)"><rect x={-150} y={-170} width={300} height={170} rx={20} fill={BLUE} stroke={S.ink} strokeWidth={6} /><text y={-95} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">BOND</text><text y={-45} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">PRICE</text></g>
    <g transform="translate(480,-16)"><rect x={-150} y={-170} width={300} height={170} rx={20} fill={GOLD} stroke={S.ink} strokeWidth={6} /><text y={-75} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#2b2333">YIELD</text></g></g></g>;

/** an I.O.U. paper (HTML) */
export const Iou: React.FC<{ x: number; y: number; t: number; rot?: number; amt?: string }> = ({ x, y, t, rot = -4, amt = "$100" }) => { const { s } = useSec(); if (s < t) return null; const p = prog(s, t, 0.45, Easing.out(Easing.back(1.4)));
  return <div style={{ position: "absolute", left: x, top: y, width: 620, height: 380, transform: `rotate(${rot}deg) scale(${p})`, background: "linear-gradient(180deg,#fffaf0,#f1e6cf)", border: `6px solid ${S.ink}`, borderRadius: 14, boxShadow: "0 30px 60px rgba(0,0,0,0.5)", fontFamily: S.bold, padding: 30, boxSizing: "border-box" }}>
    <div style={{ fontSize: 30, fontWeight: 900, color: "#8a6a42", letterSpacing: 4 }}>GOVERNMENT BOND</div>
    <div style={{ fontSize: 120, fontWeight: 900, color: "#2b2333", lineHeight: 1.1 }}>I.O.U.</div>
    <div style={{ fontSize: 44, fontWeight: 900, color: "#2b2333" }}>{amt} <span style={{ color: GREEN }}>+ interest</span></div>
    <div style={{ position: "absolute", right: 30, bottom: 26, fontSize: 24, fontWeight: 800, color: "#8a6a42" }}>pay back: later</div></div>; };

/** two bars (svg) comparing values; base-left (0,0) */
export const TwoBars: React.FC<{ a: number; b: number; la: string; lb: string; va: string; vb: string; p: number; ca?: string; cb?: string; hmax?: number }> = ({ a, b, la, lb, va, vb, p, ca = RED, cb = BLUE, hmax = 520 }) => { const m = Math.max(a, b);
  const bar = (x: number, v: number, c: string, l: string, vt: string) => { const h = (v / m) * hmax * p; return <g transform={`translate(${x},0)`}><rect x={0} y={-h} width={300} height={h} rx={14} fill={c} stroke={S.ink} strokeWidth={6} />
    <text x={150} y={-h - 24} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={56} fill="#fff" opacity={p}>{vt}</text><text x={150} y={56} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">{l}</text></g>; };
  return <g>{bar(0, a, ca, la, va)}{bar(400, b, cb, lb, vb)}</g>; };

export const ease = (s: number, a: number, b: number, from: number, to: number) => interpolate(s, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
