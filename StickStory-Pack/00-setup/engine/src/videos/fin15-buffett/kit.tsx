// fin15-buffett kit (from fin14): smooth lip-sync, Finnomics cast, respectful non-speaking Buffett cartoon, The Will (new talking scroll). No captions.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, Look2, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA'; // extra poses
import L13 from './fin15_lines.json';
import E13 from './fin15_env.json';
import L1 from './fin15s1_lines.json';
import E1 from './fin15s1_env.json';
import L2 from './fin15s2_lines.json';
import E2 from './fin15s2_env.json';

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




// ================= fin15 additions =================
/** fin15 looks: Finn in a navy cardigan look (jacket) + white shirt; Tyler forest green; Ruth soft blue */
export const FINN15: Look2 = {...FINN, hoodie: ['#2a3a6a', '#16203e', '#5a72b8'], outfit: 'jacket', shirt: '#f4f4f8'};
export const TYLER15: Look2 = {...TYLER, hoodie: ['#2f7a4a', '#1a4a2c', '#6ac88a'], print: GOLD};
export const RUTH15: Look2 = {...RUTH, hoodie: ['#5a8ad8', '#2f5aa0', '#9ac2ff']};
/** respectful friendly cartoon of Warren Buffett (public figure, NON-speaking, neutral/happy acting only): white swept hair, thick dark glasses, navy suit, red tie */
export const BUFFETT: Look2 = {hair: 'side', hairColor: '#e8e8ee', hairLight: '#ffffff', glasses: 'rect', hoodie: ['#24304a', '#121a2c', '#4a5a7a'], outfit: 'suit', shirt: '#f4f4f8', tie: '#b8283a', brow: '#c9c9d2', wrinkles: true, skin: ['#ffe0c8', '#f0c09c', '#c98e6a']};
/** The Will – a talking parchment scroll with a red wax seal; mouth from the voice envelope */
export const WillScroll: React.FC<{x: number; y: number; s?: number; talk?: number; r?: number}> = ({x, y, s = 1, talk = 0, r = 0}) => {
  const {s: sec, f} = useSec(); const blink = f % 91 < 4;
  return <g transform={`translate(${x} ${y + Math.sin(sec * 2) * 6}) rotate(${r + Math.sin(sec * 1.5) * 2}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <ellipse cx={0} cy={270} rx={150} ry={14} fill="rgba(0,0,0,0.25)" stroke="none" />
    <path d="M-40,220 L-48,262 M40,220 L48,262" strokeWidth={12} strokeLinecap="round" />
    <rect x={-150} y={-230} width={300} height={440} rx={10} fill="#f6e8c4" />
    <rect x={-175} y={-260} width={350} height={50} rx={25} fill="#e2cc98" /><rect x={-175} y={185} width={350} height={50} rx={25} fill="#e2cc98" />
    <text y={-160} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill="#5a3a1a" stroke="none">Last Will</text>
    {[0, 1, 2].map((i) => <line key={i} x1={-110} y1={110 + i * 24} x2={i === 2 ? 40 : 110} y2={110 + i * 24} stroke="#b89a6a" strokeWidth={6} />)}
    {[-50, 50].map((ex) => <g key={ex}><ellipse cx={ex} cy={-80} rx={22} ry={blink ? 3 : 26} fill="#fff" />{!blink && <circle cx={ex + 4} cy={-76} r={10} fill={INK} />}<path d={`M${ex - 22},-116 L${ex + 20},-112`} strokeWidth={6} strokeLinecap="round" /></g>)}
    <circle cx={-70} cy={-50} r={0} />
    {talk > 0.05 ? <ellipse cx={0} cy={-6} rx={30} ry={5 + talk * 22} fill="#6a2a1a" /> : <path d="M-34,-12 Q0,10 34,-12" fill="none" strokeWidth={7} strokeLinecap="round" />}
    <circle cx={90} cy={170} r={36} fill="#c0283a" /><text x={90} y={182} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#ffd0d0" stroke="none">WB</text>
    <path d={`M-150,20 Q-210,${-10 + Math.sin(f / 7) * 16} -220,-70`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={-220} cy={-70} r={18} fill="#fff" />
    <path d={`M150,20 Q210,${-20 + Math.cos(f / 8) * 16} 224,-80`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={224} cy={-80} r={18} fill="#fff" />
  </g>;
};
/** framed memorial portrait (soft, respectful) */
export const Portrait: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-230} y={-300} width={460} height={560} rx={16} fill="#5a3a1a" stroke={INK} strokeWidth={10} /><rect x={-200} y={-270} width={400} height={500} rx={8} fill="#e8dcc4" />
  <g>{children}</g>
  <rect x={-150} y={170} width={300} height={60} rx={10} fill="#2a1a0a" stroke="#c9a25a" strokeWidth={4} /><text y={212} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#e8c88a">1930 – 2026</text></g>;
/** stock certificate */
export const Certificate: React.FC<{x: number; y: number; s?: number; r?: number; text: string; sub?: string}> = ({x, y, s = 1, r = 0, text, sub}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={6}>
  <rect x={-220} y={-140} width={440} height={280} rx={10} fill="#f2f6e8" /><rect x={-200} y={-120} width={400} height={240} rx={6} fill="none" stroke="#3a7a4a" strokeWidth={6} strokeDasharray="14 8" />
  <text y={-50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#3a7a4a" stroke="none">STOCK CERTIFICATE</text>
  <text y={30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={INK} stroke="none">{text}</text>{sub && <text y={90} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill="#3a7a4a" stroke="none">{sub}</text>}</g>;
