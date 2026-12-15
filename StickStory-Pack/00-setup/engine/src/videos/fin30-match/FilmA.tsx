// fin30 version A – "MATCH." a ~2:40 animated short film: quiet narrator + Lefty (a raccoon who lives off what people leave on the table: the unclaimed
// 401(k) match) + hero (23, first job) + Gus (mailroom, 38 years). Text on screen for every line, office-bossa bed, SFX, premium motion
// (springs, squash, hops, keyed cameras, counters, time-lapse). Last line = full-video CTA (owner rule 2026-12-15).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import VO from './filmA_vo.json';
import {Egg, Room, InkDefs, FontFace, Grain, Vig, HAND, INK, WARM, FeedDefs, Motes, Say, Squash, spring, smooth, Kin, Desk, Lamp, Older, Page, FundJar,
  Lefty, Gus, Cart, Env, Office, Table, Form, Packet, BadgeCard, GOLD, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';

export const A_DUR = 164;
type Ln = {id: string; who: string; t: number; t2: number; text: string};
const V = VO as {lines: Ln[]; lefty: number[]; you: number[]; gus: number[]};
const LN: Record<string, Ln> = Object.fromEntries(V.lines.map((l) => [l.id, l]));
const T = (id: string, fr = 0) => LN[id].t + (LN[id].t2 - LN[id].t) * fr;
const W = (id: string, word: string) => { const l = LN[id]; const k = l.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? l.t : l.t + (l.t2 - l.t) * (k / l.text.length); };
const BAND = '#3fbf6a';
const S2 = T('n04') - 0.3, S3 = T('n06') - 0.3, S4 = T('n08') - 0.3, S5 = T('n10') - 0.4, S6 = T('n11') - 0.3, S7 = T('n14') - 0.2, S8 = T('n15') - 0.3;
const HITS: [number, number][] = [[T('n09'), 12], [T('y03'), 6], [T('l06'), 6], [W('g02', 'the same day'), 5]];
const DAY = (t: number) => (t < S4 || (t > S6 && t < S7));
const SAYC: Record<string, [number, number, string]> = {nar: [90, 56, '#f2efe8'], lefty: [100, 56, '#ffd6a8'], you: [930, 48, '#f2efe8'], gus: [100, 58, '#cfe8d8']};
const Lines: React.FC = () => <>{V.lines.map((l, i) => { const nx = V.lines[i + 1]; const t2 = Math.min(l.t2 + 0.9, nx ? nx.t - 0.1 : l.t2 + 2); const [y, sz, c] = SAYC[l.who];
  const light = DAY(l.t) && l.who !== 'you';
  return <Say key={l.id} t={l.t} t2={t2} txt={l.text} y={y} size={sz} color={light ? (l.who === 'lefty' ? '#7a3a0a' : l.who === 'gus' ? '#1e5a3a' : '#2f3646') : c} />; })}</>;
const YRS = [W('n08', 'a hundred'), W('n08', 'growing'), W('n08', 'for forty'), T('n09')];
const age = (s: number) => Math.round(interpolate(s, [S4, ...YRS], [23, 33, 43, 53, 63], clamp));
const counter = (s: number): string => {
  if (s < 2.5 || s > S7) return '';
  if (s < S2) return 'AGE 23 · $50,000 A YEAR';
  if (s < S4) return `AGE 23 · MATCH CLAIMED: $0`;
  if (s < S5) return `IF NOTHING CHANGES… AGE ${age(s)}`;
  if (s < T('n11') + 0.6) return 'BACK TO TODAY · AGE 23';
  return 'SAVING 6% · MATCH +3%';
};
const Counter: React.FC = () => { const {s} = useSec(); const cur = counter(s); if (!cur) return null; const light = DAY(s);
  const col = cur.includes('+3%') ? (light ? '#1e7a3e' : '#9fe8b4') : cur.includes('$0') || cur.includes('IF NOTHING') ? (light ? '#b8402a' : '#ffb3a8') : light ? '#2f3646' : '#f2efe8';
  return <div style={{position: 'absolute', left: 54, top: 40, fontFamily: HAND, fontSize: 40, color: col, textShadow: light ? 'none' : '0 2px 8px rgba(0,0,0,0.8)'}}>{cur}</div>; };
const SegK: React.FC<{a: number; b: number; keys: [number, number, number, number][]; children: React.ReactNode}> = ({a, b, keys, children}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = interpolate(s, [a, a + 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  const x = g(1) + Math.sin(s * 0.6) * 5, y = g(2) + Math.cos(s * 0.45) * 3, z = g(3);
  return <AbsoluteFill style={{opacity: o}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };
const Bg: React.FC<{c1: string; c2: string; floor?: string}> = ({c1, c2, floor = '#0e0d12'}) => <><defs><linearGradient id={`g${c1.slice(1)}${c2.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
  <rect x={-800} y={-600} width={3520} height={1500} fill={`url(#g${c1.slice(1)}${c2.slice(1)})`} /><rect x={-800} y={880} width={3520} height={700} fill={floor} /></>;
const pop = (s: number, t: number) => prog(s, t, 0.3) * (1 + spring(s, [t], 18, 6) * 0.12);
const money = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
/** payday montage: 12 paydays between a and b; returns the index and phase within the current payday */
const payday = (s: number, a: number, b: number, n = 12) => { const u = interpolate(s, [a, b], [0, n], clamp); return {i: Math.min(n - 1, Math.floor(u)), p: u - Math.floor(u)}; };
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const Block: React.FC<{x: number; y: number; h: number; c: string; txt: string; p: number}> = ({x, y, h, c, txt, p}) => p <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(1,${p})`}><rect x={-70} y={-h} width={140} height={h} rx={10} fill={c} stroke={INK} strokeWidth={5} /><text x={0} y={-h / 2 + 16} textAnchor="middle" fontFamily={HAND} fontSize={48} fill={INK}>{txt}</text></g>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const lo = V.lefty[f] ?? 0, yo = V.you[f] ?? 0, go = V.gus[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  const yrs = interpolate(s, [S4, ...YRS], [0, 0.25, 0.5, 0.75, 1], clamp);
  const pd = payday(s, T('n06', 0.1), T('n07', 0.2));
  const signT = T('n11', 0.4);
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
   <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 1 day one: desk, badge, the welcome packet, page 41 (0 – S2) */}
    <SegK a={0} b={S2} keys={[[0, 960, 540, 1.0], [T('n02'), 1000, 560, 1.1], [T('n03'), 1150, 500, 1.2], [T('y01'), 820, 560, 1.12], [T('y01', 0.8), 900, 560, 1.05]]}>
      <Office tone="day" /><Motes n={14} color="#fff" o={0.25} /><Desk x={1100} y={820} w={820} />
      <g transform={`translate(1240,${796 - prog(s, T('n02', 0.5), 0.4) * 20})`}><Packet x={0} y={-80} s={0.7 + pop(s, T('n02', 0.5)) * 0.1} page={s > T('n03') ? 'p. 41' : undefined} r={s > T('y01', 0.6) ? interpolate(s, [T('y01', 0.6), T('y01', 0.9)], [0, -25], clamp) : 0} /></g>
      {s > T('n03') - 0.2 && s < T('y01', 0.6) && <g transform={`translate(1180,480) scale(${pop(s, T('n03'))})`}>
        <rect x={-330} y={-170} width={660} height={300} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={5} />
        <text x={0} y={-118} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#3a5a8a">p. 41 · RETIREMENT PLAN</text>
        <text x={0} y={-36} textAnchor="middle" fontFamily={HAND} fontSize={64} fill={INK}>We add 50¢</text>
        <text x={0} y={26} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={INK}>for every $1 you save,</text>
        <text x={0} y={86} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#1e7a3e">up to 6% of your pay.</text>
        {s > W('n03', 'fifty cents') && <rect x={-200} y={-96} width={400 * prog(s, W('n03', 'fifty cents'), 0.6)} height={78} fill="#fff27a" opacity={0.5} />}</g>}
      {s > T('y01', 0.55) && <Kin x={1300} y={330} txt="SKIP." t={T('y01', 0.6)} size={110} color={DEBT} rot={-6} />}
      <Squash x={620} y={900} amt={spring(s, [T('n02', 0.3), T('y01')], 18, 6)}><Egg x={620} y={900} talk={yo} mood={s > T('y01') ? 'neutral' : s > T('n03') ? 'worried' : 'smile'}
        pose={s > T('y01') && s < T('y01', 0.9) ? 'shrug' : s < T('n02') ? 'wave' : 'down'} lookX={1} walk={s < T('n01', 1) ? s * 8 : 0} /></Squash>
      <BadgeCard x={620} y={740} s={0.45 * prog(s, T('n02', 0.2), 0.4)} />
    </SegK>
    {/* 2 payday: paycheck + gold MATCH envelope on the break table, Lefty pops up (S2 – S3) */}
    <SegK a={S2} b={S3} keys={[[S2, 960, 540, 1.0], [T('n04', 0.6), 1080, 540, 1.2], [T('n05'), 1060, 520, 1.15], [T('l01'), 1250, 540, 1.25], [T('y02'), 820, 560, 1.15], [T('l02'), 1200, 520, 1.2]]}>
      <Office tone="dusk" /><Motes n={16} color={WARM} o={0.2} /><Table x={1100} y={760} w={760} />
      {s < T('n04', 0.5) && <Env x={980} y={690} s={0.75} pay amt="PAYDAY" />}
      <Env x={1220} y={690} s={0.75 * pop(s, W('n04', 'second'))} glow={prog(s, W('n04', 'gold'), 0.6)} name="MATCH · YOU" amt={s > W('n05', 'a hundred') ? '$125' : undefined} open={0} />
      {s > W('n05', 'only if') && <Kin x={1220} y={420} txt="…only if you put in yours." t={W('n05', 'only if')} size={58} color="#fff3d6" t2={T('l01')} />}
      {s > W('n05', 'on the table') - 0.1 && s < T('l01') && <Kin x={1220} y={500} txt="on the table." t={W('n05', 'on the table')} size={64} color={GOLD} />}
      {s > T('l01') - 0.4 && <Lefty x={1420} y={interpolate(s, [T('l01') - 0.4, T('l01') + 0.1], [1100, 900], clamp)} s={0.9} talk={lo} mood={s > T('l02') ? 'smug' : 'sly'}
        sack={prog(s, W('l02', 'name'), 0.5) * 0.25} grab={s > T('l01') && s < T('y02') ? 0.6 : 0} hop={spring(s, [T('l01')], 10, 5) > 0 ? 0 : 0} lookX={-1} />}
      <Squash x={720} y={900} amt={spring(s, [T('n04', 0.5), T('l01') + 0.2], 18, 6)}><Egg x={720} y={900} talk={yo} mood={s > T('l01') + 0.2 ? 'shock' : 'smile'}
        pose={s > T('n04', 0.5) && s < T('l01') ? 'hold' : s > T('y02') && s < T('l02') ? 'shrug' : 'down'} lookX={1} /></Squash>
      {s > T('n04', 0.5) && s < T('l01') && <Env x={790} y={760} s={0.35} pay />}
    </SegK>
    {/* 3 payday montage: paycheck in his pocket, gold envelope into Lefty's sack, 12 times; $1,500 a year (S3 – S4) */}
    <SegK a={S3} b={S4} keys={[[S3, 960, 540, 1.0], [T('l03'), 1240, 520, 1.15], [T('n07'), 960, 540, 1.0]]}>
      <Office tone="day" /><Motes n={18} color={GOLD} o={0.18} speed={2} /><Table x={1000} y={760} w={760} />
      {s < T('n07', 0.2) && <><Env x={900} y={690} s={0.7} pay r={0} />
        <Env x={1120 + smooth(Math.min(1, pd.p * 2)) * 300} y={690 - Math.sin(Math.min(1, pd.p * 2) * Math.PI) * 120} s={0.7 * (1 - smooth(Math.max(0, pd.p * 2 - 1)))} glow={0.6} />
        <g transform="translate(1000,330)"><rect x={-110} y={-70} width={220} height={140} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={5} /><rect x={-110} y={-70} width={220} height={40} fill="#c83a3a" stroke={INK} strokeWidth={5} />
          <text x={0} y={46} textAnchor="middle" fontFamily={HAND} fontSize={64} fill={INK}>{MONTHS[pd.i]}</text></g></>}
      <Lefty x={1500} y={900} s={0.95} talk={lo} mood={s > T('l03') ? 'smug' : pd.p < 0.5 ? 'sly' : 'munch'} sack={0.3 + 0.7 * prog(s, S3, T('n07') - S3)} grab={Math.max(0, Math.sin(pd.p * Math.PI)) * (s < T('n07') ? 0.8 : 0)} hop={s > T('l03') ? (s - T('l03')) * 1.4 : 0} lookX={-1} />
      <Squash x={560} y={900} amt={spring(s, [T('n07')], 18, 6)}><Egg x={560} y={900} talk={yo} mood={s > T('n07') ? 'worried' : 'neutral'} pose={pd.p < 0.4 ? 'hold' : 'down'} lookX={1} /></Squash>
      <Kin x={1000} y={380} txt="$1,500 a year" t={T('n07', 0.02)} size={110} color={GOLD} />
      <Kin x={700} y={500} txt="not a loan." t={W('n07', 'not a loan')} size={60} color="#2f3646" rot={-4} />
      <Kin x={1300} y={500} txt="not a bonus." t={W('n07', 'not a bonus')} size={60} color="#2f3646" rot={4} />
      <Kin x={1000} y={600} txt="FREE MONEY." t={W('n07', 'free money')} size={96} color="#1e7a3e" />
    </SegK>
    {/* 4 night time-run: 40 years of left-behind envelopes → Lefty retires on $328K (S4 – S5) */}
    <SegK a={S4} b={S5} keys={[[S4, 960, 540, 1.0], [T('n09'), 960, 520, 1.05], [T('l04'), 1250, 520, 1.2], [T('y03'), 760, 560, 1.15], [T('l05'), 1220, 520, 1.2]]}>
      <Bg c1="#1e2236" c2="#0c0d16" floor="#13141c" /><Motes n={26} color="#c9b6ff" o={0.2} speed={2} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Page key={i} x={140} y={640} txt={`${2027 + i * 5}`} p={interpolate(s, [S4 + 0.4 + i * 1.2, S4 + 2.4 + i * 1.2], [0, 1], clamp)} i={i} />)}
      {Array.from({length: 18}, (_, i) => { const u = ((s - S4) * 0.5 + i / 18) % 1; return s < T('n09') ? <g key={i} opacity={1 - u}><Env x={300 + (i * 97) % 1300} y={-60 + u * 900} s={0.3} r={i * 20 + u * 90} /></g> : null; })}
      {/* Lefty's beach chair retirement */}
      <g transform={`translate(1300,900) scale(${0.8 + yrs * 0.3})`}><path d="M-160,0 L-120,-120 L140,-100 L170,0" stroke="#e8e2d4" strokeWidth={10} fill="none" /><path d="M-130,-110 L120,-92 L150,-170 L-100,-190 Z" fill="#e85a5a" stroke={INK} strokeWidth={4} opacity={0.85} /></g>
      <Lefty x={1300} y={880 - yrs * 30} s={0.75 + yrs * 0.35} talk={lo} mood={s > T('y03') ? 'smug' : 'sly'} sack={0.6 + yrs * 0.6} lookX={-1} />
      {yrs > 0.6 && <g transform={`translate(${1300},${880 - yrs * 30 - (0.75 + yrs * 0.35) * 232})`} opacity={prog(s, YRS[2], 0.5)}><rect x={-62} y={-20} width={54} height={30} rx={10} fill={INK} /><rect x={8} y={-20} width={54} height={30} rx={10} fill={INK} /><path d="M-8,-8 L8,-8" stroke={INK} strokeWidth={5} /></g>}
      <Kin x={700} y={300} txt="$125 a month · 7% · 40 years" t={T('n08', 0.15)} size={60} color="#c9b6ff" t2={T('n09')} />
      <Kin x={760} y={330} txt={money(interpolate(s, [T('n09'), T('n09') + 2.2], [60000, 328102], clamp))} t={T('n09')} size={140} color={GOLD} />
      <Kin x={760} y={430} txt="the part he never picked up." t={W('n09', 'just')} size={60} color="#fff" />
      <Squash x={380} y={900} amt={spring(s, [T('n09'), T('y03')], 18, 6)}><Egg x={380} y={900} talk={yo} mood={s > T('y03') ? 'angry' : s > T('n09') ? 'shock' : 'neutral'} pose={s > T('y03') && s < T('l05') ? 'point' : 'down'} lookX={1} /><Older x={380} y={900} o={yrs} /></Squash>
    </SegK>
    {/* 5 the mailroom: Gus, the gold envelope, 6% + 3% = instant +50%, before taxes (S5 – S6) */}
    <SegK a={S5} b={S6} keys={[[S5, 960, 540, 0.95], [T('g01'), 1150, 520, 1.15], [T('g02'), 1000, 520, 1.0], [T('g03'), 1050, 520, 1.05], [T('y04'), 820, 560, 1.12], [T('g04'), 1150, 520, 1.15]]}>
      <Room tone="warm" window={false} lamp={1} /><Motes n={18} color={WARM} o={0.2} />
      {/* pigeon-hole wall */}
      <g transform="translate(1060,300)">{Array.from({length: 18}, (_, i) => <g key={i}><rect x={(i % 6) * 110} y={Math.floor(i / 6) * 100} width={104} height={94} fill="#5a4030" stroke={INK} strokeWidth={4} />
        <rect x={(i % 6) * 110 + 14} y={Math.floor(i / 6) * 100 + 40} width={76} height={40} fill={i === 9 ? GOLD : '#e8e2d4'} stroke={INK} strokeWidth={2} /></g>)}</g>
      <Cart x={1500} y={900} />
      <Squash x={1250} y={900} amt={spring(s, [T('g01'), T('g02'), T('g04')], 18, 6)}><Gus x={1250} y={900} talk={go} walk={s < S5 + 2.4 ? s * 7 : 0}
        pose={s > T('g01') && s < T('g02') ? 'hold' : s > T('g02') && s < T('g03') ? 'point' : s > T('g04') ? 'wave' : go > 0.3 && Math.sin(s * 2) > 0.3 ? 'shrug' : 'down'} lookX={-1} /></Squash>
      {s > T('g01') && s < T('g02') && <Env x={1110} y={720} s={0.55 * pop(s, T('g01', 0.3))} r={-8} glow={1} />}
      {s > T('g02') - 0.1 && s < T('g03') && <g>
        <Block x={760} y={760} h={240} c="#8fc4e8" txt="6%" p={prog(s, W('g02', 'six'), 0.4)} />
        <Block x={940} y={760} h={120} c={GOLD} txt="+3%" p={prog(s, W('g02', 'three'), 0.4)} />
        <Kin x={850} y={430} txt="+50%" t={W('g02', 'fifty')} size={130} color={PAY} />
        <Kin x={850} y={520} txt="the same day." t={W('g02', 'the same day')} size={56} color="#fff3d6" /></g>}
      {s > T('g03') - 0.1 && s < T('y04') + 0.3 && <g>
        <Kin x={820} y={420} txt="before taxes" t={T('g03', 0.1)} size={84} color="#9fe8b4" />
        <Kin x={820} y={520} txt="$250 saved ≈ $220 less pay*" t={W('g03', 'so your')} size={56} color="#fff3d6" />
        <text x={820} y={580} textAnchor="middle" fontFamily={HAND} fontSize={24} fill="#a8a2b0" opacity={prog(s, W('g03', 'so your'), 0.5)}>*12% tax bracket, before state tax</text></g>}
      {s > T('g04') - 0.2 && <Form x={830} y={520} s={0.7 * pop(s, T('g04'))} r={-4} pct="6%" />}
      <Squash x={430} y={900} amt={spring(s, [T('y04')], 18, 6)}><Egg x={430} y={900} talk={yo} mood={s > T('y04') ? 'determined' : 'worried'} pose={s > T('y04') && s < T('g04') ? 'shrug' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 6 the form: 6%, Lefty's last grab fails, paydays now go home, the 401(k) jar to ≈ $984K (S6 – S7) */}
    <SegK a={S6} b={S7} keys={[[S6, 1000, 560, 1.15], [T('l06'), 1250, 540, 1.2], [T('y05'), 820, 560, 1.15], [T('n12'), 960, 540, 1.0], [T('l07'), 1300, 540, 1.25], [T('n13'), 960, 520, 1.0]]}>
      <Office tone="day" /><Motes n={18} color={PAY} o={0.2} /><Desk x={1000} y={820} w={820} />
      {s < T('n12') && <Form x={1000} y={560} s={0.75} pct={s > signT - 0.6 ? '6%' : '0%'} sign={prog(s, signT, 1.0)} hi={prog(s, T('n11', 0.1), 0.5)} />}
      {s > T('l06') - 0.4 && s < T('n13') && <Lefty x={interpolate(s, [T('l06') - 0.4, T('l06')], [2100, 1520], clamp)} y={900} s={0.9} talk={lo} mood={s > T('l07') - 0.2 ? 'sad' : s > T('y05') ? 'shock' : 'sly'}
        sack={s > T('n12') ? 0.2 : 0.9} grab={s > T('l06') && s < T('y05') ? 0.9 : 0} lookX={-1} />}
      {s > T('n12') - 0.1 && s < T('n13') && <g>{[0, 1, 2, 3].map((k) => { const u = ((s - T('n12')) * 0.8 + k / 4) % 1;
        return <g key={k} opacity={Math.min(1, (1 - u) * 3)}><Env x={1300 - u * 600} y={500 - Math.sin(u * Math.PI) * 120} s={0.45} glow={0.5} /><Env x={1360 - u * 600} y={560 - Math.sin(u * Math.PI) * 120} s={0.4} pay /></g>; })}</g>}
      {s > T('n13') - 0.2 && <><FundJar x={1180} y={860} s={1.0 + prog(s, T('n13'), 2) * 0.2} lvl={0.2 + prog(s, T('n13'), 2.5) * 0.7} grow={prog(s, T('n13'), 1)} label="401(k)"
        amt={money(interpolate(s, [T('n13', 0.4), T('n13', 0.95)], [0, 984305], clamp))} />
        <Kin x={1180} y={320} txt="$250 + $125 = $375 a month" t={T('n13', 0.05)} size={60} color="#1e7a3e" />
        <Kin x={1560} y={600} txt="AGE 63" t={W('n13', 'at sixty')} size={72} color="#2f3646" /></>}
      <Squash x={560} y={900} amt={spring(s, [signT, T('y05'), T('n13')], 18, 6)}><Egg x={560} y={900} talk={yo} mood={s > T('y05') ? 'determined' : 'neutral'} band={s > T('y05') ? BAND : undefined}
        pose={s > T('y05') && s < T('n12') ? 'fist' : s > T('n13') ? 'wave' : s > T('n12') ? 'hold' : 'reach'} lookX={1} /></Squash>
    </SegK>
    {/* 7 title card */}
    {s > S7 && s < S8 + 0.3 && <AbsoluteFill style={{background: '#0b0a0d', opacity: interpolate(s, [S7, S7 + 0.6, S8 - 0.2, S8 + 0.3], [0, 1, 1, 0], clamp)}}>
      <svg width={1920} height={1080}><Motes n={20} color={GOLD} o={0.2} />
        <g transform="translate(760,900)"><Egg x={0} y={0} s={0.6} mood="smile" band={BAND} pose="hold" /></g>
        <g transform="translate(700,690) scale(0.3)"><Env x={0} y={0} glow={1} /></g>
        <Lefty x={1220 + (s - S7) * 60} y={900} s={0.45} mood="sad" sack={0.1} flip /></svg>
      <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 180, color: '#f2efe8', letterSpacing: 6}}>MATCH.</div>
      <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 52, color: '#ffe08a', opacity: interpolate(s, [S7 + 0.8, S7 + 1.8], [0, 1], clamp)}}>Free money only works if you pick it up.</div>
    </AbsoluteFill>}
    {/* 8 CTA: full video explanation, link in the description */}
    {s > S8 && <AbsoluteFill style={{background: '#0b0a0d', opacity: interpolate(s, [S8, S8 + 0.5], [0, 1], clamp)}}>
      <svg width={1920} height={1080}><Motes n={24} color={GOLD} o={0.2} />
        <g transform={`translate(420,960) scale(${0.75 * pop(s, S8 + 0.3)})`}><Egg x={0} y={0} mood="happy" band={BAND} pose="point" talk={0} lookX={1} lookY={0.6} /></g>
        <g transform={`translate(960,${830 + Math.abs(Math.sin(s * 4)) * 26})`} opacity={prog(s, S8 + 1.2, 0.4)}><path d="M-30,-70 L30,-70 L30,0 L70,0 L0,80 L-70,0 L-30,0 Z" fill={GOLD} stroke={INK} strokeWidth={6} /></g></svg>
      <div style={{position: 'absolute', top: 330, left: 460, right: 460, padding: '34px 20px', borderRadius: 30, border: `5px solid ${GOLD}`, background: 'rgba(232,194,58,0.08)', textAlign: 'center', fontFamily: HAND,
        transform: `scale(${pop(s, S8 + 0.4)})`}}>
        <div style={{fontSize: 92, color: '#f2efe8', lineHeight: 1.05}}>Watch the full video explanation</div>
        <div style={{fontSize: 56, color: '#ffe08a', marginTop: 18}}>auto-enrollment · vesting · every number</div></div>
      <div style={{position: 'absolute', top: 690, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 62, color: '#9fe8b4', opacity: prog(s, W('n15', 'the link'), 0.5)}}>link in the description ↓</div>
      <div style={{position: 'absolute', bottom: 40, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 24, color: '#8a8696', opacity: interpolate(s, [S8 + 2, S8 + 3], [0, 1], clamp)}}>Example: $50,000 salary, 50% match up to 6%, 7% growth a year, no raises · match formulas differ by employer · not financial advice</div>
    </AbsoluteFill>}
   </AbsoluteFill>
   {s < S7 && <Lines />}
   <Counter />
   <Vig o={0.5} /><Grain />
   <Audio src={staticFile('fin30-match/filmA_mix.wav')} />
  </AbsoluteFill>; };
