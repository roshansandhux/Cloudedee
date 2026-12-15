// fin28 version A – "RENT." a ~3-minute animated short film: quiet narrator + Percy (a percent-sign landlord living in his wallet) + hero + Pearl.
// Text on screen for every line (auto from the voice track), smoky lounge bed, SFX, premium motion (springs, squash, coin drips, keyed cameras, kinetic numbers).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import VO from './filmA_vo.json';
import {Bed, Blanket, lieX} from '../fin23-later/kit';
import {Egg, Room, InkDefs, FontFace, Grain, Vig, HAND, INK, WARM, COLD, FeedDefs, Motes, Say, Squash, spring, smooth, rnd,
  Street, Kin, Jar, Desk, Lamp, Plastic, Percy, Pearl, Building, Bank, Wallet, Drip, RaceBar, Suitcase, PURP, LILAC, GOLD, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';

export const A_DUR = 180;
type Ln = {id: string; who: string; t: number; t2: number; text: string};
const V = VO as {lines: Ln[]; percy: number[]; you: number[]; pearl: number[]};
const LN: Record<string, Ln> = Object.fromEntries(V.lines.map((l) => [l.id, l]));
const T = (id: string, fr = 0) => LN[id].t + (LN[id].t2 - LN[id].t) * fr;
const HITS: [number, number][] = [[T('p01'), 10], [T('n08'), 12], [T('p04', 0.4), 6], [T('r02', 0.5), 6], [T('n13'), 6]];
const BAND = '#3fbf6a';
const SAYC: Record<string, [number, number, string]> = {nar: [90, 56, '#f2efe8'], percy: [100, 60, '#d6c4ff'], you: [930, 48, '#f2efe8'], pearl: [100, 58, '#ffd9a0']};
const DAY = (t: number) => (t > 52.4 && t < 72) || (t > 104.6 && t < 134) || (t > 160.6 && t < 167.4);
const Lines: React.FC = () => <>{V.lines.map((l, i) => { const nx = V.lines[i + 1]; const t2 = Math.min(l.t2 + 0.9, nx ? nx.t - 0.1 : l.t2 + 2); const [y, sz, c] = SAYC[l.who];
  const dark = DAY(l.t) && l.who !== 'you';
  return <Say key={l.id} t={l.t} t2={t2} txt={l.text} y={y} size={sz} color={dark ? (l.who === 'percy' ? '#4a2a9a' : l.who === 'pearl' ? '#7a3a12' : '#2f3646') : c} />; })}</>;
const MONTH0 = T('n12'), MONTH18 = T('n13');
const counter = (s: number): string => {
  if (s < 9 || (s > 104.6 && s < 134) || s > 167.4) return '';
  if (s < 52.4) return 'OWES: $3,000 · RENT: $55/MONTH';
  if (s < 72) return 'SAVINGS: $1,000 · BANK PAYS: 0.39%';
  if (s < 104.6) return 'BORROWS AT 22% · SAVES AT 0.39%';
  if (s < 150) { const m = Math.round(interpolate(s, [MONTH0, MONTH18], [1, 18], clamp)); return `MONTH ${m} · PAYING $200`; }
  return 'SAVINGS: 4.4% · RENT GOES TO HIM';
};
const Counter: React.FC = () => { const {s} = useSec(); const cur = counter(s); if (!cur) return null;
  const col = cur.includes('MONTH') || cur.includes('4.4') ? '#9fe8b4' : cur.includes('RENT: $55') || cur.includes('22%') ? '#ff8a7a' : '#f2efe8';
  return <div style={{position: 'absolute', left: 54, top: 40, fontFamily: HAND, fontSize: 40, color: col, textShadow: '0 2px 8px rgba(0,0,0,0.8)'}}>{cur}</div>; };
const SegK: React.FC<{a: number; b: number; keys: [number, number, number, number][]; children: React.ReactNode}> = ({a, b, keys, children}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = interpolate(s, [a, a + 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  const x = g(1) + Math.sin(s * 0.6) * 5, y = g(2) + Math.cos(s * 0.45) * 3, z = g(3);
  return <AbsoluteFill style={{opacity: o}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const Bg: React.FC<{c1: string; c2: string; floor?: string}> = ({c1, c2, floor = '#0e0d12'}) => <><defs><linearGradient id={`g${c1.slice(1)}${c2.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
  <rect x={-800} y={-600} width={3520} height={1500} fill={`url(#g${c1.slice(1)}${c2.slice(1)})`} /><rect x={-800} y={880} width={3520} height={700} fill={floor} /></>;
const pop = (s: number, t: number) => prog(s, t, 0.3) * (1 + spring(s, [t], 18, 6) * 0.12);
const Envelope: React.FC<{x: number; y: number; s?: number; r?: number; txt: string; c?: string}> = ({x, y, s = 1, r = 0, txt, c = '#f6f3ea'}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <rect x={-120} y={-75} width={240} height={150} rx={8} fill={c} stroke={INK} strokeWidth={5} /><path d="M-120,-75 L0,10 L120,-75" stroke={INK} strokeWidth={4} fill="none" /><text x={0} y={58} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#c83a2a">{txt}</text></g>;
const Lease: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-80} y={-110 * open} width={160} height={220 * open} fill="#f6efd8" stroke={INK} strokeWidth={4} /><rect x={-92} y={-120 * open - 12} width={184} height={24} rx={12} fill="#e8dcb8" stroke={INK} strokeWidth={4} /><rect x={-92} y={110 * open - 12} width={184} height={24} rx={12} fill="#e8dcb8" stroke={INK} strokeWidth={4} />
  {open > 0.6 && <><text x={0} y={-60} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK}>LEASE</text>{[0, 1, 2, 3].map((i) => <path key={i} d={`M-60,${-20 + i * 24} L60,${-20 + i * 24}`} stroke="#b8b2a6" strokeWidth={3} />)}<text x={0} y={90} textAnchor="middle" fontFamily={HAND} fontSize={16} fill="#8a8476">(somewhere)</text></>}</g>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const po = V.percy[f] ?? 0, yo = V.you[f] ?? 0, pe = V.pearl[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  const month = interpolate(s, [MONTH0, MONTH18], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
   <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 1 night apartment: rent envelope, "not for his apartment – for money", $3,000 card (0–15.8) */}
    <SegK a={0} b={15.8} keys={[[0, 1000, 560, 1.35], [4.2, 960, 560, 1.15], [9.0, 1080, 560, 1.1], [15.8, 1150, 600, 1.25]]}>
      <Room tone="night" window={false} lamp={1} /><Motes n={18} color={WARM} o={0.2} /><Desk x={1100} y={800} w={900} /><Lamp x={1460} y={792} />
      <Envelope x={1100} y={640 - Math.sin(s * 2) * 6} r={-4} s={pop(s, 0.8)} txt={s > 4.4 ? 'RENT: MONEY' : 'RENT'} />
      {s > 4.6 && s < 9.4 && Array.from({length: 7}, (_, i) => { const p = ((s - 4.6) * 0.35 + i / 7) % 1; return <Coin key={i} x={760 + rnd(i) * 700} y={300 + Math.sin(p * Math.PI * 2 + i) * 40 - p * 60} r={20} />; })}
      {s > 9 && <g transform={`translate(1220,${560}) scale(${pop(s, 9)})`}><Plastic x={0} y={0} s={1.1} r={-6} col="#2a3a6a" name="CARD" bal={`$${Math.round(interpolate(s, [9.4, 12.6], [400, 3000], clamp)).toLocaleString('en-US')}`} /></g>}
      {s > 10.5 && [0, 1, 2].map((i) => { const p = pop(s, 10.6 + i * 0.6); return p > 0 ? <g key={i} transform={`translate(${830 + i * 120},${400 - i * 30}) rotate(${-8 + i * 6}) scale(${p})`}><rect x={-80} y={-24} width={160} height={48} rx={24} fill="#3a3946" stroke={INK} strokeWidth={4} /><text x={0} y={12} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#cfcbd6">later...</text></g> : null; })}
      <Squash x={520} y={900} amt={spring(s, [4.2, 9], 18, 6)}><Egg x={520} y={900} talk={yo} mood={s > 9 ? 'worried' : 'tired'} pose={s > 4.2 && s < 9 ? 'shrug' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 2 wallet close-up: Percy moves in (15.6–38.8) */}
    <SegK a={15.6} b={38.8} keys={[[15.6, 1060, 640, 1.4], [T('p01'), 1080, 600, 1.2], [T('p02'), 1100, 580, 1.08], [T('y01'), 820, 620, 1.12], [T('p03'), 1120, 580, 1.12]]}>
      <Bg c1="#2a2236" c2="#121016" floor="#1c1822" /><Motes n={22} color={LILAC} o={0.2} />
      <rect x={-200} y={880} width={2400} height={30} fill="#3a2e44" />
      <Wallet x={1150} y={900} s={1.2} />
      <g transform={`translate(1150,${900 - 220 * prog(s, 16, 0.6)}) scale(${0.3 + 0.7 * prog(s, 16, 0.6) + spring(s, [16.6], 16, 5) * 0.08})`}><Percy x={0} y={0} s={0.95} talk={po} mood={s > T('y01') && s < T('p03') ? 'sly' : 'smug'} tip={prog(s, T('p01'), 0.4) - prog(s, T('p01') + 1, 0.4)} /></g>
      {s > T('p02', 0.2) && <g transform={`translate(1500,${420}) rotate(6) scale(${pop(s, T('p02', 0.2))})`}><rect x={-150} y={-110} width={300} height={220} fill="#f6f3ea" stroke={INK} strokeWidth={5} /><text x={0} y={-60} textAnchor="middle" fontFamily={HAND} fontSize={32} fill="#5a6070">RENT DUE</text><text x={0} y={20} textAnchor="middle" fontFamily={HAND} fontSize={80} fill="#c83a2a">$55</text><text x={0} y={80} textAnchor="middle" fontFamily={HAND} fontSize={28} fill="#5a6070">every month</text></g>}
      {s > T('p03', 0.4) && <g transform={`translate(1520,${420}) scale(${pop(s, T('p03', 0.4))})`}><circle r={86} fill="#f6f3ea" stroke={INK} strokeWidth={6} /><path d={`M0,0 L${Math.sin(s * 4) * 62},${-Math.cos(s * 4) * 62} M0,0 L${Math.sin(s * 0.4) * 40},${-Math.cos(s * 0.4) * 40}`} stroke={INK} strokeWidth={6} strokeLinecap="round" /><text x={0} y={130} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={GOLD}>time = $</text></g>}
      <Squash x={540} y={900} amt={spring(s, [T('p01'), T('y01')], 18, 6)}><Egg x={540} y={900} talk={yo} mood={s > T('y01') ? 'angry' : s > T('p01') ? 'shock' : 'neutral'} pose={s > T('y01') && s < T('p03') ? 'shrug' : s > T('p01') ? 'guard' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 3 night: asleep, coins drip into Percy's tiny bed (38.8–52.6) */}
    <SegK a={38.8} b={52.6} keys={[[38.8, 900, 600, 1.2], [T('n04', 0.6), 1100, 640, 1.35], [T('n05'), 960, 560, 1.0]]}>
      <Room tone="night" /><Bed x={760} y={860} w={820} /><Egg x={lieX(760, 820)} y={776} tilt={-90} body={false} mood="tired" lookY={-1} lookX={1} /><Blanket x={760} y={860} w={820} />
      <text x={520} y={560} fontFamily={HAND} fontSize={46} fill="#cfcbd6" opacity={0.6 + 0.4 * Math.sin(s * 2)}>z z z</text>
      <Wallet x={1380} y={900} s={0.7} />
      {[0, 1, 2].map((i) => <Drip key={i} x={1340 + i * 30} y={520} period={1.4} off={i * 0.45} />)}
      <g transform="translate(1450,750)"><Percy x={0} y={0} s={0.5} talk={0} mood="happy" keys={false} /></g>
      <Kin x={1100} y={500} txt="$1.81 a day" t={T('n04', 0.15)} size={90} color={GOLD} t2={T('n05')} />
      <Kin x={1100} y={480} txt="$660 a year" t={T('n05', 0.1)} size={100} color="#ff8a7a" />
      <Kin x={1100} y={570} txt="...and still owes $3,000" t={T('n05', 0.55)} size={56} color="#fff" />
    </SegK>
    {/* 4 big bank daylight: savings 0.39% (52.4–72) */}
    <SegK a={52.4} b={72.2} keys={[[52.4, 960, 520, 0.95], [T('n07'), 760, 560, 1.25], [T('y02'), 700, 600, 1.15]]}>
      <Street tone="day" scroll={0} /><Bank x={960} y={880} s={1.0} hiL={prog(s, T('n07'), 0.5)} />
      <Kin x={780} y={320} txt="$3.90 / year" t={T('n07', 0.75)} size={88} color="#2a6a46" t2={T('y02', 0.2)} />
      {s > T('y02') && <g transform={`translate(${430},${730}) rotate(${Math.sin(s * 3) * 5}) scale(${pop(s, T('y02'))})`}><path d="M-50,10 L50,10 L40,-14 L-40,-14 Z" fill="#e8c27a" stroke={INK} strokeWidth={4} /><path d="M-44,-10 L44,-10" stroke="#5fd08a" strokeWidth={6} /><path d="M-40,-14 Q0,-50 40,-14" fill="#e8c27a" stroke={INK} strokeWidth={4} /></g>}
      <Squash x={600} y={900} amt={spring(s, [T('n07'), T('y02')], 18, 6)}><Egg x={600} y={900} walk={s < 55 ? s * 8 : 0} talk={yo} mood={s > T('y02') ? 'sad' : 'neutral'} pose={s > T('y02') ? 'hold' : 'down'} lookX={1} lookY={-0.4} /></Squash>
    </SegK>
    {/* 5 both windows: 0.39% vs 22%, Percy on the steps, the doubling race (72–104.6) */}
    <SegK a={72} b={104.8} keys={[[72, 760, 560, 1.2], [T('n08', 0.8), 1160, 560, 1.25], [T('n09', 0.5), 960, 520, 0.95], [T('p04'), 1150, 640, 1.15], [T('n10'), 960, 540, 1.0]]}>
      {s < T('n10') && <><Bg c1="#20283a" c2="#0e1016" floor="#16181e" /><Motes n={16} color={GOLD} o={0.18} /><Bank x={960} y={880} s={1.0} hiL={s < T('n09', 0.5) ? 0 : 1} hiR={prog(s, T('n08', 0.6), 0.4)} />
        {s > T('n09', 0.55) && <g opacity={prog(s, T('n09', 0.55), 0.5)}><path d="M780,620 Q960,480 1140,620" stroke={GOLD} strokeWidth={8} fill="none" strokeDasharray="18 14" /><path d="M1140,620 l-30,-4 l12,-24" fill={GOLD} /></g>}
        {s > T('p04') - 0.4 && <g transform={`translate(1220,${890}) scale(${pop(s, T('p04') - 0.4)})`}><Percy x={0} y={0} s={0.7} talk={po} mood="happy" /></g>}
        <Kin x={1000} y={480} txt="56× the price." t={T('p04', 0.25)} size={110} color="#ff8a7a" />
        <Squash x={420} y={900} amt={spring(s, [T('n08')], 18, 6)}><Egg x={420} y={900} talk={yo} mood={s > T('n08') ? 'shock' : 'neutral'} lookX={1} lookY={-0.4} /></Squash></>}
      {s >= T('n10') && <><Bg c1="#1c1a26" c2="#0c0b10" floor="#141218" /><Motes n={18} color={LILAC} o={0.16} />
        <RaceBar x={460} y={420} w={1000} label="his debt at 22% doubles in" years="≈ 3.5 years" fill={prog(s, T('n10', 0.05), 1.2)} c={DEBT} />
        <RaceBar x={460} y={640} w={1000} label="his savings at 0.39% double in" years="≈ 178 years" fill={prog(s, T('n10', 0.55), 6) * 0.02} c={PAY} />
        {s > T('n10', 0.7) && [0, 1, 2].map((i) => <g key={i} transform={`translate(${520 + i * 50},${700 + ((s * 30 + i * 20) % 40)})`}><path d="M0,0 q10,-20 20,0" stroke="#9fe8b4" strokeWidth={4} fill="none" /></g>)}
        <Squash x={260} y={940} amt={spring(s, [T('y03')], 18, 6)}><Egg x={260} y={940} s={0.85} talk={yo} mood={s > T('y03') ? 'tired' : 'worried'} pose={s > T('y03') ? 'shrug' : 'down'} lookX={1} /></Squash></>}
    </SegK>
    {/* 6 Pearl's building: evict the expensive tenant (104.6–134) */}
    <SegK a={104.6} b={134.2} keys={[[104.6, 960, 520, 0.95], [T('r01'), 1100, 560, 1.15], [T('r02', 0.5), 1050, 560, 1.05], [T('y04'), 700, 600, 1.15], [T('p05'), 1450, 640, 1.2]]}>
      <Street tone="day" scroll={0} /><Building x={960} y={880} s={0.95} />
      <Squash x={1280} y={900} amt={spring(s, [T('r02', 0.5)], 18, 6)}><Pearl x={1280} y={900} talk={pe} pose={s > T('r02', 0.45) && s < T('y04') ? 'point' : pe > 0.3 && Math.sin(s * 2) > 0.4 ? 'shrug' : 'down'} lookX={-1} /></Squash>
      <Kin x={960} y={985} txt="evict your most expensive tenant" t={T('r02', 0.05)} size={58} color="#fff3d6" t2={T('r02', 0.45)} />
      <Kin x={960} y={985} txt="paying off 22% = earning 22%. guaranteed." t={T('r02', 0.45)} size={58} color="#fff3d6" t2={T('y04')} />
      {s > T('p05') - 0.5 && <g transform={`translate(1620,${900}) scale(${pop(s, T('p05') - 0.5)})`}><Percy x={0} y={0} s={0.75} talk={po} mood="sly" keys={false} /><Lease x={-110} y={-120} s={0.6} open={prog(s, T('p05', 0.3), 0.4)} /></g>}
      <Squash x={560} y={900} amt={spring(s, [T('y04')], 18, 6)}><Egg x={560} y={900} walk={s < 107 ? s * 8 : 0} talk={yo} mood={s > T('y04') ? 'determined' : 'neutral'} pose={s > T('y04') && s < T('p05') ? 'fist' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 7 payoff: $200 a month, Percy packs his suitcase (134–150) */}
    <SegK a={134} b={150.2} keys={[[134, 960, 560, 1.0], [T('n13'), 1200, 620, 1.12], [T('p06'), 1300, 640, 1.2]]}>
      <Room tone="warm" window={false} lamp={1} /><Motes n={18} color={PAY} o={0.2} />
      <g transform="translate(900,540)"><Plastic x={0} y={0} s={1.1} r={-4} col="#2a3a6a" name="CARD" bal={`$${Math.max(0, Math.round(3000 * (1 - month))).toLocaleString('en-US')}`} dead={prog(s, MONTH18, 0.6)} /></g>
      {s < MONTH18 && Array.from({length: 6}, (_, i) => { const p = ((s - MONTH0) * 0.6 + i / 6) % 1; return s > MONTH0 ? <Coin key={i} x={480 + p * 380} y={640 - Math.sin(p * Math.PI) * 180} r={16} /> : null; })}
      <g transform={`translate(${1440 + interpolate(s, [T('p06', 0.6), T('p06') + 5], [0, 700], clamp)},900)`}><Percy x={0} y={0} s={interpolate(month, [0, 1], [0.75, 0.5], clamp)} talk={po} mood={s > MONTH18 ? 'sad' : 'shock'} keys={s < MONTH18} suitcase={s > MONTH18} walk={s > T('p06', 0.6) ? s * 10 : 0} /></g>
      <Kin x={960} y={400} txt="$200 a month. every month." t={T('n12', 0.1)} size={80} color="#9fe8b4" t2={T('n13')} />
      <Kin x={960} y={400} txt="month 18: $0." t={T('n13', 0.2)} size={110} color="#9fe8b4" />
      <Squash x={360} y={900} amt={spring(s, [MONTH18], 18, 6)}><Egg x={360} y={900} talk={yo} mood={s > MONTH18 ? 'happy' : 'determined'} band={BAND} pose={s > MONTH18 ? 'wave' : 'hold'} lookX={1} /></Squash>
    </SegK>
    {/* 8 the money changes direction: 4.4% jar, Pearl's stoop (150–167.6) */}
    <SegK a={150} b={167.6} keys={[[150, 960, 560, 1.05], [T('n15'), 1100, 600, 1.12], [T('r03'), 960, 560, 1.0]]}>
      {s < T('r03') - 0.2 ? <><Bg c1="#13231a" c2="#0b0c0d" floor="#131614" /><Motes n={24} color={PAY} o={0.2} />
        <Jar x={1200} y={880} s={1.5} lvl={interpolate(s, [150.4, 160.6], [0.1, 0.7], clamp)} label="4.4% SAVINGS" amt={`$${Math.round(interpolate(s, [150.4, 160.6], [1000, 2200], clamp)).toLocaleString('en-US')}`} />
        {Array.from({length: 8}, (_, i) => { const p = ((s - 150) * 0.8 + i / 8) % 1; return <g key={i} opacity={1 - p}><Coin x={1290 + rnd(i) * 40} y={250 + p * 240} r={18} /></g>; })}
        <path d={`M520,720 Q860,${520 + Math.sin(s * 2) * 10} 1060,620`} stroke={PAY} strokeWidth={8} fill="none" strokeDasharray="18 14" strokeDashoffset={-s * 60} />
        <Kin x={680} y={380} txt="same $200. new direction." t={T('n14', 0.2)} size={80} color="#9fe8b4" t2={T('n15')} />
        <Kin x={680} y={380} txt="4.4% → now money pays HIM" t={T('n15', 0.2)} size={80} color={GOLD} />
        <Squash x={420} y={900} amt={spring(s, [T('n14')], 18, 6)}><Egg x={420} y={900} talk={yo} mood="happy" band={BAND} pose="point" lookX={1} /></Squash></>
      : <><Street tone="dusk" scroll={0} /><Building x={1000} y={880} s={0.9} lit={0.5} />
        <Squash x={1320} y={900} amt={spring(s, [T('r03')], 18, 6)}><Pearl x={1320} y={900} talk={pe} pose={pe > 0.3 ? 'shrug' : 'down'} lookX={-1} /></Squash>
        <g transform={`translate(640,${520}) scale(${1.5 * pop(s, T('r03', 0.3))})`}><rect x={-160} y={-44} width={320} height={88} rx={14} fill="#f6f3ea" stroke={INK} strokeWidth={5} /><text x={0} y={-8} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#5a6070">INTEREST PAID TO YOU</text><text x={0} y={30} textAnchor="middle" fontFamily={HAND} fontSize={38} fill="#2a8a4e">+ $3.67</text></g>
        <Egg x={640} y={900} talk={yo} mood="happy" band={BAND} pose="hold" lookX={1} /></>}
    </SegK>
    {/* end card */}
    {s > 167.4 && <AbsoluteFill style={{background: '#0b0a0d', opacity: interpolate(s, [167.4, 168], [0, 1], clamp)}}>
      <svg width={1920} height={1080}><Motes n={20} color={LILAC} o={0.2} />
        <g transform="translate(760,900)"><Egg x={0} y={0} s={0.6} mood="smile" band={BAND} /></g>
        <g transform={`translate(${1250 + (s - 167.4) * 40},900)`}><Percy x={0} y={0} s={0.32} mood="sad" keys={false} suitcase walk={s * 9} /></g></svg>
      <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 180, color: '#f2efe8', letterSpacing: 6}}>RENT.</div>
      <div style={{position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 52, color: '#d6c4ff', opacity: interpolate(s, [168.4, 169.4], [0, 1], clamp)}}>Stop paying rent on money. Start collecting it.</div>
      <div style={{position: 'absolute', bottom: 40, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 24, color: '#8a8696', opacity: interpolate(s, [171, 172], [0, 1], clamp)}}>Example: $3,000 at 22% APR · FDIC avg savings ≈ 0.39%, top high-yield ≈ 4.4% (Dec 2026) · not financial advice</div>
    </AbsoluteFill>}
   </AbsoluteFill>
   <Lines />
   <Counter />
   <Vig o={0.55} /><Grain />
   <Audio src={staticFile('fin28-rent/filmA_mix.wav')} />
  </AbsoluteFill>; };
