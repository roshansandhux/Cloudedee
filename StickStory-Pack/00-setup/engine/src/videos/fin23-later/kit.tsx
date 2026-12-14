// fin23 "LATER." – Finnomics animated SHORT FILM kit (new film style, owner request 2026-12-14: model on minimalist
// self-improvement animated shorts – dark moody rooms, boiling hand-drawn ink lines, a lone egg-head hero, an inner monster,
// one-word chapter cards with a full stop). Everything drawn in code. Own character designs (not copied).
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, staticFile} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {PH_WOFF2} from './fontdata';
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
if (typeof window !== 'undefined' && !(window as any).__phLoaded) { (window as any).__phLoaded = true; const h = delayRender('PatrickHand font');
  const ff = new (window as any).FontFace('PatrickHand', `url(${PH_WOFF2})`); ff.load().then((f: any) => { (document as any).fonts.add(f); continueRender(h); }).catch((e: any) => { console.error('font fail', e); continueRender(h); }); }
export const FontFace: React.FC = () => <style>{`@font-face{font-family:'PatrickHand';src:url(${PH_WOFF2}) format('woff2');}`}</style>;

/** boiling hand-drawn line filter (seed changes every 4 frames) + film grain. Put once per frame. */
export const InkDefs: React.FC = () => { const {f} = useSec(); const seed = Math.floor(f / 4) % 7;
  return <svg width={0} height={0} style={{position: 'absolute'}}><defs>
    <filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={seed} /><feDisplacementMap in="SourceGraphic" scale={2} /></filter>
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

// ---------- the bean hero (one-piece head+body, thin limbs; own design) ----------
export type Mood = 'neutral' | 'worried' | 'sad' | 'angry' | 'happy' | 'shock' | 'tired' | 'determined' | 'smile';
export type Arm = [number, number]; // shoulder angle, elbow angle (deg, 0 = hanging down, positive = swings forward/right)
export const POSE: Record<string, {l: Arm; r: Arm}> = {
  down: {l: [-6, 0], r: [6, 0]}, phone: {l: [-6, 0], r: [40, 100]}, hold: {l: [30, 60], r: [30, 60]}, point: {l: [-6, 0], r: [95, 0]},
  shrug: {l: [-55, -70], r: [55, 70]}, fist: {l: [20, 90], r: [90, 0]}, cup: {l: [-6, 0], r: [40, 110]}, wave: {l: [-6, 0], r: [150, -30]}, chin: {l: [-6, 0], r: [30, 140]},
  hug: {l: [40, 80], r: [40, 80]}, guard: {l: [50, 110], r: [40, 120]}, reach: {l: [-6, 0], r: [80, 10]}, up: {l: [-160, 0], r: [160, 0]},
};
export type Look = 'you' | 'finn' | 'old' | 'friend';
const LEG = (sit: boolean | undefined, walk: number, lie: boolean) => {
  if (sit) return 'M-16,-56 L-14,-20 L40,-22 M16,-56 L18,-20 L72,-22';
  const a = Math.sin(walk) * 26, b = -a;
  const p = (hx: number, ang: number) => { const r = (ang * Math.PI) / 180; const kx = hx + Math.sin(r) * 30, ky = -56 + Math.cos(r) * 30; return `M${hx},-56 L${kx},${ky} L${kx + Math.sin(r * 0.6) * 28},${ky + 28}`; };
  void lie; return `${p(-14, a)} ${p(14, b)}`;
};
export const Egg: React.FC<{x: number; y: number; s?: number; mood?: Mood; talk?: number; look?: Look; pose?: string; lookX?: number; lookY?: number; sit?: boolean; body?: boolean; sweat?: boolean; flip?: boolean; prop?: React.ReactNode; glow?: string; tilt?: number; walk?: number; band?: string; arms?: {l: Arm; r: Arm}}> =
  ({x, y, s = 1, mood = 'neutral', talk = 0, look = 'you', pose = 'down', lookX = 0, lookY = 0, sit, body = true, sweat, flip, prop, glow, tilt = 0, walk = 0, band, arms}) => {
    const {f, s: sec} = useSec();
    const blink = (f + Math.round(x)) % 107 < 4 ? 0.15 : 1;
    const br = Math.sin(sec * 1.7 + x) * 1.8;
    const P = arms ?? POSE[pose] ?? POSE.down;
    const limb = (x0: number, y0: number, [sh, el]: Arm, side: number) => { const a1 = (sh * Math.PI) / 180, a2 = ((sh + el) * Math.PI) / 180;
      const x1 = x0 + Math.sin(a1) * 52 * side, y1 = y0 + Math.cos(a1) * 52, x2 = x1 + Math.sin(a2) * 48 * side, y2 = y1 + Math.cos(a2) * 48; return {d: `M${x0},${y0} L${x1},${y1} L${x2},${y2}`, hx: x2, hy: y2}; };
    const A = limb(-40, -150 + br, P.l, 1), B = limb(40, -150 + br, P.r, 1);
    const bw: Record<Mood, [number, number]> = {neutral: [0, 0], worried: [-7, 4], sad: [-6, 5], angry: [8, -5], happy: [-3, -3], shock: [-10, -9], tired: [3, 3], determined: [7, -4], smile: [-2, -2]};
    const [bi, bo] = bw[mood] ?? [0, 0];
    const eyH = (mood === 'tired' ? 3 : mood === 'shock' ? 11 : 8) * blink; const open = talk * 11;
    const mouth = mood === 'happy' || mood === 'smile' ? `M-13,-184 Q0,${-174 + open} 13,-184` : mood === 'sad' || mood === 'worried' ? `M-11,-178 Q0,${-186 - open * 0.2} 11,-178` : mood === 'angry' || mood === 'determined' ? `M-12,-181 L12,-181` : `M-9,-181 L9,-181`;
    const bodyD = `M0,${-272 + br} C52,${-272 + br} 60,-210 58,-160 C56,-108 52,-70 36,-56 L-36,-56 C-52,-70 -56,-112 -58,-162 C-60,-214 -52,${-272 + br} 0,${-272 + br} Z`;
    const stroke = (d: string, w = 9) => <><path d={d} stroke={INK} strokeWidth={w + 6} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={look === 'old' ? '#e2dccf' : PAPER} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
    return <g transform={`translate(${x},${y}) rotate(${tilt}) scale(${flip ? -s : s},${s})`}>
      {glow && <ellipse cx={30} cy={-170} rx={120} ry={140} fill={glow} opacity={0.07} />}
      {body && stroke(LEG(sit, walk, false), 10)}
      {body && stroke(A.d)}
      <path d={bodyD} fill="url(#egg)" stroke={INK} strokeWidth={5} />
      {look === 'old' && <path d={`M-20,${-268 + br} Q0,${-280 + br} 20,${-268 + br}`} stroke="#9a948a" strokeWidth={4} fill="none" />}
      {look === 'finn' && <><path d={`M-26,${-262 + br} L-22,${-296 + br} L-8,${-272 + br} L2,${-304 + br} L12,${-272 + br} L28,${-294 + br} L28,${-260 + br} Q0,${-276 + br} -26,${-262 + br} Z`} fill="#4a2d1a" stroke={INK} strokeWidth={4} />
        {[-26, -20, 20, 26].map((fx, i) => <circle key={i} cx={fx} cy={-196 + (i % 2) * 4} r={2} fill="#b8684a" />)}
        <path d="M-14,-150 L0,-142 L-14,-134 Z M14,-150 L0,-142 L14,-134 Z" fill="#d8302f" stroke={INK} strokeWidth={2.5} /></>}
      {band && <><path d={`M-56,${-238 + br} Q0,${-250 + br} 56,${-238 + br} L57,${-224 + br} Q0,${-236 + br} -57,${-224 + br} Z`} fill={band} stroke={INK} strokeWidth={3} />
        <path d={`M-54,${-230 + br} Q-78,${-226 + br + Math.sin(sec * 9) * 6} -92,${-212 + br + Math.sin(sec * 9 + 1) * 8} M-54,${-228 + br} Q-72,${-214 + br} -84,${-196 + br + Math.sin(sec * 8) * 6}`} stroke={band} strokeWidth={7} fill="none" strokeLinecap="round" /></>}
      <g transform={`translate(${lookX * 5},${br + lookY * 3})`}>
        {[-1, 1].map((d) => <g key={d}>
          <ellipse cx={d * 16} cy={-212} rx={5.5} ry={eyH} fill={INK} />
          <path d={`M${d * 30},${-232 + bo} L${d * 7},${-232 + bi}`} stroke={look === 'old' ? '#8a847a' : INK} strokeWidth={5} strokeLinecap="round" />
        </g>)}
        {mood === 'tired' && [-1, 1].map((d) => <path key={d} d={`M${d * 24},-206 Q${d * 16},-200 ${d * 8},-206`} stroke="#9a9488" strokeWidth={2.5} fill="none" />)}
        {open > 2 && mood !== 'happy' && mood !== 'smile' ? <ellipse cx={0} cy={-180} rx={7 + open * 0.25} ry={open * 0.45 + 2} fill="#3a1418" stroke={INK} strokeWidth={3} />
          : <path d={mouth} stroke={INK} strokeWidth={4} fill={mood === 'happy' ? '#3a1418' : 'none'} strokeLinecap="round" />}
        {mood === 'angry' && <path d="M-12,-181 L-6,-184 L0,-181 L6,-184 L12,-181" stroke={INK} strokeWidth={2.5} fill="none" />}
        {sweat && <path d="M40,-236 Q46,-224 40,-218 Q34,-224 40,-236 Z" fill="#9fd4ff" stroke={INK} strokeWidth={2.5} />}
      </g>
      {body && stroke(B.d)}
      {body && prop && <g transform={`translate(${B.hx},${B.hy})`}>{prop}</g>}
    </g>; };

// ---------- LATER, the shadow (a dark copy of the hero with a magenta glow) ----------
export const Later: React.FC<{x: number; y: number; s?: number; talk?: number; eyes?: number; mood?: 'sly' | 'smug' | 'mad' | 'small'; arm?: number; flip?: boolean}> = ({x, y, s = 1, talk = 0, eyes = 1, mood = 'sly', arm = 0, flip}) => {
  const {s: sec} = useSec(); const sw = Math.sin(sec * 1.2) * 3; const k = 1.9 * s;
  const d = `M0,-276 C58,-276 66,-212 64,-160 C62,-104 58,-66 40,-54 L44,0 L18,0 L14,-50 L-14,-50 L-18,0 L-44,0 L-40,-54 C-58,-66 -62,-108 -64,-164 C-66,-214 -58,-276 0,-276 Z`;
  const op = talk * 12; const lid = mood === 'mad' ? 6 : mood === 'smug' ? 4 : 2;
  return <g transform={`translate(${x},${y + 60}) scale(${flip ? -k : k},${k}) rotate(${sw * 0.4})`}>
    <g filter="url(#glowM)"><path d={d} fill="none" stroke={MAG} strokeWidth={4} opacity={0.9} /></g>
    <path d={d} fill="#060508" />
    <path d={`M-44,-150 Q-${90 + arm * 40},${-120 - arm * 60} -${96 + arm * 70},${-70 - arm * 90}`} stroke="#060508" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d={`M44,-150 Q${80},-110 ${70},-60`} stroke="#060508" strokeWidth={14} fill="none" strokeLinecap="round" />
    {eyes > 0 && <g opacity={eyes} filter="url(#glowS)">
      {[-1, 1].map((q) => <path key={q} d={`M${q * 6},${-214 + lid} L${q * 30},${-220 - lid * 0.3} Q${q * 20},${-206} ${q * 6},${-214 + lid} Z`} fill={MAG} />)}
      {mood !== 'small' && <path d={`M-24,-186 Q0,${-172 + op} 24,-186 Q0,${-180 + op * 0.3} -24,-186 Z`} fill={MAG} opacity={0.85} />}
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
export const Bed: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 900}) => <g transform={`translate(${x},${y})`}>
  <rect x={-w / 2} y={-70} width={w} height={46} rx={6} fill="#2a2b31" stroke={INK} strokeWidth={4} />
  <rect x={-w / 2 + 10} y={-24} width={14} height={24} fill="#2a2b31" /><rect x={w / 2 - 24} y={-24} width={14} height={24} fill="#2a2b31" />
  <rect x={-w / 2 - 16} y={-190} width={22} height={190} rx={8} fill="#2f3036" stroke={INK} strokeWidth={4} />
  <ellipse cx={-w / 2 + 90} cy={-82} rx={78} ry={22} fill="#5a5f6e" stroke={INK} strokeWidth={4} />
  <path d={`M${-w / 2 + 150},-70 Q${-w / 2 + 170},-108 ${-w / 2 + 260},-104 L${w / 2 - 10},-96 Q${w / 2 + 6},-84 ${w / 2},-44 L${-w / 2 + 150},-44 Z`} fill="#2c3550" stroke={INK} strokeWidth={4} />
</g>;
/** blanket drawn OVER a lying hero (same shape as Bed's blanket) */
export const Blanket: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 900}) => <g transform={`translate(${x},${y})`}><path d={`M${-w / 2 + 150},-70 Q${-w / 2 + 170},-112 ${-w / 2 + 260},-108 L${w / 2 - 10},-96 Q${w / 2 + 6},-84 ${w / 2},-44 L${-w / 2 + 150},-44 Z`} fill="#2c3550" stroke={INK} strokeWidth={4} /></g>;
/** hero lying on the bed's pillow: use with <Bed x w/> then <Blanket/> */
export const lieX = (bedX: number, w: number) => bedX - w / 2 + 90 + 212;
export const Room: React.FC<{tone?: 'night' | 'dawn' | 'warm' | 'blue'; window?: boolean; lamp?: number}> = ({tone = 'night', window = true, lamp = 0}) => {
  const bg = {night: '#1b1b1e', dawn: '#221c22', warm: '#221d1a', blue: '#181b22'}[tone];
  return <g>
    <rect x={-600} y={-400} width={3120} height={1260} fill={bg} />
    <rect x={-600} y={860} width={3120} height={600} fill="#121214" />
    <path d="M-600,860 L2520,860" stroke="#4a4a52" strokeWidth={3} />
    {window && <g transform="translate(1480,200)">
      <path d={`M-90,-90 L90,-90 L-260,660 L-760,660 Z`} fill={tone === 'dawn' ? '#ffb27a' : tone === 'warm' ? '#ffd28a' : '#cfd8ff'} opacity={0.05} />
      <rect x={-90} y={-90} width={180} height={180} fill={tone === 'dawn' ? '#6a4a5a' : tone === 'warm' ? '#7a5a3a' : '#0d0f16'} stroke="#b9b3a8" strokeWidth={5} />
      <path d="M0,-90 L0,90 M-90,0 L90,0" stroke="#b9b3a8" strokeWidth={5} />
      {tone !== 'dawn' && tone !== 'warm' && <circle cx={40} cy={-45} r={15} fill="#f2f2f2" />}</g>}
    {lamp > 0 && <ellipse cx={500} cy={640} rx={620} ry={420} fill={WARM} opacity={0.08 * lamp} />}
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
    <g transform={`translate(${120 - (1 - vis) * 300},${1120 + (1 - vis) * 40}) rotate(${10 - vis * 5})`}>
      <Egg x={0} y={0} s={0.82} look="finn" mood="neutral" talk={talk} pose="down" lookX={0.6} lookY={-0.2} />
    </g></svg></AbsoluteFill>; };

export const Badge: React.FC = () => <div style={{position: 'absolute', right: 34, top: 26, padding: '4px 12px', border: '3px solid rgba(255,255,255,0.55)', borderRadius: 8, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 20, color: 'rgba(255,255,255,0.7)', letterSpacing: 2}}>FINNOMICS</div>;
