// fin09-christmas kit: timing by line id, Finnomics cast (Christmas looks) as rig2 characters with hats, Jingles the elf accountant,
// Mr. Swipe in a Santa suit, snowy sets, chunk captions, FINNOMICS badge. Every speaker is on screen while speaking (talk → mouth).
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, Look2, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA'; // extra poses
import L9 from './fin09_lines.json';
import L1 from './fin09s1_lines.json';
import L2 from './fin09s2_lines.json';

export type Line = {id: string; who: string; t: number; t2: number; text: string};
const MAIN = L9 as {duration: number; lines: Line[]};
export const LINES = MAIN.lines;
const IDX: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
export const T = (id: string, frac = 0) => { const l = IDX[id]; if (!l) throw new Error('no line ' + id); return l.t + (l.t2 - l.t) * frac; };
export const T2 = (id: string) => IDX[id].t2;
export const W = (id: string, word: string) => { const l = IDX[id]; const k = l.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? l.t : l.t + (l.t2 - l.t) * (k / l.text.length); };
export const END = MAIN.duration + 0.6;
export const SHORT1 = L1 as {duration: number; lines: Line[]};
export const SHORT2 = L2 as {duration: number; lines: Line[]};
export const mkT = (lines: Line[]) => { const m = Object.fromEntries(lines.map((l) => [l.id, l])); return {T: (id: string, fr = 0) => m[id].t + (m[id].t2 - m[id].t) * fr, T2: (id: string) => m[id].t2}; };
export const useTalk = (lines: Line[], who: string) => { const {s, f} = useSec(); const on = lines.some((l) => l.who === who && s >= l.t && s <= l.t2); return on ? 0.35 + 0.65 * Math.abs(Math.sin(f * 0.9)) : 0; };

export const C = S.accent;
export const INK = S.ink;
export const RED = '#e8333a', GREEN = '#2fae5f', GOLD = '#ffcf3a', SNOW = '#f4f8ff';

// ---------- looks ----------
export const FINN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#d8343c', '#8e1c22', '#ff7a7e'], print: GOLD, brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
export const TYLER: Look2 = {hair: 'swoop', hairColor: '#6b4a2a', hairLight: '#a87a4a', hoodie: ['#2f9a5a', '#1b5e37', '#6fd394'], print: RED, brow: '#6b4a2a', skin: ['#ffd9b0', '#efb888', '#c4804f']};
export const RUTH: Look2 = {hair: 'bob', hairColor: '#e8e8ee', hairLight: '#ffffff', glasses: 'round', hoodie: ['#7b4fc4', '#4a2a82', '#b394ef'], outfit: 'tshirt', brow: '#b8b8c2', wrinkles: true, earrings: GOLD, skin: ['#ffe2c8', '#f0c29c', '#c9906a']};
export const JINGLES: Look2 = {hair: 'side', hairColor: '#d8642a', hairLight: '#ff9a5a', glasses: 'rect', hoodie: ['#1f8a4a', '#125a2e', '#5fd08a'], outfit: 'jacket', shirt: '#f4e2b8', tie: RED, brow: '#b0481a', skin: ['#ffe0c4', '#f3bf96', '#c98a5e']};

// ---------- hats (drawn in head space, R = head radius) ----------
export const santaHat = (R: number) => <g stroke={INK} strokeWidth={R * 0.06} strokeLinejoin="round">
  <path d={`M${-R * 0.92},${-R * 0.55} Q${-R * 0.2},${-R * 1.9} ${R * 0.9},${-R * 1.25} Q${R * 1.3},${-R * 0.9} ${R * 1.25},${-R * 0.45} Q${R * 0.6},${-R * 1.25} ${R * 0.9},${-R * 0.5}Z`} fill={RED} />
  <rect x={-R * 1.02} y={-R * 0.72} width={R * 2.04} height={R * 0.34} rx={R * 0.17} fill={SNOW} />
  <circle cx={R * 1.25} cy={-R * 0.4} r={R * 0.2} fill={SNOW} />
</g>;
export const elfHat = (R: number) => <g stroke={INK} strokeWidth={R * 0.06} strokeLinejoin="round">
  <path d={`M${-R * 0.9},${-R * 0.6} Q${-R * 0.1},${-R * 2.3} ${R * 1.5},${-R * 1.7} Q${R * 0.5},${-R * 1.5} ${R * 0.9},${-R * 0.6}Z`} fill="#1f8a4a" />
  <rect x={-R * 1.0} y={-R * 0.76} width={R * 2.0} height={R * 0.3} rx={R * 0.1} fill={RED} />
  <circle cx={R * 1.5} cy={-R * 1.7} r={R * 0.15} fill={GOLD} />
  {[-1, 1].map((sd) => <path key={sd} d={`M${sd * R * 0.95},${-R * 0.1} L${sd * R * 1.45},${-R * 0.55} L${sd * R * 1.02},${R * 0.22}Z`} fill="#f3bf96" />)}
</g>;
export const beanie = (c: string) => (R: number) => <g stroke={INK} strokeWidth={R * 0.06}>
  <path d={`M${-R * 0.98},${-R * 0.42} Q${-R * 0.9},${-R * 1.3} 0,${-R * 1.3} Q${R * 0.9},${-R * 1.3} ${R * 0.98},${-R * 0.42}Z`} fill={c} />
  <rect x={-R * 1.04} y={-R * 0.6} width={R * 2.08} height={R * 0.3} rx={R * 0.12} fill={SNOW} /><circle cy={-R * 1.36} r={R * 0.2} fill={SNOW} />
</g>;

// ---------- character wrapper (talk wired in) ----------
type PK = {t: number; p: string; stiff?: number}[];
export const Who: React.FC<{id: string; x: number; y: number; R?: number; L: Look2; poses: PK; exprs: {t: number; e: any}[]; who: string; lines?: Line[]; clipY?: number; prop?: React.ReactNode; sweat?: boolean; hat?: (R: number) => React.ReactNode; rim?: string}> =
  ({id, x, y, R = 96, L, poses, exprs, who, lines = LINES, clipY, prop, sweat, hat, rim}) => {
    const {pose, impact} = usePose2(poses); const expr = useExpr2(exprs); const talk = useTalk(lines, who);
    return <Character id={id} x={x} y={y} R={R} L={L} pose={pose} impact={impact} expr={expr} talk={talk} clipY={clipY} prop={prop} sweat={sweat} hat={hat} rim={rim} />;
  };

// ---------- Mr. Swipe (gold credit card) in a Santa suit ----------
export const Swipe: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'sly' | 'sad' | 'shock'}> = ({x, y, s = 1, talk = 0, mood = 'sly'}) => {
  const {f} = useSec(); const bob = Math.sin(f / 9) * 6; const blink = f % 97 < 4;
  return <g transform={`translate(${x} ${y + bob}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={250} rx={130} ry={14} fill="rgba(0,0,0,0.3)" stroke="none" />
    <path d="M -50 100 L -60 240 M 50 100 L 60 240" strokeWidth={12} strokeLinecap="round" />
    <ellipse cx={-64} cy={244} rx={30} ry={12} fill={INK} /><ellipse cx={64} cy={244} rx={30} ry={12} fill={INK} />
    <rect x={-170} y={-110} width={340} height={220} rx={26} fill="#f3b73c" />
    <rect x={-140} y={-60} width={60} height={46} rx={8} fill="#d8a42a" />
    <text x={0} y={88} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#7a5a10" stroke="none">4000 1234 5678 9010</text>
    {[-36, 36].map((ex) => <g key={ex}><ellipse cx={ex} cy={-28} rx={20} ry={blink ? 3 : mood === 'shock' ? 26 : 20} fill="#fff" />{!blink && <circle cx={ex + 4} cy={-26} r={9} fill={INK} />}<path d={mood === 'sad' ? `M ${ex - 22} -58 L ${ex + 18} ${ex < 0 ? -50 : -62}` : `M ${ex - 22} ${ex < 0 ? -54 : -64} L ${ex + 18} ${ex < 0 ? -64 : -54}`} strokeWidth={6} /></g>)}
    <path d="M -60 14 Q -30 0 0 12 Q 30 0 60 14 Q 30 30 0 20 Q -30 30 -60 14 Z" fill="#5a3a1a" />
    {mood === 'sad' ? <path d="M -30 56 Q 0 38 30 56" fill="none" strokeWidth={6} /> : <path d={`M -32 38 Q 0 ${50 + talk * 34} 32 38 Z`} fill="#5a1e1a" />}
    <path d={`M -170 0 Q -230 ${-10 + Math.sin(f / 7) * 20} -240 -60`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={-240} cy={-60} r={22} fill="#fff" />
    <path d={`M 170 0 Q 230 ${-20 + Math.cos(f / 8) * 20} 240 -70`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={240} cy={-70} r={22} fill="#fff" />
    <g transform="translate(0 -100)"><path d="M -110 0 Q -20 -170 120 -110 Q 170 -80 160 -30 Q 90 -100 110 0Z" fill={RED} /><rect x={-130} y={-22} width={260} height={40} rx={20} fill={SNOW} /><circle cx={160} cy={-24} r={24} fill={SNOW} /></g>
  </g>;
};

// ---------- moth in a Santa hat (piggy bank gag) ----------
export const Moth: React.FC<{x: number; y: number; s?: number; crumb?: boolean}> = ({x, y, s = 1, crumb = true}) => { const {s: sec} = useSec(); const fl = Math.abs(Math.sin(sec * 22));
  return <g transform={`translate(${x} ${y + Math.sin(sec * 3) * 8}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <ellipse cx={-16} cy={-8} rx={24} ry={16 * fl + 4} fill="#c9bfae" /><ellipse cx={16} cy={-8} rx={24} ry={16 * fl + 4} fill="#ddd3c2" /><ellipse rx={9} ry={20} fill="#8d8273" />
    <circle cx={-3} cy={-14} r={2.5} fill={INK} /><circle cx={4} cy={-14} r={2.5} fill={INK} />
    <path d="M -10 -20 Q 0 -46 18 -38 L 10 -20Z" fill={RED} /><circle cx={18} cy={-38} r={4} fill="#fff" />
    {crumb && <circle cx={0} cy={26} r={6} fill="#c08a4a" />}
  </g>; };

// ---------- piggy bank ----------
export const Piggy: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
  <ellipse rx={120} ry={90} fill="#ff9ec0" /><circle cx={110} cy={-10} r={36} fill="#ffb3cf" /><circle cx={104} cy={-14} r={5} fill={INK} /><circle cx={118} cy={-14} r={5} fill={INK} />
  <rect x={-24} y={-96} width={48} height={10} rx={4} fill={INK} /><path d="M -80 70 L -80 110 M 60 70 L 60 110" strokeWidth={16} strokeLinecap="round" /><circle cx={60} cy={-40} r={8} fill={INK} />
</g>;

// ---------- snowfall ----------
export const Snow: React.FC<{n?: number; w?: number; h?: number; seed?: number; speed?: number; o?: number}> = ({n = 90, w = 1920, h = 1080, seed = 1, speed = 1, o = 0.9}) => { const {s} = useSec();
  return <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>{Array.from({length: n}, (_, i) => { const r = ((i * 9301 + seed * 49297) % 233280) / 233280; const r2 = ((i * 4253 + seed * 1931) % 1000) / 1000;
    const sz = 2 + r2 * 6; const y = ((r * h + s * (40 + sz * 18) * speed) % (h + 40)) - 20; const x = (r2 * w + Math.sin(s * 0.8 + i) * 30 + w) % w;
    return <circle key={i} cx={x} cy={y} r={sz} fill="#fff" opacity={o * (0.5 + r2 * 0.5)} />; })}</svg>; };

// ---------- string lights ----------
export const Lights: React.FC<{x1: number; x2: number; y: number; sag?: number; n?: number; on?: number}> = ({x1, x2, y, sag = 40, n = 18, on = 1}) => { const {s} = useSec(); const cols = [RED, GOLD, '#3fd0ff', GREEN, '#ff7ad9'];
  return <g><path d={`M${x1},${y} Q${(x1 + x2) / 2},${y + sag * 2} ${x2},${y}`} stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({length: n}, (_, i) => { const p = (i + 0.5) / n; const x = x1 + (x2 - x1) * p; const yy = (1 - p) * (1 - p) * y + 2 * (1 - p) * p * (y + sag * 2) + p * p * y; const lit = i / n < on && ((i + Math.floor(s * 2)) % 5 !== 0);
      const c = cols[i % 5]; return <g key={i}><ellipse cx={x} cy={yy + 12} rx={7} ry={11} fill={lit ? c : '#444'} stroke={INK} strokeWidth={3} style={lit ? {filter: `drop-shadow(0 0 8px ${c})`} : undefined} /></g>; })}</g>; };

// ---------- gift box ----------
export const Gift: React.FC<{x: number; y: number; w?: number; c?: string; r?: string; tilt?: number}> = ({x, y, w = 120, c = RED, r = GOLD, tilt = 0}) => <g transform={`translate(${x} ${y}) rotate(${tilt})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
  <rect x={-w / 2} y={-w * 0.8} width={w} height={w * 0.8} rx={6} fill={c} /><rect x={-w * 0.56} y={-w * 0.98} width={w * 1.12} height={w * 0.22} rx={5} fill={c} />
  <rect x={-w * 0.08} y={-w * 0.98} width={w * 0.16} height={w * 0.98} fill={r} /><path d={`M0,${-w * 0.98} q${-w * 0.4},${-w * 0.36} ${-w * 0.3},0Z M0,${-w * 0.98} q${w * 0.4},${-w * 0.36} ${w * 0.3},0Z`} fill={r} />
</g>;

// ---------- chunk captions ----------
const WHO_COL: Record<string, string> = {finn: '#ffffff', tyler: '#a8f0b8', ruth: '#d9c2ff', jingles: '#9fffc8', swipe: '#ffd84a'};
export const Captions: React.FC<{lines: Line[]; y?: number; size?: number; per?: number; w?: number}> = ({lines, y = 960, size = 54, per = 4, w = 1920}) => {
  const {s} = useSec(); const p = lines.find((q) => s >= q.t - 0.05 && s <= q.t2 + 0.1); if (!p) return null;
  const words = p.text.split(/\s+/).filter(Boolean); const lens = words.map((x) => x.length + 2); const tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0; const st = lens.map((l) => { const v = p.t + (p.t2 - p.t) * (acc / tot); acc += l; return v; });
  let cur = 0; for (let i = 0; i < words.length; i++) if (s >= st[i]) cur = i;
  const ch = Math.floor(cur / per); const ws = words.slice(ch * per, ch * per + per);
  return <div style={{position: 'absolute', left: 0, width: w, top: y, textAlign: 'center', transform: `scale(${interpolate(s, [st[ch * per], st[ch * per] + 0.1], [0.88, 1], clamp)})`}}>
    {ws.map((x, i) => <span key={i} style={{display: 'inline-block', margin: `0 ${size * 0.18}px`, fontFamily: S.bold, fontWeight: 900, fontSize: size, color: ch * per + i === cur ? C.gold : WHO_COL[p.who] ?? '#fff', WebkitTextStroke: `${size * 0.14}px #000`, paintOrder: 'stroke fill', textShadow: '0 5px 0 #000'}}>{x.toUpperCase()}</span>)}
  </div>;
};
export const Badge: React.FC<{x?: number; y?: number; t?: number}> = ({x = 40, y = 30, t = 0}) => { const {s} = useSec();
  return <div style={{position: 'absolute', left: x, top: y, padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 24, color: '#17110d', opacity: prog(s, t, 0.3) * 0.92}}>FINNOMICS</div>; };

/** chapter chip top-left (names each chapter) */
export const Chip: React.FC<{text: string; t: number; color?: string}> = ({text, t, color = GOLD}) => { const {s} = useSec();
  return <div style={{position: 'absolute', left: 40, top: 30, padding: '8px 20px', background: 'rgba(10,10,14,0.82)', borderLeft: `8px solid ${color}`, borderRadius: 8, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: '#fff', letterSpacing: 1, transform: `translateX(${interpolate(prog(s, t, 0.35), [0, 1], [-420, 0])}px)`}}>{text}</div>; };

/** big stat card (glass) */
export const Card: React.FC<{x: number; y: number; w?: number; t: number; t2?: number; title?: string; color?: string; children: React.ReactNode; size?: number}> = ({x, y, w = 760, t, t2 = 1e9, title, color = GOLD, children, size = 48}) => { const {s} = useSec(); if (s < t || s > t2) return null;
  const p = prog(s, t, 0.35); return <div style={{position: 'absolute', left: x, top: y, width: w, padding: '22px 32px', background: 'rgba(12,10,18,0.86)', border: `5px solid ${color}`, borderRadius: 22, boxShadow: `0 0 40px ${color}55`, fontFamily: S.hand, fontWeight: 700, fontSize: size, color: '#fff', lineHeight: 1.35, opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + 0.1 * p})`}}>
    {title && <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: size * 0.72, color, letterSpacing: 1, marginBottom: 6}}>{title}</div>}{children}</div>; };

/** camera keys that HOLD on each framing and move in the 0.5 s before the next key (so a speaker never drifts out mid-line) */
export const hold = <T extends {t: number}>(keys: T[], move = 0.5): T[] => { const o: T[] = [];
  keys.forEach((k, i) => { if (i > 0) { const p = keys[i - 1]; const h = k.t - move; if (h > p.t + 0.05) o.push({...p, t: h}); } o.push(k); }); return o; };
