// doc10 kit – "The Entire Financial Life of an American vs a Canadian".
// Two-country comparison helpers: flags, maple leaf, babies, split-screen sets, river map, dual dashboards,
// comparison bars, price tags and the simple analogies (bananas, hens/eggs, coins, houses).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, random} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, keys} from './lib';
import type {PersonLook} from './Person';

export const US = '#4f8fe8';
export const CA = '#e8504d';
export const USD = '#1d3f7a';
export const CAD = '#7a1f22';
export const INK = '#141414';

// ---------------------------------------------------------------- people
export const ALEX: PersonLook = {skin: '#f1c29c', hair: 'short', hairColor: '#4a2f1e', top: '#2f5fa8', bottom: '#2b3242', accent: '#9cc4ff', shoes: '#2a2d35'};
export const ALEX_WORK: PersonLook = {...ALEX, outfit: 'vest', top: '#dfe6ef', accent: '#2f5fa8', bottom: '#3a4150'};
export const ALEX_OLD: PersonLook = {...ALEX, hairColor: '#c9c6c0', old: true, glasses: true, top: '#46628c'};
export const ALEX_TEEN: PersonLook = {...ALEX, hair: 'cap', accent: '#2f5fa8', top: '#e9eef5'};
export const CHRIS: PersonLook = {skin: '#eab38f', hair: 'side', hairColor: '#b9874d', top: '#a8343a', bottom: '#2f2b32', accent: '#ffb3ae', shoes: '#2a2d35'};
export const CHRIS_WORK: PersonLook = {...CHRIS, outfit: 'vest', top: '#efe6e2', accent: '#a8343a', bottom: '#3d3940'};
export const CHRIS_OLD: PersonLook = {...CHRIS, hairColor: '#d6d2cc', old: true, glasses: true, top: '#8c4a4e'};
export const CHRIS_TEEN: PersonLook = {...CHRIS, hair: 'cap', accent: '#a8343a', top: '#f1ece6'};
export const WIFE_A: PersonLook = {skin: '#c98d68', hair: 'long', hairColor: '#2a1d17', top: '#5aa0a0', bottom: '#2c3446', accent: '#ffd27a'};
export const WIFE_C: PersonLook = {skin: '#f4cfb0', hair: 'bun', hairColor: '#7a4a2a', top: '#d98a3a', bottom: '#33303a', accent: '#ffe3a8'};
export const DOCTOR: PersonLook = {skin: '#a8714f', hair: 'short', hairColor: '#1a1414', outfit: 'scrubs', top: '#5fb0a8', bottom: '#4f9c94'};
export const NURSE: PersonLook = {skin: '#f0c4a4', hair: 'bun', hairColor: '#5a3a2a', outfit: 'scrubs', top: '#7a8fd8', bottom: '#6a7fc8'};
export const BOSS: PersonLook = {skin: '#e0b090', hair: 'bald', outfit: 'suit', top: '#3a3f4a', bottom: '#2a2e36', accent: '#c94a4a', glasses: true};
export const KID_A: PersonLook = {...ALEX, top: '#6aa8ff'};
export const KID_C: PersonLook = {...CHRIS, top: '#ff7d74'};

// ---------------------------------------------------------------- symbols
const LEAF: [number, number][] = [[0, -50], [8, -32], [18, -36], [14, -12], [30, -24], [34, -16], [48, -20], [42, -4], [50, 2], [26, 18], [30, 28], [4, 24], [4, 46], [-4, 46], [-4, 24], [-30, 28], [-26, 18], [-50, 2], [-42, -4], [-48, -20], [-34, -16], [-30, -24], [-14, -12], [-18, -36], [-8, -32]];
export const Leaf: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; rot?: number}> = ({x, y, s = 1, c = CA, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}><polygon points={LEAF.map((p) => p.join(',')).join(' ')} fill={c} /></g>
);
/** waving flag, centre (x,y), width w */
export const Flag: React.FC<{x: number; y: number; w?: number; kind: 'us' | 'ca'; o?: number; wave?: number; pole?: boolean}> = ({x, y, w = 120, kind, o = 1, wave = 1, pole = false}) => {
  const f = useCurrentFrame(); const h = kind === 'us' ? w * 0.53 : w * 0.5; const id = 'fl' + kind + Math.round(x) + Math.round(y);
  const sk = Math.sin(f / 9) * 3 * wave;
  return (
    <g transform={`translate(${x - w / 2},${y - h / 2})`} opacity={o}>
      {pole && <rect x={-6} y={-10} width={5} height={h * 3.2} fill="#c9c2b4" />}
      <defs><clipPath id={id}><path d={`M0 0 Q ${w / 2} ${sk} ${w} 0 L ${w} ${h} Q ${w / 2} ${h + sk} 0 ${h} Z`} /></clipPath>
        <linearGradient id={id + 'g'} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset={0.5 + Math.sin(f / 9) * 0.2} stopColor="#000" stopOpacity="0.18" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
      <g clipPath={`url(#${id})`}>
        {kind === 'us' ? <>
          {Array.from({length: 13}).map((_, i) => <rect key={i} x={0} y={(i * h) / 13} width={w} height={h / 13 + 0.5} fill={i % 2 ? '#f4f1ea' : '#b8323a'} />)}
          <rect x={0} y={0} width={w * 0.4} height={(h * 7) / 13} fill="#2b3f7a" />
          {Array.from({length: 20}).map((_, i) => <circle key={i} cx={w * 0.04 + (i % 5) * w * 0.08} cy={h * 0.06 + Math.floor(i / 5) * h * 0.12} r={w * 0.012} fill="#f4f1ea" />)}
        </> : <>
          <rect x={0} y={0} width={w} height={h} fill="#f4f1ea" /><rect x={0} y={0} width={w / 4} height={h} fill="#c8323a" /><rect x={(w * 3) / 4} y={0} width={w / 4} height={h} fill="#c8323a" />
          <Leaf x={w / 2} y={h / 2} s={h / 120} c="#c8323a" />
        </>}
        <rect x={0} y={0} width={w} height={h} fill={`url(#${id}g)`} />
      </g>
    </g>
  );
};

/** swaddled newborn (top view-ish), centre (x,y) */
export const Baby: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; sleep?: boolean; skin?: string; cry?: number}> = ({x, y, s = 1, c = US, o = 1, sleep = true, skin = '#f3c3a0', cry = 0}) => {
  const f = useCurrentFrame(); const br = 1 + Math.sin(f / 18) * 0.015;
  return (
    <g transform={`translate(${x},${y}) scale(${s * br},${s})`} opacity={o}>
      <ellipse cx={0} cy={70} rx={120} ry={18} fill="rgba(0,0,0,0.25)" />
      <path d="M -95 10 Q -110 80 -40 80 L 60 80 Q 120 70 110 10 Q 100 -40 40 -40 L -40 -40 Q -90 -40 -95 10 Z" fill={c} stroke={INK} strokeWidth={6} />
      <path d="M -60 -10 Q 0 30 70 -10" stroke="rgba(255,255,255,0.5)" strokeWidth={6} fill="none" />
      <circle cx={-10} cy={-60} r={52} fill={skin} stroke={INK} strokeWidth={6} />
      <path d="M -62 -70 Q -40 -128 20 -112 Q 48 -100 40 -70 Q 0 -104 -62 -70 Z" fill={c} stroke={INK} strokeWidth={6} />
      {sleep ? <><path d="M -32 -58 q 8 6 16 0" stroke={INK} strokeWidth={4} fill="none" /><path d="M 4 -58 q 8 6 16 0" stroke={INK} strokeWidth={4} fill="none" /></>
        : <><circle cx={-24} cy={-58} r={5} fill={INK} /><circle cx={12} cy={-58} r={5} fill={INK} /></>}
      <circle cx={-40} cy={-42} r={8} fill="#ee8466" opacity={0.5} /><circle cx={26} cy={-42} r={8} fill="#ee8466" opacity={0.5} />
      {cry > 0 ? <ellipse cx={-6} cy={-36} rx={8} ry={6 + cry * 4} fill="#6a2a2a" /> : <path d="M -14 -36 q 8 5 16 0" stroke={INK} strokeWidth={4} fill="none" />}
    </g>
  );
};

/** banana (for the tax analogy) */
export const Banana: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; c?: string}> = ({x, y, s = 1, rot = 0, o = 1, c = '#f5d14a'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -40 -10 Q 0 40 44 -16 Q 30 2 0 6 Q -24 4 -40 -10 Z" fill={c} stroke={INK} strokeWidth={3} />
    <path d="M -40 -10 l -6 -4" stroke="#6a4a1a" strokeWidth={4} /><path d="M 44 -16 l 4 -4" stroke="#6a4a1a" strokeWidth={4} />
  </g>
);
/** hen (compound growth analogy) */
export const Hen: React.FC<{x: number; y: number; s?: number; o?: number; c?: string; bob?: number}> = ({x, y, s = 1, o = 1, c = '#f4efe4', bob = 0}) => {
  const f = useCurrentFrame(); const b = Math.sin(f / 7 + bob) * 3;
  return (
    <g transform={`translate(${x},${y + b}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={36} rx={40} ry={6} fill="rgba(0,0,0,0.25)" />
      <path d="M -40 10 Q -46 -24 -10 -26 Q 14 -50 30 -30 Q 46 -16 40 10 Q 30 34 -10 34 Q -36 32 -40 10 Z" fill={c} stroke={INK} strokeWidth={3} />
      <path d="M -40 0 Q -60 -14 -52 -30 Q -44 -14 -34 -12" fill={c} stroke={INK} strokeWidth={3} />
      <circle cx={26} cy={-30} r={3} fill={INK} /><path d="M 36 -26 l 10 3 l -10 4 Z" fill="#f2a43a" stroke={INK} strokeWidth={2} />
      <path d="M 18 -44 q 4 -10 8 -2 q 4 -10 8 0 q 4 -6 4 4" fill="#d9483e" stroke={INK} strokeWidth={2} />
      <path d="M -4 34 v 8 M 8 34 v 8" stroke="#f2a43a" strokeWidth={3} />
    </g>
  );
};
export const Egg: React.FC<{x: number; y: number; s?: number; o?: number; gold?: boolean}> = ({x, y, s = 1, o = 1, gold}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><ellipse cx={0} cy={0} rx={12} ry={16} fill={gold ? '#f2c14b' : '#fbf3e3'} stroke={INK} strokeWidth={2.5} /><ellipse cx={-4} cy={-6} rx={3} ry={5} fill="#fff" opacity={0.6} /></g>
);

/** price tag (svg) */
export const Tag: React.FC<{x: number; y: number; text: string; c?: string; s?: number; rot?: number; o?: number; sub?: string}> = ({x, y, text, c = '#f4efe2', s = 1, rot = 0, o = 1, sub}) => {
  const w = 30 + text.length * 22;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d={`M -${w / 2} -34 L ${w / 2} -34 L ${w / 2 + 26} 0 L ${w / 2} 34 L -${w / 2} 34 Z`} fill={c} stroke={INK} strokeWidth={4} />
      <circle cx={w / 2 + 6} cy={0} r={6} fill="#20242c" />
      <text x={0} y={sub ? 4 : 12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#1b1a22">{text}</text>
      {sub && <text x={0} y={26} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={14} letterSpacing={2} fill="#5a5560">{sub}</text>}
    </g>
  );
};

// ---------------------------------------------------------------- backgrounds
/** soft cinematic backdrop tinted per side; side='both' = split blue/red */
export const DuoBg: React.FC<{seed?: string; split?: number; k?: number; dark?: number}> = ({seed = 'db', split = 1, k = 1, dark = 0}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #0b1322 0%, #070b14 100%)`}}>
      <AbsoluteFill style={{background: `radial-gradient(900px 700px at 26% 45%, rgba(79,143,232,${0.22 * split * k}), transparent 70%), radial-gradient(900px 700px at 74% 45%, rgba(232,80,77,${0.2 * split * k}), transparent 70%)`}} />
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 40}).map((_, i) => { const x = random(seed + 'x' + i) * 1920; const y = ((random(seed + 'y' + i) * 1080 - f * (0.15 + random(seed + 's' + i) * 0.3)) % 1080 + 1080) % 1080;
          return <circle key={i} cx={x} cy={y} r={1 + random(seed + 'r' + i) * 2.2} fill={x < 960 ? '#9cc4ff' : '#ffb3ae'} opacity={0.12 + 0.15 * Math.sin(f / 30 + i)} />; })}
      </svg>
      {dark > 0 && <AbsoluteFill style={{background: `rgba(0,0,0,${dark})`}} />}
    </AbsoluteFill>
  );
};

/** two halves with their own content (each child gets a 960×1080 svg-space), divider draws in */
export const Split: React.FC<{left: React.ReactNode; right: React.ReactNode; at?: number; labels?: boolean; lab?: [string, string]; div?: number; gap?: number}> = ({left, right, at = 0, labels = true, lab = ['ALEX · MICHIGAN', 'CHRIS · ONTARIO'], div = 1, gap = 0}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 20, easeOut);
  const lo = ramp(f, at + 8, at + 26, easeOut);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 960 - gap, height: 1080, overflow: 'hidden', transform: `translateX(${(1 - t) * -60}px)`, opacity: t}}>{left}</div>
      <div style={{position: 'absolute', left: 960 + gap, top: 0, width: 960 - gap, height: 1080, overflow: 'hidden', transform: `translateX(${(1 - t) * 60}px)`, opacity: t}}>{right}</div>
      {div > 0 && <div style={{position: 'absolute', left: 958, top: 540 - 540 * t, width: 4, height: 1080 * t, background: 'linear-gradient(180deg, transparent, rgba(238,242,247,0.55), transparent)', opacity: div}} />}
      {labels && <>
        <div style={{position: 'absolute', left: 0, width: 960, top: 128, textAlign: 'center', opacity: lo, fontFamily: F.head, fontWeight: 900, fontSize: 24, letterSpacing: 7, color: '#9cc4ff'}}>{lab[0]}</div>
        <div style={{position: 'absolute', left: 960, width: 960, top: 128, textAlign: 'center', opacity: lo, fontFamily: F.head, fontWeight: 900, fontSize: 24, letterSpacing: 7, color: '#ffb3ae'}}>{lab[1]}</div>
      </>}
    </AbsoluteFill>
  );
};

/** a half-panel svg (960 wide) */
export const Half: React.FC<{children: React.ReactNode; tint?: 'us' | 'ca'; o?: number}> = ({children, tint, o = 1}) => (
  <div style={{position: 'absolute', inset: 0, opacity: o}}>
    {tint && <div style={{position: 'absolute', inset: 0, background: tint === 'us' ? 'radial-gradient(700px 600px at 50% 55%, rgba(79,143,232,0.22), transparent 70%)' : 'radial-gradient(700px 600px at 50% 55%, rgba(232,80,77,0.2), transparent 70%)'}} />}
    <svg width="960" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>
  </div>
);

/** top-down map: Michigan (left) / Detroit River / Ontario (right) */
export const RiverMap: React.FC<{p?: number; pins?: number; label?: number; night?: number}> = ({p = 1, pins = 1, label = 1, night = 0}) => {
  const f = useCurrentFrame();
  const river = 'M 860 -20 C 900 160 820 300 900 470 C 960 600 1040 700 1000 860 C 980 960 1020 1040 1060 1100 L 1160 1100 C 1120 1020 1100 940 1120 860 C 1150 700 1080 590 1020 470 C 960 330 1030 170 990 -20 Z';
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="rmL" x1="0" x2="1"><stop offset="0" stopColor="#24354f" /><stop offset="1" stopColor="#2e4566" /></linearGradient>
        <linearGradient id="rmR" x1="0" x2="1"><stop offset="0" stopColor="#4f2b33" /><stop offset="1" stopColor="#3b2229" /></linearGradient>
        <linearGradient id="rmW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a6f9a" /><stop offset="1" stopColor="#1d4f78" /></linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#rmL)" />
      <path d={`M 990 -20 C 1030 170 960 330 1020 470 C 1080 590 1150 700 1120 860 C 1100 940 1120 1020 1160 1100 L 1940 1100 L 1940 -20 Z`} fill="url(#rmR)" />
      {Array.from({length: 26}).map((_, i) => <rect key={'gl' + i} x={i * 80 - 40} y={0} width={1} height={1080} fill="#fff" opacity={0.03} />)}
      {Array.from({length: 14}).map((_, i) => <rect key={'gh' + i} x={0} y={i * 80} width={1920} height={1} fill="#fff" opacity={0.03} />)}
      {/* towns as light clusters */}
      {Array.from({length: 70}).map((_, i) => { const left = i < 40; const x = left ? 300 + random('mx' + i) * 520 : 1180 + random('mx' + i) * 560; const y = 200 + random('my' + i) * 700;
        return <circle key={'t' + i} cx={x} cy={y} r={2 + random('mr' + i) * 3} fill={left ? '#9cc4ff' : '#ffb3ae'} opacity={(0.25 + 0.5 * night) * (0.6 + 0.4 * Math.sin(f / 20 + i))} />; })}
      <path d={river} fill="url(#rmW)" opacity={clamp01(p * 1.5)} />
      <path d={river} fill="none" stroke="#7fc4ef" strokeWidth={3} opacity={0.6 * p} strokeDasharray="14 10" strokeDashoffset={-f * 0.8} />
      {label > 0 && <g opacity={label}>
        <text x={660} y={180} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={56} letterSpacing={14} fill="#cfe2ff" opacity={0.85}>MICHIGAN</text>
        <text x={560} y={220} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} letterSpacing={6} fill="#9cc4ff">UNITED STATES</text>
        <text x={1400} y={180} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={56} letterSpacing={14} fill="#ffd6d3" opacity={0.85}>ONTARIO</text>
        <text x={1480} y={220} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} letterSpacing={6} fill="#ffb3ae">CANADA</text>
        <text transform="translate(1000,640) rotate(66)" textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={8} fill="#bfe3ff">DETROIT RIVER</text>
      </g>}
      {pins > 0 && <g opacity={pins}>
        <g transform={`translate(760,${560 - 20 * pins})`}><circle r={16} fill={US} stroke="#fff" strokeWidth={4} /><circle r={40 + (f % 60)} fill="none" stroke={US} strokeWidth={3} opacity={1 - (f % 60) / 60} /><text y={-34} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#fff">ALEX</text></g>
        <g transform={`translate(1260,${600 - 20 * pins})`}><circle r={16} fill={CA} stroke="#fff" strokeWidth={4} /><circle r={40 + ((f + 30) % 60)} fill="none" stroke={CA} strokeWidth={3} opacity={1 - ((f + 30) % 60) / 60} /><text y={-34} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#fff">CHRIS</text></g>
      </g>}
    </svg>
  );
};

/** generic interior: back wall + floor with a window and soft light */
export const Room: React.FC<{wall?: string; floor?: string; win?: boolean; light?: string; night?: boolean; seed?: string; y?: number}> = ({wall = '#2a3446', floor = '#1a1f2a', win = true, light = 'rgba(255,220,160,0.18)', night = false, y = 820}) => {
  const f = useCurrentFrame();
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <defs><linearGradient id={'rw' + wall} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall} /><stop offset="1" stopColor={sh(wall, 0.7)} /></linearGradient></defs>
      <rect width="1920" height={y} fill={`url(#rw${wall})`} />
      <rect y={y} width="1920" height={1080 - y} fill={floor} />
      <rect y={y} width="1920" height={10} fill="rgba(0,0,0,0.3)" />
      {win && <g transform="translate(1340,200)">
        <rect width={360} height={330} rx={8} fill={night ? '#0e1a30' : '#9fc8e8'} stroke="#e8e2d4" strokeWidth={14} />
        {night ? Array.from({length: 12}).map((_, i) => <circle key={i} cx={30 + random('ws' + i) * 300} cy={30 + random('wy' + i) * 270} r={1.6} fill="#fff" opacity={0.5 + 0.4 * Math.sin(f / 20 + i)} />)
          : <><circle cx={260} cy={90} r={40} fill="#fff6d8" opacity={0.8} /><ellipse cx={120 + (f * 0.2) % 200} cy={120} rx={70} ry={20} fill="#fff" opacity={0.6} /></>}
        <rect x={173} y={0} width={14} height={330} fill="#e8e2d4" /><rect x={0} y={158} width={360} height={14} fill="#e8e2d4" />
      </g>}
      <ellipse cx={1500} cy={y + 60} rx={500} ry={70} fill={light} />
      <rect width="1920" height="1080" fill="url(#none)" />
    </svg>
  );
};
export const sh = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16); const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

// ---------------------------------------------------------------- money displays
export const fmtMoney = (v: number, cur: 'US' | 'CA' | '' = '') => {
  const neg = v < 0; const a = Math.abs(Math.round(v));
  const s = a >= 1e6 ? (a / 1e6).toFixed(a >= 1e7 ? 1 : 2) + 'M' : a.toLocaleString('en-US');
  return (neg ? '−' : '') + (cur === 'CA' ? 'CA$' : '$') + s;
};

/** big animated amount (HTML), centred at x */
export const Amount: React.FC<{x: number; y: number; at: number; to: number; cur?: 'US' | 'CA'; dur?: number; size?: number; label?: string; color?: string; out?: number; from?: number; sub?: string}> = ({x, y, at, to, cur = 'US', dur = 40, size = 110, label, color, out, from = 0, sub}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 14, easeOut) * (out === undefined ? 1 : 1 - ramp(f, out, out + 12)); if (t <= 0) return null;
  const v = from + (to - from) * ramp(f, at, at + dur, easeOut); const c = color ?? (cur === 'US' ? '#9cc4ff' : '#ffb3ae');
  return (
    <div style={{position: 'absolute', left: x - 450, width: 900, top: y, textAlign: 'center', opacity: t, transform: `scale(${0.88 + 0.12 * t})`}}>
      {label && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: c, textTransform: 'uppercase', marginBottom: 6}}>{label}</div>}
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: size, color: T.text, lineHeight: 1, textShadow: `0 0 40px ${c}77, 0 4px 18px rgba(0,0,0,0.8)`, fontVariantNumeric: 'tabular-nums'}}>{fmtMoney(v, cur)}</div>
      {sub && <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: T.muted, marginTop: 10}}>{sub}</div>}
    </div>
  );
};

/** paired horizontal bars US vs CA (svg) */
export const PairBars: React.FC<{x: number; y: number; w: number; a: number; b: number; max: number; p: number; la: string; lb: string; h?: number; title?: string; na?: string; nb?: string; ca?: string; cb?: string}> = ({x, y, w, a, b, max, p, la, lb, h = 64, title, na = 'ALEX', nb = 'CHRIS', ca = US, cb = CA}) => (
  <g transform={`translate(${x},${y})`}>
    {title && <text x={0} y={-24} fontFamily={F.head} fontWeight={800} fontSize={24} letterSpacing={5} fill={T.muted}>{title}</text>}
    <rect x={0} y={0} width={w} height={h} rx={h / 2} fill="rgba(255,255,255,0.06)" />
    <rect x={0} y={0} width={Math.max(h, (w * a * p) / max)} height={h} rx={h / 2} fill={ca} />
    <text x={22} y={h * 0.66} fontFamily={F.head} fontWeight={900} fontSize={h * 0.46} fill="#fff">{na}</text>
    <text x={w + 20} y={h * 0.68} fontFamily={F.head} fontWeight={900} fontSize={h * 0.56} fill="#cfe2ff" opacity={clamp01(p * 2 - 0.6)}>{la}</text>
    <rect x={0} y={h + 22} width={w} height={h} rx={h / 2} fill="rgba(255,255,255,0.06)" />
    <rect x={0} y={h + 22} width={Math.max(h, (w * b * p) / max)} height={h} rx={h / 2} fill={cb} />
    <text x={22} y={h + 22 + h * 0.66} fontFamily={F.head} fontWeight={900} fontSize={h * 0.46} fill="#fff">{nb}</text>
    <text x={w + 20} y={h + 22 + h * 0.68} fontFamily={F.head} fontWeight={900} fontSize={h * 0.56} fill="#ffd6d3" opacity={clamp01(p * 2 - 0.6)}>{lb}</text>
  </g>
);

/** stack of coins (svg) with n coins visible, centre-bottom (x,y) */
export const CoinStack: React.FC<{x: number; y: number; n: number; max?: number; c?: string; r?: number; o?: number}> = ({x, y, n, max = 30, c = '#e8b94a', r = 34, o = 1}) => {
  const k = Math.min(max, Math.max(0, n)); const full = Math.floor(k); const fr = k - full;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {Array.from({length: full + (fr > 0 ? 1 : 0)}).map((_, i) => { const yy = -i * (r * 0.32); const oo = i === full ? fr : 1;
        return <g key={i} opacity={oo}><ellipse cx={0} cy={yy} rx={r} ry={r * 0.34} fill={sh(c, 0.75)} stroke={INK} strokeWidth={2} /><ellipse cx={0} cy={yy - 5} rx={r} ry={r * 0.34} fill={c} stroke={INK} strokeWidth={2} /></g>; })}
    </g>
  );
};

/** generic modern house front (svg), base centre (x,y), w≈420*s */
export const Home: React.FC<{x: number; y: number; s?: number; c?: string; roof?: string; lit?: number; o?: number; sold?: number; door?: string}> = ({x, y, s = 1, c = '#d9d2c4', roof = '#4a5160', lit = 0.4, o = 1, sold = 0, door = '#7a4a3a'}) => {
  const win = `rgba(255,214,130,${0.25 + 0.7 * lit})`;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={260} ry={18} fill="rgba(0,0,0,0.3)" />
      <rect x={-200} y={-230} width={400} height={230} fill={c} stroke={INK} strokeWidth={6} />
      <rect x={-200} y={-230} width={400} height={230} fill="url(#none)" />
      <path d="M -236 -226 L 0 -360 L 236 -226 Z" fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={110} y={-340} width={40} height={80} fill={sh(roof, 0.8)} stroke={INK} strokeWidth={5} />
      <rect x={-160} y={-180} width={100} height={80} fill={win} stroke={INK} strokeWidth={5} /><rect x={60} y={-180} width={100} height={80} fill={win} stroke={INK} strokeWidth={5} />
      <rect x={-36} y={-120} width={72} height={120} fill={door} stroke={INK} strokeWidth={5} /><circle cx={22} cy={-60} r={5} fill="#e8c46a" />
      <rect x={-200} y={-230} width={400} height={18} fill="rgba(0,0,0,0.15)" />
      {sold > 0 && <g transform={`translate(260,-40) rotate(-6)`} opacity={sold}><rect x={-6} y={-10} width={10} height={60} fill="#6a4a2a" /><rect x={-60} y={-90} width={120} height={70} rx={6} fill="#f4efe2" stroke={INK} strokeWidth={4} /><text x={0} y={-44} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#c8323a">SOLD</text></g>}
    </g>
  );
};

// ---------------------------------------------------------------- dashboards
export type DashV = {age: number; sal: number; bank: number; tax: number; debt: number; inv: number; net: number; fam: number};
const ROWS: [keyof DashV, string][] = [['sal', 'Salary'], ['bank', 'Bank'], ['tax', 'Taxes paid'], ['debt', 'Debt'], ['inv', 'Investments'], ['net', 'Net worth']];
export const DashPanel: React.FC<{who: 'U' | 'C'; v: DashV; x: number; y: number; o?: number; flash?: Partial<Record<keyof DashV, number>>; w?: number}> = ({who, v, x, y, o = 1, flash = {}, w = 340}) => {
  const c = who === 'U' ? US : CA; const cur = who === 'U' ? 'US' : 'CA';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, padding: '14px 18px 12px', borderRadius: 16, boxSizing: 'border-box',
      background: 'linear-gradient(160deg, rgba(14,22,38,0.9), rgba(6,9,16,0.92))', border: `1.5px solid ${c}88`, boxShadow: `0 16px 40px rgba(0,0,0,0.55), 0 0 30px ${c}22`}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <svg width="42" height="24" style={{overflow: 'visible'}}><Flag x={21} y={12} w={40} kind={who === 'U' ? 'us' : 'ca'} wave={0.4} /></svg>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 24, color: T.text}}>{who === 'U' ? 'ALEX' : 'CHRIS'}</div>
        </div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 18, color: c, letterSpacing: 2}}>AGE {Math.round(v.age)}</div>
      </div>
      {v.fam > 0.5 && <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 13, color: T.muted, marginTop: -4, marginBottom: 6}}>parents' tab (family costs & benefits)</div>}
      {ROWS.map(([k, lab]) => { const val = v[k] as number; const fl = flash[k] ?? 0; const neg = k === 'debt' ? val > 0 : val < 0;
        return (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '4px 6px', borderRadius: 6, background: fl > 0 ? `rgba(${who === 'U' ? '79,143,232' : '232,80,77'},${0.35 * fl})` : undefined,
            borderTop: k === 'net' ? '1px solid rgba(255,255,255,0.15)' : undefined, marginTop: k === 'net' ? 4 : 0}}>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: k === 'net' ? 18 : 16, color: k === 'net' ? T.text : T.muted}}>{lab}</div>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: k === 'net' ? 21 : 18, color: neg ? '#ff8f8a' : k === 'net' ? '#ffe2a0' : T.text, fontVariantNumeric: 'tabular-nums'}}>{k === 'sal' && val === 0 ? '—' : fmtMoney(val, cur)}</div>
          </div>
        );
      })}
    </div>
  );
};

/** interpolate dashboard values from keyframes [[frame, DashV], …] (age snaps) */
export const dashAt = (f: number, kfs: [number, DashV][]): {v: DashV; flash: Partial<Record<keyof DashV, number>>} => {
  if (!kfs.length) return {v: {age: 0, sal: 0, bank: 0, tax: 0, debt: 0, inv: 0, net: 0, fam: 1}, flash: {}};
  let i = 0; while (i + 1 < kfs.length && kfs[i + 1][0] <= f) i++;
  const [f0, cur] = kfs[i]; const prev = i > 0 ? kfs[i - 1][1] : cur;
  const t = easeOut(clamp01((f - f0) / 36));
  const v = {} as DashV; const flash: Partial<Record<keyof DashV, number>> = {};
  (Object.keys(cur) as (keyof DashV)[]).forEach((k) => {
    v[k] = k === 'age' || k === 'fam' ? cur[k] : prev[k] + (cur[k] - prev[k]) * t;
    if (k !== 'age' && k !== 'fam' && prev[k] !== cur[k]) flash[k] = 1 - clamp01((f - f0 - 20) / 40);
  });
  return {v, flash};
};

export {keys, easeOutBack, random};
