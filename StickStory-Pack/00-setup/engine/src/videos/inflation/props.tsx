// Props for "Inflation – An Animated Story" (Finn Sticks). Flat 2D, ink outlines, drawn in code.
import React from "react";
import { useSec } from "../../styles/stickstory/core";
import { GOLD, GREEN, INK, RED, UI } from "../millionaire-50/props";

export const Txt: React.FC<{ x?: number; y?: number; s?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; sw?: number; rot?: number; children: React.ReactNode }> = ({ x = 0, y = 0, s = 40, c = INK, w = 900, a = "middle", sw = 0, rot = 0, children }) =>
  <text x={x} y={y} textAnchor={a} fontFamily={UI} fontWeight={w} fontSize={s} fill={c} stroke={sw ? INK : undefined} strokeWidth={sw} paintOrder="stroke" transform={rot ? `rotate(${rot},${x},${y})` : undefined}>{children}</text>;

export const Pizza: React.FC<{ r?: number; slices?: number }> = ({ r = 120, slices = 8 }) => <g>
  <circle r={r} fill="#e9a24c" stroke={INK} strokeWidth={6} /><circle r={r * 0.84} fill="#f6d36b" />
  {[[-0.4, -0.3], [0.35, -0.4], [0.1, 0.1], [-0.35, 0.35], [0.45, 0.3], [-0.05, -0.6], [0.05, 0.6]].map(([x, y], i) => <circle key={i} cx={x * r} cy={y * r} r={r * 0.11} fill="#c8402e" stroke={INK} strokeWidth={2.5} />)}
  {Array.from({ length: slices / 2 }, (_, i) => <path key={i} d={`M${-r},0 L${r},0`} transform={`rotate(${i * 360 / slices})`} stroke={INK} strokeWidth={2.5} opacity={0.5} />)}
</g>;
export const Slice: React.FC<{ k?: number }> = ({ k = 1 }) => <g transform={`scale(${k})`}><path d="M0,60 L-44,-50 Q0,-66 44,-50Z" fill="#f6d36b" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-44,-50 Q0,-66 44,-50 L46,-60 Q0,-78 -46,-60Z" fill="#e9a24c" stroke={INK} strokeWidth={4} /><circle cx={-8} cy={-26} r={8} fill="#c8402e" stroke={INK} strokeWidth={2} /><circle cx={10} cy={6} r={7} fill="#c8402e" stroke={INK} strokeWidth={2} /></g>;
export const Soda: React.FC = () => <g><path d="M-26,-70 L26,-70 L20,40 L-20,40Z" fill={RED} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={-30} y={-80} width={60} height={14} rx={4} fill="#fff" stroke={INK} strokeWidth={4} />
  <path d="M6,-80 L16,-120" stroke={INK} strokeWidth={6} /><path d="M-18,-20 L18,-20" stroke="#fff" strokeWidth={6} /></g>;
export const Popcorn: React.FC = () => <g><path d="M-50,-60 L50,-60 L36,60 L-36,60Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  {[-30, 0, 30].map((x) => <rect key={x} x={x - 8} y={-60} width={16} height={120} fill={RED} opacity={0.85} />)}
  {[-40, -18, 6, 30, -28, 0, 24].map((x, i) => <circle key={i} cx={x} cy={i < 4 ? -70 : -92} r={18} fill="#fff6d0" stroke={INK} strokeWidth={3} />)}</g>;
export const Ticket2: React.FC = () => <g transform="rotate(-10)"><rect x={-80} y={-38} width={160} height={76} rx={8} fill="#ffd94a" stroke={INK} strokeWidth={5} /><path d="M40,-38 L40,38" stroke={INK} strokeWidth={3} strokeDasharray="6 6" /><Txt x={-14} y={12} s={30}>MOVIE</Txt></g>;
export const Bread: React.FC<{ k?: number }> = ({ k = 1 }) => <g transform={`scale(${k})`}><path d="M-110,40 L-110,-20 Q-110,-80 0,-80 Q110,-80 110,-20 L110,40Z" fill="#d99a52" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  {[-50, 0, 50].map((x) => <path key={x} d={`M${x - 20},-50 Q${x},-70 ${x + 20},-50`} stroke="#a8692c" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>;
export const Sticker: React.FC = () => <g transform="rotate(8)"><circle r={50} fill="#ff7ac8" stroke={INK} strokeWidth={5} /><path d="M-18,-6 L-6,-6 M6,-6 L18,-6" stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d="M-20,12 Q0,30 20,12" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
export const Crown: React.FC = () => <path d="M-60,20 L-70,-40 L-30,-10 L0,-60 L30,-10 L70,-40 L60,20Z" fill={GOLD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;

/** dashed "invisible" thief: a ghostly hand that nibbles */
export const Ghost: React.FC<{ o?: number }> = ({ o = 1 }) => { const { s } = useSec();
  return <g opacity={o} transform={`translate(0,${Math.sin(s * 3) * 10})`}><path d="M-70,60 L-70,-30 Q-70,-100 0,-100 Q70,-100 70,-30 L70,60 L48,40 L24,60 L0,40 L-24,60 L-48,40Z" fill="rgba(255,255,255,0.18)" stroke="#fff" strokeWidth={5} strokeDasharray="14 10" />
    <ellipse cx={-22} cy={-36} rx={10} ry={14} fill="#fff" opacity={0.8} /><ellipse cx={22} cy={-36} rx={10} ry={14} fill="#fff" opacity={0.8} /></g>; };

export const PalmTree: React.FC<{ k?: number; coconuts?: number }> = ({ k = 1, coconuts = 3 }) => { const { s } = useSec(); const sway = Math.sin(s * 1.2) * 3;
  return <g transform={`scale(${k})`}><path d="M0,0 Q20,-180 40,-380" stroke="#8a5a35" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M0,0 Q20,-180 40,-380" stroke={INK} strokeWidth={4} fill="none" opacity={0.4} />
    <g transform={`translate(40,-380) rotate(${sway})`}>{[-160, -110, -60, -20, 20, 70, 120].map((a, i) => <path key={i} d="M0,0 Q90,-50 190,20 Q100,-20 0,10Z" fill="#3fa35a" stroke={INK} strokeWidth={4} transform={`rotate(${a + 90})`} strokeLinejoin="round" />)}
      {Array.from({ length: coconuts }, (_, i) => <circle key={i} cx={-24 + i * 24} cy={22} r={18} fill="#7a4a2a" stroke={INK} strokeWidth={4} />)}</g></g>; };
export const Coconut: React.FC<{ r?: number }> = ({ r = 34 }) => <g><circle r={r} fill="#7a4a2a" stroke={INK} strokeWidth={4} /><circle cx={-r * 0.3} cy={-r * 0.25} r={r * 0.12} fill="#3a2414" /><circle cx={r * 0.1} cy={-r * 0.35} r={r * 0.12} fill="#3a2414" /><circle cx={-r * 0.05} cy={-r * 0.05} r={r * 0.12} fill="#3a2414" /></g>;
export const Stall: React.FC<{ w?: number; sign?: string }> = ({ w: W = 520, sign = "COCONUTS" }) => <g>
  <rect x={-W / 2} y={-170} width={W} height={170} fill="#c9935a" stroke={INK} strokeWidth={6} /><rect x={-W / 2 - 20} y={-190} width={W + 40} height={30} rx={8} fill="#a8733f" stroke={INK} strokeWidth={5} />
  <rect x={-W / 2 + 10} y={-440} width={20} height={260} fill="#8a5a35" stroke={INK} strokeWidth={4} /><rect x={W / 2 - 30} y={-440} width={20} height={260} fill="#8a5a35" stroke={INK} strokeWidth={4} />
  <path d={`M${-W / 2 - 40},-430 L${W / 2 + 40},-430 L${W / 2 + 20},-360 L${-W / 2 - 20},-360Z`} fill="#ffe07e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-W / 2 - 30 + i * (W + 60) / 7} y={-430} width={(W + 60) / 14} height={70} fill="#ff9f8f" opacity={0.8} />)}
  <Txt y={-80} s={44} c="#fff" sw={5}>{sign}</Txt></g>;
export const CoinMachine: React.FC<{ on?: boolean }> = ({ on }) => { const { s } = useSec(); const sh = on ? Math.sin(s * 60) * 3 : 0;
  return <g transform={`translate(${sh},0)`}><rect x={-120} y={-300} width={240} height={300} rx={20} fill="#9b6bff" stroke={INK} strokeWidth={6} />
    <rect x={-90} y={-260} width={180} height={90} rx={10} fill="#1b1d2a" stroke={INK} strokeWidth={4} /><Txt y={-200} s={40} c={GOLD}>$$$</Txt>
    <rect x={-60} y={-120} width={120} height={30} rx={8} fill="#2b2a33" /><circle cx={80} cy={-150} r={18} fill={on ? RED : "#888"} stroke={INK} strokeWidth={4} />
    <path d="M120,-200 Q170,-200 170,-150" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={170} cy={-145} r={14} fill={RED} stroke={INK} strokeWidth={4} /></g>; };
export const Cloud: React.FC<{ dark?: boolean; k?: number }> = ({ dark, k = 1 }) => <g transform={`scale(${k})`}><path d="M-160,40 Q-200,40 -190,0 Q-200,-60 -130,-60 Q-110,-120 -40,-110 Q0,-160 60,-110 Q140,-130 150,-60 Q210,-50 190,0 Q200,40 150,40Z" fill={dark ? "#5b6274" : "#fff"} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>;

export const ChipBag: React.FC<{ fill: number; air?: number }> = ({ fill, air = 0 }) => <g>
  <path d={`M-110,-150 L110,-150 Q${120 + air * 20},0 110,150 L-110,150 Q${-120 - air * 20},0 -110,-150Z`} fill="#3d7bf5" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-110,-150 L-100,-170 L-80,-150 L-60,-170 L-40,-150 L-20,-170 L0,-150 L20,-170 L40,-150 L60,-170 L80,-150 L100,-170 L110,-150" fill="#3d7bf5" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <circle cx={0} cy={-30} r={70} fill={GOLD} stroke={INK} strokeWidth={5} /><Txt y={-18} s={38}>CHIPS</Txt>
  <Txt y={100} s={30} c="#fff" sw={4}>{`${Math.round(10 * fill)} oz`}</Txt></g>;
export const CandyBar: React.FC<{ len: number }> = ({ len }) => <g><rect x={-len / 2} y={-34} width={len} height={68} rx={12} fill="#8a4a2a" stroke={INK} strokeWidth={5} /><rect x={-len / 2 + 30} y={-34} width={len - 60} height={68} fill="#e85d4a" stroke={INK} strokeWidth={4} /><Txt y={12} s={30} c="#fff">CHOCO</Txt></g>;
export const Roll: React.FC<{ r: number }> = ({ r }) => <g><rect x={-r} y={-80} width={r * 2} height={160} rx={14} fill="#fff" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-80} rx={r} ry={18} fill="#f4f4f6" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-80} rx={18} ry={7} fill="#c9b08a" stroke={INK} strokeWidth={3} /></g>;
export const Cereal: React.FC<{ h: number; w: number; level: number }> = ({ h, w: W, level }) => <g>
  <rect x={-W / 2} y={-h} width={W} height={h} fill="#ffb347" stroke={INK} strokeWidth={6} /><rect x={-W / 2 + 14} y={-h + 20} width={W - 28} height={70} rx={10} fill={RED} stroke={INK} strokeWidth={4} /><Txt y={-h + 70} s={34} c="#fff">CRUNCH</Txt>
  <rect x={-W / 2 + 6} y={-h * level} width={W - 12} height={h * level - 6} fill="#e8c46a" opacity={0.85} stroke={INK} strokeWidth={3} strokeDasharray="10 8" /></g>;

export const Runner: React.FC<{ c: string; label: string; k?: number; s: number; on: boolean; fall?: number }> = ({ c, label, k = 1, s, on, fall = 0 }) => {
  const a = on ? Math.sin(s * 14) : 0; const L = (ang: number) => `rotate(${ang})`;
  return <g transform={`scale(${k}) rotate(${fall * 80},0,0)`}>
    <g stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none"><path d="M0,-60 L0,-10" transform={L(0)} /><path d="M0,-10 L-6,40" transform={`rotate(${a * 35},0,-10)`} /><path d="M0,-10 L6,40" transform={`rotate(${-a * 35},0,-10)`} />
      <path d="M0,-50 L-24,-20" transform={`rotate(${-a * 40},0,-50)`} /><path d="M0,-50 L24,-20" transform={`rotate(${a * 40},0,-50)`} /></g>
    <rect x={-26} y={-66} width={52} height={50} rx={14} fill={c} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-92} r={24} fill="#f3e6cc" stroke={INK} strokeWidth={5} />
    <rect x={-Math.max(46, label.length * 7 + 12)} y={-150} width={Math.max(92, label.length * 14 + 24)} height={30} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /><Txt y={-127} s={20}>{label}</Txt></g>;
};
export const Snail: React.FC = () => <g><path d="M-60,0 Q-70,-20 -40,-20 L40,-20 Q70,-20 70,0Z" fill="#c9d98a" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-50} r={38} fill="#d99a52" stroke={INK} strokeWidth={5} /><path d="M0,-50 m-18,0 a18,18 0 1,1 18,18" stroke={INK} strokeWidth={4} fill="none" />
  <path d="M-50,-20 L-60,-56 M-40,-20 L-44,-58" stroke={INK} strokeWidth={4} /><circle cx={-60} cy={-58} r={5} fill={INK} /><circle cx={-44} cy={-60} r={5} fill={INK} /></g>;

export const TV: React.FC<{ w?: number; children?: React.ReactNode }> = ({ w: W = 620, children }) => { const H = W * 0.6;
  return <g><rect x={-W / 2 - 20} y={-H / 2 - 20} width={W + 40} height={H + 40} rx={20} fill="#2b2a33" stroke={INK} strokeWidth={6} /><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={8} fill="#13203a" />
    <g>{children}</g><rect x={-60} y={H / 2 + 20} width={120} height={40} fill="#2b2a33" stroke={INK} strokeWidth={5} /></g>; };
/** chart polyline from values (0..1) across width */
export const LineChart: React.FC<{ vals: number[]; w: number; h: number; p?: number; c?: string; sw?: number }> = ({ vals, w: W, h, p = 1, c = GREEN, sw = 10 }) => {
  const n = vals.length - 1; const upto = p * n; const pts: string[] = [];
  for (let i = 0; i <= Math.floor(upto); i++) pts.push(`${(i / n) * W - W / 2},${h / 2 - vals[i] * h}`);
  if (upto < n) { const i = Math.floor(upto), f = upto - i; const v = vals[i] + (vals[i + 1] - vals[i]) * f; pts.push(`${(upto / n) * W - W / 2},${h / 2 - v * h}`); }
  const last = pts[pts.length - 1].split(",").map(Number);
  return <g><polyline points={pts.join(" ")} fill="none" stroke={INK} strokeWidth={sw + 8} strokeLinejoin="round" strokeLinecap="round" /><polyline points={pts.join(" ")} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
    <circle cx={last[0]} cy={last[1]} r={sw + 4} fill={c} stroke={INK} strokeWidth={4} /></g>;
};
export const Armchair: React.FC<{ c?: string }> = ({ c = "#b5523b" }) => <g><rect x={-130} y={-200} width={260} height={150} rx={30} fill={c} stroke={INK} strokeWidth={6} /><rect x={-160} y={-110} width={320} height={90} rx={24} fill={c} stroke={INK} strokeWidth={6} />
  <rect x={-170} y={-140} width={60} height={130} rx={24} fill={c} stroke={INK} strokeWidth={6} /><rect x={110} y={-140} width={60} height={130} rx={24} fill={c} stroke={INK} strokeWidth={6} />
  <rect x={-140} y={-20} width={20} height={20} fill={INK} /><rect x={120} y={-20} width={20} height={20} fill={INK} /></g>;
export const Frame: React.FC<{ w?: number; h?: number; children?: React.ReactNode; c?: string }> = ({ w: W = 300, h = 220, children, c = "#c08a4f" }) => <g><rect x={-W / 2} y={-h / 2} width={W} height={h} fill={c} stroke={INK} strokeWidth={6} /><rect x={-W / 2 + 22} y={-h / 2 + 22} width={W - 44} height={h - 44} fill="#fff8e6" stroke={INK} strokeWidth={4} />{children}</g>;
export const TrillionBill: React.FC = () => <g><rect x={-420} y={-110} width={840} height={220} rx={14} fill="#c9e3b4" stroke={INK} strokeWidth={6} /><rect x={-396} y={-86} width={792} height={172} rx={8} fill="none" stroke="#6a9a4e" strokeWidth={4} />
  <Txt y={-24} s={38} c="#2f6b2a">ONE HUNDRED TRILLION DOLLARS</Txt><Txt y={50} s={50} c="#2f6b2a">100,000,000,000,000</Txt></g>;
export const BusTicket: React.FC = () => <g transform="rotate(6)"><rect x={-90} y={-50} width={180} height={100} rx={10} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-90} y={-50} width={180} height={34} rx={10} fill="#3d7bf5" stroke={INK} strokeWidth={5} /><Txt y={-24} s={24} c="#fff">BUS</Txt><Txt y={30} s={26}>1 RIDE</Txt></g>;
export const Gauge: React.FC<{ v: number }> = ({ v }) => { const a = v <= 2 ? -90 + v * 40 : Math.min(90, -10 + (v - 2) * 10);
  return <g><path d="M-220,0 A220,220 0 0 1 220,0" fill="none" stroke="#d6d9e2" strokeWidth={50} />
    <path d="M-220,0 A220,220 0 0 1 -110,-190" fill="none" stroke="#7ecbff" strokeWidth={50} /><path d="M-110,-190 A220,220 0 0 1 60,-212" fill="none" stroke={GREEN} strokeWidth={50} /><path d="M60,-212 A220,220 0 0 1 220,0" fill="none" stroke={RED} strokeWidth={50} />
    <path d="M-245,0 A245,245 0 0 1 245,0 M-195,0 A195,195 0 0 1 195,0" fill="none" stroke={INK} strokeWidth={5} />
    <path d="M0,0 L0,-200" stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${a})`} /><circle r={22} fill={INK} /></g>; };
export const Laptop: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-160} y={-200} width={320} height={200} rx={12} fill="#2b2a33" stroke={INK} strokeWidth={6} /><rect x={-144} y={-186} width={288} height={172} fill="#fff" />{children}
  <path d="M-200,0 L200,0 L180,24 L-180,24Z" fill="#b9bcc6" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>;
