// paycheck-48h props (SVG, centred at 0,0 unless noted) + scrap paper + writing hand.
import React from "react";
import { Easing, interpolate } from "remotion";
import { clamp, prog, useSec } from "../../styles/stickstory/core";
import { INK } from "./finn";
import { HAND } from "./kit";

export const Eggs: React.FC<{ w?: number }> = ({ w = 260 }) => { const h = w * 0.4;
  return <g><rect x={-w / 2} y={-h * 0.15} width={w} height={h * 0.62} rx={8} fill="#d4dae2" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-w / 2 + 6 + i * (w - 12) / 6},${h * 0.47} q${(w - 12) / 12},${h * 0.2} ${(w - 12) / 6},0`} fill="#c2c9d3" stroke={INK} strokeWidth={3} />)}
    <path d={`M${-w / 2 + 4},${-h * 0.15} L${-w / 2 + 16},${-h * 0.55} L${w / 2 - 16},${-h * 0.55} L${w / 2 - 4},${-h * 0.15}Z`} fill="#e9edf2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-w * 0.2} y={-h * 0.46} width={w * 0.4} height={h * 0.22} rx={4} fill="#f0c040" stroke={INK} strokeWidth={2.5} />
    <text x={0} y={-h * 0.29} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={h * 0.17} fill={INK}>EGGS</text></g>; };
export const Onion: React.FC<{ r?: number }> = ({ r = 50 }) => <g>
  <ellipse cx={0} cy={r * 0.15} rx={r} ry={r * 0.95} fill="#8a4a6a" stroke={INK} strokeWidth={4} />
  {[0.82, 0.62, 0.42, 0.22].map((k, i) => <ellipse key={i} cx={0} cy={r * 0.15} rx={r * k} ry={r * 0.95 * k} fill={i % 2 ? "#f3e4ee" : "#e7cfe0"} stroke="#b88aa8" strokeWidth={2.5} />)}
  <path d={`M-6,${-r * 0.8} q6,-22 14,-24`} stroke="#8a6a3a" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
export const Veg: React.FC = () => <g><rect x={-90} y={-46} width={180} height={92} rx={14} fill="rgba(230,240,250,0.6)" stroke={INK} strokeWidth={4} />
  {[[-50, 10, "#3f9e55"], [-10, 18, "#e07a3a"], [30, 8, "#3f9e55"], [55, 20, "#e0483e"], [-62, 26, "#e07a3a"], [10, 28, "#3f9e55"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={13} fill={c as string} stroke={INK} strokeWidth={2.5} />)}
  <rect x={-96} y={-56} width={192} height={18} rx={8} fill="#7fb3d9" stroke={INK} strokeWidth={4} /></g>;
export const Toast: React.FC<{ pb: number }> = ({ pb }) => <g>
  <ellipse cx={0} cy={16} rx={150} ry={34} fill="#f3eee2" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={12} rx={104} ry={22} fill="#e5dcc8" />
  <path d="M-86,10 Q-92,-16 -64,-22 L62,-22 Q90,-16 84,10 Q0,22 -86,10Z" fill="#c98a45" stroke={INK} strokeWidth={4} />
  <path d="M-72,6 Q-76,-12 -56,-16 L54,-16 Q74,-12 70,6 Q0,15 -72,6Z" fill="#f2d79e" />
  {pb > 0 && <path d={`M-60,-4 L${-60 + 120 * pb},-6`} stroke="#c8873f" strokeWidth={8} strokeLinecap="round" opacity={0.35} />}
  {pb > 0.5 && <path d={`M-50,4 L${-50 + 100 * (pb - 0.5) * 2},2`} stroke="#c8873f" strokeWidth={6} strokeLinecap="round" opacity={0.3} />}</g>;
export const Jar: React.FC = () => <g><path d="M-36,40 L-36,-30 Q-36,-40 -26,-40 L26,-40 Q36,-40 36,-30 L36,40 Q36,48 26,48 L-26,48 Q-36,48 -36,40Z" fill="rgba(230,220,200,0.55)" stroke={INK} strokeWidth={4} />
  <rect x={-36} y={-10} width={72} height={36} fill="#c0392b" stroke={INK} strokeWidth={3} /><text x={0} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={16} fill="#fff">PB</text>
  <path d="M-30,40 Q0,34 30,40 L30,46 L-30,46Z" fill="#c8873f" opacity={0.8} /><ellipse cx={70} cy={44} rx={30} ry={9} fill="#c0392b" stroke={INK} strokeWidth={3} /></g>;
export const Knife: React.FC = () => <g><rect x={-6} y={-4} width={44} height={12} rx={5} fill="#3a2a1e" stroke={INK} strokeWidth={3} /><path d="M38,-2 L110,-6 Q120,0 110,8 L38,8Z" fill="#cfd4da" stroke={INK} strokeWidth={3} /></g>;
export const Card: React.FC<{ c?: string }> = ({ c = "#2f8f9a" }) => <g><rect x={-80} y={-50} width={160} height={100} rx={12} fill={c} stroke={INK} strokeWidth={4} /><rect x={-60} y={-28} width={36} height={26} rx={4} fill="#f0c040" stroke={INK} strokeWidth={2} /><rect x={-60} y={18} width={90} height={10} rx={5} fill="rgba(255,255,255,0.6)" /></g>;
export const Glass: React.FC<{ fill?: number }> = ({ fill = 0.7 }) => <g><path d="M-30,-90 L30,-90 L24,40 L-24,40Z" fill="rgba(210,230,255,0.3)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <path d={`M${-30 + 6 * (1 - fill)},${40 - 130 * fill} L${30 - 6 * (1 - fill)},${40 - 130 * fill} L24,40 L-24,40Z`} fill="rgba(140,190,240,0.45)" /><path d="M-20,-80 L-16,30" stroke="#fff" strokeWidth={4} opacity={0.6} strokeLinecap="round" /></g>;
export const Pan: React.FC<{ sz: number }> = ({ sz }) => { const { s } = useSec();
  return <g><path d="M90,-4 L210,-14 L212,0 L92,8Z" fill="#2b2b30" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={0} rx={100} ry={24} fill="#2b2b30" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-4} rx={86} ry={17} fill="#3a3a42" />
    <path d="M-50,-6 Q-56,-18 -30,-20 Q-10,-28 16,-20 Q46,-22 40,-6 Q20,4 -10,2 Q-44,6 -50,-6Z" fill="#fbf8ef" stroke={INK} strokeWidth={3} /><ellipse cx={-4} cy={-12} rx={15} ry={8} fill="#f5b52a" stroke={INK} strokeWidth={3} />
    {sz > 0 && Array.from({ length: 10 }, (_, i) => { const ph = (s * 3 + i * 0.37) % 1; return <circle key={i} cx={-60 + (i * 37) % 120} cy={-6 - ph * 10} r={2 + (i % 3)} fill="#fff" opacity={(1 - ph) * 0.7 * sz} />; })}</g>; };
export const Lunch: React.FC<{ lid: number }> = ({ lid }) => <g>
  <rect x={-110} y={-30} width={220} height={70} rx={14} fill="#e9eef2" stroke={INK} strokeWidth={4} />
  <path d="M-96,-26 Q-40,-50 10,-28 L10,-10 L-96,-10Z" fill="#fbfaf4" stroke={INK} strokeWidth={2} /><ellipse cx={50} cy={-22} rx={34} ry={16} fill="#fbf8ef" stroke={INK} strokeWidth={3} /><ellipse cx={50} cy={-22} rx={13} ry={8} fill="#f5b52a" />
  <g transform={`translate(${-110 - lid * 270},${-30 - Math.sin(lid * Math.PI) * 60 + lid * 52})`}><rect x={0} y={-14} width={224} height={20} rx={8} fill="#7fb3d9" stroke={INK} strokeWidth={4} /></g></g>;
export const Reader: React.FC<{ ok: boolean; amount?: string }> = ({ ok, amount }) => <g>
  <rect x={-80} y={-130} width={160} height={250} rx={22} fill="#26282e" stroke={INK} strokeWidth={5} /><rect x={-60} y={-110} width={120} height={90} rx={8} fill={ok ? "#1f5e3a" : "#1b2b3a"} />
  <text x={0} y={-74} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#fff">{ok ? "APPROVED" : (amount ?? "TAP")}</text>
  {ok && <path d="M-16,-46 L-4,-34 L18,-56" stroke="#7dff9a" strokeWidth={7} fill="none" strokeLinecap="round" />}
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-54 + (i % 3) * 40} y={0 + Math.floor(i / 3) * 28} width={28} height={18} rx={4} fill="#3b3e46" />)}</g>;
/** charcoal stick arm with a sleeve, from (x0,y0) off-screen to hand (x1,y1); optional prop in hand */
export const Arm: React.FC<{ x0: number; y0: number; x1: number; y1: number; sleeve?: string; k?: number; prop?: React.ReactNode; bend?: number }> = ({ x0, y0, x1, y1, sleeve = "#6b7a3a", k = 1, prop, bend = 0 }) => {
  const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2 - Math.abs(bend) * 0.3; const ex = x0 + (mx - x0) * 0.55, ey = y0 + (my - y0) * 0.55;
  return <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d={`M${ex},${ey} Q${mx},${my} ${x1},${y1}`} stroke={INK} strokeWidth={5.4 * k} />
    <path d={`M${x0},${y0} L${ex},${ey}`} stroke={INK} strokeWidth={24 * k} /><path d={`M${x0},${y0} L${ex},${ey}`} stroke={sleeve} strokeWidth={16 * k} />
    <circle cx={x1} cy={y1} r={6.5 * k} fill={INK} />{prop && <g transform={`translate(${x1},${y1})`}>{prop}</g>}</g>;
};

// ---------- scrap paper with Finn's sums ----------
export type Wr = { t: number; d: number; x: number; y: number; w: number; text: string; size?: number; color?: string };
const L1 = 70; // left margin inside the paper
export const WRITES: Wr[] = [
  { t: 120.5, d: 1.0, x: L1, y: 40, w: 240, text: "$1,480", size: 70 },
  { t: 123.4, d: 0.9, x: L1, y: 140, w: 400, text: "− 1,100  rent" }, { t: 124.8, d: 0.9, x: L1, y: 205, w: 400, text: "−     42  transit" },
  { t: 126.2, d: 0.9, x: L1, y: 270, w: 400, text: "−     96  utilities" }, { t: 127.6, d: 0.9, x: L1, y: 335, w: 400, text: "−     74  groceries" },
  { t: 128.7, d: 0.5, x: L1, y: 395, w: 380, text: "rule" },
  { t: 130.2, d: 0.8, x: L1, y: 420, w: 200, text: "$168", size: 76, color: "#1f6f43" },
  { t: 134.8, d: 0.8, x: L1, y: 530, w: 400, text: "−     46  dinner" }, { t: 135.8, d: 0.8, x: L1, y: 595, w: 400, text: "−     24  ride" },
  { t: 136.8, d: 0.9, x: L1, y: 660, w: 420, text: "−     19  app sub" }, { t: 137.9, d: 0.5, x: L1, y: 720, w: 380, text: "rule" },
  { t: 138.5, d: 0.7, x: L1, y: 745, w: 200, text: "$79", size: 76, color: "#b3332b" },
];
export const SCRAP = { w: 560, h: 860 };
export const RING168 = { x: L1 - 6, y: 420 + 4, w: 172, h: 72 }; // bbox of "$168" (Kalam 700 @76px) inside the paper
/** the scrap (HTML, top-left at 0,0). `all` = show everything (pinned on the wall) */
export const Scrap: React.FC<{ all?: boolean }> = ({ all }) => { const { s } = useSec();
  return <div style={{ position: "absolute", left: 0, top: 0, width: SCRAP.w, height: SCRAP.h, background: "linear-gradient(170deg,#fbf7ec,#efe8d6)", boxShadow: "0 14px 26px rgba(0,0,0,0.45)", clipPath: "polygon(0 1%, 18% 0, 46% 1.2%, 72% 0, 100% 0.8%, 99% 34%, 100% 70%, 99.2% 100%, 60% 99%, 30% 100%, 0 99.2%, 0.8% 60%)" }}>
    {Array.from({ length: 13 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 118 + i * 65, height: 2, background: "rgba(90,130,200,0.25)" }} />)}
    <div style={{ position: "absolute", left: 46, top: 0, bottom: 0, width: 2, background: "rgba(220,80,80,0.3)" }} />
    {WRITES.map((w, i) => { const p = all ? 1 : prog(s, w.t, w.d, Easing.linear); if (p <= 0) return null;
      if (w.text === "rule") return <div key={i} style={{ position: "absolute", left: w.x, top: w.y, width: w.w * p, height: 4, borderRadius: 2, background: "#3b3c44" }} />;
      return <div key={i} style={{ position: "absolute", left: w.x, top: w.y, width: w.w, fontFamily: HAND, fontWeight: 700, fontSize: w.size ?? 46, lineHeight: 1, color: w.color ?? "#33343b", whiteSpace: "pre", clipPath: `inset(-30% ${(1 - p) * 100}% -30% -5%)` }}>{w.text}</div>; })}
  </div>; };
/** Finn's writing hand + pencil following the active write (world coords; paper top-left at px,py, rotated rot deg) */
export const WritingHand: React.FC<{ px: number; py: number; k?: number }> = ({ px, py, k = 1.5 }) => {
  const { s } = useSec(); let tx = px + 360, ty = py + SCRAP.h + 120; let wig = 0;
  for (const w of WRITES) { if (s >= w.t - 0.35) { const p = interpolate(s, [w.t, w.t + w.d], [0, 1], clamp); tx = px + w.x + (w.text === "rule" ? w.w : Math.min(w.w, (w.size ?? 46) * 0.5 * w.text.length)) * p; ty = py + w.y + (w.size ?? 46) * 0.8; if (p > 0 && p < 1) wig = Math.sin(s * 40) * 4; } }
  const hx = tx + 54, hy = ty + 69 + wig;
  return <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <Arm x0={hx + 380} y0={hy + 700} x1={hx} y1={hy} k={k} bend={-60} prop={<g transform="rotate(-38)"><rect x={-6} y={-70} width={12} height={74} fill="#f0c040" stroke={INK} strokeWidth={3} /><path d="M-6,-70 L0,-88 L6,-70Z" fill="#e8c9a0" stroke={INK} strokeWidth={2} /><path d="M-2,-82 L0,-88 L2,-82Z" fill={INK} /></g>} />
  </svg>;
};
