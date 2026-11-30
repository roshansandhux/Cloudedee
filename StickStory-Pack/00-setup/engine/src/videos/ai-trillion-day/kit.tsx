// ai-trillion-day: shared kit (timing from voice paragraphs, looks, reusable graphics).
import React from "react";
import { Easing, interpolate, random, spring } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Look2 } from "../../styles/stickstory/rig2";
import PARAS from "./paras.json";

const P = PARAS as { i: number; t: number; t2: number; text: string }[];
/** start of narration paragraph i (s); d = offset inside the paragraph as fraction (0..1) */
export const T = (i: number, frac = 0) => P[i].t + (P[i].t2 - P[i].t) * frac;
export const T2 = (i: number) => P[i].t2;
/** time of the first occurrence of `word` in paragraph i (estimated by character position) */
export const W = (i: number, word: string) => { const p = P[i]; const k = p.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? p.t : p.t + (p.t2 - p.t) * (k / p.text.length); };
export const END = P[P.length - 1].t2 + 1.6;

export const C = S.accent;
export const INK = S.ink;

// ---------- cast (generic, no real people drawn) ----------
export const TRADER: Look2 = { hair: "side", hairColor: "#2b2118", hairLight: "#6b5440", hoodie: ["#2f3b57", "#1a2236", "#4d5f86"], outfit: "suit", shirt: "#eef2f7", tie: "#ff3b30", brow: "#2b2118" };
export const ALEX: Look2 = { hair: "spiky", hairColor: "#1b1620", hairLight: "#5a4a70", hoodie: ["#0f9d8a", "#06594f", "#45d6c2"], print: "#ffc23d", brow: "#1b1620", skin: ["#f3c9a0", "#d9a072", "#9c6340"] };
export const MAYA: Look2 = { hair: "bob", hairColor: "#3a1d14", hairLight: "#8a4a30", hoodie: ["#e0567a", "#9c2c4b", "#ff8fab"], outfit: "tshirt", brow: "#3a1d14", skin: ["#c98d62", "#a86d45", "#6e4128"], earrings: "#ffc23d" };
export const ANALYST: Look2 = { hair: "swoop", hairColor: "#9aa0a8", hairLight: "#d6dade", glasses: "rect", hoodie: ["#4a3a2a", "#2c2219", "#6e5843"], outfit: "suit", shirt: "#f4f0e6", tie: "#3d63ff", brow: "#7a7f86", wrinkles: true };
export const DANCER = (i: number): Look2 => ({ hair: (["spiky", "bob", "swoop", "side", "bald"] as const)[i % 5], hairColor: ["#1b1620", "#5a2d1a", "#d9b25a", "#2b2118", "#111"][i % 5], hairLight: "#777",
  hoodie: [["#9b6bff", "#5a3bb8", "#c4a8ff"], ["#47d7ff", "#1a7fa0", "#a8eeff"], ["#ff4fa3", "#a02a63", "#ff9ccc"], ["#76ff3a", "#3f9a1a", "#bfff9c"], ["#ffc23d", "#b07d10", "#ffe08a"]][i % 5] as [string, string, string],
  outfit: (["hoodie", "tshirt", "jacket", "tshirt", "hoodie"] as const)[i % 5], skin: ([["#ffdcb4", "#f2b886", "#c47c4f"], ["#c98d62", "#a86d45", "#6e4128"], ["#8d5a3b", "#6e4128", "#432517"], ["#f3c9a0", "#d9a072", "#9c6340"], ["#ffe0c0", "#f0bf92", "#c08458"]][i % 5]) as [string, string, string] });

// ---------- generic graphics ----------
/** big outlined number / word slam (HTML) */
export const Slam: React.FC<{ x: number; y: number; t: number; text: React.ReactNode; color?: string; size?: number; rot?: number; t2?: number; anchor?: "left" | "center" }> = ({ x, y, t, text, color = C.red, size = 120, rot = -6, t2 = 1e9, anchor = "center" }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.28], [0.3, 1.12, 1], clamp); const out = interpolate(s, [t2 - 0.2, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"},-50%) rotate(${rot}deg) scale(${sc})`, opacity: out, fontFamily: S.bold, fontWeight: 900, fontSize: size, color, WebkitTextStroke: `${size * 0.08}px #0a0608`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.07}px 0 #0a0608, 0 0 ${size * 0.35}px ${color}66`, whiteSpace: "nowrap", lineHeight: 1 }}>{text}</div>;
};
/** handwritten label */
export const Label: React.FC<{ x: number; y: number; t: number; t2?: number; text: string; size?: number; color?: string; center?: boolean }> = ({ x, y, t, t2 = 1e9, text, size = 40, color = "#fff", center }) => {
  const { s } = useSec(); if (s < t || s > t2) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: center ? "translateX(-50%)" : undefined, fontFamily: S.hand, fontWeight: 700, fontSize: size, color, textShadow: "0 3px 10px #000, 0 0 2px #000", opacity: prog(s, t, 0.15) * interpolate(s, [t2 - 0.15, t2], [1, 0], clamp), whiteSpace: "nowrap" }}>{text}</div>;
};
/** money counter text with suffix formatting */
export const Money: React.FC<{ from: number; to: number; t: number; d?: number; unit?: string; pre?: string; dec?: number }> = ({ from, to, t, d = 0.8, unit = "", pre = "$", dec = 0 }) => {
  const { s } = useSec(); const v = from + (to - from) * prog(s, t, d, Easing.out(Easing.cubic));
  return <>{pre}{v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}{unit}</>;
};
/** calendar page (SVG, centred at 0,0) */
export const CalPage: React.FC<{ month: string; day: string; w?: number; color?: string }> = ({ month, day, w = 220, color = C.red }) => {
  const h = w * 1.05;
  return <g>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={18} fill="rgba(0,0,0,0.45)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#f7f3ea" stroke={INK} strokeWidth={6} />
    <path d={`M${-w / 2},${-h / 2 + 18} Q${-w / 2},${-h / 2} ${-w / 2 + 18},${-h / 2} L${w / 2 - 18},${-h / 2} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 18} L${w / 2},${-h / 2 + w * 0.3} L${-w / 2},${-h / 2 + w * 0.3} Z`} fill={color} stroke={INK} strokeWidth={6} />
    <text x={0} y={-h / 2 + w * 0.22} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={w * 0.16} fill="#fff" letterSpacing={2}>{month}</text>
    <text x={0} y={h / 2 - w * 0.17} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={w * 0.46} fill={INK}>{day}</text>
    {[-0.28, 0.28].map((u) => <rect key={u} x={u * w - 7} y={-h / 2 - 16} width={14} height={34} rx={7} fill="#c9ccd6" stroke={INK} strokeWidth={4} />)}
  </g>;
};
/** calendar that pops in at t (HTML wrapper) */
export const Calendar: React.FC<{ x: number; y: number; t: number; t2?: number; month: string; day: string; w?: number; color?: string; rot?: number }> = ({ x, y, t, t2 = 1e9, month, day, w = 220, color, rot = -4 }) => {
  const { s, f, fr, fps } = useSec(); if (s < t || s > t2 + 0.3) return null; const p = spring({ frame: f - fr(t), fps, config: { damping: 11, stiffness: 170 } });
  const out = interpolate(s, [t2, t2 + 0.3], [0, 1], clamp);
  return <svg width={w * 1.4} height={w * 1.5} style={{ position: "absolute", left: x - w * 0.7, top: y - w * 0.75 - out * 200, overflow: "visible", opacity: 1 - out }}>
    <g transform={`translate(${w * 0.7},${w * 0.75}) rotate(${rot + (1 - p) * 20 + out * 25}) scale(${p})`}><CalPage month={month} day={day} w={w} color={color} /></g></svg>;
};
/** red / green stock ticker strip (HTML) */
export const TICKS: [string, number][] = [["NVDA", -9.3], ["AMD", -17.3], ["QCOM", -8.6], ["MSFT", -2.4], ["GOOGL", -3.1], ["META", -3.8], ["AMZN", -2.6], ["ORCL", -6.2], ["AVGO", -10.1], ["MU", -11.4], ["TSM", -7.9], ["ARM", -12.2]];
export const Ticker: React.FC<{ y: number; red: number; speed?: number; h?: number }> = ({ y, red, speed = 120, h = 64 }) => {
  const { s } = useSec(); const items = [...TICKS, ...TICKS, ...TICKS]; const off = -(s * speed) % (TICKS.length * 260);
  return <div style={{ position: "absolute", left: 0, top: y, width: 1920, height: h, background: "linear-gradient(#07090f,#020306)", borderTop: "3px solid #1d2433", borderBottom: "3px solid #1d2433", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: off, top: 0, display: "flex", height: h, alignItems: "center" }}>
      {items.map(([n, v], i) => { const val = v * red + (1 - red) * (0.6 + random(n) * 1.8); const up = val >= 0; return <div key={i} style={{ width: 260, fontFamily: S.bold, fontWeight: 900, fontSize: h * 0.42, color: up ? C.green : C.red, textShadow: `0 0 12px ${up ? C.green : C.red}88` }}>
        {n} <span style={{ fontSize: h * 0.36 }}>{up ? "▲" : "▼"}{Math.abs(val).toFixed(1)}%</span></div>; })}
    </div>
  </div>;
};
/** glossy dark stage background with floor grid (HTML, static) */
export const StageBg: React.FC<{ hue?: string; floor?: string }> = ({ hue = "#241a55", floor = "rgba(155,107,255,0.22)" }) =>
  <div style={{ position: "absolute", left: -400, top: -300, width: 2720, height: 1680, background: `radial-gradient(ellipse at 50% 30%, ${hue} 0%, #0b0820 55%, #04030c 100%)` }}>
    <div style={{ position: "absolute", left: 0, top: 1080, width: 2720, height: 600, background: `linear-gradient(${floor}, rgba(0,0,0,0))`, maskImage: "linear-gradient(#000,transparent)" }} />
    <div style={{ position: "absolute", left: 0, top: 1060, width: 2720, height: 620, opacity: 0.6, background: `repeating-linear-gradient(90deg, ${floor} 0 2px, transparent 2px 140px)`, transform: "perspective(600px) rotateX(70deg)", transformOrigin: "50% 0" }} />
  </div>;
/** simple data-center building (SVG, origin = bottom centre) */
export const DataCenter: React.FC<{ w?: number; glow?: string; on?: number }> = ({ w = 520, glow = C.cyan, on = 1 }) => {
  const { s } = useSec(); const h = w * 0.42;
  return <g>
    <ellipse cx={0} cy={6} rx={w * 0.62} ry={22} fill="rgba(0,0,0,0.45)" />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="#1b2233" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={-h} width={w} height={h * 0.18} rx={10} fill="#2a3550" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 7 }, (_, i) => <g key={i}>{Array.from({ length: 3 }, (_, j) => { const lit = random(`dc${i}${j}`) > 0.2 && on > 0.5; const bl = 0.6 + 0.4 * Math.sin(s * (3 + random(`b${i}${j}`) * 5) + i);
      return <rect key={j} x={-w / 2 + 24 + i * (w - 48) / 7} y={-h + h * 0.26 + j * h * 0.23} width={(w - 48) / 7 - 14} height={h * 0.15} rx={4} fill={lit ? glow : "#0b0e16"} opacity={lit ? bl * 0.85 : 1} style={lit ? { filter: `drop-shadow(0 0 6px ${glow})` } : undefined} />; })}</g>)}
    {[-0.3, 0, 0.3].map((u) => <g key={u} transform={`translate(${u * w},${-h - 10})`}><rect x={-34} y={-26} width={68} height={30} rx={6} fill="#323d58" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${s * 400})`}><path d="M0,-11 L4,0 L0,11 L-4,0Z M-11,0 L0,4 L11,0 L0,-4Z" fill="#8fa3c8" transform="translate(0,-11)" /></g></g>)}
  </g>;
};
/** stylised logo block (no official logos: name in a coloured badge) */
export const Badge: React.FC<{ name: string; color: string; w?: number; h?: number; text?: string }> = ({ name, color, w = 240, h = 90, text = "#fff" }) =>
  <g><rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} rx={16} fill="rgba(0,0,0,0.5)" /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={color} stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 8} y={-h / 2 + 6} width={w - 16} height={h * 0.3} rx={10} fill="rgba(255,255,255,0.18)" />
    <text x={0} y={h * 0.16} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={Math.min(h * 0.45, (w * 1.55) / name.length)} fill={text}>{name}</text></g>;
/** money bag (SVG, centred) */
export const MoneyBag: React.FC<{ r?: number; color?: string }> = ({ r = 60, color = "#7fcf5a" }) =>
  <g><path d={`M${-r * 0.35},${-r * 0.9} L${r * 0.35},${-r * 0.9} L${r * 0.2},${-r * 0.55} Q${r * 1.1},${-r * 0.2} ${r * 0.9},${r * 0.6} Q${r * 0.6},${r} 0,${r} Q${-r * 0.6},${r} ${-r * 0.9},${r * 0.6} Q${-r * 1.1},${-r * 0.2} ${-r * 0.2},${-r * 0.55} Z`} fill={color} stroke={INK} strokeWidth={r * 0.09} strokeLinejoin="round" />
    <path d={`M${-r * 0.3},${-r * 0.6} L${r * 0.3},${-r * 0.6}`} stroke={INK} strokeWidth={r * 0.1} /><text x={0} y={r * 0.55} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={r * 0.9} fill="#1d4a12">$</text></g>;
/** chip icon (SVG, centred) */
export const Chip: React.FC<{ w?: number; color?: string; label?: string; crack?: number }> = ({ w = 160, color = "#76ff3a", label = "AI", crack = 0 }) => {
  const pins = Array.from({ length: 6 }, (_, i) => -w * 0.33 + i * w * 0.132);
  return <g>
    {pins.map((p) => <g key={p}><rect x={p - 5} y={-w / 2 - 16} width={10} height={20} rx={3} fill="#c9ccd6" stroke={INK} strokeWidth={3} /><rect x={p - 5} y={w / 2 - 4} width={10} height={20} rx={3} fill="#c9ccd6" stroke={INK} strokeWidth={3} />
      <rect x={-w / 2 - 16} y={p - 5} width={20} height={10} rx={3} fill="#c9ccd6" stroke={INK} strokeWidth={3} /><rect x={w / 2 - 4} y={p - 5} width={20} height={10} rx={3} fill="#c9ccd6" stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-w / 2} y={-w / 2} width={w} height={w} rx={w * 0.1} fill="#1a1d24" stroke={INK} strokeWidth={6} />
    <rect x={-w * 0.32} y={-w * 0.32} width={w * 0.64} height={w * 0.64} rx={w * 0.06} fill={color} stroke={INK} strokeWidth={5} style={{ filter: `drop-shadow(0 0 ${w * 0.08}px ${color})` }} />
    <text x={0} y={w * 0.1} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={w * (label.length > 3 ? 0.14 : 0.26)} fill="#0b1a0b">{label}</text>
    {crack > 0 && <path d={`M${-w * 0.1},${-w / 2} L${w * 0.05},${-w * 0.15} L${-w * 0.08},${w * 0.05} L${w * 0.12},${w * 0.5}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - crack} stroke="#fff" strokeWidth={7} fill="none" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 6px #ff3b30)" }} />}
  </g>;
};
/** red SELL button (SVG, centred) */
export const SellButton: React.FC<{ r?: number; press?: number }> = ({ r = 110, press = 0 }) =>
  <g><ellipse cx={0} cy={r * 0.5} rx={r * 1.25} ry={r * 0.45} fill="#2a2d36" stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={r * 0.32} rx={r * 1.05} ry={r * 0.38} fill="#7a0e0a" stroke={INK} strokeWidth={7} />
    <g transform={`translate(0,${press * r * 0.18})`}><ellipse cx={0} cy={r * 0.1} rx={r} ry={r * 0.36} fill="#b3170f" stroke={INK} strokeWidth={7} /><ellipse cx={0} cy={0} rx={r} ry={r * 0.36} fill="#ff3b30" stroke={INK} strokeWidth={7} />
      <ellipse cx={-r * 0.3} cy={-r * 0.08} rx={r * 0.4} ry={r * 0.1} fill="#fff" opacity={0.35} />
      <text x={0} y={r * 0.12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={r * 0.42} fill="#fff" transform="scale(1,0.55)">SELL</text></g></g>;
/** generic stick hand (SVG mitten, pointing down) */
export const Mitten: React.FC<{ k?: number; color?: string; skin?: string }> = ({ k = 1, color = "#2f3b57", skin = "#f2b886" }) =>
  <g transform={`scale(${k})`}><rect x={-26} y={-200} width={52} height={170} rx={20} fill={color} stroke={INK} strokeWidth={7} /><ellipse cx={0} cy={0} rx={34} ry={30} fill={skin} stroke={INK} strokeWidth={7} /></g>;
/** soft light pool (HTML) */
export const Glow: React.FC<{ x: number; y: number; w: number; h: number; color: string; o?: number }> = ({ x, y, w, h, color, o = 0.25 }) =>
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, background: `radial-gradient(ellipse, ${color} 0%, rgba(0,0,0,0) 65%)`, opacity: o, mixBlendMode: "screen", pointerEvents: "none" }} />;
/** line chart path drawing (SVG); pts in local coords; draw from t over d */
export const LineDraw: React.FC<{ pts: [number, number][]; t: number; d: number; color: string; w?: number; fillTo?: number }> = ({ pts, t, d, color, w = 10, fillTo }) => {
  const { s } = useSec(); const p = prog(s, t, d, Easing.inOut(Easing.cubic)); if (p <= 0) return null;
  const path = "M" + pts.map((q) => q.join(",")).join(" L"); const n = Math.max(1, Math.floor(p * (pts.length - 1)));
  const fr = p * (pts.length - 1) - n + 1; const last = pts[Math.min(pts.length - 1, n)]; const prev = pts[n - 1];
  const tip: [number, number] = n >= pts.length - 1 && p >= 1 ? pts[pts.length - 1] : [prev[0] + (last[0] - prev[0]) * Math.min(1, fr), prev[1] + (last[1] - prev[1]) * Math.min(1, fr)];
  return <g>
    {fillTo !== undefined && <path d={`M${pts[0][0]},${fillTo} L${pts.slice(0, n).map((q) => q.join(",")).join(" L")} L${tip.join(",")} L${tip[0]},${fillTo} Z`} fill={color} opacity={0.14} />}
    <path d={path} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={color} strokeWidth={w} fill="none" strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
    <circle cx={tip[0]} cy={tip[1]} r={w * 1.3} fill="#fff" stroke={color} strokeWidth={w * 0.5} />
  </g>;
};
export const rnd = random;
