// fin25 "ONE DAY." kit – film style from fin23/fin24 (bean hero) + new villain MURPH (a grinning storm cloud that rains bills), umbrella, rainy-day jar, rain, street.
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {HAND, INK} from '../fin23-later/kit';
export {Egg, Room, Bed, Blanket, lieX, Clock, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD} from '../fin23-later/kit';
export {Squash, spring, rnd, fade, smooth, Motes, Say, Seg, FeedDefs} from '../fin24-compare/kit';
export {Car, Receipt, Bench, Box} from '../fin24-compare/FilmA';
import {rnd} from '../fin24-compare/kit';

export const STORM = '#5b6478', STORM2 = '#3c4354', BOLT = '#ffe066', UMB = '#3fbf6a', UMB2 = '#2e8f50', SKYDAY = '#8fc4e8', BILL = '#e9f2dc';

/** MURPH – storm-cloud villain. x,y = centre of the cloud. s=1 → ~360 px wide. talk opens the grin. rain 0..1, bills = paper bills fall instead of drops. */
export const Murph: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'smug' | 'happy' | 'grumpy' | 'small' | 'shock'; rain?: number; bills?: boolean; bolt?: number; eyes?: number; flip?: boolean}> =
  ({x, y, s = 1, talk = 0, mood = 'smug', rain = 0, bills, bolt = 0, eyes = 1, flip}) => {
    const {s: sec, f} = useSec(); const bob = Math.sin(sec * 1.3 + x * 0.01) * 10; const puff = 1 + Math.sin(sec * 2.1 + x) * 0.025;
    const blobs: [number, number, number][] = [[-120, 10, 70], [-60, -40, 90], [30, -60, 100], [110, -20, 80], [150, 30, 60], [60, 30, 85], [-40, 40, 80]];
    const lid = mood === 'grumpy' ? 10 : mood === 'happy' ? -4 : mood === 'shock' ? -10 : 4; const op = talk * 22;
    return <g transform={`translate(${x},${y + bob}) scale(${(flip ? -s : s) * puff},${s / puff})`}>
      {/* rain / bills under the cloud */}
      {rain > 0 && Array.from({length: Math.round(16 * rain) + 2}, (_, i) => { const p = ((sec * (bills ? 0.55 : 1.6) + rnd(i)) % 1); const rx = -140 + rnd(i + 7) * 300 + (bills ? Math.sin(sec * 3 + i) * 16 : 0);
        return bills ? <g key={i} transform={`translate(${rx},${70 + p * 520}) rotate(${Math.sin(sec * 4 + i) * 30})`} opacity={1 - p}><rect x={-22} y={-12} width={44} height={24} rx={2} fill={BILL} stroke={INK} strokeWidth={2} /><text x={0} y={7} textAnchor="middle" fontFamily={HAND} fontSize={16} fill="#c22a2a">$</text></g>
          : <path key={i} d={`M${rx},${70 + p * 520} l-6,26`} stroke="#9cc8f0" strokeWidth={4} strokeLinecap="round" opacity={0.8 * (1 - p * 0.5)} />; })}
      {bolt > 0 && <path d="M20,60 L-20,150 L16,150 L-30,260 L60,130 L22,130 L54,60 Z" fill={BOLT} stroke={INK} strokeWidth={4} opacity={bolt} filter="url(#glowS)" />}
      <ellipse cx={0} cy={70} rx={190} ry={20} fill="#000" opacity={0.15} />
      {blobs.map(([bx, by, r], i) => <circle key={i} cx={bx} cy={by + Math.sin(sec * 1.7 + i) * 3} r={r + 6} fill={INK} />)}
      {blobs.map(([bx, by, r], i) => <circle key={'b' + i} cx={bx} cy={by + Math.sin(sec * 1.7 + i) * 3} r={r} fill={i % 2 ? STORM : '#667086'} />)}
      <path d="M-160,40 Q0,80 170,40" stroke={STORM2} strokeWidth={30} strokeLinecap="round" fill="none" opacity={0.6} />
      <circle cx={-40} cy={-90} r={34} fill="#fff" opacity={0.08} />
      {eyes > 0 && <g opacity={eyes}>
        {[-1, 1].map((q) => <g key={q}><ellipse cx={q * 46} cy={-10} rx={20} ry={mood === 'shock' ? 24 : 18} fill="#f4f6fa" /><circle cx={q * 46 + 4} cy={-6} r={9} fill={INK} />
          <path d={`M${q * 20},${-34 + (q > 0 ? 0 : 0) + lid * (q > 0 ? 1 : 1)} L${q * 72},${-44 - lid * 0.4}`} stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>)}
        {rnd(Math.floor(f / 90)) > 0.85 && f % 90 < 5 && <rect x={-80} y={-30} width={160} height={30} fill="#667086" />}
        {mood === 'grumpy' || mood === 'small' ? <path d={`M-34,${42 + op * 0.3} Q0,${26} 34,${42 + op * 0.3}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          : mood === 'shock' ? <ellipse cx={0} cy={38} rx={16} ry={12 + op * 0.4} fill={INK} />
          : <path d={`M-56,26 Q0,${52 + op} 56,26 Q0,${40 + op * 0.4} -56,26 Z`} fill={INK} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
        {mood !== 'grumpy' && mood !== 'small' && mood !== 'shock' && <path d="M-40,30 L-30,38 L-20,32 L-10,40 L0,33 L10,40 L20,32 L30,38 L40,30" fill="none" stroke="#f4f6fa" strokeWidth={3} />}
      </g>}
    </g>; };

/** green umbrella. x,y = hand position (bottom of handle). open 0..1. */
export const Umbrella: React.FC<{x: number; y: number; s?: number; open?: number; tilt?: number}> = ({x, y, s = 1, open = 1, tilt = 0}) => {
  const w = 40 + 170 * open, h = 30 + 80 * open;
  return <g transform={`translate(${x},${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M0,0 L0,-260 M0,0 Q0,18 -16,18 Q-30,18 -30,4" stroke="#3a2a20" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d={`M${-w},-250 Q0,${-250 - h * 2.2} ${w},-250 Q${w * 0.66},-270 ${w * 0.33},-250 Q0,-270 ${-w * 0.33},-250 Q${-w * 0.66},-270 ${-w},-250 Z`} fill={UMB} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {open > 0.3 && [-0.33, 0.33].map((q) => <path key={q} d={`M0,${-250 - h * 1.05} Q${q * w * 0.7},${-250 - h * 0.6} ${q * w},-252`} stroke={UMB2} strokeWidth={4} fill="none" />)}
    <path d={`M0,${-250 - h * 1.08} l0,-20`} stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>; };

/** glass jar with coins. lvl 0..1 */
export const Jar: React.FC<{x: number; y: number; s?: number; lvl?: number; label?: string; amt?: string}> = ({x, y, s = 1, lvl = 0, label = 'RAINY DAY', amt}) => {
  const {s: sec} = useSec(); const h = 220 * Math.min(1, lvl);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={14} fill="#000" opacity={0.3} />
    <path d="M-96,-250 L-96,-20 Q-96,0 -76,0 L76,0 Q96,0 96,-20 L96,-250" fill="#ffffff14" stroke="#cfd6e0" strokeWidth={6} />
    {h > 0 && <g><rect x={-90} y={-6 - h} width={180} height={h} fill="#e8b74a" />{Array.from({length: Math.ceil(h / 22)}, (_, i) => <path key={i} d={`M-90,${-6 - i * 22} q22,-8 45,0 t45,0 t45,0 t45,0`} stroke="#b88a2a" strokeWidth={3} fill="none" />)}</g>}
    <rect x={-104} y={-282} width={208} height={36} rx={8} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
    <rect x={-80} y={-170} width={160} height={60} rx={6} fill="#f4efe2" stroke={INK} strokeWidth={3} transform={`rotate(${Math.sin(sec * 0.7) * 1.5})`} />
    <text x={0} y={-130} textAnchor="middle" fontFamily={HAND} fontSize={32} fill="#2e6b3f">{label}</text>
    {amt && <text x={0} y={-300} textAnchor="middle" fontFamily={HAND} fontSize={56} fill="#9fe8b4" stroke={INK} strokeWidth={6} paintOrder="stroke">{amt}</text>}
    <path d="M-70,-230 L-70,-60" stroke="#fff" strokeWidth={8} opacity={0.18} strokeLinecap="round" /></g>; };

/** full-screen rain (screen or world space) */
export const Rain: React.FC<{n?: number; o?: number; w?: number; h?: number; x0?: number; y0?: number; slant?: number}> = ({n = 80, o = 0.6, w = 1920, h = 1080, x0 = 0, y0 = 0, slant = 10}) => {
  const {s} = useSec(); if (o <= 0) return null;
  return <g opacity={o}>{Array.from({length: n}, (_, i) => { const p = (s * (1.3 + rnd(i) * 0.6) + rnd(i + 4)) % 1; const x = x0 + rnd(i + 9) * w + p * slant * 4, y = y0 - 60 + p * (h + 120);
    return <path key={i} d={`M${x},${y} l${-slant * 0.5},${24 + rnd(i) * 16}`} stroke="#a8c8e8" strokeWidth={2.5} strokeLinecap="round" opacity={0.5 + rnd(i + 2) * 0.5} />; })}</g>; };

/** sky + town street. tone: day | grey | night | dusk */
export const Street: React.FC<{tone?: 'day' | 'grey' | 'night' | 'dusk'; scroll?: number}> = ({tone = 'day', scroll = 0}) => {
  const {s} = useSec(); const sky = {day: ['#8fc4e8', '#d6ecf6'], grey: ['#5a6372', '#8a93a2'], night: ['#121624', '#232a40'], dusk: ['#e08a5a', '#ffcf8a']}[tone];
  const hs = ((scroll % 1920) + 1920) % 1920;
  return <g>
    <defs><linearGradient id={`sky_${tone}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
    <rect x={-800} y={-600} width={3520} height={1460} fill={`url(#sky_${tone})`} />
    {tone === 'day' && <circle cx={1560} cy={200} r={90} fill="#ffe08a" opacity={0.95} />}
    {tone === 'dusk' && <circle cx={1500} cy={560} r={180} fill="#ffd28a" />}
    {tone === 'night' && Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 5) * 400} r={1.5} fill="#fff" opacity={0.6} />)}
    {[0, 1].map((k) => <g key={k} transform={`translate(${-hs * 0.4 + k * 1920 * 0.4 * 0 + k * 1920},0)`}>
      {Array.from({length: 9}, (_, i) => { const bx = i * 220 + 20, bh = 160 + rnd(i) * 180; const col = tone === 'night' ? '#1c2232' : tone === 'grey' ? '#4a5262' : tone === 'dusk' ? '#8a4a40' : '#a8b8c8';
        return <g key={i}><rect x={bx} y={700 - bh} width={180} height={bh} fill={col} />{Array.from({length: 4}, (_, j) => <rect key={j} x={bx + 24 + (j % 2) * 80} y={720 - bh + 30 + Math.floor(j / 2) * 60} width={44} height={34} fill={tone === 'night' ? (rnd(i * 4 + j) > 0.4 ? '#ffd28a' : '#2a3042') : '#ffffff33'} />)}</g>; })}</g>)}
    <rect x={-800} y={700} width={3520} height={160} fill={tone === 'night' ? '#1a1c24' : '#6a6e78'} />
    <rect x={-800} y={860} width={3520} height={600} fill={tone === 'night' ? '#101116' : '#3a3c44'} />
    {Array.from({length: 14}, (_, i) => <rect key={i} x={((i * 200 - scroll * 1.0) % 2800 + 2800) % 2800 - 400} y={772} width={110} height={12} rx={4} fill="#e8e2c8" opacity={0.7} />)}
    {tone === 'grey' && <rect x={-800} y={860} width={3520} height={8} fill="#8aa0c0" opacity={0.25 + 0.1 * Math.sin(s * 3)} />}
  </g>; };

/** paper bill with title + amount */
export const Bill: React.FC<{x: number; y: number; s?: number; r?: number; t: string; amt: string; red?: boolean}> = ({x, y, s = 1, r = 0, t, amt, red = true}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-120} y={-80} width={240} height={160} rx={6} fill="#f4f1e8" stroke={INK} strokeWidth={4} />
    <text x={0} y={-34} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={INK}>{t}</text><path d="M-90,-10 L90,-10" stroke="#9a948a" strokeWidth={3} />
    <text x={0} y={52} textAnchor="middle" fontFamily={HAND} fontSize={56} fill={red ? '#c22a2a' : '#2e6b3f'}>{amt}</text></g>;

/** domino (falls at t) */
export const Domino: React.FC<{x: number; y: number; t: number; label: string; s?: number}> = ({x, y, t, label, s = 1}) => { const {s: sec} = useSec(); const a = interpolate(sec, [t, t + 0.35], [0, 78], {...clamp, easing: (u) => u * u});
  return <g transform={`translate(${x},${y}) scale(${s}) rotate(${a})`}><rect x={-34} y={-200} width={68} height={200} rx={10} fill="#f4f1e8" stroke={INK} strokeWidth={5} />
    <text x={0} y={-100} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK} transform="rotate(-90,0,-100)">{label}</text></g>; };

/** gas-station style payday-loan sign */
export const LoanSign: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const {s: sec} = useSec(); const blink = Math.sin(sec * 8) > 0;
  return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-8} y={-260} width={16} height={260} fill="#3a3a42" />
    <rect x={-170} y={-420} width={340} height={170} rx={14} fill="#1a1a22" stroke={blink ? '#ffcc33' : '#8a6a20'} strokeWidth={8} />
    <text x={0} y={-350} textAnchor="middle" fontFamily={HAND} fontSize={56} fill="#ffcc33">CASH NOW!</text>
    <text x={0} y={-290} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#f4f1e8">no credit check *</text></g>; };

/** kinetic text in svg space */
export const Kin: React.FC<{x: number; y: number; txt: string; t: number; size?: number; color?: string; t2?: number; rot?: number}> = ({x, y, txt, t, size = 90, color = '#fff', t2, rot = 0}) => {
  const {s} = useSec(); if (s < t || (t2 && s > t2)) return null; const p = prog(s, t, 0.25); const sc = interpolate(s, [t, t + 0.12, t + 0.3], [0.5, 1.12, 1], clamp);
  return <text x={x} y={y} textAnchor="middle" transform={`translate(${x},${y}) rotate(${rot}) scale(${sc}) translate(${-x},${-y})`} fontFamily={HAND} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 8} paintOrder="stroke" opacity={t2 ? Math.min(p, interpolate(s, [t2 - 0.3, t2], [1, 0], clamp)) : p}>{txt}</text>; };

export const Phone: React.FC = () => <rect x={-14} y={-24} width={28} height={50} rx={5} fill="#141418" />;
/** a lightning flash overlay amount for times */
export const flashAt = (s: number, ts: number[]) => { let v = 0; for (const t of ts) v = Math.max(v, interpolate(s, [t, t + 0.05, t + 0.12, t + 0.2, t + 0.6], [0, 0.9, 0.2, 0.7, 0], clamp)); return v; };
export {prog, clamp, useSec, interpolate};
