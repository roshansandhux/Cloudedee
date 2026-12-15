// fin29 version A – "FEES." a ~2:40 animated short film: quiet narrator + Sip (a tiny polite mosquito with a straw in the hero's fund jar) + hero + Bea.
// Text on screen for every line (auto from the voice track), summer-meadow bed, SFX, premium motion (springs, squash, wing flutter, keyed cameras,
// counters, time-lapse). Last line = full-video CTA (owner rule 2026-12-15).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import VO from './filmA_vo.json';
import {Older, Page} from '../fin26-minimum/kit';
import {Egg, Room, InkDefs, FontFace, Grain, Vig, HAND, INK, WARM, FeedDefs, Motes, Say, Squash, spring, smooth, rnd,
  Kin, Desk, Lamp, Sip, Bea, Bee, Hive, FundJar, FactSheet, Garden, StrawCmp, HONEY, GOLD, DEBT, PAY, STRAW, prog, clamp, useSec, interpolate} from './kit';

export const A_DUR = 160;
type Ln = {id: string; who: string; t: number; t2: number; text: string};
const V = VO as {lines: Ln[]; sip: number[]; you: number[]; bea: number[]};
const LN: Record<string, Ln> = Object.fromEntries(V.lines.map((l) => [l.id, l]));
const T = (id: string, fr = 0) => LN[id].t + (LN[id].t2 - LN[id].t) * fr;
const W = (id: string, word: string) => { const l = LN[id]; const k = l.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? l.t : l.t + (l.t2 - l.t) * (k / l.text.length); };
const HITS: [number, number][] = [[T('n09'), 12], [T('n11', 0.5), 6], [T('n12', 0.3), 8], [T('y04'), 6]];
const BAND = '#3fbf6a';
const SAYC: Record<string, [number, number, string]> = {nar: [90, 56, '#f2efe8'], sip: [100, 56, '#cfe6ff'], you: [930, 48, '#f2efe8'], bea: [100, 58, '#ffe08a']};
const S2 = T('s01') - 0.4, S3 = T('n04') - 0.3, S4 = T('n07') - 0.3, S5 = T('n08') - 0.3, S6 = T('n10') - 0.4, S7 = T('n11') - 0.3, S8 = T('n14') - 0.2, S9 = T('n15') - 0.3;
const DAY = (t: number) => t > S6 && t < S7;
const Lines: React.FC = () => <>{V.lines.map((l, i) => { const nx = V.lines[i + 1]; const t2 = Math.min(l.t2 + 0.9, nx ? nx.t - 0.1 : l.t2 + 2); const [y, sz, c] = SAYC[l.who];
  const dark = DAY(l.t) && l.who !== 'you';
  return <Say key={l.id} t={l.t} t2={t2} txt={l.text} y={y} size={sz} color={dark ? (l.who === 'sip' ? '#2a4a7a' : l.who === 'bea' ? '#7a4a0a' : '#2f3646') : c} />; })}</>;
const YRS = [W('n07', 'ten'), W('n07', 'twenty'), W('n07', 'thirty'), T('n16')];
const age = (s: number) => Math.round(interpolate(s, [S4, ...YRS], [25, 35, 45, 55, 65], clamp));
const counter = (s: number): string => {
  if (s < 3 || s > S8) return '';
  if (s < S2 + 0.6) return 'AGE 25 · $500 A MONTH';
  if (s < S4) return 'AGE 25 · $500 A MONTH · FEE: 1%';
  if (s < S6) return `IF NOTHING CHANGES… AGE ${age(s)}`;
  if (s < S7) return 'BACK TO TODAY · AGE 25';
  if (s < T('n12', 0.3)) return 'AGE 25 · FEE: 1.00%';
  return 'AGE 25 · FEE: 0.05% · SAME $500';
};
const Counter: React.FC = () => { const {s} = useSec(); const cur = counter(s); if (!cur) return null;
  const col = cur.includes('0.05') ? '#9fe8b4' : cur.includes('1%') || cur.includes('1.00') || cur.includes('IF NOTHING') ? '#ffb3a8' : cur.includes('TODAY') ? '#2f3646' : '#f2efe8';
  return <div style={{position: 'absolute', left: 54, top: 40, fontFamily: HAND, fontSize: 40, color: col, textShadow: cur.includes('TODAY') ? 'none' : '0 2px 8px rgba(0,0,0,0.8)'}}>{cur}</div>; };
const SegK: React.FC<{a: number; b: number; keys: [number, number, number, number][]; children: React.ReactNode}> = ({a, b, keys, children}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = interpolate(s, [a, a + 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  const x = g(1) + Math.sin(s * 0.6) * 5, y = g(2) + Math.cos(s * 0.45) * 3, z = g(3);
  return <AbsoluteFill style={{opacity: o}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const Bg: React.FC<{c1: string; c2: string; floor?: string}> = ({c1, c2, floor = '#0e0d12'}) => <><defs><linearGradient id={`g${c1.slice(1)}${c2.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
  <rect x={-800} y={-600} width={3520} height={1500} fill={`url(#g${c1.slice(1)}${c2.slice(1)})`} /><rect x={-800} y={880} width={3520} height={700} fill={floor} /></>;
const pop = (s: number, t: number) => prog(s, t, 0.3) * (1 + spring(s, [t], 18, 6) * 0.12);
const money = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;
/** fly-in helper: from (x0,y0) at t0 to (x1,y1) at t1 with a loopy path */
const fly = (s: number, t0: number, t1: number, x0: number, y0: number, x1: number, y1: number): [number, number] => { const u = smooth(interpolate(s, [t0, t1], [0, 1], clamp));
  return [x0 + (x1 - x0) * u + Math.sin(u * Math.PI * 3) * 60 * (1 - u), y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 80]; };
const NoBill: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(-6)`}>
  <rect x={-120} y={-75} width={240} height={150} rx={8} fill="#f6f3ea" stroke={INK} strokeWidth={5} /><path d="M-120,-75 L0,10 L120,-75" stroke={INK} strokeWidth={4} fill="none" />
  <text x={0} y={58} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#5a6070">FEE BILL</text><path d="M-130,-90 L130,90 M130,-90 L-130,90" stroke={DEBT} strokeWidth={12} strokeLinecap="round" opacity={0.9} /></g>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const so = V.sip[f] ?? 0, yo = V.you[f] ?? 0, be = V.bea[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  const yrs = interpolate(s, [S4, ...YRS], [0, 0.25, 0.5, 0.75, 1], clamp);   // time-lapse 0..1 (40 years)
  const swapT = T('n12', 0.3);
  // S1/S2: Sip's path into the jar
  const [sx, sy] = fly(s, S2, S2 + 1.4, 2100, 260, 1300, 440);
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
   <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 1+2 night desk: $500 a month into the jar; Sip flies in and puts a straw in (0 – S3) */}
    <SegK a={0} b={S3} keys={[[0, 1000, 560, 1.3], [T('n02'), 960, 560, 1.05], [T('n03'), 1150, 600, 1.25], [S2, 1150, 560, 1.15], [T('s01', 0.3), 1220, 520, 1.35], [T('y01'), 900, 580, 1.1], [T('s02'), 1180, 520, 1.3]]}>
      <Room tone="night" window={false} lamp={1} /><Motes n={18} color={WARM} o={0.2} /><Desk x={1100} y={800} w={900} /><Lamp x={1500} y={792} />
      <FundJar x={1180} y={800} s={0.9} lvl={interpolate(s, [0.6, S3], [0.12, 0.42], clamp)} grow={prog(s, T('n03', 0.6), 0.8)} amt={s > T('n02') ? money(interpolate(s, [T('n02'), S3], [500, 6200], clamp)) : undefined} />
      {s > T('n02') - 0.2 && s < S2 + 1 && Array.from({length: 3}, (_, i) => { const p = ((s - T('n02')) / 1.3 + i / 3) % 1; return <Coin key={i} x={1180 + (i - 1) * 30} y={420 + p * 200} r={18} />; })}
      <Kin x={960} y={330} txt="$500 a month · 40 years" t={T('n02', 0.15)} size={74} color="#9fe8b4" t2={T('n03', 0.4)} />
      {s > S2 && <><Sip x={sx} y={sy} s={0.9} talk={so} mood={s > T('s02') ? 'smug' : 'polite'} straw={interpolate(s, [S2 + 1.4, S2 + 2], [0, 210], clamp)} strawAng={-6} sip={s > T('s02') ? 0.6 : 0} />
        <Kin x={1460} y={300} txt="just 1%" t={W('s01', 'one percent')} size={76} color={GOLD} t2={T('y01')} /></>}
      <Squash x={600} y={900} amt={spring(s, [T('n01'), S2 + 0.4, T('y01')], 18, 6)}><Egg x={600} y={900} talk={yo} mood={s > T('y01') ? 'neutral' : s > S2 + 0.3 ? 'shock' : 'smile'} pose={s > T('y01') && s < T('s02') ? 'shrug' : s < S2 ? 'reach' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 3 one percent of EVERYTHING: the 7-block growth bar, one block goes up the straw (S3 – S4) */}
    <SegK a={S3} b={S4} keys={[[S3, 960, 540, 1.0], [T('n05'), 1000, 540, 1.05], [T('s03'), 820, 460, 1.3], [T('n06'), 960, 540, 1.0]]}>
      <Bg c1="#1c2430" c2="#0c0e12" floor="#12151a" /><Motes n={20} color={HONEY} o={0.16} />
      <FundJar x={700} y={880} s={1.35} lvl={0.6} grow={1 - prog(s, T('n06', 0.4), 1)} label="MY FUND" />
      <Sip x={830} y={420} s={1.1} talk={so} mood={s > T('s03') - 0.3 && s < T('n06') ? 'tipsy' : 'polite'} straw={250} strawAng={-4} sip={s > T('n05', 0.5) ? 1 : 0.3} />
      <Kin x={1340} y={380} txt="not 1% of the profit…" t={W('n04', 'but')} size={64} color="#cfe6ff" t2={W('n04', "it's one")} />
      <Kin x={1340} y={400} txt="1% of EVERYTHING." t={W('n04', "it's one")} size={88} color={GOLD} t2={T('n05')} />
      <Kin x={1340} y={490} txt="every single year." t={W('n04', 'every single')} size={60} color="#fff" t2={T('n05')} />
      {s > T('n05') - 0.2 && s < T('n06') && <g>
        <text x={1400} y={430} textAnchor="middle" fontFamily={HAND} fontSize={56} fill="#e8e4ee" opacity={prog(s, T('n05'), 0.4)}>growth: 7% a year</text>
        {Array.from({length: 7}, (_, i) => { const p = pop(s, T('n05') + 0.2 + i * 0.18); const last = i === 6; const up = last ? smooth(interpolate(s, [W('n05', 'sip took'), W('n05', 'sip took') + 1.4], [0, 1], clamp)) : 0;
          return p > 0 ? <g key={i} transform={`translate(${1170 + i * 78 + (980 - 1170 - i * 78) * up},${520 - up * 160}) scale(${p * (1 - up * 0.7)})`}><rect x={-32} y={0} width={64} height={110} rx={8} fill={last ? '#9a6aff' : PAY} stroke={INK} strokeWidth={4} /><text x={0} y={70} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={INK}>1%</text></g> : null; })}
        <Kin x={1400} y={720} txt="he keeps 6. Sip takes 1." t={W('n05', 'sip took')} size={60} color="#9fe8b4" />
        <Kin x={1400} y={790} txt="= 1/7 of his growth" t={W('n05', 'a seventh')} size={60} color="#ffb3a8" /></g>}
      {s > T('n06') && Array.from({length: 7}, (_, i) => { const p = ((s - T('n06')) * 0.7 + i / 7) % 1; return <g key={i} opacity={1 - p}><Coin x={720 + Math.sin(p * 6 + i) * 30} y={600 - p * 260} r={16} /></g>; })}
      <Kin x={1360} y={420} txt="money that never grows again" t={T('n06', 0.3)} size={64} color="#ffb3a8" />
    </SegK>
    {/* 4 time-lapse: year 10 … 40, the jar grows and so does Sip; hero ages (S4 – S5) */}
    <SegK a={S4} b={S5} keys={[[S4, 960, 540, 1.0], [T('s04'), 1120, 470, 1.2], [T('n16'), 960, 520, 1.0]]}>
      <Bg c1="#2a2240" c2="#0f0c18" floor="#16121e" /><Motes n={26} color="#c9b6ff" o={0.2} speed={2} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Page key={i} x={120} y={640} txt={`${2027 + i * 5}`} p={interpolate(s, [S4 + 0.4 + i * 1.3, S4 + 2.4 + i * 1.3], [0, 1], clamp)} i={i} />)}
      <FundJar x={960} y={880} s={1.1 + yrs * 0.35} lvl={0.4 + yrs * 0.5} label="MY FUND" />
      <Sip x={1080 + yrs * 90} y={470 - yrs * 150} s={0.8 + yrs * 0.45} fat={yrs} chain={yrs > 0.6} talk={so} mood={s > T('s04') - 0.2 ? 'smug' : 'polite'} straw={260 + yrs * 120} strawW={14 + yrs * 8} strawAng={-4} sip={1} />
      {['YEAR 10', 'YEAR 20', 'YEAR 30', 'YEAR 40'].map((y, i) => <Kin key={y} x={480} y={250} txt={y} t={YRS[i]} t2={i < 3 ? YRS[i + 1] : S5} size={96} color="#c9b6ff" />)}
      <Kin x={1560} y={830} txt="≈ $9,900 a year" t={W('n16', 'almost')} size={84} color="#ffb3a8" />
      <Egg x={400} y={900} talk={yo} mood="neutral" lookX={1} lookY={-0.5} /><Older x={400} y={900} o={yrs} />
    </SegK>
    {/* 5 two jars at 65: $1.31M vs $996K, the $316K gap, no bill ever (S5 – S6) */}
    <SegK a={S5} b={S6} keys={[[S5, 960, 540, 1.0], [T('n09'), 960, 520, 1.05], [T('y02'), 760, 560, 1.15], [T('s05'), 1250, 500, 1.15]]}>
      <Bg c1="#20262e" c2="#0c0d10" floor="#14161a" /><Motes n={18} color={GOLD} o={0.16} />
      <FundJar x={620} y={880} s={1.3} lvl={0.92} label="NO STRAW" amt={money(interpolate(s, [T('n08', 0.05), W('n08', 'with it')], [240000, 1312407], clamp))} />
      <FundJar x={1300} y={880} s={1.3} lvl={0.7} label="WITH SIP" amtC="#ffb3a8" amt={s > W('n08', 'with it') ? money(interpolate(s, [W('n08', 'with it'), T('n08', 1)], [240000, 995745], clamp)) : undefined} />
      <Sip x={1580} y={330} s={1.0} fat={1} chain talk={so} mood={s > T('y02') ? 'smug' : 'tipsy'} straw={330} strawW={20} strawAng={36} sip={1} />
      <Kin x={960} y={340} txt="7% vs 6%. same $500." t={T('n08', 0.1)} size={64} color="#e8e4ee" t2={T('n09')} />
      <Kin x={960} y={350} txt="−$316,661" t={T('n09', 0.05)} size={140} color={DEBT} />
      <Kin x={960} y={430} txt="to a mosquito." t={W('n09', 'to a')} size={64} color="#fff" />
      {s > T('s05', 0.4) && <NoBill x={960} y={640} s={pop(s, T('s05', 0.4)) * 0.75} />}
      <Squash x={300} y={940} amt={spring(s, [T('n09'), T('y02')], 18, 6)}><Egg x={300} y={940} s={0.85} talk={yo} mood={s > T('y02') ? 'angry' : s > T('n09') ? 'shock' : 'neutral'} pose={s > T('y02') && s < T('s05') ? 'shrug' : 'down'} lookX={1} /><Older x={300} y={940} s={0.85} /></Squash>
    </SegK>
    {/* 6 Bea's garden: the smaller straw, the expense ratio, bees vs mosquitoes (S6 – S7) */}
    <SegK a={S6} b={S7} keys={[[S6, 960, 520, 0.95], [T('b01'), 1150, 540, 1.12], [T('b02'), 1000, 520, 1.0], [T('b03'), 1300, 520, 1.1], [T('y03'), 820, 520, 1.1], [T('s06'), 900, 470, 1.25]]}>
      <Garden tone="day" /><Hive x={1560} y={900} s={0.9} /><Hive x={1760} y={900} s={0.75} />
      {[0, 1, 2, 3, 4].map((i) => <Bee key={i} cx={1600 + (i % 2) * 120} cy={420 + i * 30} r={80 + i * 20} ph={i * 1.3} s={s > T('b03') - 0.2 && s < T('y03') ? 1.3 : 1} />)}
      <Squash x={1260} y={900} amt={spring(s, [T('b01'), T('b03')], 18, 6)}><Bea x={1260} y={900} talk={be} pose={s > T('b02') && s < T('b03') ? 'point' : be > 0.3 && Math.sin(s * 2) > 0.3 ? 'shrug' : 'hold'} lookX={-1} /></Squash>
      {s > T('b02', 0.15) && s < T('b03') + 0.4 && <g transform={`translate(${930},${470}) scale(${0.8 * pop(s, T('b02', 0.15))})`}><FactSheet x={0} y={0} name="INDEX FUND" er="0.05%" erC="#2a8a4e" hi={prog(s, W('b02', 'expense'), 0.8)} /></g>}
      <Kin x={960} y={985} txt="every jar has a straw. choose a smaller one." t={W('b01', 'you can')} size={56} color="#fff3d6" t2={T('b02')} />
      <Kin x={960} y={985} txt="bees give back. mosquitoes just take." t={W('b03', 'mosquitoes')} size={56} color="#fff3d6" t2={T('y03')} />
      {s > T('y03') - 0.8 && <Sip x={interpolate(s, [T('y03') - 0.8, T('y03') + 0.4], [-200, 900], clamp)} y={430} s={0.75} talk={so} mood={s > T('s06') ? 'sad' : 'polite'} straw={0} flip />}
      <Squash x={560} y={900} amt={spring(s, [T('y03')], 18, 6)}><Egg x={560} y={900} walk={s < S6 + 2.4 ? s * 8 : 0} talk={yo} mood={s > T('y03') ? 'determined' : 'neutral'} pose={s > T('y03') && s < T('s06') ? 'point' : 'down'} lookX={s > T('y03') - 0.2 ? 1 : 1} /></Squash>
    </SegK>
    {/* 7 the switch: 1.00% vs 0.05% (20×), swap, Sip's straw shrinks, $1.29M stays his (S7 – S8) */}
    <SegK a={S7} b={S8} keys={[[S7, 960, 540, 1.0], [T('n12'), 1000, 540, 1.05], [T('s07'), 1250, 480, 1.3], [T('y04'), 800, 560, 1.15], [T('n13'), 960, 540, 1.0], [T('s08'), 1200, 540, 1.35]]}>
      <Room tone="warm" window={false} lamp={1} /><Motes n={18} color={PAY} o={0.2} /><Desk x={1100} y={800} w={900} />
      <FundJar x={1200} y={800} s={0.95} lvl={0.5 + prog(s, T('n13'), 1.5) * 0.4} grow={prog(s, swapT, 1)} label={s > swapT ? 'INDEX FUND' : 'MY FUND'} amt={s > T('n13') ? money(interpolate(s, [T('n13'), T('n13') + 2.2], [995745, 1294124], clamp)) : undefined} />
      {s < T('s07') + 0.3 && <g transform={`translate(${880},${430}) rotate(${-4 + Math.sin(s) * 2}) scale(${0.85 * pop(s, S7 + 0.2) * (1 - prog(s, T('s07'), 0.3))})`}>
        <FactSheet x={0} y={0} name={s > swapT ? 'INDEX FUND' : 'GROWTH FUND'} er={s > swapT ? '0.05%' : '1.00%'} erC={s > swapT ? '#2a8a4e' : '#c83a2a'} hi={prog(s, T('n11', 0.2), 0.6)} /></g>}
      {s > T('n11', 0.55) && s < T('n12') + 0.2 && <><StrawCmp x={1640} y={600} gap={130} big={60} small={3} t={T('n11', 0.55)} /><Kin x={1640} y={250} txt="20× bigger" t={W('n11', 'twenty')} size={80} color="#ffb3a8" /></>}
      <Sip x={1340} y={interpolate(s, [T('n13'), T('n13') + 1], [440, 540], clamp)} s={interpolate(s, [swapT, swapT + 1, T('n13'), T('s08')], [0.9, 0.8, 0.8, 0.38], clamp)} talk={so} land={s > T('n13')}
        mood={s > T('n13') ? 'sad' : s > swapT ? 'shock' : 'polite'} straw={200} strawW={interpolate(s, [swapT, swapT + 0.5], [16, 3], clamp)} strawAng={-6} sip={s < swapT ? 1 : 0} />
      <Kin x={960} y={300} txt="same $500. same 40 years." t={T('n12', 0.5)} size={70} color="#9fe8b4" t2={T('s07')} />
      <Kin x={1200} y={370} txt="≈ $1.29 million" t={T('n13', 0.1)} size={96} color="#9fe8b4" />
      <Kin x={1200} y={438} txt="almost all of it his." t={W('n13', 'almost')} size={60} color="#fff" />
      <Squash x={540} y={900} amt={spring(s, [swapT, T('y04')], 18, 6)}><Egg x={540} y={900} talk={yo} mood={s > T('y04') ? 'determined' : s > T('n11') ? 'worried' : 'neutral'} band={s > T('y04') ? BAND : undefined}
        pose={s > T('y04') && s < T('n13') ? 'fist' : s > T('n13') ? 'wave' : 'hold'} lookX={1} /></Squash>
    </SegK>
    {/* 8 title card */}
    {s > S8 && s < S9 + 0.3 && <AbsoluteFill style={{background: '#0b0a0d', opacity: interpolate(s, [S8, S8 + 0.6, S9 - 0.2, S9 + 0.3], [0, 1, 1, 0], clamp)}}>
      <svg width={1920} height={1080}><Motes n={20} color={HONEY} o={0.2} />
        <g transform="translate(760,900)"><Egg x={0} y={0} s={0.6} mood="smile" band={BAND} /></g>
        <Sip x={1180 + (s - S8) * 70} y={760 - Math.sin(s * 2) * 20} s={0.3} mood="sad" straw={60} strawW={3} /></svg>
      <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 180, color: '#f2efe8', letterSpacing: 6}}>FEES.</div>
      <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 52, color: '#ffe08a', opacity: interpolate(s, [S8 + 0.8, S8 + 1.8], [0, 1], clamp)}}>Check the straw in your jar.</div>
    </AbsoluteFill>}
    {/* 9 CTA: full video explanation, link in the description */}
    {s > S9 && <AbsoluteFill style={{background: '#0b0a0d', opacity: interpolate(s, [S9, S9 + 0.5], [0, 1], clamp)}}>
      <svg width={1920} height={1080}><Motes n={24} color={PAY} o={0.2} />
        <g transform={`translate(420,960) scale(${0.75 * pop(s, S9 + 0.3)})`}><Egg x={0} y={0} mood="happy" band={BAND} pose="point" talk={0} lookX={1} lookY={0.6} /></g>
        <g transform={`translate(960,${830 + Math.abs(Math.sin(s * 4)) * 26})`} opacity={prog(s, S9 + 1.2, 0.4)}><path d="M-30,-70 L30,-70 L30,0 L70,0 L0,80 L-70,0 L-30,0 Z" fill={PAY} stroke={INK} strokeWidth={6} /></g></svg>
      <div style={{position: 'absolute', top: 330, left: 460, right: 460, padding: '34px 20px', borderRadius: 30, border: '5px solid #5fd08a', background: 'rgba(95,208,138,0.08)', textAlign: 'center', fontFamily: HAND,
        transform: `scale(${pop(s, S9 + 0.4)})`}}>
        <div style={{fontSize: 92, color: '#f2efe8', lineHeight: 1.05}}>Watch the full video explanation</div>
        <div style={{fontSize: 56, color: '#9fe8b4', marginTop: 18}}>every number + the other hidden fees</div></div>
      <div style={{position: 'absolute', top: 690, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 62, color: '#ffe08a', opacity: prog(s, W('n15', 'the link'), 0.5)}}>link in the description ↓</div>
      <div style={{position: 'absolute', bottom: 40, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 24, color: '#8a8696', opacity: interpolate(s, [S9 + 2, S9 + 3], [0, 1], clamp)}}>Example: $500/month for 40 years, 7% growth before fees · index fund fees ≈ 0.05% (ICI 2025) · not financial advice</div>
    </AbsoluteFill>}
   </AbsoluteFill>
   {s < S8 && <Lines />}
   <Counter />
   <Vig o={0.55} /><Grain />
   <Audio src={staticFile('fin29-fees/filmA_mix.wav')} />
  </AbsoluteFill>; };
