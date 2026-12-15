// fin26 "MINIMUM." kit – film style from fin23–fin25 (bean hero) + new villain MIN (a sweet little MIN DUE button that shrinks every month),
// card statement with the minimum-payment warning box, treadmill, ball & chain, plastic cards, interest/principal split bar, couch, desk.
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {HAND, INK} from '../fin23-later/kit';
import {rnd} from '../fin24-compare/kit';
export {Egg, Room, Bed, Blanket, lieX, Clock, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD} from '../fin23-later/kit';
export {Squash, spring, rnd, fade, smooth, Motes, Say, Seg, FeedDefs} from '../fin24-compare/kit';
export {Car, Receipt, Bench, Box} from '../fin24-compare/FilmA';
export {Street, Kin, Phone, Jar, Rain} from '../fin25-oneday/kit';

export const MINT = '#7fe0c4', MINT2 = '#4fb89a', BLUSH = '#ff9ec7', CANDY = '#ffd6ea', GOLD = '#e8c23a', DEBT = '#ff6a5a', PAY = '#5fd08a';

/** MIN – the sweet villain. x,y = feet. s=1 → ~220 px tall button. talk opens the mouth. mood: sweet | smug | shock | sad | nervous | shh.
 *  shades = sunglasses (0% disguise), amt = text on the button face (e.g. "$143"). */
export const Min: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'sweet' | 'smug' | 'shock' | 'sad' | 'nervous' | 'shh'; amt?: string; shades?: boolean; flip?: boolean; hop?: number; col?: string}> =
  ({x, y, s = 1, talk = 0, mood = 'sweet', amt = 'MIN', shades, flip, hop = 0, col = MINT}) => {
    const {s: sec, f} = useSec(); const bob = Math.abs(Math.sin(sec * 3.2 + x * 0.01)) * 8 * (mood === 'nervous' ? 2 : 1) + hop;
    const sq = 1 + Math.sin(sec * 6.4 + x) * 0.03; const blink = (f + Math.round(x)) % 89 < 4 ? 0.15 : 1;
    const jit = mood === 'nervous' ? Math.sin(f * 2.3) * 3 : 0; const mo = talk * 18;
    const eyeY = -118, ey = (mood === 'shock' ? 16 : 12) * blink;
    return <g transform={`translate(${x + jit},${y - bob}) scale(${(flip ? -1 : 1) * s * (2 - sq)},${s * sq})`}>
      <ellipse cx={0} cy={bob / s} rx={70} ry={10} fill="#000" opacity={0.25} />
      <circle cx={0} cy={-110} r={150} fill={col} opacity={0.08 + Math.sin(sec * 2) * 0.03} />
      {/* legs + arms */}
      <path d={`M-22,-30 L-26,${-2 + Math.sin(sec * 6) * 3} M22,-30 L26,${-2 - Math.sin(sec * 6) * 3}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d={mood === 'shh' ? 'M-78,-110 Q-60,-120 -24,-150' : mood === 'shock' || mood === 'nervous' ? 'M-80,-120 L-112,-176' : `M-80,-110 Q-104,${-90 + Math.sin(sec * 3) * 10} -112,-70`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={mood === 'shock' || mood === 'nervous' ? 'M80,-120 L112,-176' : `M80,-110 Q104,${-130 - Math.sin(sec * 3 + 1) * 14} 118,-160`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={mood === 'shh' ? -24 : -112} cy={mood === 'shh' ? -150 : mood === 'shock' || mood === 'nervous' ? -176 : -70} r={9} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={mood === 'shock' || mood === 'nervous' ? 112 : 118} cy={mood === 'shock' || mood === 'nervous' ? -176 : -160} r={9} fill="#fff" stroke={INK} strokeWidth={4} />
      {/* body: a soft rounded button with a rim */}
      <rect x={-84} y={-206} width={168} height={180} rx={70} fill={MINT2} stroke={INK} strokeWidth={6} />
      <rect x={-76} y={-214} width={152} height={168} rx={64} fill={col} stroke={INK} strokeWidth={5} />
      <path d="M-52,-188 Q-20,-204 20,-196" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
      <text x={0} y={-58} textAnchor="middle" fontFamily={HAND} fontSize={amt.length > 4 ? 34 : 40} fill="#1f5c4a">{amt}</text>
      {/* face */}
      {shades ? <g><path d="M-58,-132 L58,-132 L52,-104 Q30,-96 8,-108 L-8,-108 Q-30,-96 -52,-104 Z" fill="#141418" /><path d="M-40,-126 L-28,-118" stroke="#fff" strokeWidth={3} opacity={0.6} /></g> : <>
        <ellipse cx={-26} cy={eyeY} rx={11} ry={ey} fill={INK} /><ellipse cx={26} cy={eyeY} rx={11} ry={ey} fill={INK} />
        {blink > 0.5 && <><circle cx={-22} cy={eyeY - 5} r={4} fill="#fff" /><circle cx={30} cy={eyeY - 5} r={4} fill="#fff" /></>}
        {mood === 'sad' && <path d="M-40,-142 L-14,-134 M40,-142 L14,-134" stroke={INK} strokeWidth={4} />}
        {mood === 'smug' && <path d="M-40,-136 L-14,-140 M40,-136 L14,-140" stroke={INK} strokeWidth={4} />}</>}
      <ellipse cx={-48} cy={-96} rx={12} ry={7} fill={BLUSH} opacity={0.75} /><ellipse cx={48} cy={-96} rx={12} ry={7} fill={BLUSH} opacity={0.75} />
      {mood === 'shock' || mood === 'nervous' ? <ellipse cx={0} cy={-88} rx={10 + mo * 0.3} ry={8 + mo * 0.6} fill={INK} />
        : mood === 'sad' ? <path d={`M-16,-82 Q0,${-94 - mo * 0.2} 16,-82`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        : mood === 'shh' ? <circle cx={0} cy={-90} r={6} fill={INK} />
        : <path d={`M-22,-96 Q0,${-82 + mo} 22,-96 ${mo > 2 ? 'Z' : ''}`} stroke={INK} strokeWidth={5} fill={mo > 2 ? '#7a2a3a' : 'none'} strokeLinecap="round" />}
      {mood === 'nervous' && [0, 1].map((i) => <path key={i} d={`M${60 + i * 16},${-170 + ((sec * 60 + i * 20) % 40)} q6,10 0,14 q-6,-4 0,-14`} fill="#9cd8ff" />)}
    </g>; };

/** credit card statement with BALANCE, MIN DUE and the minimum-payment warning box. hi: 0 none, 1 min row, 2 3-year row */
export const Statement: React.FC<{x: number; y: number; s?: number; r?: number; bal?: string; min?: string; box?: number; hi?: number}> = ({x, y, s = 1, r = 0, bal = '$5,000.00', min = '$143.33', box = 1, hi = 0}) => {
  const {s: sec} = useSec(); const glow = 0.5 + Math.sin(sec * 5) * 0.5;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-262} y={-352} width={540} height={720} rx={8} fill="#000" opacity={0.25} />
    <rect x={-270} y={-360} width={540} height={720} rx={8} fill="#f6f3ea" stroke={INK} strokeWidth={5} />
    <rect x={-270} y={-360} width={540} height={70} fill="#2a3a6a" /><text x={-240} y={-312} fontFamily={HAND} fontSize={36} fill="#fff">CARD STATEMENT</text>
    <text x={-240} y={-240} fontFamily={HAND} fontSize={30} fill="#5a6070">New balance</text><text x={240} y={-240} textAnchor="end" fontFamily={HAND} fontSize={40} fill={INK}>{bal}</text>
    <text x={-240} y={-190} fontFamily={HAND} fontSize={30} fill="#5a6070">APR</text><text x={240} y={-190} textAnchor="end" fontFamily={HAND} fontSize={34} fill={INK}>22.4%</text>
    <rect x={-250} y={-160} width={500} height={70} rx={10} fill={CANDY} stroke={MINT2} strokeWidth={4} />
    <text x={-230} y={-114} fontFamily={HAND} fontSize={34} fill="#1f5c4a">MINIMUM DUE</text><text x={230} y={-112} textAnchor="end" fontFamily={HAND} fontSize={46} fill="#1f5c4a">{min}</text>
    {box > 0 && <g opacity={box}>
      <rect x={-250} y={-60} width={500} height={400} fill="#fff" stroke={INK} strokeWidth={3} />
      <text x={-232} y={-24} fontFamily={HAND} fontSize={26} fill={INK}>Minimum Payment Warning:</text>
      <text x={-232} y={6} fontFamily={HAND} fontSize={19} fill="#5a6070">If you make only the minimum payment each period,</text>
      <text x={-232} y={30} fontFamily={HAND} fontSize={19} fill="#5a6070">you will pay more in interest and it will take longer.</text>
      <path d="M-240,50 L240,50 M-240,90 L240,90 M-240,200 L240,200 M-40,50 L-40,330 M120,50 L120,330" stroke="#9a948a" strokeWidth={2} />
      <text x={-232} y={78} fontFamily={HAND} fontSize={20} fill={INK}>If you pay...</text><text x={-30} y={78} fontFamily={HAND} fontSize={20} fill={INK}>you'll pay it off in</text><text x={130} y={78} fontFamily={HAND} fontSize={20} fill={INK}>and end up paying</text>
      {hi === 1 && <rect x={-246} y={92} width={492} height={106} fill="#ff6a5a" opacity={0.15 + glow * 0.15} />}
      {hi === 2 && <rect x={-246} y={202} width={492} height={126} fill="#5fd08a" opacity={0.15 + glow * 0.15} />}
      <text x={-232} y={130} fontFamily={HAND} fontSize={24} fill={INK}>only the</text><text x={-232} y={160} fontFamily={HAND} fontSize={24} fill={INK}>minimum</text>
      <text x={40} y={150} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#c22a2a">19 years</text><text x={180} y={150} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#c22a2a">$13,257</text>
      <text x={-232} y={250} fontFamily={HAND} fontSize={24} fill={INK}>$192 a month</text>
      <text x={40} y={262} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#2e8f50">3 years</text><text x={180} y={262} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#2e8f50">$6,912</text>
      <text x={40} y={300} textAnchor="middle" fontFamily={HAND} fontSize={18} fill="#2e8f50">(saves $6,345)</text></g>}
  </g>; };

/** treadmill: belt runs with `run` speed; label on the console */
export const Treadmill: React.FC<{x: number; y: number; s?: number; run?: number; label?: string}> = ({x, y, s = 1, run = 1, label = 'MINIMUM'}) => {
  const {s: sec} = useSec(); const off = (sec * 260 * run) % 60;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-300,0 L300,0 L320,40 L-320,40 Z" fill="#2b2a31" stroke={INK} strokeWidth={5} />
    <rect x={-300} y={-12} width={600} height={16} rx={8} fill="#3a3946" />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M${-300 + ((i * 60 - off + 720) % 720) - 60},-10 l0,12`} stroke="#5a5866" strokeWidth={4} />)}
    <path d="M240,-8 L250,-300 M240,-8 L270,-300" stroke="#5a5866" strokeWidth={10} />
    <rect x={170} y={-360} width={170} height={84} rx={14} fill="#1e1d24" stroke={INK} strokeWidth={5} />
    <text x={255} y={-306} textAnchor="middle" fontFamily={HAND} fontSize={label.length > 8 ? 26 : 32} fill={MINT}>{label}</text>
  </g>; };

/** ball & chain from (x1,y1) to a debt ball at (x2,y2) with radius r and label */
export const BallChain: React.FC<{x1: number; y1: number; x2: number; y2: number; r?: number; label?: string; broken?: number}> = ({x1, y1, x2, y2, r = 90, label = '$5,000', broken = 0}) => {
  const n = 10; const links = Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n; const sag = Math.sin(u * Math.PI) * 40; return [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u + sag]; });
  return <g>
    {links.map(([lx, ly], i) => broken > 0 && Math.abs(i - n / 2) < 1 ? null : <ellipse key={i} cx={lx + (broken && i > n / 2 ? broken * 40 : 0)} cy={ly + (broken ? broken * 30 * (i > n / 2 ? 1 : 0.4) : 0)} rx={14} ry={9} fill="none" stroke="#8a8a96" strokeWidth={6} transform={`rotate(${i % 2 ? 0 : 90},${lx},${ly})`} />)}
    <circle cx={x2} cy={y2} r={r} fill="#2b2a31" stroke={INK} strokeWidth={6} /><path d={`M${x2 - r * 0.5},${y2 - r * 0.55} q${r * 0.2},${-r * 0.2} ${r * 0.45},${-r * 0.2}`} stroke="#fff" strokeWidth={6} opacity={0.3} fill="none" />
    <text x={x2} y={y2 + r * 0.18} textAnchor="middle" fontFamily={HAND} fontSize={Math.max(24, r * 0.42)} fill={DEBT}>{label}</text>
  </g>; };

/** a plastic card */
export const Plastic: React.FC<{x: number; y: number; s?: number; r?: number; col?: string; name?: string; bal?: string; dead?: number}> = ({x, y, s = 1, r = 0, col = '#2a3a6a', name = 'CARD', bal, dead = 0}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={1 - dead * 0.5}>
    <rect x={-150} y={-95} width={300} height={190} rx={22} fill={col} stroke={INK} strokeWidth={6} /><rect x={-110} y={-40} width={56} height={42} rx={6} fill={GOLD} />
    <text x={130} y={-50} textAnchor="end" fontFamily={HAND} fontSize={34} fill="#f2efe8">{name}</text>
    {bal && <text x={-120} y={70} fontFamily={HAND} fontSize={40} fill="#f2efe8">{bal}</text>}
    {dead > 0 && <g opacity={dead}><path d="M-150,-95 L150,95 M150,-95 L-150,95" stroke={PAY} strokeWidth={12} /><text x={0} y={20} textAnchor="middle" fontFamily={HAND} fontSize={70} fill={PAY} stroke={INK} strokeWidth={6} paintOrder="stroke" transform="rotate(-12)">PAID</text></g>}
  </g>;

/** a payment split into interest (red) and debt (green) */
export const Split: React.FC<{x: number; y: number; w?: number; total: number; interest: number; t: number; label?: string}> = ({x, y, w = 900, total, interest, t, label}) => {
  const {s} = useSec(); const p = prog(s, t, 0.8); const q = prog(s, t + 0.8, 0.8); const wi = w * interest / total * p;
  return <g transform={`translate(${x},${y})`} opacity={prog(s, t, 0.3)}>
    {label && <text x={0} y={-30} fontFamily={HAND} fontSize={44} fill="#f2efe8">{label}</text>}
    <rect x={0} y={0} width={w} height={90} rx={16} fill="#2b2a31" stroke={INK} strokeWidth={5} />
    <rect x={0} y={0} width={wi} height={90} rx={16} fill={DEBT} /><rect x={wi} y={0} width={(w - w * interest / total) * q} height={90} rx={0} fill={PAY} />
    {p > 0.6 && <text x={wi / 2} y={62} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#2b1010">${interest.toFixed(0)} interest</text>}
    {q > 0.6 && <text x={wi + (w - wi) / 2} y={62} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#0f2b18">${(total - interest).toFixed(0)} debt</text>}
  </g>; };

/** tiny props */
export const Couch: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = '#c86a4a'}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-200} y={-150} width={400} height={90} rx={30} fill={col} stroke={INK} strokeWidth={5} /><rect x={-220} y={-80} width={440} height={70} rx={20} fill={col} stroke={INK} strokeWidth={5} />
  <rect x={-240} y={-120} width={60} height={110} rx={24} fill={col} stroke={INK} strokeWidth={5} /><rect x={180} y={-120} width={60} height={110} rx={24} fill={col} stroke={INK} strokeWidth={5} />
  <path d="M-200,-10 L-200,0 M200,-10 L200,0" stroke={INK} strokeWidth={8} /></g>;
export const Desk: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 700}) => <g transform={`translate(${x},${y})`}>
  <rect x={-w / 2} y={-14} width={w} height={22} rx={4} fill="#6a4a32" stroke={INK} strokeWidth={4} /><path d={`M${-w / 2 + 30},8 L${-w / 2 + 30},150 M${w / 2 - 30},8 L${w / 2 - 30},150`} stroke="#4a3424" strokeWidth={12} /></g>;
export const Lamp: React.FC<{x: number; y: number}> = ({x, y}) => { const {s} = useSec(); return <g transform={`translate(${x},${y})`}>
  <path d="M-200,-60 L200,-60 L520,700 L-520,700 Z" fill="#ffd28a" opacity={0.05 + Math.sin(s * 9) * 0.004} /><path d="M0,0 L0,-120 L-40,-160" stroke="#3a3946" strokeWidth={8} fill="none" />
  <path d="M-90,-150 L-10,-190 L20,-130 Z" fill="#e8b84a" stroke={INK} strokeWidth={4} /><rect x={-40} y={-6} width={80} height={12} rx={6} fill="#3a3946" /></g>; };
/** older hero accessories: grey sideburns, moustache, glasses (attach at same x,y,s as the Egg) */
export const Older: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
  <path d="M-52,-262 Q-60,-232 -52,-206 M52,-262 Q60,-232 52,-206" stroke="#cfcbd6" strokeWidth={10} fill="none" strokeLinecap="round" />
  <path d="M-18,-196 Q0,-206 18,-196" stroke="#9a96a0" strokeWidth={7} fill="none" strokeLinecap="round" />
  <rect x={-38} y={-244} width={30} height={22} rx={6} fill="none" stroke={INK} strokeWidth={3} /><rect x={8} y={-244} width={30} height={22} rx={6} fill="none" stroke={INK} strokeWidth={3} /><path d="M-8,-234 L8,-234" stroke={INK} strokeWidth={3} /></g>;
/** calendar page that flies away */
export const Page: React.FC<{x: number; y: number; txt: string; p: number; i?: number}> = ({x, y, txt, p, i = 0}) => p <= 0 || p >= 1 ? null :
  <g transform={`translate(${x + p * (300 + rnd(i) * 400)},${y - Math.sin(p * Math.PI) * 200 + p * 300}) rotate(${p * (200 + rnd(i + 3) * 200)})`} opacity={1 - p}>
    <rect x={-60} y={-70} width={120} height={140} rx={6} fill="#f4f1e8" stroke={INK} strokeWidth={3} /><rect x={-60} y={-70} width={120} height={30} fill="#c84a3a" />
    <text x={0} y={30} textAnchor="middle" fontFamily={HAND} fontSize={38} fill={INK}>{txt}</text></g>;
export {prog, clamp, useSec, interpolate};
