// doc12 kit: a world with and without the Sun. SVG pieces unless noted (HTML = Town/Farm/Room/Control/Window full-frame sets).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, clamp01, ramp} from './lib';
import {INK, mix, sh} from './life';
import type {PersonLook} from './Person';

export {INK, mix, sh};
const uid = () => 'n' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
const S = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---------- cast (all fictional) ----------
export const NORA: PersonLook = {skin: '#c98d68', hair: 'bun', hairColor: '#2a1d17', outfit: 'shirt', top: '#2f8f8a', bottom: '#2c3446', accent: '#f2b84b'};
export const NORA_COLD: PersonLook = {...NORA, hair: 'scarf', accent: '#c94f4f', top: '#5a4a7a'};
export const LILY: PersonLook = {skin: '#d9a07a', hair: 'long', hairColor: '#3a2419', outfit: 'dress', top: '#f2b84b', bottom: '#e0903a', shoes: '#c94f4f'};
export const LILY_COLD: PersonLook = {...LILY, hair: 'scarf', accent: '#e4576b', outfit: 'shirt', top: '#4f8fd0', bottom: '#33405a'};
export const JOE: PersonLook = {skin: '#b97f5c', hair: 'cap', hairColor: '#d8d4cc', accent: '#3f7a4a', outfit: 'vest', top: '#b8443c', bottom: '#3a4a6a', old: true, mustache: true};
export const JOE_COLD: PersonLook = {...JOE, outfit: 'shirt', top: '#7a5a3a', accent: '#8a3a34'};
export const AMA: PersonLook = {skin: '#7a4a30', hair: 'curly', hairColor: '#17110f', outfit: 'shirt', top: '#2f4fa0', bottom: '#8a8f9c', accent: '#f2b84b'};
export const NEIGH: PersonLook[] = [
  {skin: '#f0c3a0', hair: 'bald', old: true, glasses: true, top: '#6a8a5a', bottom: '#4a4038'}, {skin: '#8d5a3c', hair: 'short', top: '#c9703a', bottom: '#2c3446'}, {skin: '#e8b48f', hair: 'bun', hairColor: '#a5482e', top: '#7a5cc9', bottom: '#333a4c'},
  {skin: '#d9a07a', hair: 'side', hairColor: '#4a3226', top: '#3c78c8', bottom: '#3a3440', beard: true}, {skin: '#5f3a26', hair: 'scarf', accent: '#e8b13c', outfit: 'robe', top: '#3f7f78', bottom: '#3f7f78'}];

const isDark = (c: string) => { const h = c.length === 4 ? c.slice(1).split('').map((x) => x + x).join('') : c.slice(1); const n = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); return c[0] === '#' && n[0] * 0.3 + n[1] * 0.59 + n[2] * 0.11 < 115; };
export const Tx: React.FC<{x: number; y: number; t: string; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; w?: number}> = ({x, y, t, s = 30, c = '#fff', a = 'middle', o = 1, w = 900}) => (
  <text x={x} y={y} textAnchor={a} fontFamily="Montserrat" fontWeight={w} fontSize={s} fill={c} opacity={o} style={isDark(c) ? undefined : {paintOrder: 'stroke', stroke: 'rgba(5,8,15,0.55)', strokeWidth: s * 0.12}}>{t}</text>
);

// ---------- space ----------
export const SunBall: React.FC<{x: number; y: number; r?: number; k?: number; face?: boolean}> = ({x, y, r = 120, k = 1, face}) => {
  const f = useCurrentFrame(); const id = uid(); if (k <= 0) return null;
  return (
    <g transform={`translate(${x},${y})`} opacity={k}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#ffd873" stopOpacity={0.75} /><stop offset="0.4" stopColor="#ff9d3a" stopOpacity={0.28} /><stop offset="1" stopColor="#ff7a2a" stopOpacity={0} /></radialGradient><radialGradient id={id + 'b'} cx="0.4" cy="0.38"><stop offset="0" stopColor="#fffbe2" /><stop offset="0.55" stopColor="#ffd75e" /><stop offset="1" stopColor="#ff9a32" /></radialGradient></defs>
      <circle r={r * (3 + 0.08 * Math.sin(f / 13))} fill={`url(#${id})`} />
      <g transform={`rotate(${f * 0.12})`}>{Array.from({length: 16}).map((_, i) => { const l = r * (1.28 + 0.14 * Math.sin(f / 11 + i * 1.7)); return <path key={i} d={`M ${-r * 0.13} ${-r * 0.98} Q 0 ${-l * 1.12} ${r * 0.13} ${-r * 0.98} Z`} fill="#ffb648" transform={`rotate(${i * 22.5})`} opacity={0.9} />; })}</g>
      <circle r={r} fill={`url(#${id}b)`} stroke="#ffe9a8" strokeWidth={r * 0.03} />
      {face && <g><ellipse cx={-r * 0.3} cy={-r * 0.08} rx={r * 0.07} ry={r * 0.13} fill={INK} /><ellipse cx={r * 0.3} cy={-r * 0.08} rx={r * 0.07} ry={r * 0.13} fill={INK} /><path d={`M ${-r * 0.25} ${r * 0.24} Q 0 ${r * 0.52} ${r * 0.25} ${r * 0.24}`} stroke={INK} strokeWidth={r * 0.06} fill="none" strokeLinecap="round" /></g>}
    </g>);
};
/** empty place where the Sun was */
export const SunHole: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 120, o = 1}) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y})`} opacity={o}><circle r={r} fill="rgba(4,6,14,0.75)" stroke="#8d9bb0" strokeWidth={5} strokeDasharray="16 16" strokeDashoffset={-f * 0.4} /><circle r={r * 1.12} fill="none" stroke="#8d9bb0" strokeWidth={1.5} opacity={0.4} /></g>; };

const LAND: [number, number][][] = [
  [[-165, 65], [-130, 70], [-95, 72], [-65, 60], [-55, 50], [-70, 43], [-81, 30], [-97, 27], [-90, 17], [-83, 9], [-105, 20], [-118, 33], [-125, 48], [-150, 59]],
  [[-78, 8], [-60, 8], [-35, -7], [-40, -22], [-58, -38], [-68, -54], [-74, -45], [-71, -20], [-81, -5]],
  [[-16, 14], [-10, 30], [10, 37], [32, 31], [43, 11], [51, 11], [40, -15], [32, -28], [19, -34], [12, -17], [9, 4], [-8, 5]],
  [[-10, 37], [-2, 48], [8, 56], [20, 69], [60, 70], [100, 76], [140, 72], [178, 66], [160, 60], [140, 52], [128, 40], [121, 30], [108, 20], [104, 2], [98, 14], [88, 22], [78, 8], [72, 20], [58, 25], [44, 13], [35, 30], [28, 38], [10, 44]],
  [[114, -22], [130, -12], [142, -11], [153, -27], [146, -39], [130, -32], [115, -34]], [[-55, 82], [-25, 80], [-22, 70], [-43, 60], [-55, 70]]];
const LP = LAND.map((c) => 'M ' + c.map(([lo, la]) => `${((lo + 180) / 360 * 400).toFixed(1)} ${(-la / 90 * 96).toFixed(1)}`).join(' L ') + ' Z');
const CITY = Array.from({length: 90}).map((_, i) => { const c = LAND[i % 4 === 3 ? 3 : i % 4]; const a = c[Math.floor(random('ca' + i) * c.length)], b = c[Math.floor(random('cb' + i) * c.length)]; const k = 0.1 + random('ck' + i) * 0.35; return [((a[0] + (b[0] - a[0]) * k + 180) / 360) * 400, (-(a[1] + (b[1] - a[1]) * k) / 90) * 96, 0.7 + random('cr' + i)]; });
/** Earth. lit 0..1 sunlight, la = angle of the light (deg, 0 = from the right), rot = lon offset 0..400, ice 0..1, lights = city lights */
export const Earth: React.FC<{x: number; y: number; r?: number; lit?: number; la?: number; rot?: number; spin?: number; ice?: number; lights?: number; o?: number; face?: 'cold' | 'calm' | 'o'}> = ({x, y, r = 160, lit = 1, la = 180, rot = 0, spin = 0.25, ice = 0, lights = 1, o = 1, face}) => {
  const f = useCurrentFrame(); const id = uid(); const sx = (((rot + f * spin) % 400) + 400) % 400; const a = (la * Math.PI) / 180; const lx = 0.5 + Math.cos(a) * 0.36, ly = 0.5 - Math.sin(a) * 0.36;
  return (
    <g transform={`translate(${x},${y}) scale(${r / 100})`} opacity={o}>
      <defs><clipPath id={id}><circle r={100} /></clipPath><radialGradient id={id + 'n'} cx={lx} cy={ly} r={0.86} fx={lx} fy={ly}><stop offset="0.35" stopColor="#02040d" stopOpacity={0} /><stop offset="0.75" stopColor="#02040d" stopOpacity={0.62} /><stop offset="1" stopColor="#02040d" stopOpacity={0.9} /></radialGradient></defs>
      <circle r={109} fill="#6fd6ff" opacity={0.05 + 0.13 * lit} />
      <g clipPath={`url(#${id})`}>
        <rect x={-100} y={-100} width={200} height={200} fill={mix('#2f86c4', '#cfe3ee', ice * 0.9)} />
        {[0, 1, 2].map((k) => <g key={k} transform={`translate(${-sx - 100 + k * 400 - 200},0)`}>{LP.map((d, i) => <path key={i} d={d} fill={mix(i === 5 ? '#e8eef0' : i === 2 ? '#b9a25a' : '#5da35a', '#f2f7f9', ice)} stroke={mix('#3f7a48', '#c2d4dd', ice)} strokeWidth={3} strokeLinejoin="round" />)}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={'c' + i} d={`M ${i * 52} ${-60 + (i * 37) % 120} q 22 -12 46 0`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.42} />)}</g>)}
        <ellipse cy={-104} rx={70 + ice * 80} ry={18 + ice * 60} fill="#f4f8fa" /><ellipse cy={104} rx={76 + ice * 80} ry={20 + ice * 60} fill="#f4f8fa" />
        <circle r={101} fill={`url(#${id}n)`} opacity={lit} /><circle r={101} fill="#050a1c" opacity={(1 - lit) * 0.74} />
        {lights > 0 && lit < 1 && [0, 1, 2].map((k) => <g key={k} transform={`translate(${-sx - 100 + k * 400 - 200},0)`} opacity={(1 - lit) * lights}>{CITY.map(([cx, cy, cr], i) => <circle key={i} cx={cx} cy={cy} r={cr} fill="#ffd98a" />)}</g>)}
      </g>
      <circle r={100} fill="none" stroke={INK} strokeWidth={4} />
      {face && <g><ellipse cx={-26} cy={-6} rx={7} ry={12} fill={INK} stroke="#fff" strokeWidth={2} /><ellipse cx={26} cy={-6} rx={7} ry={12} fill={INK} stroke="#fff" strokeWidth={2} />{face === 'cold' ? <path d="M -22 34 l 9 -7 l 9 7 l 9 -7 l 9 7 l 8 -7" stroke={INK} strokeWidth={5} fill="none" /> : face === 'o' ? <circle cy={32} r={9} fill={INK} /> : <path d="M -18 26 Q 0 42 18 26" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}</g>}
    </g>);
};
export const Moon: React.FC<{x: number; y: number; r?: number; lit?: number; o?: number}> = ({x, y, r = 60, lit = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${r / 100})`} opacity={o}>{lit > 0 && <circle r={150} fill="#dfe8f6" opacity={0.12 * lit} />}<circle r={100} fill={mix('#0c1122', '#dfe3e8', lit)} stroke={mix('#1a2238', INK, lit)} strokeWidth={5} />{[[-30, -30, 24], [34, 10, 18], [-14, 42, 15], [44, -46, 11], [-60, 14, 10], [16, -62, 9]].map(([cx, cy, cr], i) => <circle key={i} cx={cx} cy={cy} r={cr} fill={mix('#0a0e1c', '#b9c0ca', lit)} />)}</g>);
export const Planet: React.FC<{x: number; y: number; r: number; kind: 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune'; lit?: number; o?: number}> = ({x, y, r, kind, lit = 1, o = 1}) => {
  const id = uid(); const c = {mercury: '#a99a8c', venus: '#e8c98a', mars: '#d2693f', jupiter: '#dcb184', saturn: '#e3c98d', uranus: '#9fd8dc', neptune: '#4a72d8'}[kind]; const d = (h: string) => mix('#0a0e1c', h, 0.12 + 0.88 * lit);
  return (
    <g transform={`translate(${x},${y}) scale(${r / 100})`} opacity={o}><defs><clipPath id={id}><circle r={100} /></clipPath></defs>
      {kind === 'saturn' && <path d="M -190 20 A 190 46 0 0 1 190 -20" stroke={d('#cdb27a')} strokeWidth={20} fill="none" transform="rotate(-10)" />}
      <circle r={100} fill={d(c)} stroke={INK} strokeWidth={6} />
      <g clipPath={`url(#${id})`}>{(kind === 'jupiter' || kind === 'saturn') && [[-62, 16, '#b98a5e'], [-22, 24, '#c99a6c'], [26, 14, '#a9764e'], [58, 20, '#c08f62']].map(([yy, h, cc], i) => <rect key={i} x={-100} y={yy as number} width={200} height={h as number} fill={d(cc as string)} opacity={kind === 'saturn' ? 0.4 : 0.8} />)}{kind === 'jupiter' && <ellipse cx={34} cy={34} rx={24} ry={14} fill={d('#c4502f')} />}{kind === 'mars' && <ellipse cy={-96} rx={36} ry={14} fill={d('#f3e9e2')} />}<circle cx={40} cy={30} r={120} fill="none" stroke="#000" strokeWidth={50} opacity={0.18} /></g>
      {kind === 'saturn' && <path d="M -190 20 A 190 46 0 0 0 190 -20" stroke={d('#e6cf98')} strokeWidth={20} fill="none" transform="rotate(-10)" />}
    </g>);
};
/** space station; power 0..1 */
export const ISS: React.FC<{x: number; y: number; s?: number; power?: number; rot?: number}> = ({x, y, s = 1, power = 1, rot = -8}) => {
  const pc = mix('#1a2238', '#3f6fc0', power);
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-420} y={-12} width={840} height={24} fill="#aab3c0" {...S} />
    {[-400, -290, 210, 320].map((px) => [-1, 1].map((q) => <g key={px + '_' + q} transform={`translate(${px},${q * 130})`}><rect x={0} y={-105} width={80} height={210} fill={pc} {...S} />{[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 0 ${-105 + i * 35} H 80`} stroke="#0c1530" strokeWidth={4} />)}<path d="M 40 -105 V 105" stroke="#0c1530" strokeWidth={4} /></g>))}
    <rect x={-160} y={-46} width={320} height={92} rx={40} fill={mix('#5a6478', '#e6ebf1', 0.3 + 0.7 * power)} {...S} /><rect x={-44} y={-150} width={88} height={300} rx={38} fill={mix('#4a5468', '#d3dae3', 0.3 + 0.7 * power)} {...S} />
    {[-110, -60, 60, 110].map((px) => <circle key={px} cx={px} r={14} fill={power > 0.4 ? '#ffe2a0' : '#26304a'} stroke={INK} strokeWidth={5} />)}<circle cy={-100} r={16} fill={power > 0.15 ? '#ffe2a0' : '#26304a'} stroke={INK} strokeWidth={5} />
    <path d="M -36 150 L -52 208 L 52 208 L 36 150 Z" fill="#8c98a8" {...S} /></g>);
};
export const Sat: React.FC<{x: number; y: number; s?: number; on?: number; rot?: number; o?: number}> = ({x, y, s = 1, on = 1, rot = 0, o = 1}) => { const f = useCurrentFrame(); return (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}><rect x={-150} y={-9} width={300} height={18} fill="#7c8798" stroke={INK} strokeWidth={6} />{[-1, 1].map((q) => <g key={q} transform={`translate(${q * 118},0)`}><rect x={-60} y={-36} width={120} height={72} fill={mix('#1a2236', '#3f78d0', on)} {...S} /><path d="M -20 -36 V 36 M 20 -36 V 36 M -60 0 H 60" stroke="#0e1730" strokeWidth={4} /></g>)}
    <rect x={-40} y={-48} width={80} height={96} rx={8} fill={mix('#4a4a52', '#e8c15a', on)} {...S} /><path d="M -34 58 Q 0 96 34 58 Z" fill="#cfd8e6" {...S} /><circle cy={-22} r={9} fill={on > 0.5 ? (f % 30 < 15 ? '#45d98a' : '#1f6b45') : '#3a2030'} stroke={INK} strokeWidth={4} /></g>); };

// ---------- plants & animals ----------
/** sunflower in a pot. h stem height, pale 0..1, lean in px (+ = right), bloom 0..1 */
export const Flower: React.FC<{x: number; y: number; s?: number; h?: number; pale?: number; lean?: number; bloom?: number; leaves?: number; pot?: boolean}> = ({x, y, s = 1, h = 200, pale = 0, lean = 0, bloom = 0.5, leaves = 2, pot = true}) => {
  const f = useCurrentFrame(); const g = mix('#4f9a45', '#cfd79a', pale), sw = lean + Math.sin(f / 26) * 5; const tx = sw, ty = -h; const mx = sw * 0.18 + (h > 280 ? 24 : 0);
  const r = 20 + bloom * 34;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {pot && <><path d="M -62 0 L -46 92 H 46 L 62 0 Z" fill="#c4683c" {...S} /><rect x={-72} y={-16} width={144} height={30} rx={8} fill="#d97b4a" {...S} /><ellipse cy={-14} rx={58} ry={8} fill="#4a3224" /></>}
    <path d={`M 0 -14 Q ${mx} ${-h * 0.6} ${tx} ${ty}`} stroke={INK} strokeWidth={24 - pale * 8} fill="none" strokeLinecap="round" /><path d={`M 0 -14 Q ${mx} ${-h * 0.6} ${tx} ${ty}`} stroke={g} strokeWidth={13 - pale * 5} fill="none" strokeLinecap="round" />
    {Array.from({length: leaves}).map((_, i) => { const q = 0.34 + i * 0.22, d = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${mx * q * 1.3},${-14 - h * q})`} d={`M 0 0 Q ${d * 34} ${-40 + pale * 26} ${d * 78} ${-18 + pale * 34} Q ${d * 44} ${16 + pale * 20} 0 0 Z`} fill={g} {...S} />; })}
    <g transform={`translate(${tx},${ty}) rotate(${sw * 0.35})`}>{bloom > 0.15 && Array.from({length: 13}).map((_, i) => <ellipse key={i} cx={0} cy={-r * 1.25} rx={r * 0.34} ry={r * 0.62 * (0.6 + bloom * 0.5)} fill={mix('#ffc83a', '#e8dca0', pale)} stroke={INK} strokeWidth={5} transform={`rotate(${i * 27.7})`} />)}
      <circle r={r} fill={bloom > 0.15 ? mix('#6a4022', '#8a7a5a', pale) : g} stroke={INK} strokeWidth={8} /><circle cx={-r * 0.32} cy={-r * 0.1} r={4.5} fill={bloom > 0.15 ? '#fff' : INK} /><circle cx={r * 0.32} cy={-r * 0.1} r={4.5} fill={bloom > 0.15 ? '#fff' : INK} /><path d={pale > 0.5 ? `M ${-r * 0.26} ${r * 0.42} Q 0 ${r * 0.2} ${r * 0.26} ${r * 0.42}` : `M ${-r * 0.26} ${r * 0.28} Q 0 ${r * 0.55} ${r * 0.26} ${r * 0.28}`} stroke={bloom > 0.15 ? '#fff' : INK} strokeWidth={4} fill="none" strokeLinecap="round" /></g>
  </g>);
};
export const Corn: React.FC<{x: number; y: number; h?: number; dead?: number; seed?: number; frost?: number}> = ({x, y, h = 170, dead = 0, seed = 0, frost = 0}) => {
  const f = useCurrentFrame(); const g = mix(mix('#4c9a3f', '#8a7a3e', dead), '#dfeaf0', frost * 0.45); const sw = Math.sin(f / 24 + seed) * 6 * (1 - frost) + dead * (seed % 2 ? 26 : -26);
  return (<g transform={`translate(${x},${y})`}><path d={`M 0 0 Q 0 ${-h * 0.5} ${sw} ${-h * (1 - dead * 0.35)}`} stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M 0 0 Q 0 ${-h * 0.5} ${sw} ${-h * (1 - dead * 0.35)}`} stroke={g} strokeWidth={8} fill="none" strokeLinecap="round" />
    {[0.25, 0.45, 0.65, 0.85].map((q, i) => { const d = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${sw * q},${-h * q * (1 - dead * 0.35)})`} d={`M 0 0 Q ${d * h * 0.22} ${-h * 0.26 + dead * h * 0.3} ${d * h * 0.42} ${h * (0.02 + dead * 0.28)} Q ${d * h * 0.18} ${-h * 0.06 + dead * h * 0.2} 0 0 Z`} fill={g} stroke={INK} strokeWidth={5} strokeLinejoin="round" />; })}</g>);
};
export const Cow: React.FC<{x: number; y: number; s?: number; flip?: boolean; c?: string; breath?: boolean; seed?: number}> = ({x, y, s = 1, flip, c = '#f3efe8', breath, seed = 0}) => { const f = useCurrentFrame() + seed * 31; const b = (f % 70) / 70; return (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>{[-130, -80, 70, 120].map((lx) => <rect key={lx} x={lx - 16} y={-90} width={34} height={90} rx={8} fill={c} {...S} />)}<rect x={-170} y={-230} width={330} height={160} rx={64} fill={c} {...S} /><path d="M -110 -228 q 60 30 30 80 q -70 16 -78 -50 z M 40 -226 q 60 10 64 60 q -50 36 -84 -8 z" fill="#4a3a34" /><path d={`M -170 -190 Q -214 -150 ${-200 + Math.sin(f / 14) * 12} -96`} {...S} fill="none" />
    <g transform={`translate(176,${-226 + Math.sin(f / 22) * 5})`}><path d="M -48 -52 q -20 -28 -6 -46 M 34 -52 q 22 -26 8 -46" {...S} fill="none" /><ellipse cx={-62} cy={-28} rx={28} ry={14} fill={c} {...S} /><ellipse cx={52} cy={-28} rx={28} ry={14} fill={c} {...S} /><path d="M -50 -52 H 38 L 50 40 Q 0 74 -46 40 Z" fill={c} {...S} /><ellipse cx={2} cy={42} rx={50} ry={32} fill="#f0b4a4" {...S} /><circle cx={-14} cy={42} r={6} fill={INK} /><circle cx={20} cy={42} r={6} fill={INK} /><circle cx={-20} cy={-10} r={8} fill={INK} /><circle cx={24} cy={-10} r={8} fill={INK} />{breath && <ellipse cx={70 + b * 60} cy={40 - b * 30} rx={16 + b * 30} ry={10 + b * 18} fill="#fff" opacity={0.4 * (1 - b)} />}</g></g>); };
export const Chicken: React.FC<{x: number; y: number; s?: number; flip?: boolean; seed?: number; c?: string}> = ({x, y, s = 1, flip, seed = 0, c = '#f6efe2'}) => { const f = useCurrentFrame() + seed * 13; const st = Math.sin(f / 4) * 10; return (
  <g transform={`translate(${x},${y - Math.abs(Math.sin(f / 4)) * 5}) scale(${flip ? -s : s},${s})`}><path d={`M -8 -30 L ${-10 + st} 0 M 14 -30 L ${14 - st} 0`} stroke="#e09a3a" strokeWidth={8} strokeLinecap="round" /><path d="M -64 -96 Q -40 -60 0 -84 Q 20 -140 44 -128 Q 70 -118 58 -80 Q 56 -24 0 -24 Q -56 -24 -64 -96 Z" fill={c} {...S} /><path d="M 22 -130 q 4 -24 16 -8 q 10 -18 18 2 l 0 12" fill="#d9443a" {...S} strokeWidth={6} /><path d="M 60 -108 l 22 8 l -22 8 z" fill="#e8a33a" stroke={INK} strokeWidth={5} /><circle cx={44} cy={-108} r={5} fill={INK} /><path d="M -30 -70 q 22 26 44 2" stroke={INK} strokeWidth={6} fill="none" /></g>); };

// ---------- weather ----------
export const Snow: React.FC<{n?: number; o?: number; wind?: number; seed?: string; sp?: number}> = ({n = 110, o = 1, wind = 0.6, seed = 'sw', sp = 1}) => { const f = useCurrentFrame(); return <g opacity={o}>{Array.from({length: n}).map((_, i) => { const v = (1.6 + random(seed + 'v' + i) * 2.6) * sp; const yy = (random(seed + 'y' + i) * 1140 + f * v) % 1140 - 30; const xx = ((random(seed + 'x' + i) * 2000 + f * v * wind + Math.sin(f / 22 + i) * 16) % 2000) - 40; return <circle key={i} cx={xx} cy={yy} r={2 + random(seed + 'r' + i) * 4.5} fill="#fff" opacity={0.5 + random(seed + 'o' + i) * 0.5} />; })}</g>; };
/** frost creeping in from the frame edges (HTML) */
export const Frost: React.FC<{k: number}> = ({k}) => k <= 0 ? null : <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(220,240,255,0) ${72 - k * 24}%, rgba(214,236,250,${0.75 * k}) 108%)`}} />;
export const Aurora: React.FC<{o?: number; y?: number}> = ({o = 1, y = 330}) => { const f = useCurrentFrame(); const id = uid(); return <g opacity={o}><defs>{['#4dffa6', '#38d1c2', '#a06bff'].map((c, i) => <linearGradient key={i} id={id + i} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="0.7" stopColor={c} stopOpacity={0.55} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient>)}</defs>
  {[0, 1, 2].map((b) => Array.from({length: 64}).map((_, i) => { const xx = i * 31 - 20; const yy = y + b * 60 - 40 + Math.sin(i / 7 + f / 46 + b * 2) * 60 + Math.sin(i / 3.1 - f / 60) * 16; const h = 220 + 80 * Math.sin(i / 5 + f / 33 + b); return <rect key={b + '_' + i} x={xx} y={yy - h} width={33} height={h + 40} fill={`url(#${id}${b})`} opacity={0.35 + 0.35 * Math.sin(i / 4 + f / 28 + b)} />; }))}</g>; };
/** outdoor thermometer in °F */
export const Thermo: React.FC<{x: number; y: number; v: number; s?: number; o?: number}> = ({x, y, v, s = 1, o = 1}) => { const k = clamp01((v + 20) / 120); const c = v > 60 ? '#ff7a4a' : v > 32 ? '#f2b84b' : '#6fc6ff'; return (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><rect x={-52} y={-420} width={104} height={470} rx={52} fill="#f4efe4" {...S} /><circle cy={20} r={40} fill={c} {...S} /><rect x={-15} y={-380} width={30} height={380} rx={15} fill="#d9d2c4" stroke={INK} strokeWidth={6} /><rect x={-11} y={-4 - 360 * k} width={22} height={360 * k + 12} rx={10} fill={c} />{[0, 32, 60, 80].map((m) => <g key={m}><path d={`M 20 ${-4 - 360 * (m + 20) / 120} H 40`} stroke={INK} strokeWidth={5} /></g>)}
    <rect x={70} y={-300} width={230} height={120} rx={22} fill="rgba(6,9,16,0.82)" stroke={c} strokeWidth={5} /><Tx x={185} y={-216} t={`${Math.round(v)}°F`} s={72} c={c} /></g>); };

// ---------- full-frame sets (HTML) ----------
const NStars: React.FC<{o: number; n?: number; h?: number; seed?: string}> = ({o, n = 150, h = 640, seed = 'ns'}) => o <= 0 ? null : <g opacity={o}>{Array.from({length: n}).map((_, i) => <circle key={i} cx={random(seed + i) * 1920} cy={random(seed + 'y' + i) * h} r={0.9 + random(seed + 'r' + i) * 2} fill={i % 9 === 0 ? '#ffe3b0' : '#fff'} opacity={0.4 + random(seed + 'o' + i) * 0.6} />)}<path d={`M -40 ${h * 0.72} Q 700 ${h * 0.1} 1960 ${h * 0.06}`} stroke="#b9c8ff" strokeWidth={130} opacity={0.06} fill="none" /></g>;
export {NStars};
export const DaySky: React.FC<{day: number; gy?: number; sun?: [number, number, number]; stars?: number}> = ({day, gy = 1080, sun, stars = 1}) => { const id = uid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix('#050817', '#5db0e6', day)} /><stop offset="1" stopColor={mix('#1a2444', '#d6eef8', day)} /></linearGradient></defs><rect width={1920} height={gy} fill={`url(#${id})`} /><NStars o={(1 - clamp01(day * 1.6)) * stars} h={gy * 0.8} />{sun && day > 0 && <SunBall x={sun[0]} y={sun[1]} r={sun[2]} k={clamp01(day * 1.5)} />}</g>; };
export const HouseN: React.FC<{x: number; y: number; s?: number; c?: string; roof?: string; day?: number; lit?: number; snow?: number; seed?: number; smoke?: boolean}> = ({x, y, s = 1, c = '#d98a5a', roof = '#7a3f38', day = 1, lit = 0, snow = 0, smoke}) => { const f = useCurrentFrame(); const d = (h: string) => mix(sh(h, 0.26), h, 0.12 + 0.88 * day); const w = lit > 0 ? mix(d('#a9d3e6'), '#ffd98a', lit) : d('#a9d3e6'); return (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={90} y={-360} width={44} height={100} fill={d('#8a5a4a')} {...S} />{smoke && [0, 1, 2, 3].map((i) => { const t = ((f / 60 + i / 4) % 1); return <circle key={i} cx={112 + t * 50} cy={-370 - t * 130} r={14 + t * 30} fill="#dfe6ee" opacity={0.34 * (1 - t)} />; })}
    <rect x={-150} y={-210} width={300} height={210} fill={d(c)} {...S} /><path d="M -185 -204 L 0 -345 L 185 -204 Z" fill={d(roof)} {...S} />{snow > 0 && <path d={`M -190 -204 L 0 ${-349 - snow * 22} L 190 -204 Q 150 -186 116 -206 Q 80 -190 50 -214 Q 0 -196 -46 -216 Q -90 -188 -122 -206 Q -160 -188 -190 -204 Z`} fill={mix('#6a7ba0', '#ffffff', 0.35 + day * 0.65)} opacity={Math.min(1, snow * 1.4)} stroke={INK} strokeWidth={6} />}
    {[-104, 44].map((wx) => <g key={wx}><rect x={wx} y={-160} width={64} height={66} fill={w} {...S} /><path d={`M ${wx + 32} -160 V -94`} stroke={INK} strokeWidth={5} /></g>)}<rect x={-26} y={-112} width={54} height={112} fill={d('#5a3a2e')} {...S} />{lit > 0 && day < 0.5 && <ellipse cy={6} rx={170} ry={18} fill="#ffd98a" opacity={0.18 * lit} />}</g>); };
/** suburban street */
export const Town: React.FC<{day: number; snow?: number; lights?: number; sun?: boolean; px?: number; fall?: number; children?: React.ReactNode; smoke?: boolean}> = ({day, snow = 0, lights = 0, sun = true, px = 0, fall = 0, children, smoke}) => { const d = (h: string) => mix(sh(h, 0.26), h, 0.1 + 0.9 * day); const sn = (h: string) => mix(d(h), mix('#4d5d84', '#f2f7fb', 0.12 + 0.88 * day), snow); const f = useCurrentFrame(); return (
  <AbsoluteFill><svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}><DaySky day={day} gy={820} sun={sun ? [1480, 200, 74] : undefined} />
    {day > 0.3 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${((i * 760 + f * 0.35) % 2300) - 200},${150 + (i * 90) % 170})`} opacity={(day - 0.3) * 1.1}><ellipse rx={130} ry={34} fill="#fff" /><ellipse cx={-46} cy={-24} rx={64} ry={36} fill="#fff" /><ellipse cx={44} cy={-30} rx={74} ry={42} fill="#fff" /></g>)}
    <path d="M -60 760 Q 300 620 760 720 Q 1200 600 1980 730 V 900 H -60 Z" fill={sn('#6fae6a')} {...S} /><rect y={790} width={1920} height={290} fill={sn('#7cbf6c')} /><g transform={`translate(${px},0)`}>
    {[[150, '#e0a45e', '#8a4038'], [560, '#8fb7c9', '#4a4f6a'], [980, '#d97e6a', '#5a3a34'], [1400, '#e8d08a', '#6a4a3a'], [1800, '#9ac08a', '#50405a']].map(([hx, c, r], i) => <React.Fragment key={i}><g transform={`translate(${(hx as number) + 206},836)`}><rect x={-10} y={-110} width={20} height={110} fill={d('#6a4a34')} {...S} /><circle cy={-160} r={74} fill={sn('#4f8f4a')} {...S} /></g><HouseN x={hx as number} y={840} s={1.02} c={c as string} roof={r as string} day={day} lit={lights} snow={snow} smoke={smoke} /></React.Fragment>)}</g>
    <path d="M -20 900 H 1940 V 1080 H -20 Z" fill={mix(d('#5a606c'), sn('#5a606c'), 0.6)} {...S} />{Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 240 - 40} y={985} width={120} height={14} rx={6} fill={d('#e9d9a0')} opacity={1 - snow} />)}
    {fall > 0 && <Snow o={fall} />}{children}</svg></AbsoluteFill>); };
/** cornfield with barn */
export const Farm: React.FC<{day: number; snow?: number; h?: number; dead?: number; frost?: number; fall?: number; lit?: number; children?: React.ReactNode; rows?: number; sun?: boolean}> = ({day, snow = 0, h = 150, dead = 0, frost = 0, fall = 0, lit = 0, children, rows = 3, sun = true}) => { const d = (x: string) => mix(sh(x, 0.24), x, 0.1 + 0.9 * day); const sn = (x: string) => mix(d(x), mix('#4d5d84', '#f2f7fb', 0.12 + 0.88 * day), snow); return (
  <AbsoluteFill><svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}><DaySky day={day} gy={760} sun={sun ? [420, 210, 78] : undefined} /><path d="M -40 700 Q 420 610 960 690 Q 1500 610 1960 680 V 1080 H -40 Z" fill={sn('#86b85c')} {...S} />
    <g transform="translate(1450,720)"><rect x={150} y={-330} width={110} height={330} fill={d('#b9c0c8')} {...S} /><path d="M 150 -330 Q 205 -410 260 -330 Z" fill={sn('#8d97a4')} {...S} /><rect x={-170} y={-210} width={320} height={210} fill={d('#b5382f')} {...S} /><path d="M -195 -206 L -140 -300 L -10 -350 L 120 -300 L 175 -206 Z" fill={sn('#7a2a26')} {...S} /><rect x={-60} y={-130} width={100} height={130} fill={lit > 0 ? mix(d('#5a1f1c'), '#ffcf7a', lit) : d('#5a1f1c')} {...S} /><path d="M -60 -130 L 40 0 M 40 -130 L -60 0" stroke={d('#efe4d4')} strokeWidth={8} /></g>
    <path d="M -20 760 H 1940 V 1080 H -20 Z" fill={sn('#8a6440')} />{Array.from({length: rows}).map((_, r) => Array.from({length: 17}).map((_, i) => { const k = 0.7 + r * 0.34; return <Corn key={r + '_' + i} x={i * 122 * (0.9 + r * 0.1) - 40 + (r % 2) * 56} y={800 + r * 112} h={h * k} dead={dead} frost={frost} seed={i + r * 5} />; }))}
    <rect y={0} width={1920} height={1080} fill="#081028" opacity={(1 - day) * 0.42} />{fall > 0 && <Snow o={fall} />}{children}</svg></AbsoluteFill>); };
/** power-grid control room: children are drawn (SVG) on the wall screen, 1100×520 at (410,120) */
export const Control: React.FC<{children?: React.ReactNode; alarm?: number; dim?: number}> = ({children, alarm = 0, dim = 0}) => { const f = useCurrentFrame(); const al = alarm * (0.5 + 0.5 * Math.sin(f / 6)); return (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#12203a,#0a1222)'}}><svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    {Array.from({length: 13}).map((_, i) => <path key={i} d={`M ${i * 160} 0 V 820`} stroke="#1c2f52" strokeWidth={4} />)}<rect x={390} y={100} width={1140} height={560} rx={24} fill="#0b1626" stroke={INK} strokeWidth={12} /><rect x={410} y={120} width={1100} height={520} rx={12} fill="#0d2036" stroke={mix('#2a5a86', '#ff5d5d', al)} strokeWidth={6} />{children}
    {[[60, 160], [60, 420], [1590, 160], [1590, 420]].map(([a, b], i) => <g key={i}><rect x={a} y={b} width={270} height={200} rx={12} fill="#0d2036" stroke={INK} strokeWidth={10} />{[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={a + 26 + k * 32} y={b + 170 - 110 * Math.abs(Math.sin(k * 1.7 + i + f / 50))} width={18} height={110 * Math.abs(Math.sin(k * 1.7 + i + f / 50))} fill={k % 3 ? '#38d1c2' : '#f2b84b'} opacity={0.8} />)}</g>)}
    <path d="M -20 830 H 1940 V 1080 H -20 Z" fill="#0d1628" {...S} />{[250, 1660].map((a, i) => <g key={i} transform={`translate(${a},900)`}><rect x={-190} y={-40} width={380} height={220} fill="#27395c" {...S} /><rect x={-120} y={-170} width={240} height={130} rx={10} fill="#16314f" {...S} /><path d={`M -100 -80 ${[0, 1, 2, 3, 4, 5].map((k) => `L ${-90 + k * 36} ${-100 + Math.sin(k * 2 + f / 9) * 24}`).join(' ')}`} stroke="#6fd6ff" strokeWidth={5} fill="none" /></g>)}
    <rect width={1920} height={1080} fill="#ff3030" opacity={al * 0.09} /><rect width={1920} height={1080} fill="#02040a" opacity={dim} /></svg></AbsoluteFill>); };
/** kitchen window with sill (flower stands at y≈ 716) */
export const Room: React.FC<{day: number; snow?: number; fall?: number; warm?: number; children?: React.ReactNode; ice?: number}> = ({day, snow = 0, fall = 0, warm = 0, children, ice = 0}) => { const id = uid(); const wall = mix(mix('#141a30', '#6b4a34', warm * 0.7), '#f0cf9e', day); return (
  <AbsoluteFill style={{background: wall}}><svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}><defs><clipPath id={id}><rect x={560} y={130} width={940} height={590} /></clipPath></defs>
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${i * 170 + 40} 0 V 860`} stroke="#000" opacity={0.05} strokeWidth={60} />)}
    <g clipPath={`url(#${id})`}><DaySky day={day} gy={730} sun={[1290, 260, 62]} /><path d="M 500 640 Q 900 560 1560 630 V 760 H 500 Z" fill={mix(mix('#1a3428', '#7cbf6c', day), mix('#4d5d84', '#f2f7fb', day), snow)} {...S} /><HouseN x={800} y={680} s={0.62} day={day} lit={(1 - day) * (snow > 0.8 ? 0.15 : 0.9)} snow={snow} /><HouseN x={1240} y={676} s={0.56} c="#8fb7c9" roof="#4a4f6a" day={day} lit={(1 - day) * (snow > 0.8 ? 0 : 0.9)} snow={snow} />{fall > 0 && <Snow o={fall} n={70} />}{ice > 0 && <><path d="M 560 130 L 860 130 Q 700 200 640 330 Q 600 420 560 470 Z M 1500 720 L 1180 720 Q 1330 660 1390 560 Q 1440 480 1500 440 Z" fill="#dff1fb" opacity={ice * 0.75} /></>}</g>
    <rect x={560} y={130} width={940} height={590} fill="none" stroke={INK} strokeWidth={34} /><rect x={560} y={130} width={940} height={590} fill="none" stroke={mix('#5a5f78', '#fdf6e8', 0.15 + 0.85 * day)} strokeWidth={20} /><path d="M 1030 130 V 720" stroke={INK} strokeWidth={26} /><path d="M 1030 130 V 720" stroke={mix('#5a5f78', '#fdf6e8', 0.15 + 0.85 * day)} strokeWidth={13} />
    <rect x={500} y={722} width={1060} height={44} rx={8} fill={mix('#4a3a36', '#d9a066', 0.15 + 0.85 * day)} {...S} /><rect y={860} width={1920} height={220} fill={mix('#1a1620', '#b9784a', 0.1 + 0.9 * day)} {...S} />{warm > 0 && <circle cx={300} cy={560} r={620} fill="#ffb35a" opacity={0.1 * warm} />}{children}</svg></AbsoluteFill>); };
/** light beam through space, dotted photons */
export const Photons: React.FC<{x0: number; x1: number; y: number; p0?: number; p1?: number; n?: number; spread?: number}> = ({x0, x1, y, p0 = 0, p1 = 1, n = 60, spread = 70}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const u = (random('ph' + i) + f * 0.006) % 1; if (u < p0 || u > p1) return null; const yy = y + (random('py' + i) - 0.5) * spread * 2 * (1 - u * 0.4); return <g key={i} transform={`translate(${x0 + (x1 - x0) * u},${yy})`}><path d="M -34 0 H 0" stroke="#ffd75e" strokeWidth={4} opacity={0.4} strokeLinecap="round" /><circle r={6} fill="#fff3bf" /></g>; })}</g>; };
/** "time without the Sun" HUD, top-right (HTML) */
export const SunHud: React.FC<{day: string; temp: number; o?: number; back?: boolean}> = ({day, temp, o = 1, back}) => o <= 0 ? null : (
  <div style={{position: 'absolute', right: 60, top: 42, display: 'flex', opacity: o, borderRadius: 14, overflow: 'hidden', border: '1.5px solid rgba(238,242,247,0.25)', background: 'rgba(6,9,16,0.74)', fontFamily: F.head, fontWeight: 900, color: T.text}}>
    <div style={{padding: '9px 18px 10px'}}><div style={{fontSize: 13, letterSpacing: 3, color: back ? T.gold : T.muted}}>{back ? 'SUN IS BACK' : 'WITHOUT SUN'}</div><div style={{fontSize: 27, fontVariantNumeric: 'tabular-nums'}}>{day}</div></div>
    <div style={{padding: '9px 18px 10px', background: temp <= 32 ? 'rgba(80,160,230,0.32)' : 'rgba(242,184,75,0.24)', textAlign: 'center'}}><div style={{fontSize: 13, letterSpacing: 2, color: T.muted}}>KANSAS CITY*</div><div style={{fontSize: 27, fontVariantNumeric: 'tabular-nums'}}>{Math.round(temp)}°F</div></div>
  </div>);
export const fadeK = (f: number, a: number, d = 14) => ramp(f, a, a + d);
