// fin25 version A – "ONE DAY." a ~3-minute animated short film: quiet narrator + Murph (storm cloud) thunder whisper + hero + Gran.
// Text on screen for every line, music-box/piano bed, SFX, premium motion (squash & stretch, springy pops, rain, lightning, keyed cameras, screen shake).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import VO from './filmA_vo.json';
import {Egg, Room, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, LED, WARM, COLD, FeedDefs, Motes, Say, Squash, spring, rnd, fade, smooth,
  Murph, Umbrella, Jar, Rain, Street, Bill, Domino, LoanSign, Kin, Phone, Car, flashAt, UMB, BOLT, prog, clamp, useSec, interpolate} from './kit';

export const A_DUR = 180;
const V = VO as {murph: number[]; you: number[]; gran: number[]};
const HITS: [number, number][] = [[34, 18], [36.8, 22], [53, 10], [59, 8], [61, 8], [63, 8], [65, 8], [67, 10], [87, 12], [141, 16], [145.2, 20], [152.2, 10], [156, 8]];
const BOLTS = [36.8, 59.2, 72.4, 91.4, 97.6, 145.2];
const BEATS = Array.from({length: 22}, (_, i) => 91 + i * 0.55);
const COUNTER: [number, string][] = [[0.5, 'PAYDAY · BALANCE $1,840'], [2.2, 'BALANCE $1,120'], [3.2, 'BALANCE $610'], [4.4, 'BALANCE $43'], [7.4, 'BALANCE $0'],
  [44, 'BALANCE $43.12'], [53, 'CARD -$1,200'], [61, 'CARD -$1,275'], [64.5, 'CARD -$1,310'], [68, 'CARD -$1,420'], [103, ''],
  [117, 'RAINY DAY $25'], [119, 'RAINY DAY $250'], [121.5, 'RAINY DAY $500'], [124, 'RAINY DAY $900'], [127, 'RAINY DAY $1,300'], [154.2, 'RAINY DAY $100'], [162, '']];
const Counter: React.FC = () => { const {s} = useSec(); let cur = '', t0 = 0; for (const [t, v] of COUNTER) if (s >= t) { cur = v; t0 = t; }
  if (!cur || (s > 25.4 && s < 43.6) || (s > 114 && s < 116.5)) return null; const pop = interpolate(s, [t0, t0 + 0.12, t0 + 0.45], [1.3, 1.3, 1], clamp);
  const col = cur.includes('RAINY') ? '#9fe8b4' : cur.includes('CARD') ? '#ff8a7a' : cur.endsWith('$0') || cur.endsWith('$43') ? '#ff8a7a' : '#f2efe8';
  return <div style={{position: 'absolute', left: 54, top: 40, fontFamily: HAND, fontSize: 40, color: col, transform: `scale(${pop})`, transformOrigin: 'left center'}}>{cur}</div>; };

const SegK: React.FC<{a: number; b: number; keys: [number, number, number, number][]; children: React.ReactNode}> = ({a, b, keys, children}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = interpolate(s, [a, a + 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  const x = g(1) + Math.sin(s * 0.6) * 5, y = g(2) + Math.cos(s * 0.45) * 3, z = g(3);
  return <AbsoluteFill style={{opacity: o}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };
const Gap: React.FC<{a: number; b: number; word: string; sub?: string}> = ({a, b, word, sub}) => <Card a={a} b={b} word={word} sub={sub} />;
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const Gran: React.FC<{x: number; y: number; talk: number; pose?: string; mood?: any; s?: number}> = ({x, y, talk, pose = 'down', mood = 'smile', s = 1}) => <g>
  <Egg x={x} y={y} s={s} look="old" talk={talk} pose={pose} mood={mood} lookX={-1} />
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={-300} rx={30} ry={22} fill="#e8e4dc" stroke={INK} strokeWidth={4} /><circle cx={-16} cy={-232} r={14} fill="none" stroke={INK} strokeWidth={3} /><circle cx={16} cy={-232} r={14} fill="none" stroke={INK} strokeWidth={3} /></g></g>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const mu = V.murph[f] ?? 0, yo = V.you[f] ?? 0, gr = V.gran[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  let hb = 0; for (const b of BEATS) if (s >= b && s < b + 0.45) hb = Math.max(hb, 1 - (s - b) / 0.45);
  const flash = flashAt(s, BOLTS);
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
   <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 1 – payday (0–8.6): balance drains, coins fly out with labels */}
    <SegK a={0} b={8.8} keys={[[0, 960, 600, 1.25], [4, 960, 560, 1.05], [8.8, 900, 560, 1.1]]}>
      <Room tone="warm" window lamp={1} /><Motes n={22} color={WARM} o={0.25} />
      <Squash x={760} y={860} amt={spring(s, [0.6, 4.2, 7.4], 20, 6)}><Egg x={760} y={860} pose={s < 4 ? 'up' : 'phone'} mood={s < 4 ? 'happy' : s < 7.4 ? 'worried' : 'sad'} lookX={1} prop={s >= 4 ? <Phone /> : undefined} /></Squash>
      {s < 1.6 && Array.from({length: 14}, (_, i) => { const p = prog(s, 0.2 + i * 0.07, 0.8); return p > 0 && p < 1 ? <Coin key={i} x={760 + (rnd(i) - 0.5) * 300} y={-40 + p * 760} /> : null; })}
      {(['RENT', 'PHONE', 'CAR', 'TAKEOUT', 'GAMES', 'TAKEOUT'] as string[]).map((lb, i) => { const t = 1.8 + i * 0.95; const p = prog(s, t, 1.3, (u) => u); if (p <= 0 || p >= 1) return null;
        const x = 800 + p * 1100, y = 560 - Math.sin(p * Math.PI) * 260 - i * 20; return <g key={i} opacity={1 - p * 0.6}><Coin x={x} y={y} r={26} /><text x={x} y={y - 40} textAnchor="middle" fontFamily={HAND} fontSize={38} fill={WARM} stroke={INK} strokeWidth={6} paintOrder="stroke">{lb}</text></g>; })}
    </SegK>
    <Say t={0.6} t2={3.9} txt="Every payday, the money came in." y={90} />
    <Say t={4.2} t2={8.4} txt="And by Friday... it was gone." y={90} />
    {/* 2 – sunny street (8.6–25.6): walking, tiny Murph follows */}
    <SegK a={8.6} b={25.6} keys={[[8.6, 960, 540, 1.0], [12, 1100, 470, 1.15], [16, 860, 600, 1.15], [20.4, 1100, 450, 1.1], [25.6, 960, 540, 1.0]]}>
      <Street tone="day" scroll={s * 120} /><Motes n={14} color="#fff" o={0.25} />
      <Murph x={1250 + Math.sin(s * 0.5) * 30} y={interpolate(s, [8.6, 24], [240, 300], clamp)} s={interpolate(s, [8.6, 20.6, 22.4], [0.32, 0.42, 0.55], clamp)} talk={mu} eyes={prog(s, 9.2, 0.5)} mood="smug" />
      <Squash x={860} y={880} amt={spring(s, [16, 20.6], 18, 6)}><Egg x={860} y={880} walk={s * 9} mood={s > 20.6 ? 'neutral' : 'happy'} talk={yo} pose={s > 16 && s < 19 ? 'shrug' : 'down'} lookX={s > 20.8 ? 1 : 0} lookY={s > 20.8 ? -0.6 : 0} /></Squash>
      {s < 16 && [0, 1, 2].map((i) => { const p = ((s * 0.7 + i / 3) % 1); return <text key={i} x={900 + p * 80} y={560 - p * 120} fontFamily={HAND} fontSize={40} fill={INK} opacity={1 - p}>♪</text>; })}
    </SegK>
    <Say t={9.6} t2={11.8} txt="sunny today..." y={130} color="#2f3646" size={52} />
    <Say t={12} t2={14.6} txt="...for now." y={190} color="#2f3646" size={60} />
    <Say t={16} t2={20} txt="Relax. Nothing bad ever happens to me." y={930} size={46} />
    <Say t={20.6} t2={24.8} txt="famous last words." y={140} color="#2f3646" size={66} />
    {/* card */}
    <Gap a={25.4} b={28.6} word="ONE DAY." />
    {/* 3 – the breakdown (28.4–43.8) */}
    <SegK a={28.4} b={43.8} keys={[[28.4, 900, 560, 1.0], [33.8, 960, 600, 1.15], [36.8, 960, 470, 0.95], [40, 1000, 560, 1.1], [43.8, 1050, 560, 1.2]]}>
      <Street tone={s > 33 ? 'grey' : 'day'} scroll={s < 34 ? s * 900 : 34 * 900 + (1 - Math.exp(-(s - 34) * 6)) * 120} />
      {s > 33 && <Rain n={60} o={prog(s, 36.8, 1.5) * 0.6} />}
      <g transform={`translate(0,${s > 34 && s < 34.5 ? Math.sin(s * 80) * 6 : 0}) rotate(${s > 34 ? Math.min(2, (s - 34) * 6) : Math.sin(s * 20) * 0.6},900,860)`}><Car x={900} y={880} />
        <circle cx={940} cy={750} r={22} fill="#f2efe8" stroke={INK} strokeWidth={3} /></g>
      {s > 34 && Array.from({length: 10}, (_, i) => { const p = ((s - 34) * 0.5 + i / 10) % 1; return <circle key={i} cx={1150 + p * 80 + Math.sin(p * 9 + i) * 20} cy={800 - p * 300} r={20 + p * 40} fill="#8a8a96" opacity={0.6 * (1 - p)} />; })}
      {s > 38.5 && <Squash x={620} y={880} amt={spring(s, [38.5, 41.6], 18, 6)}><Egg x={620} y={880} mood={s < 41.6 ? 'worried' : 'shock'} pose={s < 41.6 ? 'chin' : 'up'} talk={yo} lookX={1} sweat={s > 41.6} /></Squash>}
      <Murph x={980} y={interpolate(s, [33, 36.8], [-200, 250], {...clamp, easing: smooth})} s={interpolate(s, [33, 36.8, 37.3], [0.6, 1.3, 1.2], clamp)} talk={mu} mood="happy" rain={s > 36.8 ? 0.8 : 0} bolt={flashAt(s, [36.8])} />
      {s > 40.4 && <Bill x={1360} y={interpolate(s, [40.4, 40.9], [-200, 560], {...clamp, easing: smooth})} r={-6 + spring(s, [40.9]) * 6} t="REPAIR" amt="$1,200" s={1.1} />}
    </SegK>
    <Say t={26.0} t2={28.2} txt="Then came one day." y={720} color="#cfcbd6" />
    <Say t={37.4} t2={40.2} txt="hello again." y={100} color="#9aa8c4" size={74} />
    <Say t={44} t2={50} txt="$1,200. He had $43." y={90} size={64} />
    {/* 4 – the bank app + swipe (43.6–58) */}
    <SegK a={43.6} b={58.2} keys={[[43.6, 960, 560, 1.0], [50.4, 1000, 560, 1.05], [53, 960, 560, 1.2], [58, 960, 520, 1.0]]}>
      <Street tone="grey" /><Rain n={70} o={0.55} />
      <g transform={`translate(760,520) rotate(-4) scale(${1 + spring(s, [44]) * 0.05})`}><rect x={-170} y={-280} width={340} height={560} rx={40} fill="#141418" stroke={INK} strokeWidth={8} /><rect x={-150} y={-250} width={300} height={500} rx={20} fill="#e9eef4" />
        <text x={0} y={-170} textAnchor="middle" fontFamily={HAND} fontSize={38} fill="#5a6070">CHECKING</text><text x={0} y={-80} textAnchor="middle" fontFamily={HAND} fontSize={84} fill="#c22a2a">$43.12</text>
        <rect x={-110} y={20} width={220} height={60} rx={30} fill="#cfd6e0" /><text x={0} y={60} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#5a6070">pay $1,200?</text>
        {s > 46.4 && <text x={0} y={150} textAnchor="middle" fontFamily={HAND} fontSize={48} fill="#c22a2a" opacity={Math.sin(s * 8) > 0 ? 1 : 0.4}>DECLINED</text>}</g>
      <Murph x={1400} y={300} s={1.05} talk={mu} mood="smug" rain={0.5} />
      {s > 52.4 && <g transform={`translate(${interpolate(s, [52.4, 53], [1500, 1200], {...clamp, easing: smooth})},${700}) rotate(-10)`}><rect x={-150} y={-95} width={300} height={190} rx={22} fill="#2a3a6a" stroke={INK} strokeWidth={6} /><rect x={-110} y={-40} width={60} height={44} rx={6} fill="#e8c23a" /><text x={-110} y={70} fontFamily={HAND} fontSize={30} fill="#f2efe8">•••• 2209</text></g>}
      {s > 53 && <Kin x={1200} y={560} txt="-$1,200" t={53} size={90} color={LED} rot={-6} />}
    </SegK>
    <Say t={50.6} t2={54.6} txt="just swipe it. worry later." y={110} color="#9aa8c4" size={68} />
    {/* 5 – dominoes (58–76) */}
    <SegK a={58} b={76.2} keys={[[58, 760, 640, 1.2], [69, 1240, 640, 1.2], [70.4, 960, 520, 0.95], [76.2, 960, 520, 1.0]]}>
      <rect x={-600} y={-400} width={3120} height={1860} fill="#16181e" /><rect x={-600} y={860} width={3120} height={600} fill="#0e0f13" /><Rain n={50} o={0.35} />
      {[['LATE', 59], ['LOST SHIFT', 61], ['RENT LATE', 63], ['FEE $75', 65], ['OVERDRAFT', 67], ['PHONE OFF', 69]].map(([lb, t], i) => <Domino key={i} x={500 + i * 150} y={860} t={t as number} label={lb as string} />)}
      <Murph x={interpolate(s, [58, 69], [520, 1260], clamp)} y={330} s={1.15} talk={mu} mood="happy" rain={0.9} bills bolt={flashAt(s, [59.2, 72.4])} />
      <Squash x={1500} y={860} amt={spring(s, [69.4, 70.4], 18, 6) * -1.3}><Egg x={1500} y={860} mood="sad" pose="shrug" sweat lookX={-1} /></Squash>
    </SegK>
    <Say t={58} t2={61.4} txt="One bad day..." y={90} size={64} />
    <Say t={70.4} t2={75.8} txt="...became a bad month." y={90} size={64} />
    {/* 6 – the payday-loan sign (76–91) */}
    <SegK a={76} b={91.2} keys={[[76, 1060, 520, 1.15], [80, 1000, 520, 1.05], [84.6, 960, 540, 1.0], [91, 900, 560, 1.1]]}>
      <Street tone="night" /><Rain n={70} o={0.5} />
      <LoanSign x={1180} y={860} s={1.2} />
      <Murph x={1520} y={320} s={0.9} talk={mu} mood="smug" rain={0.3} />
      <Squash x={700} y={880} amt={spring(s, [84.6, 87.6], 18, 6)}><Egg x={s < 87.6 ? 700 : 700 - (s - 87.6) * 160} y={880} mood={s < 84.6 ? 'worried' : 'shock'} pose={s > 86.2 && s < 87.6 ? 'guard' : 'down'} lookX={s < 87.6 ? 1 : -1} walk={s > 87.6 ? s * 10 : 0} /></Squash>
    </SegK>
    <Say t={76} t2={79.2} txt="need cash fast?" y={110} color="#9aa8c4" size={66} />
    <Say t={79.6} t2={84.2} txt="only $15 for every $100." y={110} color="#9aa8c4" size={66} />
    {s > 84.6 && s < 91 && <AbsoluteFill><svg width={1920} height={1080}><Kin x={960} y={260} txt="≈ 390% a year" t={84.6} t2={91} size={130} color={LED} rot={-4} /></svg></AbsoluteFill>}
    <Say t={84.6} t2={90.8} txt="That's almost 400% a year." y={940} size={48} />
    {/* 7 – curb in the rain (91–103) */}
    <SegK a={91} b={103.4} keys={[[91, 960, 600, 1.0], [97, 900, 640, 1.25], [103.4, 880, 660, 1.35]]}>
      <Street tone="night" /><Rain n={120} o={0.8} />
      <Murph x={900} y={300} s={1.4} talk={mu} mood="happy" rain={1} bolt={flashAt(s, [91.4, 97.6])} />
      <rect x={-600} y={860} width={3120} height={20} fill="#2a2c34" />
      <Egg x={900} y={880} sit mood="sad" pose="hug" lookY={1} />
      {Array.from({length: 6}, (_, i) => { const p = ((s * 0.8 + i / 6) % 1); return <circle key={i} cx={870 + i * 12} cy={640 + p * 120} r={5} fill="#9cc8f0" opacity={1 - p} />; })}
    </SegK>
    <Say t={91} t2={94.8} txt="It wasn't the car that broke him." y={90} />
    <Say t={95.4} t2={102.8} txt="It was having nothing between him and the storm." y={90} />
    {/* 8 – Gran's kitchen (103–114.6) */}
    <SegK a={103.2} b={114.6} keys={[[103.2, 960, 560, 1.0], [107.8, 1080, 560, 1.12], [111, 960, 520, 1.0], [114.6, 1300, 470, 1.4]]}>
      <Room tone="warm" window lamp={1} /><Motes n={18} color={WARM} o={0.25} />
      <rect x={1180} y={560} width={380} height={18} fill="#6a4a32" stroke={INK} strokeWidth={4} />
      <Jar x={1300} y={556} s={0.55} lvl={0.75} />
      <Egg x={740} y={860} mood={s < 109 ? 'sad' : 'neutral'} lookX={1} pose="hug" />
      {s < 108 && Array.from({length: 5}, (_, i) => { const p = ((s * 0.6 + i / 5) % 1); return <circle key={i} cx={710 + i * 16} cy={590 + p * 200} r={5} fill="#9cc8f0" opacity={1 - p} />; })}
      <Gran x={1060} y={860} talk={gr} pose={s > 107.6 ? 'reach' : 'down'} mood="smile" />
      {s > 107.6 && <Umbrella x={980} y={720} open={prog(s, 107.8, 0.5) * (1 + spring(s, [108.3], 18, 7) * 0.1)} tilt={-18} s={1.05} />}
    </SegK>
    <Say t={104} t2={107.6} txt="Storms always come, sweetheart." y={90} />
    <Say t={107.8} t2={113.8} txt="You buy the umbrella when it's sunny." y={90} />
    {/* card */}
    <Gap a={114.2} b={116.4} word="WEEK 1." />
    {/* 9 – the jar montage (116.2–137.6) */}
    <SegK a={116.2} b={137.6} keys={[[116.2, 960, 560, 1.1], [127, 960, 540, 1.0], [129.4, 960, 500, 1.15], [137.6, 960, 520, 1.0]]}>
      {(() => { const tone = s < 121 ? 'day' : s < 124 ? 'dusk' : s < 127 ? 'grey' : 'day'; return <Street tone={tone as any} />; })()}
      {s > 124 && s < 127 && <Rain n={40} o={0.4} />}
      <Jar x={1180} y={860} s={1.2} lvl={interpolate(s, [117, 119, 121.5, 124, 127], [0.03, 0.19, 0.38, 0.69, 1], clamp)} />
      {Array.from({length: 18}, (_, i) => { const t = 117 + i * 0.55; const p = prog(s, t, 0.5, (u) => u * u); return p > 0 && p < 1 ? <Coin key={i} x={1180 + (rnd(i) - 0.5) * 60} y={300 + p * 400} /> : null; })}
      <g transform={`translate(560,520) rotate(-4)`}><rect x={-140} y={-220} width={280} height={440} rx={34} fill="#141418" stroke={INK} strokeWidth={7} /><rect x={-122} y={-196} width={244} height={392} rx={16} fill="#e9f4ec" />
        <text x={0} y={-130} textAnchor="middle" fontFamily={HAND} fontSize={32} fill="#5a6070">AUTO-TRANSFER</text><text x={0} y={-50} textAnchor="middle" fontFamily={HAND} fontSize={70} fill="#2e6b3f">$25</text>
        <text x={0} y={10} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#5a6070">every payday</text><text x={0} y={80} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#2e6b3f">→ RAINY DAY</text></g>
      <Squash x={850} y={880} amt={spring(s, [117, 121.5, 127, 129.4], 18, 6)}><Egg x={850} y={880} mood={s > 127 ? 'happy' : 'smile'} band={UMB} pose={s > 129.4 ? 'up' : s > 124 && s < 127 ? 'down' : 'hold'} lookX={1} /></Squash>
      {s > 124 && s < 127 && <Umbrella x={890} y={740} open={1} tilt={6} s={0.9} />}
      <text x={1600} y={260} textAnchor="middle" fontFamily={HAND} fontSize={64} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">WEEK {Math.round(interpolate(s, [117, 127], [1, 52], clamp))}</text>
    </SegK>
    <Say t={116.2} t2={121} txt="$25 a week. Before he could spend it." y={90} />
    {s > 129.4 && s < 137.4 && <AbsoluteFill><svg width={1920} height={1080}><Kin x={960} y={300} txt="$1,300" t={129.8} t2={137.4} size={170} color="#9fe8b4" /></svg></AbsoluteFill>}
    <Say t={129.4} t2={135} txt="One year later: $1,300." y={90} />
    {/* 10 – one day, again (137.6–162.4) */}
    <SegK a={137.6} b={162.4} keys={[[137.6, 900, 560, 1.0], [141, 960, 600, 1.15], [145.2, 960, 470, 0.95], [150.6, 860, 600, 1.2], [152.2, 960, 520, 1.0], [158.8, 1000, 460, 1.1], [162.4, 960, 520, 1.0]]}>
      <Street tone={s < 140.5 || s > 160 ? 'day' : 'grey'} scroll={s < 141 ? s * 900 : 141 * 900 + (1 - Math.exp(-(s - 141) * 6)) * 120} />
      {s > 145 && s < 160 && <Rain n={90} o={0.6} />}
      <g transform={`rotate(${s > 141 ? Math.min(2, (s - 141) * 6) : 0},900,860)`}><Car x={1150} y={880} /></g>
      {s > 141 && Array.from({length: 8}, (_, i) => { const p = ((s - 141) * 0.5 + i / 8) % 1; return <circle key={i} cx={1400 + p * 80} cy={800 - p * 300} r={20 + p * 40} fill="#8a8a96" opacity={0.6 * (1 - p)} />; })}
      <Murph x={interpolate(s, [158.8, 162.4], [960, 1700], clamp)} y={interpolate(s, [140.5, 145.2, 158.8, 162.4], [-200, 260, 260, 120], {...clamp, easing: smooth})}
        s={interpolate(s, [140.5, 145.2, 156, 160], [0.6, 1.3, 1.3, 0.4], clamp)} talk={mu} mood={s > 152.2 ? (s > 155 ? 'grumpy' : 'shock') : 'happy'} rain={s > 145.2 && s < 159 ? 0.9 : 0} bolt={flashAt(s, [145.2])} />
      <Squash x={700} y={880} amt={spring(s, [150.6, 152.2], 18, 6)}><Egg x={700} y={880} mood={s < 150.6 ? 'worried' : 'smile'} band={UMB} talk={yo} pose={s > 152.2 ? 'reach' : 'chin'} lookX={1} lookY={-0.4} /></Squash>
      {s > 152.2 && <><Umbrella x={790} y={740} open={prog(s, 152.2, 0.45) * (1 + spring(s, [152.7], 18, 7) * 0.12)} tilt={8} />
        {s > 145.2 && s < 159 && Array.from({length: 8}, (_, i) => { const p = ((s * 2 + i / 8) % 1); return <circle key={i} cx={700 + (i - 4) * 50 + (i - 4) * p * 30} cy={400 - Math.sin(p * Math.PI) * 40 + p * 60} r={5} fill="#9cc8f0" opacity={1 - p} />; })}</>}
      {s > 153.8 && <><Jar x={430} y={880} s={0.6} lvl={interpolate(s, [154, 155], [1, 0.08], clamp)} />
        <Bill x={1250} y={560} r={4} t="REPAIR" amt="$1,200" s={0.9} />{s > 155.4 && <text x={1250} y={590} textAnchor="middle" fontFamily={HAND} fontSize={110 * interpolate(s, [155.4, 155.6, 155.8], [2.2, 0.9, 1], clamp)} fill="#2e8f50" transform="rotate(-14,1250,590)">PAID</text>}</>}
    </SegK>
    <Say t={138} t2={140.8} txt="And then... one day." y={90} />
    <Say t={146.4} t2={149.4} txt="remember me?" y={100} color="#9aa8c4" size={74} />
    <Say t={150.6} t2={153.8} txt="Yeah. I was expecting you." y={930} size={46} />
    <Say t={158.8} t2={161.8} txt="...that's no fun." y={120} color="#9aa8c4" size={70} />
    {/* 11 – end card (162.2–180) */}
    <SegK a={162.2} b={180.2} keys={[[162.2, 960, 540, 1.0], [180, 960, 540, 1.06]]}>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#0d0d10" /><Motes n={26} color={UMB} o={0.25} />
      <g transform={`translate(960,880) scale(0.55)`}><Egg x={0} y={0} band={UMB} mood="smile" pose="reach" /><Umbrella x={90} y={-140} open={1} tilt={6} /></g>
      <Murph x={1340} y={560} s={0.22} mood="small" eyes={1} />
    </SegK>
    {s > 165 && <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: HAND, fontSize: 200 * interpolate(s, [165, 165.3, 165.6], [0.7, 1.05, 1], clamp), color: '#f6f2ea', opacity: fade(s, 165, 180, 0.4), letterSpacing: 6}}>ONE DAY.</div>}
    <Say t={163.6} t2={169.6} txt="It's not if the storm comes. It's when." y={130} />
    <Say t={170.4} t2={179.4} txt="Be ready." y={500} size={70} color="#9fe8b4" />
    {s > 171 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 46, textAlign: 'center', fontFamily: HAND, fontSize: 26, color: '#6a6672', opacity: fade(s, 171, 180, 0.5)}}>37% of US adults couldn't cover a $400 emergency with cash (Federal Reserve, 2026 report) · not financial advice</div>}
   </AbsoluteFill>
    <Counter />
    <AbsoluteFill style={{background: '#e8eeff', opacity: flash * 0.55, mixBlendMode: 'screen'}} />
    <AbsoluteFill style={{background: 'radial-gradient(circle, transparent 45%, rgba(40,60,120,0.7) 100%)', opacity: hb * 0.6}} />
    <Vig o={0.6} /><Grain />
    <AbsoluteFill style={{background: '#000', opacity: interpolate(s, [0, 0.4, 179.4, 180], [1, 0, 0, 1], clamp)}} />
    <Audio src={staticFile('fin25-oneday/filmA_mix.wav')} />
  </AbsoluteFill>; };
