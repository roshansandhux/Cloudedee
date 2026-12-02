// fin16-rent-vs-buy kit (from fin15): smooth lip-sync, Finnomics cast, Homer the talking house (new). No captions. Fictional characters only.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, Look2, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA'; // extra poses
import L13 from './fin16_lines.json';
import E13 from './fin16_env.json';
import L1 from './fin16s1_lines.json';
import E1 from './fin16s1_env.json';
import L2 from './fin16s2_lines.json';
import E2 from './fin16s2_env.json';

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





// ================= fin16 additions =================
/** fin16 looks: Finn in a mustard hoodie + navy print; Tyler red hoodie; Ruth sage green */
export const FINN16: Look2 = {...FINN, hoodie: ['#e8a42a', '#a8700a', '#ffd06a'], outfit: 'hoodie', print: '#24304a'};
export const TYLER16: Look2 = {...TYLER, hoodie: ['#d83a3a', '#8a1a1a', '#ff7a7a'], print: GOLD};
export const RUTH16: Look2 = {...RUTH, hoodie: ['#7aa86a', '#4a743a', '#b4dca4']};
/** Homer – a talking house: window eyes, door mouth that opens with the voice, chimney smoke, little legs */
export const Homer: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'happy' | 'sad' | 'proud'; c?: string; sale?: boolean}> = ({x, y, s = 1, talk = 0, mood = 'happy', c = '#e8c8a0', sale}) => {
  const {s: sec, f} = useSec(); const blink = f % 87 < 4;
  return <g transform={`translate(${x} ${y + Math.sin(sec * 2) * 5}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <ellipse cx={0} cy={250} rx={260} ry={18} fill="rgba(0,0,0,0.25)" stroke="none" />
    <path d="M-90,200 L-100,250 M90,200 L100,250" strokeWidth={16} strokeLinecap="round" />
    <rect x={120} y={-330} width={60} height={110} fill="#a8543a" />{[0, 1, 2].map((i) => <circle key={i} cx={150 + Math.sin(sec * 2 + i) * 14} cy={-360 - i * 50 - ((sec * 40) % 50)} r={18 + i * 6} fill="#e8e8f0" opacity={0.6 - i * 0.15} stroke="none" />)}
    <path d="M-280,-120 L0,-330 L280,-120Z" fill="#b84a3a" /><rect x={-240} y={-120} width={480} height={320} fill={c} />
    {[-110, 110].map((ex) => <g key={ex}><rect x={ex - 60} y={-80} width={120} height={blink ? 14 : 100} rx={10} fill="#cfe8ff" /><line x1={ex} y1={-80} x2={ex} y2={blink ? -66 : 20} strokeWidth={5} /><line x1={ex - 60} y1={-30} x2={ex + 60} y2={-30} strokeWidth={5} opacity={blink ? 0 : 1} />
      {!blink && <circle cx={ex + 12} cy={-22} r={16} fill={INK} stroke="none" />}<path d={mood === 'sad' ? `M${ex - 60},-100 L${ex + 50},${ex < 0 ? -90 : -110}` : mood === 'proud' ? `M${ex - 60},-96 Q${ex},-120 ${ex + 60},-96` : `M${ex - 56},-104 Q${ex},-126 ${ex + 56},-104`} fill="none" strokeWidth={9} strokeLinecap="round" /></g>)}
    <rect x={-60} y={60 + (1 - Math.min(1, talk * 1.3)) * 0} width={120} height={140} rx={12} fill="#7a4a2a" />
    <rect x={-56} y={64} width={112 * (1 - Math.min(0.85, talk))} height={132} rx={10} fill="#a8683a" /><circle cx={-56 + 112 * (1 - Math.min(0.85, talk)) - 16} cy={140} r={7} fill={GOLD} />
    {mood !== 'sad' && talk < 0.05 && <path d="M-50,40 Q0,58 50,40" fill="none" strokeWidth={8} strokeLinecap="round" />}
    {sale && <g transform="translate(250 120) rotate(10)"><rect x={-70} y={-36} width={140} height={72} rx={8} fill="#fffdf4" /><text y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={RED} stroke="none">SALE</text></g>}
  </g>;
};
/** simple background house (non-talking) */
export const House: React.FC<{x: number; y: number; s?: number; c?: string; roof?: string}> = ({x, y, s = 1, c = '#e8c8a0', roof = '#a8543a'}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
  <path d="M-170,-150 L0,-280 L170,-150Z" fill={roof} /><rect x={-140} y={-150} width={280} height={150} fill={c} /><rect x={-30} y={-80} width={60} height={80} fill="#7a4a2a" /><rect x={-110} y={-120} width={60} height={46} fill="#cfe8ff" /><rect x={50} y={-120} width={60} height={46} fill="#cfe8ff" /></g>;
/** money block for stacked bars */
export const Block: React.FC<{x: number; y: number; w: number; h: number; c: string; label: string; v: string; t: number}> = ({x, y, w, h, c, label, v, t}) => { const {s} = useSec(); if (s < t) return null; const p = prog(s, t, 0.35, Easing.out(Easing.back(1.6)));
  return <g transform={`translate(${x} ${y - (1 - p) * 120})`} opacity={p}><rect width={w} height={h} rx={12} fill={c} stroke={INK} strokeWidth={6} /><text x={24} y={h / 2 + 14} fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{label}</text><text x={w - 24} y={h / 2 + 16} textAnchor="end" fontFamily="Anton, Impact" fontSize={46} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{v}</text></g>; };
