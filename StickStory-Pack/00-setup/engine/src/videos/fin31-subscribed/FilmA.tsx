// fin31 version A – "SUBSCRIBED." a ~2:40 animated short film: quiet narrator + Otto (a cheerful octopus in the phone; every forgotten
// subscription is one more arm on the hero's wallet) + hero (26) + Ida (street librarian, 41 years). Text on screen for every line,
// bubble-pop synth bed, SFX, premium motion (springs, squash, growing arms, receipts, counters). Last line = full-video CTA (owner rule 2026-12-15).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import VO from './filmA_vo.json';
import {Egg, Room, InkDefs, FontFace, Grain, Vig, HAND, INK, WARM, FeedDefs, Motes, Say, Squash, spring, smooth, Kin, Couch, BigPhone, FundJar,
  Otto, Ida, SubCard, SUBS, Library, Receipt, Notif, Wallet, OTTO, GOLD, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';

export const A_DUR = 160;
type Ln = {id: string; who: string; t: number; t2: number; text: string};
const V = VO as {lines: Ln[]; otto: number[]; you: number[]; ida: number[]};
const LN: Record<string, Ln> = Object.fromEntries(V.lines.map((l) => [l.id, l]));
const T = (id: string, fr = 0) => LN[id].t + (LN[id].t2 - LN[id].t) * fr;
const W = (id: string, word: string) => { const l = LN[id]; const k = l.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? l.t : l.t + (l.t2 - l.t) * (k / l.text.length); };
const BAND = '#3fbf6a';
const S2 = T('n04') - 0.3, S3 = T('n06') - 0.3, S4 = T('n09') - 0.4, S5 = T('n10') - 0.3, S6 = T('n12') - 0.3, S7 = T('n14') - 0.2, S8 = T('n15') - 0.3;
const HITS: [number, number][] = [[W('n08', 'two hundred'), 10], [T('o04'), 5], [T('i03', 0.5), 6], [T('o06'), 4]];
const DAY = (t: number) => t > S4 && t < S5;
const SAYC: Record<string, [number, number, string]> = {nar: [90, 56, '#f2efe8'], otto: [100, 58, '#e8d0ff'], you: [930, 48, '#f2efe8'], ida: [100, 58, '#ffd8e8']};
const Lines: React.FC = () => <>{V.lines.map((l, i) => { const nx = V.lines[i + 1]; const t2 = Math.min(l.t2 + 0.9, nx ? nx.t - 0.1 : l.t2 + 2); const [y, sz, c] = SAYC[l.who];
  const light = DAY(l.t) && l.who !== 'you';
  return <Say key={l.id} t={l.t} t2={t2} txt={l.text} y={y} size={sz} color={light ? (l.who === 'ida' ? '#7a2a5a' : '#2f3646') : c} />; })}</>;
/** how many subscriptions he has at time s (1 after the trial, grows to 11 during the montage) */
const ARMS_A = T('n04', 0.05), ARMS_B = T('n05', 0.6);
const nSubs = (s: number) => s < T('n03') ? (s > T('o01') ? 1 : 0) : interpolate(s, [ARMS_A, ARMS_B], [1, 11], clamp);
/** cancel times: the 6 cards Ida's question kills, in order gym, meal kit, shows, more shows, calm app, photo app */
const CANCEL = [3, 4, 0, 2, 6, 8];
const cancelT = (k: number) => [W('n10', 'the gym'), W('n10', 'the meal kit'), W('n10', 'two shows'), W('n10', 'never watched'), W('n10', 'two apps'), W('n10', 'apps, no') + 0.3][k];
const gone = (s: number) => { const g: number[] = Array(11).fill(0); CANCEL.forEach((i, k) => { g[i] = prog(s, cancelT(k), 0.6); }); return g; };
const monthly = (s: number) => { let v = 0; SUBS.forEach((d, i) => { if (i < Math.floor(nSubs(s) + 0.01)) v += d.p; }); return v; };
const counter = (s: number): string => {
  if (s < 2.5 || s > S7) return '';
  if (s < T('n03')) return 'AGE 26 · SUBSCRIPTIONS: 0';
  if (s < S4) { const n = Math.max(1, Math.floor(nSubs(s) + 0.01)); return `SUBSCRIPTIONS: ${n} · $${monthly(s).toFixed(2)} A MONTH`; }
  if (s < S5) return 'SUBSCRIPTIONS: 11 · $218.89 A MONTH';
  if (s < S6) { const left = 11 - Math.round(gone(s).reduce((a, b) => a + b, 0)); return `SUBSCRIPTIONS: ${left}`; }
  return 'SUBSCRIPTIONS: 5 · +$150 INVESTED A MONTH';
};
const Counter: React.FC = () => { const {s} = useSec(); const cur = counter(s); if (!cur) return null; const light = DAY(s);
  const col = cur.includes('INVESTED') ? '#9fe8b4' : cur.includes('218') || cur.includes(': 11') ? (light ? '#b8402a' : '#ffb3a8') : light ? '#2f3646' : '#f2efe8';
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
const Bar: React.FC<{x: number; y: number; h: number; c: string; top: string; lab: string; p: number}> = ({x, y, h, c, top, lab, p}) => p <= 0 ? null : <g transform={`translate(${x},${y})`}>
  <rect x={-90} y={-h * p} width={180} height={h * p} rx={12} fill={c} stroke={INK} strokeWidth={5} />
  <text x={0} y={-h * p - 24} textAnchor="middle" fontFamily={HAND} fontSize={64} fill={c} stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={p}>{top}</text>
  <text x={0} y={52} textAnchor="middle" fontFamily={HAND} fontSize={38} fill="#e8e4ee">{lab}</text></g>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const oo = V.otto[f] ?? 0, yo = V.you[f] ?? 0, io = V.ida[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  const arms = nSubs(s); const g = gone(s); const left = 11 - g.reduce((a, b) => a + b, 0);
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
   <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 1 the free trial: couch at night, phone, START FREE TRIAL, Otto climbs out and takes the wallet; day 8 (0 – S2) */}
    <SegK a={0} b={S2} keys={[[0, 1000, 560, 1.0], [T('n02'), 1150, 520, 1.25], [T('o01'), 1100, 540, 1.1], [T('y01'), 820, 580, 1.15], [T('o02'), 1150, 540, 1.15], [T('n03'), 960, 540, 1.0]]}>
      <Room tone="blue" window={false} lamp={0.6} /><Motes n={14} color="#c9b6ff" o={0.2} /><Couch x={700} y={900} s={1.1} col="#4a5a7a" />
      <Squash x={640} y={900} amt={spring(s, [T('n02', 0.8), T('o01')], 18, 6)}><Egg x={640} y={900} talk={yo} mood={s > T('n03') ? 'worried' : s > T('o01') ? 'shock' : 'smile'}
        pose={s < T('o01') ? 'hold' : s > T('y01') && s < T('o02') ? 'shrug' : 'down'} lookX={1} /></Squash>
      {/* the phone (big, floating) with the trial button */}
      <g transform={`translate(1160,${560 + Math.sin(s * 1.6) * 8})`}><BigPhone x={0} y={0} s={2.0} glow={1}>
        {s < T('n03') ? <g><text x={0} y={-60} textAnchor="middle" fontFamily={HAND} fontSize={17} fill="#3a3a5a">FREE TRIAL</text>
          <text x={0} y={-28} textAnchor="middle" fontFamily={HAND} fontSize={28} fill={INK}>7 DAYS</text>
          <text x={0} y={0} textAnchor="middle" fontFamily={HAND} fontSize={11} fill="#5a5a7a">cancel anytime*</text>
          <rect x={-40} y={20} width={80} height={30} rx={15} fill={s > T('n02', 0.6) ? PAY : OTTO} stroke={INK} strokeWidth={2} transform={`scale(${1 + spring(s, [T('n02', 0.6)], 18, 6) * 0.2})`} />
          <text x={0} y={41} textAnchor="middle" fontFamily={HAND} fontSize={16} fill="#fff">{s > T('n02', 0.6) ? 'STARTED ✓' : 'START'}</text>
          <text x={0} y={84} textAnchor="middle" fontFamily={HAND} fontSize={7} fill="#7a7a96">*then $15.99/month, auto-renews</text></g>
          : <g><text x={0} y={-40} textAnchor="middle" fontFamily={HAND} fontSize={22} fill={INK}>DAY 8</text><text x={0} y={10} textAnchor="middle" fontFamily={HAND} fontSize={26} fill={DEBT}>−$15.99</text></g>}
      </BigPhone></g>
      {s > T('o01') - 0.5 && <Otto x={1160} y={interpolate(s, [T('o01') - 0.5, T('o01') + 0.3], [700, 560], clamp)} s={0.62 * pop(s, T('o01') - 0.4)} talk={oo} mood={s > T('o02') ? 'smug' : 'happy'} arms={1} cards={s > T('n03')} lookX={-1} />}
      <Wallet x={interpolate(s, [T('o01', 0.6), T('o01', 0.95)], [740, 1000], clamp)} y={interpolate(s, [T('o01', 0.6), T('o01', 0.95)], [770, 520], clamp)} s={0.6} r={s > T('o01', 0.6) ? -14 : 0} />
      {s > T('n02', 0.2) && s < T('n03') && <Kin x={1160} y={300} txt="7 days. free." t={T('n02', 0.2)} size={72} color="#cfe2ff" t2={T('o01')} />}
      {s > T('n03') - 0.1 && <g transform={`translate(1160,270) scale(${pop(s, T('n03'))})`}><Notif x={0} y={0} title="Subscription renewed" sub="−$15.99 · auto-renew" /></g>}
      {s > W('n03', 'whole idea') && <Kin x={640} y={440} txt="that was the idea." t={W('n03', 'whole idea')} size={58} color="#e8d0ff" rot={-4} />}
    </SegK>
    {/* 2 the montage: one new arm per subscription, Otto grows, hugs him; small prices (S2 – S3) */}
    <SegK a={S2} b={S3} keys={[[S2, 1060, 560, 1.15], [T('n04', 0.6), 1040, 520, 1.0], [T('o03'), 1100, 520, 0.95], [T('n05'), 960, 500, 1.0]]}>
      <Bg c1="#2a1e3e" c2="#110c18" floor="#160f1e" /><Motes n={26} color="#e8d0ff" o={0.2} speed={2} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <circle key={k} cx={200 + k * 230} cy={980 - ((s * 60 + k * 120) % 900)} r={8 + (k % 3) * 4} fill="none" stroke="#c9b6ff" strokeWidth={3} opacity={0.3} />)}
      <Otto x={1160} y={900} s={0.95 + arms * 0.03} talk={oo} mood={s > T('o03') ? 'happy' : 'smug'} arms={arms} cards puff={arms / 11} hug={s > T('o03', 0.5) && s < T('n05') ? 0.6 : 0} lookX={-1} />
      <Squash x={520} y={900} amt={spring(s, [ARMS_A + 0.5, T('o03', 0.5)], 18, 6)}><Egg x={520} y={900} talk={yo} mood={s > T('o03', 0.5) ? 'worried' : 'neutral'} pose={s < T('n05') ? 'hold' : 'down'} lookX={1} /></Squash>
      {s > T('n05') - 0.1 && <g>{[0, 6, 1, 8, 5].map((i, k) => <SubCard key={k} x={330 + k * 120} y={430 - Math.sin(s * 2 + k) * 10} s={0.8 * pop(s, T('n05', 0.1) + k * 0.15)} r={(k - 2) * 6} i={i} />)}</g>}
      <Kin x={560} y={300} txt="nobody gets scared of $11.99" t={W('n05', 'nobody')} size={58} color="#fff3d6" />
    </SegK>
    {/* 3 the friend's question at a diner booth, the guess vs reality, the receipt adds up to $218.89 (S3 – S4) */}
    <SegK a={S3} b={S4} keys={[[S3, 960, 560, 1.05], [T('y02'), 760, 580, 1.15], [T('n07'), 960, 520, 1.0], [T('n08'), 1000, 520, 1.0], [T('y03'), 760, 560, 1.1], [T('o04'), 1200, 540, 1.15]]}>
      <Room tone="warm" window={false} lamp={1} /><Motes n={14} color={WARM} o={0.18} />
      {s < T('n07') && <g><rect x={420} y={700} width={1100} height={30} rx={8} fill="#b8845a" stroke={INK} strokeWidth={4} /><path d="M520,730 L520,900 M1420,730 L1420,900" stroke="#5a4a3a" strokeWidth={14} />
        <g transform="translate(860,690)"><rect x={-26} y={-60} width={52} height={60} rx={8} fill="#f4efe2" stroke={INK} strokeWidth={3} /><path d="M26,-44 Q48,-34 26,-18" stroke={INK} strokeWidth={4} fill="none" /></g>
        <Squash x={620} y={900} amt={spring(s, [T('y02')], 18, 6)}><Egg x={620} y={900} talk={yo} mood={s > T('y02') ? 'worried' : 'neutral'} pose={s > T('y02') ? 'shrug' : 'down'} lookX={1} /></Squash>
        <Egg x={1320} y={900} look="friend" mood="smile" pose={s > T('n06', 0.5) && s < T('y02') ? 'point' : 'down'} lookX={-1} />
        {s > W('y02', 'eighty') && <Kin x={620} y={440} txt="$80? $90?" t={W('y02', 'eighty')} size={80} color="#fff3d6" t2={T('n07')} />}</g>}
      {s > T('n07') - 0.1 && s < T('n08') + 0.2 && <g>
        <Bar x={760} y={820} h={200} c="#8fc4e8" top="$86" lab="what people guess" p={prog(s, W('n07', 'eighty-six'), 0.6)} />
        <Bar x={1160} y={820} h={500} c={DEBT} top="$219" lab="what they pay" p={prog(s, W('n07', 'two hundred'), 0.9)} />
        <text x={960} y={900} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#a8a2b0" opacity={prog(s, W('n07', 'two hundred'), 0.6)}>C+R Research survey, 1,000 US adults</text></g>}
      {s > T('n08') - 0.2 && <g>
        <Receipt x={760} y={300} s={0.84} n={interpolate(s, [T('n08', 0.05), W('n08', 'two hundred')], [0, 11], clamp)} total={prog(s, W('n08', 'two hundred'), 0.3)} />
        <Kin x={1340} y={480} txt="every month." t={W('n08', 'every month')} size={70} color="#fff3d6" />
        <Kin x={1340} y={600} txt="$2,627 a year" t={W('n08', 'twenty-six')} size={84} color={DEBT} />
        <Otto x={1420} y={900} s={0.7} talk={oo} mood={s > T('o04') ? 'happy' : 'smug'} arms={11} cards={false} puff={0.6} lookX={-1} />
        <Squash x={360} y={900} amt={spring(s, [T('y03')], 18, 6)}><Egg x={360} y={900} talk={yo} mood={s > T('y03') ? 'angry' : 'shock'} pose={s > T('y03') && s < T('o04') ? 'point' : 'down'} lookX={1} /></Squash></g>}
    </SegK>
    {/* 4 the library: Ida, books are borrowed and brought back; the one question; it's a leak (S4 – S5) */}
    <SegK a={S4} b={S5} keys={[[S4, 960, 560, 0.95], [T('i01'), 1200, 580, 1.08], [T('i02'), 1050, 580, 1.0], [T('y04'), 800, 600, 1.08], [T('i03'), 1200, 580, 1.12]]}>
      <Library /><Motes n={18} color={WARM} o={0.22} />
      <Squash x={1660} y={900} amt={spring(s, [T('i01'), T('i02'), T('i03')], 18, 6)}><Ida x={1660} y={900} s={1.0} talk={io} book={s < T('i02')}
        pose={s > T('i02') && s < T('y04') ? 'point' : s > T('i03') ? 'hold' : io > 0.3 && Math.sin(s * 2) > 0.3 ? 'shrug' : 'down'} lookX={-1} /></Squash>
      <text x={1660} y={420} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#7a5238" opacity={interpolate(s, [S4 + 0.3, S4 + 1, T('i01'), T('i01') + 0.3], [0, 1, 1, 0], clamp)}>LIBRARY · SINCE 1985</text>
      {s > T('i01', 0.3) && s < T('i02') && <g><g transform={`translate(800,${520 - Math.abs(Math.sin(s * 3)) * 20})`}><rect x={-60} y={-80} width={120} height={160} rx={6} fill="#c85a4a" stroke={INK} strokeWidth={5} />
        <text x={0} y={-10} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#f4e8c8">BORROW</text></g>
        <Kin x={800} y={360} txt="fine to borrow." t={W('i01', 'fine')} size={64} color="#5fd08a" /><Kin x={800} y={680} txt="terrible to forget." t={W('i01', 'terrible')} size={64} color="#ff6a5a" /></g>}
      {s > T('i02', 0.3) && s < T('i03') && <g transform={`translate(960,470) scale(${pop(s, T('i02', 0.3))})`}><rect x={-330} y={-150} width={660} height={300} rx={14} fill="#fbf8f0" stroke={INK} strokeWidth={5} />
        <text x={0} y={-80} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#7a2a5a">ONE QUESTION</text>
        <text x={0} y={-10} textAnchor="middle" fontFamily={HAND} fontSize={46} fill={INK}>If it charged you today,</text>
        <text x={0} y={56} textAnchor="middle" fontFamily={HAND} fontSize={46} fill={INK}>would you sign up again?</text></g>}
      {s > T('i03', 0.4) && <g><Kin x={780} y={420} txt="it's a LEAK." t={T('i03', 0.45)} size={110} color="#b8402a" />
        {[0, 1, 2].map((k) => { const u = ((s - T('i03', 0.45)) * 1.2 + k / 3) % 1; return <path key={k} d="M0,0 Q-14,22 0,30 Q14,22 0,0 Z" transform={`translate(780,${500 + u * 300})`} fill="#5ac8e8" stroke={INK} strokeWidth={3} opacity={1 - u} />; })}</g>}
      <Squash x={430} y={900} amt={spring(s, [T('y04')], 18, 6)}><Egg x={430} y={900} talk={yo} mood={s > T('i03') ? 'determined' : 'neutral'} pose={s > T('y04') && s < T('i03') ? 'shrug' : 'down'} lookX={1} /></Squash>
    </SegK>
    {/* 5 cancel: 11 cards on Otto's arms, six get crossed out and the arms retract; he begs, shrinks (S5 – S6) */}
    <SegK a={S5} b={S6} keys={[[S5, 1060, 540, 1.0], [T('o05'), 1180, 520, 1.15], [T('y05'), 800, 560, 1.1], [T('n11'), 1000, 520, 1.0], [T('o06'), 1180, 540, 1.2]]}>
      <Room tone="dawn" window={false} lamp={0.8} /><Motes n={18} color="#ffd8b0" o={0.2} />
      <Otto x={1200} y={900} s={0.95 - (11 - left) * 0.025} talk={oo} mood={s > T('o06') ? 'sad' : s > T('o05') ? 'plead' : s > T('n10', 0.1) ? 'shock' : 'smug'} arms={11} cards gone={g}
        puff={left / 11 * 0.6} lookX={-1} />
      {CANCEL.map((i, k) => { const t0 = cancelT(k); const u = prog(s, t0, 0.9); return u > 0 && u < 1 ? <g key={k} opacity={1 - u} transform={`translate(${900 - k * 60},${360 - u * 80})`}>
        <SubCard i={i} s={0.9} no={u * 3} r={-8 + k * 4} /></g> : null; })}
      {CANCEL.map((_, k) => <Kin key={k} x={420 + (k % 3) * 200} y={330 + Math.floor(k / 3) * 90} txt="NO." t={cancelT(k)} size={64} color={DEBT} t2={T('o05')} rot={(k - 2) * 5} />)}
      <Squash x={480} y={900} amt={spring(s, [T('n10', 0.1), T('y05')], 18, 6)}><Egg x={480} y={900} talk={yo} mood={s > T('n11') ? 'happy' : 'determined'} band={s > T('n10', 0.1) ? BAND : undefined}
        pose={s > T('n10', 0.1) && s < T('o05') ? 'point' : s > T('y05') && s < T('n11') ? 'shrug' : 'down'} lookX={1} /></Squash>
      {s > T('n11') - 0.1 && <g><Kin x={600} y={360} txt="+$155.94" t={W('n11', 'a hundred')} size={110} color={PAY} /><Kin x={600} y={450} txt="a month, back." t={W('n11', 'back')} size={60} color="#fff3d6" /></g>}
    </SegK>
    {/* 6 the one subscription that pays him: $150 a month into an index fund, 30 years → ≈ $183K (S6 – S7) */}
    <SegK a={S6} b={S7} keys={[[S6, 960, 540, 1.0], [T('n13'), 1000, 520, 1.0], [T('o07'), 1250, 560, 1.2], [T('o07', 0.9), 1100, 540, 1.05]]}>
      <Bg c1="#1e3a2e" c2="#0c1410" floor="#0f1712" /><Motes n={22} color={PAY} o={0.2} speed={2} />
      <g opacity={interpolate(s, [T('n13', 0.1), T('n13', 0.3)], [1, 0], clamp)} transform={`translate(1160,${470 + Math.sin(s * 1.4) * 6}) scale(${pop(s, T('n12', 0.15))})`}><Notif x={0} y={0} title="Auto-invest: $150" sub="every month · index fund" c="#3fbf6a" /></g>
      {[0, 1, 2, 3, 4].map((k) => { const u = ((s - T('n12', 0.3)) * 0.7 + k / 5) % 1; return s > T('n12', 0.3) ? <g key={k} opacity={Math.min(1, (1 - u) * 3)}>
        <circle cx={1160} cy={500 + u * 280} r={20} fill="#f2c14e" stroke={INK} strokeWidth={3} /></g> : null; })}
      <FundJar x={1160} y={880} s={0.9 + prog(s, T('n13'), 2) * 0.25} lvl={0.1 + prog(s, T('n13'), 3) * 0.8} grow={prog(s, T('n13'), 1)} label="INDEX FUND"
        amt={s > T('n13') ? money(interpolate(s, [T('n13', 0.2), T('n13', 0.95)], [0, 182996], clamp)) : undefined} />
      <Kin x={1160} y={400} txt="30 years · 7%" t={T('n13', 0.05)} size={64} color="#9fe8b4" />
      <Kin x={1160} y={370} txt="the only one that pays him." t={W('n12', 'the only')} size={54} color="#fff3d6" t2={T('n13')} />
      {s > T('o07') - 0.4 && <Otto x={1560} y={900} s={0.42} talk={oo} mood="plead" arms={5} cards={false} lookX={-1} bob={2} />}
      {s > T('o07') - 0.2 && <g transform={`translate(1560,580) scale(${pop(s, T('o07'))})`}><rect x={-130} y={-36} width={260} height={72} rx={36} fill="#f6f3ea" stroke={INK} strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={OTTO}>SUBSCRIBE?</text></g>}
      <Squash x={560} y={900} amt={spring(s, [T('n12', 0.15), T('n13')], 18, 6)}><Egg x={560} y={900} talk={yo} mood={s > T('o07') ? 'smile' : 'happy'} band={BAND}
        pose={s > T('n13') && s < T('o07') ? 'fist' : s > T('o07') ? 'shrug' : 'hold'} lookX={1} /></Squash>
    </SegK>
    {/* 7 title card */}
    {s > S7 && s < S8 + 0.3 && <AbsoluteFill style={{background: '#0b0a0d', opacity: interpolate(s, [S7, S7 + 0.6, S8 - 0.2, S8 + 0.3], [0, 1, 1, 0], clamp)}}>
      <svg width={1920} height={1080}><Motes n={20} color="#c9b6ff" o={0.2} />
        <g transform="translate(760,900)"><Egg x={0} y={0} s={0.6} mood="smile" band={BAND} pose="hold" /></g>
        <Otto x={1200 + (s - S7) * 40} y={900} s={0.36} mood="sad" arms={5} /></svg>
      <div style={{position: 'absolute', top: 360, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 170, color: '#f2efe8', letterSpacing: 6}}>SUBSCRIBED.</div>
      <div style={{position: 'absolute', top: 580, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 50, color: '#e8d0ff', opacity: interpolate(s, [S7 + 0.8, S7 + 1.8], [0, 1], clamp)}}>If you'd never sign up for it today, stop paying for it tomorrow.</div>
    </AbsoluteFill>}
    {/* 8 CTA: full video explanation, link in the description */}
    {s > S8 && <AbsoluteFill style={{background: '#0b0a0d', opacity: interpolate(s, [S8, S8 + 0.5], [0, 1], clamp)}}>
      <svg width={1920} height={1080}><Motes n={24} color="#c9b6ff" o={0.2} />
        <g transform={`translate(420,960) scale(${0.75 * pop(s, S8 + 0.3)})`}><Egg x={0} y={0} mood="happy" band={BAND} pose="point" talk={0} lookX={1} lookY={0.6} /></g>
        <g transform={`translate(960,${830 + Math.abs(Math.sin(s * 4)) * 26})`} opacity={prog(s, S8 + 1.2, 0.4)}><path d="M-30,-70 L30,-70 L30,0 L70,0 L0,80 L-70,0 L-30,0 Z" fill={OTTO} stroke={INK} strokeWidth={6} /></g></svg>
      <div style={{position: 'absolute', top: 330, left: 460, right: 460, padding: '34px 20px', borderRadius: 30, border: `5px solid ${OTTO}`, background: 'rgba(154,106,216,0.1)', textAlign: 'center', fontFamily: HAND,
        transform: `scale(${pop(s, S8 + 0.4)})`}}>
        <div style={{fontSize: 92, color: '#f2efe8', lineHeight: 1.05}}>Watch the full video explanation</div>
        <div style={{fontSize: 56, color: '#e8d0ff', marginTop: 18}}>trial tricks · cancel tricks · every number</div></div>
      <div style={{position: 'absolute', top: 690, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 62, color: '#9fe8b4', opacity: prog(s, W('n15', 'the link'), 0.5)}}>link in the description ↓</div>
      <div style={{position: 'absolute', bottom: 40, width: '100%', textAlign: 'center', fontFamily: HAND, fontSize: 24, color: '#8a8696', opacity: interpolate(s, [S8 + 2, S8 + 3], [0, 1], clamp)}}>Example prices · survey: C+R Research (2022) · 7% growth a year is an example, not a promise · not financial advice</div>
    </AbsoluteFill>}
   </AbsoluteFill>
   {s < S7 && <Lines />}
   <Counter />
   <Vig o={0.5} /><Grain />
   <Audio src={staticFile('fin31-subscribed/filmA_mix.wav')} />
  </AbsoluteFill>; };
