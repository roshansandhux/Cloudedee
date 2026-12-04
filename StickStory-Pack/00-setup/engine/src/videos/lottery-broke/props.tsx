// Props for "Why Lottery Winners Go Broke" (Finn Sticks). Flat 2D, ink outlines, drawn in code.
import React from "react";
import { random } from "remotion";
import { useSec } from "../../styles/stickstory/core";
import { GOLD, GREEN, INK, RED, UI } from "../millionaire-50/props";

const T: React.FC<{ x?: number; y?: number; s?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; sw?: number; children: React.ReactNode }> = ({ x = 0, y = 0, s = 40, c = INK, w = 900, a = "middle", sw = 0, children }) =>
  <text x={x} y={y} textAnchor={a} fontFamily={UI} fontWeight={w} fontSize={s} fill={c} stroke={sw ? INK : undefined} strokeWidth={sw} paintOrder="stroke">{children}</text>;

/** giant novelty cheque. cut 0..1 slides the right half away; bite 0..1 chomps the top-right corner */
export const GiantCheck: React.FC<{ amount: string; W?: number; cut?: number; bite?: number; id: string; c?: string }> = ({ amount, W = 760, cut = 0, bite = 0, id, c = "#fff8e0" }) => {
  const H = W * 0.46; const half = (side: 0 | 1) => <g>
    <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={-W / 2 + 18} y={-H / 2 + 18} width={W - 36} height={H - 36} rx={10} fill="none" stroke="#e6c46a" strokeWidth={4} strokeDasharray="14 10" />
    <T x={-W / 2 + 50} y={-H / 2 + 70} s={W * 0.05} a="start" c="#8a6a2a">MEGA LOTTO</T>
    <T x={W / 2 - 50} y={-H / 2 + 70} s={W * 0.04} a="end" c="#8a6a2a">PAY TO: LARRY</T>
    <rect x={-W / 2 + 50} y={-30} width={W - 100} height={W * 0.13} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
    <T y={W * 0.1 - 4} s={W * 0.1} c={side ? GREEN : GREEN} sw={0}>{amount}</T>
    <path d={`M${W / 2 - 260},${H / 2 - 50} q40,-30 70,0 t70,0 t70,0`} stroke={INK} strokeWidth={4} fill="none" />
  </g>;
  const bites = bite > 0 ? [0, 1, 2].map((i) => <circle key={i} cx={W / 2 - 40 - i * 70 * bite} cy={-H / 2 + 10 + (i % 2) * 20} r={60 * Math.min(1, bite * 1.6)} fill="#000" />) : null;
  return <g>
    <defs>
      <clipPath id={`cl_${id}`}><rect x={-W / 2 - 20} y={-H} width={W / 2 + 20} height={H * 2} /></clipPath>
      <clipPath id={`cr_${id}`}><rect x={0} y={-H} width={W / 2 + 20} height={H * 2} /></clipPath>
      <mask id={`bm_${id}`}><rect x={-W} y={-H} width={W * 2} height={H * 2} fill="#fff" />{bites}</mask>
    </defs>
    <g mask={`url(#bm_${id})`}>
      <g clipPath={cut > 0 ? `url(#cl_${id})` : undefined}>{half(0)}</g>
      {cut > 0 && <g transform={`translate(${cut * 260},${cut * cut * 700}) rotate(${cut * 28})`} opacity={1 - Math.max(0, cut - 0.75) * 4}><g clipPath={`url(#cr_${id})`}>{half(1)}</g></g>}
    </g>
    {cut > 0 && cut < 0.4 && <path d={`M0,${-H / 2 - 30} L0,${H / 2 + 30}`} stroke={INK} strokeWidth={4} strokeDasharray="12 10" />}
  </g>;
};

export const Confetti: React.FC<{ t: number; n?: number; seed?: string; d?: number }> = ({ t, n = 60, seed = "cf", d = 5 }) => {
  const { s } = useSec(); const u = s - t; if (u < 0 || u > d + 3) return null; const cs = [RED, GOLD, "#3d7bf5", GREEN, "#ff7ac8"];
  return <g>{Array.from({ length: n }, (_, i) => { const st = random(`${seed}s${i}`) * d; const v = u - st; if (v < 0) return null;
    const x = random(`${seed}x${i}`) * 2000 - 40 + Math.sin(v * 3 + i) * 40; const y = -40 + v * (260 + random(`${seed}v${i}`) * 200);
    if (y > 1120) return null; return <rect key={i} x={x} y={y} width={18} height={30} rx={4} fill={cs[i % 5]} stroke={INK} strokeWidth={2} transform={`rotate(${v * 300 + i * 40},${x + 9},${y + 15})`} />; })}</g>;
};

export const Ticket: React.FC<{ w?: number }> = ({ w: W = 200 }) => <g transform="rotate(-8)">
  <path d={`M${-W / 2},${-W * 0.28} L${W / 2},${-W * 0.28} L${W / 2},${-W * 0.08} a12,12 0 0 0 0,24 L${W / 2},${W * 0.28} L${-W / 2},${W * 0.28} L${-W / 2},${W * 0.08 + 24} a12,12 0 0 0 0,-24Z`} fill="#ffd94a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <T y={-W * 0.08} s={W * 0.14}>LOTTO</T>
  {[0, 1, 2, 3, 4].map((i) => <g key={i}><circle cx={-W * 0.36 + i * W * 0.18} cy={W * 0.12} r={W * 0.07} fill="#fff" stroke={INK} strokeWidth={3} /><T x={-W * 0.36 + i * W * 0.18} y={W * 0.12 + W * 0.035} s={W * 0.08}>{[7, 13, 21, 4, 9][i]}</T></g>)}
</g>;

export const JetSki: React.FC = () => <g>
  <path d="M-170,0 L160,0 Q200,-10 190,-40 L100,-60 L40,-110 L-40,-110 L-60,-60 L-170,-50Z" fill="#2bb3c0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-170,0 L160,0 Q190,-6 190,-20 L-170,-20Z" fill="#1d8a95" />
  <rect x={-60} y={-130} width={110} height={26} rx={12} fill="#2b2a2e" stroke={INK} strokeWidth={5} />
  <path d="M60,-110 L90,-170 M70,-170 L120,-170" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  <path d="M-170,0 L160,0 Q200,-10 190,-40 L100,-60 L40,-110 L-40,-110 L-60,-60 L-170,-50Z" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
</g>;

export const Phone: React.FC<{ children?: React.ReactNode; w?: number }> = ({ children, w: W = 300 }) => <g>
  <rect x={-W / 2} y={-W} width={W} height={W * 2} rx={34} fill="#2b2a33" stroke={INK} strokeWidth={6} />
  <rect x={-W / 2 + 16} y={-W + 40} width={W - 32} height={W * 2 - 80} rx={14} fill="#fff" />
  <rect x={-30} y={-W + 16} width={60} height={10} rx={5} fill="#555" />{children}
</g>;

export const CardboardBox: React.FC<{ w?: number; label?: string }> = ({ w: W = 220, label }) => <g>
  <rect x={-W / 2} y={-W * 0.7} width={W} height={W * 0.7} fill="#c99a62" stroke={INK} strokeWidth={5} />
  <path d={`M${-W / 2},${-W * 0.7} L${-W / 2 - 20},${-W * 0.84} L${-10},${-W * 0.84} L0,${-W * 0.7} M${W / 2},${-W * 0.7} L${W / 2 + 20},${-W * 0.84} L10,${-W * 0.84} L0,${-W * 0.7}`} fill="#b5864f" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <rect x={-W * 0.1} y={-W * 0.7} width={W * 0.2} height={W * 0.7} fill="#e8d3a8" opacity={0.6} />
  {label && <T y={-W * 0.28} s={W * 0.13} c="#6b4a2a">{label}</T>}
</g>;

export const Mansion: React.FC = () => <g>
  <rect x={-420} y={-360} width={840} height={360} fill="#f4ecdc" stroke={INK} strokeWidth={6} />
  <path d="M-460,-360 L0,-520 L460,-360Z" fill="#7a5a8f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-150,-360 L0,-450 L150,-360Z" fill="#f4ecdc" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  {[-120, -40, 40, 120].map((x) => <rect key={x} x={x - 14} y={-350} width={28} height={350} fill="#fff" stroke={INK} strokeWidth={4} />)}
  <rect x={-40} y={-150} width={80} height={150} rx={30} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
  {[-330, -230, 230, 330].flatMap((x) => [-300, -160].map((y) => <rect key={`${x}${y}`} x={x - 36} y={y} width={72} height={90} fill="#bfe4ff" stroke={INK} strokeWidth={4} />))}
  <rect x={-480} y={-12} width={960} height={24} fill="#d9cdb4" stroke={INK} strokeWidth={4} />
</g>;

export const Boat: React.FC = () => <g>
  <path d="M-220,0 L230,0 L180,70 L-190,70Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={-220} y={30} width={450} height={14} fill="#3d7bf5" />
  <path d="M-120,0 L-100,-70 L120,-70 L150,0Z" fill="#eef3fa" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  {[-70, 0, 70].map((x) => <rect key={x} x={x - 22} y={-56} width={44} height={30} rx={6} fill="#8fd3ff" stroke={INK} strokeWidth={3} />)}
  <T x={0} y={62} s={26} c="#3d7bf5">LUCKY LARRY</T>
</g>;

export const Llama: React.FC<{ c?: string }> = ({ c = "#f2e2c4" }) => <g>
  {[-60, -25, 30, 65].map((x, i) => <rect key={i} x={x - 11} y={-120} width={22} height={120} rx={8} fill={c} stroke={INK} strokeWidth={5} />)}
  <ellipse cx={0} cy={-150} rx={110} ry={62} fill={c} stroke={INK} strokeWidth={6} />
  <path d="M60,-170 Q70,-260 80,-310 L130,-310 Q120,-240 110,-160Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <ellipse cx={112} cy={-322} rx={44} ry={32} fill={c} stroke={INK} strokeWidth={6} />
  <path d="M86,-348 L80,-392 L100,-352Z M118,-352 L122,-396 L134,-350Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <circle cx={124} cy={-328} r={5} fill={INK} /><path d="M146,-312 q6,6 0,10" stroke={INK} strokeWidth={4} fill="none" />
  <path d="M-110,-160 q-26,-6 -20,24" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
  <path d="M-80,-196 Q0,-226 70,-190" stroke="#e85d4a" strokeWidth={14} fill="none" strokeLinecap="round" />
</g>;

/** a bill / invoice sheet */
export const Bill2: React.FC<{ label: string; amt: string; c?: string; w?: number }> = ({ label, amt, c = RED, w: W = 300 }) => <g>
  <path d={`M${-W / 2},${-W * 0.6} L${W / 2},${-W * 0.6} L${W / 2},${W * 0.6} l-25,-18 l-25,18 l-25,-18 l-25,18 l-25,-18 l-25,18 l-25,-18 l-25,18 l-25,-18 l-25,18 l-25,-18 l-25,18 L${-W / 2},${W * 0.6}Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <rect x={-W / 2} y={-W * 0.6} width={W} height={W * 0.24} fill={c} stroke={INK} strokeWidth={5} />
  <T y={-W * 0.43} s={W * 0.1} c="#fff">{label}</T>
  {[0, 1, 2].map((i) => <rect key={i} x={-W * 0.36} y={-W * 0.22 + i * W * 0.14} width={W * (0.72 - i * 0.12)} height={10} rx={5} fill="#d6d9e2" />)}
  <T y={W * 0.36} s={W * 0.15} c={c}>{amt}</T>
</g>;

export const Mortarboard: React.FC = () => <g><path d="M-80,-10 L0,-44 L80,-10 L0,24Z" fill="#2b2a33" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><rect x={-40} y={0} width={80} height={30} fill="#2b2a33" stroke={INK} strokeWidth={4} /><path d="M60,-4 L64,40" stroke={GOLD} strokeWidth={5} /></g>;

export const Clock: React.FC<{ a: number; r?: number }> = ({ a, r = 90 }) => <g><circle r={r} fill="#fff" stroke={INK} strokeWidth={7} />
  {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0,${-r + 10} L0,${-r + 24}`} stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
  <path d={`M0,0 L0,${-r * 0.7}`} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${a})`} /><path d={`M0,0 L0,${-r * 0.45}`} stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${a / 12})`} /><circle r={8} fill={INK} /></g>;

export const Pie: React.FC<{ r?: number; frac: number; p?: number }> = ({ r = 200, frac, p = 1 }) => { const a = 2 * Math.PI * frac * p; const x = Math.sin(a) * r, y = -Math.cos(a) * r;
  return <g><circle r={r} fill={GOLD} stroke={INK} strokeWidth={7} />{p > 0 && <path d={`M0,0 L0,${-r} A${r},${r} 0 ${frac * p > 0.5 ? 1 : 0} 1 ${x},${y}Z`} fill={GREEN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}</g>; };
