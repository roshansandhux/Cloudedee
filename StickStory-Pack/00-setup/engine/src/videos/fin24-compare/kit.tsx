// fin24 "COMPARE." film kit – reuses the fin23 bean-hero film style (Egg, Room, Bed, Card…) and adds a NEW villain,
// "The Feed" (a living phone with a warm sunset-gradient glow, a heart counter and a grin), plus new props and premium motion helpers.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {INK, PAPER, HAND} from '../fin23-later/kit';
export {Egg, Room, Bed, Blanket, lieX, Clock, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD} from '../fin23-later/kit';

export const F1 = '#ffb347', F2 = '#ff4f7b', F3 = '#9a5cff'; // feed gradient: amber → pink → violet
export const FEEDTXT = '#ff8a5c';
export const GREEN = '#3fbf6a';
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const fade = (s: number, a: number, b: number, d = 0.35) => interpolate(s, [a, a + d, b - d, b], [0, 1, 1, 0], clamp);
export const smooth = (u: number) => u * u * (3 - 2 * u);

/** squash & stretch impulse: springy wobble after each time in ts (returns signed amount, ~-1..1) */
export const spring = (s: number, ts: number[], k = 22, damp = 7) => { let v = 0; for (const t of ts) { const d = s - t; if (d >= 0 && d < 1.2) v += Math.sin(d * k) * Math.exp(-d * damp); } return v; };
/** wraps a character: squash/stretch anchored at the feet (x, y) */
export const Squash: React.FC<{x: number; y: number; amt: number; children: React.ReactNode}> = ({x, y, amt, children}) =>
  <g transform={`translate(${x},${y}) scale(${1 + amt * 0.12},${1 - amt * 0.12}) translate(${-x},${-y})`}>{children}</g>;

export const FeedDefs: React.FC = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  <linearGradient id="feedG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={F1} /><stop offset="0.5" stopColor={F2} /><stop offset="1" stopColor={F3} /></linearGradient>
  <filter id="feedGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  <filter id="soft6"><feGaussianBlur stdDeviation="6" /></filter>
</defs></svg>;

/** THE FEED – villain. x,y = feet. s=1 → ~560 px tall. talk 0..1 opens the grin; likes = number on the floating heart. */
export const Feed: React.FC<{x: number; y: number; s?: number; talk?: number; eyes?: number; mood?: 'sly' | 'hungry' | 'scared' | 'small'; likes?: number; reach?: number; flip?: boolean; glitch?: number}> =
  ({x, y, s = 1, talk = 0, eyes = 1, mood = 'sly', likes, reach = 0, flip, glitch = 0}) => {
    const {s: sec, f} = useSec(); const bob = Math.sin(sec * 1.4 + x) * 8; const sway = Math.sin(sec * 0.9 + x) * 2.5;
    const gx = glitch > 0 && rnd(f) > 0.5 ? (rnd(f + 3) - 0.5) * 40 * glitch : 0;
    const body = 'M-110,-560 Q-130,-560 -130,-530 L-136,-120 Q-140,-70 -96,-62 L96,-62 Q140,-70 136,-120 L130,-530 Q130,-560 110,-560 Z';
    const lid = mood === 'hungry' ? 10 : mood === 'scared' ? -6 : 4; const op = talk * 26;
    return <g transform={`translate(${x + gx},${y}) scale(${flip ? -s : s},${s}) rotate(${sway})`}>
      <ellipse cx={0} cy={4} rx={150} ry={18} fill="#000" opacity={0.35} />
      <g transform={`translate(0,${bob})`}>
        {/* legs */}<path d="M-50,-64 Q-56,-30 -70,0 M50,-64 Q58,-30 72,0" stroke="#0b0a0e" strokeWidth={18} strokeLinecap="round" fill="none" />
        {/* arms */}<path d={`M-130,-380 Q${-210 - reach * 60},${-330 - reach * 120} ${-200 - reach * 170},${-230 - reach * 200}`} stroke="#0b0a0e" strokeWidth={16} strokeLinecap="round" fill="none" />
        <path d={`M130,-380 Q205,-320 195,-230`} stroke="#0b0a0e" strokeWidth={16} strokeLinecap="round" fill="none" />
        <g filter="url(#feedGlow)"><path d={body} fill="none" stroke="url(#feedG)" strokeWidth={7} /></g>
        <path d={body} fill="#0b0a0e" />
        {/* screen face */}<rect x={-100} y={-520} width={200} height={300} rx={26} fill="#16121c" stroke="url(#feedG)" strokeWidth={3} opacity={0.95} />
        <rect x={-100} y={-520} width={200} height={300} rx={26} fill="url(#feedG)" opacity={0.08 + 0.05 * Math.sin(sec * 5)} />
        {eyes > 0 && <g opacity={eyes} filter="url(#glowS)">
          {[-1, 1].map((q) => <path key={q} d={`M${q * 14},${-430 + lid} L${q * 64},${-446 - lid * 0.4} Q${q * 46},${-414} ${q * 14},${-430 + lid} Z`} fill={F1} />)}
          {mood === 'scared' ? <ellipse cx={0} cy={-330} rx={18} ry={14 + op * 0.4} fill={F2} />
            : <path d={`M-58,-350 Q0,${-318 + op} 58,-350 Q0,${-336 + op * 0.4} -58,-350 Z`} fill={F2} />}
        </g>}
        <rect x={-30} y={-548} width={60} height={10} rx={5} fill="#2a2430" />
        {likes !== undefined && <g transform={`translate(0,${-640 + Math.sin(sec * 2.2) * 8})`}>
          <path d="M0,22 C-40,-6 -36,-40 -14,-40 C-4,-40 0,-30 0,-24 C0,-30 4,-40 14,-40 C36,-40 40,-6 0,22 Z" fill={F2} filter="url(#glowS)" />
          <text x={0} y={70} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={F1}>{likes.toLocaleString('en-US')}</text></g>}
      </g>
    </g>; };

/** a glowing social post card (own design, no real app UI): mini picture + heart count */
export const Post: React.FC<{x: number; y: number; s?: number; kind: 'beach' | 'car' | 'party' | 'food' | 'shoes' | 'face'; likes: number; r?: number; o?: number}> = ({x, y, s = 1, kind, likes, r = 0, o = 1}) => {
  const {s: sec} = useSec();
  const pic: Record<string, React.ReactNode> = {
    beach: <><rect x={-110} y={-120} width={220} height={150} fill="#ff9e6a" /><circle cx={30} cy={-30} r={34} fill="#ffe08a" /><rect x={-110} y={-10} width={220} height={40} fill="#3a7ac8" /><path d="M-80,30 L-80,-60 M-80,-60 Q-110,-70 -120,-50 M-80,-60 Q-50,-72 -40,-50" stroke="#3a2a1a" strokeWidth={6} fill="none" /></>,
    car: <><rect x={-110} y={-120} width={220} height={150} fill="#2a2a44" /><path d="M-80,10 L-60,-30 L50,-30 L80,10 Z" fill="#e8343a" stroke={INK} strokeWidth={3} /><circle cx={-50} cy={14} r={14} fill="#111" /><circle cx={50} cy={14} r={14} fill="#111" /></>,
    party: <><rect x={-110} y={-120} width={220} height={150} fill="#5a2a7a" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-90 + i * 36} cy={-90 + (i % 2) * 30} r={6} fill={[F1, F2, '#7fe3ff'][i % 3]} />)}<path d="M-50,30 L-50,-30 M0,30 L0,-40 M50,30 L50,-30" stroke={PAPER} strokeWidth={12} strokeLinecap="round" /></>,
    food: <><rect x={-110} y={-120} width={220} height={150} fill="#e8d2b0" /><ellipse cx={0} cy={0} rx={70} ry={22} fill="#fff" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={0} cy={-8 - i * 14} rx={46} ry={10} fill="#d8954a" stroke={INK} strokeWidth={2} />)}</>,
    shoes: <><rect x={-110} y={-120} width={220} height={150} fill="#cfe6ff" /><path d="M-70,10 Q-70,-30 -30,-30 L0,-10 L60,0 Q80,8 70,20 L-70,20 Z" fill="#fff" stroke={INK} strokeWidth={3} /><path d="M-60,4 L60,8" stroke={F2} strokeWidth={6} /></>,
    face: <><rect x={-110} y={-120} width={220} height={150} fill="#2b2a31" /><ellipse cx={0} cy={-20} rx={40} ry={52} fill={PAPER} stroke={INK} strokeWidth={3} /><path d="M-14,-30 L-14,-24 M14,-30 L14,-24" stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d="M-12,0 Q0,8 12,0" stroke={INK} strokeWidth={3} fill="none" /></>,
  };
  return <g transform={`translate(${x},${y + Math.sin(sec * 1.3 + x) * 6}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-130} y={-150} width={260} height={250} rx={18} fill="#1b1a20" stroke="url(#feedG)" strokeWidth={3} />
    <g clipPath="none">{pic[kind]}</g>
    <path d="M-100,64 C-112,56 -110,46 -103,46 C-100,46 -98,49 -98,51 C-98,49 -96,46 -93,46 C-86,46 -84,56 -96,64" transform="translate(0,0) scale(1.6) translate(38,-26)" fill={F2} />
    <text x={-40} y={78} fontFamily={HAND} fontSize={34} fill="#f2efe8">{likes.toLocaleString('en-US')}</text>
  </g>; };

/** floating particles (dust/embers), colour + area */
export const Motes: React.FC<{n?: number; x0?: number; x1?: number; y0?: number; y1?: number; color?: string; o?: number; speed?: number; seed?: number}> = ({n = 36, x0 = 0, x1 = 1920, y0 = 80, y1 = 1000, color = '#fff', o = 0.35, speed = 12, seed = 0}) => {
  const {s} = useSec(); const H = y1 - y0;
  return <g>{Array.from({length: n}, (_, i) => { const x = x0 + rnd(i + seed) * (x1 - x0) + Math.sin(s * 0.5 + i) * 24; const y = y0 + (((rnd(i + 50 + seed) * H - s * speed * (0.6 + rnd(i + 9))) % H) + H) % H;
    return <circle key={i} cx={x} cy={y} r={1.4 + rnd(i + 3 + seed) * 2.6} fill={color} opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(s * 0.8 + i)))} />; })}</g>; };

/** hearts popping up from a point (likes flying) */
export const Hearts: React.FC<{x: number; y: number; t: number; n?: number; dur?: number}> = ({x, y, t, n = 8, dur = 2}) => { const {s} = useSec(); if (s < t || s > t + dur + 1) return null;
  return <g>{Array.from({length: n}, (_, i) => { const st = t + (i / n) * dur; const p = (s - st) / 1.1; if (p < 0 || p > 1) return null;
    const hx = x + (rnd(i) - 0.5) * 140 + Math.sin(p * 6 + i) * 14, hy = y - p * 220;
    return <path key={i} transform={`translate(${hx},${hy}) scale(${0.6 + 0.6 * Math.sin(p * Math.PI)})`} d="M0,12 C-22,-3 -20,-22 -8,-22 C-2,-22 0,-16 0,-13 C0,-16 2,-22 8,-22 C20,-22 22,-3 0,12 Z" fill={F2} opacity={1 - p} />; })}</g>; };

/** white typewriter story line, centred */
export const Say: React.FC<{t: number; t2: number; txt: string; y?: number; size?: number; color?: string; bold?: boolean}> = ({t, t2, txt, y = 150, size = 56, color = '#f2efe8', bold}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const n = Math.ceil(txt.length * Math.min(1, (s - t) / Math.max(0.5, txt.length * 0.035)));
  return <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', fontFamily: HAND, fontSize: size, color, opacity: fade(s, t, t2, 0.3), fontWeight: bold ? 700 : 400, textShadow: '0 2px 10px rgba(0,0,0,0.85)'}}>{txt.slice(0, n)}</div>; };
/** the Feed's whisper: warm-gradient handwriting near it, wobbling */
export const Whis: React.FC<{t: number; t2: number; txt: string; x: number; y: number; size?: number; rot?: number}> = ({t, t2, txt, x, y, size = 66, rot = -3}) => {
  const {s, f} = useSec(); if (s < t || s > t2) return null; const j = Math.sin(f * 1.7) * 1.5; const sc = interpolate(s, [t, t + 0.12, t + 0.3], [0.6, 1.08, 1], clamp);
  return <div style={{position: 'absolute', left: x - 600, width: 1200, top: y + j, textAlign: 'center', fontFamily: HAND, fontSize: size * sc, opacity: fade(s, t, t2, 0.25), transform: `rotate(${rot}deg)`,
    background: `linear-gradient(90deg, ${F1}, ${F2}, ${F3})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: `drop-shadow(0 0 12px ${F2}aa) drop-shadow(0 2px 2px #000)`}}>{txt}</div>; };

/** scene segment with fade + camera move: cam = [x0,y0,z0,x1,y1,z1] */
export const Seg: React.FC<{a: number; b: number; children: React.ReactNode; cam?: [number, number, number, number, number, number]; ease?: (u: number) => number; fadeIn?: number}> = ({a, b, children, cam, ease = smooth, fadeIn = 0.35}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = interpolate(s, [a, a + fadeIn, b - 0.35, b], [0, 1, 1, 0], clamp);
  const p = ease(Math.min(1, Math.max(0, (s - a) / (b - a)))); const [x0, y0, z0, x1, y1, z1] = cam ?? [960, 540, 1, 960, 540, 1.05];
  const x = x0 + (x1 - x0) * p + Math.sin(s * 0.6) * 5, y = y0 + (y1 - y0) * p + Math.cos(s * 0.45) * 3, z = z0 + (z1 - z0) * p;
  return <AbsoluteFill style={{opacity: o}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };

export {prog, clamp, useSec, interpolate};
