// fin24 version A – "COMPARE." a ~3-minute animated short film: quiet narrator + The Feed's whisper (text on screen for every line),
// piano, SFX, premium motion (squash & stretch, springy pops, floating posts, particles, whip transitions, camera dives).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import VO from './filmA_vo.json';
import {Egg, Room, Bed, Blanket, lieX, Clock, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, PAPER, LED, WARM, COLD,
  Feed, FeedDefs, Post, Motes, Hearts, Say, Whis, Seg, Squash, spring, rnd, fade, smooth, F1, F2, F3, GREEN, prog, clamp, useSec, interpolate} from './kit';

export const A_DUR = 180;
const V = VO as {feed: number[]; you: number[]};
const HITS: [number, number][] = [[15, 14], [21, 8], [26.2, 8], [59, 12], [80, 20], [99.5, 16], [101.5, 10], [123, 26], [159.5, 10]];
const BEATS = Array.from({length: 26}, (_, i) => 63.4 + i * 0.52);
const COUNTER: [number, string][] = [[0.5, 'AGE 24 · CARD $0'], [21, 'AGE 24 · CARD $180'], [34, 'AGE 24 · CARD $420'], [35.5, 'AGE 25 · CARD $690'], [37, 'AGE 25 · CARD $1,120'],
  [47.5, 'AGE 25 · CARD $3,020'], [50, 'AGE 26 · CARD $4,800'], [59, 'AGE 26 · CARD $7,400'], [61, 'AGE 27 · CARD $9,600'], [106.5, 'AGE 27 · CARD $9,600'],
  [110.5, 'AGE 27 · CARD $7,200'], [114.5, 'AGE 27 · CARD $4,100'], [118.5, 'AGE 28 · CARD $1,500'], [123, 'AGE 28 · CARD $0'], [126, 'AGE 28 · INVESTING $300/mo'], [153, '']];
const Counter: React.FC = () => { const {s} = useSec(); let cur = '', t0 = 0; for (const [t, v] of COUNTER) if (s >= t) { cur = v; t0 = t; }
  if (!cur || (s > 77 && s < 106.5)) return null; const pop = interpolate(s, [t0, t0 + 0.12, t0 + 0.45], [1.3, 1.3, 1], clamp);
  const col = cur.includes('INVEST') || cur.endsWith('$0') && s > 100 ? '#9fe8b4' : cur.endsWith('$0') ? '#9a96a0' : '#ff9a8a';
  return <div style={{position: 'absolute', left: 54, top: 40, fontFamily: HAND, fontSize: 40, color: col, transform: `scale(${pop})`, transformOrigin: 'left center'}}>{cur}</div>; };

/** keyed camera inside a segment */
const SegK: React.FC<{a: number; b: number; keys: [number, number, number, number][]; children: React.ReactNode; blur?: boolean}> = ({a, b, keys, children, blur}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = interpolate(s, [a, a + 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  const ts = keys.map((k) => k[0]); const g = (i: number) => interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  const x = g(1) + Math.sin(s * 0.6) * 5, y = g(2) + Math.cos(s * 0.45) * 3, z = g(3);
  let bl = 0; if (blur) for (let i = 1; i < keys.length; i++) if (s > keys[i - 1][0] && s < keys[i][0] && keys[i][0] - keys[i - 1][0] < 0.8) bl = 6 * Math.sin(((s - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])) * Math.PI);
  return <AbsoluteFill style={{opacity: o, filter: bl ? `blur(${bl}px)` : undefined}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };

export const Beanie: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => <g transform={`translate(${x},${y}) rotate(${tilt}) scale(${s})`}>
  <path d="M-58,-252 Q-60,-318 0,-322 Q60,-318 58,-252 Z" fill="#3a6ac8" stroke={INK} strokeWidth={4} /><rect x={-62} y={-262} width={124} height={22} rx={8} fill="#2a4a98" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-326} r={14} fill="#f2efe8" stroke={INK} strokeWidth={3} /></g>;
export const Box: React.FC<{x: number; y: number; s?: number; label?: string}> = ({x, y, s = 1, label = 'KICKS'}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-80} y={-70} width={160} height={70} rx={4} fill="#e8833a" stroke={INK} strokeWidth={4} /><rect x={-86} y={-84} width={172} height={20} rx={3} fill="#f39a52" stroke={INK} strokeWidth={4} />
  <text x={0} y={-22} textAnchor="middle" fontFamily={HAND} fontSize={28} fill={INK}>{label}</text></g>;
export const Receipt: React.FC<{x: number; y: number; amt: string; len?: number; r?: number}> = ({x, y, amt, len = 120, r = 0}) => <g transform={`translate(${x},${y}) rotate(${r})`}>
  <path d={`M-50,0 L50,0 L50,${len} l-10,8 l-10,-8 l-10,8 l-10,-8 l-10,8 l-10,-8 l-10,8 l-10,-8 l-10,8 l-10,-8 Z`} fill="#f4f1e8" stroke={INK} strokeWidth={3} />
  {[18, 34, 50].map((yy) => <path key={yy} d={`M-36,${yy} L${10 + (yy % 3) * 6},${yy}`} stroke="#9a948a" strokeWidth={3} />)}
  <text x={0} y={len - 14} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#c22a2a">{amt}</text></g>;
export const Car: React.FC<{x: number; y: number; s?: number; shine?: number}> = ({x, y, s = 1, shine = 1}) => { const {s: sec} = useSec();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={260} ry={18} fill="#000" opacity={0.4} />
    <path d="M-250,-40 Q-250,-90 -200,-96 L-120,-100 L-60,-170 L110,-170 L180,-100 L230,-92 Q262,-86 260,-40 L260,-20 L-250,-20 Z" fill="#d8262e" stroke={INK} strokeWidth={5} />
    <path d="M-44,-156 L100,-156 L156,-104 L-96,-104 Z" fill="#9ad0ff" stroke={INK} strokeWidth={4} opacity={0.9} /><path d="M30,-156 L30,-104" stroke={INK} strokeWidth={4} />
    <path d={`M${-180 + ((sec * 220) % 600)},-90 l40,0`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6 * shine} />
    {[-150, 160].map((wx) => <g key={wx}><circle cx={wx} cy={-20} r={44} fill="#141418" stroke={INK} strokeWidth={4} /><circle cx={wx} cy={-20} r={18} fill="#9a9aa6" /></g>)}
    <rect x={236} y={-74} width={24} height={14} rx={4} fill="#ffe08a" /></g>; };
export const Bench: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}>
  <rect x={-330} y={-150} width={660} height={22} rx={6} fill="#7a4a2a" stroke={INK} strokeWidth={4} /><rect x={-330} y={-118} width={660} height={22} rx={6} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
  <rect x={-330} y={-80} width={660} height={22} rx={6} fill="#8a5a32" stroke={INK} strokeWidth={4} /><path d="M-290,-60 L-300,0 M290,-60 L300,0 M-290,-60 L-280,0 M290,-60 L280,0" stroke="#2a2a30" strokeWidth={10} /></g>;
export const BigPhone: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode; flipX?: number}> = ({x, y, s = 1, r = 0, children, flipX = 1}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * flipX},${s})`}><ellipse rx={280} ry={350} fill={F2} opacity={0.06} /><rect x={-160} y={-300} width={320} height={600} rx={44} fill="#141418" stroke={INK} strokeWidth={8} /><rect x={-140} y={-270} width={280} height={540} rx={22} fill="#1d1a24" />{children}</g>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const fe = V.feed[f] ?? 0; const yo = V.you[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  let hb = 0; for (const b of BEATS) if (s >= b && s < b + 0.45) hb = Math.max(hb, 1 - (s - b) / 0.45);
  const flash = interpolate(s, [23.2, 23.25, 23.7], [0, 0.9, 0], clamp) + interpolate(s, [32.4, 32.45, 32.9], [0, 0.8, 0], clamp) + interpolate(s, [44, 44.05, 44.5], [0, 0.8, 0], clamp) + interpolate(s, [79.8, 80.1, 80.8], [0, 1, 0], clamp);
  const lie = s < 11.6; const sq1 = spring(s, [11.6, 15]); const rise = interpolate(s, [5.4, 6.9, 7.4], [0, 1.04, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
   <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 1 – the scroll (0–17) */}
    <SegK a={0} b={17} keys={[[0, 560, 650, 1.9], [6.5, 900, 560, 1.0], [11, 960, 560, 1.0], [15, 900, 600, 1.25], [17, 880, 600, 1.3]]}>
      <Room tone="night" window={false} /><Motes n={30} color={COLD} o={0.25} speed={6} />
      <g transform={`translate(0,${(1 - rise) * 700})`}><Feed x={1360} y={860} s={0.95} talk={fe} eyes={prog(s, 7.1, 0.4)} likes={Math.round(interpolate(s, [7, 17], [12403, 98211]))} reach={prog(s, 14.6, 0.4)} /></g>
      <Bed x={860} y={860} w={820} />
      {lie ? <><Egg x={lieX(860, 820)} y={776} tilt={-90} body={false} mood="tired" lookY={-1} lookX={1} /><Blanket x={860} y={860} w={820} />
        <g transform={`translate(560,${640 + Math.sin(s * 2) * 4}) rotate(-12) scale(0.5)`}><rect x={-60} y={-110} width={120} height={220} rx={18} fill="#16161a" stroke={INK} strokeWidth={6} /><rect x={-50} y={-96} width={100} height={192} rx={8} fill="url(#feedG)" opacity={0.85} /></g>
        <ellipse cx={560} cy={700} rx={140} ry={110} fill={F2} opacity={0.08 + 0.03 * Math.sin(s * 9)} /></>
        : <Squash x={640} y={800} amt={sq1}><Egg x={640} y={800} sit pose="phone" mood={s > 15 ? 'shock' : 'worried'} talk={yo} lookX={1} sweat={s > 15} prop={<rect x={-14} y={-40} width={28} height={50} rx={5} fill="#141418" />} /></Squash>}
      {([[1.8, 'beach', 360, 330, -8, 4210], [3.2, 'car', 780, 250, 6, 18332], [4.6, 'party', 1030, 440, -4, 9870]] as [number, any, number, number, number, number][]).map(([t, k, px, py, r, lk]) => {
        const p = prog(s, t, 1.1); if (p <= 0) return null; return <g key={k}><Post x={560 + (px - 560) * p} y={640 + (py - 640) * p} s={0.25 + 0.45 * p} kind={k} likes={Math.round(lk * p)} r={r * p} o={fade(s, t, 16.5, 0.4)} /><Hearts x={px} y={py - 60} t={t + 1} n={6} /></g>; })}
    </SegK>
    <Say t={0.6} t2={6.6} txt="Every night, he watched other people live." y={90} />
    <Whis t={7.6} t2={9.6} txt="look at them." x={1360} y={40} />
    <Whis t={9.8} t2={12.2} txt="they have more." x={1300} y={100} size={74} />
    <Say t={12.4} t2={14.8} txt="I'm doing fine... right?" y={880} size={44} color="#cfcbd6" />
    <Whis t={15} t2={17} txt="you're behind." x={1150} y={40} size={92} rot={-5} />
    {/* 2 – sneakers (17–29) */}
    <SegK a={17} b={29} keys={[[17, 960, 560, 1.15], [21, 900, 560, 1.0], [25, 1050, 560, 1.12], [29, 1100, 580, 1.2]]}>
      <Room tone="blue" window={false} /><Motes n={24} color={F1} o={0.2} />
      <Feed x={380} y={860} s={0.72} talk={fe} mood="sly" reach={prog(s, 19.4, 0.4) * (1 - prog(s, 22, 0.4))} likes={Math.round(interpolate(s, [17, 29], [98211, 99104]))} />
      <BigPhone x={820} y={480} s={0.78} r={-4}><Post x={0} y={-40} s={0.95} kind="shoes" likes={2051} /><rect x={-100} y={150} width={200} height={70} rx={35} fill={s > 21 ? GREEN : F2} transform={`scale(${1 + spring(s, [21]) * 0.15})`} /><text x={0} y={198} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#fff">{s > 21 ? 'PAID ✓' : 'BUY $180'}</text></BigPhone>
      {s > 21.2 && <Box x={1180} y={860 - Math.max(0, (1 - prog(s, 21.2, 0.45, (u) => u * u)) * 700) - Math.abs(spring(s, [21.65], 18, 9)) * 40} />}
      <Squash x={1360} y={860} amt={spring(s, [21, 23.2, 26.2], 20, 6) * (s > 26 ? -1.4 : 1)}><Egg x={1360} y={860} pose={s < 21 ? 'point' : s < 26 ? 'wave' : 'down'} mood={s < 21 ? 'neutral' : s < 26.2 ? 'happy' : 'sad'} lookX={-1} tilt={s > 26.2 ? -3 : 0} /></Squash>
      {s > 23.4 && <Post x={1700} y={330} s={0.55} kind="shoes" likes={Math.round(interpolate(s, [23.6, 25], [0, 3], clamp))} r={5} o={fade(s, 23.4, 29)} />}
    </SegK>
    <Whis t={19.6} t2={22.4} txt="treat yourself." x={420} y={140} />
    <Whis t={25.4} t2={28.6} txt="only three likes?" x={1300} y={150} size={74} />
    {/* 3 – brunch (29–40) */}
    <SegK a={29} b={40} keys={[[29, 960, 540, 1.05], [33, 900, 520, 1.18], [36, 1060, 560, 1.0], [40, 1100, 560, 1.06]]}>
      <Room tone="warm" window lamp={1} /><Motes n={20} color={WARM} o={0.25} />
      <Feed x={1640} y={860} s={0.62} talk={fe} mood="hungry" eyes={1} />
      <rect x={560} y={700} width={560} height={20} rx={6} fill="#6a4a32" stroke={INK} strokeWidth={4} /><path d="M600,720 L600,860 M1080,720 L1080,860" stroke="#4a3424" strokeWidth={12} />
      <ellipse cx={840} cy={690} rx={110} ry={20} fill="#fff" stroke={INK} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={840} cy={680 - i * 16} rx={70} ry={13} fill="#d8954a" stroke={INK} strokeWidth={3} />)}
      {s < 34.5 && [0, 1, 2].map((i) => <path key={i} d={`M${810 + i * 30},${610 - ((s * 40 + i * 20) % 60)} q10,-15 0,-30`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.4} />)}
      {s < 34 ? <><rect x={420} y={760} width={150} height={20} fill="#5a3a24" stroke={INK} strokeWidth={3} /><path d="M430,780 L430,860 M560,780 L560,860" stroke="#4a3424" strokeWidth={10} />
        <Squash x={495} y={760} amt={spring(s, [30.2, 32.4], 20, 6)}><Egg x={495} y={760} pose="reach" mood="happy" lookX={1} lookY={1} prop={<rect x={-14} y={-24} width={28} height={50} rx={5} fill="#141418" />} /></Squash></>
        : <Egg x={1200} y={860} pose="cup" mood="sad" lookX={-1} lookY={1} />}
      {s > 32.6 && <><Post x={1220} y={300} s={0.5} kind="food" likes={Math.round(interpolate(s, [32.8, 34], [0, 11], clamp))} r={-5} o={fade(s, 32.6, 36)} /><Hearts x={1220} y={250} t={33} n={4} /></>}
      {[[34, '$64', 0], [35.2, '$58', 1], [36.4, '$71', 2], [37.4, '$49', 3], [38.2, '$83', 4]].map(([t, a, i]) => { const p = prog(s, t as number, 0.35); if (p <= 0) return null;
        return <Receipt key={i as number} x={1380 + (i as number) * 38} y={420 - (1 - p) * 500 + (i as number) * 10} amt={a as string} r={-12 + (i as number) * 7} />; })}
    </SegK>
    <Whis t={31.2} t2={33.6} txt="post it." x={1560} y={380} size={84} />
    {/* 4 – the trip (40–52) */}
    <SegK a={40} b={52} keys={[[40, 960, 560, 1.15], [45.5, 960, 560, 1.12], [48, 960, 520, 0.62], [52, 960, 520, 0.6]]}>
      <rect x={-1200} y={-800} width={4320} height={2600} fill="#141216" />
      <g><rect x={260} y={120} width={1400} height={760} fill="#ff9e6a" /><circle cx={1180} cy={520} r={130} fill="#ffe08a" /><rect x={260} y={560} width={1400} height={320} fill="#2f6ab8" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${300 + i * 280 + (s * 30) % 280},${620 + i * 40} l90,0`} stroke="#fff" strokeWidth={5} opacity={0.45} />)}
        <rect x={260} y={820} width={1400} height={60} fill="#f2d29a" /><rect x={246} y={106} width={1428} height={788} fill="none" stroke="#e8e2d4" strokeWidth={28} /></g>
      <Squash x={760} y={860} amt={spring(s, [44], 20, 6)}><Egg x={760} y={860} pose={s < 44 ? 'down' : 'wave'} mood="happy" lookX={1} /></Squash>
      <g transform="translate(760,610)"><rect x={-46} y={-14} width={40} height={22} rx={8} fill="#111" /><rect x={6} y={-14} width={40} height={22} rx={8} fill="#111" /><path d="M-6,-6 L6,-6" stroke="#111" strokeWidth={4} /></g>
      <Feed x={1460} y={860} s={0.6} talk={fe} likes={Math.round(interpolate(s, [40, 52], [99104, 104500]))} />
      {s > 46.4 && <g><rect x={860} y={930} width={200} height={110} rx={14} fill="#2a2a32" stroke={INK} strokeWidth={5} /><rect x={890} y={950} width={140} height={20} fill="#0a0a0c" />
        <Receipt x={960} y={1040} amt="$1,900" len={40 + prog(s, 46.6, 3.5, (u) => u) * 520} /></g>}
    </SegK>
    <Whis t={42.4} t2={45.4} txt="everyone's going." x={1400} y={110} />
    {/* 5 – the car (52–63) */}
    <SegK a={52} b={63} keys={[[52, 960, 560, 0.95], [57, 1060, 560, 1.08], [59, 1060, 520, 1.0], [63, 1000, 520, 1.04]]}>
      <rect x={-600} y={-400} width={3120} height={1260} fill="#2a2234" /><rect x={-600} y={500} width={3120} height={360} fill="#1e1a26" />
      <g>{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={r + '' + c} x={150 + c * 110} y={340 + r * 140} width={70} height={90} fill={(r + c) % 2 ? '#ffd28a' : '#3a3448'} opacity={0.9} />))}<rect x={120} y={300} width={360} height={560} fill="none" stroke="#4a4458" strokeWidth={8} /></g>
      <rect x={-600} y={860} width={3120} height={600} fill="#121214" />
      <Car x={1000} y={860} />
      <Squash x={1330} y={860} amt={spring(s, [53, 59], 20, 6)}><Egg x={1330} y={860} pose={s < 59 ? 'chin' : 'up'} mood={s < 59 ? 'smile' : 'shock'} lookX={-1} sweat={s > 59} /></Squash>
      <Feed x={1660} y={860} s={0.62} talk={fe} mood="sly" />
      {[[58.8, 'Payment due $489'], [59.6, 'Payment due $489'], [60.4, 'Insurance $230'], [61.2, 'Payment due $489']].map(([t, txt], i) => { const p = prog(s, t as number, 0.3); if (p <= 0) return null;
        return <g key={i} transform={`translate(${780 + i * 90},${360 - i * 70}) scale(${0.6 + 0.4 * p + spring(s, [t as number], 26, 9) * 0.1})`} opacity={p}><rect x={-170} y={-32} width={340} height={64} rx={16} fill="#2b2a31" stroke={F2} strokeWidth={3} /><text x={0} y={12} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#f2efe8">{txt}</text></g>; })}
    </SegK>
    <Whis t={54.4} t2={57.6} txt="now they'll respect you." x={1500} y={120} size={64} />
    {/* 6 – 3 a.m. (63–77) */}
    <SegK a={63} b={77} keys={[[63, 860, 640, 1.25], [70, 960, 560, 1.0], [77, 900, 600, 1.12]]}>
      <Room tone="night" /><Bed x={860} y={860} w={820} /><Egg x={lieX(860, 820)} y={776} tilt={-90} body={false} mood="worried" lookY={-1} lookX={1} /><Blanket x={860} y={860} w={820} />
      <Clock x={330} y={770} s={0.55} txt="3:00" />
      <g transform={`translate(${1000},${700 - Math.sin(s) * 6}) rotate(-6)`}><rect x={-150} y={-70} width={300} height={140} rx={8} fill="#f4f1e8" stroke={INK} strokeWidth={4} /><text x={0} y={-12} textAnchor="middle" fontFamily={HAND} fontSize={32} fill={INK}>MINIMUM DUE</text><text x={0} y={42} textAnchor="middle" fontFamily={HAND} fontSize={50} fill="#c22a2a">$240</text></g>
      <Feed x={1420} y={880} s={interpolate(s, [63, 74], [0.9, 1.45], clamp)} talk={fe} mood="hungry" reach={prog(s, 69.6, 1)} likes={Math.round(interpolate(s, [63, 77], [104500, 131902]))} />
    </SegK>
    {s > 63 && s < 77.4 && <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 70% 65% at 50% 50%, rgba(0,0,0,0) 50%, rgba(70,0,20,1) 100%)', opacity: (0.3 + hb * 0.45) * fade(s, 63, 77.4, 0.8)}} />}
    <Say t={64} t2={69.6} txt="The likes lasted a day. The payments lasted years." y={80} size={52} />
    <Whis t={70} t2={72.2} txt="keep up." x={720} y={220} size={84} />
    <Whis t={72.4} t2={76.6} txt="don't let them see." x={700} y={300} size={70} rot={-2} />
    {/* 7 – the dive (77–93) */}
    <SegK a={77} b={80.6} keys={[[77, 960, 540, 0.8], [80.4, 960, 500, 4.2]]}>
      <rect x={-600} y={-400} width={3120} height={1860} fill="#0c0c0e" /><BigPhone x={960} y={540} s={0.8}><Post x={0} y={-20} s={1} kind="beach" likes={4210} /></BigPhone>
    </SegK>
    <SegK a={80.4} b={85.6} keys={[[80.4, 960, 560, 1.4], [85.6, 960, 560, 1.15]]}>
      <Room tone="blue" /><Bed x={860} y={860} w={820} /><g><Egg x={lieX(860, 820)} y={776} tilt={-90} body={false} look="friend" mood="worried" lookY={-1} lookX={1} /><Beanie x={lieX(860, 820)} y={776} tilt={-90} /></g><Blanket x={860} y={860} w={820} />
      <ellipse cx={560} cy={700} rx={120} ry={90} fill={F2} opacity={0.1} /><Feed x={1300} y={880} s={0.8} talk={0.3 + 0.3 * Math.abs(Math.sin(s * 7))} mood="sly" />
    </SegK>
    <Whis t={81.6} t2={85.2} txt="you're behind." x={1000} y={330} size={60} />
    <SegK a={85.6} b={93.2} keys={[[85.6, 960, 520, 1.5], [93.2, 960, 520, 0.95]]}>
      <rect x={-600} y={-400} width={3120} height={1860} fill="#14121a" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 9) * 300} r={1.5} fill="#fff" opacity={0.5} />)}
      <rect x={460} y={140} width={1000} height={760} fill="#24212c" stroke={INK} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => { const c = i % 4, r = Math.floor(i / 4); const wx = 540 + c * 230, wy = 200 + r * 230;
        return <g key={i}><rect x={wx} y={wy} width={160} height={170} fill="#0d0c12" stroke="#3a3648" strokeWidth={6} />
          <ellipse cx={wx + 80} cy={wy + 110} rx={70} ry={50} fill={F2} opacity={0.12 + 0.06 * Math.sin(s * 3 + i)} />
          <g transform={`translate(${wx + 62},${wy + 168}) scale(0.32)`}><Egg x={0} y={0} sit mood="worried" pose="phone" look={i % 3 ? 'friend' : 'you'} /></g>
          <g transform={`translate(${wx + 130},${wy + 70})`} opacity={0.8 + 0.2 * Math.sin(s * 4 + i)}><path d="M-12,0 L-2,-3 M2,-3 L12,0" stroke={F1} strokeWidth={4} /></g></g>; })}
      <rect x={-600} y={900} width={3120} height={600} fill="#0c0b10" />
    </SegK>
    <Say t={78} t2={84.8} txt="But behind every perfect post..." y={930} />
    <Say t={86} t2={92.6} txt="someone else was lying awake. Comparing too." y={940} />
    {/* 8 – the flip (93–106) */}
    <SegK a={93.2} b={103.2} keys={[[93.2, 760, 600, 1.35], [96.5, 900, 560, 1.05], [99.5, 820, 600, 1.2], [103.2, 840, 580, 1.15]]}>
      <Room tone="night" /><Motes n={30} color={s > 100 ? GREEN : F2} o={0.25} />
      <Feed x={1320} y={860} s={interpolate(s, [99.6, 101.4], [1.05, 0.3], clamp)} talk={fe} mood={s > 96 ? 'scared' : 'sly'} glitch={s > 95.8 && s < 101.5 ? 1 : 0} eyes={interpolate(s, [100.5, 101.6], [1, 0.25], clamp)} />
      <Bed x={860} y={860} w={820} /><rect x={240} y={700} width={140} height={160} fill="#2a2a30" stroke={INK} strokeWidth={4} />
      {s < 101.6 ? <Squash x={640} y={800} amt={spring(s, [93.4, 99.5], 20, 6)}><Egg x={640} y={800} sit pose={s < 99.3 ? 'reach' : 'down'} mood={s < 96 ? 'worried' : s < 99 ? 'neutral' : 'determined'} lookX={1} lookY={-0.4} band={s > 101.4 ? GREEN : undefined} /></Squash>
        : <Squash x={620} y={860} amt={spring(s, [101.6], 18, 5) * -1.2}><Egg x={620} y={860} pose="fist" mood="determined" band={GREEN} lookX={1} /></Squash>}
      {s < 99.6 ? <g transform={`translate(${760 - prog(s, 99, 0.5) * 450},${560 + prog(s, 99, 0.5) * 120})`}><g transform={`scale(${s < 93.8 ? 1 : Math.cos(Math.min(1, (s - 93.8) / 0.5) * Math.PI)},1)`}><rect x={-60} y={-100} width={120} height={200} rx={16} fill="#141418" stroke={INK} strokeWidth={5} />
        {s < 94.05 ? <rect x={-50} y={-88} width={100} height={176} rx={8} fill="url(#feedG)" opacity={0.85} /> : <g><rect x={-50} y={-88} width={100} height={176} rx={8} fill="#2b2a31" /><ellipse cx={0} cy={-6} rx={30} ry={40} fill={PAPER} stroke={INK} strokeWidth={3} /><path d="M-10,-14 L-10,-8 M10,-14 L10,-8" stroke={INK} strokeWidth={4} strokeLinecap="round" /><path d="M-9,10 Q0,16 9,10" stroke={INK} strokeWidth={3} fill="none" /></g>}</g></g>
        : <rect x={250} y={686} width={110} height={16} rx={5} fill="#141418" />}
      {s > 101.4 && s < 103 && Array.from({length: 14}, (_, i) => { const p = (s - 101.4) / 1.6; const a = rnd(i) * 6.28; return <circle key={i} cx={620 + Math.cos(a) * (60 + p * 200)} cy={620 + Math.sin(a) * (60 + p * 160)} r={5 * (1 - p)} fill={GREEN} />; })}
    </SegK>
    <Say t={93} t2={95.6} txt="So he flipped the camera." y={90} />
    <Whis t={96} t2={99.4} txt="wait... look at them!" x={1320} y={140} size={70} rot={3} />
    <Card a={103.2} b={106.6} word="DAY 1." />
    {/* 9 – montage (106.6–125.5) */}
    <SegK a={106.6} b={110.6} keys={[[106.6, 1060, 540, 1.1], [110.6, 960, 540, 1.0]]}>
      <Room tone="blue" window={false} /><rect x={1000} y={640} width={600} height={220} fill="#3a3a44" stroke={INK} strokeWidth={5} /><text x={1300} y={720} textAnchor="middle" fontFamily={HAND} fontSize={56} fill="#e9e6f0">RETURNS</text>
      <Box x={interpolate(s, [107.4, 108.6], [760, 1240], {...clamp, easing: smooth})} y={640} />
      <Squash x={600} y={860} amt={spring(s, [107.4], 20, 6)}><Egg x={600} y={860} pose={s < 108.6 ? 'reach' : 'down'} band={GREEN} mood="smile" lookX={1} /></Squash>
      {s > 108.8 && <text x={1300} y={560 - prog(s, 108.8, 1) * 40} textAnchor="middle" fontFamily={HAND} fontSize={54} fill={GREEN} opacity={fade(s, 108.8, 110.6)}>+$180 back</text>}
    </SegK>
    <SegK a={110.6} b={114.6} keys={[[110.6, 960, 560, 1.0], [114.6, 1000, 560, 1.05]]}>
      <rect x={-600} y={-400} width={3120} height={1260} fill="#3a2a3a" /><rect x={-600} y={860} width={3120} height={600} fill="#141216" />
      <Car x={interpolate(s, [111.6, 114.4], [900, 2400], {...clamp, easing: (u) => u * u})} y={860} s={0.9} />
      <Egg x={420} y={860} pose={Math.sin(s * 8) > 0 ? 'wave' : 'point'} band={GREEN} mood="smile" lookX={1} />
      <g transform="translate(250,860)"><path d="M0,0 L0,-300" stroke="#6a6a74" strokeWidth={8} /><rect x={-50} y={-340} width={100} height={60} rx={10} fill="#3a6ac8" /><text x={0} y={-298} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#fff">BUS</text></g>
      {s > 112.4 && <text x={1200} y={400} textAnchor="middle" fontFamily={HAND} fontSize={56} fill={GREEN} opacity={fade(s, 112.4, 114.6)}>−$489 a month</text>}
    </SegK>
    <SegK a={114.6} b={118.6} keys={[[114.6, 900, 560, 1.1], [118.6, 900, 540, 1.0]]}>
      <Room tone="warm" lamp={1} /><rect x={500} y={700} width={800} height={160} fill="#5a4a3a" stroke={INK} strokeWidth={5} /><rect x={640} y={680} width={200} height={20} rx={8} fill="#2a2a30" />
      {(() => { const p = ((s - 115.2) % 1.4) / 1.4; const up = s > 115.2 ? Math.sin(p * Math.PI) * 220 : 0; return <ellipse cx={740} cy={672 - up} rx={60} ry={12} fill="#d8954a" stroke={INK} strokeWidth={3} transform={`rotate(${p * 360},740,${672 - up})`} />; })()}
      <Egg x={980} y={860} pose="hold" band={GREEN} mood="happy" lookX={-1} />
      {s > 115.6 && <text x={1300} y={420} textAnchor="middle" fontFamily={HAND} fontSize={54} fill={GREEN} opacity={fade(s, 115.6, 118.6)}>brunch at home: $4</text>}
    </SegK>
    {s > 118.6 && s < 122.6 && <AbsoluteFill style={{background: '#0c0c0e', opacity: fade(s, 118.6, 122.6, 0.3)}}><svg width={1920} height={1080}><BigPhone x={960} y={560} s={0.9}>
      <text x={0} y={-190} textAnchor="middle" fontFamily={HAND} fontSize={38} fill="#e9e6f0">AUTO-INVEST</text><text x={0} y={-130} textAnchor="middle" fontFamily={HAND} fontSize={52} fill={GREEN}>$300 / month</text>
      <rect x={-70} y={-100} width={140} height={70} rx={35} fill={s > 119.5 ? GREEN : '#6a6a76'} /><circle cx={s > 119.5 ? 35 : -35} cy={-65} r={28} fill="#fff" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(0,${20 + i * 80})`}><rect x={-120} y={-28} width={240} height={56} rx={14} fill={s > 120.3 + i * 0.6 ? '#2b2a31' : F2} /><text x={0} y={10} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#fff">{s > 120.3 + i * 0.6 ? 'unfollowed' : 'UNFOLLOW'}</text></g>)}
    </BigPhone></svg></AbsoluteFill>}
    {s > 122.6 && s < 125.6 && <AbsoluteFill style={{background: '#121214', opacity: fade(s, 122.6, 125.6, 0.3), alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'relative', width: 640, height: 400, borderRadius: 30, background: 'linear-gradient(135deg,#3a3a48,#22222c)', border: '6px solid #0a0a0c'}}><div style={{position: 'absolute', left: 50, top: 60, fontFamily: HAND, fontSize: 48, color: '#cfcbd6'}}>CARD BALANCE</div><div style={{position: 'absolute', left: 50, top: 140, fontFamily: HAND, fontSize: 110, color: '#9fe8b4'}}>$0</div>
        {s > 123 && <div style={{position: 'absolute', left: 230, top: 110, fontFamily: HAND, fontSize: 120, color: GREEN, border: `10px solid ${GREEN}`, borderRadius: 18, padding: '0 24px', transform: `rotate(-12deg) scale(${interpolate(s, [123, 123.15, 123.35], [2.4, 0.92, 1], clamp)})`, opacity: prog(s, 123, 0.1)}}>PAID OFF</div>}</div></AbsoluteFill>}
    {/* 10 – compare to last year (125.6–137.6) */}
    <Seg a={125.6} b={137.6} cam={[960, 560, 1.05, 960, 540, 1.0]}>
      <rect x={-600} y={-400} width={3120} height={1860} fill="#141317" /><rect x={-600} y={860} width={3120} height={600} fill="#0e0d10" />
      <path d="M960,160 L960,860" stroke="#4a4652" strokeWidth={4} strokeDasharray="14 14" />
      <g opacity={0.65}><Egg x={600} y={860} mood="tired" pose="phone" lookX={0} prop={<rect x={-14} y={-24} width={28} height={50} rx={5} fill="#141418" />} /></g>
      <Squash x={1320} y={860} amt={spring(s, [131], 18, 6)}><Egg x={1320} y={860} mood={s > 131 ? 'smile' : 'neutral'} pose={s > 131 ? 'wave' : 'down'} band={GREEN} lookX={-1} /></Squash>
    </Seg>
    {s > 125.6 && s < 137.6 && <AbsoluteFill style={{opacity: fade(s, 125.6, 137.6)}}>
      {[[600, 'LAST YEAR', '#9a96a0'], [1320, 'NOW', GREEN]].map(([x, t, c]) => <div key={t as string} style={{position: 'absolute', left: (x as number) - 300, width: 600, top: 880, textAlign: 'center', fontFamily: HAND, fontSize: 56, color: c as string}}>{t}</div>)}
      {[[600, '−$9,600 card', '#e8807a', 0], [600, '$0 saved', '#9a96a0', 1], [1320, '$0 card', GREEN, 2], [1320, '+$3,600 saved', GREEN, 3]].map(([x, t, c, i]) => <div key={i as number} style={{position: 'absolute', left: (x as number) - 300, width: 600, top: 960 + ((i as number) % 2) * 50, textAlign: 'center', fontFamily: HAND, fontSize: 40, color: c as string, opacity: prog(s, 128 + (i as number) * 0.4, 0.4)}}>{t}</div>)}
    </AbsoluteFill>}
    <Say t={126} t2={130.2} txt="And compared himself to only one person." y={70} />
    <Say t={130.4} t2={137.2} txt="Who he was last year." y={70} size={66} bold />
    {/* 11 – the math (137.6–153) */}
    <Seg a={137.6} b={153} cam={[960, 540, 1.08, 960, 540, 1.0]}>
      <rect x={-600} y={-400} width={3120} height={1860} fill="#121418" /><Motes n={30} color={GREEN} o={0.2} />
      <g transform="translate(470,840)"><path d="M-150,-380 L-150,-20 Q-150,0 -130,0 L130,0 Q150,0 150,-20 L150,-380" fill="#ffffff10" stroke="#cfd6e0" strokeWidth={6} />
        <rect x={-144} y={-6 - prog(s, 139, 13, (u) => u) * 360} width={288} height={prog(s, 139, 13, (u) => u) * 360} fill={GREEN} opacity={0.75} />
        {Array.from({length: 30}, (_, i) => { const t = 139 + i * 0.4; const p = (s - t) / 0.5; if (p < 0 || p > 1) return null; return <g key={i} transform={`translate(${(rnd(i) - 0.5) * 160},${-560 + p * (520 - prog(s, 139, 13, (u) => u) * 360)})`}><circle r={22} fill="#ffc23d" stroke={INK} strokeWidth={3} /><text y={9} textAnchor="middle" fontFamily={HAND} fontSize={24} fill={INK}>$10</text></g>; })}</g>
      <g transform="translate(860,820)"><path d="M0,0 L900,0 M0,0 L0,-560" stroke="#6a6a76" strokeWidth={4} />
        {(() => { const p = prog(s, 141, 10, (u) => u); const pts = Array.from({length: 41}, (_, yv) => { const m = yv * 12, i = 0.08 / 12; const v = 300 * ((1 + i) ** m - 1) / i; return [yv / 40 * 900, -v / 1047302 * 540]; }).filter((q) => q[0] <= p * 900);
          return <><path d={'M' + pts.map((q) => q.join(',')).join(' L')} stroke={GREEN} strokeWidth={8} fill="none" strokeLinecap="round" />{pts.length > 0 && <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={12} fill={GREEN} />}</>; })()}
        <text x={0} y={48} fontFamily={HAND} fontSize={34} fill="#9a96a0">age 25</text><text x={900} y={48} textAnchor="end" fontFamily={HAND} fontSize={34} fill="#9a96a0">age 65</text></g>
    </Seg>
    {s > 141 && s < 153 && <div style={{position: 'absolute', right: 120, top: 210, textAlign: 'right', fontFamily: HAND, opacity: fade(s, 141, 153)}}>
      <div style={{fontSize: 110, color: GREEN, textShadow: '0 4px 14px #000'}}>${Math.round(interpolate(s, [141, 151], [0, 1047302], {...clamp, easing: (u) => u * u})).toLocaleString('en-US')}</div>
      <div style={{fontSize: 38, color: '#9a96a0', opacity: prog(s, 149, 0.6)}}>you put in $144,000</div></div>}
    <Say t={138} t2={142.4} txt="$10 a day, spent keeping up..." y={70} />
    <Say t={142.6} t2={148.4} txt="invested instead at 8%, grows to over $1,000,000 in 40 years." y={70} size={48} />
    {/* 12 – enough (153–168) */}
    <SegK a={153} b={168.4} keys={[[153, 960, 560, 1.0], [158, 1060, 600, 1.18], [168.4, 960, 560, 1.0]]}>
      <rect x={-600} y={-400} width={3120} height={1260} fill="#e08a5a" /><circle cx={1500} cy={520} r={150} fill="#ffd28a" /><rect x={-600} y={560} width={3120} height={300} fill="#9a5a4a" opacity={0.6} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 700},860)`}><rect x={-14} y={-300} width={28} height={300} fill="#4a2e22" /><circle cx={0} cy={-330} r={110} fill="#5a3a2a" /></g>)}
      <rect x={-600} y={860} width={3120} height={600} fill="#3a2a24" /><Motes n={24} color="#ffd28a" o={0.5} speed={-14} />
      <Bench x={960} y={860} />
      <Squash x={820} y={800} amt={spring(s, [158.2, 164], 16, 5)}><Egg x={820} y={800} sit mood={s > 158 ? 'happy' : 'smile'} band={GREEN} pose={s > 164 ? 'shrug' : 'down'} lookX={1} talk={yo} /></Squash>
      <g><Squash x={1060} y={800} amt={spring(s, [160, 164.4], 16, 5)}><Egg x={1060} y={800} sit look="friend" mood="happy" pose="down" lookX={-1} /></Squash><Beanie x={1060} y={800} /></g>
      {s < 160.2 && <g transform={`translate(1240,${800})`}><Feed x={0} y={0} s={0.26 * (1 - prog(s, 159.4, 0.6))} talk={fe} mood="small" /></g>}
      {s > 159.4 && s < 161.6 && Array.from({length: 26}, (_, i) => { const p = (s - 159.4) / 2.2; const a = rnd(i) * 6.28; return <circle key={i} cx={1240 + Math.cos(a) * p * 220} cy={740 + Math.sin(a) * p * 160 - p * 80} r={6 * (1 - p)} fill={[F1, F2, F3][i % 3]} opacity={1 - p} />; })}
    </SegK>
    <Whis t={155} t2={157.8} txt="they have more..." x={1240} y={440} size={42} rot={0} />
    <Say t={158} t2={160.6} txt="Good for them." y={880} size={46} color="#fff4e0" />
    <Say t={161.4} t2={167.8} txt="Maybe they had more. But he had enough." y={90} size={54} color="#fff8ee" />
    {/* 13 – end card */}
    {s > 168.2 && <AbsoluteFill style={{background: '#121214', opacity: fade(s, 168.2, A_DUR + 1, 0.5), alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center'}}><div style={{fontFamily: HAND, fontSize: 200, color: '#f2efe8', lineHeight: 1, transform: `scale(${interpolate(s, [168.2, 180], [0.96, 1.04])})`}}>COMPARE.</div>
        <svg width={640} height={30}><path d={`M10,18 Q160,6 320,16 T${10 + 620 * prog(s, 168.8, 1.2)},12`} stroke="url(#lineg)" strokeWidth={7} fill="none" strokeLinecap="round" /><defs><linearGradient id="lineg"><stop offset="0" stopColor={F1} /><stop offset="0.5" stopColor={F2} /><stop offset="1" stopColor={F3} /></linearGradient></defs></svg>
        <div style={{fontFamily: HAND, fontSize: 56, color: '#cfcbd6', opacity: prog(s, 171, 0.5)}}>Their highlight reel.</div>
        <div style={{fontFamily: HAND, fontSize: 60, color: GREEN, opacity: prog(s, 172.6, 0.5)}}>Your real life.</div>
        <div style={{fontFamily: HAND, fontSize: 26, color: '#6a6672', marginTop: 40, opacity: prog(s, 174.5, 0.5)}}>$300 a month · 8% a year average · ages 25–65 · not guaranteed · not financial advice</div></div></AbsoluteFill>}
   </AbsoluteFill>
    <Counter />
    {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
    {fe > 0.08 && rnd(Math.floor(f / 2)) > 0.6 && <AbsoluteFill style={{pointerEvents: 'none'}}><div style={{position: 'absolute', left: 0, right: 0, top: rnd(f) * 1000, height: 4 + rnd(f + 1) * 14, background: F2, opacity: 0.1 + fe * 0.12}} /></AbsoluteFill>}
    {fe > 0.02 && <AbsoluteFill style={{background: F2, mixBlendMode: 'screen', opacity: fe * 0.05, pointerEvents: 'none'}} />}
    <Grain /><Vig o={0.5} />
    <div style={{position: 'absolute', right: 34, top: 26, padding: '4px 12px', border: '3px solid rgba(255,255,255,0.55)', borderRadius: 8, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 20, color: 'rgba(255,255,255,0.7)', letterSpacing: 2}}>FINNOMICS</div>
    <Audio src={staticFile('fin24-compare/filmA_mix.wav')} />
  </AbsoluteFill>; };
