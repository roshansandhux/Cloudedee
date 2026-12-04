// Kit for the gold / Fed Shorts (1080x1920): captions, vertical stage, boxes, houses, newspaper, pie.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Look2, P2 } from "../../styles/stickstory/rig2";
P2.sThink = { ls: 22, le: -40, rs: 40, re: -150, rh: "fist", lookX: -0.3, lookY: -0.3, tilt: -5 };
P2.sCalm = { ls: 30, le: -64, rs: 30, re: -64, lookX: 0, tilt: 3 };
P2.sPhone = { ls: 26, le: -60, rs: 40, re: -110, rh: "fist", lookX: 0.4, lookY: 0.6, tilt: 6 };
import { Particles } from "../../styles/stickstory/fx";
export { Card, Slam, Stamp, Source, Person, chap, svgFull } from "../aca-2027-premiums/Kit";
export type { ChData } from "../aca-2027-premiums/Kit";
export { ip, Jar, Coin, FlyCoin } from "../blackstone-explained/BKit";

export const W = 1080, H = 1920;
export const GOLD = "#ffc23d", RED = "#ff4d4d", GREEN = "#3fcf6a", BLUE = "#2c6fb3";
export const svgV = { position: "absolute" as const, left: 0, top: 0, overflow: "visible" as const };
export const big = (txt: React.ReactNode, size = 80, color = "#fff") => <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: size, color, lineHeight: 1.05, textShadow: "0 6px 16px rgba(0,0,0,0.55)" }}>{txt}</div>;

export const BANKER: Look2 = { hair: "side", hairColor: "#5a5a62", hairLight: "#9a9aa4", glasses: "round", mustache: true, outfit: "suit", hoodie: ["#2b3550", "#1b2238", "#46557a"], shirt: "#f4efe6", tie: "#c8402f", brow: "#4a4a52" };
export const F1: Look2 = { hair: "spiky", hairColor: "#2a1d14", hairLight: "#5a3f2a", outfit: "hoodie", hoodie: ["#e5533d", "#b33a28", "#ff8a6e"], brow: "#2a1d14" };
export const F2: Look2 = { hair: "swoop", hairColor: "#c98a3a", hairLight: "#f0bf6e", outfit: "tshirt", hoodie: ["#4f9a6a", "#2f6e48", "#7fc79a"], skin: ["#f2c9a0", "#d9a073", "#a06a42"], brow: "#8a5a2a" };
export const F3: Look2 = { hair: "bob", hairColor: "#1f1a2e", hairLight: "#4a4068", outfit: "jacket", hoodie: ["#2c6fb3", "#1d4f85", "#5a98d8"], shirt: "#f4efe6", earrings: GOLD, lips: "#b8505e", skin: ["#d9a27a", "#b97c53", "#7f4d2e"], brow: "#1f1a2e" };

/** vertical gradient stage with dust */
export const VStage: React.FC<{ c1?: string; c2?: string; seed?: string; children?: React.ReactNode }> = ({ c1 = "#1c2448", c2 = "#05060f", seed = "v", children }) =>
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${c1} 0%, ${c2} 80%)` }}>
    <svg width={W} height={H} style={svgV}><Particles w={W} h={H} n={40} color="rgba(255,220,160,0.25)" seed={seed} rise={18} /></svg>
    {children}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45))", pointerEvents: "none" }} />
  </AbsoluteFill>;

/** karaoke captions: current line, current word highlighted (y = top) */
export type Wd = { word: string; start: number; end: number };
export const Caps: React.FC<{ words: Wd[]; lines: { text: string; start: number; end: number; w0: number }[]; y?: number; off?: number; until?: number }> = ({ words, lines, y = 1380, off = 0, until = 1e9 }) => {
  const { s: s0 } = useSec(); const s = s0 - off; let li = -1; if (s0 > until) return null;
  for (let i = 0; i < lines.length; i++) if (s >= lines[i].start - 0.1) li = i;
  if (li < 0 || s > lines[li].end + 0.6) return null; const L = lines[li];
  const n = (lines[li + 1]?.w0 ?? words.length) - L.w0; const ws = words.slice(L.w0, L.w0 + n);
  // chunk long lines into ≤ 6-word groups, show the group containing the current word
  const cur = Math.max(0, ws.findIndex((w, i) => s < (ws[i + 1]?.start ?? 1e9)));
  const g = Math.floor(cur / 6); const grp = ws.slice(g * 6, g * 6 + 6);
  return <div style={{ position: "absolute", left: 60, top: y, width: W - 120, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 66, lineHeight: 1.2, textTransform: "uppercase" }}>
    {grp.map((w, i) => { const on = s >= w.start - 0.03 && g * 6 + i <= cur; const now = g * 6 + i === cur;
      return <span key={i} style={{ display: "inline-block", margin: "0 12px", color: now ? GOLD : on ? "#fff" : "rgba(255,255,255,0.45)", WebkitTextStroke: "3px #0b0710", paintOrder: "stroke fill", transform: `scale(${now ? 1.08 : 1})`, textShadow: "0 6px 14px rgba(0,0,0,0.7)" }}>{w.word}</span>; })}
  </div>;
};

/** treasure-chest "gold box", base centre (0,0), width w */
export const GoldBox: React.FC<{ w?: number; glow?: number; level?: number }> = ({ w = 320, glow = 0, level = 1 }) => { const h = w * 0.62;
  return <g>
    <ellipse cx={0} cy={8} rx={w * 0.6} ry={w * 0.07} fill="rgba(0,0,0,0.3)" />
    {glow > 0 && <ellipse cx={0} cy={-h * 0.7} rx={w * 0.8} ry={w * 0.5} fill={`rgba(255,200,60,${0.25 * glow})`} style={{ filter: "blur(20px)" }} />}
    <rect x={-w / 2} y={-h} width={w} height={h} rx={14} fill="#8a5a2b" stroke={S.ink} strokeWidth={7} />
    {[...Array(Math.round(5 * level))].map((_, i) => <ellipse key={i} cx={-w * 0.32 + (i % 5) * w * 0.16} cy={-h - 6 - (i % 2) * 10} rx={w * 0.09} ry={w * 0.035} fill="#ffd75e" stroke="#a8721a" strokeWidth={3} />)}
    <rect x={-w / 2 - 6} y={-h - 20} width={w + 12} height={30} rx={8} fill="#a86e33" stroke={S.ink} strokeWidth={6} />
    <rect x={-w * 0.42} y={-h * 0.62} width={w * 0.84} height={h * 0.08} fill={GOLD} stroke={S.ink} strokeWidth={4} />
    <rect x={-w * 0.07} y={-h * 0.7} width={w * 0.14} height={h * 0.26} rx={6} fill={GOLD} stroke={S.ink} strokeWidth={4} />
    <text x={0} y={-h * 0.14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.15} fill={GOLD} stroke={S.ink} strokeWidth={2}>GOLD</text>
  </g>; };
/** blue bank safe box with % sign */
export const BankBox: React.FC<{ w?: number; glow?: number }> = ({ w = 320, glow = 0 }) => { const h = w * 0.8;
  return <g>
    <ellipse cx={0} cy={8} rx={w * 0.6} ry={w * 0.07} fill="rgba(0,0,0,0.3)" />
    {glow > 0 && <ellipse cx={0} cy={-h * 0.5} rx={w * 0.8} ry={w * 0.6} fill={`rgba(80,160,255,${0.3 * glow})`} style={{ filter: "blur(20px)" }} />}
    <rect x={-w / 2} y={-h} width={w} height={h} rx={18} fill={BLUE} stroke={S.ink} strokeWidth={7} />
    <rect x={-w / 2 + 18} y={-h + 18} width={w - 36} height={h - 36} rx={12} fill="none" stroke="#9cc4f0" strokeWidth={4} />
    <circle cx={0} cy={-h * 0.55} r={w * 0.2} fill="#d9e7f7" stroke={S.ink} strokeWidth={6} />
    <text x={0} y={-h * 0.55 + w * 0.08} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.24} fill={BLUE}>%</text>
    <text x={0} y={-h * 0.12} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.14} fill="#fff">BANK</text>
  </g>; };
/** pill tag drawn in svg */
export const Pill: React.FC<{ text: string; c?: string; size?: number; fg?: string }> = ({ text, c = "#fff", size = 40, fg = "#2b2333" }) => { const w = text.length * size * 0.7 + size;
  return <g><rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={size * 0.75} fill={c} stroke={S.ink} strokeWidth={5} /><text y={size * 0.3} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={size} fill={fg}>{text}</text></g>; };

/** small house, base centre (0,0) */
export const House: React.FC<{ w?: number; c?: string; roof?: string; lit?: boolean; n?: number }> = ({ w = 280, c = "#e9d6b8", roof = "#b8442f", lit = true, n }) => <g>
  <rect x={-w / 2} y={-w * 0.7} width={w} height={w * 0.7} fill={c} stroke={S.ink} strokeWidth={6} />
  <path d={`M${-w / 2 - 24},${-w * 0.68} L0,${-w * 1.12} L${w / 2 + 24},${-w * 0.68}Z`} fill={roof} stroke={S.ink} strokeWidth={6} />
  <rect x={-w * 0.36} y={-w * 0.5} width={w * 0.24} height={w * 0.22} fill={lit ? "#ffe08a" : "#3a4058"} stroke={S.ink} strokeWidth={5} />
  <rect x={w * 0.1} y={-w * 0.42} width={w * 0.2} height={w * 0.42} fill="#6b4a32" stroke={S.ink} strokeWidth={5} />
  {n !== undefined && <text x={0} y={-w * 0.8} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.2} fill="#fff" stroke={S.ink} strokeWidth={2}>#{n}</text>}
</g>;

/** pie chart: share (0..1) of gold slice */
export const Pie: React.FC<{ r?: number; share: number; label?: string }> = ({ r = 200, share, label }) => { const a = Math.min(0.9999, share) * Math.PI * 2;
  return <g>
    <circle r={r} fill="#5a7ab0" stroke={S.ink} strokeWidth={7} />
    {share > 0 && <path d={`M0,0 L0,${-r} A${r},${r} 0 ${a > Math.PI ? 1 : 0},1 ${r * Math.sin(a)},${-r * Math.cos(a)}Z`} fill={GOLD} stroke={S.ink} strokeWidth={6} />}
    {label && <text y={r + 70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">{label}</text>}
  </g>; };

/** simple price line, screen svg; pts: [label, value]; draws between t and t2 */
export const PriceLine: React.FC<{ x: number; y: number; w: number; h: number; pts: { l: string; v: number; hi?: boolean }[]; vmin: number; vmax: number; t: number; t2: number; color?: string; fmt?: (v: number) => string }> = ({ x, y, w, h, pts, vmin, vmax, t, t2, color = RED, fmt = (v) => `$${v.toLocaleString("en-US")}` }) => {
  const { s } = useSec(); const p = interpolate(s, [t, t2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const X = (i: number) => x + (i / (pts.length - 1)) * w, Y = (v: number) => y + h - ((v - vmin) / (vmax - vmin)) * h;
  const n = p * (pts.length - 1), k = Math.floor(n), fr = n - k; const sh = pts.slice(0, k + 1).map((q, i) => [X(i), Y(q.v)]);
  if (k < pts.length - 1) sh.push([X(k) + (X(k + 1) - X(k)) * fr, Y(pts[k].v) + (Y(pts[k + 1].v) - Y(pts[k].v)) * fr]);
  return <g opacity={prog(s, t - 0.3, 0.3)}>
    {[0, 0.5, 1].map((g) => <line key={g} x1={x} x2={x + w} y1={y + h * g} y2={y + h * g} stroke="rgba(255,255,255,0.12)" strokeWidth={3} />)}
    <polyline points={sh.map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${color})` }} />
    {pts.map((q, i) => i <= n + 0.01 && q.hi && <g key={i}><circle cx={X(i)} cy={Y(q.v)} r={16} fill="#fff" stroke={S.ink} strokeWidth={4} />
      <text x={X(i)} y={Y(q.v) + (i === 0 ? -40 : 80)} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#fff">{fmt(q.v)}</text>
      <text x={X(i)} y={y + h + 70} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={38} fill="rgba(255,255,255,0.75)">{q.l}</text></g>)}
  </g>;
};

/** short title strip at top */
export const TopTitle: React.FC<{ text: string; t?: number; color?: string }> = ({ text, t = 0, color = GOLD }) => { const { s } = useSec(); if (s < t) return null;
  return <div style={{ position: "absolute", left: 60, top: 150, width: W - 120, textAlign: "center", opacity: prog(s, t, 0.3), transform: `translateY(${(1 - prog(s, t, 0.3)) * -30}px)` }}>
    <span style={{ display: "inline-block", background: "rgba(10,12,22,0.85)", border: `4px solid ${color}`, borderRadius: 18, padding: "12px 28px", fontFamily: S.bold, fontWeight: 900, fontSize: 52, color: "#fff" }}>{text}</span></div>; };

/** end card: "Watch the full video on YouTube" (vertical) */
export const FullVideoCTA: React.FC<{ t?: number; c1?: string }> = ({ t = 0, c1 = "#3a1010" }) => { const { s, f } = useSec();
  const p = prog(s, t + 0.1, 0.5, Easing.out(Easing.back(1.7))); const pulse = 1 + Math.sin(f / 5) * 0.03;
  return <VStage c1={c1} seed="cta">
    <div style={{ position: "absolute", left: 60, top: 300, width: W - 120, textAlign: "center", opacity: prog(s, t, 0.3) }}>{big("WATCH THE", 96)}{big(<span style={{ color: GOLD }}>FULL VIDEO</span>, 120)}</div>
    <div style={{ position: "absolute", left: 540 - 300, top: 640, width: 600, height: 420, transform: `scale(${p * pulse})`, background: "#e62117", borderRadius: 90, border: `8px solid ${S.ink}`, boxShadow: "0 30px 60px rgba(0,0,0,0.6), 0 0 80px rgba(230,33,23,0.5)" }}>
      <svg width={600} height={420} style={{ position: "absolute", left: 0, top: 0 }}><path d="M240,130 L240,290 L380,210Z" fill="#fff" stroke={S.ink} strokeWidth={6} strokeLinejoin="round" /></svg></div>
    <div style={{ position: "absolute", left: 60, top: 1110, width: W - 120, textAlign: "center", opacity: prog(s, t + 0.4, 0.3) }}>{big("on YouTube", 90)}
      <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 56, color: "rgba(255,255,255,0.85)", marginTop: 26 }}>link below ↓</div></div>
  </VStage>; };
