// millionaire-50 props: flat explainer style (bold flat colour, thick ink outline, one soft shadow, one highlight).
// SVG props are drawn around (0,0) unless noted; HTML props are absolutely positioned boxes.
import React from "react";
import { Easing, interpolate, random, spring } from "remotion";
import { clamp, prog, useSec } from "../../styles/stickstory/core";
import { WORDS } from "./data";

export const INK = "#2b2a2e";
export const UI = "Montserrat, Arial Black, sans-serif";
export const HAND = "Kalam, 'Comic Sans MS', cursive";
export const GOLD = "#ffc23d", GREEN = "#2fbf6a", RED = "#ef4a3c", BLUE = "#3d7bf5", CREAM = "#fff6e4";

/** time of the nth occurrence of a word in a line (aligned VO) */
export const w = (l: string, word: string, n = 0) => {
  const nm = (x: string) => x.toLowerCase().replace(/[^a-z0-9-]/g, ""); const m = WORDS.filter((x) => x.l === l && nm(x.w) === nm(word));
  if (!m.length) throw new Error(`word ${word} not in ${l}`); return m[Math.min(n, m.length - 1)].s;
};
/** springy 0..1 (overshoots), pure (safe inside conditionals) */
export const pp = (s: number, t: number, stiff = 180, damp = 12) => s < t ? 0 : spring({ frame: Math.round((s - t) * 30), fps: 30, config: { damping: damp, stiffness: stiff, mass: 0.6 } });
/** springy 0..1 (overshoots) */
export const usePop = (t: number, stiff = 180, damp = 12) => { const { f, fr, fps } = useSec(); return f < fr(t) ? 0 : spring({ frame: f - fr(t), fps, config: { damping: damp, stiffness: stiff, mass: 0.6 } }); };
export const SVG: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) =>
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>{children}</svg>;
export const At: React.FC<{ x: number; y: number; r?: number; sc?: number; o?: number; children: React.ReactNode }> = ({ x, y, r = 0, sc = 1, o = 1, children }) =>
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, transform: `rotate(${r}deg) scale(${sc})`, opacity: o }}>{children}</div>;
export const Shadow: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.22 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.16} fill="#000" opacity={o} />;

// ---------------- backgrounds ----------------
/** flat room: wall gradient, skirting line, floor */
export const Room: React.FC<{ wall: [string, string]; floor: [string, string]; fy?: number; boards?: boolean; id: string }> = ({ wall, floor, fy = 820, boards, id }) => <>
  <defs><linearGradient id={`w_${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall[0]} /><stop offset="1" stopColor={wall[1]} /></linearGradient>
    <linearGradient id={`f_${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={floor[0]} /><stop offset="1" stopColor={floor[1]} /></linearGradient></defs>
  <rect x={-400} y={-300} width={2720} height={fy + 300} fill={`url(#w_${id})`} />
  <rect x={-400} y={fy} width={2720} height={700} fill={`url(#f_${id})`} />
  <rect x={-400} y={fy - 14} width={2720} height={16} fill={floor[1]} opacity={0.7} /><line x1={-400} x2={2320} y1={fy} y2={fy} stroke={INK} strokeWidth={4} opacity={0.6} />
  {boards && Array.from({ length: 16 }, (_, i) => <line key={i} x1={-400 + i * 180} y1={fy} x2={-400 + i * 180 - 160} y2={fy + 400} stroke="#000" strokeWidth={2} opacity={0.08} />)}
</>;
/** rotating sunburst */
export const Rays: React.FC<{ c1: string; c2: string; cx?: number; cy?: number; n?: number; speed?: number }> = ({ c1, c2, cx = 960, cy = 540, n = 18, speed = 6 }) => {
  const { s } = useSec(); const R = 2400;
  return <g><rect x={-500} y={-500} width={2920} height={2080} fill={c1} />
    <g transform={`rotate(${s * speed} ${cx} ${cy})`}>{Array.from({ length: n }, (_, i) => { const a0 = (i / n) * Math.PI * 2, a1 = a0 + Math.PI / n;
      return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} L${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}Z`} fill={c2} />; })}</g>
    <circle cx={cx} cy={cy} r={900} fill={`url(#rg_${c1.slice(1)})`} />
    <defs><radialGradient id={`rg_${c1.slice(1)}`}><stop offset="0" stopColor="#fff" stopOpacity={0.35} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient></defs></g>;
};
export const Window: React.FC<{ x: number; y: number; w: number; h: number; sky: [string, string]; sun?: string; id: string; city?: string }> = ({ x, y, w, h, sky, sun, id, city = "#00000022" }) => <g>
  <defs><linearGradient id={`sk_${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
  <rect x={x} y={y} width={w} height={h} fill={`url(#sk_${id})`} />
  {sun && <circle cx={x + w * 0.7} cy={y + h * 0.35} r={Math.min(w, h) * 0.12} fill={sun} />}
  {Array.from({ length: 6 }, (_, i) => { const bw = w / 6 * (0.6 + random(`${id}b${i}`) * 0.4), bh = h * (0.18 + random(`${id}h${i}`) * 0.3); return <rect key={i} x={x + i * w / 6} y={y + h - bh} width={bw} height={bh} fill={city} />; })}
  <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={10} /><line x1={x + w / 2} x2={x + w / 2} y1={y} y2={y + h} stroke={INK} strokeWidth={7} /><line x1={x} x2={x + w} y1={y + h / 2} y2={y + h / 2} stroke={INK} strokeWidth={7} />
  <rect x={x - 18} y={y + h} width={w + 36} height={16} rx={4} fill="#e9dcc4" stroke={INK} strokeWidth={4} />
</g>;

// ---------------- money ----------------
export const Bill: React.FC<{ v?: string; w?: number; rot?: number }> = ({ v = "$", w = 170, rot = 0 }) => { const h = w * 0.46;
  return <g transform={`rotate(${rot})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#8fd18a" stroke={INK} strokeWidth={4} />
    <rect x={-w / 2 + 9} y={-h / 2 + 9} width={w - 18} height={h - 18} rx={5} fill="none" stroke="#3e8a48" strokeWidth={2.5} />
    <circle r={h * 0.3} fill="#bfe8b6" stroke="#3e8a48" strokeWidth={2.5} /><text y={h * 0.13} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={h * 0.36} fill="#2b6a35">{v}</text></g>;
};
export const Coin: React.FC<{ r?: number }> = ({ r = 26 }) => <g><circle r={r} fill={GOLD} stroke={INK} strokeWidth={3.5} /><circle r={r * 0.72} fill="none" stroke="#d99a17" strokeWidth={2.5} />
  <text y={r * 0.36} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={r} fill="#b9790c">$</text><path d={`M${-r * 0.5},${-r * 0.55} a${r * 0.8},${r * 0.8} 0 0 1 ${r * 0.6},-${r * 0.2}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round" /></g>;
/** falling coins / bills over [t,t2) */
export const MoneyRain: React.FC<{ t: number; t2: number; n?: number; bills?: boolean; seed?: string }> = ({ t, t2, n = 26, bills, seed = "mr" }) => {
  const { s } = useSec(); if (s < t || s > t2 + 2) return null;
  return <g>{Array.from({ length: n }, (_, i) => { const st = t + random(`${seed}t${i}`) * (t2 - t); const u = s - st; if (u < 0) return null; const y = -100 + u * (500 + random(`${seed}v${i}`) * 300); if (y > 1200) return null;
    const x = random(`${seed}x${i}`) * 1920 + Math.sin(u * 3 + i) * 30; const r = (random(`${seed}r${i}`) - 0.5) * 80 + u * 120 * (i % 2 ? 1 : -1);
    return <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>{bills && i % 2 ? <Bill w={110} /> : <Coin r={22} />}</g>; })}</g>;
};
/** bills flying out (to the right, up) */
export const FlyAway: React.FC<{ t: number; x: number; y: number; n?: number }> = ({ t, x, y, n = 14 }) => {
  const { s } = useSec(); const u0 = s - t; if (u0 < 0 || u0 > 3.5) return null;
  return <g>{Array.from({ length: n }, (_, i) => { const u = u0 - i * 0.08; if (u < 0) return null; const vx = 500 + random(`fa${i}`) * 700, vy = -300 - random(`fb${i}`) * 400;
    return <g key={i} transform={`translate(${x + vx * u},${y + vy * u + 260 * u * u * 0.2 + Math.sin(u * 6 + i) * 20}) rotate(${u * 200 * (i % 2 ? 1 : -1)}) scale(${0.7 + 0.3 * Math.cos(u * 5 + i)},1)`}><Bill w={120} /></g>; })}</g>;
};

// ---------------- millionaire kit ----------------
export const TopHat: React.FC = () => <g transform="translate(0,-38)">
  <ellipse cx={0} cy={0} rx={60} ry={12} fill="#1d1c22" stroke={INK} strokeWidth={4} />
  <path d="M-36,-2 L-32,-78 Q0,-86 32,-78 L36,-2 Q0,6 -36,-2Z" fill="#26252d" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <path d="M-35,-14 Q0,-7 35,-14 L35.5,-26 Q0,-19 -35.5,-26Z" fill={RED} /><path d="M-24,-70 L-22,-20" stroke="#fff" strokeWidth={4} opacity={0.18} strokeLinecap="round" /></g>;
export const Monocle: React.FC = () => <g><circle cx={15} cy={-3} r={13} fill="rgba(200,230,255,0.25)" stroke={GOLD} strokeWidth={4} /><path d="M27,4 Q36,30 22,60" stroke={GOLD} strokeWidth={2} fill="none" /></g>;
export const Champagne: React.FC = () => <g><path d="M-14,-60 L14,-60 L8,-22 Q0,-14 -8,-22Z" fill="#ffe9a6" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><line x1={0} x2={0} y1={-18} y2={8} stroke={INK} strokeWidth={4} /><line x1={-11} x2={11} y1={8} y2={8} stroke={INK} strokeWidth={4} strokeLinecap="round" />
  {[0, 1, 2].map((i) => <circle key={i} cx={-4 + i * 4} cy={-48 + i * 9} r={2} fill="#fff" />)}</g>;
export const Yacht: React.FC = () => { const { s } = useSec(); const b = Math.sin(s * 2) * 6;
  return <g transform={`translate(0,${b}) rotate(${Math.sin(s * 1.6) * 1.2})`}>
    <path d="M-520,0 L520,0 L440,120 L-470,120Z" fill="#fbfbfd" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-500,40 L505,40" stroke={BLUE} strokeWidth={16} /><path d="M-470,120 L440,120 L455,98 L-484,98Z" fill="#d9dee8" />
    <path d="M-300,0 L-260,-110 L260,-110 L330,0Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-200, -80, 40, 160].map((x) => <rect key={x} x={x} y={-88} width={90} height={50} rx={10} fill="#7fc4ff" stroke={INK} strokeWidth={4} />)}
    <path d="M-160,-110 L-130,-180 L140,-180 L170,-110Z" fill="#f3f4f8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <text x={-430} y={84} fontFamily={UI} fontWeight={900} fontSize={30} fill={INK}>S.S. RICH</text></g>;
};
export const Waves: React.FC<{ y: number; c: string; amp?: number; k?: number; sp?: number }> = ({ y, c, amp = 14, k = 0.012, sp = 1.4 }) => { const { s } = useSec();
  let d = `M-300,${y}`; for (let x = -300; x <= 2220; x += 30) d += ` L${x},${y + Math.sin(x * k + s * sp) * amp}`; return <path d={d + ` L2220,1400 L-300,1400Z`} fill={c} />; };
export const Caviar: React.FC = () => <g><ellipse cx={0} cy={10} rx={90} ry={26} fill="#2a5aa8" stroke={INK} strokeWidth={5} /><rect x={-90} y={-30} width={180} height={40} fill="#2a5aa8" /><ellipse cx={0} cy={-30} rx={90} ry={26} fill="#1b1d26" stroke={INK} strokeWidth={5} />
  {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(random(`cv${i}`) - 0.5) * 150} cy={-30 + (random(`cw${i}`) - 0.5) * 34} r={5} fill="#3b3e4c" />)}
  <line x1={-90} x2={90} y1={-6} y2={-6} stroke={INK} strokeWidth={4} /><text y={2} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={18} fill={GOLD} transform="translate(0,-2)">CAVIAR</text></g>;

// ---------------- home / work ----------------
export const AlarmClock: React.FC<{ time: string; ring?: boolean; red?: boolean }> = ({ time, ring, red }) => { const { f } = useSec(); const sh = ring ? Math.sin(f * 2.6) * 6 : 0;
  return <g transform={`rotate(${sh})`}><rect x={-80} y={-46} width={160} height={92} rx={18} fill="#2c2f3a" stroke={INK} strokeWidth={5} /><rect x={-66} y={-32} width={132} height={64} rx={8} fill="#0d0f14" />
    <text y={18} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={46} fill={red ? "#ff5a4e" : "#7dffb0"}>{time}</text>
    {ring && [-1, 1].map((d) => <path key={d} d={`M${d * 96},-30 q${d * 16},20 0,40 M${d * 112},-40 q${d * 22},30 0,60`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>;
};
export const Bed: React.FC<{ blanket?: string }> = ({ blanket = "#e5677a" }) => <g>
  <rect x={-420} y={-40} width={40} height={230} rx={10} fill="#a56a43" stroke={INK} strokeWidth={5} />
  <rect x={-400} y={40} width={820} height={110} rx={14} fill="#f7f3ea" stroke={INK} strokeWidth={5} />
  <rect x={-380} y={10} width={180} height={60} rx={28} fill="#fff" stroke={INK} strokeWidth={5} />
  <path d={`M-210,36 Q100,14 430,40 L430,150 L-210,150Z`} fill={blanket} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-150,80 Q120,66 410,84" stroke="#fff" strokeWidth={4} opacity={0.3} fill="none" />
  <rect x={-400} y={150} width={820} height={30} fill="#8a5737" stroke={INK} strokeWidth={5} /><rect x={380} y={60} width={40} height={130} rx={10} fill="#a56a43" stroke={INK} strokeWidth={5} /></g>;
export const Desk: React.FC<{ screen?: React.ReactNode; w?: number; kx?: number }> = ({ screen, w: W = 760, kx = 0 }) => <g>
  <rect x={-W / 2} y={0} width={W} height={28} rx={6} fill="#c98b55" stroke={INK} strokeWidth={5} /><rect x={-W / 2 + 30} y={28} width={22} height={210} fill="#8a5a35" stroke={INK} strokeWidth={4} /><rect x={W / 2 - 52} y={28} width={22} height={210} fill="#8a5a35" stroke={INK} strokeWidth={4} />
  <rect x={-40} y={-44} width={80} height={44} fill="#3b3f4c" stroke={INK} strokeWidth={4} /><rect x={-210} y={-300} width={420} height={260} rx={14} fill="#3b3f4c" stroke={INK} strokeWidth={5} />
  <rect x={-192} y={-282} width={384} height={224} rx={6} fill="#e9f1ff" />{screen}
  <rect x={-150 + kx} y={-22} width={300} height={22} rx={5} fill="#e5e7ee" stroke={INK} strokeWidth={4} /></g>;
export const Notebook: React.FC<{ w?: number; lines?: number }> = ({ w: W = 150, lines = 5 }) => <g><rect x={-W / 2} y={-W * 0.65} width={W} height={W * 1.3} rx={8} fill="#ffe08a" stroke={INK} strokeWidth={4} />
  <rect x={-W / 2 + 10} y={-W * 0.65 + 10} width={W - 20} height={W * 1.3 - 20} rx={4} fill="#fffaf0" />{Array.from({ length: lines }, (_, i) => <line key={i} x1={-W / 2 + 22} x2={W / 2 - 22} y1={-W * 0.4 + i * W * 0.2} y2={-W * 0.4 + i * W * 0.2} stroke="#b9c6e0" strokeWidth={3} />)}
  <rect x={-W / 2} y={-W * 0.65} width={14} height={W * 1.3} fill="#f3a93a" stroke={INK} strokeWidth={3} /></g>;
export const Table: React.FC<{ w?: number; c?: string }> = ({ w: W = 700, c = "#b9814e" }) => <g><rect x={-W / 2} y={0} width={W} height={30} rx={8} fill={c} stroke={INK} strokeWidth={5} />
  <rect x={-W / 2 + 40} y={30} width={24} height={190} fill="#7d5532" stroke={INK} strokeWidth={4} /><rect x={W / 2 - 64} y={30} width={24} height={190} fill="#7d5532" stroke={INK} strokeWidth={4} /></g>;
export const Couch: React.FC<{ c?: string }> = ({ c = "#4f6fc4" }) => <g>
  <rect x={-330} y={-170} width={660} height={150} rx={40} fill={c} stroke={INK} strokeWidth={5} /><rect x={-370} y={-60} width={740} height={120} rx={30} fill={c} stroke={INK} strokeWidth={5} />
  <rect x={-400} y={-120} width={90} height={180} rx={34} fill={c} stroke={INK} strokeWidth={5} /><rect x={310} y={-120} width={90} height={180} rx={34} fill={c} stroke={INK} strokeWidth={5} />
  <path d="M-300,-60 L300,-60" stroke="#000" opacity={0.15} strokeWidth={8} /><rect x={-350} y={60} width={24} height={40} fill={INK} /><rect x={326} y={60} width={24} height={40} fill={INK} /></g>;
export const Plant: React.FC = () => <g><path d="M-40,0 L40,0 L30,80 L-30,80Z" fill="#d9774a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  {[-50, -20, 10, 40].map((a, i) => <path key={i} d={`M0,0 Q${a},-80 ${a * 1.6},-150 Q${a * 0.6},-70 0,0`} fill={i % 2 ? "#4caf6a" : "#3c9a5a"} stroke={INK} strokeWidth={3.5} />)}</g>;
export const WallClock: React.FC<{ h: number; m: number }> = ({ h, m }) => <g><circle r={54} fill="#fff" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} x2={0} y1={-44} y2={-38} stroke={INK} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
  <line x1={0} y1={0} x2={0} y2={-26} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} /><line x1={0} y1={0} x2={0} y2={-40} stroke={RED} strokeWidth={4} strokeLinecap="round" transform={`rotate(${m * 6})`} /><circle r={5} fill={INK} /></g>;

// ---------------- library ----------------
const BOOKC = ["#e85d4a", "#f2b134", "#3d7bf5", "#2fbf6a", "#9b6bff", "#ef7fb0", "#2bb3c0", "#f08a3a"];
export const Shelf: React.FC<{ x: number; y: number; w: number; rows?: number; seed: string }> = ({ x, y, w: W, rows = 4, seed }) => <g transform={`translate(${x},${y})`}>
  <rect x={-20} y={-20} width={W + 40} height={rows * 170 + 40} fill="#8a5a35" stroke={INK} strokeWidth={6} /><rect x={0} y={0} width={W} height={rows * 170} fill="#5e3b22" />
  {Array.from({ length: rows }, (_, r) => { let cx = 6; const out: React.ReactNode[] = []; let i = 0;
    while (cx < W - 30) { const bw = 26 + random(`${seed}${r}w${i}`) * 26, bh = 110 + random(`${seed}${r}h${i}`) * 40; const lean = random(`${seed}${r}l${i}`) > 0.93 ? 8 : 0;
      out.push(<g key={i} transform={`translate(${cx},${r * 170 + 156}) rotate(${lean})`}><rect x={0} y={-bh} width={bw} height={bh} rx={3} fill={BOOKC[Math.floor(random(`${seed}${r}c${i}`) * 8)]} stroke={INK} strokeWidth={3} />
        <rect x={4} y={-bh + 14} width={bw - 8} height={6} fill="#fff" opacity={0.5} /><rect x={4} y={-26} width={bw - 8} height={5} fill="#000" opacity={0.2} /></g>); cx += bw + 3; i++; }
    return <g key={r}>{out}<rect x={-20} y={r * 170 + 156} width={W + 40} height={14} fill="#a56a43" stroke={INK} strokeWidth={4} /></g>; })}</g>;
export const Book: React.FC<{ c: string; title: string; w?: number }> = ({ c, title, w: W = 190 }) => <g><rect x={-W / 2} y={-W * 0.17} width={W} height={W * 0.34} rx={6} fill={c} stroke={INK} strokeWidth={4} />
  <rect x={W / 2 - 22} y={-W * 0.17 + 6} width={14} height={W * 0.34 - 12} fill="#fff8e8" /><text x={-10} y={W * 0.06} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={W * 0.105} fill="#fff">{title}</text></g>;
export const Card: React.FC<{ label: string; c?: string; w?: number }> = ({ label, c = BLUE, w: W = 240 }) => <g><rect x={-W / 2} y={-W * 0.31} width={W} height={W * 0.62} rx={16} fill={c} stroke={INK} strokeWidth={5} />
  <rect x={-W / 2 + 18} y={-W * 0.31 + 20} width={W * 0.28} height={W * 0.34} rx={8} fill="#fff" opacity={0.9} /><circle cx={-W / 2 + 18 + W * 0.14} cy={-W * 0.31 + 20 + W * 0.13} r={W * 0.06} fill={c} opacity={0.7} />
  <text x={W * 0.08} y={-W * 0.12} fontFamily={UI} fontWeight={900} fontSize={W * 0.085} fill="#fff">{label}</text>{[0, 1].map((i) => <rect key={i} x={W * 0.08} y={-W * 0.02 + i * 22} width={W * (0.3 - i * 0.08)} height={10} rx={5} fill="#fff" opacity={0.6} />)}</g>;

// ---------------- kitchen ----------------
export const Sandwich: React.FC = () => <g><path d="M-90,10 L90,10 L0,-70Z" fill="#f4d08a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-80,4 L80,4 L74,16 L-74,16Z" fill="#6fcf5b" stroke={INK} strokeWidth={3} />
  <path d="M-84,16 L84,16 L84,32 L-84,32Z" fill="#e85d4a" stroke={INK} strokeWidth={3} /><path d="M-90,32 L90,32 L80,52 L-80,52Z" fill="#f4d08a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>;
export const Lunchbox: React.FC<{ c?: string }> = ({ c = "#7fd3ff" }) => <g><rect x={-70} y={-34} width={140} height={68} rx={14} fill="rgba(255,255,255,0.85)" stroke={INK} strokeWidth={4} /><rect x={-76} y={-44} width={152} height={18} rx={8} fill={c} stroke={INK} strokeWidth={4} />
  <ellipse cx={-26} cy={4} rx={30} ry={18} fill="#f6e3a8" /><circle cx={26} cy={2} r={14} fill="#6fcf5b" /><circle cx={40} cy={14} r={10} fill="#e85d4a" /><circle cx={14} cy={16} r={9} fill="#f08a3a" /></g>;
export const GroceryBag: React.FC = () => <g><path d="M-90,-80 L90,-80 L104,110 L-104,110Z" fill="#d8b07a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-60,-80 Q-80,-160 -30,-150 M40,-80 Q60,-170 20,-150" stroke="#3c9a5a" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={-20} cy={-96} r={26} fill="#e85d4a" stroke={INK} strokeWidth={4} /><rect x={20} y={-130} width={40} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
  <path d="M-90,-40 L94,-40" stroke="#b58e5c" strokeWidth={5} /></g>;
export const PriceTag: React.FC<{ v: string; c?: string; rot?: number }> = ({ v, c = GOLD, rot = -8 }) => <g transform={`rotate(${rot})`}><path d="M-60,-30 L50,-30 L80,0 L50,30 L-60,30Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><circle cx={52} cy={0} r={6} fill="#fff" stroke={INK} strokeWidth={3} />
  <text x={-6} y={12} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={34} fill={INK}>{v}</text></g>;
export const Pan: React.FC = () => <g><ellipse cx={0} cy={0} rx={90} ry={26} fill="#3b3f4c" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-4} rx={72} ry={16} fill="#22252e" /><rect x={88} y={-8} width={110} height={16} rx={8} fill="#2b2a2e" />
  {[-30, 0, 26].map((x, i) => <circle key={i} cx={x} cy={-6} r={12} fill={["#6fcf5b", "#f08a3a", "#e85d4a"][i]} />)}</g>;

// ---------------- shopping ----------------
export const Headphones: React.FC<{ c?: string; k?: number }> = ({ c = "#ef4a7a", k = 1 }) => <g transform={`scale(${k})`}>
  <path d="M-90,30 Q-100,-110 0,-112 Q100,-110 90,30" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-90,30 Q-100,-110 0,-112 Q100,-110 90,30" stroke={c} strokeWidth={16} fill="none" strokeLinecap="round" />
  {[-1, 1].map((d) => <g key={d}><rect x={d * 96 - 32} y={0} width={64} height={100} rx={28} fill={c} stroke={INK} strokeWidth={5} /><rect x={d * 96 - (d > 0 ? 32 : -14) - 0} y={14} width={18} height={72} rx={9} fill="#2b2a2e" opacity={0.85} /></g>)}</g>;
export const Cart: React.FC<{ full?: number }> = ({ full = 0 }) => <g><path d="M-120,-80 L-90,-80 L-60,40 L80,40 L104,-50 L-80,-50" stroke={INK} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
  {full > 0 && <g transform={`translate(10,${-20 - 40 * (1 - full)}) scale(0.45)`}><Headphones /></g>}<circle cx={-40} cy={70} r={16} fill={INK} /><circle cx={60} cy={70} r={16} fill={INK} /></g>;

// ---------------- savings ----------------
export const Jar: React.FC<{ fill: number; label?: string }> = ({ fill, label = "ME" }) => { const h = 260, top = -h; const fy = -fill * (h - 30);
  return <g><defs><clipPath id={`jar${label}`}><path d={`M-100,${top + 40} Q-110,${top + 60} -110,${top + 100} L-110,-20 Q-110,0 -90,0 L90,0 Q110,0 110,-20 L110,${top + 100} Q110,${top + 60} 100,${top + 40}Z`} /></clipPath></defs>
    <g clipPath={`url(#jar${label})`}><rect x={-120} y={-h} width={240} height={h} fill="rgba(200,235,255,0.5)" /><rect x={-120} y={fy - 10} width={240} height={-fy + 20} fill={GREEN} />
      {Array.from({ length: Math.floor(fill * 14) }, (_, i) => <g key={i} transform={`translate(${-70 + (i % 5) * 35},${-24 - Math.floor(i / 5) * 36})`}><Coin r={16} /></g>)}</g>
    <path d={`M-100,${top + 40} Q-110,${top + 60} -110,${top + 100} L-110,-20 Q-110,0 -90,0 L90,0 Q110,0 110,-20 L110,${top + 100} Q110,${top + 60} 100,${top + 40}Z`} fill="none" stroke={INK} strokeWidth={6} />
    <rect x={-106} y={top + 10} width={212} height={34} rx={8} fill="#c98b55" stroke={INK} strokeWidth={5} /><path d={`M-80,${top + 70} L-80,-40`} stroke="#fff" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
    <rect x={-70} y={-160} width={140} height={60} rx={10} fill={CREAM} stroke={INK} strokeWidth={4} /><text y={-117} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={34} fill={INK}>{label}</text></g>;
};
export const Car: React.FC<{ fancy?: boolean; c?: string }> = ({ fancy, c = fancy ? "#e23b3b" : "#8fb0c9" }) => <g>
  <path d={fancy ? "M-230,0 L-220,-50 Q-150,-70 -90,-72 L-30,-118 L110,-118 L170,-70 L230,-56 L240,0Z" : "M-210,0 L-210,-70 L-120,-76 L-80,-140 L90,-140 L130,-76 L210,-66 L214,0Z"} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d={fancy ? "M-20,-108 L100,-108 L148,-70 L-62,-70Z" : "M-70,-128 L80,-128 L112,-80 L-104,-80Z"} fill="#cfe9ff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  {!fancy && <path d="M140,-40 l20,8 M-180,-30 l26,-6" stroke={INK} strokeWidth={3} />}{[-130, 140].map((x) => <g key={x}><circle cx={x} cy={0} r={42} fill={INK} /><circle cx={x} cy={0} r={18} fill="#c9ccd6" /></g>)}</g>;

// ---------------- text / UI overlays (HTML) ----------------
export const Stamp: React.FC<{ t: number; x: number; y: number; text: string; c?: string; size?: number; rot?: number; t2?: number }> = ({ t, x, y, text, c = RED, size = 70, rot = -10, t2 = 1e9 }) => {
  const p = usePop(t, 260, 14); const { s } = useSec(); if (p <= 0 || s > t2) return null; const sc = 2.2 - 1.2 * Math.min(1, p);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, opacity: Math.min(1, p * 2), border: `${size * 0.1}px solid ${c}`, borderRadius: size * 0.18, padding: `${size * 0.06}px ${size * 0.28}px`, fontFamily: UI, fontWeight: 900, fontSize: size, color: c, letterSpacing: 2, whiteSpace: "nowrap", background: "rgba(255,255,255,0.88)", boxShadow: "0 8px 22px rgba(0,0,0,0.25)" }}>{text}</div>;
};
/** big bold pop text (white with ink outline) */
export const Pop: React.FC<{ t: number; x: number; y: number; text: React.ReactNode; size?: number; c?: string; rot?: number; t2?: number; sub?: string; bg?: string }> = ({ t, x, y, text, size = 90, c = "#fff", rot = 0, t2 = 1e9, sub, bg }) => {
  const p = usePop(t); const { s } = useSec(); if (p <= 0 || s > t2) return null; const o = interpolate(s, [t2 - 0.2, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${0.3 + 0.7 * p})`, opacity: o, textAlign: "center", whiteSpace: "nowrap", background: bg, padding: bg ? "10px 30px" : undefined, borderRadius: 22 }}>
    <div style={{ fontFamily: UI, fontWeight: 900, fontSize: size, color: c, lineHeight: 1, WebkitTextStroke: `${size * 0.1}px ${INK}`, paintOrder: "stroke fill", letterSpacing: -1, textShadow: `0 ${size * 0.08}px 0 ${INK}` }}>{text}</div>
    {sub && <div style={{ fontFamily: UI, fontWeight: 900, fontSize: size * 0.34, color: "#fff", WebkitTextStroke: `${size * 0.05}px ${INK}`, paintOrder: "stroke fill", marginTop: 8 }}>{sub}</div>}</div>;
};
/** rolling number */
export const roll = (s: number, t: number, d: number, a: number, b: number) => Math.round(interpolate(s, [t, t + d], [a, b], { ...clamp, easing: Easing.out(Easing.cubic) }));
/** "COST $0" style tag */
export const CostTag: React.FC<{ t: number; x: number; y: number; v: string; label?: string; c?: string; t2?: number }> = ({ t, x, y, v, label = "COST", c = GREEN, t2 = 1e9 }) => {
  const p = usePop(t, 220, 11); const { s } = useSec(); if (p <= 0 || s > t2) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${p}) rotate(-4deg)`, display: "flex", alignItems: "center", borderRadius: 18, overflow: "hidden", border: `6px solid ${INK}`, boxShadow: `0 10px 0 ${INK}` }}>
    <div style={{ background: INK, color: "#fff", fontFamily: UI, fontWeight: 900, fontSize: 40, padding: "10px 18px" }}>{label}</div>
    <div style={{ background: c, color: "#fff", fontFamily: UI, fontWeight: 900, fontSize: 60, padding: "2px 24px", WebkitTextStroke: `4px ${INK}`, paintOrder: "stroke fill" }}>{v}</div></div>;
};
export const prog2 = prog;
