// doc09 kit: how billionaires pay (cards, terminals, banks, wires, gauges, stacks, clocks, tablets, network nodes).
// Flat vector, thin INK outlines, soft gradients – all drawn in code. SVG parts return <g>; HTML parts say so.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01} from './lib';
import {INK, sh} from './ins';
import {GOLDL, CHAMP} from './rich';
import type {PersonLook} from './Person';

// ---------------------------------------------------------------- people (fictional)
export const ALEX: PersonLook = {hair: 'short', hairColor: '#3a2c24', outfit: 'suit', top: '#23324f', bottom: '#1b2438', accent: '#7fb3d6', skin: '#e2ad88'};
export const ALEX_CASUAL: PersonLook = {...ALEX, outfit: 'shirt', top: '#e9ecf2', bottom: '#2c3446'};
export const ALEX_YOUNG: PersonLook = {...ALEX, outfit: 'shirt', top: '#5f7fa6', bottom: '#3a3f4e', hair: 'curly'};
export const BANKER: PersonLook = {hair: 'bun', hairColor: '#2a1e18', outfit: 'suit', top: '#3a2f46', accent: GOLDL, skin: '#c98d66', glasses: true};
export const ACCT: PersonLook = {hair: 'short', hairColor: '#5a5a5a', outfit: 'vest', top: '#4f6a5a', bottom: '#2c2c3a', glasses: true, skin: '#f3c09a', mustache: true};
export const BARISTA: PersonLook = {hair: 'long', hairColor: '#7a3e2a', outfit: 'shirt', top: '#2f6f5a', bottom: '#2c3446', skin: '#efc19c'};
export const COO: PersonLook = {hair: 'side', hairColor: '#cfcfd4', outfit: 'suit', top: '#2e3548', accent: '#c94a5a', skin: '#d9a07a', old: true};

const money = (v: number) => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export {money};

// ---------------------------------------------------------------- credit card (svg). w = 340 at s=1
export const CardSvg: React.FC<{x: number; y: number; s?: number; c?: string; c2?: string; rot?: number; o?: number; name?: string; label?: string; shine?: number; chip?: string}> = ({x, y, s = 1, c = '#1a1c22', c2 = '#3a3d48', rot = 0, o = 1, name = 'A. HALE', label = 'PRIVATE', shine = 0, chip = GOLDL}) => {
  const id = 'cd' + c.slice(1) + c2.slice(1);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c2} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      <rect x={-170} y={-107} width={340} height={214} rx={18} fill={`url(#${id})`} stroke={INK} strokeWidth={6} />
      <rect x={-140} y={-40} width={52} height={40} rx={7} fill={chip} stroke={INK} strokeWidth={3} />
      <path d="M -140 -20 L -88 -20 M -114 -40 L -114 0" stroke={INK} strokeWidth={2} opacity={0.5} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-66 + i * 10} -34 q 8 14 0 28`} stroke={CHAMP} strokeWidth={3} fill="none" opacity={0.7} />)}
      <text x={-140} y={46} fontFamily={F.mono} fontSize={24} fill={CHAMP} letterSpacing={3}>•••• •••• •••• 0001</text>
      <text x={-140} y={84} fontFamily={F.head} fontWeight={800} fontSize={18} fill={CHAMP} letterSpacing={3}>{name}</text>
      <text x={150} y={-70} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={20} fill={CHAMP} letterSpacing={4}>{label}</text>
      {shine > 0 && <rect x={-170 + (shine % 1) * 520 - 120} y={-107} width={60} height={214} fill="#fff" opacity={0.12} transform="skewX(-20)" />}
    </g>
  );
};

// ---------------------------------------------------------------- payment terminal (svg)
export const Terminal: React.FC<{x: number; y: number; s?: number; o?: number; screen?: string; ok?: number; bad?: number}> = ({x, y, s = 1, o = 1, screen = 'TAP', ok = 0, bad = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-90} y={-170} width={180} height={300} rx={26} fill="#2a2f3a" stroke={INK} strokeWidth={6} />
    <rect x={-70} y={-150} width={140} height={110} rx={10} fill={bad > 0.5 ? '#5a1e22' : ok > 0.5 ? '#163d2a' : '#14324a'} stroke={INK} strokeWidth={4} />
    <text y={-84} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={bad > 0.5 ? T.red : ok > 0.5 ? T.green : T.cyan}>{bad > 0.5 ? 'DECLINED' : ok > 0.5 ? 'APPROVED' : screen}</text>
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={-60 + (i % 3) * 44} y={-20 + Math.floor(i / 3) * 34} width={34} height={24} rx={6} fill="#3e4554" stroke={INK} strokeWidth={2} />)}
  </g>
);

// ---------------------------------------------------------------- bank building (svg). origin bottom-centre
export const BankB: React.FC<{x: number; y: number; s?: number; name?: string; c?: string; o?: number; lit?: number; glow?: number}> = ({x, y, s = 1, name = 'BANK', c = '#d9d3c6', o = 1, lit = 0, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <ellipse cx={0} cy={-180} rx={300} ry={200} fill={GOLDL} opacity={0.12 * glow} />}
    <rect x={-230} y={-26} width={460} height={26} fill={sh(c, 0.85)} stroke={INK} strokeWidth={5} />
    <rect x={-210} y={-290} width={420} height={264} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({length: 6}).map((_, i) => <g key={i}><rect x={-185 + i * 70} y={-262} width={34} height={236} fill={sh(c, 1.06)} stroke={INK} strokeWidth={4} />
      {lit > 0 && <rect x={-147 + i * 70} y={-230} width={24} height={150} fill={`rgba(255,214,140,${0.35 * lit})`} />}</g>)}
    <path d="M -240 -290 L 0 -380 L 240 -290 Z" fill={sh(c, 0.92)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <text y={-306} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#3a3328" letterSpacing={5}>{name}</text>
  </g>
);

// ---------------------------------------------------------------- semicircle gauge (svg). v, limit in 0..1 of max
export const Gauge: React.FC<{x: number; y: number; r?: number; v: number; max?: number; limit?: number; label?: string; o?: number; fmt?: (v: number) => string}> = ({x, y, r = 260, v, max = 100, limit, label = 'LOAN-TO-VALUE', o = 1, fmt = (n) => n.toFixed(1) + '%'}) => {
  const a = (k: number) => Math.PI * (1 - clamp01(k)); const pt = (k: number, rr: number) => [Math.cos(a(k)) * rr, -Math.sin(a(k)) * rr];
  const arc = (k0: number, k1: number, rr: number) => { const [x0, y0] = pt(k0, rr); const [x1, y1] = pt(k1, rr); return `M ${x0} ${y0} A ${rr} ${rr} 0 0 1 ${x1} ${y1}`; };
  const k = v / max; const hot = limit !== undefined && v >= limit;
  const [nx, ny] = pt(k, r * 0.82);
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <path d={arc(0, 1, r)} stroke="#1e2638" strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d={arc(0, 0.4, r)} stroke="#2f8f6a" strokeWidth={46} fill="none" />
      <path d={arc(0.4, 0.5, r)} stroke="#c9a24a" strokeWidth={46} fill="none" />
      <path d={arc(0.5, 1, r)} stroke="#a63a3a" strokeWidth={46} fill="none" strokeLinecap="round" />
      {limit !== undefined && (() => { const [lx0, ly0] = pt(limit / max, r - 40); const [lx1, ly1] = pt(limit / max, r + 44); const [tx, ty] = pt(limit / max, r + 78);
        return <g><line x1={lx0} y1={ly0} x2={lx1} y2={ly1} stroke="#fff" strokeWidth={6} /><text x={tx} y={ty} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill="#fff">LIMIT {limit}%</text></g>; })()}
      <line x1={0} y1={0} x2={nx} y2={ny} stroke={hot ? T.red : '#f4f6fa'} strokeWidth={12} strokeLinecap="round" />
      <circle r={26} fill="#f4f6fa" stroke={INK} strokeWidth={5} />
      <text y={84} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={82} fill={hot ? T.red : T.text}>{fmt(v)}</text>
      <text y={130} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} letterSpacing={6} fill={CHAMP}>{label}</text>
    </g>
  );
};

// ---------------------------------------------------------------- vertical stacked bar (svg). origin bottom-left
export type Seg = {v: number; c: string; label: string; at: number};
export const StackBar: React.FC<{x: number; y: number; w?: number; h: number; segs: Seg[]; total?: number; o?: number; labelSide?: 'right' | 'left'; size?: number}> = ({x, y, w = 260, h, segs, total, o = 1, labelSide = 'right', size = 30}) => {
  const f = useCurrentFrame(); const tot = total ?? segs.reduce((s, g) => s + g.v, 0); let acc = 0;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {segs.map((g, i) => { const t = ramp(f, g.at, g.at + 22, easeOut); const hh = (g.v / tot) * h; const y0 = -acc - hh * t; acc += hh * t; if (t <= 0) return null;
        return <g key={i}><rect x={0} y={y0} width={w} height={hh * t} fill={g.c} stroke={INK} strokeWidth={4} />
          <text x={labelSide === 'right' ? w + 22 : -22} y={y0 + (hh * t) / 2 + size * 0.35} textAnchor={labelSide === 'right' ? 'start' : 'end'} fontFamily={F.head} fontWeight={900} fontSize={size} fill={T.text} opacity={t}>{g.label}</text></g>; })}
    </g>
  );
};

// ---------------------------------------------------------------- network node box (svg)
export const NodeBox: React.FC<{x: number; y: number; w?: number; h?: number; label: string; sub?: string; c?: string; o?: number; glow?: number; icon?: string}> = ({x, y, w = 300, h = 120, label, sub, c = T.cyan, o = 1, glow = 0, icon}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {glow > 0 && <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={28} fill={c} opacity={0.18 * glow} />}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="#0e1626" stroke={c} strokeWidth={4} />
    {icon && <text x={-w / 2 + 40} y={12} textAnchor="middle" fontSize={40} fontFamily={F.head} fontWeight={900} fill={c}>{icon}</text>}
    <text x={icon ? 20 : 0} y={sub ? -4 : 12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.text}>{label}</text>
    {sub && <text x={icon ? 20 : 0} y={32} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={18} letterSpacing={3} fill={c}>{sub}</text>}
  </g>
);

/** line from a to b with dots flowing along it (svg). p = draw progress */
export const Flow: React.FC<{a: [number, number]; b: [number, number]; p: number; c?: string; n?: number; speed?: number; w?: number; arc?: number; dash?: boolean}> = ({a, b, p, c = T.gold, n = 4, speed = 1, w = 5, arc = 0, dash = false}) => {
  const f = useCurrentFrame(); if (p <= 0) return null;
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - arc;
  const at = (t: number) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * mx + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * my + t * t * b[1]];
  const pts = Array.from({length: 31}).map((_, i) => at((i / 30) * clamp01(p)));
  return (
    <g>
      <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={c} strokeWidth={w} opacity={0.55} strokeDasharray={dash ? '10 10' : undefined} strokeLinecap="round" />
      {p >= 1 && Array.from({length: n}).map((_, i) => { const t = ((f * 0.012 * speed + i / n) % 1); const [px, py] = at(t); return <circle key={i} cx={px} cy={py} r={w * 1.7} fill={c} />; })}
    </g>
  );
};

// ---------------------------------------------------------------- tablet / phone screen (svg)
export const Tablet: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 560, h = 380, rot = 0, o = 1, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={30} fill="#15181f" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="#0c1424" />
    {children}
  </g>
);

// ---------------------------------------------------------------- analog clock (svg)
export const Clock: React.FC<{x: number; y: number; r?: number; h: number; m: number; o?: number; c?: string}> = ({x, y, r = 90, h, m, o = 1, c = CHAMP}) => {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <circle r={r} fill="#12161f" stroke={c} strokeWidth={6} />
      {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-r + 10} x2={0} y2={-r + (i % 3 === 0 ? 26 : 18)} stroke={c} strokeWidth={i % 3 === 0 ? 5 : 3} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={c} strokeWidth={8} strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke="#fff" strokeWidth={5} strokeLinecap="round" transform={`rotate(${ma})`} />
      <circle r={8} fill={GOLDL} />
    </g>
  );
};

/** time-of-day chip under the case tag (HTML) */
export const DayTime: React.FC<{text: string; at?: number}> = ({text, at = 0}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 14, easeOut);
  return <div style={{position: 'absolute', right: 72, top: 100, opacity: t, transform: `translateY(${(1 - t) * -10}px)`, padding: '8px 18px', borderRadius: 10, background: 'rgba(7,8,12,0.7)', border: `1.5px solid ${GOLDL}66`,
    fontFamily: F.head, fontWeight: 900, fontSize: 30, color: T.text, letterSpacing: 2}}>
    <span style={{color: GOLDL, marginRight: 10}}>◷</span>{text}</div>;
};

// ---------------------------------------------------------------- liquidity pyramid layers (svg). origin top-centre
export type Lay = {label: string; sub: string; c: string; at: number};
export const Layers: React.FC<{x: number; y: number; lays: Lay[]; w0?: number; w1?: number; lh?: number; o?: number; hi?: number}> = ({x, y, lays, w0 = 520, w1 = 1300, lh = 120, o = 1, hi = -1}) => {
  const f = useCurrentFrame(); const n = lays.length;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {lays.map((l, i) => { const t = ramp(f, l.at, l.at + 18, easeOutBack); if (t <= 0) return null; const wa = w0 + (w1 - w0) * (i / n), wb = w0 + (w1 - w0) * ((i + 1) / n); const yy = i * (lh + 10);
        return <g key={i} opacity={clamp01(t) * (hi >= 0 && hi !== i ? 0.45 : 1)} transform={`translate(0,${(1 - t) * 40})`}>
          <path d={`M ${-wa / 2} ${yy} L ${wa / 2} ${yy} L ${wb / 2} ${yy + lh} L ${-wb / 2} ${yy + lh} Z`} fill={l.c} stroke={hi === i ? '#fff' : INK} strokeWidth={hi === i ? 6 : 4} />
          <text x={0} y={yy + lh / 2 + 2} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill="#fff">{l.label}</text>
          <text x={0} y={yy + lh / 2 + 36} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={4} fill="rgba(255,255,255,0.85)">{l.sub}</text>
        </g>; })}
    </g>
  );
};

// ---------------------------------------------------------------- simple handset/phone with ring waves (svg)
export const Handset: React.FC<{x: number; y: number; s?: number; ring?: number; o?: number; name?: string}> = ({x, y, s = 1, ring = 0, o = 1, name}) => {
  const f = useCurrentFrame(); const sh2 = ring > 0 ? Math.sin(f * 1.6) * 4 * ring : 0;
  return (
    <g transform={`translate(${x + sh2},${y}) scale(${s})`} opacity={o}>
      {ring > 0 && [0, 1, 2].map((i) => { const k = ((f / 24 + i / 3) % 1); return <circle key={i} r={90 + k * 140} fill="none" stroke={GOLDL} strokeWidth={4} opacity={(1 - k) * ring * 0.7} />; })}
      <rect x={-70} y={-130} width={140} height={260} rx={24} fill="#15181f" stroke={INK} strokeWidth={6} />
      <rect x={-56} y={-110} width={112} height={210} rx={12} fill="#16263c" />
      {name && <text y={-40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={18} fill={T.text}>{name}</text>}
      <circle cx={-28} cy={60} r={18} fill={T.green} /><circle cx={28} cy={60} r={18} fill={T.red} />
    </g>
  );
};

// ---------------------------------------------------------------- money bag (svg)
export const Bag: React.FC<{x: number; y: number; s?: number; label?: string; c?: string; o?: number}> = ({x, y, s = 1, label = '$', c = '#c9a46a', o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -90 0 Q -120 -120 -40 -150 L -55 -185 Q 0 -200 55 -185 L 40 -150 Q 120 -120 90 0 Q 0 22 -90 0 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -45 -152 Q 0 -140 45 -152" stroke={INK} strokeWidth={6} fill="none" />
    <text y={-50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={label.length > 3 ? 34 : 70} fill="#5a3e14">{label}</text>
  </g>
);

// ---------------------------------------------------------------- price tag / chip label (svg)
export const SvgPill: React.FC<{x: number; y: number; text: string; c?: string; fg?: string; size?: number; o?: number; s?: number}> = ({x, y, text, c = GOLDL, fg = '#14110a', size = 28, o = 1, s = 1}) => {
  const w = text.length * size * 0.62 + size * 1.4;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} rx={size * 0.95} fill={c} stroke={INK} strokeWidth={4} />
    <text y={size * 0.36} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={size} fill={fg}>{text}</text></g>;
};

/** dotted world-ish backdrop of floating particles in gold (svg) */
export const GoldDust: React.FC<{n?: number; seed?: string; o?: number}> = ({n = 40, seed = 'gd', o = 1}) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({length: n}).map((_, i) => { const x = random(seed + 'x' + i) * 1920; const y = ((random(seed + 'y' + i) * 1180 - f * (0.2 + random(seed + 's' + i) * 0.5)) % 1180 + 1180) % 1180 - 50;
    return <circle key={i} cx={x + Math.sin(f / 40 + i) * 10} cy={y} r={1.5 + random(seed + 'r' + i) * 2.5} fill={GOLDL} opacity={0.2 + 0.4 * random(seed + 'o' + i)} />; })}</g>;
};
export {easeOutBack};
