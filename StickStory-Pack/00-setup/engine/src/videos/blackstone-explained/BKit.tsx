// Kit for "What Is Blackstone? Explained Like You're 5": kitchen set, Leo & Aunt Nora (illustrative), jar, coins, buckets, castle.
import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import { clamp, Depth, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, Look2, Pose2, Expr, P2 } from "../../styles/stickstory/rig2";
import { Particles } from "../../styles/stickstory/fx";
import { svgFull } from "../aca-2027-premiums/Kit";
export { Card, Slam, Stamp, DarkStage, Floor3D, Source, Person, PCOL, SKINS, ChapterCard, chap, svgFull } from "../aca-2027-premiums/Kit";
export type { ChData } from "../aca-2027-premiums/Kit";

export const LEO: Look2 = { hair: "spiky", hairColor: "#6b3f22", hairLight: "#a56a3e", outfit: "hoodie", hoodie: ["#ffcf3d", "#d9a520", "#ffe58a"], brow: "#5a3520" };
export const NORA: Look2 = { hair: "bob", hairColor: "#2f2220", hairLight: "#5c443c", glasses: "rect", outfit: "jacket", hoodie: ["#4f9a6a", "#2f6e48", "#7fc79a"], shirt: "#f4efe6", earrings: "#ffd166", lips: "#b8505e", skin: ["#e9b98f", "#cf9468", "#99603a"], brow: "#2f2220" };
P2.kidUp = { ls: 150, le: 20, rs: 150, re: 20, dy: -12, lh: "open", rh: "open", lookY: -0.3 };
P2.handsTable = { ls: 34, le: -70, rs: 34, re: -70, lookX: 0, lookY: 0.4 };
P2.explain = { ls: 30, le: -64, rs: 64, re: -92, rh: "open", lookX: -0.7, tilt: -3 };
P2.lookUp = { ls: 20, le: -20, rs: 20, re: -20, lookY: -0.7, lookX: 0.3 };
P2.count = { ls: 30, le: -64, rs: 28, re: -165, rh: "point", lookX: -0.5, tilt: -3 };
P2.coverEyes = { ls: 50, le: -158, rs: 50, re: -158, lh: "open", rh: "open", dy: 4 };
P2.ask = { ls: 20, le: -20, rs: 60, re: -110, rh: "open", lookX: 0.8, tilt: 6 };

export const LEO_X = 690, NORA_X = 1240, LEO_NECK = 640, NORA_NECK = 560, TABLE = 760;
type PS = { pose: Pose2; impact: number }; type EX = { e: Expr; at: number };

/** kitchen: mood day/night; `table` children are drawn on the table top (svg coords) */
export const Kitchen: React.FC<{ id: string; night?: boolean; lp: PS; np: PS; le: EX; ne: EX; leoProp?: React.ReactNode; noraProp?: React.ReactNode; table?: React.ReactNode; front?: React.ReactNode; hideNora?: boolean; tower?: number }> =
  ({ id, night, lp, np, le, ne, leoProp, noraProp, table, front, hideNora, tower = 0 }) => {
  const { s, f } = useSec(); const wall = night ? ["#3b3552", "#262238"] : ["#fbe3c2", "#efc79a"];
  return <AbsoluteFill style={{ background: wall[1] }}>
    <Depth d={2.2}><svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={night ? "#0b1430" : "#7cc6ff"} /><stop offset="1" stopColor={night ? "#2a2550" : "#d9f0ff"} /></linearGradient></defs>
      <linearGradient id={`wl${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall[0]} /><stop offset="1" stopColor={wall[1]} /></linearGradient>
      <rect x={-400} y={-300} width={2720} height={1680} fill={`url(#wl${id})`} />
      <rect x={150} y={130} width={520} height={400} fill={`url(#sky${id})`} />
      {[[190, 300, 70, 230], [270, 260, 60, 270], [340, 330, 90, 200], [450, 220, 70, 310], [530, 290, 90, 240]].map(([x, y, w, h], i) => <g key={i}>
        <rect x={x} y={y} width={w} height={h} fill={night ? (i === 3 ? "#1d2a55" : "#141a36") : "#a9c3d8"} />
        {night && Array.from({ length: 12 }, (_, j) => <rect key={j} x={x + 10 + (j % 3) * (w / 3.4)} y={y + 16 + Math.floor(j / 3) * 34} width={10} height={14} fill={random(`${id}w${i}${j}`) > 0.45 ? "#ffd479" : "#26305a"} opacity={0.85} />)}
      </g>)}
      {night && <g opacity={0.6 + 0.4 * tower}><rect x={450} y={220} width={70} height={310} fill="none" stroke="#ffe7a0" strokeWidth={4} /><ellipse cx={485} cy={300} rx={90} ry={140} fill="rgba(255,220,140,0.18)" /></g>}
      <rect x={140} y={120} width={540} height={420} fill="none" stroke="#7a5638" strokeWidth={22} /><line x1={410} x2={410} y1={120} y2={540} stroke="#7a5638" strokeWidth={12} /><line x1={140} x2={680} y1={330} y2={330} stroke="#7a5638" strokeWidth={12} />
      <rect x={120} y={540} width={580} height={26} rx={6} fill="#8a6342" />
    </svg></Depth>
    <svg width={1920} height={1080} style={svgFull}>
      {/* shelves & fridge */}
      <rect x={1460} y={160} width={330} height={20} fill="#8a6342" /><rect x={1460} y={300} width={330} height={20} fill="#8a6342" />
      {[1490, 1560, 1640, 1720].map((x, i) => <rect key={x} x={x} y={100 + (i % 2) * 10} width={44} height={60 - (i % 2) * 10} rx={8} fill={["#e87a5d", "#6cb7d9", "#f3c94e", "#8fd18f"][i]} stroke={S.ink} strokeWidth={4} />)}
      {[1500, 1600, 1700].map((x, i) => <circle key={x} cx={x + 20} cy={272} r={26} fill={["#f6f1e7", "#d9eef7", "#f7e1d7"][i]} stroke={S.ink} strokeWidth={4} />)}
      <rect x={1520} y={380} width={300} height={420} rx={22} fill="#e9eef2" stroke={S.ink} strokeWidth={6} /><line x1={1520} x2={1820} y1={520} y2={520} stroke={S.ink} strokeWidth={5} /><rect x={1545} y={440} width={12} height={60} rx={6} fill="#9aa4b5" /><rect x={1545} y={560} width={12} height={90} rx={6} fill="#9aa4b5" />
      {/* lamp */}
      <line x1={960} x2={960} y1={0} y2={120} stroke={S.ink} strokeWidth={5} /><path d="M880,170 Q960,90 1040,170Z" fill="#3f6f63" stroke={S.ink} strokeWidth={6} />
      <ellipse cx={960} cy={300} rx={420} ry={260} fill={`rgba(255,214,140,${night ? 0.26 : 0.12})`} style={{ filter: "blur(30px)" }} />
      {/* characters (behind table) */}
      <Character id={`L${id}`} x={LEO_X} y={LEO_NECK} R={74} L={LEO} pose={lp.pose} impact={lp.impact} expr={le} clipY={TABLE} rim={night ? "#ffcf8a" : "#fff0d0"} prop={leoProp} />
      {!hideNora && <Character id={`N${id}`} x={NORA_X} y={NORA_NECK} R={92} L={NORA} pose={np.pose} impact={np.impact} expr={ne} clipY={TABLE} rim={night ? "#ffcf8a" : "#fff0d0"} prop={noraProp} />}
      {/* table */}
      <path d={`M80,${TABLE} L1840,${TABLE} L1920,${TABLE + 70} L0,${TABLE + 70}Z`} fill="#c98b55" stroke={S.ink} strokeWidth={6} />
      <rect x={0} y={TABLE + 70} width={1920} height={260} fill="#9c6436" stroke={S.ink} strokeWidth={6} />
      <path d={`M80,${TABLE + 18} L1840,${TABLE + 18}`} stroke="#e0a874" strokeWidth={6} opacity={0.6} />
      {table}
    </svg>
    {front}
    <svg width={1920} height={1080} style={{ ...svgFull, pointerEvents: "none" }}><g transform="translate(100,80)"><Particles w={1700} h={640} n={24} color="rgba(255,236,190,0.45)" seed={`d${id}`} rise={8} size={2.2} /></g></svg>
    {night && <AbsoluteFill style={{ background: "rgba(20,24,60,0.25)", mixBlendMode: "multiply", pointerEvents: "none" }} />}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35))", pointerEvents: "none" }} />
  </AbsoluteFill>;
};

/** glass jar, bottom-center at (0,0); fill 0..1 */
export const Jar: React.FC<{ w?: number; fill: number; label?: string; seed?: string }> = ({ w = 300, fill, label, seed = "j" }) => {
  const h = w * 1.2; const fh = h * 0.92 * Math.max(0, Math.min(1, fill));
  return <g>
    <ellipse cx={0} cy={6} rx={w * 0.55} ry={w * 0.08} fill="rgba(0,0,0,0.25)" />
    <clipPath id={`jc${seed}`}><path d={`M${-w / 2},0 L${-w / 2},${-h * 0.82} Q${-w / 2},${-h * 0.92} ${-w * 0.36},${-h * 0.94} L${w * 0.36},${-h * 0.94} Q${w / 2},${-h * 0.92} ${w / 2},${-h * 0.82} L${w / 2},0Z`} /></clipPath>
    <g clipPath={`url(#jc${seed})`}>
      <rect x={-w} y={-fh} width={w * 2} height={fh + 4} fill="#f2b630" />
      {Array.from({ length: Math.floor(fh / 18) * 5 }, (_, i) => <ellipse key={i} cx={-w / 2 + ((i * 47) % w)} cy={-8 - Math.floor(i / 5) * 18 + (i % 2) * 6} rx={18} ry={7} fill={i % 3 ? "#ffd75e" : "#e6a21f"} stroke="#a8721a" strokeWidth={2} />)}
    </g>
    <path d={`M${-w / 2},0 L${-w / 2},${-h * 0.82} Q${-w / 2},${-h * 0.92} ${-w * 0.36},${-h * 0.94} L${w * 0.36},${-h * 0.94} Q${w / 2},${-h * 0.92} ${w / 2},${-h * 0.82} L${w / 2},0Z`} fill="rgba(200,235,255,0.18)" stroke="#eaf6ff" strokeWidth={8} />
    <path d={`M${-w * 0.36},${-h * 0.75} L${-w * 0.36},${-h * 0.2}`} stroke="rgba(255,255,255,0.6)" strokeWidth={10} strokeLinecap="round" />
    <rect x={-w * 0.4} y={-h * 1.04} width={w * 0.8} height={h * 0.1} rx={10} fill="#c9a26b" stroke={S.ink} strokeWidth={5} />
    {label && <g><rect x={-w * 0.42} y={-h * 0.62} width={w * 0.84} height={h * 0.2} rx={8} fill="#fffaf0" stroke={S.ink} strokeWidth={4} /><text x={0} y={-h * 0.49} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.085} fill="#2b2333">{label}</text></g>}
  </g>;
};
export const Coin: React.FC<{ r?: number; label?: string; c?: string }> = ({ r = 34, label, c = "#ffd75e" }) => <g>
  <circle r={r} fill={c} stroke="#a8721a" strokeWidth={5} /><circle r={r * 0.72} fill="none" stroke="#e6a21f" strokeWidth={3} />
  {label ? <text y={r * 0.18} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={r * 0.42} fill="#6b4410">{label}</text> : <text y={r * 0.3} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={r * 0.9} fill="#a8721a">$</text>}</g>;
/** coin flying from (x0,y0) to (x1,y1) between t and t+d, with arc */
export const FlyCoin: React.FC<{ x0: number; y0: number; x1: number; y1: number; t: number; d?: number; r?: number; label?: string; c?: string }> = ({ x0, y0, x1, y1, t, d = 0.8, r, label, c }) => {
  const { s } = useSec(); const p = prog(s, t, d); if (s < t) return null; if (p >= 1) return null;
  const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 160;
  return <g transform={`translate(${x},${y}) rotate(${p * 540})`}><Coin r={r} label={label} c={c} /></g>;
};
export const Bucket: React.FC<{ w?: number; color: string; icon: React.ReactNode; label: string; fill?: number }> = ({ w = 240, color, icon, label, fill = 0 }) => <g>
  <path d={`M${-w / 2},${-w * 0.8} L${w / 2},${-w * 0.8} L${w * 0.4},0 L${-w * 0.4},0Z`} fill={color} stroke={S.ink} strokeWidth={7} />
  <ellipse cx={0} cy={-w * 0.8} rx={w / 2} ry={w * 0.1} fill="#2a2018" stroke={S.ink} strokeWidth={6} />
  {fill > 0 && <ellipse cx={0} cy={-w * 0.8} rx={w / 2 * 0.9} ry={w * 0.08} fill="#ffd75e" opacity={Math.min(1, fill * 2)} />}
  <path d={`M${-w / 2},${-w * 0.8} Q0,${-w * 1.5} ${w / 2},${-w * 0.8}`} fill="none" stroke={S.ink} strokeWidth={6} />
  <g transform={`translate(0,${-w * 0.42})`}>{icon}</g>
  <text y={w * 0.3} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.15} fill="#fff" stroke={S.ink} strokeWidth={2}>{label}</text></g>;
export const IconFactory: React.FC<{ k?: number }> = ({ k = 1 }) => <g transform={`scale(${k})`}><path d="M-60,40 L-60,-10 L-30,10 L-30,-10 L0,10 L0,-10 L30,10 L30,-50 L55,-50 L55,40Z" fill="#fff" stroke={S.ink} strokeWidth={5} /></g>;
export const IconHouse: React.FC<{ k?: number }> = ({ k = 1 }) => <g transform={`scale(${k})`}><path d="M-55,40 L-55,-5 L0,-50 L55,-5 L55,40Z" fill="#fff" stroke={S.ink} strokeWidth={5} /><rect x={-14} y={8} width={28} height={32} fill={S.ink} /></g>;
export const IconHand: React.FC<{ k?: number }> = ({ k = 1 }) => <g transform={`scale(${k})`}><circle cx={-18} cy={0} r={30} fill="#fff" stroke={S.ink} strokeWidth={5} /><text x={-18} y={11} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={32} fill={S.ink}>$</text><path d="M10,10 L60,-20 M30,30 L60,10" stroke={S.ink} strokeWidth={6} strokeLinecap="round" /></g>;
/** toy castle, base center (0,0), height ~ 200*k */
export const Castle: React.FC<{ k?: number; crack?: number }> = ({ k = 1, crack = 0 }) => <g transform={`scale(${k})`}>
  <rect x={-110} y={-140} width={220} height={140} fill="#bfc6d6" stroke={S.ink} strokeWidth={6} />
  {[-110, -30, 50].map((x) => <g key={x}><rect x={x} y={-200} width={60} height={70} fill="#d5dbe8" stroke={S.ink} strokeWidth={6} />{[0, 22, 44].map((d) => <rect key={d} x={x + d} y={-216} width={16} height={18} fill="#d5dbe8" stroke={S.ink} strokeWidth={5} />)}</g>)}
  <path d="M-24,0 L-24,-60 Q0,-86 24,-60 L24,0Z" fill="#6b4a2f" stroke={S.ink} strokeWidth={6} />
  <line x1={20} x2={20} y1={-216} y2={-280} stroke={S.ink} strokeWidth={5} /><path d="M20,-280 L64,-266 L20,-252Z" fill="#e0473a" stroke={S.ink} strokeWidth={4} />
  {crack > 0 && <path d={`M-60,-140 L-40,-100 L-70,-70 L-46,-30`} stroke={S.ink} strokeWidth={6} fill="none" strokeDasharray={200} strokeDashoffset={200 * (1 - crack)} />}
</g>;
export const PriceTag: React.FC<{ text: string; color?: string; rot?: number }> = ({ text, color = "#fff", rot = -8 }) => <g transform={`rotate(${rot})`}>
  <path d="M0,0 L40,-34 L190,-34 L190,34 L40,34Z" fill={color} stroke={S.ink} strokeWidth={5} /><circle cx={28} cy={0} r={8} fill={S.ink} />
  <text x={115} y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#2b2333">{text}</text></g>;
/** speech bubble (HTML) */
export const Bubble: React.FC<{ x: number; y: number; t: number; out?: number; text: string; w?: number; tail?: "left" | "right" | "down"; size?: number }> = ({ x, y, t, out = 1e9, text, w = 520, tail = "down", size = 40 }) => {
  const { s } = useSec(); if (s < t || s > out + 0.3) return null; const p = prog(s, t, 0.3); const o = 1 - prog(s, out, 0.25);
  return <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: tail === "left" ? "0% 100%" : tail === "right" ? "100% 100%" : "50% 100%", opacity: p * o }}>
    <div style={{ background: "#fff", border: `5px solid ${S.ink}`, borderRadius: 30, padding: "18px 26px", fontFamily: S.hand, fontWeight: 700, fontSize: size, color: "#2b2333", textAlign: "center", boxShadow: "0 10px 24px rgba(0,0,0,0.3)" }}>{text}</div>
    <svg width={60} height={40} style={{ position: "absolute", left: tail === "left" ? 40 : tail === "right" ? w - 100 : w / 2 - 30, top: "100%", marginTop: -5 }}><path d="M10,0 L50,0 L20,36Z" fill="#fff" stroke={S.ink} strokeWidth={5} /><rect x={8} y={-6} width={44} height={8} fill="#fff" /></svg>
  </div>;
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const ip = (s: number, a: number[], b: number[]) => interpolate(s, a, b, clamp);
export const Money: React.FC<{ from: number; to: number; t: number; t2: number }> = ({ from, to, t, t2 }) => { const { s } = useSec();
  const v = interpolate(s, [t, t2], [from, to], { ...clamp, easing: (x: number) => 1 - Math.pow(1 - x, 3) }); return <>{"$" + Math.round(v).toLocaleString("en-US")}</>; };
