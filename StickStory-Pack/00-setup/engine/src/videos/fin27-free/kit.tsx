// fin27 "FREE." kit – bean film world (fin23–26) + the Fours (tiny cheerful price tags that split everything into four),
// Mo (old shoe-repair man with a LAYAWAY sign), checkout phone, calendar wall, sneakers + shopping items.
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {Egg, HAND, INK} from '../fin23-later/kit';
import {rnd, spring} from '../fin24-compare/kit';
export {Egg, Room, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD, Motes, Say, Squash, spring, rnd, fade, smooth, Seg, FeedDefs,
  Street, Kin, Phone, Jar, Desk, Lamp, Couch, Plastic, Receipt, Bench, Box} from '../fin26-minimum/kit';

export const TAGC = ['#ff8fb8', '#ffd34d', '#7fd8f0', '#b4e86a'];
export const PINK = '#ff8fb8', SUN = '#ffd34d', DEBT = '#ff6a5a', PAY = '#5fd08a', SHOP = '#f6efe4';

/** one Four: a little price tag with a face, string loop and a hole. s=1 ≈ 150 px tall. */
export const Four: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'cheer' | 'smug' | 'shock' | 'sad' | 'sly'; amt?: string; col?: string; hop?: number; flip?: boolean; r?: number; i?: number}> =
  ({x, y, s = 1, talk = 0, mood = 'cheer', amt = '$50', col = PINK, hop = 0, flip, r = 0, i = 0}) => {
    const {s: sec, f} = useSec(); const bob = Math.abs(Math.sin(sec * 5 + i * 1.3)) * 10 + hop; const sw = Math.sin(sec * 3 + i) * 6 + r;
    const blink = (f + i * 23 + Math.round(x)) % 97 < 4 ? 0.15 : 1; const mo = talk * 14;
    return <g transform={`translate(${x},${y - bob}) rotate(${sw}) scale(${(flip ? -1 : 1) * s},${s})`}>
      <ellipse cx={0} cy={bob / s + 4} rx={34} ry={6} fill="#000" opacity={0.22} />
      <path d={`M-14,-18 L-18,${-2 + Math.sin(sec * 9 + i) * 3} M14,-18 L18,${-2 - Math.sin(sec * 9 + i) * 3}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d={`M-46,-60 Q${-70 + Math.sin(sec * 6 + i) * 6},${-86 - (mood === 'shock' ? 30 : 0)} -76,${-104 - (mood === 'shock' ? 30 : 0)} M46,-60 Q${70 - Math.sin(sec * 6 + i) * 6},${-86 - (mood === 'cheer' || mood === 'shock' ? 30 : 0)} 76,${-104 - (mood === 'cheer' || mood === 'shock' ? 30 : 0)}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M-42,-150 Q0,-190 42,-150" stroke="#cfc6b8" strokeWidth={3} fill="none" />
      <path d="M0,-158 L44,-128 L44,-18 L-44,-18 L-44,-128 Z" fill={col} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-34,-122 L0,-146 L18,-134" stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
      <circle cx={0} cy={-132} r={7} fill="#fff" stroke={INK} strokeWidth={3} />
      <ellipse cx={-14} cy={-92} rx={6} ry={(mood === 'shock' ? 9 : 7) * blink} fill={INK} /><ellipse cx={14} cy={-92} rx={6} ry={(mood === 'shock' ? 9 : 7) * blink} fill={INK} />
      {mood === 'smug' || mood === 'sly' ? <path d="M-24,-104 L-6,-100 M24,-104 L6,-100" stroke={INK} strokeWidth={3.5} /> : null}
      {mood === 'sad' && <path d="M-22,-104 L-6,-108 M22,-104 L6,-108" stroke={INK} strokeWidth={3.5} />}
      <ellipse cx={-28} cy={-78} rx={7} ry={4} fill="#fff" opacity={0.45} /><ellipse cx={28} cy={-78} rx={7} ry={4} fill="#fff" opacity={0.45} />
      {mood === 'shock' ? <ellipse cx={0} cy={-72} rx={6 + mo * 0.2} ry={6 + mo * 0.4} fill={INK} />
        : mood === 'sad' ? <path d="M-10,-66 Q0,-74 10,-66" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
        : <path d={`M-14,-78 Q0,${-68 + mo} 14,-78 ${mo > 2 ? 'Z' : ''}`} stroke={INK} strokeWidth={4} fill={mo > 2 ? '#7a2a3a' : 'none'} strokeLinecap="round" />}
      <text x={0} y={-30} textAnchor="middle" fontFamily={HAND} fontSize={amt.length > 3 ? 26 : 30} fill={INK}>{amt}</text>
    </g>; };

/** the Fours: four tags in a row (or a little huddle), bobbing in sequence */
export const Fours: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'cheer' | 'smug' | 'shock' | 'sad' | 'sly'; amt?: string; gap?: number; t?: number; o?: number; seed?: number; poof?: number}> =
  ({x, y, s = 1, talk = 0, mood = 'cheer', amt = '$50', gap = 100, t = -99, o = 1, seed = 0, poof = 0}) => {
    const {s: sec} = useSec(); if (o <= 0 || poof >= 1) return null;
    return <g opacity={o * (1 - poof)}>{[0, 1, 2, 3].map((i) => { const p = prog(sec, t + i * 0.08, 0.3); const sc = t > -90 ? p * (1 + spring(sec, [t + i * 0.08], 18, 6) * 0.15) : 1;
      return <g key={i} transform={`translate(${x + (i - 1.5) * gap * s},${y - poof * 80}) scale(${sc * (1 + poof * 0.4)})`}><Four x={0} y={0} s={s} talk={talk * (i % 2 ? 0.8 : 1)} mood={mood} amt={amt} col={TAGC[(i + seed) % 4]} i={i + seed * 4} /></g>; })}
      {poof > 0 && [0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={x + Math.cos(k) * 120 * poof * s} cy={y - 80 * s + Math.sin(k * 1.7) * 60 * poof} r={20 * s * (1 - poof)} fill="#fff" opacity={0.7 * (1 - poof)} />)}</g>; };

/** Mo: old bean + flat cap, white moustache, brown apron */
export const Mo: React.FC<{x: number; y: number; s?: number; talk?: number; pose?: string; mood?: any; lookX?: number; prop?: React.ReactNode}> = ({x, y, s = 1, talk = 0, pose = 'down', mood = 'smile', lookX = 0, prop}) => <g>
  <Egg x={x} y={y} s={s} look="old" talk={talk} pose={pose} mood={mood} lookX={lookX} prop={prop} />
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-50,-150 L50,-150 L46,-36 L-46,-36 Z" fill="#8a5a36" stroke={INK} strokeWidth={4} opacity={0.95} /><path d="M-30,-150 L-40,-196 M30,-150 L40,-196" stroke="#6a4226" strokeWidth={6} />
    <rect x={-22} y={-112} width={44} height={30} rx={4} fill="#6a4226" stroke={INK} strokeWidth={2} />
    <path d="M-58,-268 Q-56,-318 0,-320 Q60,-318 62,-272 Q20,-282 -58,-268 Z" fill="#5a5a66" stroke={INK} strokeWidth={4} /><path d="M10,-276 Q60,-280 84,-262 Q52,-256 12,-262 Z" fill="#4a4a56" stroke={INK} strokeWidth={4} />
    <path d="M-30,-200 Q-16,-214 0,-204 Q16,-214 30,-200 Q16,-190 0,-196 Q-16,-190 -30,-200 Z" fill="#eeeae2" stroke={INK} strokeWidth={2.5} /></g></g>;

/** sneakers (side view) */
export const Sneaker: React.FC<{x: number; y: number; s?: number; col?: string; flip?: boolean}> = ({x, y, s = 1, col = '#ff6a5a', flip}) =>
  <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <path d="M-90,0 L-90,-46 Q-86,-70 -56,-72 L-20,-72 Q10,-40 50,-34 Q92,-28 96,-6 L96,0 Z" fill={col} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-94} y={-4} width={194} height={16} rx={8} fill="#f6f3ea" stroke={INK} strokeWidth={4} />
    <path d="M-40,-62 L-10,-44 M-46,-50 L-18,-34 M-52,-38 L-24,-22" stroke="#fff" strokeWidth={4} /><path d="M10,-30 Q40,-20 70,-20" stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} /></g>;

/** shopping items for the split montage */
export const Item: React.FC<{k: 'phones' | 'ticket' | 'jacket' | 'grocery' | 'shoes' | 'laptop'; x: number; y: number; s?: number}> = ({k, x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  {k === 'phones' && <><path d="M-60,10 Q-60,-70 0,-72 Q60,-70 60,10" stroke="#2b2a31" strokeWidth={14} fill="none" /><rect x={-80} y={-10} width={40} height={60} rx={14} fill="#7fd8f0" stroke={INK} strokeWidth={5} /><rect x={40} y={-10} width={40} height={60} rx={14} fill="#7fd8f0" stroke={INK} strokeWidth={5} /></>}
  {k === 'ticket' && <><path d="M-90,-40 L90,-40 L90,-12 Q76,0 90,12 L90,40 L-90,40 L-90,12 Q-76,0 -90,-12 Z" fill="#ffd34d" stroke={INK} strokeWidth={5} /><path d="M40,-40 L40,40" stroke={INK} strokeWidth={3} strokeDasharray="6 6" /><text x={-20} y={12} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK}>CONCERT</text></>}
  {k === 'jacket' && <><path d="M-30,-70 L30,-70 L80,-40 L70,60 L-70,60 L-80,-40 Z" fill="#5a7ad0" stroke={INK} strokeWidth={5} /><path d="M0,-70 L0,60 M-30,-70 L0,-40 L30,-70" stroke={INK} strokeWidth={4} fill="none" /></>}
  {k === 'grocery' && <><path d="M-60,-30 L60,-30 L50,70 L-50,70 Z" fill="#d9b88a" stroke={INK} strokeWidth={5} /><circle cx={-20} cy={-44} r={20} fill="#ff6a5a" stroke={INK} strokeWidth={4} /><path d="M16,-30 L30,-88" stroke="#5fd08a" strokeWidth={10} strokeLinecap="round" /><path d="M0,-40 Q20,-70 40,-50" stroke="#ffd34d" strokeWidth={14} fill="none" strokeLinecap="round" /></>}
  {k === 'shoes' && <Sneaker x={0} y={20} s={0.9} />}
  {k === 'laptop' && <><rect x={-80} y={-70} width={160} height={100} rx={8} fill="#2b2a31" stroke={INK} strokeWidth={5} /><rect x={-68} y={-60} width={136} height={80} fill="#7a8ab0" /><rect x={-100} y={30} width={200} height={18} rx={6} fill="#3a3946" stroke={INK} strokeWidth={4} /></>}
</g>;

/** big phone with a checkout page: price, Pay-in-4 button (pressed 0..1) */
export const Checkout: React.FC<{x: number; y: number; s?: number; r?: number; price?: string; split?: string; pressed?: number; title?: string}> = ({x, y, s = 1, r = 0, price = '$200.00', split = '$50.00', pressed = 0, title = 'SNEAKERS'}) => {
  const {s: sec} = useSec(); const glow = 0.5 + Math.sin(sec * 6) * 0.5;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-300} width={340} height={600} rx={44} fill="#141418" stroke={INK} strokeWidth={8} /><rect x={-150} y={-270} width={300} height={540} rx={22} fill="#f6f3ea" />
    <text x={0} y={-220} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#5a6070">CHECKOUT</text>
    <g transform="translate(0,-130)"><Sneaker x={0} y={20} s={0.8} /></g>
    <text x={-120} y={-30} fontFamily={HAND} fontSize={32} fill={INK}>{title}</text><text x={120} y={-30} textAnchor="end" fontFamily={HAND} fontSize={34} fill={INK}>{price}</text>
    <rect x={-120} y={10} width={240} height={70} rx={35} fill="#2b2a31" /><text x={0} y={55} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#fff">PAY {price}</text>
    <g transform={`translate(0,${130}) scale(${1 - pressed * 0.08})`}><rect x={-130} y={-40} width={260} height={84} rx={42} fill={PINK} stroke={INK} strokeWidth={4} opacity={0.75 + glow * 0.25} />
      <text x={0} y={-4} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK}>4 x {split}</text><text x={0} y={28} textAnchor="middle" fontFamily={HAND} fontSize={22} fill={INK}>0% interest!</text></g>
    {pressed > 0.5 && <g opacity={pressed}><circle cx={0} cy={130} r={70 + (1 - pressed) * 40} fill="none" stroke="#fff" strokeWidth={6} /></g>}
  </g>; };

/** wall calendar: 6 weeks, Fridays circled; done = how many due Fridays are crossed off */
export const Calendar: React.FC<{x: number; y: number; s?: number; hi?: number; done?: number; due?: string}> = ({x, y, s = 1, hi = 1, done = 0, due = '$205'}) => {
  const {s: sec} = useSec(); const fr = [0, 2, 4, 6];
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-270} width={660} height={540} rx={14} fill="#f6f3ea" stroke={INK} strokeWidth={6} /><rect x={-330} y={-270} width={660} height={80} rx={14} fill="#c84a3a" />
    <text x={0} y={-216} textAnchor="middle" fontFamily={HAND} fontSize={42} fill="#fff">NEXT 6 WEEKS</text>
    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <text key={i} x={-282 + i * 94} y={-160} textAnchor="middle" fontFamily={HAND} fontSize={26} fill={i === 4 ? '#c84a3a' : '#7a7468'}>{d}</text>)}
    {Array.from({length: 42}, (_, i) => { const w = Math.floor(i / 7), d = i % 7; const isF = d === 4 && fr.includes(w); const k = fr.indexOf(w);
      return <g key={i}><rect x={-322 + d * 94} y={-140 + w * 66} width={86} height={58} rx={6} fill={isF && hi ? '#ffe1dc' : '#fff'} stroke="#d6cfc2" strokeWidth={2} />
        {isF && <><text x={-279 + d * 94} y={-102 + w * 66} textAnchor="middle" fontFamily={HAND} fontSize={22} fill="#c84a3a">{k === 0 ? 'TODAY' : due}</text>
          {hi > 0 && k >= done && <circle cx={-279 + d * 94} cy={-111 + w * 66} r={40 + Math.sin(sec * 5 + k) * 2} fill="none" stroke="#e8262b" strokeWidth={5} />}
          {k < done && <path d={`M${-312 + d * 94},${-132 + w * 66} L${-246 + d * 94},${-90 + w * 66} M${-246 + d * 94},${-132 + w * 66} L${-312 + d * 94},${-90 + w * 66}`} stroke={PAY} strokeWidth={7} />}</>}</g>; })}
  </g>; };

/** Mo's shoe-repair shopfront with a LAYAWAY sign */
export const Shopfront: React.FC<{x: number; y: number; open?: number}> = ({x, y, open = 0}) => { const {s} = useSec();
  return <g transform={`translate(${x},${y})`}>
    <rect x={-520} y={-640} width={1040} height={640} fill="#8a4a3a" stroke={INK} strokeWidth={6} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M-520,${-600 + i * 70} L520,${-600 + i * 70}`} stroke="#6a3628" strokeWidth={3} />)}
    <rect x={-470} y={-600} width={940} height={110} rx={10} fill="#2b3a2e" stroke={INK} strokeWidth={5} /><text x={0} y={-546} textAnchor="middle" fontFamily={HAND} fontSize={60} fill="#e8d6a0">MO'S SHOES</text><text x={0} y={-506} textAnchor="middle" fontFamily={HAND} fontSize={28} fill="#c8b880">REPAIR · SINCE 1979</text>
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-500 + i * 125},-470 L${-438 + i * 125},-470 L${-450 + i * 125},-400 L${-500 + i * 125},-400 Z`} fill={i % 2 ? '#f6f3ea' : '#3fae6a'} stroke={INK} strokeWidth={3} />)}
    <rect x={-460} y={-380} width={560} height={300} fill="#ffe7b0" opacity={0.85} stroke={INK} strokeWidth={6} />
    {[-400, -300, -200, -100, 0].map((sx, i) => <g key={i} transform={`translate(${sx + 30},${-180 - (i % 2) * 70})`}><Sneaker x={0} y={0} s={0.45} col={['#c84a3a', '#5a7ad0', '#3fae6a', '#e8b84a', '#8a5aa0'][i]} /></g>)}
    <g transform={`translate(-180,-300) rotate(${-4 + Math.sin(s * 1.5) * 2})`}><rect x={-120} y={-34} width={240} height={68} rx={8} fill="#f6f3ea" stroke="#c84a3a" strokeWidth={5} /><text x={0} y={16} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#c84a3a">LAYAWAY</text></g>
    <rect x={160} y={-380} width={260} height={380} fill="#5a3022" stroke={INK} strokeWidth={6} /><rect x={180} y={-360} width={220} height={180} fill="#ffe7b0" opacity={0.6 + open * 0.3} />
    <circle cx={380} cy={-180} r={10} fill="#e8b84a" /><path d="M120,-400 L120,-380" stroke={INK} strokeWidth={3} />
  </g>; };

/** shelf of shoeboxes with layaway tags (inside Mo's shop) */
export const Shelf: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}>
  {[0, 1, 2].map((r) => <g key={r}><rect x={-300} y={-r * 150} width={600} height={16} fill="#6a4226" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3].map((c) => <g key={c}><rect x={-280 + c * 145} y={-r * 150 - 90} width={125} height={90} fill={['#d0743a', '#5a7ad0', '#3fae6a', '#e8b84a'][(c + r) % 4]} stroke={INK} strokeWidth={4} />
      <rect x={-260 + c * 145} y={-r * 150 - 70} width={60} height={32} rx={4} fill="#f6f3ea" stroke={INK} strokeWidth={2} /><text x={-230 + c * 145} y={-r * 150 - 47} textAnchor="middle" fontFamily={HAND} fontSize={18} fill={INK}>{['PAID', '3/4', '2/4', '1/4'][(c + r * 2) % 4]}</text></g>)}</g>)}</g>;

export {prog, clamp, useSec, interpolate};
