// fin14-gold kit (from fin13): smooth lip-sync, Finnomics cast, Goldie the diva gold bar (new), gold props. No captions. Fictional characters only.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, Look2, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA'; // extra poses
import L13 from './fin14_lines.json';
import E13 from './fin14_env.json';
import L1 from './fin14s1_lines.json';
import E1 from './fin14s1_env.json';
import L2 from './fin14s2_lines.json';
import E2 from './fin14s2_env.json';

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



// ================= fin14 additions =================
/** fin14 looks: Finn in a black bomber with gold tee; Tyler teal; Ruth rose-violet */
export const FINN14: Look2 = {...FINN, hoodie: ['#22222c', '#101016', '#4a4a5a'], outfit: 'jacket', shirt: GOLD};
export const TYLER14: Look2 = {...TYLER, hoodie: ['#1fa59a', '#0e6a62', '#6fe0d4'], print: GOLD};
export const RUTH14: Look2 = {...RUTH, hoodie: ['#9a4ab8', '#5a2a74', '#d08ae8']};
const GD = ['#ffe58a', '#f2b92a', '#b8800a'];
/** Goldie – a diva gold bar: trapezoid ingot with a face, long lashes, sparkles; talks (mouth from the voice envelope) */
export const Goldie: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'diva' | 'sad' | 'shock'; r?: number; dull?: number}> = ({x, y, s = 1, talk = 0, mood = 'diva', r = 0, dull = 0}) => {
  const {s: sec, f} = useSec(); const blink = f % 83 < 4; const tw = (i: number) => 0.5 + 0.5 * Math.sin(sec * 4 + i * 2);
  return <g transform={`translate(${x} ${y + Math.sin(sec * 2) * 6}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <defs><linearGradient id="gold14" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={GD[0]} /><stop offset="0.5" stopColor={GD[1]} /><stop offset="1" stopColor={GD[2]} /></linearGradient></defs>
    <ellipse cx={0} cy={200} rx={200} ry={16} fill="rgba(0,0,0,0.3)" stroke="none" />
    <path d="M-60,140 L-70,196 M60,140 L70,196" strokeWidth={13} strokeLinecap="round" />
    <path d="M-220,140 L-150,-110 L150,-110 L220,140Z" fill="url(#gold14)" style={{filter: dull ? `saturate(${1 - dull * 0.7}) brightness(${1 - dull * 0.25})` : `drop-shadow(0 0 ${24 + tw(0) * 12}px #ffd84a)`}} />
    <path d="M-150,-110 L150,-110 L130,-70 L-130,-70Z" fill={GD[0]} strokeWidth={5} />
    <path d="M-120,-90 L60,-90" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
    {[-62, 62].map((ex) => <g key={ex}><ellipse cx={ex} cy={-10} rx={26} ry={blink ? 3 : mood === 'shock' ? 34 : 28} fill="#fff" />{!blink && <circle cx={ex + 5} cy={-6} r={12} fill={INK} />}
      {[0, 1, 2].map((k) => <path key={k} d={`M${ex - 20 + k * 18},-38 l${-4 + k * 4},-16`} strokeWidth={5} strokeLinecap="round" />)}
      <path d={mood === 'sad' ? `M${ex - 28},-60 L${ex + 22},${ex < 0 ? -50 : -64}` : `M${ex - 28},-62 Q${ex},-78 ${ex + 26},-62`} strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
    <circle cx={-100} cy={30} r={16} fill="#ff9a8a" stroke="none" opacity={0.6} /><circle cx={100} cy={30} r={16} fill="#ff9a8a" stroke="none" opacity={0.6} />
    {talk > 0.05 ? <ellipse cx={0} cy={52} rx={34} ry={6 + talk * 24} fill="#7a1030" />
      : mood === 'sad' ? <path d="M-32,66 Q0,44 32,66" fill="none" strokeWidth={7} strokeLinecap="round" /> : <path d="M-40,46 Q0,80 40,46" fill="#c9304a" strokeWidth={6} />}
    <text y={118} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={GD[2]} stroke="none">999.9</text>
    <path d={`M-200,60 Q-260,${20 + Math.sin(f / 7) * 18} -270,-40`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={-270} cy={-40} r={18} fill="#fff" />
    <path d={`M200,60 Q260,${10 - Math.cos(f / 8) * 18} 274,-50`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={274} cy={-50} r={18} fill="#fff" />
    {!dull && [[-240, -160], [250, -140], [0, -190]].map(([sx, sy], i) => <path key={i} d={`M${sx},${sy - 26} L${sx + 7},${sy - 7} L${sx + 26},${sy} L${sx + 7},${sy + 7} L${sx},${sy + 26} L${sx - 7},${sy + 7} L${sx - 26},${sy} L${sx - 7},${sy - 7}Z`} fill="#fff" stroke="none" opacity={tw(i)} transform={`scale(${0.6 + 0.4 * tw(i)})`} style={{transformOrigin: `${sx}px ${sy}px`}} />)}
  </g>;
};
/** gold coin */
export const Coin: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={6}>
  <circle r={70} fill={GD[1]} /><circle r={54} fill={GD[0]} strokeWidth={4} /><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill={GD[2]} stroke="none">1 oz</text></g>;
/** price line drawn over a dark panel: points in 0..1 (x) and price (y), shows a moving dot */
export const PriceChart: React.FC<{x: number; y: number; w: number; h: number; pts: [number, number][]; min: number; max: number; t: number; d: number; color?: string; labels?: [number, string][]; title?: string}> = ({x, y, w, h, pts, min, max, t, d, color = GOLD, labels = [], title}) => { const {s} = useSec();
  const p = prog(s, t, d, Easing.inOut(Easing.cubic)); const P = pts.map(([u, v]) => [u * w, h - (v - min) / (max - min) * h]);
  const n = Math.max(1, Math.ceil(p * (P.length - 1))); const fr = p * (P.length - 1) - (n - 1); const shown = P.slice(0, n); const a = P[n - 1], b = P[Math.min(n, P.length - 1)]; const tip = [a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr];
  return <g transform={`translate(${x} ${y})`}><rect x={-30} y={-70} width={w + 60} height={h + 120} rx={18} fill="rgba(8,8,12,0.88)" stroke={color} strokeWidth={5} />
    {title && <text x={0} y={-30} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{title}</text>}
    {[0, 0.5, 1].map((k) => <line key={k} x1={0} y1={h * k} x2={w} y2={h * k} stroke="#3a3a4a" strokeWidth={2} />)}
    <path d={`M${[...shown, tip].map((q) => q.join(',')).join(' L')}`} fill="none" stroke={color} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${color})`}} />
    <circle cx={tip[0]} cy={tip[1]} r={13} fill="#fff" stroke={color} strokeWidth={5} />
    {labels.map(([i, l]) => p * (P.length - 1) >= i - 0.01 && <text key={l} x={P[i][0]} y={P[i][1] - 22} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{l}</text>)}</g>; };
/** sports car (rented Lambo-style, generic) */
export const SportsCar: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#ff7a1a'}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
  <path d="M-200,0 L-180,-40 L-60,-70 L60,-80 L160,-40 L210,-30 L210,10 L-200,10Z" fill={c} /><path d="M-40,-66 L60,-74 L120,-42 L-60,-40Z" fill="#2a3440" />
  <circle cx={-120} cy={14} r={34} fill="#1a1a22" /><circle cx={-120} cy={14} r={14} fill="#c9ccd6" /><circle cx={130} cy={14} r={34} fill="#1a1a22" /><circle cx={130} cy={14} r={14} fill="#c9ccd6" />
  <rect x={-60} y={-110} width={150} height={36} rx={6} fill="#fffdf4" strokeWidth={4} /><text x={15} y={-84} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill={RED} stroke="none">RENTAL</text></g>;
