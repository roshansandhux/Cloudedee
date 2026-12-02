// fin13-tariffs kit (from fin12): smooth lip-sync, Finnomics cast, Tag the tariff tag (new), Officer Carla (new, fictional US Customs officer),
// port/ship/container/robot/washer props, chapter cards, cards, signs. No captions. Fictional characters only.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, Look2, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA'; // extra poses
import L13 from './fin13_lines.json';
import E13 from './fin13_env.json';
import L1 from './fin13s1_lines.json';
import E1 from './fin13s1_env.json';
import L2 from './fin13s2_lines.json';
import E2 from './fin13s2_env.json';

export type Line = {id: string; who: string; t: number; t2: number; text: string};
export type Track = {duration: number; lines: Line[]; env: number[]};
const mk = (l: any, e: any): Track => ({duration: l.duration, lines: l.lines, env: e.v});
export const MAIN = mk(L13, E13), SHORT1 = mk(L1, E1), SHORT2 = mk(L2, E2);
export const LINES = MAIN.lines;
const IDX: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
export const T = (id: string, frac = 0) => { const l = IDX[id]; if (!l) throw new Error('no line ' + id); return l.t + (l.t2 - l.t) * frac; };
export const T2 = (id: string) => IDX[id].t2;
export const W = (id: string, word: string) => { const l = IDX[id]; const k = l.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? l.t : l.t + (l.t2 - l.t) * (k / l.text.length); };
export const END = MAIN.duration + 0.6;
export const mkT = (lines: Line[]) => { const m = Object.fromEntries(lines.map((l) => [l.id, l])); return {T: (id: string, fr = 0) => m[id].t + (m[id].t2 - m[id].t) * fr, T2: (id: string) => m[id].t2}; };

/** smooth lip-sync: mouth opening follows the real loudness of the voice (envelope sampled at 30 fps, attack/release smoothed in assemble.py),
 *  only for the character whose line is playing. Returns 0..1. */
export const useTalkT = (tr: Track, who: string) => { const {s, f} = useSec();
  const on = tr.lines.some((l) => l.who === who && s >= l.t - 0.03 && s <= l.t2 + 0.03); if (!on) return 0;
  const v = tr.env[Math.min(tr.env.length - 1, Math.max(0, f))] ?? 0; return v < 0.06 ? 0 : Math.min(1, 0.12 + v * 0.95); };
export const useTalk = (who: string) => useTalkT(MAIN, who);

export const C = S.accent;
export const INK = S.ink;
export const G = '#76ff3a', GOLD = '#ffcf3a', RED = '#ff3b30';

// ---------- looks (fin10: Finn in a navy bomber + green tee; outfits may change per episode) ----------
export const FINN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#2a3f78', '#17244a', '#5a78c8'], outfit: 'jacket', shirt: '#2f9a5a', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
export const TYLER: Look2 = {hair: 'swoop', hairColor: '#6b4a2a', hairLight: '#a87a4a', hoodie: ['#e06a2a', '#9a3e12', '#ffa36a'], brow: '#6b4a2a', skin: ['#ffd9b0', '#efb888', '#c4804f']};
export const RUTH: Look2 = {hair: 'bob', hairColor: '#e8e8ee', hairLight: '#ffffff', glasses: 'round', hoodie: ['#2f8a7a', '#1a5a50', '#6fd3c2'], outfit: 'tshirt', brow: '#b8b8c2', wrinkles: true, earrings: GOLD, skin: ['#ffe2c8', '#f0c29c', '#c9906a']};
/** cartoon caricature of the Nvidia CEO (public figure; non-speaking, neutral acting): leather jacket, glasses, swept hair */
export const CEO: Look2 = {hair: 'side', hairColor: '#6a6a72', hairLight: '#d8d8e0', glasses: 'rect', hoodie: ['#1c1c22', '#0a0a0e', '#4a4a56'], outfit: 'jacket', shirt: '#121216', brow: '#4a4a52', skin: ['#f6d2b0', '#e2b088', '#b07a50']};
export const CEO_YOUNG: Look2 = {...CEO, hairColor: '#141418', hairLight: '#4a4a56', hoodie: ['#3a4a6a', '#22304a', '#6a7aa0'], outfit: 'suit', shirt: '#eef2f7', tie: '#c2283c'};
export const FOUNDER_B: Look2 = {hair: 'side', hairColor: '#5a3a22', hairLight: '#8a6a4a', hoodie: ['#6a5a3a', '#42381f', '#9a8a6a'], outfit: 'tshirt', beard: true, brow: '#5a3a22', skin: ['#ffe0c4', '#f3bf96', '#c98a5e']};
export const FOUNDER_C: Look2 = {hair: 'bald', hairColor: '#8a6a4a', hairLight: '#b89a7a', glasses: 'round', hoodie: ['#4a6a8a', '#2a425a', '#7a9aba'], outfit: 'tshirt', mustache: true, brow: '#8a6a4a', skin: ['#ffe4cc', '#f3c49e', '#c98a5e']};

type PK = {t: number; p: string; stiff?: number}[];
export const Who: React.FC<{id: string; x: number; y: number; R?: number; L: Look2; poses: PK; exprs: {t: number; e: any}[]; who?: string; tr?: Track; clipY?: number; prop?: React.ReactNode; sweat?: boolean; rim?: string; hat?: (R: number) => React.ReactNode}> =
  ({id, x, y, R = 96, L, poses, exprs, who = '-', tr = MAIN, clipY, prop, sweat, rim, hat}) => {
    const {pose, impact} = usePose2(poses); const expr = useExpr2(exprs); const talk = useTalkT(tr, who);
    return <Character id={id} x={x} y={y} R={R} L={L} pose={pose} impact={impact} expr={expr} talk={talk} clipY={clipY} prop={prop} sweat={sweat} rim={rim} hat={hat} />;
  };

/** camera keys that hold, then move in the 0.5 s before the next key */
export const hold = <K extends {t: number}>(keys: K[], move = 0.5): K[] => { const o: K[] = [];
  keys.forEach((k, i) => { if (i > 0) { const p = keys[i - 1]; const h = k.t - move; if (h > p.t + 0.05) o.push({...p, t: h}); } o.push(k); }); return o; };

export const Badge: React.FC<{x?: number; y?: number}> = ({x = 1730, y = 24}) => <div style={{position: 'absolute', left: x, top: y, padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 24, color: '#17110d', opacity: 0.92}}>FINNOMICS</div>;

/** documentary chapter card: big year + title, slides in then shrinks to a corner chip */
export const ChapterCard: React.FC<{t: number; year: string; title: string; color?: string; n?: number}> = ({t, year, title, color = G, n}) => { const {s} = useSec(); if (s < t) return null;
  const big = interpolate(s, [t, t + 0.25, t + 1.9, t + 2.3], [0, 1, 1, 0], clamp); const chip = prog(s, t + 2.0, 0.3);
  return <>
    {big > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', opacity: big, transform: `scale(${0.85 + 0.15 * big})`}}>
      <div style={{display: 'inline-block', padding: '18px 60px 26px', background: 'rgba(6,8,12,0.88)', border: `6px solid ${color}`, borderRadius: 24, boxShadow: `0 0 60px ${color}66`}}>
        {n != null && <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: '#cfd8e8', letterSpacing: 6}}>CHAPTER {n}</div>}
        <div style={{fontFamily: 'Anton, Impact, sans-serif', fontSize: 150, lineHeight: 1, color}}>{year}</div>
        <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 56, color: '#fff'}}>{title}</div></div></div>}
    {chip > 0 && <div style={{position: 'absolute', left: 40, top: 28, padding: '8px 20px', background: 'rgba(10,10,14,0.82)', borderLeft: `8px solid ${color}`, borderRadius: 8, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: '#fff', opacity: chip}}>{year} · {title}</div>}
  </>; };

/** running 1993 → 2026 timeline at the bottom (documentary device; replaces captions in this video) */
export const YEARS = [1993, 1995, 1997, 1999, 2006, 2012, 2018, 2022, 2023, 2025, 2026];
export const TimelineBar: React.FC<{year: number; t: number; color?: string}> = ({year, t, color = G}) => { const {s} = useSec(); const a = 1993, b = 2026; const x0 = 140, x1 = 1780;
  const cx = interpolate(prog(s, t, 0.9, Easing.inOut(Easing.cubic)), [0, 1], [x0 + (x1 - x0) * ((Math.max(a, year - 2) - a) / (b - a)), x0 + (x1 - x0) * ((year - a) / (b - a))]);
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    <rect x={x0 - 30} y={1010} width={x1 - x0 + 60} height={44} rx={22} fill="rgba(6,8,12,0.72)" />
    <line x1={x0} y1={1032} x2={x1} y2={1032} stroke="#3a4050" strokeWidth={6} strokeLinecap="round" /><line x1={x0} y1={1032} x2={cx} y2={1032} stroke={color} strokeWidth={6} strokeLinecap="round" />
    {YEARS.map((y) => { const x = x0 + (x1 - x0) * ((y - a) / (b - a)); const on = y <= year; return <g key={y}><circle cx={x} cy={1032} r={7} fill={on ? color : '#3a4050'} /><text x={x} y={1022} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={15} fill={on ? '#fff' : '#7a8090'}>{y}</text></g>; })}
    <circle cx={cx} cy={1032} r={13} fill="#fff" stroke={color} strokeWidth={5} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
  </svg>; };

/** glass stat card */
export const Card: React.FC<{x: number; y: number; w?: number; t: number; t2?: number; title?: string; color?: string; children: React.ReactNode; size?: number}> = ({x, y, w = 760, t, t2 = 1e9, title, color = GOLD, children, size = 46}) => { const {s} = useSec(); if (s < t || s > t2) return null;
  const p = prog(s, t, 0.35); return <div style={{position: 'absolute', left: x, top: y, width: w, padding: '22px 32px', background: 'rgba(10,12,18,0.88)', border: `5px solid ${color}`, borderRadius: 22, boxShadow: `0 0 40px ${color}55`, fontFamily: S.hand, fontWeight: 700, fontSize: size, color: '#fff', lineHeight: 1.35, opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + 0.1 * p})`}}>
    {title && <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: size * 0.72, color, letterSpacing: 1, marginBottom: 6}}>{title}</div>}{children}</div>; };
export const BigNum: React.FC<{x: number; y: number; t: number; t2: number; n: React.ReactNode; sub?: string; color?: string; size?: number}> = ({x, y, t, t2, n, sub, color = GOLD, size = 170}) => { const {s} = useSec(); if (s < t || s > t2) return null;
  return <div style={{position: 'absolute', left: x - 420, top: y, width: 840, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, transform: `scale(${prog(s, t, 0.35, Easing.out(Easing.back(1.6)))})`}}>
    <div style={{fontSize: size, color, WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', textShadow: `0 0 30px ${color}88`}}>{n}</div>
    {sub && <div style={{fontSize: 42, color: '#fff', WebkitTextStroke: '4px #000', paintOrder: 'stroke fill'}}>{sub}</div>}</div>; };
export const Floor: React.FC<{y?: number; c?: string; top?: string}> = ({y = 820, c = '#2a2238', top = '#4a3a5a'}) => <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
  <path d={`M-300,${y} L2220,${y} L2220,1400 L-300,1400Z`} fill={c} stroke={INK} strokeWidth={8} /><rect x={-300} y={y - 8} width={2520} height={20} fill={top} stroke={INK} strokeWidth={6} /></svg>;
/** simple moth (piggy-bank gag) */
export const Moth: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const {s: sec} = useSec(); const fl = Math.abs(Math.sin(sec * 22));
  return <g transform={`translate(${x} ${y + Math.sin(sec * 3) * 8}) scale(${s})`} stroke={INK} strokeWidth={3}><ellipse cx={-16} cy={-8} rx={24} ry={16 * fl + 4} fill="#c9bfae" /><ellipse cx={16} cy={-8} rx={24} ry={16 * fl + 4} fill="#ddd3c2" /><ellipse rx={9} ry={20} fill="#8d8273" /><circle cx={-3} cy={-14} r={2.5} fill={INK} /><circle cx={4} cy={-14} r={2.5} fill={INK} /></g>; };

/** in-scene label sign (PaperBillions-style: facts live inside the world) */
export const Sign: React.FC<{x: number; y: number; text: string; w?: number; c?: string; fg?: string; size?: number; r?: number; t?: number}> = ({x, y, text, w = 300, c = '#fffdf4', fg = INK, size = 40, r = 0, t = -9}) => { const {s} = useSec(); if (s < t) return null; const p = prog(s, t, 0.3, Easing.out(Easing.back(1.8)));
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`}><rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={10} fill={c} stroke={INK} strokeWidth={6} /><text y={size * 0.25} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={size} fill={fg}>{text}</text></g>; };


// ================= fin13 additions =================
/** fin13 looks: Finn in a red-orange track jacket + cream tee; Tyler in a toy-shop apron look (purple); Ruth in mustard */
export const FINN13: Look2 = {...FINN, hoodie: ['#d8452a', '#8a2412', '#ff8a6a'], outfit: 'jacket', shirt: '#f4ead0'};
export const TYLER13: Look2 = {...TYLER, hoodie: ['#7a4ad8', '#4a2a8a', '#b08aff'], print: GOLD};
export const RUTH13: Look2 = {...RUTH, hoodie: ['#d8a42a', '#8a6410', '#ffd86a']};
/** Officer Carla – FICTIONAL US Customs officer: navy uniform, dark bob, peaked cap */
export const CARLA: Look2 = {hair: 'bob', hairColor: '#2a1a14', hairLight: '#5a3a2a', hoodie: ['#1f3460', '#101c38', '#3f5a98'], outfit: 'suit', shirt: '#cfe0f4', tie: '#101c38', brow: '#2a1a14', lips: '#b04a5a', skin: ['#e8b48a', '#c98a5e', '#8a5634']} as Look2;
export const capHat = (R: number) => <g stroke={INK} strokeWidth={R * 0.06} strokeLinejoin="round">
  <path d={`M${-R * 0.95},${-R * 0.5} Q${-R * 0.8},${-R * 1.35} 0,${-R * 1.3} Q${R * 0.8},${-R * 1.35} ${R * 0.95},${-R * 0.5}Z`} fill="#1f3460" />
  <path d={`M${-R * 1.05},${-R * 0.5} Q0,${-R * 0.3} ${R * 1.05},${-R * 0.5} L${R * 0.9},${-R * 0.36} Q0,${-R * 0.18} ${-R * 0.9},${-R * 0.36}Z`} fill="#0a1020" />
  <circle cy={-R * 0.95} r={R * 0.16} fill={GOLD} /></g>;

/** Tag – the tariff tag: a cardboard price tag with a face, a string loop, a % on the belly; talks (mouth from the voice envelope) */
export const TagGuy: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'happy' | 'smug' | 'sad'; pct?: string; c?: string; r?: number}> = ({x, y, s = 1, talk = 0, mood = 'smug', pct = '20%', c = '#ffd86a', r = 0}) => {
  const {s: sec, f} = useSec(); const blink = f % 79 < 4; const sw = Math.sin(sec * 2.4) * 4;
  return <g transform={`translate(${x} ${y + Math.sin(sec * 2) * 8}) rotate(${r + sw}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <ellipse cx={0} cy={250} rx={110} ry={14} fill="rgba(0,0,0,0.28)" stroke="none" />
    <path d="M-40,170 L-50,236 M40,170 L50,236" strokeWidth={13} strokeLinecap="round" />
    <path d="M0,-260 Q-60,-330 -20,-360 Q20,-380 30,-330" fill="none" strokeWidth={6} stroke="#c9302c" />
    <path d="M-140,-120 L0,-250 L140,-120 L140,180 Q140,200 120,200 L-120,200 Q-140,200 -140,180Z" fill={c} />
    <path d="M-140,-120 L0,-250 L140,-120" fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} />
    <circle cy={-180} r={22} fill="#1a1216" stroke="#fff" strokeWidth={5} />
    {[-48, 48].map((ex) => <g key={ex}><ellipse cx={ex} cy={-80} rx={24} ry={blink ? 3 : 28} fill="#fff" />{!blink && <circle cx={ex + 5} cy={-76} r={11} fill={INK} />}
      <path d={mood === 'sad' ? `M${ex - 26},-122 L${ex + 22},${ex < 0 ? -112 : -126}` : mood === 'smug' ? `M${ex - 26},${ex < 0 ? -118 : -128} L${ex + 22},${ex < 0 ? -128 : -118}` : `M${ex - 26},-118 Q${ex},-134 ${ex + 24},-118`} strokeWidth={7} strokeLinecap="round" fill="none" /></g>)}
    {talk > 0.05 ? <ellipse cx={0} cy={-14} rx={34} ry={6 + talk * 26} fill="#5a1430" />
      : mood === 'sad' ? <path d="M-34,0 Q0,-24 34,0" fill="none" strokeWidth={7} strokeLinecap="round" /> : <path d="M-40,-20 Q0,20 44,-26" fill="none" strokeWidth={7} strokeLinecap="round" />}
    <text y={130} textAnchor="middle" fontFamily="Anton, Impact" fontSize={92} fill="#c9302c" stroke="none">{pct}</text>
    <path d={`M-140,20 Q-200,${-10 + Math.sin(f / 7) * 18} -210,-60`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={-210} cy={-60} r={18} fill="#fff" />
    <path d={`M140,20 Q200,${-20 + Math.cos(f / 8) * 18} 214,-70`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={214} cy={-70} r={18} fill="#fff" />
  </g>;
};
/** small tag sticker (no face) slapped onto goods */
export const Sticker: React.FC<{x: number; y: number; s?: number; t?: number; text?: string; r?: number}> = ({x, y, s = 1, t = -9, text = '+20%', r = -10}) => { const {s: sec} = useSec(); if (sec < t) return null;
  const p = interpolate(sec, [t, t + 0.1, t + 0.22], [2.2, 0.9, 1], clamp);
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * p})`} stroke={INK} strokeWidth={5}><path d="M-70,-30 L-40,-60 L70,-60 L70,60 L-40,60 L-70,30Z" fill="#ffd86a" /><circle cx={-40} cy={0} r={9} fill="#1a1216" /><text x={18} y={16} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill="#c9302c" stroke="none">{text}</text></g>; };
/** toy robot (the hero product) */
export const Robot: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#3f8cff'}) => { const {s: sec} = useSec(); const w = Math.sin(sec * 4) * 10;
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}><path d="M0,-150 L0,-180" /><circle cy={-186} r={10} fill={RED} />
    <rect x={-60} y={-150} width={120} height={90} rx={18} fill="#c9d4e8" /><rect x={-42} y={-130} width={84} height={46} rx={10} fill="#16202e" /><circle cx={-18} cy={-107} r={8} fill="#7ef7ff" stroke="none" /><circle cx={18} cy={-107} r={8} fill="#7ef7ff" stroke="none" />
    <rect x={-70} y={-56} width={140} height={110} rx={16} fill={c} /><circle r={16} fill={GOLD} /><path d={`M-70,-30 L-110,${10 + w}`} strokeWidth={14} strokeLinecap="round" /><path d={`M70,-30 L110,${10 - w}`} strokeWidth={14} strokeLinecap="round" />
    <rect x={-50} y={54} width={34} height={46} rx={8} fill="#8a96aa" /><rect x={16} y={54} width={34} height={46} rx={8} fill="#8a96aa" /></g>; };
/** shipping container */
export const Box: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; label?: string}> = ({x, y, w = 240, h = 100, c = '#d84a2a', label}) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
  <rect width={w} height={h} fill={c} />{Array.from({length: Math.floor(w / 24)}, (_, i) => <line key={i} x1={12 + i * 24} y1={8} x2={12 + i * 24} y2={h - 8} stroke="rgba(0,0,0,0.25)" strokeWidth={5} />)}
  {label && <text x={w / 2} y={h / 2 + 14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke="none">{label}</text>}</g>;
const BOXC = ['#d84a2a', '#2a7ad8', '#2aa86a', '#e8a42a', '#8a4ad8', '#d82a6a'];
/** container ship */
export const Ship: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {Array.from({length: 12}, (_, i) => <Box key={i} x={-520 + (i % 6) * 150} y={-110 - Math.floor(i / 6) * 70} w={150} h={70} c={BOXC[(i * 5) % 6]} />)}
  <path d="M-640,-40 L620,-40 L540,120 L-580,120Z" fill="#2a3a5a" stroke={INK} strokeWidth={8} /><rect x={-640} y={-40} width={1260} height={30} fill="#c9302c" stroke={INK} strokeWidth={6} />
  <g transform="translate(420 -40)" stroke={INK} strokeWidth={6}><rect x={0} y={-200} width={140} height={200} fill="#eef2f7" />{[0, 1, 2].map((r) => <rect key={r} x={16} y={-180 + r * 56} width={108} height={30} fill="#9fe8ff" />)}</g>
  <text x={-50} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#fff">PACIFIC STAR</text></g>;
/** port gantry crane */
export const Crane: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#e8a42a'}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} fill={c}>
  <rect x={-120} y={-520} width={30} height={520} /><rect x={90} y={-520} width={30} height={520} /><rect x={-300} y={-560} width={620} height={46} />
  {[-1, 1].map((k) => <path key={k} d={`M${k * 105},-500 L${-k * 105},-120`} fill="none" strokeWidth={8} />)}<rect x={-260} y={-520} width={70} height={60} /><path d="M-225,-460 L-225,-300" fill="none" strokeWidth={4} /></g>;
/** washer / dryer */
export const Appliance: React.FC<{x: number; y: number; s?: number; kind: 'washer' | 'dryer'}> = ({x, y, s = 1, kind}) => { const {s: sec} = useSec();
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7}><rect x={-130} y={-320} width={260} height={320} rx={18} fill="#f4f6fa" /><rect x={-130} y={-320} width={260} height={60} rx={18} fill="#d8dee8" />
    <circle cx={60} cy={-290} r={16} fill="#8a96aa" /><rect x={-110} y={-302} width={90} height={24} rx={6} fill="#16202e" />
    <circle cy={-130} r={92} fill="#b8c4d8" /><circle cy={-130} r={70} fill={kind === 'washer' ? '#5ab4ff' : '#2a3448'} />
    {kind === 'washer' ? <path d={`M-60,${-120 + Math.sin(sec * 6) * 8} Q0,${-150 + Math.sin(sec * 6) * 10} 60,${-120 + Math.sin(sec * 6) * 8} L60,-70 L-60,-70Z`} fill="#9fe8ff" stroke="none" opacity={0.8} />
      : <g transform={`rotate(${sec * 120} 0 -130)`}><rect x={-30} y={-160} width={36} height={24} rx={6} fill="#ff7ad9" strokeWidth={3} /><rect x={6} y={-120} width={40} height={24} rx={6} fill={GOLD} strokeWidth={3} /></g>}
    <text y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#5a6478" stroke="none">{kind.toUpperCase()}</text></g>; };
/** price tag with a counter (old → new price) */
export const PriceTag: React.FC<{x: number; y: number; from: number; to: number; t: number; d?: number; s?: number; r?: number; c?: string}> = ({x, y, from, to, t, d = 0.8, s = 1, r = 6, c = '#fffdf4'}) => { const {s: sec} = useSec();
  const v = from + (to - from) * prog(sec, t, d, Easing.out(Easing.cubic)); const up = sec > t;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={6}><path d="M-110,-50 L-70,-90 L130,-90 L130,90 L-70,90 L-110,50Z" fill={up && to > from ? '#ffe2dc' : c} /><circle cx={-70} cy={0} r={12} fill="#1a1216" />
    <text x={30} y={26} textAnchor="middle" fontFamily="Anton, Impact" fontSize={74} fill={up && to > from ? RED : INK} stroke="none">${Math.round(v)}</text></g>; };
/** classical courthouse (generic – no real building details) */
export const Court: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} fill="#eee8da">
  <path d="M-520,-420 L0,-620 L520,-420Z" fill="#f4efe2" /><rect x={-520} y={-430} width={1040} height={50} />
  {Array.from({length: 8}, (_, i) => <rect key={i} x={-470 + i * 128} y={-380} width={56} height={380} fill="#f7f3ea" />)}
  <rect x={-560} y={0} width={1120} height={40} /><rect x={-600} y={40} width={1200} height={40} /><text y={-470} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#5a5040" stroke="none">EQUAL JUSTICE UNDER LAW</text></g>;
export const Gavel: React.FC<{x: number; y: number; s?: number; hit?: number}> = ({x, y, s = 1, hit = 0}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-30 + hit * 30})`} stroke={INK} strokeWidth={6}>
  <rect x={-14} y={-10} width={28} height={220} rx={10} fill="#8a5a2a" /><rect x={-90} y={-60} width={180} height={70} rx={20} fill="#a8743a" /></g>;
