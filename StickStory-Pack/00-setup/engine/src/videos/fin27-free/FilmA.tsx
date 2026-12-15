// fin27 version A – "FREE." a ~3-minute animated short film: quiet narrator + the Fours (tiny price tags that split everything) + hero + Mo.
// Text on screen for every line (auto from the voice track), pizzicato bed, SFX, premium motion (springs, squash, poofs, keyed cameras, kinetic numbers).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import VO from './filmA_vo.json';
import {Egg, Room, Card, InkDefs, FontFace, Grain, Vig, HAND, INK, WARM, COLD, FeedDefs, Motes, Say, Squash, spring, rnd, smooth,
  Street, Kin, Jar, Desk, Lamp, Four, Fours, Mo, Sneaker, Item, Checkout, Calendar, Shopfront, Shelf, TAGC, PINK, SUN, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';

export const A_DUR = 180;
type Ln = {id: string; who: string; t: number; t2: number; text: string};
const V = VO as {lines: Ln[]; four: number[]; you: number[]; mo: number[]};
const LN: Record<string, Ln> = Object.fromEntries(V.lines.map((l) => [l.id, l]));
const T = (id: string, fr = 0) => LN[id].t + (LN[id].t2 - LN[id].t) * fr;
const HITS: [number, number][] = [[8.6, 8], [T('n08'), 14], [T('q07'), 6], [T('o02', 0.6), 6], [T('q09'), 6]];
const BAND = '#3fbf6a';
const SAYC: Record<string, [number, number, string]> = {nar: [90, 56, '#f2efe8'], four: [100, 64, '#ffb3d0'], you: [930, 48, '#f2efe8'], mo: [100, 58, '#ffd9a0']};
const Lines: React.FC = () => <>{V.lines.map((l, i) => { const nx = V.lines[i + 1]; const t2 = Math.min(l.t2 + 0.9, nx ? nx.t - 0.1 : l.t2 + 2); const [y, sz, c] = SAYC[l.who];
  let txt = l.text; if (l.who === 'four') txt = txt.toLowerCase();
  const dark = l.t > 97 && l.t < 119 || l.t > 160.4;   // daylight shop + street scenes: darker ink
  return <Say key={l.id} t={l.t} t2={t2} txt={txt} y={y} size={sz} color={dark && l.who !== 'you' ? (l.who === 'four' ? '#b02a62' : l.who === 'mo' ? '#6a3a12' : '#2f3646') : c} />; })}</>;
const counter = (s: number): string => {
  if (s < 12.8 || (s > 91 && s < 119.4) || s > 160) return '';
  if (s < 31) return 'PLANS: 1 · TODAY: $50';
  if (s < 45.8) { const n = s < 34.4 ? 2 : s < 37.6 ? 3 : s < 41.4 ? 4 : 5; return `PLANS: ${n}`; }
  if (s < 91) return 'PLANS: 5 · DUE FRIDAY: $205';
  if (s < 137.8) { const k = Math.min(3, Math.floor(interpolate(s, [132.6, 137.6], [1, 3.99], clamp))); return s < 132.6 ? 'RULE: ONE PLAN AT A TIME' : `FRIDAY ${k + 1} OF 4 · PAID`; }
  return `FRIDAY JAR: $${Math.round(interpolate(s, [142.2, 148.4], [0, 820], clamp) / 205) * 205}`;
};
const Counter: React.FC = () => { const {s} = useSec(); const cur = counter(s); if (!cur) return null;
  const col = cur.includes('JAR') || cur.includes('PAID') || cur.includes('RULE') ? '#9fe8b4' : cur.includes('205') ? '#ff8a7a' : '#f2efe8';
  return <div style={{position: 'absolute', left: 54, top: 40, fontFamily: HAND, fontSize: 40, color: col, textShadow: '0 2px 8px rgba(0,0,0,0.8)'}}>{cur}</div>; };
const SegK: React.FC<{a: number; b: number; keys: [number, number, number, number][]; children: React.ReactNode}> = ({a, b, keys, children}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = interpolate(s, [a, a + 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  const x = g(1) + Math.sin(s * 0.6) * 5, y = g(2) + Math.cos(s * 0.45) * 3, z = g(3);
  return <AbsoluteFill style={{opacity: o}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const Bg: React.FC<{c1: string; c2: string; floor?: string}> = ({c1, c2, floor = '#0e0d12'}) => <><defs><linearGradient id={`g${c1.slice(1)}${c2.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
  <rect x={-800} y={-600} width={3520} height={1500} fill={`url(#g${c1.slice(1)}${c2.slice(1)})`} /><rect x={-800} y={880} width={3520} height={700} fill={floor} /></>;
/** sneaker store: warm wall, shelves of shoes, display pedestal */
const Store: React.FC = () => <><Bg c1="#3a2a2a" c2="#1c1414" floor="#2a1e1a" /><Motes n={18} color={WARM} o={0.22} />
  {[300, 520].map((y, r) => <g key={r}><rect x={-200} y={y} width={2320} height={14} fill="#6a4a32" />{Array.from({length: 11}, (_, i) => <Sneaker key={i} x={-120 + i * 210 + r * 80} y={y - 4} s={0.5} col={['#c84a3a', '#5a7ad0', '#3fae6a', '#e8b84a', '#8a5aa0'][(i + r) % 5]} />)}</g>)}
  <rect x={760} y={700} width={420} height={180} rx={10} fill="#e9e2d6" stroke={INK} strokeWidth={5} /><path d="M680,880 L1260,880" stroke={INK} strokeWidth={4} /></>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const fo = V.four[f] ?? 0, yo = V.you[f] ?? 0, mo = V.mo[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  const buys = [T('q03'), T('q04'), T('q05')];
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
   <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 1–2 the $200 sneakers, the Fours jump out of the price tag (0–21.8) */}
    <SegK a={0} b={21.8} keys={[[0, 960, 640, 1.45], [3.8, 900, 600, 1.2], [8.6, 1000, 560, 1.15], [12.8, 1000, 560, 1.05], [18.2, 820, 600, 1.2], [21.8, 900, 580, 1.1]]}>
      <Store />
      <g transform={`translate(970,${700 - (s > 3.8 && s < 6 ? 0 : 0)})`}><Sneaker x={0} y={0} s={1.3} /></g>
      {s < 8.8 && <g transform={`translate(1110,${560}) rotate(${Math.sin(s * 2) * 6 + (s > 8 ? Math.sin(s * 40) * 10 : 0)})`}><path d="M0,-130 L60,-90 L60,30 L-60,30 L-60,-90 Z" fill="#f6f3ea" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-98} r={9} fill="#fff" stroke={INK} strokeWidth={3} /><text x={0} y={4} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={DEBT}>$200</text></g>}
      {s >= 8.6 && <Fours x={1150} y={620} s={0.9} t={8.6} talk={fo} mood={s > 18.2 ? 'smug' : 'cheer'} amt={s > T('q02', 0.15) ? '$50' : '$200'} gap={110} />}
      <Squash x={600} y={900} amt={spring(s, [3.8, 8.6, 18.2], 18, 6)}><Egg x={600} y={900} talk={yo} mood={s > 18.2 ? 'happy' : s > 8.6 ? 'shock' : s > 3.8 ? 'sad' : 'neutral'} pose={s < 3.8 ? 'reach' : s < 8.6 ? 'down' : s < 18.2 ? 'guard' : 'up'} lookX={1} /></Squash>
      {s > 13 && s < 21.8 && <Kin x={1500} y={400} txt="4 x $50" t={T('q02', 0.2)} size={110} color={PINK} />}
    </SegK>
    {/* 3 checkout + yes again (21.8–30.8) */}
    <SegK a={21.6} b={30.8} keys={[[21.6, 1100, 580, 1.0], [24.6, 1100, 620, 1.15], [26.4, 960, 580, 0.95]]}>
      <Bg c1="#1c2030" c2="#0c0d12" /><Motes n={16} color={PINK} o={0.2} />
      <Checkout x={1100} y={580} s={0.8} pressed={prog(s, T('n03', 0.75), 0.3) * (s < T('n04') ? 1 : 0)} />
      {s > T('n03', 0.75) && Array.from({length: 10}, (_, i) => { const p = prog(s, T('n03', 0.75) + i * 0.03, 0.9); return p > 0 && p < 1 ? <circle key={i} cx={1100 + Math.cos(i) * 300 * p} cy={630 + Math.sin(i * 1.7) * 200 * p} r={10 * (1 - p)} fill={TAGC[i % 4]} /> : null; })}
      <Squash x={560} y={900} amt={spring(s, [T('n03', 0.75), T('n04', 0.5)], 18, 6)}><Egg x={560} y={900} mood="happy" pose={s > T('n04', 0.5) ? 'up' : 'phone'} lookX={1} prop={s > T('n04', 0.5) ? <g transform="translate(0,-10)"><rect x={-40} y={-30} width={80} height={50} rx={6} fill="#c84a3a" stroke={INK} strokeWidth={4} /></g> : undefined} /></Squash>
    </SegK>
    {/* 4 split montage – every buy spawns four more tags (30.8–45.6) */}
    <SegK a={30.6} b={45.6} keys={[[30.6, 960, 560, 1.05], [41.4, 900, 560, 1.12], [45.6, 960, 540, 1.0]]}>
      <Bg c1="#2a1f36" c2="#110c18" /><Motes n={22} color={SUN} o={0.2} />
      <Fours x={430} y={340} s={0.55} amt="$50" gap={90} seed={0} />
      {(['phones', 'ticket', 'grocery'] as const).map((k, i) => { const t = buys[i]; const p = prog(s, t, 0.3); if (p <= 0) return null; const x = 820 + i * 380;
        return <g key={k}><g transform={`translate(${x},430) scale(${p * (1 + spring(s, [t], 18, 6) * 0.15)})`}><Item k={k} x={0} y={0} s={1.2} /></g>
          <Fours x={x} y={720} s={0.55} amt={['$40', '$60', '$25'][i]} gap={90} t={t + 0.4} talk={fo} seed={i + 1} mood="cheer" /></g>; })}
      {s > T('y02') - 0.3 && <Fours x={430} y={720} s={0.55} amt="$30" gap={90} t={T('y02') - 0.3} seed={3} />}
      <g transform={`translate(430,560) scale(${prog(s, T('y02') - 0.3, 0.3)})`}><Item k="jacket" x={0} y={0} s={0.9} /></g>
      <Squash x={170} y={900} amt={spring(s, [T('y02')], 18, 6)}><Egg x={170} y={900} s={0.8} talk={yo} mood="happy" pose={s > T('y02') ? 'up' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 5 $820 + the calendar (45.6–58.2) */}
    <SegK a={45.4} b={58.2} keys={[[45.4, 960, 560, 1.0], [T('n06'), 1050, 520, 1.15], [T('n06', 0.8), 1150, 460, 1.3]]}>
      <Room tone="night" window={false} lamp={1} /><Motes n={14} color={WARM} o={0.18} />
      <Calendar x={1150} y={480} s={0.95} hi={s > T('n06', 0.5) ? 1 : 0} />
      <Squash x={420} y={900} amt={spring(s, [T('n06', 0.6)], 18, 6)}><Egg x={420} y={900} mood={s > T('n06', 0.6) ? 'worried' : 'smile'} lookX={1} pose={s > T('n06', 0.6) ? 'chin' : 'down'} /></Squash>
      {s < T('n06') && <Kin x={600} y={470} txt="$820" t={T('n05', 0.6)} size={170} color={DEBT} />}
    </SegK>
    {/* 6 Friday: knock knock, $160 vs $205, bounce, fees (58.2–91) */}
    <SegK a={58} b={91} keys={[[58, 960, 560, 1.0], [T('n07'), 1100, 520, 1.12], [T('n08'), 1150, 520, 1.2], [T('q07'), 1250, 600, 1.1], [T('y03'), 760, 640, 1.3], [T('n10'), 960, 560, 1.0]]}>
      <Room tone="blue" window={false} lamp={0} /><Motes n={14} color={COLD} o={0.18} />
      <rect x={1340} y={260} width={300} height={620} fill="#5a3022" stroke={INK} strokeWidth={6} /><circle cx={1600} cy={580} r={12} fill="#e8b84a" />
      {[0, 1, 2, 3, 4].map((g) => <Fours key={g} x={1500 + (g % 2) * 90} y={900 - g * 8} s={0.42} gap={60} seed={g} amt={['$50', '$40', '$60', '$25', '$30'][g]} talk={fo} mood={s > T('q07') ? 'smug' : 'cheer'} t={58.4 + g * 0.2} />)}
      {s > T('n07') && <g transform={`translate(860,500) scale(${prog(s, T('n07'), 0.3) * 0.9})`} opacity={1 - prog(s, T('n10') - 0.2, 0.4)}><rect x={-230} y={-200} width={460} height={400} rx={30} fill="#141418" stroke={INK} strokeWidth={6} /><rect x={-210} y={-180} width={420} height={360} rx={16} fill="#e9eef4" />
        <text x={0} y={-120} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#5a6070">CHECKING</text><text x={0} y={-50} textAnchor="middle" fontFamily={HAND} fontSize={80} fill={INK}>$160</text>
        <text x={0} y={20} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={DEBT}>DUE TODAY: $205</text>
        {s > T('n08') && <g transform={`translate(0,${100 - spring(s, [T('n08')], 16, 5) * 40})`}><rect x={-180} y={-34} width={360} height={68} rx={12} fill={DEBT} /><text x={0} y={14} textAnchor="middle" fontFamily={HAND} fontSize={36} fill="#fff">PAYMENT FAILED</text></g>}</g>}
      {s > T('n09') && [['LATE FEE', '$10', 0], ['BANK FEE', '$35', 1]].map(([a, b, i]) => { const t = T('n09', (i as number) * 0.5); const p = prog(s, t, 0.5);
        return <g key={a as string} transform={`translate(${720 + (i as number) * 300},${-200 + p * 820}) rotate(${(i as number) ? 8 : -10})`} opacity={p > 0 ? 1 - prog(s, T('n10') - 0.2, 0.4) : 0}><rect x={-120} y={-70} width={240} height={140} rx={8} fill="#f6f3ea" stroke={INK} strokeWidth={4} />
          <text x={0} y={-16} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#5a6070">{a}</text><text x={0} y={42} textAnchor="middle" fontFamily={HAND} fontSize={56} fill={DEBT}>{b}</text></g>; })}
      <Squash x={520} y={900} amt={spring(s, [T('n08'), T('y03')], 18, 6)}><Egg x={520} y={900} talk={yo} mood={s > T('n08') ? 'sad' : 'worried'} sweat={s > T('n08')} pose={s > T('y03') ? 'shrug' : 'phone'} lookX={1} /></Squash>
      {s > T('n10') && <><Kin x={960} y={420} txt="interest: 0%" t={T('n10', 0.05)} size={84} color="#9fe8b4" /><Kin x={960} y={540} txt="plan: not free" t={T('n10', 0.5)} size={84} color={DEBT} /></>}
    </SegK>
    {/* 7 47 out of 100 (91–97) */}
    <SegK a={90.8} b={97} keys={[[90.8, 960, 540, 1.0], [97, 960, 540, 1.06]]}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#121216" />
      {Array.from({length: 100}, (_, i) => { const p = prog(s, 91.2 + i * 0.01, 0.3); const on = s > 92.6 && i < 47; const x = 600 + (i % 10) * 80, y = 300 + Math.floor(i / 10) * 70;
        return <g key={i} transform={`translate(${x},${y - (on ? Math.abs(Math.sin(s * 5 + i)) * 5 : 0)}) scale(${0.18 * p})`}><Egg x={0} y={0} mood={on ? 'worried' : 'neutral'} glow={on ? DEBT : undefined} /></g>; })}
      <Kin x={960} y={1010} txt="47% paid late in the past year" t={92.6} size={60} color="#ff8a7a" />
    </SegK>
    {/* 8 Mo's shop: LAYAWAY (97–119.4) */}
    <SegK a={96.8} b={102.8} keys={[[96.8, 900, 520, 1.0], [102.8, 760, 560, 1.25]]}>
      <Street tone="day" scroll={0} /><Shopfront x={900} y={880} />
      <Squash x={1560} y={900} amt={0}><Egg x={1560} y={900} walk={s < 100 ? s * 8 : 0} mood="neutral" lookX={-1} /></Squash>
    </SegK>
    <SegK a={102.6} b={119.4} keys={[[102.6, 960, 560, 1.05], [T('y04'), 760, 600, 1.15], [T('o02'), 1100, 560, 1.1], [T('o02', 0.6), 960, 560, 1.0]]}>
      <Bg c1="#f0dcb0" c2="#d8c090" floor="#8a6a4a" /><Motes n={18} color={WARM} o={0.3} />
      <Shelf x={1300} y={640} /><rect x={900} y={700} width={720} height={40} rx={8} fill="#7a5a3a" stroke={INK} strokeWidth={5} /><rect x={920} y={740} width={680} height={160} fill="#5a4230" stroke={INK} strokeWidth={5} />
      <g transform="translate(1180,700)"><rect x={-90} y={-60} width={180} height={60} fill="#5a7ad0" stroke={INK} strokeWidth={4} /><rect x={-40} y={-50} width={80} height={36} rx={4} fill="#f6f3ea" /><text x={0} y={-24} textAnchor="middle" fontFamily={HAND} fontSize={22} fill={INK}>PAID 1/4</text></g>
      <Mo x={1460} y={880} talk={mo} pose={s > T('o02', 0.55) ? 'point' : mo > 0.3 && Math.sin(s * 2) > 0.3 ? 'shrug' : 'down'} lookX={-1} />
      <Squash x={600} y={900} amt={spring(s, [T('y04')], 18, 6)}><Egg x={600} y={900} talk={yo} mood={s > T('o02', 0.6) ? 'smile' : 'worried'} pose={s > T('y04') && s < T('o02') ? 'shrug' : 'down'} lookX={1} /></Squash>
      <Kin x={960} y={990} txt="pay first. take it home after." t={T('o01', 0.3)} size={54} color="#6a3a12" t2={T('y04')} />
      <Kin x={960} y={990} txt="can't pay it once? can't pay it four times." t={T('o02', 0.55)} size={54} color="#b02a1a" />
    </SegK>
    {/* 9 the rule + Fridays clearing (119.4–137.8) */}
    <SegK a={119.2} b={137.8} keys={[[119.2, 900, 560, 1.15], [T('y05'), 820, 600, 1.2], [T('q08'), 1150, 600, 1.1], [T('n14'), 1150, 520, 1.05]]}>
      <Room tone="warm" window={false} lamp={1} /><Motes n={16} color={WARM} o={0.22} />
      {s < T('n14') ? <g transform={`translate(1000,430) rotate(-3) scale(${prog(s, 120, 0.4)})`}><rect x={-280} y={-170} width={560} height={340} fill="#fff27a" stroke={INK} strokeWidth={4} />
          <text x={0} y={-60} textAnchor="middle" fontFamily={HAND} fontSize={56} fill={INK}>ONE PLAN AT A TIME.</text><text x={0} y={30} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={INK}>only if I could</text><text x={0} y={90} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={INK}>pay it today.</text></g>
        : <Calendar x={1150} y={470} s={0.9} done={Math.floor(interpolate(s, [T('n14'), 137.6], [1, 4], clamp))} />}
      {[0, 1, 2, 3, 4].map((g) => { const d = [T('n14', 0.3), T('n14', 0.6), T('n14', 0.6), T('n14', 0.9), 137.4][g];
        return <Fours key={g} x={1480 + (g % 2) * 80} y={900 - g * 6} s={0.4} gap={56} seed={g} amt={['$50', '$40', '$60', '$25', '$30'][g]} talk={fo} mood={s > T('q08') ? 'sad' : 'shock'} poof={prog(s, d, 0.6)} />; })}
      <Squash x={520} y={900} amt={spring(s, [T('y05')], 18, 6)}><Egg x={520} y={900} talk={yo} mood="determined" band={BAND} pose={s > T('y05') && s < T('q08') ? 'point' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 10 the Friday jar (137.8–154.2) */}
    <SegK a={137.6} b={154.2} keys={[[137.6, 960, 560, 1.0], [T('n16'), 1000, 560, 1.1], [T('n17'), 960, 560, 1.0]]}>
      <Room tone="dawn" window={false} lamp={0} /><Motes n={20} color={PAY} o={0.25} />
      <Jar x={1180} y={880} s={1.6} lvl={interpolate(s, [142.2, 148.4], [0, 0.85], clamp)} label="FRIDAY JAR" amt={`$${Math.round(interpolate(s, [142.2, 148.4], [0, 820], clamp) / 205) * 205}`} />
      {s > 142.2 && s < 149 && Array.from({length: 10}, (_, i) => { const p = ((s - 142.2) * 0.9 + i / 10) % 1; return <Coin key={i} x={1180 + (rnd(i) - 0.5) * 140} y={260 + p * 420} r={18} />; })}
      {s < 142 && <Kin x={1180} y={300} txt="6 weeks later: no more tags." t={T('n15', 0.2)} size={64} color="#9fe8b4" />}
      <Squash x={600} y={900} amt={spring(s, [142.2, T('n17')], 18, 6)}><Egg x={600} y={900} mood="happy" band={BAND} pose={s > T('n17') ? 'up' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 11 paying once (154.2–160.6) */}
    <SegK a={154} b={160.8} keys={[[154, 1000, 600, 1.15], [T('y06'), 860, 620, 1.25]]}>
      <Store />
      <g transform={`translate(1300,${560 - (1 - prog(s, 154.4, 0.5)) * 60}) rotate(4)`} opacity={prog(s, 154.4, 0.4)}><path d="M-170,-220 L170,-220 L170,200 l-17,12 l-17,-12 l-17,12 l-17,-12 l-17,12 l-17,-12 l-17,12 l-17,-12 l-17,12 l-17,-12 l-17,12 l-17,-12 l-17,12 l-17,-12 l-17,12 l-17,-12 l-17,12 l-17,-12 l-17,12 l-17,-12 Z" fill="#f6f3ea" stroke={INK} strokeWidth={4} />
        <text x={0} y={-160} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#5a6070">RECEIPT</text><text x={-140} y={-80} fontFamily={HAND} fontSize={36} fill={INK}>SNEAKERS</text><text x={140} y={-80} textAnchor="end" fontFamily={HAND} fontSize={36} fill={INK}>$200.00</text>
        <text x={-140} y={-20} fontFamily={HAND} fontSize={30} fill="#5a6070">payments: 1</text>
        <g transform={`translate(0,90) rotate(-10) scale(${1 + spring(s, [155.2], 20, 6) * 0.2})`} opacity={prog(s, 155.2, 0.2)}><rect x={-150} y={-46} width={300} height={92} rx={10} fill="none" stroke={PAY} strokeWidth={8} /><text x={0} y={18} textAnchor="middle" fontFamily={HAND} fontSize={50} fill={PAY}>PAID IN FULL</text></g></g>
      <g transform="translate(1600,900)"><Four x={0} y={0} s={0.7} talk={fo} mood="shock" amt="$?" /></g>
      <Squash x={760} y={900} amt={spring(s, [T('y06')], 18, 6)}><Egg x={760} y={900} talk={yo} mood="smile" band={BAND} pose={s > T('y06') ? 'point' : 'hold'} lookX={1} prop={s < T('y06') ? <Sneaker x={0} y={0} s={0.4} /> : undefined} /></Squash>
    </SegK>
    {/* 12 dusk street, new sneakers (160.6–168.4) */}
    <SegK a={160.6} b={168.6} keys={[[160.6, 960, 560, 1.0], [168.6, 1000, 560, 1.05]]}>
      <Street tone="dusk" scroll={s * 90} />
      <Egg x={760} y={880} walk={s * 8} mood="smile" band={BAND} />
      <g transform="translate(760,880)"><Sneaker x={-14} y={-6} s={0.28} /></g>
      <g transform={`translate(${1700 - (s - 160.6) * 30},880)`}><Four x={0} y={0} s={0.35} mood="sad" amt="" /></g>
    </SegK>
    {/* end card */}
    {s > 168.2 && <AbsoluteFill style={{background: '#0b0a0d', opacity: interpolate(s, [168.2, 168.8], [0, 1], clamp)}}>
      <svg width={1920} height={1080}><Motes n={20} color={PINK} o={0.2} />
        <g transform="translate(760,900)"><Egg x={0} y={0} s={0.6} mood="smile" band={BAND} /></g><g transform="translate(1180,900)"><Fours x={0} y={0} s={0.3} gap={50} mood="sad" amt="" /></g></svg>
      <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 180, color: '#f2efe8', letterSpacing: 6}}>FREE.</div>
      <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 56, color: '#ffb3d0', opacity: interpolate(s, [169, 170], [0, 1], clamp)}}>Pay it once. Or wait.</div>
      <div style={{position: 'absolute', bottom: 40, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 24, color: '#8a8696', opacity: interpolate(s, [171, 172], [0, 1], clamp)}}>Example plans and fees. 47% paid late: LendingTree BNPL report 2026 · not financial advice</div>
    </AbsoluteFill>}
   </AbsoluteFill>
   <Lines />
   <Counter />
   <Vig o={0.55} /><Grain />
   <Audio src={staticFile('fin27-free/filmA_mix.wav')} />
  </AbsoluteFill>; };
