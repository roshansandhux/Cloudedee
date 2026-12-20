// doc07 kit ("What Did Humans Do Before Marriage Existed?"): evidence tags, the grown-up Ice Age cast,
// Neolithic village (mud-brick houses, fields, goats, cattle, quern), Mesopotamian clay tablets + stele,
// kingdoms/castles, church, modern city + wedding venue, small science props (vole, gorilla, DNA, isotopes).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, clamp01} from './lib';
import type {PersonLook} from './Person';

export const INK = '#1b1410';
const sh = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16); const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

// ------------------------------------------------------------------ evidence tags (owner rule: separate evidence types)
export type EvKind = 'arch' | 'anth' | 'hyp' | 'write' | 'recon';
export const EV: Record<EvKind, {label: string; c: string; icon: string}> = {
  arch: {label: 'Archaeology', c: '#e0a85a', icon: 'M -9 6 L 4 -7 L 8 -3 L -5 10 Z M 4 -7 L 9 -12'},
  anth: {label: 'Anthropology', c: '#6fd39a', icon: 'M 0 -9 a 4 4 0 1 1 0.1 0 M -7 10 Q 0 -4 7 10'},
  hyp: {label: 'Scientific hypothesis', c: '#b59cff', icon: 'M -5 -5 Q -5 -11 0 -11 Q 6 -11 6 -5 Q 6 -1 0 1 L 0 4 M 0 8 L 0 9'},
  write: {label: 'Written record', c: '#6fc8ff', icon: 'M -8 -10 L 8 -10 L 8 10 L -8 10 Z M -4 -4 L 4 -4 M -4 1 L 4 1 M -4 6 L 2 6'},
  recon: {label: 'Reconstruction', c: '#f3e4c4', icon: 'M -9 9 L -6 0 L 5 -11 L 10 -6 L -1 5 Z'},
};
/** evidence badge, top-right (y = 52 by default; stacks under ReconTag with y = 104) */
export const EvTag: React.FC<{kind: EvKind; at?: number; out?: number; y?: number; text?: string}> = ({kind, at = 0, out, y = 52, text}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 14, easeOut) * (out !== undefined ? 1 - ramp(f, out, out + 12) : 1); if (t <= 0) return null;
  const e = EV[kind];
  return (
    <div style={{position: 'absolute', right: 64, top: y, opacity: t, transform: `translateX(${(1 - t) * 30}px)`, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px 8px 10px', borderRadius: 30,
      background: 'rgba(8,10,16,0.66)', border: `1.5px solid ${e.c}aa`, fontFamily: F.head, fontWeight: 800, fontSize: 16, letterSpacing: 3.5, color: e.c, textTransform: 'uppercase'}}>
      <svg width={30} height={30} viewBox="-15 -15 30 30"><circle r={14} fill={e.c} opacity={0.18} /><path d={e.icon} fill="none" stroke={e.c} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
      {text ?? e.label}
    </div>
  );
};

/** four big evidence cards (chapter 1) */
export const EvCard: React.FC<{kind: EvKind; x: number; y: number; t: number; hi?: number; sub: string}> = ({kind, x, y, t, hi = 0, sub}) => {
  if (t <= 0) return null; const e = EV[kind];
  return (
    <div style={{position: 'absolute', left: x - 180, top: y, width: 360, height: 300, opacity: t, transform: `translateY(${(1 - t) * 40}px) scale(${1 + hi * 0.06})`, borderRadius: 24, boxSizing: 'border-box', padding: 26,
      background: `linear-gradient(170deg, rgba(30,24,20,0.92), rgba(10,8,8,0.94))`, border: `2px solid ${e.c}${hi > 0.5 ? 'ff' : '66'}`, boxShadow: hi > 0.5 ? `0 0 40px ${e.c}55` : '0 20px 50px rgba(0,0,0,0.5)', textAlign: 'center'}}>
      <svg width={110} height={110} viewBox="-15 -15 30 30"><circle r={14} fill={e.c} opacity={0.15} /><path d={e.icon} fill="none" stroke={e.c} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" /></svg>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color: T.text, marginTop: 12}}>{e.label}</div>
      <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 20, color: T.muted, marginTop: 10, lineHeight: 1.3}}>{sub}</div>
    </div>
  );
};

// ------------------------------------------------------------------ cast (fictional)
const FUR = '#e2cfae';
export const TALI18: PersonLook = {skin: '#c98e64', hair: 'long', hairColor: '#4a2c1c', outfit: 'dress', top: '#a7703f', bottom: '#93602f', shoes: '#4e3420', fur: FUR, accent: '#c4552e'};
export const TALI_OLD: PersonLook = {...TALI18, hair: 'bun', hairColor: '#b9b2a8', old: true, outfit: 'robe', top: '#8e6440'};
export const KAEL: PersonLook = {skin: '#b47a52', hair: 'side', hairColor: '#2a1a12', outfit: 'shirt', top: '#5f6a4a', bottom: '#4a3a26', shoes: '#3e2a1a', fur: '#cfc0a0'};
export const KAEL_OLD: PersonLook = {...KAEL, hairColor: '#a8a29a', beard: true, old: true};
export const RIVAL: PersonLook = {skin: '#d29a70', hair: 'short', hairColor: '#5a3a22', outfit: 'shirt', top: '#7a4a30', bottom: '#4a3420', shoes: '#3e2a1a', fur: '#e0cca8', mustache: true};
export const BO: PersonLook = {skin: '#c98e64', hair: 'curly', hairColor: '#3a2418', outfit: 'shirt', top: '#8a6440', bottom: '#5a4028', shoes: '#4e3420', fur: '#ead8b8'};
export const LUMI_GROWN: PersonLook = {skin: '#c08458', hair: 'long', hairColor: '#3a2418', outfit: 'dress', top: '#9a6a46', bottom: '#7e5232', shoes: '#4e3420', fur: '#ecdcbc', accent: '#3fa39a'};
// Neolithic farmers (~9,000 years ago): woven plant-fibre clothes, no fur
export const AMA: PersonLook = {skin: '#c08a62', hair: 'bun', hairColor: '#2e1c12', outfit: 'dress', top: '#c9b088', bottom: '#a8875e', shoes: '#6a4a2c', accent: '#b0452a'};
export const TEO: PersonLook = {skin: '#b0764e', hair: 'short', hairColor: '#24160e', beard: true, outfit: 'shirt', top: '#a89670', bottom: '#6e5a3c', shoes: '#5a3e26'};
export const NEO_KID: PersonLook = {skin: '#b98258', hair: 'curly', hairColor: '#2a1a10', outfit: 'shirt', top: '#bfa47a', bottom: '#7a6440', shoes: '#5a3e26'};
export const NEO_GIRL: PersonLook = {skin: '#c08a62', hair: 'long', hairColor: '#2a1a10', outfit: 'dress', top: '#d0b890', bottom: '#b09064', shoes: '#5a3e26'};
export const SCRIBE: PersonLook = {skin: '#b0764e', hair: 'bald', outfit: 'robe', top: '#e8dcc0', bottom: '#d8c8a0', shoes: '#6a4a2c', accent: '#2a5a8a', beard: true};
export const KING: PersonLook = {skin: '#a86c48', hair: 'short', hairColor: '#1a120c', beard: true, outfit: 'robe', top: '#6a2a5a', bottom: '#4a1a40', shoes: '#3a2a1a', accent: '#f2c14e'};
export const QUEEN: PersonLook = {skin: '#e3b08a', hair: 'long', hairColor: '#7a4a22', outfit: 'dress', top: '#2a5a8a', bottom: '#1e4068', shoes: '#2a2a3a', accent: '#f2c14e'};
export const PRIEST: PersonLook = {skin: '#f0c3a0', hair: 'side', hairColor: '#8a8a8a', old: true, outfit: 'robe', top: '#2a2a34', bottom: '#1e1e28', accent: '#e8e0c8'};
export const MODERN_A: PersonLook = {hair: 'long', hairColor: '#4a2c1c', outfit: 'dress', top: '#f4f0e8', bottom: '#ece6da', skin: '#c98e64', accent: '#e8b4c0'};
export const MODERN_B: PersonLook = {hair: 'side', hairColor: '#2a1a12', outfit: 'suit', top: '#2a3148', accent: '#f2c14e', skin: '#b47a52'};

// ------------------------------------------------------------------ small Ice Age props
/** cowrie-like sea shell */
export const Shell: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; glow?: number}> = ({x, y, s = 1, rot = 0, o = 1, glow = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={70} fill="#ffd89a" opacity={0.25 * glow} />}
    <ellipse rx={40} ry={28} fill="#f1e2c4" stroke={INK} strokeWidth={5} />
    <path d="M -26 0 Q 0 -6 26 0" stroke={INK} strokeWidth={4} fill="none" />
    {[-18, -9, 0, 9, 18].map((dx) => <line key={dx} x1={dx} y1={-4} x2={dx} y2={4} stroke={INK} strokeWidth={2.5} />)}
    <ellipse cx={-10} cy={-14} rx={14} ry={5} fill="#fff" opacity={0.5} />
  </g>
);
/** dried fish bundle (Kael's gift) */
export const FishBundle: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-30, 0, 30].map((dy, i) => <g key={i} transform={`translate(0,${dy}) rotate(${(i - 1) * 8})`}>
      <path d="M -110 0 Q -40 -34 60 0 Q -40 34 -110 0 Z" fill={['#a8a08a', '#b8ae94', '#9a927c'][i]} stroke={INK} strokeWidth={8} />
      <path d="M 60 0 L 100 -28 L 92 0 L 100 28 Z" fill="#9a927c" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><circle cx={-80} cy={-6} r={6} fill={INK} /></g>)}
    <line x1={-20} y1={-70} x2={-20} y2={70} stroke="#6a4a2a" strokeWidth={10} />
  </g>
);
/** tiny prairie vole */
export const Vole: React.FC<{x: number; y: number; s?: number; flip?: boolean; heart?: number}> = ({x, y, s = 1, flip = false, heart = 0}) => {
  const f = useCurrentFrame(); const b = Math.sin(f / 6 + x) * 2;
  return <g transform={`translate(${x},${y + b}) scale(${flip ? -s : s},${s})`}>
    <path d="M 60 0 Q 100 6 110 -4" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-34} rx={74} ry={44} fill="#8a6a4e" stroke={INK} strokeWidth={6} />
    <circle cx={-62} cy={-56} r={32} fill="#8a6a4e" stroke={INK} strokeWidth={6} /><circle cx={-56} cy={-88} r={13} fill="#b08870" stroke={INK} strokeWidth={5} />
    <circle cx={-76} cy={-60} r={5} fill={INK} /><circle cx={-94} cy={-50} r={5} fill="#3a2a2a" />
    {[-40, 30].map((dx) => <ellipse key={dx} cx={dx} cy={4} rx={14} ry={6} fill="#6a4e3a" stroke={INK} strokeWidth={4} />)}
    {heart > 0 && <path transform={`translate(-30,${-140 - heart * 20}) scale(${heart})`} d="M 0 10 C -30 -14 -14 -34 0 -18 C 14 -34 30 -14 0 10 Z" fill="#ff6a8a" stroke={INK} strokeWidth={4} opacity={heart} />}
  </g>;
};
/** simple gorilla silhouette (size comparison) */
export const Gorilla: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#3a3a44'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -120 0 L -110 -150 Q -150 -200 -120 -300 Q -60 -400 40 -380 Q 130 -360 140 -260 L 150 -100 L 130 0 L 70 0 L 60 -110 L -30 -110 L -50 0 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 100 -280 L 170 -170 L 160 -10 L 120 -10 L 120 -150" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={60} cy={-400} r={60} fill={c} stroke={INK} strokeWidth={8} /><ellipse cx={80} cy={-388} rx={36} ry={28} fill="#5a5a66" />
    <circle cx={70} cy={-412} r={5} fill="#eee" /><circle cx={96} cy={-412} r={5} fill="#eee" />
  </g>
);
/** DNA double helix strip */
export const Helix: React.FC<{x: number; y: number; w: number; p?: number; c1?: string; c2?: string}> = ({x, y, w, p = 1, c1 = T.cyan, c2 = '#ff8ab0'}) => {
  const f = useCurrentFrame(); const n = 26;
  return <g>{Array.from({length: n}).map((_, i) => { const t = i / (n - 1); if (t > p) return null; const ph = t * Math.PI * 4 + f / 14; const xx = x + t * w; const a = Math.sin(ph) * 60, b = -a;
    return <g key={i}><line x1={xx} y1={y + a} x2={xx} y2={y + b} stroke="rgba(255,255,255,0.35)" strokeWidth={4} /><circle cx={xx} cy={y + a} r={9} fill={c1} /><circle cx={xx} cy={y + b} r={9} fill={c2} /></g>; })}</g>;
};

// ------------------------------------------------------------------ Neolithic
/** flat-roofed mud-brick house (Çatalhöyük-like): roof entrance ladder, tiny window */
export const MudHouse: React.FC<{x: number; y: number; s?: number; w?: number; h?: number; c?: string; smoke?: boolean; lit?: number; door?: boolean; o?: number; seed?: number}> = ({x, y, s = 1, w = 300, h = 200, c = '#c49a6a', smoke = false, lit = 0, door = true, o = 1, seed = 0}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={8} />
    {Array.from({length: Math.floor(h / 34)}).map((_, r) => Array.from({length: Math.ceil(w / 70)}).map((__, k) => (
      <rect key={r + '-' + k} x={-w / 2 + k * 70 + (r % 2 ? 35 : 0) + 4} y={-h + r * 34 + 6} width={60} height={26} fill="none" stroke={sh(c, 0.78)} strokeWidth={3} opacity={0.55} />)))}
    <rect x={-w / 2 - 10} y={-h - 18} width={w + 20} height={22} fill={sh(c, 0.82)} stroke={INK} strokeWidth={7} />
    {Array.from({length: Math.floor(w / 46)}).map((_, k) => <circle key={k} cx={-w / 2 + 20 + k * 46} cy={-h - 24} r={7} fill="#8a6a40" stroke={INK} strokeWidth={3} />)}
    {door && <rect x={-28} y={-110} width={56} height={110} rx={8} fill={lit > 0 ? `rgba(255,180,90,${0.4 + 0.5 * lit})` : '#3a2616'} stroke={INK} strokeWidth={7} />}
    <rect x={w / 2 - 80} y={-h + 50} width={36} height={30} fill={lit > 0 ? `rgba(255,190,100,${0.3 + 0.6 * lit})` : '#2a1a10'} stroke={INK} strokeWidth={5} />
    <g transform={`translate(${-w / 2 + 50},${-h - 18})`}><line x1={0} y1={0} x2={-14} y2={-90} stroke="#7a5634" strokeWidth={8} /><line x1={30} y1={0} x2={16} y2={-90} stroke="#7a5634" strokeWidth={8} />
      {[0, 1, 2].map((i) => <line key={i} x1={-3 - i * 4} y1={-20 - i * 26} x2={27 - i * 4} y2={-20 - i * 26} stroke="#7a5634" strokeWidth={6} />)}</g>
    {smoke && [0, 1, 2].map((i) => { const t = ((f + i * 40 + seed * 17) % 120) / 120;
      return <circle key={i} cx={w / 2 - 60 + Math.sin(t * 6 + i) * 16 + t * 30} cy={-h - 30 - t * 160} r={14 + t * 26} fill="#d8d0c4" opacity={0.35 * (1 - t)} />; })}
  </g>;
};
/** a row of mud houses (village), deterministic */
export const Village: React.FC<{x0: number; x1: number; y: number; n: number; s?: number; seed?: string; p?: number; lit?: number}> = ({x0, x1, y, n, s = 1, seed = 'v', p = 1, lit = 0}) => (
  <g>{Array.from({length: n}).map((_, i) => { const t = n === 1 ? 0.5 : i / (n - 1); const show = clamp01(p * n - i); if (show <= 0) return null;
    const w = 220 + random(seed + 'w' + i) * 160; const h = 140 + random(seed + 'h' + i) * 90; const c = ['#c49a6a', '#b88c5c', '#cfa676', '#b0845a'][i % 4];
    return <g key={i} opacity={show} transform={`translate(0,${(1 - show) * 30})`}><MudHouse x={x0 + (x1 - x0) * t} y={y + (i % 2) * 14} s={s} w={w} h={h} c={c} smoke={i % 3 === 0} lit={lit} seed={i} /></g>; })}</g>
);
/** wheat field: rows of stalks swaying; grow 0..1, ripe colours at 1 */
export const Field: React.FC<{x: number; y: number; w: number; rows?: number; grow?: number; seed?: string; o?: number}> = ({x, y, w, rows = 4, grow = 1, seed = 'fd', o = 1}) => {
  const f = useCurrentFrame(); const g = clamp01(grow); const c = g < 0.7 ? '#7fa44a' : '#d8b44e';
  return <g opacity={o}>
    <rect x={x} y={y - 8} width={w} height={rows * 26 + 20} fill="#7a5a36" stroke={INK} strokeWidth={5} rx={8} />
    {Array.from({length: rows}).map((_, r) => Array.from({length: Math.floor(w / 26)}).map((__, k) => {
      const bx = x + 14 + k * 26 + (r % 2) * 10; const by = y + r * 26 + 6; const hh = (60 + random(seed + r + 'k' + k) * 30) * g; const sw = Math.sin(f / 22 + k * 0.4 + r) * 6 * g;
      return <g key={r + '-' + k}><path d={`M ${bx} ${by} q ${sw * 0.5} ${-hh * 0.5} ${sw} ${-hh}`} stroke={c} strokeWidth={4} fill="none" />
        {g > 0.6 && <ellipse cx={bx + sw} cy={by - hh - 8} rx={5} ry={13} fill={c} stroke="#8a6a2a" strokeWidth={2} transform={`rotate(${sw * 2} ${bx + sw} ${by - hh - 8})`} />}</g>;
    }))}
  </g>;
};
/** goat (or sheep with wool=true) */
export const Goat: React.FC<{x: number; y: number; s?: number; flip?: boolean; c?: string; wool?: boolean; seed?: number; walk?: number}> = ({x, y, s = 1, flip = false, c = '#d8cbb4', wool = false, seed = 0, walk = 0}) => {
  const f = useCurrentFrame(); const st = walk ? Math.sin((f + seed * 9) / 5) * 10 : 0; const nod = Math.sin((f + seed * 13) / 18) * 4;
  return <g transform={`translate(${x + (walk ? f * walk : 0)},${y}) scale(${flip ? -s : s},${s})`}>
    {[[-50, st], [-24, -st], [36, st], [60, -st]].map(([lx, a], i) => <line key={i} x1={lx} y1={-50} x2={lx + a} y2={0} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}
    {wool ? <g>{Array.from({length: 9}).map((_, i) => <circle key={i} cx={-60 + (i % 5) * 30} cy={-80 - Math.floor(i / 5) * 24} r={26} fill={c} stroke={INK} strokeWidth={5} />)}</g>
      : <ellipse cx={0} cy={-82} rx={86} ry={42} fill={c} stroke={INK} strokeWidth={7} />}
    <path d="M -80 -90 Q -90 -70 -96 -60" stroke={INK} strokeWidth={6} fill="none" />
    <g transform={`rotate(${nod} 70 -100)`}>
      <path d="M 60 -100 L 100 -150 L 140 -120 L 120 -90 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {!wool && <path d="M 100 -150 Q 90 -190 70 -196" stroke="#8a7a5a" strokeWidth={9} fill="none" strokeLinecap="round" />}
      {!wool && <path d="M 130 -100 L 134 -76" stroke={INK} strokeWidth={6} />}
      <circle cx={114} cy={-130} r={5} fill={INK} /><path d="M 96 -144 L 78 -134" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </g>
  </g>;
};
/** long-horned cow (cattle) */
export const Cow: React.FC<{x: number; y: number; s?: number; flip?: boolean; c?: string; spots?: boolean; seed?: number; glow?: number}> = ({x, y, s = 1, flip = false, c = '#a8643a', spots = true, seed = 0, glow = 0}) => {
  const f = useCurrentFrame(); const nod = Math.sin((f + seed * 11) / 20) * 3; const tail = Math.sin((f + seed * 7) / 9) * 12;
  return <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-110} rx={220} ry={140} fill="#f2c14e" opacity={0.22 * glow} />}
    {[-90, -55, 60, 95].map((lx, i) => <rect key={i} x={lx - 10} y={-80} width={20} height={80} fill={sh(c, 0.8)} stroke={INK} strokeWidth={6} />)}
    <rect x={-130} y={-190} width={250} height={120} rx={50} fill={c} stroke={INK} strokeWidth={8} />
    {spots && <><ellipse cx={-50} cy={-150} rx={36} ry={22} fill="#f0e4cc" /><ellipse cx={40} cy={-118} rx={28} ry={18} fill="#f0e4cc" /></>}
    <path d={`M -130 -170 Q -160 -130 ${-150 + tail} -90`} stroke={INK} strokeWidth={7} fill="none" />
    <g transform={`rotate(${nod} 120 -170)`}>
      <rect x={110} y={-210} width={90} height={80} rx={30} fill={c} stroke={INK} strokeWidth={8} />
      <path d="M 120 -206 Q 80 -260 60 -250 M 190 -206 Q 230 -260 250 -250" stroke="#efe4cc" strokeWidth={12} fill="none" strokeLinecap="round" />
      <ellipse cx={182} cy={-150} rx={24} ry={18} fill="#e8b89a" stroke={INK} strokeWidth={5} /><circle cx={150} cy={-182} r={6} fill={INK} />
    </g>
  </g>;
};
/** grinding stone (quern) with rocking hand stone */
export const Quern: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => {
  const f = useCurrentFrame(); const m = Math.sin(f / 7) * 40 * k;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -160 0 Q -170 -50 -120 -60 L 120 -60 Q 170 -50 160 0 Z" fill="#8a8478" stroke={INK} strokeWidth={8} />
    <path d="M -120 -60 Q 0 -40 120 -60" stroke="#5a564e" strokeWidth={6} fill="none" />
    <ellipse cx={m} cy={-78} rx={70} ry={26} fill="#a8a294" stroke={INK} strokeWidth={7} />
    {Array.from({length: 10}).map((_, i) => <circle key={i} cx={-100 + i * 22} cy={-56 + (i % 2) * 4} r={4} fill="#efe6cc" />)}
  </g>;
};
/** strontium tooth (isotope) */
export const Tooth: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#f4efe2', o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -50 -60 Q -60 -110 -20 -110 Q 0 -96 20 -110 Q 60 -110 50 -60 Q 44 -20 34 30 Q 26 60 14 30 L 0 -10 L -14 30 Q -26 60 -34 30 Q -44 -20 -50 -60 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -30 -90 Q -20 -100 -6 -94" stroke="#fff" strokeWidth={5} fill="none" opacity={0.8} />
  </g>
);

// ------------------------------------------------------------------ writing
/** cuneiform wedge */
const Wedge: React.FC<{x: number; y: number; r: number; s?: number; c?: string}> = ({x, y, r, s = 1, c = '#5a4024'}) => (
  <path transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} d="M 0 0 L 16 -6 L 16 6 Z M 16 0 L 34 0" fill={c} stroke={c} strokeWidth={3} strokeLinecap="round" />
);
/** clay tablet. p = how many wedge rows are written (0..1), reed stylus follows the writing when stylus=true */
export const ClayTablet: React.FC<{x: number; y: number; w?: number; h?: number; p?: number; rot?: number; seed?: string; o?: number; stylus?: boolean; c?: string; crack?: boolean; glow?: number}> = ({x, y, w = 420, h = 540, p = 1, rot = 0, seed = 'ct', o = 1, stylus = false, c = '#c49a6a', crack = false, glow = 0}) => {
  const rows = Math.floor((h - 60) / 34); const per = Math.floor((w - 60) / 30); const total = rows * per; const shown = Math.floor(total * clamp01(p));
  const lastR = Math.floor(shown / per), lastK = shown % per;
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    {glow > 0 && <rect x={-w / 2 - 40} y={-h / 2 - 40} width={w + 80} height={h + 80} rx={70} fill="#ffd89a" opacity={0.18 * glow} />}
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={44} fill="rgba(0,0,0,0.35)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={44} fill={c} stroke={INK} strokeWidth={8} />
    <rect x={-w / 2 + 14} y={-h / 2 + 12} width={w - 28} height={h * 0.18} rx={30} fill="#fff" opacity={0.08} />
    {Array.from({length: rows}).map((_, r) => <line key={'l' + r} x1={-w / 2 + 24} y1={-h / 2 + 46 + r * 34 + 14} x2={w / 2 - 24} y2={-h / 2 + 46 + r * 34 + 14} stroke={sh(c, 0.82)} strokeWidth={2} />)}
    {Array.from({length: shown}).map((_, i) => { const r = Math.floor(i / per), k = i % per; const rr = random(seed + i);
      return <Wedge key={i} x={-w / 2 + 32 + k * 30} y={-h / 2 + 46 + r * 34} r={rr < 0.6 ? 0 : rr < 0.8 ? 90 : 45} s={0.75 + random(seed + 's' + i) * 0.3} c={sh(c, 0.5)} />; })}
    {crack && <path d={`M ${w / 2 - 40} ${-h / 2} L ${w / 2 - 80} ${-h / 2 + 90} L ${w / 2 - 50} ${-h / 2 + 150} L ${w / 2 - 110} ${-h / 2 + 260}`} stroke={INK} strokeWidth={4} fill="none" />}
    {stylus && p < 1 && <g transform={`translate(${-w / 2 + 40 + lastK * 30},${-h / 2 + 40 + lastR * 34}) rotate(-35)`}>
      <rect x={-6} y={-200} width={14} height={200} rx={6} fill="#c9b46a" stroke={INK} strokeWidth={5} /><path d="M -6 0 L 8 0 L 1 18 Z" fill="#8a7a3a" stroke={INK} strokeWidth={4} /></g>}
  </g>;
};
/** Hammurabi-style stele: black basalt, relief panel on top, carved rows */
export const Stele: React.FC<{x: number; y: number; s?: number; p?: number; hiRow?: number; o?: number}> = ({x, y, s = 1, p = 1, hiRow = -1, o = 1}) => {
  const rows = 22; const shown = Math.floor(rows * clamp01(p));
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -170 0 L -150 -760 Q 0 -860 150 -760 L 170 0 Z" fill="#2a2c34" stroke={INK} strokeWidth={10} />
    <path d="M -150 -760 Q 0 -860 150 -760 L 150 -560 L -150 -560 Z" fill="#363944" stroke={INK} strokeWidth={6} />
    {/* relief: seated god handing a rod and ring to a standing king */}
    <g fill="#4a4e5a" stroke="#1a1c22" strokeWidth={5}>
      <circle cx={-60} cy={-700} r={24} /><rect x={-80} y={-676} width={40} height={100} rx={10} />
      <circle cx={60} cy={-710} r={26} /><path d="M 30 -686 L 96 -686 L 110 -580 L 20 -580 Z" /><rect x={20} y={-640} width={90} height={14} />
      <circle cx={-6} cy={-660} r={14} fill="none" strokeWidth={6} /><line x1={-6} y1={-646} x2={-6} y2={-600} strokeWidth={6} />
    </g>
    {Array.from({length: rows}).map((_, r) => { const yy = -530 + r * 24; const hi = r === hiRow; if (r >= shown) return null;
      return <g key={r}>{hi && <rect x={-160} y={yy - 12} width={320} height={24} fill="#f2c14e" opacity={0.35} />}
        {Array.from({length: 11}).map((__, k) => <path key={k} d={`M ${-130 + k * 26} ${yy} l 10 -5 l 0 10 z`} fill={hi ? '#f2c14e' : '#6a6e7a'} />)}</g>; })}
  </g>;
};
/** silver weight (mina) */
export const Silver: React.FC<{x: number; y: number; s?: number; label?: string; o?: number}> = ({x, y, s = 1, label = '1 MINA', o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -110 0 L -80 -80 L 80 -80 L 110 0 Z" fill="#c8ccd6" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -80 -80 L 80 -80 L 60 -100 L -60 -100 Z" fill="#e8ecf4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text x={0} y={-28} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#3a3e48">{label}</text>
  </g>
);
/** ziggurat / Mesopotamian city skyline */
export const Ziggurat: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#c9a272'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <rect key={i} x={-300 + i * 80} y={-110 - i * 110} width={600 - i * 160} height={112} fill={sh(c, 1 - i * 0.06)} stroke={INK} strokeWidth={8} />)}
    <rect x={-30} y={-330} width={60} height={330} fill={sh(c, 0.82)} stroke={INK} strokeWidth={6} />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-30} y1={-20 - i * 40} x2={30} y2={-20 - i * 40} stroke={INK} strokeWidth={4} />)}
    <rect x={-60} y={-400} width={120} height={70} fill={sh(c, 0.9)} stroke={INK} strokeWidth={7} />
  </g>
);

// ------------------------------------------------------------------ kingdoms, church, modern
export const Castle: React.FC<{x: number; y: number; s?: number; c?: string; flag?: string; o?: number}> = ({x, y, s = 1, c = '#9a9aa8', flag = '#c94a4a', o = 1}) => {
  const f = useCurrentFrame(); const wv = Math.sin(f / 6 + x) * 8;
  const tower = (tx: number, h: number) => <g key={tx}>
    <rect x={tx - 50} y={-h} width={100} height={h} fill={c} stroke={INK} strokeWidth={8} />
    {[0, 1, 2].map((i) => <rect key={i} x={tx - 50 + i * 38} y={-h - 26} width={24} height={28} fill={c} stroke={INK} strokeWidth={6} />)}
    <rect x={tx - 10} y={-h + 50} width={20} height={34} rx={10} fill="#2a2a34" />
  </g>;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-170} y={-220} width={340} height={220} fill={sh(c, 0.92)} stroke={INK} strokeWidth={8} />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={-170 + i * 50} y={-246} width={28} height={28} fill={sh(c, 0.92)} stroke={INK} strokeWidth={6} />)}
    <path d="M -50 0 L -50 -110 Q 0 -160 50 -110 L 50 0 Z" fill="#3a2a1e" stroke={INK} strokeWidth={7} />
    {tower(-190, 330)}{tower(190, 330)}{tower(0, 420)}
    <line x1={0} y1={-446} x2={0} y2={-560} stroke={INK} strokeWidth={7} />
    <path d={`M 0 -560 Q 50 ${-548 + wv} 100 -540 Q 50 ${-528 - wv} 0 -510 Z`} fill={flag} stroke={INK} strokeWidth={5} />
  </g>;
};
export const Crown: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -70 0 L -80 -70 L -40 -36 L 0 -86 L 40 -36 L 80 -70 L 70 0 Z" fill="#f2c14e" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {[-80, 0, 80].map((cx, i) => <circle key={i} cx={cx} cy={[-70, -86, -70][i]} r={10} fill="#e85a5a" stroke={INK} strokeWidth={4} />)}
    <rect x={-70} y={-14} width={140} height={14} fill="#e0a83a" stroke={INK} strokeWidth={5} />
  </g>
);
export const Church: React.FC<{x: number; y: number; s?: number; o?: number; lit?: number}> = ({x, y, s = 1, o = 1, lit = 0.6}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-200} y={-260} width={400} height={260} fill="#bdb4a2" stroke={INK} strokeWidth={8} />
    <path d="M -220 -260 L 0 -420 L 220 -260 Z" fill="#6a4a3a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={150} y={-560} width={110} height={560} fill="#c8c0ae" stroke={INK} strokeWidth={8} />
    <path d="M 140 -560 L 205 -700 L 270 -560 Z" fill="#6a4a3a" stroke={INK} strokeWidth={8} />
    <line x1={205} y1={-700} x2={205} y2={-770} stroke={INK} strokeWidth={8} /><line x1={180} y1={-745} x2={230} y2={-745} stroke={INK} strokeWidth={8} />
    <path d="M -40 0 L -40 -120 Q 0 -170 40 -120 L 40 0 Z" fill="#4a2e1e" stroke={INK} strokeWidth={7} />
    {[-130, 100].map((wx) => <path key={wx} d={`M ${wx - 26} -110 L ${wx - 26} -180 Q ${wx} -220 ${wx + 26} -180 L ${wx + 26} -110 Z`} fill={`rgba(255,200,110,${0.25 + 0.6 * lit})`} stroke={INK} strokeWidth={6} />)}
    <circle cx={205} cy={-470} r={30} fill={`rgba(255,220,150,${0.3 + 0.5 * lit})`} stroke={INK} strokeWidth={6} />
  </g>
);
/** register book / ledger (open) */
export const Register: React.FC<{x: number; y: number; s?: number; p?: number; o?: number; title?: string}> = ({x, y, s = 1, p = 1, o = 1, title = 'REGISTER OF MARRIAGES'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -320 -10 L -300 -300 Q -150 -320 0 -290 Q 150 -320 300 -300 L 320 -10 Q 160 -30 0 0 Q -160 -30 -320 -10 Z" fill="#f2e8d2" stroke={INK} strokeWidth={8} />
    <line x1={0} y1={-290} x2={0} y2={0} stroke={INK} strokeWidth={5} />
    <text x={-150} y={-252} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={17} fill="#6a3a2a" letterSpacing={2}>{title}</text>
    {Array.from({length: 8}).map((_, i) => { const t = clamp01(p * 8 - i); return <g key={i} opacity={t}>
      <path d={`M -270 ${-215 + i * 26} q 40 -8 80 0 t 80 0 t 70 0`} stroke="#3a3a5a" strokeWidth={3} fill="none" />
      <path d={`M 30 ${-235 + i * 30} q 40 -8 80 0 t 80 0 t 70 0`} stroke="#3a3a5a" strokeWidth={3} fill="none" /></g>; })}
  </g>
);
/** modern city skyline with lit windows */
export const City: React.FC<{y: number; o?: number; seed?: string; lit?: number; c?: string}> = ({y, o = 1, seed = 'cy', lit = 0.7, c = '#2a3450'}) => (
  <g opacity={o}>{Array.from({length: 16}).map((_, i) => { const w = 90 + random(seed + 'w' + i) * 70; const h = 220 + random(seed + 'h' + i) * 420; const x = i * 125 - 40;
    return <g key={i}><rect x={x} y={y - h} width={w} height={h} fill={i % 2 ? c : sh(c, 1.18)} stroke={INK} strokeWidth={5} />
      {Array.from({length: Math.floor(h / 40)}).map((_, r) => Array.from({length: Math.floor(w / 30)}).map((__, k) => random(seed + i + 'x' + r + 'y' + k) < lit ?
        <rect key={r + '-' + k} x={x + 10 + k * 30} y={y - h + 16 + r * 40} width={14} height={18} fill="#ffd98a" opacity={0.75} /> : null))}</g>; })}</g>
);
/** wedding arch with flowers */
export const WeddingArch: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -220 0 L -220 -360 Q 0 -560 220 -360 L 220 0" fill="none" stroke="#f4efe6" strokeWidth={28} />
    <path d="M -220 0 L -220 -360 Q 0 -560 220 -360 L 220 0" fill="none" stroke={INK} strokeWidth={4} opacity={0.4} />
    {Array.from({length: 18}).map((_, i) => { const t = i / 17; const a = Math.PI * t; const px = -Math.cos(a) * 220; const py = -360 - Math.sin(a) * 120 + (t < 0.1 || t > 0.9 ? 0 : 0);
      const b = 1 + 0.08 * Math.sin(f / 10 + i); return <circle key={i} cx={px} cy={py} r={20 * b} fill={['#f4b4c4', '#ffffff', '#f2d27a'][i % 3]} stroke={INK} strokeWidth={4} />; })}
    {[-220, 220].map((px) => Array.from({length: 5}).map((_, i) => <circle key={px + '-' + i} cx={px} cy={-60 - i * 60} r={16} fill={i % 2 ? '#f4b4c4' : '#ffffff'} stroke={INK} strokeWidth={4} />))}
  </g>;
};
/** phone showing a dating app (hearts float up) */
export const AppPhone: React.FC<{x: number; y: number; s?: number; o?: number; swipe?: number}> = ({x, y, s = 1, o = 1, swipe = 0}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-300} width={300} height={600} rx={40} fill="#14161e" stroke={INK} strokeWidth={8} />
    <rect x={-130} y={-270} width={260} height={540} rx={24} fill="#2a2440" />
    <g transform={`translate(${swipe * 260},${0}) rotate(${swipe * 18})`}>
      <rect x={-110} y={-230} width={220} height={320} rx={20} fill="#f0d8c4" stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-120} r={56} fill="#c98e64" stroke={INK} strokeWidth={5} /><path d="M -80 60 Q 0 -40 80 60 Z" fill="#5f8ac8" stroke={INK} strokeWidth={5} />
    </g>
    <circle cx={-60} cy={180} r={36} fill="#3a3450" stroke="#ff6a7a" strokeWidth={5} /><path d="M -74 166 L -46 194 M -46 166 L -74 194" stroke="#ff6a7a" strokeWidth={6} />
    <circle cx={60} cy={180} r={36} fill="#3a3450" stroke="#6fe0a0" strokeWidth={5} />
    <path d="M 60 196 C 36 178 44 160 60 172 C 76 160 84 178 60 196 Z" fill="#ff6a8a" />
    {[0, 1, 2].map((i) => { const t = ((f + i * 25) % 75) / 75; return <path key={i} transform={`translate(${60 + Math.sin(t * 6 + i) * 30},${150 - t * 300}) scale(${0.8 + t})`} d="M 0 10 C -20 -6 -10 -22 0 -12 C 10 -22 20 -6 0 10 Z" fill="#ff6a8a" opacity={1 - t} />; })}
  </g>;
};
/** small factory with chimney smoke */
export const Factory: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -260 0 L -260 -160 L -170 -220 L -170 -160 L -80 -220 L -80 -160 L 10 -220 L 10 -160 L 100 -220 L 100 0 Z" fill="#7a5a4e" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={140} y={-380} width={60} height={380} fill="#8a5a4a" stroke={INK} strokeWidth={8} />
    {Array.from({length: 4}).map((_, i) => <rect key={i} x={-230 + i * 80} y={-120} width={44} height={50} fill="#ffd98a" opacity={0.7} stroke={INK} strokeWidth={4} />)}
    {[0, 1, 2, 3].map((i) => { const t = ((f + i * 30) % 120) / 120; return <circle key={i} cx={170 + t * 80} cy={-400 - t * 180} r={22 + t * 40} fill="#8a8a92" opacity={0.45 * (1 - t)} />; })}
  </g>;
};
/** Mosuo-style wooden courtyard house by a lake */
export const WoodHouse: React.FC<{x: number; y: number; s?: number; lit?: number}> = ({x, y, s = 1, lit = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-260} y={-220} width={520} height={220} fill="#8a5a34" stroke={INK} strokeWidth={8} />
    {Array.from({length: 10}).map((_, i) => <line key={i} x1={-260} y1={-200 + i * 20} x2={260} y2={-200 + i * 20} stroke="#6a4224" strokeWidth={4} />)}
    <path d="M -300 -220 Q -150 -250 0 -320 Q 150 -250 300 -220 Z" fill="#4a3a36" stroke={INK} strokeWidth={8} />
    <rect x={-40} y={-130} width={80} height={130} fill={lit > 0 ? `rgba(255,180,90,${0.4 + 0.5 * lit})` : '#3a2414'} stroke={INK} strokeWidth={6} />
    {[-170, 170].map((wx) => <rect key={wx} x={wx - 34} y={-170} width={68} height={50} fill={lit > 0 ? `rgba(255,190,100,${0.3 + 0.6 * lit})` : '#2a1a10'} stroke={INK} strokeWidth={5} />)}
  </g>
);
/** simple heart */
export const Heart: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; crack?: number}> = ({x, y, s = 1, c = '#ff6a8a', o = 1, crack = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M 0 60 C -110 -10 -70 -110 0 -50 C 70 -110 110 -10 0 60 Z" fill={c} stroke={INK} strokeWidth={7} />
    {crack > 0 && <path d={`M 0 -50 L -14 -10 L 10 10 L -6 ${-10 + 70 * crack}`} stroke={INK} strokeWidth={6} fill="none" />}
    <ellipse cx={-36} cy={-40} rx={14} ry={8} fill="#fff" opacity={0.5} transform="rotate(-30 -36 -40)" />
  </g>
);
/** horizontal timeline track with labelled ticks; p = playhead 0..1 */
export const TimeTrack: React.FC<{x: number; y: number; w: number; ticks: {t: number; label: string; c?: string}[]; p: number; o?: number}> = ({x, y, w, ticks, p, o = 1}) => (
  <g opacity={o}>
    <line x1={x} y1={y} x2={x + w} y2={y} stroke="rgba(243,228,196,0.3)" strokeWidth={6} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + w * clamp01(p)} y2={y} stroke={T.gold} strokeWidth={6} strokeLinecap="round" />
    {ticks.map((k, i) => { const on = p >= k.t - 0.001; return <g key={i} opacity={on ? 1 : 0.35}>
      <circle cx={x + w * k.t} cy={y} r={on ? 12 : 8} fill={k.c ?? T.gold} stroke={INK} strokeWidth={4} />
      <text x={x + w * k.t} y={y + (i % 2 ? 56 : -30)} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill="#f3e4c4">{k.label}</text></g>; })}
    <circle cx={x + w * clamp01(p)} cy={y} r={18} fill="#fff" opacity={0.9} />
  </g>
);

export {T, F, ramp, easeOut, clamp01};
export const _unused = AbsoluteFill;
