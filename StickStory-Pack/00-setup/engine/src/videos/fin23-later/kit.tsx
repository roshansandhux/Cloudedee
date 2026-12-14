// fin23 "LATER." – Finnomics animated SHORT FILM kit (new film style, owner request 2026-12-14: model on minimalist
// self-improvement animated shorts – dark moody rooms, boiling hand-drawn ink lines, a lone egg-head hero, an inner monster,
// one-word chapter cards with a full stop). Everything drawn in code. Own character designs (not copied).
import React from 'react';
import {AbsoluteFill, interpolate, staticFile} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import L23 from './fin23_lines.json';
import E23 from './fin23_env.json';

export type Line = {id: string; who: string; t: number; t2: number; text: string};
export const LINES: Line[] = (L23 as any).lines;
export const ENV: number[] = (E23 as any).v;
export const DUR: number = (L23 as any).duration;
const IDX: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
export const T = (id: string, frac = 0) => { const l = IDX[id]; if (!l) throw new Error('no line ' + id); return l.t + (l.t2 - l.t) * frac; };
export const T2 = (id: string) => IDX[id].t2;
export const W = (id: string, word: string) => { const l = IDX[id]; const k = l.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? l.t : l.t + (l.t2 - l.t) * (k / l.text.length); };
export const END = DUR + 0.6;
export const useTalk = (who: string) => { const {s, f} = useSec();
  const on = LINES.some((l) => l.who === who && s >= l.t - 0.03 && s <= l.t2 + 0.03); if (!on) return 0;
  const v = ENV[Math.min(ENV.length - 1, Math.max(0, f))] ?? 0; return v < 0.06 ? 0 : Math.min(1, 0.12 + v * 0.95); };
export const speaking = (s: number, who: string) => LINES.some((l) => l.who === who && s >= l.t - 0.2 && s <= l.t2 + 0.2);
export const lerp = (s: number, a: number[], b: number[]) => interpolate(s, a, b, clamp);

// ---------- palette ----------
export const INK = '#141216', PAPER = '#ece6d8', SHADE = '#b9b1a2', MAG = '#ff2d78', LED = '#ff3326', WARM = '#ffc46b', COLD = '#7fb0ff';
export const HAND = "'PatrickHand', 'Comic Sans MS', cursive";
export const FontFace: React.FC = () => <style>{`@font-face{font-family:'PatrickHand';src:url(${staticFile('fonts/PatrickHand.woff2')}) format('woff2');}`}</style>;

/** boiling hand-drawn line filter (seed changes every 4 frames) + film grain. Put once per frame. */
export const InkDefs: React.FC = () => { const {f} = useSec(); const seed = Math.floor(f / 4) % 7;
  return <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    <filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={seed} /><feDisplacementMap in="SourceGraphic" scale={4.5} /></filter>
    <filter id="glowM" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="glowS" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <radialGradient id="egg" cx="40%" cy="32%" r="75%"><stop offset="0" stopColor="#fbf7ee" /><stop offset="0.6" stopColor={PAPER} /><stop offset="1" stopColor={SHADE} /></radialGradient>
    <radialGradient id="blob" cx="50%" cy="35%" r="70%"><stop offset="0" stopColor="#2a2230" /><stop offset="1" stopColor="#09070b" /></radialGradient>
  </defs></svg>; };
export const Grain: React.FC<{o?: number}> = ({o = 0.07}) => { const {f} = useSec();
  return <AbsoluteFill style={{pointerEvents: 'none', opacity: o, mixBlendMode: 'overlay'}}><svg width="1920" height="1080"><filter id={`gr${f % 3}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={f % 9} /></filter><rect width="1920" height="1080" filter={`url(#gr${f % 3})`} /></svg></AbsoluteFill>; };
export const Vig: React.FC<{o?: number}> = ({o = 0.75}) => <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse 70% 65% at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,${o}) 100%)`}} />;

/** slow film camera: zoom/pan keys {t, x, y, z} (x,y = centre of view in world px) */
export type CK = {t: number; x: number; y: number; z: number};
export const Cam: React.FC<{keys: CK[]; children: React.ReactNode; drift?: number}> = ({keys, children, drift = 1}) => {
  const {s} = useSec(); const ts = keys.map((k) => k.t); const g = (p: 'x' | 'y' | 'z') => keys.length === 1 ? keys[0][p] : interpolate(s, ts, keys.map((k) => k[p]), {...clamp, easing: (u) => u * u * (3 - 2 * u)});
  const z = g('z'), x = g('x') + Math.sin(s * 0.7) * 6 * drift, y = g('y') + Math.cos(s * 0.53) * 4 * drift;
  return <AbsoluteFill style={{transform: `translate(960px,540px) scale(${z}) translate(${-x}px,${-y}px)`, transformOrigin: '0 0'}}>{children}</AbsoluteFill>; };

// ---------- the egg-head hero ----------
export type Mood = 'neutral' | 'worried' | 'sad' | 'angry' | 'happy' | 'shock' | 'tired' | 'determined' | 'smile';
export type Arm = [number, number]; // shoulder angle, elbow angle (deg, 0 = down, + = forward/out)
export const POSE: Record<string, {l: Arm; r: Arm}> = {
  down: {l: [8, 0], r: [-8, 0]}, phone: {l: [8, 0], r: [-60, -95]}, hold: {l: [40, 50], r: [-40, -50]}, point: {l: [8, 0], r: [-95, 0]},
  shrug: {l: [55, 70], r: [-55, -70]}, fist: {l: [8, 0], r: [-150, -30]}, cup: {l: [8, 0], r: [-50, -100]}, wave: {l: [8, 0], r: [-140, 30]}, chin: {l: [8, 0], r: [-40, -140]},
};
export type Look = 'you' | 'finn' | 'old' | 'friend';
const HOOD: Record<Look, [string, string]> = {you: ['#3c3f4a', '#24262e'], finn: ['#2e6b3f', '#1c4526'], old: ['#6b5a4a', '#47392d'], friend: ['#4a3c5a', '#2e2438']};
export const Egg: React.FC<{x: number; y: number; s?: number; mood?: Mood; talk?: number; look?: Look; pose?: string; lookX?: number; lookY?: number; sit?: boolean; body?: boolean; sweat?: boolean; flip?: boolean; prop?: React.ReactNode; glow?: string; tilt?: number}> =
  ({x, y, s = 1, mood = 'neutral', talk = 0, look = 'you', pose = 'down', lookX = 0, lookY = 0, sit, body = true, sweat, flip, prop, glow, tilt = 0}) => {
    const {f, s: sec} = useSec();
    const blink = (f + x) % 113 < 4 ? 0.12 : 1;
    const br = Math.sin(sec * 1.6 + x) * 2;
    const P = POSE[pose] ?? POSE.down; const [hc, hd] = HOOD[look];
    const arm = (side: 1 | -1, [sh, el]: Arm) => { const a1 = (sh * Math.PI) / 180, a2 = ((sh + el) * Math.PI) / 180;
      const x0 = side * 46, y0 = -150; const x1 = x0 + side * Math.sin(a1 * side) * 62 * side, y1 = y0 + Math.cos(a1) * 62; const x2 = x1 + Math.sin(a2) * 58, y2 = y1 + Math.cos(a2) * 58;
      return {d: `M${x0},${y0} L${x1},${y1} L${x2},${y2}`, hx: x2, hy: y2}; };
    const A = arm(-1, P.l), B = arm(1, P.r);
    // brows by mood: [inner y, outer y]
    const bw: Record<Mood, [number, number]> = {neutral: [0, 0], worried: [-9, 4], sad: [-7, 5], angry: [9, -6], happy: [-3, -3], shock: [-12, -10], tired: [3, 4], determined: [7, -4], smile: [-2, -2]};
    const [bi, bo] = bw[mood];
    const pr = mood === 'shock' ? 4 : 6.5; const eyH = (mood === 'tired' ? 7 : mood === 'shock' ? 19 : 16) * blink;
    const open = talk * 16;
    const mouth = mood === 'happy' || mood === 'smile' ? `M-22,38 Q0,${56 + open} 22,38` : mood === 'sad' || mood === 'worried' ? `M-18,48 Q0,${36 - open * 0.3} 18,48` : mood === 'angry' || mood === 'determined' ? `M-20,44 L20,44` : `M-16,44 Q0,${47 + open * 0.2} 16,44`;
    return <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s}) rotate(${tilt})`} filter="url(#wob)">
      {glow && <ellipse cx={0} cy={-150} rx={210} ry={240} fill={glow} opacity={0.18} />}
      {body && <>
        {/* legs */}
        {sit ? <path d="M-24,-60 L-30,-10 L-70,-8 M24,-60 L30,-10 L70,-8" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" transform="scale(-1,1)" />
          : <path d="M-20,-62 L-26,0 M20,-62 L26,0" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />}
        {/* hoodie torso */}
        <path d={`M-52,${-168 + br} Q-60,-110 -46,-56 L46,-56 Q60,-110 52,${-168 + br} Q0,${-186 + br} -52,${-168 + br} Z`} fill={hc} stroke={INK} strokeWidth={6} />
        <path d={`M-30,${-170 + br} Q0,${-150 + br} 30,${-170 + br}`} stroke={hd} strokeWidth={6} fill="none" />
        {look === 'old' && <path d="M0,-168 L0,-60" stroke={hd} strokeWidth={4} />}
        {/* arms */}
        <path d={A.d} transform={`translate(0,${br})`} stroke={hc} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={B.d} transform={`translate(0,${br})`} stroke={hc} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={A.d} transform={`translate(0,${br})`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0} />
        <circle cx={A.hx} cy={A.hy + br} r={11} fill={PAPER} stroke={INK} strokeWidth={5} />
        <circle cx={B.hx} cy={B.hy + br} r={11} fill={PAPER} stroke={INK} strokeWidth={5} />
        {prop && <g transform={`translate(${B.hx},${B.hy + br})`}>{prop}</g>}
      </>}
      {/* head */}
      <g transform={`translate(0,${-262 + br * 0.6})`}>
        <ellipse cx={0} cy={0} rx={74} ry={86} fill="url(#egg)" stroke={INK} strokeWidth={6.5} />
        {look === 'finn' && <><path d="M-38,-70 L-30,-104 L-12,-80 L0,-112 L12,-80 L32,-102 L36,-68 Q0,-92 -38,-70 Z" fill="#4a2d1a" stroke={INK} strokeWidth={5} />
          {[-34, -26, 26, 34].map((fx, i) => <circle key={i} cx={fx} cy={22 + (i % 2) * 6} r={2.6} fill="#b8684a" />)}</>}
        {look === 'old' && <><path d="M-40,-34 Q-28,-40 -16,-34 M16,-34 Q28,-40 40,-34" stroke="#9a948a" strokeWidth={3} fill="none" /><path d="M-56,30 Q-50,40 -44,34 M56,30 Q50,40 44,34" stroke="#9a948a" strokeWidth={3} fill="none" /></>}
        {/* eyes */}
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 27},-2)`}>
          <ellipse cx={0} cy={0} rx={14} ry={eyH} fill="#fff" stroke={INK} strokeWidth={4} />
          {blink > 0.5 && <circle cx={lookX * 6} cy={lookY * 6 + (mood === 'tired' ? 2 : 0)} r={pr} fill={INK} />}
          {mood === 'tired' && <path d="M-14,-2 L14,-2" stroke={INK} strokeWidth={4} />}
        </g>)}
        {/* brows */}
        <path d={`M-46,${-28 + bo} L-12,${-28 + bi}`} stroke={look === 'old' ? '#8a847a' : INK} strokeWidth={7} strokeLinecap="round" />
        <path d={`M46,${-28 + bo} L12,${-28 + bi}`} stroke={look === 'old' ? '#8a847a' : INK} strokeWidth={7} strokeLinecap="round" />
        {/* mouth */}
        {open > 2 && mood !== 'happy' && mood !== 'smile' ? <ellipse cx={0} cy={44} rx={12 + open * 0.3} ry={open * 0.55 + 3} fill="#3a1418" stroke={INK} strokeWidth={4} />
          : <path d={mouth} stroke={INK} strokeWidth={5.5} fill={mood === 'happy' ? '#3a1418' : 'none'} strokeLinecap="round" />}
        {mood === 'angry' && <path d="M-16,44 L-8,40 L0,44 L8,40 L16,44" stroke={INK} strokeWidth={3} fill="none" />}
        {sweat && <path d="M58,-30 Q66,-14 58,-6 Q50,-14 58,-30 Z" fill="#9fd4ff" stroke={INK} strokeWidth={3} />}
      </g>
    </g>; };

// ---------- LATER, the blanket monster ----------
export const Later: React.FC<{x: number; y: number; s?: number; talk?: number; eyes?: number; mood?: 'sly' | 'smug' | 'mad' | 'small'; arm?: number}> = ({x, y, s = 1, talk = 0, eyes = 1, mood = 'sly', arm = 0}) => {
  const {s: sec} = useSec(); const w = (k: number) => Math.sin(sec * 1.3 + k) * 10;
  const d = `M-300,40 Q-320,-120 -220,-200 Q-120,${-300 + w(1)} 0,${-290 + w(2)} Q140,${-300 + w(3)} 230,-190 Q320,-100 300,40 Q260,70 ${200 + w(4)},50 Q120,80 40,56 Q-60,84 -140,56 Q-220,78 -300,40 Z`;
  const ey = -150, op = talk * 22;
  const lid = mood === 'mad' ? 10 : mood === 'smug' ? 6 : 3;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={d} fill="url(#blob)" stroke={MAG} strokeOpacity={0.55} strokeWidth={5} filter="url(#glowS)" />
    <path d={d} fill="none" stroke={INK} strokeWidth={6} filter="url(#wob)" />
    {arm > 0 && <path d={`M220,-120 Q${320 + arm * 60},${-200 - arm * 40} ${380 + arm * 120},${-80 - arm * 60}`} stroke="#0d0a10" strokeWidth={46} fill="none" strokeLinecap="round" />}
    {eyes > 0 && <g opacity={eyes} filter="url(#glowM)">
      {[-1, 1].map((k) => <path key={k} d={`M${k * 70 - 42},${ey + (k < 0 ? lid : -lid) * k} Q${k * 70},${ey - 26} ${k * 70 + 42},${ey + (k > 0 ? lid : -lid) * k} Q${k * 70},${ey + 14} ${k * 70 - 42},${ey + (k < 0 ? lid : -lid) * k} Z`} fill={MAG} />)}
      <path d={`M-90,-80 Q0,${-40 + op} 90,-80 Q0,${-56 + op * 0.4} -90,-80 Z`} fill={mood === 'small' ? MAG : '#ffd6e6'} opacity={0.9} />
      {op > 3 && <path d={`M-60,-70 Q0,${-46 + op} 60,-70`} stroke="#1a0410" strokeWidth={6} fill="none" />}
    </g>}
  </g>; };

// ---------- props ----------
export const Clock: React.FC<{x: number; y: number; s?: number; txt?: string; ring?: boolean}> = ({x, y, s = 1, txt = '5:00', ring}) => { const {f} = useSec(); const j = ring ? Math.sin(f * 2.2) * 4 : 0;
  return <g transform={`translate(${x + j},${y}) scale(${s})`}>
    <rect x={-120} y={-70} width={240} height={140} rx={26} fill="#1b1a1e" stroke={INK} strokeWidth={6} filter="url(#wob)" />
    <rect x={-96} y={-48} width={192} height={96} rx={10} fill="#0a0506" />
    <text x={0} y={30} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={800} fontSize={74} fill={LED} filter="url(#glowS)">{txt}</text>
    {ring && <><path d="M-150,-60 Q-170,-20 -150,20 M150,-60 Q170,-20 150,20" stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} /></>}
  </g>; };
export const Phone: React.FC<{x?: number; y?: number; s?: number; r?: number; children?: React.ReactNode; glow?: number}> = ({x = 0, y = 0, s = 1, r = 0, children, glow = 1}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={0} rx={160} ry={200} fill={COLD} opacity={0.12 * glow} />}
    <rect x={-60} y={-110} width={120} height={220} rx={18} fill="#16161a" stroke={INK} strokeWidth={6} />
    <rect x={-50} y={-96} width={100} height={192} rx={8} fill="#cfe2ff" opacity={0.95} />
    <g>{children}</g>
  </g>;
export const Bed: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 900}) => <g transform={`translate(${x},${y})`} filter="url(#wob)">
  <rect x={-w / 2} y={-40} width={w} height={150} rx={20} fill="#26222c" stroke={INK} strokeWidth={6} />
  <rect x={-w / 2 - 20} y={-260} width={40} height={380} rx={14} fill="#1e1b22" stroke={INK} strokeWidth={6} />
  <path d={`M${-w / 2 + 30},-60 Q${-w / 2 + 120},-110 ${-w / 2 + 230},-62 Q${-w / 2 + 130},-30 ${-w / 2 + 30},-60 Z`} fill="#4a4652" stroke={INK} strokeWidth={5} />
</g>;
export const Room: React.FC<{tone?: 'night' | 'dawn' | 'warm' | 'blue'; window?: boolean; lamp?: number}> = ({tone = 'night', window = true, lamp = 0}) => {
  const bg = {night: ['#17151c', '#0a090c'], dawn: ['#2a2236', '#120e18'], warm: ['#3a2a22', '#160f0c'], blue: ['#1a2236', '#0a0d16']}[tone];
  return <g>
    <rect x={-400} y={-300} width={2720} height={1680} fill={bg[1]} />
    <rect x={-400} y={-300} width={2720} height={1140} fill={bg[0]} />
    <rect x={-400} y={840} width={2720} height={20} fill="#000" opacity={0.4} />
    {window && <g transform="translate(1380,240)" filter="url(#wob)"><rect x={-160} y={-170} width={320} height={300} fill={tone === 'dawn' ? '#ffb27a' : tone === 'warm' ? '#ffd28a' : '#1e2a48'} stroke={INK} strokeWidth={10} />
      <path d="M0,-170 L0,130 M-160,-20 L160,-20" stroke={INK} strokeWidth={10} />
      {tone === 'night' || tone === 'blue' ? <circle cx={80} cy={-100} r={26} fill="#e8ecff" opacity={0.85} /> : null}</g>}
    {lamp > 0 && <ellipse cx={500} cy={600} rx={700} ry={500} fill={WARM} opacity={0.12 * lamp} />}
  </g>; };
export const Pill: React.FC<{x: number; y: number; txt: string; t: number; s?: number; dark?: boolean}> = ({x, y, txt, t, s = 1, dark = true}) => { const {s: sec} = useSec(); const p = prog(sec, t, 0.35); if (p <= 0) return null;
  const w = txt.length * 17 + 46; const bob = Math.sin(sec * 1.1 + x) * 5;
  return <g transform={`translate(${x},${y + bob}) scale(${s * (0.6 + 0.4 * p)})`} opacity={p}>
    <rect x={-w / 2} y={-30} width={w} height={60} rx={30} fill={dark ? '#2b2a31' : '#f3eee2'} stroke={dark ? '#5a5866' : INK} strokeWidth={4} />
    <text x={0} y={11} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={dark ? '#e9e6f0' : INK}>{txt}</text>
  </g>; };
export const Hand: React.FC<{x: number; y: number; txt: string; t: number; size?: number; color?: string; anchor?: 'middle' | 'start' | 'end'; rot?: number; d?: number}> = ({x, y, txt, t, size = 80, color = '#fff', anchor = 'middle', rot = 0, d = 0.4}) => {
  const {s} = useSec(); const p = prog(s, t, d); if (p <= 0) return null; const n = Math.ceil(txt.length * Math.min(1, p * 1.6));
  return <text x={x} y={y} textAnchor={anchor} transform={`rotate(${rot},${x},${y})`} fontFamily={HAND} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 9} paintOrder="stroke" opacity={Math.min(1, p * 3)}>{txt.slice(0, n)}</text>; };

/** one-word chapter card on black ("AGE 20."), flickers in like a projector */
export const Card: React.FC<{a: number; b: number; word: string; sub?: string; color?: string}> = ({a, b, word, sub, color = '#fff'}) => {
  const {s, f} = useSec(); if (s < a || s > b) return null;
  const o = interpolate(s, [a, a + 0.25, b - 0.3, b], [0, 1, 1, 0], clamp) * (f % 11 === 0 ? 0.85 : 1);
  const z = interpolate(s, [a, b], [1, 1.06]);
  return <AbsoluteFill style={{background: '#050405', alignItems: 'center', justifyContent: 'center', opacity: o}}>
    <div style={{transform: `scale(${z})`, textAlign: 'center'}}>
      <div style={{fontFamily: HAND, fontSize: 210, color, letterSpacing: 4, lineHeight: 1}}>{word}</div>
      {sub && <div style={{fontFamily: HAND, fontSize: 52, color: '#8c8794', marginTop: 18}}>{sub}</div>}
    </div>
  </AbsoluteFill>; };

/** Finn, the narrator: a small egg-head with his spiky tuft peeking in from the bottom-left corner while he talks */
export const Narrator: React.FC<{hide?: boolean}> = ({hide}) => { const {s} = useSec(); const talk = useTalk('finn');
  let vis = 0; for (const q of LINES) if (q.who === 'finn') vis = Math.max(vis, Math.min(interpolate(s, [q.t - 0.7, q.t - 0.15], [0, 1], clamp), interpolate(s, [q.t2 + 1.2, q.t2 + 1.7], [1, 0], clamp)));
  if (hide || vis <= 0) return null;
  return <AbsoluteFill style={{pointerEvents: 'none'}}><svg width={1920} height={1080}>
    <g transform={`translate(${120 - (1 - vis) * 300},${1150 + (1 - vis) * 40}) rotate(${10 - vis * 5})`}>
      <Egg x={0} y={0} s={0.82} look="finn" mood="neutral" talk={talk} pose="down" lookX={0.6} lookY={-0.2} />
    </g></svg></AbsoluteFill>; };

export const Badge: React.FC = () => <div style={{position: 'absolute', right: 34, top: 26, padding: '4px 12px', border: '3px solid rgba(255,255,255,0.55)', borderRadius: 8, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 20, color: 'rgba(255,255,255,0.7)', letterSpacing: 2}}>FINNOMICS</div>;
