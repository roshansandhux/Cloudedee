// fin12-athletes-broke kit (based on fin11): smooth lip-sync, cast, Ray Rocket (fictional rookie), Mr. Promise (fictional shady adviser),
// Finnomics cast + a cartoon caricature of the Nvidia CEO (non-speaking), founders, Gigi the GPU, Mr. Swipe, chapter cards, a running
// 1993→2026 timeline bar (no captions in this video – owner request), FINNOMICS badge.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, Look2, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA'; // extra poses
import L12 from './fin12_lines.json';
import E12 from './fin12_env.json';
import L1 from './fin12s1_lines.json';
import E1 from './fin12s1_env.json';
import L2 from './fin12s2_lines.json';
import E2 from './fin12s2_env.json';

export type Line = {id: string; who: string; t: number; t2: number; text: string};
export type Track = {duration: number; lines: Line[]; env: number[]};
const mk = (l: any, e: any): Track => ({duration: l.duration, lines: l.lines, env: e.v});
export const MAIN = mk(L12, E12), SHORT1 = mk(L1, E1), SHORT2 = mk(L2, E2);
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

// ================= fin11 additions =================
/** fin11 looks: Finn in an orange hoodie + teal tee; Tyler in a lemon-yellow hoodie (lemonade stand); Ruth in plum */
export const FINN11: Look2 = {...FINN, hoodie: ['#e8742a', '#a44a12', '#ffab6a'], outfit: 'hoodie', print: '#2fd0c0'};
export const TYLER11: Look2 = {...TYLER, hoodie: ['#f0c93a', '#b08a12', '#ffe58a']};
export const RUTH11: Look2 = {...RUTH, hoodie: ['#8a3a6a', '#5a1a44', '#c26aa0']};
/** generic tech boss (NOT a real person): bald, black turtleneck, tiny glasses */
export const BOSS: Look2 = {hair: 'bald', hairColor: '#6a4a3a', hairLight: '#9a7a6a', glasses: 'round', hoodie: ['#1a1a22', '#0a0a0e', '#3a3a48'], outfit: 'tshirt', brow: '#3a2a22', skin: ['#f6d2b0', '#e2b088', '#b07a50']};

/** Bubbles – the AI bubble: iridescent soap bubble with a face, "AI" on the belly, wobbles, talks (mouth from the voice envelope) */
export const Bubbles: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'happy' | 'worried' | 'ouch'; stretch?: number; id?: string}> = ({x, y, s = 1, talk = 0, mood = 'happy', stretch = 0, id = 'bb'}) => {
  const {s: sec, f} = useSec(); const wob = Math.sin(sec * 3.2) * 0.03; const blink = f % 83 < 4; const R = 220;
  return <g transform={`translate(${x} ${y + Math.sin(sec * 1.6) * 10}) scale(${s * (1 + wob + stretch * 0.04)} ${s * (1 - wob + stretch * 0.02)})`}>
    <defs><radialGradient id={`bg${id}`} cx="35%" cy="30%" r="80%"><stop offset="0%" stopColor="#ffffff" stopOpacity={0.85} /><stop offset="35%" stopColor="#9fe8ff" stopOpacity={0.55} /><stop offset="70%" stopColor="#c99bff" stopOpacity={0.5} /><stop offset="100%" stopColor="#ff9ad8" stopOpacity={0.7} /></radialGradient></defs>
    <ellipse cx={0} cy={R + 40} rx={R * 0.7} ry={16} fill="rgba(0,0,0,0.25)" />
    <circle r={R} fill={`url(#bg${id})`} stroke={INK} strokeWidth={6} style={{filter: 'drop-shadow(0 0 30px rgba(159,232,255,0.6))'}} />
    <path d={`M${-R * 0.6},${-R * 0.55} A${R * 0.85},${R * 0.85} 0 0 1 ${R * 0.1},${-R * 0.85}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.85} />
    <ellipse cx={R * 0.55} cy={-R * 0.45} rx={18} ry={10} fill="#fff" opacity={0.8} />
    {stretch > 0.3 && <path d={`M${R * 0.75},${R * 0.2} l40,-20 l-10,40Z`} fill="#fff" stroke={INK} strokeWidth={4} opacity={0.8} />}
    <text y={R * 0.62} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={92} fill="#1a2a6a" opacity={0.8}>AI</text>
    {[-62, 62].map((ex) => <g key={ex}><ellipse cx={ex} cy={-40} rx={30} ry={blink ? 4 : mood === 'ouch' ? 18 : 34} fill="#fff" stroke={INK} strokeWidth={6} />{!blink && <circle cx={ex + 6} cy={-34} r={mood === 'worried' ? 10 : 14} fill={INK} />}
      <path d={mood === 'happy' ? `M${ex - 30},-92 Q${ex},-108 ${ex + 30},-92` : `M${ex - 30},${ex < 0 ? -86 : -100} L${ex + 30},${ex < 0 ? -100 : -86}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
    {talk > 0.05 ? <ellipse cx={0} cy={50} rx={40} ry={8 + talk * 32} fill="#5a1430" stroke={INK} strokeWidth={6} />
      : mood === 'happy' ? <path d="M-50,40 Q0,90 50,40" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /> : <path d="M-40,62 Q0,40 40,62" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />}
    {mood !== 'happy' && <path d="M150,-140 q-14,26 0,36 q14,-10 0,-36Z" fill="#bfe8ff" stroke={INK} strokeWidth={4} />}
  </g>;
};
/** in-scene label sign (PaperBillions-style: facts live inside the world) */
export const Sign: React.FC<{x: number; y: number; text: string; w?: number; c?: string; fg?: string; size?: number; r?: number; t?: number}> = ({x, y, text, w = 300, c = '#fffdf4', fg = INK, size = 40, r = 0, t = -9}) => { const {s} = useSec(); if (s < t) return null; const p = prog(s, t, 0.3, Easing.out(Easing.back(1.8)));
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`}><rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={10} fill={c} stroke={INK} strokeWidth={6} /><text y={size * 0.25} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={size} fill={fg}>{text}</text></g>; };

// ================= fin12 additions =================
export const FINN12: Look2 = {...FINN, hoodie: ['#2f6ad8', '#1a3e8a', '#7aa2ff'], outfit: 'hoodie', print: GOLD};
export const TYLER12: Look2 = {...TYLER, hoodie: ['#8a8a94', '#5a5a64', '#c9ccd6']};
export const RUTH12: Look2 = {...RUTH, hoodie: ['#d84a6a', '#8a2a44', '#ff8aa8']};
/** Ray Rocket – FICTIONAL rookie (not a real athlete): gold jersey, headband-free, buzz cut */
export const RAY: Look2 = {hair: 'bald', hairColor: '#1a1210', hairLight: '#4a3a30', hoodie: ['#f0b52a', '#a8740a', '#ffd86a'], outfit: 'tshirt', print: '#1a1a22', brow: '#1a1210', earrings: GOLD, skin: ['#c98a5e', '#a8693e', '#6a3e1e']};
/** Mr. Promise – FICTIONAL shady adviser: white suit, slick swoop, mustache */
export const PROMISE: Look2 = {hair: 'swoop', hairColor: '#141418', hairLight: '#4a4a5a', glasses: 'sun', hoodie: ['#f2efe6', '#c9c2b2', '#ffffff'], outfit: 'suit', shirt: '#ff7ad9', tie: GOLD, mustache: true, brow: '#141418', skin: ['#ffdcb4', '#f2b886', '#c47c4f']};
/** jersey number drawn on Ray's chest (prop slot not needed – overlay at body coords) */
export const Jersey: React.FC<{x: number; y: number; R?: number}> = ({x, y, R = 96}) => { const k = R / 100;
  return <text x={x} y={y + 115 * k} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54 * k} fill="#1a1a22" stroke="#fff" strokeWidth={3 * k} paintOrder="stroke">00</text>; };
/** stadium backdrop: tiers + flood lights */
export const Stadium: React.FC<{glow?: string; night?: boolean}> = ({glow = '#76ff3a', night = true}) => { const {s} = useSec();
  return <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
    {[0, 1, 2, 3].map((r) => <path key={r} d={`M-300,${520 - r * 110} Q960,${420 - r * 120} 2220,${520 - r * 110} L2220,${600 - r * 110} Q960,${500 - r * 120} -300,${600 - r * 110}Z`} fill={night ? ['#1a2236', '#222c44', '#2a3652', '#323f60'][r] : ['#c9ccd6', '#d8dbe4', '#e2e5ee', '#eceff6'][r]} />)}
    {Array.from({length: 120}, (_, i) => <circle key={i} cx={(i * 97) % 2400 - 240} cy={180 + (i % 4) * 110 + (i % 7) * 6} r={4} fill={['#ff7a7a', '#7ab4ff', '#ffe14a', '#fff'][i % 4]} opacity={0.5 + 0.4 * Math.sin(s * 3 + i)} />)}
    {[-100, 500, 1420, 2020].map((x) => <g key={x}><rect x={x - 8} y={-40} width={16} height={180} fill="#5a5a6a" /><rect x={x - 70} y={-80} width={140} height={60} rx={8} fill="#fffbe0" style={{filter: `drop-shadow(0 0 40px #fffbe0)`}} /></g>)}
    <path d="M-300,640 L2220,640 L2220,1400 L-300,1400Z" fill="#2f8a3a" />{Array.from({length: 10}, (_, i) => <rect key={i} x={-300 + i * 260} y={640} width={130} height={760} fill="#38a046" />)}
    <path d="M-300,640 L2220,640" stroke="#fff" strokeWidth={8} />
  </svg>; };
