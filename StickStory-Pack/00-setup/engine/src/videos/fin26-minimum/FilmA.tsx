// fin26 version A – "MINIMUM." a ~3-minute animated short film: quiet narrator + Min (sweet MIN DUE button villain) + hero.
// Text on screen for every line, clockwork music-box bed, SFX, premium motion (squash & stretch, springs, treadmill, ball & chain, kinetic numbers, keyed cameras).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import VO from './filmA_vo.json';
import {Egg, Room, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, LED, WARM, FeedDefs, Motes, Say, Squash, spring, rnd, fade, smooth,
  Min, Statement, Treadmill, BallChain, Plastic, Split, Desk, Lamp, Older, Page, Street, Kin, Phone, Jar, MINT, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';

export const A_DUR = 180;
const V = VO as {min: number[]; you: number[]};
const HITS: [number, number][] = [[4.7, 6], [78.8, 14], [120.4, 6], [142.6, 16]];
const BAND = '#3fbf6a';
const counter = (s: number): string => {
  if (s < 0.5 || (s > 35.8 && s < 54.8) || (s > 85.5 && s < 130) || s > 155) return '';
  if (s < 13.8) return 'BALANCE $5,000';
  if (s < 22.2) return 'BALANCE $5,000 · MIN DUE $143.33';
  if (s < 36) { const mins = ['143.33', '141.90', '140.48', '139.08', '137.69', '136.31']; const k = Math.min(5, Math.floor((s - 22.2) / 2.3)); return `MONTH ${k + 1} · MIN $${mins[k]}`; }
  if (s < 85.5) { const age = Math.round(interpolate(s, [54.8, 55, 60.6, 65.4, 78.8], [24, 25, 29, 34, 43], clamp)); const m = s < 55 ? '$143' : s < 60.6 ? '$128' : s < 65.4 ? '$79' : s < 78.8 ? '$43' : '$17'; return `AGE ${age} · MIN ${m}`; }
  const mo = Math.round(interpolate(s, [130.5, 142.4], [1, 57], clamp)); return s < 142.6 ? `MONTH ${mo} · PAYING $143.33` : 'MONTH 57 · PAID OFF';
};
const Counter: React.FC = () => { const {s} = useSec(); const cur = counter(s); if (!cur) return null;
  const col = cur.includes('PAID') ? '#9fe8b4' : cur.includes('AGE') ? '#ff8a7a' : cur.includes('PAYING') ? '#9fe8b4' : '#f2efe8';
  return <div style={{position: 'absolute', left: 54, top: 40, fontFamily: HAND, fontSize: 40, color: col}}>{cur}</div>; };
const SegK: React.FC<{a: number; b: number; keys: [number, number, number, number][]; children: React.ReactNode}> = ({a, b, keys, children}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = interpolate(s, [a, a + 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  const x = g(1) + Math.sin(s * 0.6) * 5, y = g(2) + Math.cos(s * 0.45) * 3, z = g(3);
  return <AbsoluteFill style={{opacity: o}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const MSay: React.FC<{t: number; t2: number; txt: string; y?: number; size?: number; color?: string}> = ({t, t2, txt, y = 110, size = 66, color = '#9fe8d4'}) => <Say t={t} t2={t2} txt={txt} y={y} size={size} color={color} />;
const Bg: React.FC<{c1: string; c2: string}> = ({c1, c2}) => <><defs><linearGradient id={`g${c1.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
  <rect x={-800} y={-600} width={3520} height={1500} fill={`url(#g${c1.slice(1)})`} /><rect x={-800} y={880} width={3520} height={700} fill="#0e0d12" /></>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const mi = V.min[f] ?? 0, yo = V.you[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  const ageO = interpolate(s, [58, 78.8], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
   <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 1 – the card + the friendly button (0–9) */}
    <SegK a={0} b={9.2} keys={[[0, 1000, 560, 1.3], [4.4, 1080, 540, 1.1], [9.2, 1150, 600, 1.25]]}>
      <Room tone="night" window={false} lamp={1} /><Motes n={18} color={WARM} o={0.2} /><Lamp x={1420} y={760} />
      <Desk x={1100} y={770} w={760} />
      <Statement x={1080} y={560} s={0.42} r={-4} box={0} />
      <g transform={`translate(0,${-Math.abs(spring(s, [0.6], 14, 4)) * 30})`}><Plastic x={1320} y={700} s={0.7} r={8} name="CARD" bal="$5,000" /></g>
      <Squash x={760} y={880} amt={spring(s, [0.6], 18, 6)}><Egg x={760} y={880} mood="neutral" pose="chin" lookX={1} /></Squash>
      {s > 4.6 && <Min x={1120} y={interpolate(s, [4.6, 5.0], [700, 600], {...clamp, easing: smooth})} s={0.45 * (1 + spring(s, [5.0], 20, 6) * 0.2)} talk={mi} mood="sweet" />}
    </SegK>
    <Say t={0.6} t2={4.2} txt="Five thousand dollars on one card." y={90} />
    <Say t={4.6} t2={8.8} txt="And one very friendly little button." y={90} />
    {/* 2 – Min's offer (9–21.8) */}
    <SegK a={9} b={22} keys={[[9, 1150, 560, 1.6], [13.8, 1100, 520, 1.45], [18.4, 900, 600, 1.2], [22, 960, 560, 1.1]]}>
      <Room tone="night" window={false} lamp={1} /><Motes n={18} color={WARM} o={0.2} /><Lamp x={1420} y={760} />
      <Desk x={1100} y={770} w={760} /><Statement x={1080} y={560} s={0.42} r={-4} box={0} />
      <Squash x={1120} y={600} amt={spring(s, [9.4, 13.8], 18, 6)}><Min x={1120} y={600} s={0.45} talk={mi} mood={s > 18.6 ? 'smug' : 'sweet'} amt={s > 13.8 ? '$143' : 'MIN'} /></Squash>
      <Squash x={760} y={880} amt={spring(s, [18.6], 18, 6)}><Egg x={760} y={880} mood={s > 18.6 ? 'happy' : 'neutral'} talk={yo} pose={s > 18.6 ? 'shrug' : 'chin'} lookX={1} /></Squash>
    </SegK>
    <MSay t={9.4} t2={12.6} txt="hi! I'm Min. just pay me." />
    <MSay t={13.8} t2={17.6} txt="only $143." />
    <Say t={18.6} t2={21.4} txt="That's it? Easy." y={930} size={48} />
    {/* 3 – the treadmill months (21.8–36.2) */}
    <SegK a={21.8} b={36.2} keys={[[21.8, 1000, 640, 1.3], [29, 1150, 660, 1.45], [33.4, 920, 640, 1.45], [36.2, 1000, 640, 1.3]]}>
      <Bg c1="#1d1b26" c2="#2a2636" /><Motes n={20} color={MINT} o={0.18} />
      {Array.from({length: 6}, (_, i) => <Page key={i} x={420} y={360} txt={`MO ${i + 1}`} p={prog(s, 22.2 + i * 2.3 + 2.1, 0.9, (u) => u)} i={i} />)}
      <g transform="translate(420,360)"><rect x={-60} y={-70} width={120} height={140} rx={6} fill="#f4f1e8" stroke={INK} strokeWidth={3} /><rect x={-60} y={-70} width={120} height={30} fill="#c84a3a" />
        <text x={0} y={30} textAnchor="middle" fontFamily={HAND} fontSize={38} fill={INK}>MO {Math.min(6, Math.floor((s - 22.2) / 2.3) + 1)}</text></g>
      <Treadmill x={960} y={880} run={1} />
      <Squash x={900} y={868} amt={spring(s, [33.4], 18, 6)}><Egg x={900} y={868} walk={s * 12} mood={s > 33.4 ? 'happy' : 'smile'} talk={yo} pose={s > 33.4 ? 'up' : 'down'} /></Squash>
      <Min x={1420} y={880} s={interpolate(s, [21.8, 36], [0.7, 0.55], clamp) * (1 - Math.abs(spring(s, [24.5, 26.8, 29.1, 31.4, 33.7], 16, 6)) * 0.1)} talk={mi} mood="sweet" amt={`$${Math.round([143, 142, 140, 139, 138, 136][Math.min(5, Math.max(0, Math.floor((s - 22.2) / 2.3)))])}`} />
    </SegK>
    <Say t={22.2} t2={28.4} txt="And the best part? Next month, Min got even smaller." y={90} />
    <MSay t={29} t2={32.6} txt="see? you're doing amazing." />
    <Say t={33.4} t2={36} txt="It's going down. I'm winning!" y={930} size={48} />
    <Card a={36} b={38.4} word="THE SMALL PRINT." />
    {/* 4 – reading the statement (38.4–54.8) */}
    <SegK a={38.4} b={54.8} keys={[[38.4, 960, 560, 1.0], [43.8, 1200, 560, 1.2], [45, 1250, 646, 1.45], [49.2, 1250, 646, 1.55], [54.8, 1250, 646, 1.65]]}>
      <Room tone="night" window={false} lamp={1} /><Lamp x={1500} y={760} /><Desk x={1100} y={770} w={760} />
      <Egg x={720} y={880} mood={s > 46 ? 'worried' : 'neutral'} pose="hold" lookX={1} />
      <Statement x={1250} y={520} s={0.9} r={-2} box={interpolate(s, [43, 44.6], [0, 1], clamp)} hi={s > 49.4 ? 1 : 0} />
    </SegK>
    <Say t={38.6} t2={44.4} txt="Then, one night, he read the small print." y={90} />
    <Say t={45} t2={48.8} txt="Minimum payment warning." y={90} />
    <Say t={49.4} t2={54.4} txt="If he only ever paid the minimum..." y={930} />
    {/* 5 – the time machine: 19 years on the treadmill (54.6–94.8) */}
    <SegK a={54.6} b={95} keys={[[54.6, 1000, 640, 1.35], [65.4, 1000, 620, 1.2], [73.4, 1240, 700, 1.6], [78.8, 1000, 600, 1.1], [83, 1150, 560, 1.05], [90.2, 860, 660, 1.4], [95, 900, 660, 1.35]]}>
      {(() => { const k = interpolate(s, [54.6, 66, 80], [0, 0.5, 1], clamp); const c1 = k < 0.33 ? '#2a2636' : k < 0.66 ? '#3a2433' : '#401c22'; return <Bg c1={c1} c2="#14121a" />; })()}
      <Motes n={24} color="#fff" o={0.15} speed={40} />
      {Array.from({length: 26}, (_, i) => <Page key={i} x={420} y={340} txt={`${2027 + Math.floor(i * 19 / 26)}`} p={prog(s, 55 + i * 0.95, 0.9, (u) => u)} i={i} />)}
      <Treadmill x={820} y={880} run={1.3} label="MINIMUM" />
      <Squash x={760} y={868} amt={spring(s, [90.2], 18, 6)}><Egg x={760} y={868} walk={s < 90.2 ? s * 12 : 0} mood={s > 90.2 ? 'shock' : s > 70 ? 'tired' : 'neutral'} talk={yo} pose={s > 90.2 ? 'up' : 'down'} sweat={s > 70} /></Squash>
      <Older x={760} y={868} o={ageO} />
      <BallChain x1={790} y1={860} x2={1250} y2={880 - interpolate(s, [54.6, 78.8], [110, 40], clamp)} r={interpolate(s, [54.6, 78.8], [110, 40], clamp)}
        label={s < 55 ? '$5,000' : s < 60.6 ? '$4,432' : s < 65.4 ? '$2,736' : s < 78.8 ? '$1,497' : '$0'} />
      <Min x={1250} y={880 - 2 * interpolate(s, [54.6, 78.8], [110, 40], clamp)} s={interpolate(s, [54.6, 60.6, 65.4, 73.4, 78.8], [0.6, 0.52, 0.42, 0.38, 0.3], clamp) * (1 + spring(s, [55, 60.6, 65.4, 73.4], 18, 6) * 0.12)} talk={mi} mood={s > 73.4 ? 'smug' : 'sweet'} amt={s < 55 ? '$143' : s < 60.6 ? '$128' : s < 65.4 ? '$79' : '$43'} />
      {s > 83 && <g transform={`translate(1560,${-40})`}><rect x={-110} y={0} width={220} height={interpolate(s, [83, 85], [0, 760], {...clamp, easing: smooth})} fill="#f6f3ea" stroke={INK} strokeWidth={4} />
        {Array.from({length: 18}, (_, i) => i * 40 + 40 < interpolate(s, [83, 85], [0, 760], clamp) ? <path key={i} d={`M-90,${30 + i * 40} L${40 + rnd(i) * 50},${30 + i * 40}`} stroke="#9a948a" strokeWidth={4} /> : null)}
        {s > 85 && <><text x={0} y={720} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={INK}>TOTAL</text><text x={0} y={760} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#c22a2a">$13,257</text></>}</g>}
    </SegK>
    <Say t={55} t2={59.8} txt="One year later: $128." y={90} />
    <Say t={60.6} t2={64.8} txt="Five years: $79." y={90} />
    <Say t={65.4} t2={72.6} txt="Ten years: $43. And he still owes $1,500." y={90} />
    <MSay t={73.4} t2={77.6} txt="you're my favorite customer." />
    {s > 78.8 && s < 83 && <AbsoluteFill><svg width={1920} height={1080}><Kin x={960} y={300} txt="19 YEARS." t={78.8} t2={83} size={180} color={DEBT} rot={-3} /></svg></AbsoluteFill>}
    <Say t={83} t2={89.6} txt="$13,000. For a $5,000 card." y={90} />
    <Say t={90.2} t2={94.4} txt="Nineteen... years?" y={930} size={50} />
    {/* 6 – the trick, explained (94.8–105.4) */}
    <SegK a={94.8} b={105.4} keys={[[94.8, 960, 540, 1.0], [102.6, 1080, 520, 1.1]]}>
      <Bg c1="#1d1b26" c2="#14121a" /><Motes n={16} color={MINT} o={0.15} />
      <Split x={420} y={360} total={143.33} interest={93.33} t={95.2} label="month 1: you pay $143" />
      <Split x={420} y={620} w={420} total={43.34} interest={27.95} t={97.4} label="year 10: you pay $43" />
      {s > 102.6 && <Min x={1480} y={900} s={0.8} talk={mi} mood="shh" amt="$43" />}
    </SegK>
    <Say t={95} t2={101.8} txt="The minimum shrinks, so the debt stays. That's the trick." y={90} />
    <MSay t={102.6} t2={105.2} txt="shh. don't tell anyone." y={160} />
    <Card a={105.2} b={108.2} word="ONE CHANGE." />
    {/* 7 – one tiny change (108.2–129.8) */}
    <SegK a={108.2} b={129.8} keys={[[108.2, 960, 560, 1.0], [113.6, 860, 560, 1.2], [120.4, 1150, 580, 1.15], [125.6, 960, 580, 1.1], [129.8, 1000, 560, 1.0]]}>
      <Room tone="night" window={false} lamp={1} /><Lamp x={1500} y={760} /><Desk x={1100} y={770} w={760} />
      {s > 110 && <g transform={`translate(980,${640}) rotate(${-4 + spring(s, [110.6], 16, 6) * 6}) scale(${prog(s, 110.4, 0.3)})`}><rect x={-120} y={-90} width={240} height={180} fill="#ffe680" stroke={INK} strokeWidth={4} />
        <text x={0} y={-24} textAnchor="middle" fontFamily={HAND} fontSize={56} fill={INK}>$143.33</text><text x={0} y={36} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={INK}>EVERY MONTH</text></g>}
      {s > 115 && <g transform="translate(1300,600) rotate(4)"><rect x={-110} y={-180} width={220} height={360} rx={28} fill="#141418" stroke={INK} strokeWidth={6} /><rect x={-96} y={-160} width={192} height={320} rx={14} fill="#e9f4ec" />
        <text x={0} y={-100} textAnchor="middle" fontFamily={HAND} fontSize={28} fill="#5a6070">AUTOPAY</text><text x={0} y={-30} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#2e6b3f">$143.33</text>
        <rect x={-70} y={20} width={140} height={50} rx={25} fill={s > 116.2 ? PAY : '#cfd6e0'} /><text x={0} y={54} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#fff">{s > 116.2 ? 'ON' : 'OFF'}</text></g>}
      <Squash x={760} y={880} amt={spring(s, [113.6, 125.6], 18, 6)}><Egg x={760} y={880} mood={s > 113.6 ? 'determined' : 'neutral'} band={s > 113.6 ? BAND : undefined} talk={yo} pose={s > 125.6 ? 'reach' : s > 115.8 ? 'point' : 'hold'} lookX={1} /></Squash>
      {s > 119.6 && <Min x={s < 126 ? 1100 : 1100 + (s - 126) * 900} y={s < 126 ? 760 : 760 - Math.sin(Math.min(1, (s - 126) * 1.2) * Math.PI) * 200} s={0.5} talk={mi} mood="nervous" hop={s < 126 ? Math.abs(Math.sin(s * 9)) * 30 : 0} amt="$141" />}
    </SegK>
    <Say t={108.4} t2={112.8} txt="So he made one tiny change." y={90} />
    <Say t={113.6} t2={119.6} txt="$143. Every month. No matter what." y={930} size={48} />
    <MSay t={120.4} t2={124.8} txt="no, no, no! pay less! just pay me!" />
    <Say t={125.6} t2={129.4} txt="Nope. Same number." y={930} size={50} />
    {/* 8 – 57 months (129.8–155.4) */}
    <SegK a={129.8} b={155.4} keys={[[129.8, 960, 560, 1.0], [142.6, 1200, 600, 1.15], [149.4, 960, 560, 1.0], [155.4, 960, 560, 1.05]]}>
      {(() => { const tone = s < 133 ? 'night' : s < 136 ? 'dusk' : s < 140 ? 'day' : 'day'; return <Street tone={tone as any} scroll={s * 60} />; })()}
      <Motes n={14} color="#fff" o={0.2} />
      {(() => { const k = interpolate(s, [130.5, 142.4], [0, 1], clamp); const r = 110 * (1 - k) + 20; const brk = prog(s, 142.6, 0.6);
        return <><BallChain x1={720} y1={860} x2={1300} y2={880 - r} r={r} label={s < 142.6 ? `$${Math.round(5000 * (1 - k) ** 1.3).toLocaleString('en-US')}` : '$0'} broken={brk} />
          {s < 142.6 && <Min x={1300} y={880 - 2 * r} s={0.6 * (1 - k * 0.6)} talk={mi} mood="sweet" amt={`$${Math.max(34, Math.round(134 - k * 100))}`} />}</>; })()}
      <Squash x={700} y={880} amt={spring(s, [142.6], 18, 6)}><Egg x={700} y={880} band={BAND} mood={s > 142.6 ? 'happy' : 'determined'} walk={s < 142.6 ? s * 9 : 0} pose={s > 142.6 ? 'up' : 'down'} lookX={1} /></Squash>
      {s > 130.5 && s < 142.6 && <g transform="translate(420,420)"><rect x={-90} y={-160} width={180} height={160} rx={10} fill={PAY} stroke={INK} strokeWidth={4} /><text x={0} y={-60} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#0f2b18">$143</text><text x={0} y={40} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#f2efe8">his payment</text></g>}
      {s > 142.6 && <text x={1300} y={640} textAnchor="middle" fontFamily={HAND} fontSize={130 * interpolate(s, [142.6, 142.8, 143], [2.2, 0.9, 1], clamp)} fill="#2e8f50" stroke={INK} strokeWidth={6} paintOrder="stroke" transform="rotate(-12,1300,640)">PAID</text>}
      {s > 149.4 && <><Jar x={1560} y={880} s={0.8} lvl={interpolate(s, [149.6, 152.6], [0.05, 0.9], clamp)} label="KEPT" amt="$5,095" />
        {Array.from({length: 14}, (_, i) => { const p = prog(s, 149.6 + i * 0.2, 0.6, (u) => u * u); return p > 0 && p < 1 ? <Coin key={i} x={1560 + (rnd(i) - 0.5) * 50} y={400 + p * 360} /> : null; })}</>}
    </SegK>
    <Say t={130} t2={136.4} txt="Every month, Min got smaller. His payment didn't." y={90} />
    <Say t={137} t2={141.8} txt="Four years and nine months later..." y={90} color="#2f3646" />
    <Say t={142.6} t2={148.6} txt="Paid off. Not in 19 years. In under five." y={90} color="#2f3646" />
    <Say t={149.4} t2={154.8} txt="About $5,000 stayed in his pocket." y={90} color="#2f3646" />
    {/* 9 – the button on the curb (155.4–167.6) */}
    <SegK a={155.2} b={167.6} keys={[[155.2, 1250, 640, 1.5], [158, 1100, 600, 1.25], [160.6, 960, 540, 1.0], [167.6, 960, 520, 1.05]]}>
      <Street tone="dusk" /><Motes n={18} color="#ffd28a" o={0.25} />
      <Min x={1250} y={880} s={0.4} talk={mi} mood="sad" amt="$0" />
      <Egg x={interpolate(s, [158, 167.6], [900, 300], clamp)} y={880} band={BAND} mood="smile" walk={s > 158 ? s * 9 : 0} lookX={s < 158 ? 1 : -1} pose={s < 158 ? 'down' : 'wave'} />
    </SegK>
    <MSay t={155.6} t2={159.4} txt="...but I was so nice to you." color="#1f5c4a" />
    <Say t={160.6} t2={167} txt="The minimum isn't a plan. It's the bank's plan." y={90} color="#2f3646" />
    {/* 10 – end card (167.4–180) */}
    <SegK a={167.4} b={180.2} keys={[[167.4, 960, 540, 1.0], [180, 960, 540, 1.06]]}>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#0d0d10" /><Motes n={26} color={MINT} o={0.25} />
      <g transform="translate(960,880) scale(0.55)"><Egg x={0} y={0} band={BAND} mood="smile" pose="hold" /></g>
      <Min x={1300} y={880} s={0.18} mood="sad" amt="" />
    </SegK>
    {s > 168 && <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: HAND, fontSize: 200 * interpolate(s, [168, 168.3, 168.6], [0.7, 1.05, 1], clamp), color: '#f6f2ea', opacity: fade(s, 168, 180, 0.4), letterSpacing: 6}}>MINIMUM.</div>}
    <Say t={168.2} t2={179.4} txt="Pick your number. Keep it." y={500} size={70} color="#9fe8b4" />
    {s > 170 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 46, textAlign: 'center', fontFamily: HAND, fontSize: 24, color: '#6a6672', opacity: fade(s, 170, 180, 0.5)}}>Example: $5,000 at 22.4% APR, minimum = 1% + interest (at least $25). US card debt ≈ $1.29T (NY Fed, Q3 2026) · not financial advice</div>}
   </AbsoluteFill>
    <Counter />
    <Vig o={0.6} /><Grain />
    <AbsoluteFill style={{background: '#000', opacity: interpolate(s, [0, 0.4, 179.4, 180], [1, 0, 0, 1], clamp)}} />
    <Audio src={staticFile('fin26-minimum/filmA_mix.wav')} />
  </AbsoluteFill>; };
