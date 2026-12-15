// fin30 "MATCH." kit – bean film world (fin23–29) + Lefty (a scrappy raccoon in a bandit mask who lives off whatever people leave on the table,
// carries a money sack that fills up), Gus (old mailroom man, 38 years: flat cap, grey moustache, cardigan, mail cart), the gold MATCH envelope,
// paycheck envelope, office (cubicles, windows, plant), break-room table, enrollment form.
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {Egg, HAND, INK} from '../fin23-later/kit';
export {Egg, Room, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD, Motes, Say, Squash, spring, rnd, fade, smooth, Seg, FeedDefs,
  Street, Kin, Phone, Desk, Lamp, Couch, Bench, Box, Older, Page} from '../fin26-minimum/kit';
export {FundJar} from '../fin29-fees/kit';

export const GOLD = '#e8c23a', GOLD2 = '#b8902a', DEBT = '#ff6a5a', PAY = '#5fd08a', FUR = '#8e8a94', FUR2 = '#5e5a66', BELLY = '#d8d2c8', CARD = '#4a6a9a';

/** Lefty the raccoon. Stands on hind legs, feet at (x,y); s=1 ≈ 300 px tall. sack 0..1 = how full his money sack is (0 = no sack).
 *  grab 0..1 reaches the right paw forward. mood: sly | smug | shock | sad | munch */
export const Lefty: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'sly' | 'smug' | 'shock' | 'sad' | 'munch'; sack?: number; grab?: number; flip?: boolean; hop?: number; lookX?: number}> =
  ({x, y, s = 1, talk = 0, mood = 'sly', sack = 0, grab = 0, flip, hop = 0, lookX = 0}) => {
    const {s: sec, f} = useSec(); const breathe = Math.sin(sec * 2.2) * 3; const blink = (f + Math.round(x)) % 89 < 4 ? 0.12 : 1;
    const mo = talk * 14 + (mood === 'munch' ? Math.abs(Math.sin(sec * 14)) * 8 : 0); const tail = Math.sin(sec * 2.6) * 14;
    const lid = mood === 'smug' || mood === 'sly' ? 0.4 : mood === 'sad' ? 0.5 : 0; const pup = mood === 'shock' ? 7 : 10;
    const hopY = -Math.abs(Math.sin(hop * Math.PI)) * 40;
    return <g transform={`translate(${x},${y + hopY}) scale(${(flip ? -1 : 1) * s},${s})`}>
      <ellipse cx={0} cy={4} rx={80} ry={12} fill="#000" opacity={0.25} />
      {/* ringed tail behind */}
      <g transform={`translate(-40,-70) rotate(${tail})`}>{Array.from({length: 12}, (_, k) => { const u = k / 11; const px = -150 * u * u - 120 * u * (1 - u) * 2 * 0.5, py = -150 * u * u + 30 * 2 * u * (1 - u);
        const r = 34 - u * 12; return <circle key={k} cx={px} cy={py} r={r} fill={Math.floor(k / 2) % 2 ? '#3a3640' : FUR} stroke={INK} strokeWidth={4} />; })}
        {Array.from({length: 12}, (_, k) => { const u = k / 11; const px = -150 * u * u - 120 * u * (1 - u), py = -150 * u * u + 60 * u * (1 - u);
        const r = 30 - u * 12; return <circle key={k} cx={px} cy={py} r={r} fill={Math.floor(k / 2) % 2 ? '#3a3640' : FUR} />; })}</g>
      {/* sack (behind the body, over the left shoulder) */}
      {sack > 0 && <g transform={`translate(-58,${-170 - sack * 20}) rotate(${-14 + Math.sin(sec * 2) * 3}) scale(${0.6 + sack * 0.6})`}>
        <path d="M-60,40 Q-80,-40 -20,-60 L20,-60 Q80,-40 60,40 Q0,70 -60,40 Z" fill="#c8a878" stroke={INK} strokeWidth={5} />
        <path d="M-22,-60 Q0,-80 22,-60" stroke={INK} strokeWidth={6} fill="none" /><text x={0} y={22} textAnchor="middle" fontFamily={HAND} fontSize={52} fill="#6a4a2a">$</text>
        {sack > 0.5 && <g>{[-30, 0, 26].map((cx, i) => <rect key={i} x={cx - 12} y={-80 - i * 6} width={26} height={18} fill={GOLD} stroke={INK} strokeWidth={2.5} transform={`rotate(${i * 12 - 12} ${cx} -70)`} />)}</g>}</g>}
      {/* legs */}
      <path d="M-24,-56 Q-30,-20 -34,0 M24,-56 Q30,-20 34,0" stroke={FUR2} strokeWidth={22} strokeLinecap="round" fill="none" />
      <ellipse cx={-38} cy={0} rx={22} ry={9} fill={INK} /><ellipse cx={38} cy={0} rx={22} ry={9} fill={INK} />
      {/* body */}
      <g transform={`translate(0,${breathe * 0.4})`}>
        <path d="M-62,-60 Q-74,-160 -40,-200 L40,-200 Q74,-160 62,-60 Q0,-30 -62,-60 Z" fill={FUR} stroke={INK} strokeWidth={5} />
        <path d="M-34,-70 Q-42,-150 -18,-180 L18,-180 Q42,-150 34,-70 Q0,-54 -34,-70 Z" fill={BELLY} />
        {/* arms */}
        <path d={`M-50,-170 Q-90,-130 -74,${-100 + (sack > 0 ? -60 : 0)}`} stroke={FUR2} strokeWidth={18} strokeLinecap="round" fill="none" />
        <path d={`M50,-170 Q${80 + grab * 60},${-150 + grab * 10} ${64 + grab * 110},${-110 - grab * 20}`} stroke={FUR2} strokeWidth={18} strokeLinecap="round" fill="none" />
        <circle cx={64 + grab * 110} cy={-110 - grab * 20} r={12} fill={INK} /><circle cx={-74} cy={-100 + (sack > 0 ? -60 : 0)} r={12} fill={INK} />
      </g>
      {/* head */}
      <g transform={`translate(${lookX * 6},${-232 + breathe}) rotate(${Math.sin(sec * 1.4) * 4 + (mood === 'sly' ? 4 : 0)})`}>
        {[-1, 1].map((d) => <g key={d}><path d={`M${d * 40},-46 L${d * 62},-98 L${d * 76},-36 Z`} fill={FUR} stroke={INK} strokeWidth={5} /><path d={`M${d * 50},-50 L${d * 62},-82 L${d * 68},-46 Z`} fill="#3a3640" /></g>)}
        <ellipse cx={0} cy={0} rx={86} ry={66} fill={FUR} stroke={INK} strokeWidth={5} />
        <path d="M-86,10 Q-60,-4 -50,40 Q-20,60 0,62 Q20,60 50,40 Q60,-4 86,10 Q70,62 0,72 Q-70,62 -86,10 Z" fill={BELLY} />
        {/* bandit mask */}
        <path d="M-84,-8 Q-60,-40 -16,-20 Q0,-12 16,-20 Q60,-40 84,-8 Q70,22 30,14 Q0,4 -30,14 Q-70,22 -84,-8 Z" fill="#2a2630" />
        <path d="M-60,-46 Q-36,-58 -14,-44 M14,-44 Q36,-58 60,-46" stroke="#f4f0e8" strokeWidth={9} fill="none" strokeLinecap="round" />
        {mood === 'sad' && <path d="M-56,-38 L-20,-30 M20,-30 L56,-38" stroke={INK} strokeWidth={4} />}
        {[-34, 34].map((ex, i) => <g key={i}><circle cx={ex} cy={-6} r={18} fill="#fff" stroke={INK} strokeWidth={3} />
          <ellipse cx={ex + lookX * 4} cy={-4} rx={pup * 0.8} ry={pup * blink} fill={INK} /><circle cx={ex - 4 + lookX * 4} cy={-9} r={3} fill="#fff" />
          {lid > 0 && <path d={`M${ex - 19},-6 A19,19 0 0 1 ${ex + 19},-6 Z`} fill="#2a2630" transform={`translate(0,${(1 - lid) * -10})`} />}</g>)}
        {/* snout + nose */}
        <ellipse cx={0} cy={30} rx={30} ry={20} fill="#ece6dc" stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={18} rx={13} ry={9} fill={INK} /><ellipse cx={-4} cy={15} rx={4} ry={2.5} fill="#fff" opacity={0.6} />
        {mood === 'shock' ? <ellipse cx={0} cy={44} rx={8 + mo * 0.2} ry={7 + mo * 0.5} fill="#5a1a2a" stroke={INK} strokeWidth={3} />
          : mood === 'sad' ? <path d="M-14,48 Q0,38 14,48" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          : <g><path d={`M-18,38 Q${mood === 'smug' || mood === 'sly' ? 4 : 0},${46 + mo} 20,${mood === 'sly' ? 34 : 38} ${mo > 2 ? 'Z' : ''}`} stroke={INK} strokeWidth={4} fill={mo > 2 ? '#7a2a3a' : 'none'} strokeLinecap="round" />
            {(mood === 'sly' || mood === 'smug') && <path d="M2,40 l5,8 l5,-7" fill="#fff" stroke={INK} strokeWidth={2} />}</g>}
        {/* whiskers */}
        <path d="M-30,30 L-74,22 M-30,36 L-72,40 M30,30 L74,22 M30,36 L72,40" stroke={INK} strokeWidth={2} />
      </g></g>; };

/** Gus: old bean + flat cap, grey moustache, glasses, brown cardigan with a MAIL badge */
export const Gus: React.FC<{x: number; y: number; s?: number; talk?: number; pose?: string; mood?: any; lookX?: number; walk?: number; flip?: boolean}> = ({x, y, s = 1, talk = 0, pose = 'down', mood = 'smile', lookX = 0, walk = 0, flip}) => {
  return <g>
    <Egg x={x} y={y} s={s} look="old" talk={talk} pose={pose} mood={mood} lookX={lookX} walk={walk} flip={flip} />
    <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
      <path d="M-56,-150 Q-62,-90 -52,-34 L-14,-34 L-10,-150 Z M56,-150 Q62,-90 52,-34 L14,-34 L10,-150 Z" fill="#8a5a3a" stroke={INK} strokeWidth={4} opacity={0.96} />
      {[-110, -80, -50].map((by) => <circle key={by} cx={-18} cy={by} r={4} fill="#e8d8b0" stroke={INK} strokeWidth={1.5} />)}
      <g transform="translate(30,-118)"><rect x={-22} y={-12} width={44} height={24} rx={4} fill="#f4efe2" stroke={INK} strokeWidth={2.5} /><text x={0} y={6} textAnchor="middle" fontFamily={HAND} fontSize={16} fill="#7a3a2a">MAIL</text></g>
      <path d="M-24,-200 Q-12,-188 0,-198 Q12,-188 24,-200 Q14,-210 0,-204 Q-14,-210 -24,-200 Z" fill="#d8d4dc" stroke={INK} strokeWidth={2.5} />
      <rect x={-40} y={-246} width={30} height={22} rx={6} fill="none" stroke={INK} strokeWidth={3} /><rect x={10} y={-246} width={30} height={22} rx={6} fill="none" stroke={INK} strokeWidth={3} /><path d="M-10,-236 L10,-236" stroke={INK} strokeWidth={3} />
      <g transform="translate(0,-300)"><path d="M-74,10 Q-70,-36 0,-40 Q66,-38 72,0 Q90,4 104,14 Q80,24 -74,16 Z" fill="#6a6a5a" stroke={INK} strokeWidth={5} />
        <path d="M-60,-4 Q0,-22 64,-2" stroke="#4a4a3e" strokeWidth={3} fill="none" /></g>
    </g></g>; };

/** mail cart */
export const Cart: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const {s: sec} = useSec(); return <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-120} y={-150} width={240} height={110} rx={6} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
  {[-80, -30, 20, 70].map((ex, i) => <rect key={i} x={ex - 22} y={-176 + Math.sin(sec * 2 + i) * 2} width={44} height={36} fill={i === 2 ? GOLD : '#f4efe2'} stroke={INK} strokeWidth={3} />)}
  <path d="M-120,-40 L-120,-10 M120,-40 L120,-10" stroke="#4a4a52" strokeWidth={8} /><circle cx={-100} cy={-8} r={14} fill="#2a2a32" /><circle cx={100} cy={-8} r={14} fill="#2a2a32" />
  <path d="M120,-150 L160,-200" stroke="#4a4a52" strokeWidth={8} strokeLinecap="round" /></g>; };

/** gold MATCH envelope (or white paycheck envelope when pay). open 0..1 lifts the flap, glow pulses */
export const Env: React.FC<{x: number; y: number; s?: number; r?: number; pay?: boolean; amt?: string; open?: number; glow?: number; name?: string}> = ({x, y, s = 1, r = 0, pay, amt, open = 0, glow = 0, name}) => {
  const {s: sec} = useSec(); const c = pay ? '#f4efe2' : GOLD, c2 = pay ? '#cfc8b8' : GOLD2;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={150} fill={GOLD} opacity={0.12 * glow * (0.8 + 0.2 * Math.sin(sec * 4))} />}
    {open > 0 && <g transform={`translate(0,${-40 - open * 40})`}><rect x={-80} y={-40} width={160} height={70} fill={pay ? '#e8f4e2' : '#fff6d0'} stroke={INK} strokeWidth={3} />
      <text x={0} y={6} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={pay ? '#2e6b3f' : '#8a6a1a'}>{amt}</text></g>}
    <rect x={-100} y={-62} width={200} height={124} rx={8} fill={c} stroke={INK} strokeWidth={5} />
    <path d={open > 0 ? `M-100,-62 L0,${-62 - 60 * open} L100,-62` : 'M-100,-62 L0,4 L100,-62'} stroke={INK} strokeWidth={4} fill={c2} />
    {!pay && <><circle cx={0} cy={4} r={14} fill="#c83a3a" stroke={INK} strokeWidth={3} /><text x={0} y={46} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#6a4a0a">{name ?? 'MATCH'}</text></>}
    {pay && <text x={0} y={46} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#5a6070">{name ?? 'PAYCHECK'}</text>}
    {!open && amt && <text x={0} y={-80} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={pay ? '#e8e4ee' : GOLD} stroke={INK} strokeWidth={6} paintOrder="stroke">{amt}</text>}
  </g>; };

/** open-plan office: back wall, windows with a city, cubicle walls, a plant, a clock; tone day | night | dusk */
export const Office: React.FC<{tone?: 'day' | 'night' | 'dusk'}> = ({tone = 'day'}) => { const {s} = useSec();
  const wall = {day: '#d9d2c4', night: '#23232b', dusk: '#e6d2bc'}[tone], sky = {day: '#9ccbe8', night: '#0f1624', dusk: '#e88a5a'}[tone], fl = {day: '#8a8278', night: '#141418', dusk: '#8a7468'}[tone];
  return <g>
    <rect x={-800} y={-600} width={3520} height={1500} fill={wall} />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-60 + i * 560},250)`}><rect x={0} y={0} width={420} height={320} fill={sky} stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={20 + k * 80} y={140 + ((k * 37 + i * 53) % 120)} width={60} height={180 - ((k * 37 + i * 53) % 120)} fill={tone === 'day' ? '#7a9ab8' : tone === 'dusk' ? '#8a4a5a' : '#2a3448'} />)}
      {tone === 'night' && [0, 1, 2, 3, 4].map((k) => <rect key={k} x={34 + k * 80} y={170 + ((k * 37 + i * 53) % 120)} width={12} height={12} fill="#ffd27a" opacity={0.6 + 0.4 * Math.sin(s + k + i)} />)}
      <path d="M210,0 L210,320 M0,160 L420,160" stroke={INK} strokeWidth={4} opacity={0.5} /></g>)}
    <rect x={-800} y={860} width={3520} height={700} fill={fl} /><path d="M-800,860 L2720,860" stroke={INK} strokeWidth={3} opacity={0.4} />
    {[-200, 400, 1000, 1600, 2200].map((cx, i) => <g key={i} transform={`translate(${cx},860)`}><rect x={-10} y={-260} width={20} height={260} fill="#8a8aa0" stroke={INK} strokeWidth={3} />
      <rect x={-180} y={-200} width={170} height={200} fill={tone === 'day' ? '#a8b4c8' : '#3a3e4e'} stroke={INK} strokeWidth={3} opacity={0.6} /></g>)}
    <g transform="translate(1820,860)"><path d="M-40,0 L-30,-80 L30,-80 L40,0 Z" fill="#c8794e" stroke={INK} strokeWidth={4} />
      {[-50, -20, 10, 40].map((a, i) => <ellipse key={i} cx={a * 0.6} cy={-130 - (i % 2) * 30} rx={20} ry={60} fill="#5f9a52" stroke={INK} strokeWidth={3} transform={`rotate(${a + Math.sin(s + i) * 3} 0 -80)`} />)}</g>
  </g>; };

/** break-room table (side view) */
export const Table: React.FC<{x: number; y: number; w?: number; col?: string}> = ({x, y, w = 700, col = '#e8e2d4'}) => <g transform={`translate(${x},${y})`}>
  <rect x={-w / 2} y={-16} width={w} height={24} rx={6} fill={col} stroke={INK} strokeWidth={4} /><path d={`M${-w / 2 + 40},8 L${-w / 2 + 40},150 M${w / 2 - 40},8 L${w / 2 - 40},150`} stroke="#7a7a86" strokeWidth={12} /></g>;

/** enrollment form with a % box; pct = text shown in the box, sign 0..1 draws the signature */
export const Form: React.FC<{x: number; y: number; s?: number; r?: number; pct?: string; sign?: number; hi?: number}> = ({x, y, s = 1, r = 0, pct = '', sign = 0, hi = 0}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-220} width={340} height={440} fill="#f6f3ea" stroke={INK} strokeWidth={5} />
    <text x={0} y={-172} textAnchor="middle" fontFamily={HAND} fontSize={32} fill={INK}>401(k) ENROLLMENT</text>
    {[0, 1, 2].map((i) => <path key={i} d={`M-130,${-120 + i * 34} L${80 - i * 40},${-120 + i * 34}`} stroke="#c8c2b6" strokeWidth={5} strokeLinecap="round" />)}
    {hi > 0 && <rect x={-150} y={-14} width={300 * Math.min(1, hi)} height={70} fill="#fff27a" opacity={0.85} />}
    <text x={-136} y={34} fontFamily={HAND} fontSize={28} fill={INK}>I SAVE</text><rect x={-20} y={-6} width={110} height={56} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
    <text x={35} y={36} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#2e6b3f">{pct}</text><text x={100} y={34} fontFamily={HAND} fontSize={28} fill={INK}>of pay</text>
    <path d="M-130,150 L130,150" stroke={INK} strokeWidth={3} /><text x={-130} y={178} fontFamily={HAND} fontSize={18} fill="#8a8476">signature</text>
    {sign > 0 && <path d="M-120,140 q20,-40 36,-6 q14,30 30,-20 q16,-30 26,8 q10,30 30,-14 q20,-30 40,6 l40,-8" stroke="#2a3a8a" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - Math.min(1, sign))} />}
  </g>;

/** a thick welcome packet (closed book) */
export const Packet: React.FC<{x: number; y: number; s?: number; r?: number; page?: string}> = ({x, y, s = 1, r = 0, page}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  {[16, 8, 0].map((o) => <rect key={o} x={-120 + o} y={-80 - o} width={240} height={160} fill={o ? '#e8e2d4' : '#3a5a8a'} stroke={INK} strokeWidth={4} />)}
  <text x={0} y={-10} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#f4efe2">WELCOME!</text><text x={0} y={30} textAnchor="middle" fontFamily={HAND} fontSize={20} fill="#c8d4e8">(312 pages)</text>
  {page && <text x={0} y={70} textAnchor="middle" fontFamily={HAND} fontSize={20} fill="#ffe08a">{page}</text>}</g>;

/** employee badge on a lanyard */
export const BadgeCard: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-30,-120 L0,-40 L30,-120" stroke="#3a7ac8" strokeWidth={6} fill="none" /><rect x={-50} y={-44} width={100} height={130} rx={8} fill="#f4efe2" stroke={INK} strokeWidth={4} />
  <circle cx={0} cy={0} r={24} fill="#ece6d8" stroke={INK} strokeWidth={3} /><path d="M-30,50 L30,50 M-20,66 L20,66" stroke="#8a8476" strokeWidth={5} strokeLinecap="round" /></g>;

export {prog, clamp, useSec, interpolate};
