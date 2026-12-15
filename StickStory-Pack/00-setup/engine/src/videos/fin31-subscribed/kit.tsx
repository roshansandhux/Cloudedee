// fin31 "SUBSCRIBED." kit – bean film world (fin23–30) + Otto (a cheerful purple octopus who lives in the phone: every free trial that
// turns into a subscription becomes one more arm, each arm holding a little subscription card), Ida (the street librarian, 41 years:
// grey bun, half-moon glasses on a chain, mauve cardigan, a book), subscription cards, library set, receipt.
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {Egg, HAND, INK} from '../fin23-later/kit';
export {Egg, Room, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD, Motes, Say, Squash, spring, rnd, fade, smooth, Seg, FeedDefs,
  Street, Kin, Phone, Desk, Lamp, Couch, Bench, Box, Older, Page} from '../fin26-minimum/kit';
export {FundJar} from '../fin29-fees/kit';
export {Phone as BigPhone} from '../fin23-later/kit';

export const OTTO = '#9a6ad8', OTTO2 = '#6e44a8', BLUSH = '#ff8fb0', GOLD = '#e8c23a', DEBT = '#ff6a5a', PAY = '#5fd08a', MAUVE = '#a86a8a';

/** the 11 subscriptions (C+R-style mix; total $218.89). keep = survives Ida's question */
export const SUBS: {name: string; p: number; c: string; keep: boolean}[] = [
  {name: 'SHOWS', p: 17.99, c: '#e85a5a', keep: false}, {name: 'MUSIC', p: 11.99, c: '#3fbf6a', keep: true}, {name: 'MORE SHOWS', p: 15.99, c: '#4a7ae8', keep: false},
  {name: 'GYM', p: 39.99, c: '#f29a3a', keep: false}, {name: 'MEAL KIT', p: 59.99, c: '#8ac43a', keep: false}, {name: 'PHOTO CLOUD', p: 2.99, c: '#5ac8e8', keep: true},
  {name: 'CALM APP', p: 11.99, c: '#b88ae8', keep: false}, {name: 'THE SHOW', p: 19.99, c: '#e8649a', keep: true}, {name: 'PHOTO APP', p: 9.99, c: '#e8c23a', keep: false},
  {name: 'GAMES', p: 14.99, c: '#6a6ae8', keep: true}, {name: 'NEWS', p: 12.99, c: '#8a8a9a', keep: true}];

/** a small subscription card: coloured top stripe with the name, price per month underneath */
export const SubCard: React.FC<{x?: number; y?: number; s?: number; r?: number; i: number; no?: number}> = ({x = 0, y = 0, s = 1, r = 0, i, no = 0}) => { const d = SUBS[i % SUBS.length];
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-44} width={140} height={88} rx={12} fill="#f6f3ea" stroke={INK} strokeWidth={4} />
    <path d="M-70,-32 Q-70,-44 -58,-44 L58,-44 Q70,-44 70,-32 L70,-8 L-70,-8 Z" fill={d.c} stroke={INK} strokeWidth={4} />
    <text x={0} y={-17} textAnchor="middle" fontFamily={HAND} fontSize={d.name.length > 9 ? 18 : 22} fill="#fff">{d.name}</text>
    <text x={0} y={30} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK}>${d.p.toFixed(2)}</text>
    {no > 0 && <g opacity={Math.min(1, no * 2)} transform={`scale(${1 + (1 - Math.min(1, no * 2)) * 0.6})`}><path d="M-60,-36 L60,36 M60,-36 L-60,36" stroke={DEBT} strokeWidth={10} strokeLinecap="round" /></g>}
  </g>; };

/** Otto the octopus. Sits with his tentacle "skirt" on the ground at (x,y); s=1 ≈ 280 px tall. arms = how many arms are out (0..11, fractional grows
 *  the newest), cards = show a SubCard at each arm tip, gone[k] 0..1 retracts arm k (cancelled). puff = extra body size. hug 0..1 curls the arms in. */
export const Otto: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'happy' | 'smug' | 'shock' | 'sad' | 'plead'; arms?: number; cards?: boolean;
  gone?: number[]; puff?: number; hug?: number; lookX?: number; flip?: boolean; bob?: number}> =
  ({x, y, s = 1, talk = 0, mood = 'happy', arms = 8, cards = false, gone = [], puff = 0, hug = 0, lookX = 0, flip, bob = 1}) => {
    const {s: sec, f} = useSec(); const blink = (f + Math.round(x)) % 97 < 4 ? 0.1 : 1; const by = Math.sin(sec * 2.4) * 8 * bob;
    const n = Math.ceil(arms); const sz = 1 + puff * 0.25; const mo = talk * 16;
    const armEls = Array.from({length: n}, (_, k) => {
      const grow = Math.min(1, arms - k) * (1 - (gone[k] ?? 0)); if (grow <= 0.01) return null;
      const a = (n === 1 ? 0.5 : k / (n - 1)); const ang = (200 - a * 220) * Math.PI / 180;   // fan from left (200°) over the top to right (-20°)
      const L = (150 + (k % 3) * 30) * grow * (1 - hug * 0.5); const bx = Math.cos(ang) * 60, byy = -80 - Math.sin(ang) * 10;
      const w = Math.sin(sec * 2.2 + k * 1.3) * 22; const tx = bx + Math.cos(ang) * L, ty = byy - Math.sin(ang) * L * 0.75 + 40 * (1 - grow);
      const cx = (bx + tx) / 2 + w, cy = (byy + ty) / 2 + Math.cos(sec * 2 + k) * 14 + 30;
      return <g key={k}>
        <path d={`M${bx},${byy} Q${cx},${cy} ${tx},${ty}`} stroke={INK} strokeWidth={36 * Math.max(0.5, grow) + 8} strokeLinecap="round" fill="none" />
        <path d={`M${bx},${byy} Q${cx},${cy} ${tx},${ty}`} stroke={OTTO} strokeWidth={36 * Math.max(0.5, grow)} strokeLinecap="round" fill="none" />
        {[0.35, 0.55, 0.75].map((u) => { const px = (1 - u) ** 2 * bx + 2 * u * (1 - u) * cx + u * u * tx, py = (1 - u) ** 2 * byy + 2 * u * (1 - u) * cy + u * u * ty;
          return <circle key={u} cx={px} cy={py + 6} r={5 * grow} fill="#e8c8f4" stroke={OTTO2} strokeWidth={1.5} />; })}
        {cards && grow > 0.5 && <SubCard x={tx} y={ty - 10} s={0.62 * Math.min(1, (grow - 0.5) * 2)} r={w * 0.5} i={k} />}
      </g>; });
    return <g transform={`translate(${x},${y + by}) scale(${(flip ? -1 : 1) * s * sz},${s * sz})`}>
      <ellipse cx={0} cy={-by / (s * sz) + 6} rx={120} ry={14} fill="#000" opacity={0.25} />
      {armEls}
      {/* skirt of short legs */}
      {[-70, -35, 0, 35, 70].map((lx, i) => <path key={i} d={`M${lx * 0.7},-70 Q${lx + Math.sin(sec * 3 + i) * 8},-30 ${lx * 1.2 + Math.sin(sec * 3 + i) * 10},-6`} stroke={OTTO2} strokeWidth={30} strokeLinecap="round" fill="none" />)}
      {/* mantle (head) */}
      <defs><radialGradient id="ottoG" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#c8a0f4" /><stop offset="0.6" stopColor={OTTO} /><stop offset="1" stopColor={OTTO2} /></radialGradient></defs>
      <path d="M-110,-80 Q-130,-260 0,-290 Q130,-260 110,-80 Q0,-50 -110,-80 Z" fill="url(#ottoG)" stroke={INK} strokeWidth={6} />
      {[[-50, -230, 12], [40, -250, 9], [70, -200, 7], [-80, -180, 8]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={OTTO2} opacity={0.5} />)}
      {/* little auto-renew badge on the forehead */}
      <g transform="translate(0,-232)"><circle r={20} fill="#f6f3ea" stroke={INK} strokeWidth={3} /><path d="M-9,-3 A10,10 0 1 1 -3,9" stroke={OTTO2} strokeWidth={4} fill="none" /><path d="M-14,-8 L-9,-1 L-3,-8" fill={OTTO2} /></g>
      {/* eyes */}
      {[-42, 42].map((ex, i) => <g key={i}><ellipse cx={ex} cy={-150} rx={30} ry={34} fill="#fff" stroke={INK} strokeWidth={4} />
        <ellipse cx={ex + lookX * 8} cy={-146} rx={mood === 'shock' ? 10 : 15} ry={(mood === 'shock' ? 10 : 18) * blink} fill={INK} />
        <circle cx={ex - 5 + lookX * 8} cy={-154} r={5} fill="#fff" />
        {mood === 'smug' && <path d={`M${ex - 31},-150 A31,31 0 0 1 ${ex + 31},-150 Z`} fill={OTTO} stroke={INK} strokeWidth={3} />}
        {(mood === 'sad' || mood === 'plead') && <path d={`M${ex - 26},${-192 + (i ? 6 : 0)} L${ex + 26},${-192 + (i ? 0 : 6)}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />}
        {mood === 'plead' && <circle cx={ex + 12} cy={-120} r={6} fill="#8fd0ff" opacity={0.8} />}</g>)}
      <ellipse cx={-80} cy={-112} rx={18} ry={10} fill={BLUSH} opacity={0.6} /><ellipse cx={80} cy={-112} rx={18} ry={10} fill={BLUSH} opacity={0.6} />
      {/* mouth */}
      {mood === 'shock' ? <ellipse cx={0} cy={-100} rx={14 + mo * 0.2} ry={12 + mo * 0.6} fill="#5a1a3a" stroke={INK} strokeWidth={4} />
        : mood === 'sad' ? <path d={`M-22,-92 Q0,${-110 - mo * 0.3} 22,-92`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        : <path d={`M-30,-110 Q0,${-90 + mo} 30,-110 ${mo > 3 ? 'Q0,-100 -30,-110 Z' : ''}`} stroke={INK} strokeWidth={5} fill={mo > 3 ? '#7a2a4a' : 'none'} strokeLinecap="round" />}
    </g>; };

/** Ida: old bean + grey bun, half-moon glasses on a bead chain, mauve cardigan, IDA name tag; book = holds a book */
export const Ida: React.FC<{x: number; y: number; s?: number; talk?: number; pose?: string; mood?: any; lookX?: number; book?: boolean; flip?: boolean}> =
  ({x, y, s = 1, talk = 0, pose = 'down', mood = 'smile', lookX = 0, book, flip}) => <g>
  <Egg x={x} y={y} s={s} look="old" talk={talk} pose={pose} mood={mood} lookX={lookX} flip={flip} />
  <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <circle cx={0} cy={-322} r={30} fill="#c8c4cc" stroke={INK} strokeWidth={4} /><path d="M-20,-326 Q0,-340 20,-326 M-14,-314 Q0,-324 14,-314" stroke="#9a96a0" strokeWidth={3} fill="none" />
    <path d="M-60,-270 Q-40,-300 0,-298 Q40,-300 60,-270" stroke="#c8c4cc" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M-40,-232 L-10,-232 Q-12,-218 -25,-218 Q-38,-218 -40,-232 Z M40,-232 L10,-232 Q12,-218 25,-218 Q38,-218 40,-232 Z" fill="none" stroke="#7a5a3a" strokeWidth={4} />
    <path d="M-10,-230 L10,-230" stroke="#7a5a3a" strokeWidth={3} /><path d="M-40,-232 Q-58,-180 -40,-150 M40,-232 Q58,-180 40,-150" stroke="#c8a86a" strokeWidth={2} strokeDasharray="3 4" fill="none" />
    <path d="M-56,-150 Q-60,-90 -50,-34 L-12,-34 L-8,-150 Z M56,-150 Q60,-90 50,-34 L12,-34 L8,-150 Z" fill={MAUVE} stroke={INK} strokeWidth={4} opacity={0.96} />
    {[-120, -90, -60].map((by) => <circle key={by} cx={-16} cy={by} r={4} fill="#f6f3ea" stroke={INK} strokeWidth={1.5} />)}
    <g transform="translate(30,-122)"><rect x={-22} y={-12} width={44} height={24} rx={4} fill="#f4efe2" stroke={INK} strokeWidth={2.5} /><text x={0} y={6} textAnchor="middle" fontFamily={HAND} fontSize={17} fill="#6a3a5a">IDA</text></g>
    {book && <g transform="translate(-70,-110) rotate(-12)"><rect x={-34} y={-46} width={68} height={92} rx={4} fill="#3a6a5a" stroke={INK} strokeWidth={4} /><path d="M-24,-30 L24,-30 M-24,-18 L14,-18" stroke="#e8d8a8" strokeWidth={3} /></g>}
  </g></g>;

/** library: warm wall, tall bookshelves, a hanging lamp, the front desk with a bell and a RETURNS slot */
export const Library: React.FC<{desk?: boolean}> = ({desk = true}) => { const {s} = useSec();
  const cols = ['#c85a4a', '#3a6a9a', '#e8b44a', '#4a8a5a', '#8a5a9a', '#d88a4a', '#5a7a8a', '#b84a6a'];
  return <g>
    <rect x={-800} y={-600} width={3520} height={1500} fill="#e8dcc4" />
    {[-260, 260, 780, 1300, 1820].map((sx, i) => <g key={i} transform={`translate(${sx},340)`}>
      <rect x={0} y={0} width={420} height={520} fill="#7a5238" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((r) => <g key={r}><rect x={14} y={14 + r * 128} width={392} height={116} fill="#5a3a26" />
        {Array.from({length: 13}, (_, b) => { const h = 80 + ((b * 7 + r * 5 + i * 3) % 30); return <rect key={b} x={20 + b * 29} y={14 + r * 128 + 116 - h} width={25} height={h} fill={cols[(b + r * 3 + i) % cols.length]} stroke={INK} strokeWidth={2} />; })}
        <rect x={14} y={126 + r * 128} width={392} height={6} fill="#8a6244" /></g>)}</g>)}
    {[480, 1440].map((lx, i) => <g key={i} transform={`translate(${lx},0)`}><path d="M-260,900 L-60,242 L60,242 L260,900 Z" fill="#ffe7a8" opacity={0.08} /></g>)}
    <rect x={-800} y={860} width={3520} height={700} fill="#8a6a52" /><path d="M-800,860 L2720,860" stroke={INK} strokeWidth={3} opacity={0.4} />
    {desk && <g transform="translate(1250,860)"><rect x={-330} y={-230} width={660} height={230} fill="#9a6a44" stroke={INK} strokeWidth={6} /><rect x={-350} y={-250} width={700} height={30} rx={6} fill="#b8845a" stroke={INK} strokeWidth={5} />
      <rect x={-260} y={-170} width={180} height={50} rx={6} fill="#5a3a26" stroke={INK} strokeWidth={3} /><text x={-170} y={-136} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#f4e8c8">RETURNS</text>
      <g transform="translate(200,-250)"><path d="M-26,0 Q-26,-34 0,-34 Q26,-34 26,0 Z" fill={GOLD} stroke={INK} strokeWidth={4} /><rect x={-34} y={-2} width={68} height={8} fill="#7a7a86" stroke={INK} strokeWidth={2} /></g>
      {[[-40, '#c85a4a'], [0, '#3a6a9a'], [40, '#e8b44a']].map(([bx, c], i) => <rect key={i} x={(bx as number) - 18} y={-250 - 24 - i * 22} width={150} height={22} fill={c as string} stroke={INK} strokeWidth={3} transform={`translate(-60,0)`} />)}</g>}
  </g>; };

/** itemised receipt that unrolls: shows the first `n` subscriptions, then the total line */
export const Receipt: React.FC<{x: number; y: number; s?: number; n: number; total?: number; strike?: number}> = ({x, y, s = 1, n, total = 0, strike = 0}) => {
  const rows = Math.min(SUBS.length, Math.max(0, Math.floor(n))); const h = 120 + rows * 46 + (total > 0 ? 110 : 0);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M-210,0 L210,0 L210,${h} ${Array.from({length: 14}, (_, k) => `L${210 - (k + 0.5) * 30},${h + (k % 2 ? 0 : 14)}`).join(' ')} L-210,${h} Z`} fill="#fbf8f0" stroke={INK} strokeWidth={4} />
    <text x={0} y={56} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={INK}>EVERY MONTH</text><path d="M-180,78 L180,78" stroke={INK} strokeWidth={2} strokeDasharray="8 6" />
    {SUBS.slice(0, rows).map((d, i) => <g key={i} opacity={!d.keep && strike > 0 ? 1 - strike * 0.55 : 1}><text x={-180} y={118 + i * 46} fontFamily={HAND} fontSize={30} fill={INK}>{d.name.toLowerCase()}</text>
      <text x={180} y={118 + i * 46} textAnchor="end" fontFamily={HAND} fontSize={30} fill={INK}>${d.p.toFixed(2)}</text>
      {!d.keep && strike > 0 && <path d={`M-186,${108 + i * 46} L${-186 + 372 * strike},${108 + i * 46}`} stroke={DEBT} strokeWidth={5} />}</g>)}
    {total > 0 && <g opacity={total}><path d={`M-180,${110 + rows * 46} L180,${110 + rows * 46}`} stroke={INK} strokeWidth={3} />
      <text x={-180} y={168 + rows * 46} fontFamily={HAND} fontSize={44} fill={INK}>TOTAL</text>
      <text x={180} y={168 + rows * 46} textAnchor="end" fontFamily={HAND} fontSize={52} fill={DEBT}>$218.89</text></g>}
  </g>; };

/** a big phone notification banner */
export const Notif: React.FC<{x: number; y: number; s?: number; title: string; sub?: string; c?: string}> = ({x, y, s = 1, title, sub, c = OTTO}) =>
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-300} y={-60} width={600} height={120} rx={26} fill="#f6f3ea" stroke={INK} strokeWidth={5} opacity={0.97} />
    <rect x={-276} y={-38} width={76} height={76} rx={18} fill={c} stroke={INK} strokeWidth={3} /><path d="M-252,-6 A14,14 0 1 1 -244,12" stroke="#fff" strokeWidth={5} fill="none" />
    <text x={-180} y={-6} fontFamily={HAND} fontSize={36} fill={INK}>{title}</text>{sub && <text x={-180} y={34} fontFamily={HAND} fontSize={28} fill="#7a7486">{sub}</text>}</g>;

/** wallet (side view) – the thing Otto holds on to */
export const Wallet: React.FC<{x: number; y: number; s?: number; r?: number; open?: number}> = ({x, y, s = 1, r = 0, open = 0}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <rect x={-80} y={-50} width={160} height={100} rx={14} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
  {open > 0 && <rect x={-60} y={-50 - open * 40} width={120} height={50} fill="#9fd8a8" stroke={INK} strokeWidth={3} />}
  <path d="M20,-20 L80,-20 L80,20 L20,20 Q8,0 20,-20 Z" fill="#5a341c" stroke={INK} strokeWidth={4} /><circle cx={40} cy={0} r={6} fill={GOLD} /></g>;

export {prog, clamp, useSec, interpolate};
