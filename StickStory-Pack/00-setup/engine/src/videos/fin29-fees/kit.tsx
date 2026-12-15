// fin29 "FEES." kit – bean film world (fin23–28) + Sip (a tiny, terribly polite mosquito with a red-and-white bendy straw, bow tie and
// fluttering wings, who drinks 1% from the hero's investment jar every year; grows fat in the time-lapse, shrinks when the straw gets small),
// Bea (old beekeeper: wide straw hat with a rolled-up net, yellow apron with a bee, honey dipper), hives + bees, a fund jar, a fact sheet.
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {Egg, HAND, INK} from '../fin23-later/kit';
export {Egg, Room, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD, Motes, Say, Squash, spring, rnd, fade, smooth, Seg, FeedDefs,
  Street, Kin, Phone, Desk, Lamp, Couch, Plastic, Bench, Box} from '../fin26-minimum/kit';

export const HONEY = '#f2b632', HONEY2 = '#c98a16', SIPC = '#7a8ca0', SIPD = '#4e5c70', GOLD = '#e8c23a', DEBT = '#ff6a5a', PAY = '#5fd08a', STRAW = '#e8483a';

/** a red-and-white bendy straw from (0,0) going down-right by len, bend at the top */
const Straw: React.FC<{len: number; w: number; ang?: number}> = ({len, w, ang = 0}) => <g transform={`rotate(${ang})`}>
  <path d={`M0,0 Q${w * 2},${-w * 2} ${w * 3},${w * 0.6} L${w * 3 + len * 0.12},${len}`} stroke={INK} strokeWidth={w + 6} fill="none" strokeLinecap="round" />
  <path d={`M0,0 Q${w * 2},${-w * 2} ${w * 3},${w * 0.6} L${w * 3 + len * 0.12},${len}`} stroke="#fff" strokeWidth={w} fill="none" strokeLinecap="round" />
  <path d={`M0,0 Q${w * 2},${-w * 2} ${w * 3},${w * 0.6} L${w * 3 + len * 0.12},${len}`} stroke={STRAW} strokeWidth={w} fill="none" strokeDasharray={`${w * 0.9} ${w * 0.9}`} /></g>;

/** Sip the mosquito. Hovers (bob + wing flutter). s=1 ≈ 220 px wide. fat 0..1 = belly after the 40-year time-lapse.
 *  straw = straw length (0 = no straw); strawW = straw thickness (thin after the switch). sip 0..1 pulses the cheeks. */
export const Sip: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'polite' | 'smug' | 'shock' | 'sad' | 'tipsy'; fat?: number; straw?: number; strawW?: number; strawAng?: number;
  sip?: number; flip?: boolean; land?: boolean; tie?: boolean; chain?: boolean}> =
  ({x, y, s = 1, talk = 0, mood = 'polite', fat = 0, straw = 0, strawW = 14, strawAng = 0, sip = 0, flip, land, tie = true, chain}) => {
    const {s: sec, f} = useSec(); const bob = land ? 0 : Math.sin(sec * 5.2 + x) * 7; const wing = Math.sin(f * 2.4) * (land ? 6 : 22);
    const blink = (f + Math.round(x)) % 97 < 4 ? 0.12 : 1; const mo = talk * 12; const pulse = sip > 0 ? 1 + Math.max(0, Math.sin(sec * 9)) * 0.12 * sip : 1;
    const br = 70 + fat * 70, bh = 34 + fat * 44;
    const eyeR = mood === 'shock' ? 30 : 26;
    const lid = mood === 'smug' || mood === 'tipsy' ? 0.55 : mood === 'sad' ? 0.45 : 0;
    return <g transform={`translate(${x},${y + bob}) scale(${(flip ? -1 : 1) * s},${s})`}>
      {land && <ellipse cx={0} cy={110} rx={90 + fat * 40} ry={10} fill="#000" opacity={0.18} />}
      {/* legs */}
      {[-30, -8, 14].map((lx, i) => <g key={i}><path d={`M${lx},20 Q${lx - 40 - i * 6},${60} ${lx - 50 - i * 10},${110 + (land ? 0 : Math.sin(sec * 3 + i) * 6)}`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <path d={`M${lx + 6},22 Q${lx + 30 + i * 6},${66} ${lx + 46 + i * 12},${110 + (land ? 0 : Math.cos(sec * 3 + i) * 6)}`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" /></g>)}
      {/* wings */}
      <g opacity={0.75}><ellipse cx={-10} cy={-36} rx={70} ry={22} fill="#dff3ff" stroke="#9cc4dc" strokeWidth={3} transform={`rotate(${-30 + wing} -10 -10)`} />
        <ellipse cx={10} cy={-34} rx={66} ry={20} fill="#eaf8ff" stroke="#9cc4dc" strokeWidth={3} transform={`rotate(${-150 - wing} 10 -10)`} /></g>
      {/* abdomen (behind, to the right) */}
      <g transform={`translate(${46 + fat * 40},${6}) rotate(-12) scale(${pulse})`}><ellipse cx={br * 0.55} cy={0} rx={br} ry={bh} fill={SIPC} stroke={INK} strokeWidth={5} />
        {[0.1, 0.45, 0.8].map((k, i) => <path key={i} d={`M${br * k},${-bh * 0.92} Q${br * k + 10},0 ${br * k},${bh * 0.92}`} stroke={SIPD} strokeWidth={6} fill="none" />)}
        {fat > 0.25 && <path d={`M${br * 0.2},${-bh * 0.55} Q${br * 0.6},${-bh * 0.85} ${br * 1.1},${-bh * 0.4}`} stroke="#fff" strokeWidth={5} opacity={0.35} fill="none" strokeLinecap="round" />}</g>
      {/* thorax */}
      <ellipse cx={0} cy={4} rx={36} ry={30} fill={SIPD} stroke={INK} strokeWidth={5} />
      {tie && <g transform="translate(-18,20)"><path d="M-14,-9 L0,0 L-14,9 Z M14,-9 L0,0 L14,9 Z" fill="#c83a4a" stroke={INK} strokeWidth={2.5} /><circle r={4} fill="#c83a4a" stroke={INK} strokeWidth={2} /></g>}
      {chain && <path d="M-40,20 Q-14,56 16,22" stroke={GOLD} strokeWidth={6} fill="none" strokeDasharray="6 4" />}
      {/* head */}
      <g transform={`translate(-58,-22) rotate(${Math.sin(sec * 1.6) * 4 + (mood === 'tipsy' ? Math.sin(sec * 2) * 8 : 0)})`}>
        <circle r={44} fill={SIPC} stroke={INK} strokeWidth={5} />
        {/* antennae */}
        <path d={`M-10,-40 Q-24,-80 -44,${-86 + Math.sin(sec * 4) * 4}`} stroke={INK} strokeWidth={3} fill="none" /><path d={`M10,-42 Q14,-84 30,${-92 + Math.cos(sec * 4) * 4}`} stroke={INK} strokeWidth={3} fill="none" />
        {/* big eyes */}
        {[-18, 16].map((ex, i) => <g key={i}><circle cx={ex} cy={-8} r={eyeR * 0.82} fill="#fff" stroke={INK} strokeWidth={3.5} />
          <ellipse cx={ex - 4} cy={-6} rx={9} ry={(mood === 'shock' ? 7 : 11) * blink} fill={INK} /><circle cx={ex - 7} cy={-11} r={3} fill="#fff" />
          {lid > 0 && <path d={`M${ex - eyeR * 0.82},-8 A${eyeR * 0.82},${eyeR * 0.82} 0 0 1 ${ex + eyeR * 0.82},-8 Z`} fill={SIPC} stroke={INK} strokeWidth={3} transform={`translate(0,${(1 - lid) * -eyeR * 0.6})`} />}</g>)}
        {mood === 'sad' && <path d="M-30,-34 L-8,-28 M6,-28 L28,-34" stroke={INK} strokeWidth={3} />}
        {mood === 'smug' && <path d="M-32,-30 L-8,-34 M8,-36 L28,-28" stroke={INK} strokeWidth={3} />}
        {/* mouth */}
        {mood === 'shock' ? <ellipse cx={-2} cy={24} rx={6 + mo * 0.2} ry={6 + mo * 0.4} fill={INK} />
          : mood === 'sad' ? <path d="M-12,28 Q-2,20 8,28" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          : <path d={`M-14,22 Q-2,${30 + mo} 10,22 ${mo > 2 ? 'Z' : ''}`} stroke={INK} strokeWidth={3.5} fill={mo > 2 ? '#7a2a3a' : 'none'} strokeLinecap="round" />}
        {/* the straw = proboscis */}
        {straw > 0 && <g transform="translate(-30,30)"><Straw len={straw} w={strawW} ang={strawAng} /></g>}
        {mood === 'tipsy' && <circle cx={-34} cy={10} r={8} fill="#ff9ec7" opacity={0.6} />}
      </g></g>; };

/** a bee: small, round, striped, flying in a loop around (cx,cy) */
export const Bee: React.FC<{cx: number; cy: number; r?: number; ph?: number; s?: number}> = ({cx, cy, r = 60, ph = 0, s = 1}) => { const {s: sec, f} = useSec(); const a = sec * 1.6 + ph;
  const x = cx + Math.cos(a) * r, y = cy + Math.sin(a * 1.7) * r * 0.5; const dir = -Math.sin(a) > 0 ? 1 : -1;
  return <g transform={`translate(${x},${y}) scale(${dir * s},${s})`}><ellipse cx={-4} cy={-12} rx={12} ry={7} fill="#eaf8ff" opacity={0.8} transform={`rotate(${Math.sin(f * 2.6) * 30 - 20})`} />
    <ellipse cx={0} cy={0} rx={16} ry={12} fill={HONEY} stroke={INK} strokeWidth={3} /><path d="M-4,-11 L-4,11 M6,-10 L6,10" stroke={INK} strokeWidth={4} /><circle cx={14} cy={-2} r={2.5} fill={INK} /></g>; };

/** a wooden hive box stack */
export const Hive: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-90} y={-30} width={180} height={30} fill="#7a5a3a" stroke={INK} strokeWidth={4} />
  {[0, 1, 2].map((i) => <g key={i}><rect x={-80} y={-110 - i * 80} width={160} height={80} fill={i % 2 ? '#f0d9a0' : '#e8c880'} stroke={INK} strokeWidth={4} /><path d={`M-60,${-70 - i * 80} L60,${-70 - i * 80}`} stroke="#c8a860" strokeWidth={3} /></g>)}
  <path d="M-96,-270 L96,-270 L86,-300 L-86,-300 Z" fill="#c8794e" stroke={INK} strokeWidth={4} /><rect x={-30} y={-40} width={60} height={10} fill={INK} /></g>;

/** Bea: old bean + wide straw sun hat with a rolled-up net veil, yellow apron with a little bee, honey dipper in her hand */
export const Bea: React.FC<{x: number; y: number; s?: number; talk?: number; pose?: string; mood?: any; lookX?: number}> = ({x, y, s = 1, talk = 0, pose = 'down', mood = 'smile', lookX = 0}) => { const {s: sec} = useSec();
  return <g>
    <Egg x={x} y={y} s={s} look="old" talk={talk} pose={pose} mood={mood} lookX={lookX} />
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-52,-150 Q-60,-90 -50,-34 L50,-34 Q60,-90 52,-150 Z" fill={HONEY} stroke={INK} strokeWidth={4} opacity={0.96} />
      <path d="M-30,-150 L-40,-200 M30,-150 L40,-200" stroke={HONEY2} strokeWidth={6} />
      <g transform="translate(0,-96)"><ellipse rx={13} ry={10} fill="#fff6d0" stroke={INK} strokeWidth={2.5} /><path d="M-3,-9 L-3,9 M5,-8 L5,8" stroke={INK} strokeWidth={3} /></g>
      <g transform={`translate(0,-292) rotate(${Math.sin(sec * 1.3) * 2})`}>
        <ellipse cx={0} cy={10} rx={150} ry={26} fill="#e8d29a" stroke={INK} strokeWidth={5} /><path d="M-70,10 Q-74,-56 0,-62 Q74,-56 70,10 Z" fill="#efdca8" stroke={INK} strokeWidth={5} />
        <path d="M-70,-6 Q0,6 70,-6" stroke="#2f3646" strokeWidth={10} fill="none" opacity={0.7} /><path d="M-72,-14 Q0,-2 72,-14" stroke="#5a6070" strokeWidth={3} fill="none" strokeDasharray="4 4" />
        {[-110, -60, 60, 110].map((hx) => <path key={hx} d={`M${hx},14 l0,10`} stroke="#c8b078" strokeWidth={3} />)}</g>
    </g></g>; };

/** the fund jar: glass jar with gold coins, a label and an amount on top, little green sprouts on the coins when growing */
export const FundJar: React.FC<{x: number; y: number; s?: number; lvl?: number; label?: string; amt?: string; amtC?: string; grow?: number}> = ({x, y, s = 1, lvl = 0, label = 'MY FUND', amt, amtC = '#9fe8b4', grow = 0}) => {
  const {s: sec} = useSec(); const h = 230 * Math.min(1, lvl);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={120} ry={14} fill="#000" opacity={0.3} />
    <path d="M-104,-262 L-104,-22 Q-104,0 -82,0 L82,0 Q104,0 104,-22 L104,-262" fill="#ffffff12" stroke="#cfd6e0" strokeWidth={6} />
    {h > 0 && <g><rect x={-98} y={-6 - h} width={196} height={h} fill="#e8b74a" />{Array.from({length: Math.ceil(h / 26)}, (_, i) => <g key={i}>{[-70, -24, 22, 68].map((cx, j) => <ellipse key={j} cx={cx + (i % 2) * 20 - 10} cy={-18 - i * 26} rx={22} ry={8} fill="#f2c14e" stroke="#b88a2a" strokeWidth={2.5} />)}</g>)}
      {grow > 0 && [-50, 10, 60].map((gx, i) => <g key={i} transform={`translate(${gx},${-6 - h}) scale(${grow * (0.8 + 0.2 * Math.sin(sec * 2 + i))})`}><path d="M0,0 L0,-30" stroke="#3a8a4e" strokeWidth={4} /><ellipse cx={-10} cy={-26} rx={11} ry={6} fill="#5fd08a" stroke={INK} strokeWidth={2} transform="rotate(-30 -10 -26)" /><ellipse cx={10} cy={-32} rx={11} ry={6} fill="#5fd08a" stroke={INK} strokeWidth={2} transform="rotate(30 10 -32)" /></g>)}</g>}
    <rect x={-112} y={-294} width={224} height={36} rx={8} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
    <rect x={-84} y={-176} width={168} height={58} rx={6} fill="#f4efe2" stroke={INK} strokeWidth={3} transform={`rotate(${Math.sin(sec * 0.7) * 1.5})`} />
    <text x={0} y={-136} textAnchor="middle" fontFamily={HAND} fontSize={32} fill="#2e6b3f">{label}</text>
    {amt && <text x={0} y={-318} textAnchor="middle" fontFamily={HAND} fontSize={60} fill={amtC} stroke={INK} strokeWidth={7} paintOrder="stroke">{amt}</text>}
    <path d="M-76,-240 L-76,-60" stroke="#fff" strokeWidth={8} opacity={0.18} strokeLinecap="round" /></g>; };

/** a fund fact sheet; hi 0..1 highlights the EXPENSE RATIO row; er = the fee text */
export const FactSheet: React.FC<{x: number; y: number; s?: number; r?: number; name?: string; er?: string; hi?: number; erC?: string}> = ({x, y, s = 1, r = 0, name = 'GROWTH FUND', er = '1.00%', hi = 0, erC = '#c83a2a'}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-220} width={340} height={440} fill="#f6f3ea" stroke={INK} strokeWidth={5} />
    <text x={0} y={-170} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={INK}>{name}</text><text x={0} y={-140} textAnchor="middle" fontFamily={HAND} fontSize={20} fill="#8a8476">fact sheet</text>
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-130,${-100 + i * 34} L${60 - (i % 2) * 50},${-100 + i * 34}`} stroke="#c8c2b6" strokeWidth={5} strokeLinecap="round" />)}
    {hi > 0 && <rect x={-150} y={92} width={300 * Math.min(1, hi)} height={60} fill="#fff27a" opacity={0.85} />}
    <text x={-136} y={134} fontFamily={HAND} fontSize={30} fill={INK}>EXPENSE RATIO</text><text x={140} y={134} textAnchor="end" fontFamily={HAND} fontSize={36} fill={erC}>{er}</text>
    <text x={0} y={196} textAnchor="middle" fontFamily={HAND} fontSize={16} fill="#8a8476">(page 1, very small print)</text></g>;

/** Bea's garden: sky, hedge, picket fence, flowers, hives, flying bees */
export const Garden: React.FC<{tone?: 'day' | 'dusk'}> = ({tone = 'day'}) => { const {s} = useSec(); const day = tone === 'day';
  return <g>
    <defs><linearGradient id="gardsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={day ? '#8fc4e8' : '#e88a5a'} /><stop offset="1" stopColor={day ? '#e8f4d8' : '#f6d6a0'} /></linearGradient></defs>
    <rect x={-800} y={-600} width={3520} height={1500} fill="url(#gardsky)" />
    <circle cx={1500} cy={day ? 200 : 620} r={70} fill={day ? '#fff3b0' : '#ffd27a'} opacity={0.9} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={((i * 700 + s * 12) % 2600) - 300} cy={160 + i * 50} rx={130} ry={34} fill="#fff" opacity={0.75} />)}
    <path d="M-800,700 Q-400,600 0,690 Q500,600 960,680 Q1500,590 2000,690 Q2400,620 2720,700 L2720,900 L-800,900 Z" fill={day ? '#5f9a52' : '#5a7a4a'} />
    <rect x={-800} y={880} width={3520} height={700} fill={day ? '#7fb062' : '#6a8a52'} /><rect x={-800} y={876} width={3520} height={10} fill={day ? '#5f9a52' : '#4a6a3a'} />
    {Array.from({length: 30}, (_, i) => <g key={i} transform={`translate(${-300 + i * 90},800)`}><rect x={-12} y={-80} width={24} height={86} fill="#f6f3ea" stroke={INK} strokeWidth={3} /><path d="M-12,-80 L0,-96 L12,-80" fill="#f6f3ea" stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-800} y={744} width={3520} height={12} fill="#e8e2d4" stroke={INK} strokeWidth={2} />
    {Array.from({length: 22}, (_, i) => <g key={i} transform={`translate(${-200 + i * 118 + (i % 3) * 20},${890 + (i % 2) * 14}) rotate(${Math.sin(s * 1.5 + i) * 5})`}><path d="M0,0 L0,-40" stroke="#3a7a3e" strokeWidth={4} />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-48} rx={8} ry={14} fill={['#ff8aa8', '#ffd24a', '#c9a6ff', '#ff9a5a'][i % 4]} transform={`rotate(${a} 0 -40) translate(0,-4)`} />)}<circle cx={0} cy={-44} r={6} fill="#ffe27a" stroke={INK} strokeWidth={2} /></g>)}
  </g>; };

/** two straws side by side for the size comparison */
export const StrawCmp: React.FC<{x: number; y: number; big: number; small: number; t: number; gap?: number}> = ({x, y, big, small, t, gap = 220}) => { const {s} = useSec(); const p = prog(s, t, 0.5);
  return <g transform={`translate(${x},${y})`} opacity={p}>
    <g transform={`translate(${-gap},0)`}><rect x={-big / 2} y={-300 * p} width={big} height={300 * p} fill="#fff" stroke={INK} strokeWidth={4} /><rect x={-big / 2} y={-300 * p} width={big} height={300 * p} fill={STRAW} opacity={0.75} />
      <text x={0} y={60} textAnchor="middle" fontFamily={HAND} fontSize={52} fill="#ff8a7a" stroke={INK} strokeWidth={6} paintOrder="stroke">1.00%</text></g>
    <g transform={`translate(${gap},0)`}><rect x={-small / 2} y={-300 * p} width={small} height={300 * p} fill={STRAW} stroke={INK} strokeWidth={2} />
      <text x={0} y={60} textAnchor="middle" fontFamily={HAND} fontSize={52} fill="#9fe8b4" stroke={INK} strokeWidth={6} paintOrder="stroke">0.05%</text></g></g>; };

export {prog, clamp, useSec, interpolate};
