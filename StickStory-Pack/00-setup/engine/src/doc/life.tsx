// Life / ageing kit (doc11): Elias at every age, cells, DNA, chromosomes, mitochondria, body cutaway,
// 200-candle cake, future city, body-as-a-city, factory, long-lived animals. All SVG pieces use thick ink outlines.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, clamp01, ramp, easeOut} from './lib';
import {Person, PersonLook, PersonPose} from './Person';

export const INK = '#16131c';
const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => { const A = hx(a), B = hx(b), k = clamp01(t); return `#${A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('')}`; };
export const sh = (h: string, k: number) => `#${hx(h).map((v) => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, '0')).join('')}`;
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

// ------------------------------------------------------------------ Elias
export const SKIN = '#dba57e';
export const hairAt = (age: number) => mix('#3b2417', '#e6e4e2', (age - 42) / 32);
export const elias = (age: number): PersonLook => ({
  skin: age > 70 ? '#d9ab8b' : SKIN, hair: 'side', hairColor: hairAt(age), outfit: age >= 60 ? 'vest' : 'shirt', top: age >= 60 ? '#7fa3a0' : '#2f8f83', accent: '#3c5a66', bottom: '#33405a',
  old: age >= 60, glasses: age >= 58, mustache: age >= 75,
});
/** full-body Elias with a few drawn wrinkles from 45 up (HTML positioned) */
export const Elias: React.FC<{x: number; y: number; s?: number; age: number; pose?: PersonPose; mouth?: 'smile' | 'flat' | 'o' | 'frown' | 'grin'; brow?: 'flat' | 'raise' | 'worry'; flip?: boolean; gaze?: number; o?: number; prop?: React.ReactNode; sleep?: boolean; seed?: number; style?: React.CSSProperties}> = ({x, y, s = 0.6, age, ...p}) => (
  <Person x={x} y={y} s={s} look={elias(age)} {...p} />
);
export const DOCTOR: PersonLook = {skin: '#8d5a3c', hair: 'bun', hairColor: '#1e1512', outfit: 'suit', top: '#e9eef2', accent: '#38a3a5', bottom: '#4a5568', glasses: true};
export const SCIENTIST: PersonLook = {skin: '#f0c3a0', hair: 'short', hairColor: '#a9683a', outfit: 'suit', top: '#eef1f4', accent: '#7a5cc9', bottom: '#39435a'};
export const FAM: PersonLook[] = [
  {skin: '#dba57e', hair: 'bun', hairColor: '#e6e4e2', old: true, glasses: true, outfit: 'dress', top: '#8a6fae', bottom: '#6c5590'},
  {skin: '#c98f6a', hair: 'bald', old: true, beard: true, hairColor: '#dcdcdc', outfit: 'vest', top: '#b07c4a', accent: '#5a4634'},
  {skin: '#e3b08a', hair: 'long', hairColor: '#b9b0a8', old: true, outfit: 'dress', top: '#4f8f9f', bottom: '#3b6f7e'},
  {skin: '#b97f58', hair: 'curly', hairColor: '#6a5a52', outfit: 'shirt', top: '#c25b4a'},
  {skin: '#dba57e', hair: 'long', hairColor: '#4a2c1c', outfit: 'dress', top: '#e0a63c', bottom: '#c48c2c'},
  {skin: '#c98f6a', hair: 'short', hairColor: '#2b1c14', outfit: 'shirt', top: '#4a78c2'},
  {skin: '#e3b08a', hair: 'curly', hairColor: '#7a4a2a', outfit: 'shirt', top: '#58b07c'},
];

/** big detailed head of Elias, any age 0–200 (local ≈ 400 wide, centre 0,0). Smoothly morphs: hair, wrinkles, cheeks, ears. */
export const AgeHead: React.FC<{x: number; y: number; s?: number; age: number; mood?: 'smile' | 'flat' | 'o' | 'sad' | 'grin'; gaze?: [number, number]; o?: number; shoulders?: boolean; top?: string; blink?: boolean; tilt?: number; flip?: boolean; long?: boolean; hairC?: string; skinC?: string}> = ({x, y, s = 1, age, mood = 'smile', gaze = [0, 0], o = 1, shoulders = true, top = '#2f8f83', blink = true, tilt = 0, flip = false, long = false, hairC, skinC}) => {
  const f = useCurrentFrame(); const bl = blink && (f + 23) % 104 < 5 ? 0.12 : 1;
  const kid = clamp01(1 - age / 17); const w = clamp01((age - 34) / 55); const deep = clamp01((age - 85) / 90); // wrinkles
  const skin = skinC ?? mix(mix('#eebb98', SKIN, age / 18), '#d2a98f', (age - 60) / 80); const wr = sh(skin, 0.72); const hair = hairC ? mix(hairC, '#e6e4e2', (age - 42) / 32) : hairAt(age);
  const W = lerp(176, 192, kid), jaw = lerp(212, 176, kid), sag = w * 14 + deep * 14; const breath = Math.sin(f / 22) * 2;
  const thin = clamp01((age - 55) / 60) * 0.5; const line = {fill: 'none', stroke: wr, strokeLinecap: 'round' as const};
  const ey = lerp(6, 34, kid); const er = lerp(21, 27, kid);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      {long && <path d={`M ${-W - 14} -40 C ${-W - 60} 120 ${-W - 40} 250 ${-W + 10} 290 L ${W - 10} 290 C ${W + 40} 250 ${W + 60} 120 ${W + 14} -40 Z`} fill={sh(hair, 0.85)} stroke={INK} strokeWidth={9} strokeLinejoin="round" />}
      {shoulders && <g>
        <path d={`M -58 150 L -58 ${268 + breath} L 58 ${268 + breath} L 58 150 Z`} fill={sh(skin, 0.86)} stroke={INK} strokeWidth={9} />
        {deep > 0 && <g {...line} strokeWidth={4} opacity={deep}><path d="M -24 214 L -30 262" /><path d="M 22 214 L 30 262" /></g>}
        <path d={`M ${-250 + kid * 90} 470 Q ${-250 + kid * 90} ${272 + breath} -84 ${252 + breath} Q 0 ${300 + breath} 84 ${252 + breath} Q ${250 - kid * 90} ${272 + breath} ${250 - kid * 90} 470 Z`} fill={top} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d={`M -84 ${252 + breath} Q 0 ${300 + breath} 84 ${252 + breath}`} fill="none" stroke={sh(top, 0.65)} strokeWidth={14} />
      </g>}
      <g transform={`rotate(${tilt} 0 180)`}>
        {[-1, 1].map((d) => <g key={d}><ellipse cx={d * (W + 4)} cy={22} rx={lerp(27, 34, (age - 50) / 80)} ry={lerp(40, 56, (age - 50) / 90)} fill={skin} stroke={INK} strokeWidth={9} /><path d={`M ${d * (W + 2)} 0 q ${d * 14} 20 0 42`} {...line} strokeWidth={6} /></g>)}
        <path d={`M ${-W} -20 C ${-W - 6} -190 ${W + 6} -190 ${W} -20 C ${W + 2} ${60 + sag} ${W * 0.8} ${120 + sag} ${W * 0.5} ${jaw - 34 + sag * 0.5} Q 0 ${jaw + 16} ${-W * 0.5} ${jaw - 34 + sag * 0.5} C ${-W * 0.8} ${120 + sag} ${-W - 2} ${60 + sag} ${-W} -20 Z`} fill={skin} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d={`M ${-W + 12} 30 C ${-W * 0.9} 150 ${-W * 0.4} ${jaw - 10} 0 ${jaw - 2} C ${-W * 0.4} ${jaw - 50} ${-W * 0.7} 110 ${-W + 12} 30 Z`} fill={sh(skin, 0.86)} opacity={0.7} />
        {/* hair */}
        {age < 2.5 ? <path d="M -10 -152 q 10 -44 40 -34 q -22 6 -16 34" fill="none" stroke="#6a4630" strokeWidth={12} strokeLinecap="round" /> : <>
          <path d={`M ${-W - 8} -6 C ${-W - 26} -160 -90 -208 10 -200 C 120 -206 ${W + 24} -150 ${W + 8} -6 L ${W - 12} -10 C ${W - 14} ${-60 - thin * 30} ${120 + thin * 14} ${-104 - thin * 34} ${70 + thin * 20} ${-112 - thin * 40} C 10 ${-92 - thin * 52} -60 ${-96 - thin * 46} ${-96 - thin * 8} ${-120 - thin * 24} C ${-140} ${-90 - thin * 20} ${-W + 14} -60 ${-W + 12} -10 Z`} fill={hair} stroke={INK} strokeWidth={9} strokeLinejoin="round" opacity={1} />
          <path d={`M -80 -168 Q 0 -196 96 -160`} fill="none" stroke={sh(hair, 1.18)} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
          {deep > 0.3 && <path d={`M ${-W - 4} -10 q -16 30 2 54`} fill="none" stroke={hair} strokeWidth={16} strokeLinecap="round" />}
        </>}
        {/* forehead, eyes, cheeks wrinkles */}
        <g {...line} strokeWidth={5} opacity={w}>
          <path d="M -84 -76 Q 0 -90 84 -76" strokeDasharray={200} strokeDashoffset={200 * (1 - w)} /><path d="M -70 -56 Q 0 -68 70 -56" strokeDasharray={180} strokeDashoffset={180 * (1 - clamp01(w * 1.3 - 0.3))} />
          {[-1, 1].map((d) => <g key={d}><path d={`M ${d * 124} 2 l ${d * 26} -10 M ${d * 126} 14 l ${d * 28} 4 M ${d * 122} 26 l ${d * 24} 16`} /><path d={`M ${d * 54} 84 Q ${d * 84} ${108} ${d * 72} ${136}`} strokeWidth={6} /><path d={`M ${d * 54} 44 Q ${d * 78} 58 ${d * 102} 44`} opacity={0.8} /></g>)}
        </g>
        <g {...line} strokeWidth={4} opacity={deep}>{[-1, 1].map((d) => <g key={d}><path d={`M ${d * 120} 70 Q ${d * 104} 110 ${d * 112} 146`} /><path d={`M ${d * 98} 76 Q ${d * 86} 100 ${d * 92} 124`} /><path d={`M ${d * 22} 150 l ${d * 4} 14 M ${d * 40} 146 l ${d * 7} 12`} /></g>)}<path d="M -54 -38 Q 0 -46 54 -38" />
          {[[-110, -40], [96, -64], [120, 60], [-86, 128]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={9} ry={6} fill={sh(skin, 0.8)} stroke="none" />)}</g>
        {/* brows + eyes */}
        {[-1, 1].map((d) => <g key={d}>
          <rect x={d * 74 - 34} y={-44 + ey * 0.6 - kid * 4} width={68} height={lerp(8, 17, age / 18)} rx={8} fill={age < 3 ? '#8a5c40' : age < 40 ? INK : mix(INK, '#b9b6b4', (age - 40) / 40)} transform={`rotate(${mood === 'sad' ? d * 9 : mood === 'o' ? 0 : d * 3} ${d * 74} -34)`} />
          <ellipse cx={d * 74} cy={ey + 8} rx={er + 11} ry={(er + 7) * (1 - w * 0.12)} fill="#fff" stroke={INK} strokeWidth={5} opacity={bl < 1 ? 0 : 1} />
          {bl < 1 ? <path d={`M ${d * 74 - 30} ${ey + 8} q 30 14 60 0`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /> : <>
            <circle cx={d * 74 + gaze[0] * 10} cy={ey + 9 + gaze[1] * 8} r={er * 0.78} fill="#5a3a22" /><circle cx={d * 74 + gaze[0] * 10} cy={ey + 9 + gaze[1] * 8} r={er * 0.42} fill="#120c08" /><circle cx={d * 74 + gaze[0] * 10 - 6} cy={ey + 1 + gaze[1] * 8} r={5.5} fill="#fff" />
            {w > 0.3 && <path d={`M ${d * 74 - er - 12} ${ey + 2} Q ${d * 74} ${ey - er - 6 + w * 12} ${d * 74 + er + 12} ${ey + 2}`} fill={skin} stroke={INK} strokeWidth={5} opacity={w} />}</>}
          <ellipse cx={d * 108} cy={84 + sag * 0.4} rx={26} ry={16} fill="#ee8466" opacity={0.42 * (1 - deep * 0.6)} />
        </g>)}
        <path d={`M 0 ${ey + 30} q ${18 + w * 6} 30 -8 ${34 - kid * 14}`} fill="none" stroke={wr} strokeWidth={8} strokeLinecap="round" />
        {age >= 75 && !long && <path d="M -62 110 Q -30 84 0 100 Q 30 84 62 110 Q 30 112 0 108 Q -30 112 -62 110 Z" fill={hair} stroke={INK} strokeWidth={5} opacity={clamp01((age - 75) / 6)} />}
        {mood === 'smile' && <path d="M -40 120 Q 0 152 40 120" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
        {mood === 'grin' && <path d="M -46 114 Q 0 172 46 114 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
        {mood === 'flat' && <path d="M -30 128 L 30 128" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
        {mood === 'sad' && <path d="M -30 136 Q 0 116 30 136" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
        {mood === 'o' && <ellipse cx={0} cy={130} rx={16} ry={20} fill="#4a1e1e" stroke={INK} strokeWidth={7} />}
      </g>
    </g>
  );
};

/** age readout: big number + bar 0–200 */
export const AgeDial: React.FC<{x: number; y: number; age: number; o?: number; label?: string; w?: number; max?: number}> = ({x, y, age, o = 1, label = 'AGE', w = 420, max = 200}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: F.head, textAlign: 'center'}}>
    <div style={{fontWeight: 800, fontSize: 24, letterSpacing: 8, color: T.teal}}>{label}</div>
    <div style={{fontWeight: 900, fontSize: 150, lineHeight: 1, color: T.text, textShadow: '0 0 50px rgba(56,209,194,0.5)', fontVariantNumeric: 'tabular-nums'}}>{Math.round(age)}</div>
    <div style={{height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.12)', marginTop: 16}}><div style={{height: 10, borderRadius: 5, width: `${clamp01(age / max) * 100}%`, background: `linear-gradient(90deg, ${T.teal}, ${T.gold})`}} /></div>
  </div>
);

// ------------------------------------------------------------------ cake & city
/** birthday cake with n candles in rows on 3 tiers (local ≈ 1100 wide, base at y=0) */
export const Cake: React.FC<{x: number; y: number; s?: number; n?: number; lit?: number; o?: number}> = ({x, y, s = 1, n = 200, lit = 1, o = 1}) => {
  const f = useCurrentFrame();
  const tiers = [{y: -170, w: 1080, h: 170, c: '#f4e3cf', k: 0.46}, {y: -320, w: 800, h: 150, c: '#f0c9cf', k: 0.33}, {y: -450, w: 520, h: 130, c: '#f4e3cf', k: 0.21}];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={10} rx={640} ry={46} fill="#cfd6de" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={0} rx={600} ry={34} fill="#eef2f6" />
      {tiers.map((t, i) => {
        const top = t.y;
        return (
          <g key={i}>
            <path d={`M ${-t.w / 2} ${top} L ${-t.w / 2} ${top + t.h - 14} Q 0 ${top + t.h + 40} ${t.w / 2} ${top + t.h - 14} L ${t.w / 2} ${top} Z`} fill={t.c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <path d={`M ${t.w / 2 - 110} ${top} L ${t.w / 2} ${top} L ${t.w / 2} ${top + t.h - 14} L ${t.w / 2 - 110} ${top + t.h + 4} Z`} fill="rgba(90,40,50,0.12)" />
            <ellipse cx={0} cy={top} rx={t.w / 2} ry={36} fill="#fff8ee" stroke={INK} strokeWidth={8} />
            <path d={`M ${-t.w / 2} ${top + 6} ${Array.from({length: Math.round(t.w / 60)}).map((_, k) => `q 30 ${34 + (k % 3) * 14} 60 ${0}`).join(' ')}`} fill="#fff8ee" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            {Array.from({length: Math.round(t.w / 90)}).map((_, k) => <circle key={k} cx={-t.w / 2 + 50 + k * 90} cy={top + t.h * 0.66 + Math.sin(k / (t.w / 90) * Math.PI) * 22} r={11} fill={['#e4576b', '#38a3a5', '#f2b84b'][k % 3]} stroke={INK} strokeWidth={4} />)}
          </g>); })}
      {[2, 1, 0].map((i) => { const t = tiers[i]; const cnt = Math.round(n * t.k), rows = 3, per = Math.ceil(cnt / rows); return <g key={'k' + i}>{Array.from({length: cnt}).map((_, k) => {
        const r = Math.floor(k / per); const q = ((k % per) + (r % 2) * 0.5) / per - 0.48; const cx = q * t.w * 0.95; const cy = t.y + Math.sqrt(Math.max(0, 1 - 4 * q * q)) * (r * 13 - 6); const me = i * 100 + k; const on = lit >= 1 || lit > random('cl' + i + '-' + k); const fl = 1 + Math.sin(f / 3 + me * 1.7) * 0.18; const c = ['#e4576b', '#6fd6ff', '#f2b84b', '#8a6fdc', '#45d98a'][me % 5];
        return <g key={k} transform={`translate(${cx},${cy})`}><rect x={-4} y={-46} width={8} height={46} rx={2} fill={c} stroke={INK} strokeWidth={2.4} />{on && <><circle cx={0} cy={-58} r={20} fill="rgba(255,190,90,0.13)" /><path d={`M 0 ${-50 - 24 * fl} Q 9 -58 0 -48 Q -9 -58 0 ${-50 - 24 * fl} Z`} fill="#ffb63d" /><path d={`M 0 ${-50 - 12 * fl} Q 4 -54 0 -49 Q -4 -54 0 ${-50 - 12 * fl} Z`} fill="#fff6d8" /></>}</g>; })}</g>; })}
    </g>
  );
};

/** glowing future city skyline (full width) with flying traffic */
export const FutureCity: React.FC<{y?: number; o?: number; night?: number; px?: number}> = ({y = 860, o = 1, night = 1, px = 0}) => {
  const f = useCurrentFrame();
  const layer = (n: number, k: number, c: string, hh: number, seed: string, win: number) => Array.from({length: n}).map((_, i) => {
    const w = 60 + random(seed + 'w' + i) * 80, h = hh * (0.45 + random(seed + i) * 0.75), x = (i / n) * 2200 - 140 + px * k, kind = Math.floor(random(seed + 'k' + i) * 4);
    return <g key={seed + i} transform={`translate(${x},${y})`}>
      <path d={kind === 0 ? `M 0 0 L 0 ${-h} Q ${w / 2} ${-h - w * 0.8} ${w} ${-h} L ${w} 0 Z` : kind === 1 ? `M 0 0 L ${w * 0.18} ${-h} L ${w * 0.5} ${-h - 90} L ${w * 0.82} ${-h} L ${w} 0 Z` : kind === 2 ? `M 0 0 L 0 ${-h} L ${w} ${-h - 60} L ${w} 0 Z` : `M 0 0 C ${w * 0.4} ${-h * 0.4} ${-w * 0.1} ${-h * 0.7} ${w * 0.2} ${-h} L ${w * 0.8} ${-h} C ${w * 1.1} ${-h * 0.7} ${w * 0.6} ${-h * 0.4} ${w} 0 Z`} fill={c} />
      {win > 0 && Array.from({length: Math.floor(h / 34)}).map((_, j) => random(seed + i + 'a' + j) > 0.35 && <rect key={j} x={w * 0.28} y={-h + 20 + j * 32} width={w * (0.2 + random(seed + j + 'b' + i) * 0.26)} height={6} rx={3} fill={random(seed + j + i) > 0.6 ? '#ffd68a' : '#8fe8ff'} opacity={win * (0.55 + 0.35 * Math.sin(f / 40 + i + j))} />)}
    </g>; });
  return (
    <g opacity={o}>
      {layer(20, 0.2, night ? '#1d3354' : '#a9c4d8', 460, 'fa', 0.3)}
      {layer(16, 0.45, night ? '#142743' : '#8badc4', 400, 'fb', 0.7)}
      {Array.from({length: 9}).map((_, i) => { const dir = i % 2 ? 1 : -1; const sp = 3 + random('fv' + i) * 4; const x = (((random('fx' + i) * 2200 + f * sp * dir) % 2200) + 2200) % 2200 - 140; const yy = y - 420 + i * 34; return <g key={'v' + i} transform={`translate(${x},${yy}) scale(${dir},1)`}><rect x={-60} y={-1.5} width={56} height={3} fill={i % 2 ? '#ff8a6a' : '#8fe8ff'} opacity={0.35} /><path d="M -14 0 Q 0 -10 16 0 Q 0 6 -14 0 Z" fill="#dfeaf6" /></g>; })}
      {layer(13, 0.9, night ? '#0d1b30' : '#6d8fa8', 250, 'fc', 1)}
    </g>
  );
};

// ------------------------------------------------------------------ cells
const blob = (r: number, seed: number, f: number, amp = 0.07, n = 9) => {
  const pts = Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2; const k = r * (1 + amp * Math.sin(f / 22 + seed + i * 2.1) + amp * 0.6 * Math.sin(seed * 3 + i * 1.3)); return [Math.cos(a) * k, Math.sin(a) * k]; });
  let d = ''; pts.forEach((p, i) => { const q = pts[(i + 1) % n]; const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; d += i === 0 ? `M ${mx} ${my} ` : ''; const r2 = pts[(i + 2) % n]; d += `Q ${q[0]} ${q[1]} ${(q[0] + r2[0]) / 2} ${(q[1] + r2[1]) / 2} `; }); return d + 'Z';
};
export type CellKind = 'ok' | 'zombie' | 'cancer' | 'stem' | 'hurt' | 'immune';
const CELLC: Record<CellKind, [string, string]> = {ok: ['#f29a86', '#b8475a'], zombie: ['#9aa38a', '#5a5f4e'], cancer: ['#7a3f8f', '#2c1238'], stem: ['#f5cf7a', '#c07f2a'], hurt: ['#d98d74', '#7a3a3a'], immune: ['#9fdcf2', '#3a83b8']};
/** one cell with a soft membrane, cytoplasm dots and nucleus; `face` adds a tiny friendly/grumpy face */
export const Cell: React.FC<{x: number; y: number; r?: number; kind?: CellKind; seed?: number; o?: number; face?: 'calm' | 'grumpy' | 'evil'; glow?: number; split?: number; mixTo?: CellKind; mixK?: number}> = ({x, y, r = 90, kind = 'ok', seed = 0, o = 1, face, glow = 0, split = 0, mixTo, mixK = 0}) => {
  const f = useCurrentFrame(); const a = CELLC[kind], b = CELLC[mixTo ?? kind]; const c1 = mix(a[0], b[0], mixK), c2 = mix(a[1], b[1], mixK); const spiky = kind === 'cancer' || (mixTo === 'cancer' && mixK > 0.6);
  const one = (dx: number, sd: number) => (
    <g transform={`translate(${dx},0)`}>
      {spiky && Array.from({length: 12}).map((_, i) => { const t = (i / 12) * Math.PI * 2 + f / 200; const L = r * (1.16 + 0.08 * Math.sin(f / 9 + i)); return <line key={i} x1={Math.cos(t) * r * 0.9} y1={Math.sin(t) * r * 0.9} x2={Math.cos(t) * L} y2={Math.sin(t) * L} stroke={c1} strokeWidth={r * 0.13} strokeLinecap="round" />; })}
      <path d={blob(r, sd, f, kind === 'zombie' ? 0.035 : 0.07)} fill={c1} stroke={sh(c1, 0.55)} strokeWidth={r * 0.055} />
      <path d={blob(r * 0.84, sd + 1, f)} fill={sh(c1, 1.12)} opacity={0.4} />
      {Array.from({length: 9}).map((_, i) => { const t = random('cd' + sd + i) * 6.28, q = r * (0.5 + random('ce' + sd + i) * 0.3); return <circle key={i} cx={Math.cos(t + f / 300) * q} cy={Math.sin(t + f / 300) * q} r={r * (0.03 + random('cf' + sd + i) * 0.04)} fill={c2} opacity={0.5} />; })}
      <circle cx={r * 0.04} cy={r * 0.03} r={r * 0.36} fill={c2} /><circle cx={-r * 0.06} cy={-r * 0.07} r={r * 0.22} fill={sh(c2, 1.3)} opacity={0.7} />
      <path d={`M ${-r * 0.62} ${-r * 0.42} Q ${-r * 0.4} ${-r * 0.74} ${-r * 0.02} ${-r * 0.76}`} fill="none" stroke="#fff" strokeWidth={r * 0.06} strokeLinecap="round" opacity={0.45} />
      {face && <g><circle cx={-r * 0.14} cy={0} r={r * 0.055} fill="#fff" /><circle cx={r * 0.2} cy={0} r={r * 0.055} fill="#fff" />
        {face === 'calm' ? <path d={`M ${-r * 0.1} ${r * 0.16} Q ${r * 0.03} ${r * 0.26} ${r * 0.16} ${r * 0.16}`} fill="none" stroke="#fff" strokeWidth={r * 0.04} strokeLinecap="round" /> : <><path d={`M ${-r * 0.24} ${-r * 0.13} L ${-r * 0.05} ${-r * 0.07} M ${r * 0.3} ${-r * 0.13} L ${r * 0.11} ${-r * 0.07}`} stroke="#fff" strokeWidth={r * 0.045} strokeLinecap="round" /><path d={face === 'evil' ? `M ${-r * 0.1} ${r * 0.14} Q ${r * 0.06} ${r * 0.28} ${r * 0.2} ${r * 0.1}` : `M ${-r * 0.08} ${r * 0.2} L ${r * 0.14} ${r * 0.2}`} fill="none" stroke="#fff" strokeWidth={r * 0.04} strokeLinecap="round" /></>}</g>}
    </g>);
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {glow > 0 && <circle r={r * 1.7} fill={c1} opacity={0.16 * glow * (0.8 + 0.2 * Math.sin(f / 8))} />}
      {split > 0 ? <>{one(-r * 0.95 * split, seed)}{one(r * 0.95 * split, seed + 5)}</> : one(0, seed)}
    </g>
  );
};

/** microscopic world: deep coloured fluid with out-of-focus cells drifting */
export const Micro: React.FC<{tint?: string; tint2?: string; n?: number; seed?: string; c?: string; o?: number}> = ({tint = '#5a1f33', tint2 = '#12060f', n = 22, seed = 'mc', c = '#f29a86', o = 0.16}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 70% at 50% 45%, ${tint}, ${tint2} 85%)`}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {Array.from({length: n}).map((_, i) => { const dp = 0.4 + random(seed + 'd' + i); const x = ((random(seed + i) * 2200 + f * dp * 0.7) % 2200) - 140, y = random(seed + 'y' + i) * 1080 + Math.sin(f / 60 + i) * 24, r = 20 + dp * 62;
          return <g key={i} opacity={o * (0.5 + dp * 0.5)}><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x} cy={y} r={r * 0.7} fill={tint2} opacity={0.25} /></g>; })}
        {Array.from({length: 40}).map((_, i) => <circle key={'p' + i} cx={(random(seed + 'px' + i) * 1920 + f * 0.5) % 1920} cy={(random(seed + 'py' + i) * 1080 + Math.sin(f / 40 + i) * 14)} r={1.4 + random(seed + 'pr' + i) * 2.4} fill="#fff" opacity={0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ DNA
const BP = ['#e4576b', '#6fd6ff', '#f2b84b', '#45d98a'];
/** horizontal double helix. bad = indices of wrong pairs, hits = 0..1 flicker damage, open = 0..1 unzip from the left */
export const DNA: React.FC<{x: number; y: number; w?: number; amp?: number; n?: number; p?: number; bad?: number[]; fixed?: number; open?: number; speed?: number; o?: number; rot?: number; marks?: number; c?: string; c2?: string; messy?: number}> = ({x, y, w = 1500, amp = 110, n = 46, p = 1, bad = [], fixed = 0, open = 0, speed = 1, o = 1, rot = 0, marks = 0, c = '#8fb7e8', c2 = '#c9a3e0', messy = 0}) => {
  const f = useCurrentFrame(); const items: {z: number; el: React.ReactNode}[] = []; const N = Math.round(n * p);
  for (let i = 0; i < N; i++) {
    const t = i * 0.34 + (f / 34) * speed; const px = x + (i / (n - 1)) * w; const un = clamp01((open * (n + 8) - i) / 8); const a = Math.sin(t) * amp * (1 - un) - un * amp * 1.35, b = Math.sin(t + Math.PI) * amp * (1 - un) + un * amp * 1.35; const z = Math.cos(t);
    const isBad = bad.includes(i) && fixed < 1; const col = BP[Math.floor(random('bp' + i) * 4)], col2 = BP[(BP.indexOf(col) + 2) % 4]; const gap = un * 0.9;
    const bk = 1 - Math.abs(z) * 0.25;
    items.push({z: -2, el: <g key={'r' + i} opacity={bk}>
      <line x1={px} y1={y + a} x2={px} y2={y + a + (b - a) * (0.5 - gap * 0.32)} stroke={isBad ? T.red : col} strokeWidth={w / n * 0.34} strokeLinecap="round" /><line x1={px} y1={y + b} x2={px} y2={y + b - (b - a) * (0.5 - gap * 0.32)} stroke={isBad ? '#fff' : col2} strokeWidth={w / n * 0.34} strokeLinecap="round" />
      {isBad && <circle cx={px} cy={y + (a + b) / 2} r={30 + 5 * Math.sin(f / 5)} fill="none" stroke={T.red} strokeWidth={5} />}
      {bad.includes(i) && fixed >= 1 && <circle cx={px} cy={y + (a + b) / 2} r={28} fill="none" stroke={T.green} strokeWidth={5} opacity={0.8} />}</g>});
    items.push({z, el: <circle key={'a' + i} cx={px} cy={y + a} r={w / n * (0.44 + z * 0.1)} fill={sh(c, 0.75 + (z + 1) * 0.16)} stroke={INK} strokeWidth={3} />});
    items.push({z: -z, el: <circle key={'b' + i} cx={px} cy={y + b} r={w / n * (0.44 - z * 0.1)} fill={sh(c2, 0.75 + (1 - z) * 0.16)} stroke={INK} strokeWidth={3} />});
    if (marks > 0 && (i % 5 === 2 || (messy > 0 && random('ms' + i) < messy * 0.5))) items.push({z: 3, el: <g key={'m' + i} opacity={marks} transform={`translate(${px},${y + Math.min(a, b) - 26})`}><path d="M -9 18 L -9 -20 L 9 -20 L 9 18 L 0 8 Z" fill={i % 5 === 2 ? '#f2b84b' : '#e4576b'} stroke={INK} strokeWidth={3} transform={`rotate(${messy * (random('mr' + i) - 0.5) * 90})`} /></g>});
  }
  items.sort((p1, p2) => p1.z - p2.z);
  return <g opacity={o} transform={`rotate(${rot} ${x + w / 2} ${y})`}>{items.map((k) => k.el)}</g>;
};

/** X-shaped chromosome with glowing telomere caps; tip = 0..1 cap length */
export const Chromo: React.FC<{x: number; y: number; s?: number; tip?: number; rot?: number; o?: number; c?: string; alarm?: number; fray?: number}> = ({x, y, s = 1, tip = 1, rot = 0, o = 1, c = '#7f8fd6', alarm = 0, fray = 0}) => {
  const f = useCurrentFrame(); const arms: [number, number, number, number][] = [[-1, -1, 260, 14], [1, -1, 260, -14], [-1, 1, 330, -11], [1, 1, 330, 11]];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot + Math.sin(f / 40) * 1.5}) scale(${s})`} opacity={o}>
      {arms.map(([dx, dy, L, a], i) => <g key={i} transform={`translate(${dx * 42},0) rotate(${a * -1})`}>
        <rect x={-40} y={dy > 0 ? 0 : -L} width={80} height={L} rx={40} fill={c} stroke={INK} strokeWidth={9} />
        {Array.from({length: Math.floor(L / 46) - 1}).map((_, k) => <rect key={k} x={-35} y={(dy > 0 ? 40 + k * 46 : -L + 46 + k * 46)} width={70} height={k % 2 ? 12 : 20} fill={sh(c, k % 2 ? 0.8 : 1.16)} opacity={0.75} />)}
        <path d={`M -24 ${dy > 0 ? 30 : -L + 60} L -24 ${dy > 0 ? L - 90 : -40}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.25} />
        {tip > 0.02 && <g transform={`translate(0,${dy * L})`}><circle r={74} fill={alarm > 0.5 ? '#ff5d5d' : '#38d1c2'} opacity={0.14 + 0.06 * Math.sin(f / 8)} />
          <path d={dy > 0 ? `M -40 -26 L -40 ${tip * 86 - 40} A 40 40 0 0 0 40 ${tip * 86 - 40} L 40 -26 Z` : `M -40 26 L -40 ${-tip * 86 + 40} A 40 40 0 0 1 40 ${-tip * 86 + 40} L 40 26 Z`} fill={mix('#38d1c2', '#ff5d5d', alarm)} stroke={INK} strokeWidth={9} strokeLinejoin="round" /></g>}
        {fray > 0 && <g transform={`translate(0,${dy * L})`} opacity={fray}>{[-24, -8, 8, 24].map((q, k) => <path key={k} d={`M ${q} 0 q ${q * 0.5 + Math.sin(f / 7 + k) * 6} ${dy * 26} ${q * 1.2} ${dy * 56}`} fill="none" stroke="#ff8a7a" strokeWidth={8} strokeLinecap="round" />)}</g>}
      </g>)}
      <circle r={36} fill={sh(c, 0.7)} stroke={INK} strokeWidth={8} />
    </g>
  );
};

/** mitochondrion cut open like a glowing power plant; h = health 0..1 */
export const Mito: React.FC<{x: number; y: number; s?: number; h?: number; rot?: number; o?: number; seed?: number}> = ({x, y, s = 1, h = 1, rot = 0, o = 1, seed = 0}) => {
  const f = useCurrentFrame() + seed * 13; const c = mix('#7a6a68', '#e8804a', h); const inn = mix('#3a3032', '#7a2418', h); const fl = h > 0.6 ? 1 : 0.55 + 0.45 * Math.sin(f / 3.1) * Math.sin(f / 7);
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 26) * 5}) rotate(${rot}) scale(${s})`} opacity={o}>
      <ellipse rx={260} ry={150} fill="#ffb45a" opacity={0.13 * h * fl} />
      <path d="M -200 0 C -200 -120 -90 -112 0 -108 C 100 -112 204 -116 200 2 C 202 118 96 110 0 108 C -96 114 -200 116 -200 0 Z" fill={c} stroke={INK} strokeWidth={9} />
      <path d="M -172 0 C -172 -92 -80 -86 0 -84 C 86 -88 176 -90 172 2 C 174 90 84 86 0 84 C -84 88 -172 90 -172 0 Z" fill={inn} stroke={sh(c, 0.7)} strokeWidth={6} />
      {Array.from({length: 7}).map((_, i) => { const up = i % 2; const cx = -138 + i * 46; return <path key={i} d={up ? `M ${cx - 12} 84 L ${cx - 12} -44 Q ${cx} -60 ${cx + 12} -44 L ${cx + 12} 84` : `M ${cx - 12} -84 L ${cx - 12} 44 Q ${cx} 60 ${cx + 12} 44 L ${cx + 12} -84`} fill={sh(c, 0.86)} stroke={mix('#5a4a48', '#ffc46a', h * fl)} strokeWidth={6} />; })}
      {h > 0.35 && Array.from({length: 8}).map((_, i) => { const t = ((f / 46 + i / 8) % 1); return <g key={i} transform={`translate(${-150 + i * 42 + Math.sin(i) * 14},${-60 - t * 130})`} opacity={(1 - t) * h}><path d="M 3 -14 L -7 3 L 0 3 L -3 14 L 8 -4 L 1 -4 Z" fill="#ffe08a" stroke="#a8641a" strokeWidth={2} /></g>; })}
      {h < 0.6 && Array.from({length: 6}).map((_, i) => { const t = ((f / 60 + i / 6) % 1); return <circle key={i} cx={-120 + i * 48 + Math.sin(f / 14 + i) * 12} cy={-90 - t * 120} r={12 + t * 22} fill="#5c5a58" opacity={(1 - t) * 0.6 * (1 - h)} />; })}
    </g>
  );
};

// ------------------------------------------------------------------ body cutaway
export type Org = 'brain' | 'lungs' | 'heart' | 'liver' | 'kidneys' | 'gut' | 'bones' | 'vessels' | 'muscle' | 'immune';
const st = (h: number) => mix(mix('#ff5d5d', '#f2b84b', h * 2), '#45d98a', h * 2 - 1);
/** glass human body, front view (feet at y=0, ≈ 1000 tall). health per organ colours a ring; hi = highlighted organ */
export const Body: React.FC<{x: number; y: number; s?: number; o?: number; health?: Partial<Record<Org, number>>; hi?: Org[]; bones?: number; vessels?: number; tint?: string; rings?: boolean; beat?: number; scan?: number; bend?: number}> = ({x, y, s = 1, o = 1, health = {}, hi = [], bones = 0.35, vessels = 0.6, tint = '#6fd6ff', rings = false, beat = 1, scan, bend = 0}) => {
  const f = useCurrentFrame(); const pulse = 1 + 0.07 * beat * Math.max(0, Math.sin(f / 5.2)); const on = (k: Org) => (hi.length === 0 ? 1 : hi.includes(k) ? 1 : 0.28);
  const D = 'M 0 -1000 C 62 -1000 88 -950 84 -896 C 80 -846 54 -816 40 -804 L 42 -768 C 96 -748 156 -742 176 -700 C 200 -640 214 -520 226 -400 C 232 -360 200 -352 190 -386 C 176 -470 160 -540 142 -590 C 138 -500 130 -440 134 -380 C 140 -260 116 -140 104 -20 C 102 6 44 6 40 -14 C 34 -140 26 -240 0 -330 C -26 -240 -34 -140 -40 -14 C -44 6 -102 6 -104 -20 C -116 -140 -140 -260 -134 -380 C -130 -440 -138 -500 -142 -590 C -160 -540 -176 -470 -190 -386 C -200 -352 -232 -360 -226 -400 C -214 -520 -200 -640 -176 -700 C -156 -742 -96 -748 -42 -768 L -40 -804 C -54 -816 -80 -846 -84 -896 C -88 -950 -62 -1000 0 -1000 Z';
  const ring = (k: Org, cx: number, cy: number, r: number) => rings && health[k] !== undefined && <g key={k + 'r'}><circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth={9} /><circle cx={cx} cy={cy} r={r} fill="none" stroke={st(health[k]!)} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * r * health[k]!} ${2 * Math.PI * r}`} transform={`rotate(-90 ${cx} ${cy})`} /></g>;
  const dull = (c: string, k: Org) => mix('#6b6670', c, health[k] === undefined ? 1 : 0.25 + 0.75 * health[k]!);
  return (
    <g transform={`translate(${x},${y}) rotate(${bend}) scale(${s})`} opacity={o}>
      <defs><linearGradient id="lifeBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={tint} stopOpacity="0.32" /><stop offset="0.5" stopColor={tint} stopOpacity="0.1" /><stop offset="1" stopColor={tint} stopOpacity="0.32" /></linearGradient><clipPath id="lifeClip"><path d={D} /></clipPath></defs>
      <path d={D} fill="url(#lifeBody)" stroke={tint} strokeWidth={5} style={{filter: `drop-shadow(0 0 14px ${tint}88)`}} />
      {/* bones */}
      <g opacity={bones * (health.bones === undefined ? 1 : 0.35 + 0.65 * health.bones) * on('bones')} stroke="#eee6d6" fill="none" strokeLinecap="round" strokeWidth={9}>
        <path d="M 0 -790 L 0 -400" strokeWidth={14} strokeDasharray="12 7" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -2 ${-700 + i * 34} C ${-60 - i * 6} ${-716 + i * 34} ${-104 - i * 3} ${-690 + i * 34} ${-88 - i * 2} ${-650 + i * 32} M 2 ${-700 + i * 34} C ${60 + i * 6} ${-716 + i * 34} ${104 + i * 3} ${-690 + i * 34} ${88 + i * 2} ${-650 + i * 32}`} strokeWidth={7} />)}
        <path d="M -70 -400 Q 0 -350 70 -400 Q 56 -340 0 -350 Q -56 -340 -70 -400" strokeWidth={10} />{[-1, 1].map((d) => <g key={d}><path d={`M ${d * 78} -366 L ${d * 76} -200 M ${d * 76} -184 L ${d * 72} -30`} strokeWidth={15} /><path d={`M ${d * 158} -690 L ${d * 184} -540 M ${d * 188} -528 L ${d * 208} -400`} strokeWidth={11} /></g>)}
      </g>
      {/* vessels */}
      <g opacity={vessels * on('vessels')} fill="none" strokeLinecap="round">{[['#ff5d5d', 5], ['#4f8dff', -5]].map(([c, dx], i) => <g key={i} stroke={dull(c as string, 'vessels')} strokeWidth={5} transform={`translate(${dx},0)`}>
        <path d="M 10 -640 L 0 -390 M 0 -390 Q 60 -340 74 -30 M 0 -390 Q -60 -340 -74 -30 M 10 -640 Q 120 -720 170 -640 Q 190 -520 208 -400 M 10 -640 Q -120 -720 -170 -640 Q -190 -520 -208 -400 M 10 -640 Q 0 -760 0 -870" strokeDasharray="22 10" strokeDashoffset={-f * 1.6 * (i ? -1 : 1)} /></g>)}</g>
      {/* organs */}
      <g opacity={on('brain')}><path d="M -56 -900 C -66 -960 -20 -982 4 -972 C 40 -984 72 -946 58 -906 C 60 -876 20 -868 2 -878 C -18 -866 -56 -874 -56 -900 Z" fill={dull('#f0a5b5', 'brain')} stroke={INK} strokeWidth={5} /><path d="M 2 -970 L 2 -880 M -40 -930 q 16 -12 26 2 M 18 -940 q 18 -10 28 6 M -36 -900 q 18 8 28 -4 M 18 -900 q 14 8 28 -4" fill="none" stroke="#a95a72" strokeWidth={4} /></g>
      <g opacity={on('lungs')} transform={`translate(0,-625) scale(${1 + 0.02 * Math.sin(f / 18)}) translate(0,625)`}>{[-1, 1].map((d) => <path key={d} d={`M ${d * 18} -700 C ${d * 60} -724 ${d * 98} -660 ${d * 104} -580 C ${d * 104} -546 ${d * 60} -540 ${d * 26} -556 C ${d * 12} -600 ${d * 10} -660 ${d * 18} -700 Z`} fill={dull('#e88f9a', 'lungs')} stroke={INK} strokeWidth={5} />)}<path d="M 0 -770 L 0 -690 M 0 -692 L -36 -660 M 0 -692 L 36 -660" stroke="#f6d5d5" strokeWidth={9} strokeLinecap="round" /></g>
      <g opacity={on('liver')}><path d="M -98 -520 C -60 -546 40 -540 76 -516 C 60 -486 0 -470 -60 -462 C -92 -462 -106 -492 -98 -520 Z" fill={dull('#a4503e', 'liver')} stroke={INK} strokeWidth={5} /></g>
      <g opacity={on('kidneys')}>{[-1, 1].map((d) => <path key={d} d={`M ${d * 56} -478 C ${d * 88} -486 ${d * 92} -424 ${d * 60} -424 C ${d * 44} -430 ${d * 58} -450 ${d * 44} -456 C ${d * 40} -470 ${d * 48} -478 ${d * 56} -478 Z`} fill={dull('#c4564a', 'kidneys')} stroke={INK} strokeWidth={5} />)}</g>
      <g opacity={on('gut')}><path d="M -44 -446 q 88 -14 88 14 q 0 20 -76 18 q -20 12 10 22 q 60 4 64 12 q 0 18 -70 14" fill="none" stroke={INK} strokeWidth={25} strokeLinecap="round" /><path d="M -44 -446 q 88 -14 88 14 q 0 20 -76 18 q -20 12 10 22 q 60 4 64 12 q 0 18 -70 14" fill="none" stroke={dull('#e8a28a', 'gut')} strokeWidth={16} strokeLinecap="round" /></g>
      <g opacity={on('heart')} transform={`translate(20,-612) scale(${pulse})`}><path d="M 0 46 C -52 8 -46 -36 -16 -34 C -4 -34 0 -22 2 -18 C 8 -34 44 -40 44 -6 C 44 18 20 32 0 46 Z" fill={dull('#e23b4e', 'heart')} stroke={INK} strokeWidth={6} /><path d="M 0 -26 q -2 -24 18 -26 M 12 -28 q 8 -10 20 -6" stroke={dull('#e23b4e', 'heart')} strokeWidth={9} fill="none" /></g>
      {ring('brain', 0, -925, 84)}{ring('heart', 20, -612, 62)}{ring('kidneys', 0, -450, 100)}{ring('lungs', 0, -625, 124)}
      {scan !== undefined && <g clipPath="url(#lifeClip)"><rect x={-260} y={-1010 + scan * 1020} width={520} height={12} fill="#c9fff6" /><rect x={-260} y={-1070 + scan * 1020} width={520} height={62} fill={T.teal} opacity={0.22} /></g>}
    </g>
  );
};

/** body-system score bar */
export const SysBar: React.FC<{x: number; y: number; w?: number; label: string; v: number; o?: number; note?: string}> = ({x, y, w = 520, label, v, o = 1, note}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: F.head}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 27, color: T.text}}><span>{label}</span><span style={{color: st(v), fontSize: 22}}>{note ?? ''}</span></div>
    <div style={{height: 20, borderRadius: 10, background: 'rgba(255,255,255,0.1)', marginTop: 8, overflow: 'hidden'}}><div style={{height: 20, borderRadius: 10, width: `${clamp01(v) * 100}%`, background: st(v), boxShadow: `0 0 18px ${st(v)}88`}} /></div>
  </div>
);

// ------------------------------------------------------------------ the body as a city
export const RepairTruck: React.FC<{x: number; y: number; s?: number; flip?: boolean; broken?: number; c?: string}> = ({x, y, s = 1, flip, broken = 0, c = '#f2b84b'}) => {
  const f = useCurrentFrame(); const b = broken > 0.5 ? 0 : Math.sin(f / 3) * 2;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      <ellipse cx={0} cy={4} rx={130} ry={10} fill="rgba(0,0,0,0.35)" />
      <g transform={`translate(0,${b}) rotate(${broken * -5} -70 0)`}>
        <rect x={-120} y={-96} width={150} height={70} rx={8} fill={c} stroke={INK} strokeWidth={6} /><path d="M 30 -84 L 78 -84 L 112 -54 L 116 -26 L 30 -26 Z" fill={sh(c, 0.86)} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M 44 -74 L 74 -74 L 94 -52 L 44 -52 Z" fill="#bfe6f5" stroke={INK} strokeWidth={4} />
        <path d="M -76 -84 l 26 26 m 0 -26 l -26 26" stroke={INK} strokeWidth={9} strokeLinecap="round" /><circle cx={54} cy={-94} r={9} fill={broken > 0.5 ? '#5a4030' : Math.sin(f / 4) > 0 ? '#ff8a3c' : '#ffd08a'} stroke={INK} strokeWidth={4} />
        <path d="M -120 -104 L 20 -128" stroke="#cfd6de" strokeWidth={8} strokeLinecap="round" />
      </g>
      {[-76, 74].map((q) => <g key={q} transform={`translate(${q},-14) rotate(${broken > 0.5 ? 0 : f * 9})`}><circle r={23} fill="#20222b" stroke={INK} strokeWidth={4} /><circle r={10} fill="#aab2bf" /><path d="M -20 0 L 20 0" stroke="#4a505c" strokeWidth={4} /></g>)}
      {broken > 0.5 && [0, 1, 2].map((i) => { const t = (f / 50 + i / 3) % 1; return <circle key={i} cx={96 + Math.sin(f / 12 + i) * 8} cy={-90 - t * 110} r={12 + t * 26} fill="#6a6a72" opacity={(1 - t) * 0.6} />; })}
    </g>
  );
};
/** street of the "body city". dmg 0..1 cracks roads, darkens windows, adds rubbish */
export const BodyCity: React.FC<{dmg?: number; px?: number; day?: number}> = ({dmg = 0, px = 0, day = 0}) => {
  const f = useCurrentFrame(); const sky1 = mix(mix('#12203c', '#6fb0d8', day), '#2a2228', dmg), sky2 = mix(mix('#5a3a5a', '#e9f1e6', day), '#5a463c', dmg); const org = ['#e2707c', '#e8a28a', '#c98fd0', '#8fb7e8', '#f0c070', '#7fc9b4'];
  const row = (n: number, k: number, y: number, hh: number, seed: string, dark: number) => Array.from({length: n}).map((_, i) => { const w = 130 + random(seed + 'w' + i) * 70, h = hh * (0.6 + random(seed + i) * 0.6), x = (i / n) * 2400 - 220 + px * k; const c = sh(mix(org[i % 6], '#6a6460', dmg * 0.65), dark); const cols = Math.floor(w / 42), rows = Math.floor(h / 54);
    return <g key={seed + i} transform={`translate(${x},${y})`}>
      <path d={i % 3 === 0 ? `M 0 0 L 0 ${-h + 40} Q ${w / 2} ${-h - 34} ${w} ${-h + 40} L ${w} 0 Z` : `M 0 0 L 0 ${-h + 20} Q 0 ${-h} 20 ${-h} L ${w - 20} ${-h} Q ${w} ${-h} ${w} ${-h + 20} L ${w} 0 Z`} fill={c} stroke={INK} strokeWidth={6} />
      <rect x={w - 26} y={-h + 44} width={22} height={h - 46} fill="rgba(0,0,0,0.14)" />
      {Array.from({length: cols * rows}).map((_, j) => { const on = random(seed + i + 'l' + j) > 0.25 + dmg * 0.6; const fl = dmg > 0.3 && random(seed + i + 'k' + j) > 0.8 ? (Math.sin(f / 2.3 + j) > 0 ? 1 : 0.15) : 1; return <rect key={j} x={16 + (j % cols) * 42} y={-h + 56 + Math.floor(j / cols) * 52} width={24} height={30} rx={4} fill={on ? mix('#2a2a3a', '#ffe2a0', (1 - day * 0.6) * fl) : '#262432'} stroke={INK} strokeWidth={3} />; })}
      {dmg > 0.25 && i % 2 === 0 && <path d={`M ${w * 0.3} ${-h + 10} l 14 40 l -20 30 l 22 44 l -10 30`} fill="none" stroke={INK} strokeWidth={5} opacity={ramp(dmg, 0.25, 0.7)} />}
    </g>; });
  return (
    <g>
      <defs><linearGradient id="bcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky1} /><stop offset="1" stopColor={sky2} /></linearGradient></defs>
      <rect x={-200} width={2320} height={1080} fill="url(#bcSky)" />
      {row(15, 0.25, 700, 430, 'ba', 0.62)}{row(12, 0.6, 800, 360, 'bb', 0.95)}
      <rect x={-200} y={800} width={2320} height={280} fill={mix('#3b3a4a', '#38332f', dmg)} stroke={INK} strokeWidth={6} /><rect x={-200} y={800} width={2320} height={26} fill={mix('#8d8a99', '#6a625c', dmg)} />
      {Array.from({length: 14}).map((_, i) => <rect key={i} x={i * 160 - 100 + (px % 160)} y={938} width={84} height={10} rx={5} fill="#e8dcae" opacity={0.75 - dmg * 0.45} />)}
      {dmg > 0.15 && Array.from({length: 7}).map((_, i) => <g key={'c' + i} transform={`translate(${120 + i * 280 + px},${880 + (i % 3) * 56})`} opacity={ramp(dmg, 0.15 + i * 0.07, 0.35 + i * 0.07)}><ellipse rx={54} ry={14} fill="#1c1a20" /><path d="M -90 4 l 34 -6 m 100 4 l 44 10 m -80 4 l 10 18" stroke="#1c1a20" strokeWidth={5} fill="none" /></g>)}
      {dmg > 0.35 && Array.from({length: 6}).map((_, i) => <g key={'t' + i} transform={`translate(${60 + i * 330 + px},828)`} opacity={ramp(dmg, 0.35 + i * 0.08, 0.5 + i * 0.08)}><path d="M -40 0 Q -46 -44 -16 -46 Q -4 -60 8 -46 Q 40 -40 36 0 Z" fill="#4b5a4a" stroke={INK} strokeWidth={5} /><path d="M 26 0 Q 24 -30 46 -30 Q 72 -24 66 0 Z" fill="#5d4a56" stroke={INK} strokeWidth={5} /></g>)}
    </g>
  );
};

// ------------------------------------------------------------------ factory
/** one machine on the factory floor (local ≈ 300 wide, base y=0). on 0..1, fume 0..1 */
export const Machine: React.FC<{x: number; y: number; s?: number; on?: number; fume?: number; c?: string; seed?: number; fixed?: number}> = ({x, y, s = 1, on = 1, fume = 0, c = '#4f9fb0', seed = 0}) => {
  const f = useCurrentFrame() + seed * 11; const cc = mix('#6e6d66', c, on); const jig = on > 0.5 ? Math.sin(f / 1.8) * 1.6 : 0; const pist = on * (Math.sin(f / 6) * 0.5 + 0.5) * 34;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={170} ry={14} fill="rgba(0,0,0,0.35)" />
      <g transform={`translate(${jig},0)`}>
        <rect x={-36} y={-330 + pist} width={72} height={110} rx={8} fill={sh(cc, 0.8)} stroke={INK} strokeWidth={7} /><rect x={-140} y={-240} width={280} height={240} rx={18} fill={cc} stroke={INK} strokeWidth={8} /><rect x={96} y={-232} width={36} height={224} fill="rgba(0,0,0,0.14)" />
        <rect x={-112} y={-206} width={126} height={86} rx={10} fill={on > 0.5 ? '#0f2a30' : '#1c1a18'} stroke={INK} strokeWidth={6} />{on > 0.5 ? <path d={`M -104 -160 ${Array.from({length: 11}).map((_, i) => `L ${-104 + i * 11} ${-162 + Math.sin(f / 5 + i * 1.3) * 20}`).join(' ')}`} fill="none" stroke={T.green} strokeWidth={4} /> : <path d="M -74 -182 l 44 40 m 0 -40 l -44 40" stroke="#8a4a42" strokeWidth={8} strokeLinecap="round" />}
        <g transform={`translate(68,-164) rotate(${on * f * 4})`}><circle r={34} fill="#cfd6de" stroke={INK} strokeWidth={6} />{[0, 60, 120].map((a) => <rect key={a} x={-42} y={-7} width={84} height={14} rx={4} fill="#cfd6de" stroke={INK} strokeWidth={4} transform={`rotate(${a})`} />)}<circle r={12} fill="#5a6474" stroke={INK} strokeWidth={4} /></g>
        <circle cx={-94} cy={-70} r={13} fill={on > 0.5 ? T.green : T.red} stroke={INK} strokeWidth={5} opacity={on > 0.5 || Math.sin(f / 9) > 0 ? 1 : 0.35} /><rect x={-60} y={-84} width={150} height={26} rx={6} fill={sh(cc, 0.7)} stroke={INK} strokeWidth={5} />
      </g>
      {fume > 0 && Array.from({length: 9}).map((_, i) => { const t = (f / 95 + i / 9) % 1; const d = i % 2 ? 1 : -1; return <circle key={i} cx={d * (60 + t * 210) + Math.sin(f / 18 + i) * 14} cy={-250 - t * 60 + Math.sin(t * 3 + i) * 24} r={22 + t * 44} fill="#a8b06a" opacity={(1 - t) * 0.42 * fume} />; })}
    </g>
  );
};
export const FactoryHall: React.FC<{dim?: number; tint?: string}> = ({dim = 0, tint = '#2f4a5a'}) => (
  <g><rect width={1920} height={1080} fill={mix(tint, '#1a1a1c', dim)} />{Array.from({length: 7}).map((_, i) => <g key={i}><rect x={i * 300 + 30} y={130} width={200} height={260} rx={12} fill={mix('#8fc6d8', '#3a4044', dim)} stroke={INK} strokeWidth={8} opacity={0.6} /><path d={`M ${i * 300 + 130} 130 V 390 M ${i * 300 + 30} 260 H ${i * 300 + 230}`} stroke={INK} strokeWidth={6} opacity={0.6} /></g>)}
    <rect y={60} width={1920} height={26} fill={mix('#c98a3c', '#4a4038', dim)} stroke={INK} strokeWidth={6} /><rect y={820} width={1920} height={260} fill={mix('#58606c', '#2a2a2c', dim)} stroke={INK} strokeWidth={8} />{Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${i * 260 - 60} 1080 L ${i * 200 + 160} 820`} stroke="rgba(0,0,0,0.18)" strokeWidth={5} />)}</g>
);

// ------------------------------------------------------------------ animals
export const Mouse: React.FC<{x: number; y: number; s?: number; c?: string; old?: number; run?: number; flip?: boolean; o?: number}> = ({x, y, s = 1, c = '#cfc7bf', old = 0, run = 0, flip, o = 1}) => {
  const f = useCurrentFrame(); const cc = mix(c, '#a6a29c', old); const st2 = run * Math.sin(f / 2.4) * 16; const bob = run * Math.abs(Math.sin(f / 2.4)) * -8 + Math.sin(f / 16) * 2;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={150} ry={12} fill="rgba(0,0,0,0.3)" /><path d={`M -120 -50 C -200 -40 -220 -${100 + Math.sin(f / 9) * 14} -280 -80`} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d={`M -120 -50 C -200 -40 -220 -${100 + Math.sin(f / 9) * 14} -280 -80`} fill="none" stroke="#e8a59a" strokeWidth={9} strokeLinecap="round" />
      {[-70, -40, 60, 86].map((q, i) => <ellipse key={i} cx={q + (i % 2 ? st2 : -st2)} cy={-8} rx={20} ry={11} fill="#e8a59a" stroke={INK} strokeWidth={5} />)}
      <g transform={`translate(0,${bob})`}><path d="M -136 -30 C -150 -130 -40 -150 40 -124 C 120 -130 176 -80 186 -52 C 176 -24 110 -10 20 -10 L -90 -10 Q -130 -10 -136 -30 Z" fill={cc} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M -90 -14 Q 20 -44 130 -22 L 20 -10 Z" fill="#fff" opacity={0.35} />
        <circle cx={62} cy={-136} r={36} fill={cc} stroke={INK} strokeWidth={7} /><circle cx={62} cy={-134} r={22} fill="#e8a59a" /><circle cx={102} cy={-128} r={30} fill={cc} stroke={INK} strokeWidth={6} /><circle cx={102} cy={-126} r={17} fill="#e8a59a" />
        <ellipse cx={128} cy={-80} rx={9} ry={11 * (((f + 40) % 88) < 4 ? 0.1 : 1)} fill={INK} /><circle cx={131} cy={-84} r={3} fill="#fff" /><circle cx={186} cy={-54} r={9} fill="#e4576b" stroke={INK} strokeWidth={4} /><path d="M 160 -50 l 44 -16 m -44 20 l 48 0 m -48 6 l 42 14" stroke={INK} strokeWidth={2.5} opacity={0.6} />
        {old > 0.5 && <path d="M 112 -100 q 18 -10 32 -2" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />}</g>
    </g>
  );
};
export const Elephant: React.FC<{x: number; y: number; s?: number; flip?: boolean; o?: number}> = ({x, y, s = 1, flip, o = 1}) => {
  const f = useCurrentFrame(); const c = '#8f95a3'; const t = Math.sin(f / 24) * 14;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o} stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <ellipse cx={0} cy={6} rx={330} ry={24} fill="rgba(0,0,0,0.3)" stroke="none" />
      <path d={`M -300 -330 q -50 60 -36 ${150 + t}`} fill="none" strokeWidth={12} />
      {[-200, 60].map((q) => <path key={q} d={`M ${q} -200 L ${q - 4} 0 L ${q + 84} 0 L ${q + 90} -200 Z`} fill={sh(c, 0.75)} />)}
      <path d="M -310 -300 C -320 -470 -120 -520 40 -490 C 160 -480 190 -380 180 -260 C 170 -180 -60 -150 -200 -170 C -290 -180 -310 -230 -310 -300 Z" fill={c} />
      {[-270, 120].map((q) => <g key={q}><path d={`M ${q} -220 L ${q - 4} 0 L ${q + 92} 0 L ${q + 96} -210 Z`} fill={c} />{[0, 1, 2].map((i) => <path key={i} d={`M ${q + 8 + i * 28} -2 q 12 -18 24 0`} fill="#e8e0d0" strokeWidth={5} />)}</g>)}
      <path d={`M 300 -330 C 340 -250 ${330 + t} -150 ${350 + t} -90 C ${356 + t} -50 ${400 + t} -60 ${396 + t} -90 M 236 -290 C 262 -220 ${270 + t} -130 ${290 + t} -70 C ${310 + t} -10 ${420 + t} -10 ${396 + t} -90`} fill={c} />
      <path d="M 130 -440 C 150 -540 300 -550 330 -440 C 340 -380 330 -300 280 -280 C 220 -260 140 -300 130 -380 Z" fill={c} />
      <path d={`M 170 -500 C 60 -560 0 -460 40 -340 C 60 -280 130 -270 170 -330 Q 200 -420 170 -500 Z`} fill={sh(c, 0.88)} transform={`rotate(${t * 0.3} 160 -440)`} />
      <path d="M 288 -290 q 40 60 100 50 q -50 -30 -60 -70 Z" fill="#f4ead6" /><circle cx={272} cy={-420} r={9} fill={INK} stroke="none" /><circle cx={275} cy={-423} r={3} fill="#fff" stroke="none" />
    </g>
  );
};
/** Greenland shark, side view facing left; local ≈ 1000 long, centre 0,0 */
export const Shark: React.FC<{x: number; y: number; s?: number; flip?: boolean; o?: number; rot?: number; scars?: boolean; speed?: number}> = ({x, y, s = 1, flip, o = 1, rot = 0, scars = true, speed = 1}) => {
  const f = useCurrentFrame() * speed; const t = Math.sin(f / 26) * 10;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 44) * 8}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <defs><linearGradient id="gsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b8d92" /><stop offset="0.55" stopColor="#5d6168" /><stop offset="1" stopColor="#7d7f80" /></linearGradient></defs>
      <g transform={`rotate(${t} 380 0)`}><path d="M 360 -34 C 420 -30 470 -80 520 -180 C 540 -190 552 -176 546 -150 C 530 -80 508 -30 500 0 C 512 40 524 80 520 112 C 480 90 440 40 360 36 Z" fill="#5d6168" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
      <path d="M -500 -14 C -490 -76 -400 -122 -240 -132 C -60 -140 160 -100 400 -40 L 400 40 C 200 96 -40 126 -240 118 C -380 112 -484 70 -500 -14 Z" fill="url(#gsh)" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 20 -128 C 40 -170 70 -186 96 -180 C 92 -150 100 -122 130 -108 Z M 250 -76 C 262 -100 284 -112 300 -106 C 298 -88 304 -70 318 -60 Z" fill="#54585f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M -200 96 C -180 ${170 + t} -130 ${220 + t} -84 ${226 + t} C -90 180 -90 130 -100 104 Z`} fill="#54585f" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M 220 84 C 230 116 256 138 280 140 C 278 110 284 80 280 64 Z" fill="#54585f" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-268 + i * 20} -40 q -12 34 2 70`} fill="none" stroke="#2c2f35" strokeWidth={5} strokeLinecap="round" />)}
      <path d="M -484 34 C -450 58 -410 62 -372 50" fill="none" stroke="#2c2f35" strokeWidth={6} strokeLinecap="round" /><circle cx={-400} cy={-34} r={15} fill="#cfe4e4" stroke={INK} strokeWidth={5} /><circle cx={-402} cy={-34} r={7} fill="#5a7a80" />
      {Array.from({length: 46}).map((_, i) => <circle key={i} cx={-380 + random('gs' + i) * 720} cy={-90 + random('gt' + i) * 150} r={2 + random('gu' + i) * 5} fill={i % 2 ? '#a7a9ad' : '#43474d'} opacity={0.4} />)}
      {scars && <g stroke="#b9bbbf" strokeWidth={4} strokeLinecap="round" opacity={0.6}><path d="M -120 -80 l 60 22 M -106 -62 l 44 14 M 120 -40 l 70 8 M -330 -86 l 26 26" /></g>}
      <path d="M -470 -60 C -400 -112 -300 -124 -200 -124" fill="none" stroke="rgba(170,225,255,0.5)" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
/** bowhead whale, facing left; local ≈ 1200 long, centre 0,0 */
export const Bowhead: React.FC<{x: number; y: number; s?: number; flip?: boolean; o?: number; rot?: number; lance?: number; heart?: number; c?: string}> = ({x, y, s = 1, flip, o = 1, rot = 0, lance = 0, heart = 0, c = '#2f3b48'}) => {
  const f = useCurrentFrame(); const t = Math.sin(f / 30) * 9;
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 50) * 10}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o} strokeLinejoin="round">
      <defs><linearGradient id="bwh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sh(c, 1.5)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={sh(c, 0.7)} /></linearGradient></defs>
      <g transform={`rotate(${t} 460 10)`}><path d="M 440 -26 C 500 -30 540 -30 570 -10 C 620 -70 690 -100 740 -96 C 726 -50 690 0 640 10 C 690 30 730 70 736 116 C 680 116 610 70 570 30 C 540 44 500 46 440 44 Z" fill={c} stroke={INK} strokeWidth={8} /></g>
      <path d="M -600 40 C -600 -40 -540 -120 -440 -176 C -340 -230 -260 -200 -200 -190 C -40 -250 180 -190 300 -110 C 380 -66 440 -36 490 -26 L 490 44 C 380 90 240 160 60 190 C -120 214 -380 214 -480 160 C -560 130 -596 90 -600 40 Z" fill="url(#bwh)" stroke={INK} strokeWidth={9} />
      <path d="M -598 56 C -560 130 -470 184 -360 196 C -300 200 -270 170 -280 130 C -300 70 -380 60 -460 40 C -510 28 -570 30 -598 56 Z" fill="#e9e6dc" stroke={INK} strokeWidth={6} />
      <path d="M -596 44 C -540 -20 -470 -60 -380 -50 C -320 -42 -290 10 -270 90" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-530 + i * 44} cy={104 + (i % 2) * 22 + i * 4} r={6} fill={c} opacity={0.6} />)}
      <ellipse cx={-252} cy={104} rx={13} ry={9} fill="#0b0d10" stroke={sh(c, 1.7)} strokeWidth={5} /><circle cx={-256} cy={101} r={3} fill="#fff" />
      <path d={`M -120 150 C -110 ${230 + t} -50 ${290 + t} 20 ${280 + t} C 20 230 -10 180 -30 150 Z`} fill={sh(c, 0.8)} stroke={INK} strokeWidth={7} />
      <path d="M 380 -60 Q 400 0 384 62 M 420 -44 Q 438 4 424 50" fill="none" stroke="#c9ced4" strokeWidth={9} opacity={0.45} /><path d="M -430 -164 C -340 -214 -260 -186 -200 -176 C -60 -226 120 -186 240 -124" fill="none" stroke="rgba(170,225,255,0.55)" strokeWidth={6} strokeLinecap="round" />
      {heart > 0 && <g opacity={heart} transform={`translate(-110,60) scale(${1 + 0.1 * Math.max(0, Math.sin(f / 9))})`}><circle r={70} fill="#ff5d5d" opacity={0.2} /><path d="M 0 40 C -50 4 -40 -36 -14 -32 Q -2 -30 0 -16 Q 4 -32 18 -32 C 44 -32 46 6 0 40 Z" fill="#e23b4e" stroke={INK} strokeWidth={5} /></g>}
      {lance > 0 && <g opacity={lance} transform="translate(40,-110) rotate(24)"><circle r={58} fill={T.gold} opacity={0.2 + 0.1 * Math.sin(f / 6)} /><path d="M -46 -8 L 26 -8 L 52 0 L 26 8 L -46 8 Z" fill="#c9a24a" stroke={INK} strokeWidth={5} /><path d="M -30 -8 V 8 M -14 -8 V 8" stroke={INK} strokeWidth={3} /></g>}
    </g>
  );
};
export const Ice: React.FC<{y?: number; o?: number}> = ({y = 170, o = 1}) => (
  <g opacity={o}><path d={`M -40 -20 L -40 ${y} ${Array.from({length: 14}).map((_, i) => `L ${i * 150 + 30} ${y + (i % 2 ? 54 : -18) + random('ic' + i) * 40}`).join(' ')} L 2000 -20 Z`} fill="#cfe8f2" opacity={0.92} /><path d={`M -40 -20 L -40 ${y - 60} ${Array.from({length: 14}).map((_, i) => `L ${i * 150 + 60} ${y - 70 + (i % 2 ? 30 : -14)}`).join(' ')} L 2000 -20 Z`} fill="#f2fafd" /></g>
);

// ------------------------------------------------------------------ objects
/** human eye close-up with a cloudy lens (cloud 0..1) */
export const LensEye: React.FC<{x: number; y: number; r?: number; cloud?: number; iris?: string; fish?: boolean; core?: number}> = ({x, y, r = 210, cloud = 0, iris = '#7a4a26', fish = false, core = 0}) => {
  const f = useCurrentFrame(); const g = Math.sin(f / 40) * 5;
  return (
    <g transform={`translate(${x},${y})`}>
      {!fish && <path d={`M ${-r * 2} 0 Q 0 ${-r * 1.75} ${r * 2} 0 Q 0 ${r * 1.5} ${-r * 2} 0 Z`} fill="#fbf5ee" stroke={INK} strokeWidth={14} strokeLinejoin="round" />}
      <g transform={`translate(${g},0)`}><circle r={r} fill={fish ? '#6d8f98' : iris} stroke={INK} strokeWidth={12} />
        {Array.from({length: 44}).map((_, i) => { const a = (i / 44) * 6.283; return <line key={i} x1={Math.cos(a) * r * 0.52} y1={Math.sin(a) * r * 0.52} x2={Math.cos(a) * r * (0.86 + 0.08 * (i % 3))} y2={Math.sin(a) * r * (0.86 + 0.08 * (i % 3))} stroke={fish ? '#a9c9cf' : '#d99a5a'} strokeWidth={5} opacity={0.55} />; })}
        <circle r={r * 0.5} fill="#0d0a0c" /><circle r={r * 0.5} fill="#e4e2d6" opacity={cloud * 0.82} />{cloud > 0 && Array.from({length: 26}).map((_, i) => { const a = random('le' + i) * 6.28, q = r * 0.42 * Math.sqrt(random('lf' + i)); return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={r * (0.05 + random('lg' + i) * 0.07)} fill="#fff" opacity={cloud * 0.35} />; })}
        {core > 0 && <g opacity={core}><circle r={r * 0.2} fill={T.gold} opacity={0.9} /><circle r={r * (0.28 + 0.05 * Math.sin(f / 8))} fill="none" stroke={T.gold} strokeWidth={6} /></g>}
        <circle cx={-r * 0.32} cy={-r * 0.36} r={r * 0.13} fill="#fff" opacity={0.9} /></g>
    </g>
  );
};
export const Lock: React.FC<{x: number; y: number; s?: number; open?: number; c?: string; label?: string; o?: number}> = ({x, y, s = 1, open = 0, c = '#c9a24a', label, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><g transform={`translate(${open * 30},${-open * 34}) rotate(${open * 26} 40 -30)`}><path d="M -40 -20 L -40 -62 A 40 40 0 0 1 40 -62 L 40 -20" fill="none" stroke={INK} strokeWidth={30} /><path d="M -40 -20 L -40 -62 A 40 40 0 0 1 40 -62 L 40 -20" fill="none" stroke="#cfd6de" strokeWidth={17} /></g>
    <rect x={-70} y={-30} width={140} height={112} rx={18} fill={open > 0.5 ? '#45b87a' : c} stroke={INK} strokeWidth={9} /><circle cx={0} cy={18} r={14} fill={INK} /><path d="M -7 22 L 7 22 L 11 54 L -11 54 Z" fill={INK} />
    {label && <text x={0} y={124} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={25} fill={T.text}>{label}</text>}</g>
);
export const DoorBig: React.FC<{x: number; y: number; s?: number; open?: number; c?: string; light?: string; label?: string; children?: React.ReactNode}> = ({x, y, s = 1, open = 0, c = '#7a4a2c', light = '#ffe2a0', label, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-170} y={-620} width={340} height={620} fill="#d9c6a4" stroke={INK} strokeWidth={10} /><rect x={-140} y={-590} width={280} height={590} fill={open > 0.02 ? light : '#120c0a'} stroke={INK} strokeWidth={6} />
    {open > 0.02 && <g opacity={open}>{children}</g>}
    <path d={`M -140 -590 L ${-140 + 280 * (1 - open * 0.82)} ${-590 + open * 34} L ${-140 + 280 * (1 - open * 0.82)} ${-open * -26} L -140 0 Z`} fill={sh(c, 1 - open * 0.25)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {open < 0.4 && <><rect x={-106} y={-540} width={212 * (1 - open)} height={220} rx={10} fill={sh(c, 0.82)} stroke={INK} strokeWidth={5} /><rect x={-106} y={-280} width={212 * (1 - open)} height={220} rx={10} fill={sh(c, 0.82)} stroke={INK} strokeWidth={5} /><circle cx={104 - open * 220} cy={-300} r={15} fill="#f2c14e" stroke={INK} strokeWidth={5} /></>}
    {label && <><rect x={-120} y={-700} width={240} height={64} rx={12} fill="#1a2436" stroke={INK} strokeWidth={6} /><text x={0} y={-657} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>{label}</text></>}</g>
);
/** wall mirror; children are drawn clipped inside the glass (local 0,0 = centre, 560×760) */
export const Mirror: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; glow?: number; id?: string; glass?: string}> = ({x, y, s = 1, children, glow = 0, id = 'mir', glass = '#a9cbd6'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{glow > 0 && <rect x={-340} y={-440} width={680} height={880} rx={90} fill="#ffe2a0" opacity={0.16 * glow} style={{filter: 'blur(30px)'}} />}
    <rect x={-306} y={-406} width={612} height={812} rx={66} fill="#8a5a34" stroke={INK} strokeWidth={10} /><clipPath id={id}><rect x={-272} y={-372} width={544} height={744} rx={44} /></clipPath>
    <g clipPath={`url(#${id})`}><rect x={-280} y={-380} width={560} height={760} fill={glass} />{children}<path d="M -280 120 L 60 -380 L 160 -380 L -280 270 Z" fill="#fff" opacity={0.1} /><path d="M -280 340 L 230 -380 L 262 -380 L -280 390 Z" fill="#fff" opacity={0.08} /></g>
    <rect x={-272} y={-372} width={544} height={744} rx={44} fill="none" stroke={INK} strokeWidth={8} /></g>
);
/** sliding text pill */
export const Pill: React.FC<{x: number; y: number; text: string; c?: string; size?: number; o?: number; fill?: string}> = ({x, y, text, c = T.gold, size = 30, o = 1, fill = 'rgba(6,9,16,0.78)'}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * clamp01(o)})`, opacity: clamp01(o), padding: '10px 24px', borderRadius: 40, background: fill, border: `2px solid ${c}`, fontFamily: F.head, fontWeight: 900, fontSize: size, color: T.text, whiteSpace: 'nowrap'}}>{text}</div>
);
/** pop scale 0→1 with overshoot for SVG groups */
export const Pop: React.FC<{at: number; x: number; y: number; children: React.ReactNode; out?: number; dur?: number}> = ({at, x, y, children, out, dur = 14}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + dur, easeOut); const o = out === undefined ? 1 : 1 - ramp(f, out, out + 10); if (t <= 0 || o <= 0) return null; const k = t < 1 ? t * (1 + 0.25 * Math.sin(t * Math.PI)) : 1 + 0.012 * Math.sin((f - at) / 16);
  return <g transform={`translate(${x},${y}) scale(${k})`} opacity={o * Math.min(1, t * 2)}>{children}</g>;
};
