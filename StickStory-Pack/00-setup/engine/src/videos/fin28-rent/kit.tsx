// fin28 "RENT." kit – bean film world (fin23–27) + Percy (a smug percent-sign landlord: top hat, monocle, white gloves, ring of keys),
// Pearl (old landlady since 1971: lilac curls, cat-eye glasses, cardigan, keys on her belt), her little building, a two-window bank, wallet bed, suitcase.
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {Egg, HAND, INK} from '../fin23-later/kit';
import {spring} from '../fin24-compare/kit';
export {Egg, Room, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD, Motes, Say, Squash, spring, rnd, fade, smooth, Seg, FeedDefs,
  Street, Kin, Phone, Jar, Desk, Lamp, Couch, Plastic, Bench, Box, Statement} from '../fin26-minimum/kit';

export const PURP = '#7b5ad6', PURP2 = '#5a3eaa', GOLD = '#e8c23a', DEBT = '#ff6a5a', PAY = '#5fd08a', LILAC = '#c9b6ea';

const Keys: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const {s: sec} = useSec(); const sw = Math.sin(sec * 4) * 10;
  return <g transform={`translate(${x},${y}) rotate(${sw}) scale(${s})`}><circle cx={0} cy={0} r={16} fill="none" stroke={GOLD} strokeWidth={5} />
    {[-40, 0, 40].map((a, i) => <g key={i} transform={`rotate(${a + 180}) translate(0,16)`}><rect x={-4} y={0} width={8} height={34} fill={GOLD} stroke={INK} strokeWidth={2} /><circle cx={0} cy={40} r={9} fill={GOLD} stroke={INK} strokeWidth={2} /><path d="M4,14 l8,0 M4,22 l6,0" stroke={INK} strokeWidth={2} /></g>)}</g>; };

/** a little brown suitcase with a luggage tag */
export const Suitcase: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <path d="M-16,-52 L-16,-66 L16,-66 L16,-52" stroke={INK} strokeWidth={6} fill="none" /><rect x={-48} y={-54} width={96} height={64} rx={10} fill="#a8683a" stroke={INK} strokeWidth={5} />
  <path d="M-48,-30 L48,-30" stroke="#7a4626" strokeWidth={4} /><rect x={-34} y={-36} width={12} height={10} fill={GOLD} stroke={INK} strokeWidth={2} /><rect x={22} y={-36} width={12} height={10} fill={GOLD} stroke={INK} strokeWidth={2} />
  <rect x={30} y={-14} width={26} height={18} rx={3} fill="#f6f3ea" stroke={INK} strokeWidth={2} transform="rotate(14 30 -14)" /></g>;

/** Percy: a walking percent sign. top circle = head (face, monocle, top hat), slash = body, bottom circle = belly. s=1 ≈ 300 px tall. */
export const Percy: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'smug' | 'shock' | 'sad' | 'sly' | 'happy'; keys?: boolean; suitcase?: boolean; hop?: number; flip?: boolean; walk?: number; tip?: number}> =
  ({x, y, s = 1, talk = 0, mood = 'smug', keys = true, suitcase, hop = 0, flip, walk = 0, tip = 0}) => {
    const {s: sec, f} = useSec(); const bob = Math.sin(sec * 2.6) * 4 + hop; const lean = Math.sin(sec * 1.7) * 3;
    const blink = (f + Math.round(x)) % 113 < 4 ? 0.12 : 1; const mo = talk * 16; const st = walk ? Math.sin(walk) * 22 : 0;
    const brow = mood === 'smug' || mood === 'sly' ? 'M-30,-238 L-10,-232 M10,-234 L28,-242' : mood === 'sad' ? 'M-30,-236 L-10,-242 M10,-242 L30,-236' : mood === 'shock' ? 'M-30,-250 L-10,-254 M10,-254 L30,-250' : 'M-30,-244 L-10,-246 M10,-246 L30,-244';
    return <g transform={`translate(${x},${y - bob}) scale(${(flip ? -1 : 1) * s},${s})`}>
      <ellipse cx={0} cy={bob / s + 4} rx={60} ry={10} fill="#000" opacity={0.22} />
      <path d={`M-18,-40 L${-24 - st},0 M18,-40 L${24 + st},0`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={`M${-38 - st},0 l18,0 M${10 + st},0 l18,0`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <g transform={`rotate(${lean})`}>
        {/* slash body */}
        <path d="M44,-250 L66,-238 L-44,-50 L-66,-62 Z" fill={PURP} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M50,-236 L-40,-74" stroke="#fff" strokeWidth={5} opacity={0.35} strokeLinecap="round" />
        {/* belly circle (lower o) */}
        <circle cx={40} cy={-70} r={34} fill={PURP} stroke={INK} strokeWidth={6} /><circle cx={40} cy={-70} r={14} fill="#2a1c4a" stroke={INK} strokeWidth={3} />
        {/* arms */}
        <path d={`M0,-150 Q-46,${-140 + Math.sin(sec * 3) * 6} -66,-108`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-68} cy={-104} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
        <path d={`M10,-160 Q54,-170 ${74 + tip * 10},${-198 - tip * 30}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={76 + tip * 10} cy={-200 - tip * 30} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
        {keys && <Keys x={-70} y={-88} s={0.8} />}
        {suitcase && <Suitcase x={-74} y={-20} s={0.8} />}
        {/* head circle (upper o) */}
        <circle cx={-30} cy={-226} r={52} fill={LILAC} stroke={INK} strokeWidth={6} />
        <ellipse cx={-46} cy={-244} rx={7} ry={(mood === 'shock' ? 11 : 8) * blink} fill={INK} /><ellipse cx={-14} cy={-244} rx={7} ry={(mood === 'shock' ? 11 : 8) * blink} fill={INK} />
        <circle cx={-14} cy={-244} r={15} fill="none" stroke={GOLD} strokeWidth={3} /><path d="M1,-240 Q10,-220 6,-196" stroke={GOLD} strokeWidth={2} fill="none" />
        <path d={brow} stroke={INK} strokeWidth={4} transform="translate(-30,0)" />
        <path d="M-56,-212 Q-44,-220 -30,-214 Q-16,-220 -4,-212 Q-18,-206 -30,-210 Q-42,-206 -56,-212 Z" fill="#3a2a1a" stroke={INK} strokeWidth={2} />
        {mood === 'shock' ? <ellipse cx={-30} cy={-194} rx={8 + mo * 0.2} ry={8 + mo * 0.4} fill={INK} />
          : mood === 'sad' ? <path d="M-42,-190 Q-30,-200 -18,-190" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          : <path d={`M-46,-200 Q-30,${-190 + mo} -14,-202 ${mo > 2 ? 'Z' : ''}`} stroke={INK} strokeWidth={4} fill={mo > 2 ? '#7a2a3a' : 'none'} strokeLinecap="round" />}
        {/* top hat */}
        <g transform={`translate(-30,-272) rotate(${-8 - tip * 14}) translate(0,${-tip * 16})`}><rect x={-46} y={-6} width={92} height={12} rx={6} fill="#1c1820" stroke={INK} strokeWidth={4} />
          <rect x={-30} y={-62} width={60} height={58} rx={4} fill="#1c1820" stroke={INK} strokeWidth={4} /><rect x={-30} y={-20} width={60} height={10} fill={GOLD} /></g>
      </g></g>; };

/** Pearl: old bean + lilac curls, cat-eye glasses, teal cardigan, keys on her belt */
export const Pearl: React.FC<{x: number; y: number; s?: number; talk?: number; pose?: string; mood?: any; lookX?: number}> = ({x, y, s = 1, talk = 0, pose = 'down', mood = 'smile', lookX = 0}) => <g>
  <Egg x={x} y={y} s={s} look="old" talk={talk} pose={pose} mood={mood} lookX={lookX} />
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[[-44, -286], [-22, -304], [4, -310], [28, -302], [48, -284], [-56, -262], [58, -262]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={20} fill={LILAC} stroke={INK} strokeWidth={3.5} />)}
    <path d="M-38,-240 Q-24,-252 -6,-242 L-8,-226 Q-24,-220 -36,-228 Z M38,-240 Q24,-252 6,-242 L8,-226 Q24,-220 36,-228 Z" fill="none" stroke="#c83a4a" strokeWidth={4} />
    <path d="M-6,-238 L6,-238" stroke="#c83a4a" strokeWidth={3} />
    <path d="M-54,-150 L-40,-30 L-8,-30 L-6,-150 Z M54,-150 L40,-30 L8,-30 L6,-150 Z" fill="#3a9a92" stroke={INK} strokeWidth={4} opacity={0.95} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-14} cy={-128 + i * 32} r={4} fill="#f6f3ea" stroke={INK} strokeWidth={1.5} />)}
    <Keys x={46} y={-40} s={0.7} /></g></g>;

/** Pearl's little 4-apartment building (since 1971) */
export const Building: React.FC<{x: number; y: number; s?: number; lit?: number}> = ({x, y, s = 1, lit = 1}) => { const {s: sec} = useSec();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-300} y={-620} width={600} height={620} fill="#c8794e" stroke={INK} strokeWidth={6} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M-300,${-580 + i * 50} L300,${-580 + i * 50}`} stroke="#a85e3a" strokeWidth={3} />)}
    <path d="M-330,-620 L330,-620 L300,-660 L-300,-660 Z" fill="#5a4a6a" stroke={INK} strokeWidth={5} />
    {[[-160, -500], [160, -500], [-160, -300], [160, -300]].map(([wx, wy], i) => <g key={i}><rect x={wx - 80} y={wy - 70} width={160} height={140} fill={(i + Math.floor(sec * 0.3)) % 4 === 0 && lit < 1 ? '#3a3a4a' : '#ffe7b0'} stroke={INK} strokeWidth={5} />
      <path d={`M${wx},${wy - 70} L${wx},${wy + 70} M${wx - 80},${wy} L${wx + 80},${wy}`} stroke={INK} strokeWidth={4} /><rect x={wx - 90} y={wy + 70} width={180} height={14} fill="#f6f3ea" stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-60} y={-170} width={120} height={170} fill="#3a5a8a" stroke={INK} strokeWidth={5} /><circle cx={40} cy={-80} r={7} fill={GOLD} />
    <rect x={-110} y={-210} width={220} height={36} rx={6} fill="#f6f3ea" stroke={INK} strokeWidth={4} /><text x={0} y={-183} textAnchor="middle" fontFamily={HAND} fontSize={26} fill={INK}>PEARL'S · SINCE 1971</text></g>; };

/** the big bank with two windows: SAVINGS pays 0.39%, LOANS charge 22% */
export const Bank: React.FC<{x: number; y: number; s?: number; hiL?: number; hiR?: number; save?: string; loan?: string}> = ({x, y, s = 1, hiL = 0, hiR = 0, save = '0.39%', loan = '22%'}) => { const {s: sec} = useSec();
  const glow = (h: number, c: string) => h > 0 ? <rect x={-150} y={-120} width={300} height={240} rx={16} fill={c} opacity={0.18 * h * (0.7 + 0.3 * Math.sin(sec * 5))} /> : null;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-560,0 L-560,-520 L560,-520 L560,0 Z" fill="#d8d2c4" stroke={INK} strokeWidth={6} /><path d="M-620,-520 L0,-700 L620,-520 Z" fill="#c4bca8" stroke={INK} strokeWidth={6} />
    <text x={0} y={-570} textAnchor="middle" fontFamily={HAND} fontSize={60} fill={INK}>BIG BANK</text>
    {[-480, -400, 400, 480].map((cx) => <rect key={cx} x={cx - 20} y={-500} width={40} height={480} fill="#e8e2d4" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(-180,-260)">{glow(hiL, PAY)}<rect x={-130} y={-100} width={260} height={200} rx={10} fill="#2a3a34" stroke={INK} strokeWidth={5} /><text x={0} y={-40} textAnchor="middle" fontFamily={HAND} fontSize={36} fill="#9fe8b4">SAVINGS</text><text x={0} y={10} textAnchor="middle" fontFamily={HAND} fontSize={24} fill="#cfe8dc">we pay you</text><text x={0} y={72} textAnchor="middle" fontFamily={HAND} fontSize={62} fill="#9fe8b4">{save}</text></g>
    <g transform="translate(180,-260)">{glow(hiR, DEBT)}<rect x={-130} y={-100} width={260} height={200} rx={10} fill="#3a2426" stroke={INK} strokeWidth={5} /><text x={0} y={-40} textAnchor="middle" fontFamily={HAND} fontSize={36} fill="#ff9a8a">LOANS</text><text x={0} y={10} textAnchor="middle" fontFamily={HAND} fontSize={24} fill="#f0cfc8">you pay us</text><text x={0} y={72} textAnchor="middle" fontFamily={HAND} fontSize={62} fill="#ff9a8a">{loan}</text></g>
    <rect x={-70} y={-150} width={140} height={150} fill="#4a4436" stroke={INK} strokeWidth={5} /></g>; };

/** an open wallet seen from the side, with a tiny bed made of receipts inside */
export const Wallet: React.FC<{x: number; y: number; s?: number; bed?: boolean}> = ({x, y, s = 1, bed = true}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-220,0 L-240,-170 L240,-170 L220,0 Z" fill="#5a3a26" stroke={INK} strokeWidth={6} /><path d="M-240,-170 Q0,-260 240,-170" fill="#6a4630" stroke={INK} strokeWidth={6} />
  {bed && <g transform="translate(40,-40)"><rect x={-110} y={-24} width={220} height={24} rx={6} fill="#f6f3ea" stroke={INK} strokeWidth={4} /><path d="M-100,-24 L-100,-40 M100,-24 L100,-30" stroke={INK} strokeWidth={4} />
    <rect x={-104} y={-44} width={50} height={20} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />{[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40},-10 L${-10 + i * 40},-10`} stroke="#b8b2a6" strokeWidth={3} />)}</g>}
  <path d="M-220,0 L220,0" stroke="#3a2414" strokeWidth={8} /></g>;

/** a dripping coin: daily interest leaving */
export const Drip: React.FC<{x: number; y: number; period?: number; off?: number; color?: string}> = ({x, y, period = 1.2, off = 0, color = GOLD}) => { const {s} = useSec(); const p = ((s + off) % period) / period;
  return <g opacity={1 - p * 0.6}><circle cx={x} cy={y + p * p * 260} r={14} fill={color} stroke={INK} strokeWidth={3} /></g>; };

/** a doubling-race bar: label, rate, years-to-double; fill 0..1 */
export const RaceBar: React.FC<{x: number; y: number; w: number; label: string; years: string; fill: number; c: string}> = ({x, y, w, label, years, fill, c}) => <g transform={`translate(${x},${y})`}>
  <text x={0} y={-16} fontFamily={HAND} fontSize={40} fill="#e8e4ee">{label}</text><rect x={0} y={0} width={w} height={46} rx={23} fill="#2a2632" stroke={INK} strokeWidth={4} />
  <rect x={0} y={0} width={Math.max(46, w * Math.min(1, fill))} height={46} rx={23} fill={c} stroke={INK} strokeWidth={4} /><text x={w + 24} y={36} fontFamily={HAND} fontSize={40} fill={c}>{years}</text></g>;

export {prog, clamp, useSec, interpolate};
