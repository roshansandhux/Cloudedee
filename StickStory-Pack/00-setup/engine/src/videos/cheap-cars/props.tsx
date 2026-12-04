// cheap-cars props (flat explainer style). SVG props are drawn with (0,0) at ground centre unless noted.
import React from "react";
import { random } from "remotion";
import { useSec } from "../../styles/stickstory/core";
import { GOLD, GREEN, INK, RED, UI } from "../millionaire-50/props";

export type AutoKind = "hatch" | "sport" | "small";
/** car side view, facing right. (0,0) = road under the middle. */
export const Auto: React.FC<{ kind: AutoKind; c: string; dent?: boolean; dust?: number; shine?: boolean; spin?: number; driver?: React.ReactNode; k?: number }> = ({ kind, c, dent, dust = 0, shine, spin = 0, driver, k = 1.6 }) => {
  const body = { hatch: "M-210,-40 L-212,-96 Q-206,-110 -180,-112 L-120,-116 L-76,-178 Q-70,-186 -56,-186 L70,-186 Q86,-186 96,-174 L140,-118 L196,-108 Q214,-104 214,-82 L214,-40Z",
    sport: "M-250,-40 L-252,-78 Q-246,-96 -200,-100 L-110,-108 L-46,-152 Q-36,-158 -20,-158 L90,-158 Q110,-156 130,-140 L170,-112 L236,-100 Q258,-94 258,-70 L256,-40Z",
    small: "M-170,-40 L-172,-96 Q-168,-112 -144,-114 L-96,-118 L-60,-176 Q-54,-184 -40,-184 L60,-184 Q76,-184 84,-172 L112,-120 L156,-110 Q172,-106 172,-86 L172,-40Z" }[kind];
  const win = { hatch: "M-108,-120 L-68,-172 L-6,-172 L-6,-120Z M6,-120 L6,-172 L64,-172 Q78,-172 86,-160 L118,-120Z", sport: "M-96,-112 L-40,-146 L20,-146 L20,-112Z M32,-112 L32,-146 L88,-146 Q104,-144 118,-132 L140,-112Z",
    small: "M-86,-122 L-54,-170 L-4,-170 L-4,-122Z M8,-122 L8,-170 L54,-170 Q66,-170 72,-160 L96,-122Z" }[kind];
  const wx = { hatch: [-130, 136], sport: [-160, 160], small: [-104, 104] }[kind]; const wr = kind === "sport" ? 44 : 40;
  return <g transform={`scale(${k})`}>
    <ellipse cx={0} cy={4} rx={kind === "sport" ? 260 : 220} ry={14} fill="#000" opacity={0.22} />
    <path d={body} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={win} fill="#cfe9ff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {driver && <><defs><clipPath id={`win_${kind}_${c.slice(1)}`}><path d={win} /></clipPath></defs><g clipPath={`url(#win_${kind}_${c.slice(1)})`}>{driver}</g>
      <path d={win} fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></>}
    <path d={`M${wx[0] - 70},-72 L${wx[1] + 70},-72`} stroke="#fff" strokeWidth={5} opacity={0.35} strokeLinecap="round" />
    <rect x={kind === "sport" ? 230 : 196} y={-92} width={22} height={16} rx={6} fill="#fff4b0" stroke={INK} strokeWidth={3} />
    <rect x={kind === "sport" ? -252 : -212} y={-90} width={14} height={18} rx={4} fill={RED} stroke={INK} strokeWidth={3} />
    {kind !== "sport" && <path d="M-4,-110 L-4,-46" stroke={INK} strokeWidth={4} opacity={0.6} />}
    <rect x={-30} y={-96} width={30} height={8} rx={4} fill={INK} opacity={0.7} />
    {dent && <g><path d="M-60,-88 Q-40,-62 -18,-86 Q-34,-74 -60,-88Z" fill="#000" opacity={0.25} /><path d="M-64,-90 Q-40,-56 -14,-88" stroke={INK} strokeWidth={3} fill="none" />
      {[[-150, -60], [120, -54], [160, -96]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7 + i * 2} fill="#b0703a" opacity={0.6} />)}</g>}
    {shine && <g stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.75}><path d="M-60,-140 L-30,-140" /><path d="M150,-100 L180,-100" /></g>}
    {dust > 0 && <g opacity={dust}>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(random(`du${i}`) - 0.5) * 420} cy={-60 - random(`dv${i}`) * 110} r={4 + random(`dr${i}`) * 9} fill="#8b7a62" opacity={0.5} />)}</g>}
    {wx.map((x) => <g key={x} transform={`translate(${x},-8) rotate(${spin})`}><circle r={wr} fill={INK} /><circle r={wr * 0.48} fill={kind === "sport" ? "#e8e8ee" : "#b9bcc6"} stroke={INK} strokeWidth={3} />
      {[0, 72, 144, 216, 288].map((a) => <line key={a} x1={0} y1={0} x2={0} y2={-wr * 0.42} stroke={INK} strokeWidth={3} transform={`rotate(${a})`} />)}</g>)}
  </g>;
};
export const House: React.FC<{ c: string; roof: string; door?: string; w?: number }> = ({ c, roof, door = "#7a4a2a", w = 560 }) => <g>
  <rect x={-w / 2} y={-330} width={w} height={330} fill={c} stroke={INK} strokeWidth={6} />
  <path d={`M${-w / 2 - 40},-330 L0,-520 L${w / 2 + 40},-330Z`} fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  {[-1, 1].map((d) => <g key={d}><rect x={d * w * 0.27 - 70} y={-260} width={140} height={120} fill="#cfe9ff" stroke={INK} strokeWidth={5} /><line x1={d * w * 0.27} x2={d * w * 0.27} y1={-260} y2={-140} stroke={INK} strokeWidth={4} /></g>)}
  <rect x={-50} y={-180} width={100} height={180} rx={6} fill={door} stroke={INK} strokeWidth={5} /><circle cx={30} cy={-88} r={6} fill={GOLD} />
</g>;
export const Tree: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-18} y={-160} width={36} height={160} fill="#8a5a35" stroke={INK} strokeWidth={5} />
  <circle cx={0} cy={-220} r={110} fill="#4caf6a" stroke={INK} strokeWidth={6} /><circle cx={-60} cy={-170} r={60} fill="#3c9a5a" stroke={INK} strokeWidth={5} /><circle cx={70} cy={-180} r={56} fill="#3c9a5a" stroke={INK} strokeWidth={5} /></g>;
export const Bubbles: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 10 }) => { const { s } = useSec();
  return <g>{Array.from({ length: n }, (_, i) => { const u = (s * 0.5 + random(`bb${i}`)) % 1; return <circle key={i} cx={x + (random(`bx${i}`) - 0.5) * 160 + Math.sin(u * 8 + i) * 10} cy={y - u * 220} r={6 + random(`br${i}`) * 12} fill="rgba(220,240,255,0.5)" stroke="#fff" strokeWidth={2.5} opacity={1 - u} />; })}</g>; };
export const Sponge: React.FC = () => <g><rect x={-26} y={-18} width={52} height={36} rx={10} fill="#ffe07e" stroke={INK} strokeWidth={4} />{[-12, 4, 14].map((x, i) => <circle key={i} cx={x} cy={i % 2 ? 6 : -4} r={3} fill="#d9b23a" />)}</g>;
export const Bucket: React.FC = () => <g><path d="M-50,-90 L50,-90 L40,0 L-40,0Z" fill="#6fb6ff" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-50,-90 Q0,-150 50,-90" stroke={INK} strokeWidth={4} fill="none" />
  {[-20, 6, 26].map((x, i) => <circle key={i} cx={x} cy={-96} r={14} fill="#fff" stroke="#bcd" strokeWidth={2} />)}</g>;
export const Bunting: React.FC<{ x1: number; x2: number; y: number }> = ({ x1, x2, y }) => { const n = Math.floor((x2 - x1) / 60); const cs = [RED, GOLD, "#3d7bf5", GREEN];
  return <g><path d={`M${x1},${y} Q${(x1 + x2) / 2},${y + 60} ${x2},${y}`} stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n; const x = x1 + (x2 - x1) * u; const yy = y + 4 * 60 * u * (1 - u) * 1.0; return <path key={i} d={`M${x - 20},${yy} L${x + 20},${yy} L${x},${yy + 40}Z`} fill={cs[i % 4]} stroke={INK} strokeWidth={3} strokeLinejoin="round" />; })}</g>; };
export const Balloon: React.FC<{ c: string; t?: number }> = ({ c, t = 0 }) => { const { s } = useSec(); const b = Math.sin(s * 2 + t) * 8;
  return <g transform={`translate(0,${b})`}><path d={`M0,0 Q${10},60 0,140`} stroke={INK} strokeWidth={2} fill="none" /><ellipse cx={0} cy={-40} rx={38} ry={46} fill={c} stroke={INK} strokeWidth={4} /><path d="M-6,4 L6,4 L0,-6Z" fill={c} stroke={INK} strokeWidth={3} /><ellipse cx={-12} cy={-58} rx={8} ry={12} fill="#fff" opacity={0.5} /></g>; };
export const Wallet: React.FC<{ open?: number }> = ({ open = 0 }) => <g><rect x={-90} y={-50} width={180} height={100} rx={14} fill="#6b4a3a" stroke={INK} strokeWidth={5} />
  <g transform={`translate(-90,-50) rotate(${-open * 60})`}><rect x={0} y={0} width={180} height={30} rx={10} fill="#8a5a3a" stroke={INK} strokeWidth={5} /></g>
  {open > 0.3 && <rect x={-70} y={-40} width={140} height={14} rx={4} fill="#2b2a2e" opacity={0.6} />}</g>;
export const Moth: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const u = s - t; if (u < 0 || u > 3) return null; const fl = Math.sin(s * 40) * 0.6;
  return <g transform={`translate(${u * 120 + Math.sin(u * 5) * 30},${-u * 160})`}><ellipse rx={6} ry={14} fill="#a59a8a" stroke={INK} strokeWidth={2} />
    {[-1, 1].map((d) => <ellipse key={d} cx={d * 18} cy={-4} rx={18} ry={12 * (1 - Math.abs(fl) * 0.6)} fill="#cfc4b2" stroke={INK} strokeWidth={2} />)}</g>; };
export const Tire: React.FC<{ r?: number }> = ({ r = 90 }) => <g><circle r={r} fill="#2b2a2e" stroke={INK} strokeWidth={5} /><circle r={r * 0.55} fill="#c9ccd6" stroke={INK} strokeWidth={4} /><circle r={r * 0.2} fill="#8a8f9c" />
  {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-6} y={-r} width={12} height={16} fill="#444" transform={`rotate(${i * 22.5})`} />)}</g>;
export const Shield: React.FC = () => <g><path d="M0,-90 L70,-64 Q70,40 0,90 Q-70,40 -70,-64Z" fill="#3d7bf5" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-30,0 L-6,24 L34,-24" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
export const Wrench: React.FC = () => <g transform="rotate(-40)"><rect x={-14} y={-10} width={150} height={28} rx={12} fill="#b9bcc6" stroke={INK} strokeWidth={5} />
  <path d="M-60,-40 Q-20,-46 -10,0 Q-20,46 -60,40 L-46,16 L-30,16 L-30,-16 L-46,-16Z" fill="#b9bcc6" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform="translate(0,4)" /></g>;
export const GasPump: React.FC = () => <g><rect x={-60} y={-200} width={120} height={200} rx={14} fill="#e85d4a" stroke={INK} strokeWidth={6} /><rect x={-40} y={-176} width={80} height={56} rx={6} fill="#1b1c22" />
  <text x={0} y={-138} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={24} fill="#7dffb0">PREM</text><path d="M60,-120 Q100,-120 100,-60 L100,-20" stroke={INK} strokeWidth={8} fill="none" /><rect x={88} y={-30} width={26} height={40} rx={6} fill={INK} /></g>;
export const Lamp: React.FC = () => <g><rect x={-8} y={-420} width={16} height={420} fill="#3b3f4c" stroke={INK} strokeWidth={4} /><path d="M-8,-420 Q-8,-460 60,-460" stroke="#3b3f4c" strokeWidth={14} fill="none" />
  <path d="M40,-470 L90,-470 L100,-440 L30,-440Z" fill="#3b3f4c" stroke={INK} strokeWidth={4} /><ellipse cx={65} cy={-438} rx={30} ry={8} fill="#fff3b0" /></g>;
/** balance scale: tilt in degrees (+ = right side down) */
export const Scale: React.FC<{ tilt: number; left: React.ReactNode; right: React.ReactNode }> = ({ tilt, left, right }) => { const a = tilt * Math.PI / 180; const L = 420;
  const lx = -Math.cos(a) * L, ly = -Math.sin(a) * L, rx = Math.cos(a) * L, ry = Math.sin(a) * L;
  return <g><path d="M-120,0 L120,0 L60,-40 L-60,-40Z" fill="#8a5a35" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><rect x={-14} y={-420} width={28} height={380} fill="#a56a43" stroke={INK} strokeWidth={5} />
    <g transform="translate(0,-420)"><line x1={lx} y1={ly} x2={rx} y2={ry} stroke={INK} strokeWidth={14} strokeLinecap="round" /><circle r={22} fill={GOLD} stroke={INK} strokeWidth={5} />
      {[[lx, ly, left], [rx, ry, right]].map(([x, y, c], i) => <g key={i} transform={`translate(${x},${y})`}><path d="M0,0 L-90,140 M0,0 L90,140" stroke={INK} strokeWidth={4} /><path d="M-130,140 L130,140 Q120,180 0,184 Q-120,180 -130,140Z" fill="#c9ccd6" stroke={INK} strokeWidth={5} /><g transform="translate(0,140)">{c as React.ReactNode}</g></g>)}</g></g>;
};
