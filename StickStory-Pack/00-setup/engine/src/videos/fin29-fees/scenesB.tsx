// fin29 "FEES." version B scenes (~10.5 min). Global time from the B voice track; every speaker on screen while talking.
// Premium motion: springy squash & stretch, keyed cameras, kinetic numbers, Sip's wing flutter + straw pulses, self-drawing curves, bees, falling coins.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Older} from '../fin26-minimum/kit';
import {Egg, Room, Grain, HAND, INK, WARM, Motes, Squash, spring, rnd, smooth, Kin, Desk, Lamp, Bench,
  Sip, Bea, Bee, Hive, FundJar, FactSheet, Garden, StrawCmp, HONEY, GOLD, DEBT, PAY, STRAW, SIPC, prog, clamp, useSec, interpolate} from './kit';
import {T, T2, W, useTalk} from './kitB';

type K = [number, number, number, number];
const useCam = (keys: K[]) => { const {s} = useSec(); const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  return `translate(960,540) scale(${g(3)}) translate(${-g(1) - Math.sin(s * 0.6) * 5},${-g(2) - Math.cos(s * 0.45) * 3})`; };
const Stage: React.FC<{cam: K[]; children: React.ReactNode; over?: React.ReactNode; bg?: string}> = ({cam, children, over, bg = '#0b0a0d'}) => { const tr = useCam(cam);
  return <AbsoluteFill style={{background: bg}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={tr}>{children}</g>{over}</svg><Grain /></AbsoluteFill>; };
const btw = (s: number, a: string, b?: string) => s >= T(a) && (b ? s < T(b) : true);
const BG: React.FC<{a: string; b: string}> = ({a, b}) => { const id = `g${a.slice(1)}${b.slice(1)}`; return <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
  <rect x={-800} y={-600} width={3520} height={2280} fill={`url(#${id})`} /></>; };
const Floor: React.FC<{y?: number; c?: string}> = ({y = 900, c = '#16151b'}) => <rect x={-800} y={y} width={3520} height={900} fill={c} />;
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const Tx = (x: number, y: number, txt: string, size: number, fill: string, anchor: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} textAnchor={anchor} fontFamily={HAND} fontSize={size} fill={fill}>{txt}</text>;
const pop = (s: number, t: number) => prog(s, t, 0.3) * (1 + spring(s, [t], 18, 6) * 0.12);
const Board: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#1c1b22'}) => <rect x={x} y={y} width={w} height={h} rx={22} fill={c} stroke={INK} strokeWidth={6} />;
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const fv = (r: number, yrs: number) => { const m = r / 12, n = yrs * 12; return m === 0 ? 500 * n : 500 * (Math.pow(1 + m, n) - 1) / m; };
/** hero (bean) with optional green headband */
const Hero: React.FC<{x: number; y: number; s?: number; mood?: any; pose?: string; lookX?: number; lookY?: number; walk?: number; sweat?: boolean; band?: boolean; amt?: number; old?: number}> =
  ({x, y, s = 1, mood = 'neutral', pose = 'down', lookX = 0, lookY = 0, walk = 0, sweat, band, amt = 0, old = 0}) => { const t = useTalk('you');
    return <Squash x={x} y={y} amt={amt}><Egg x={x} y={y} s={s} talk={t} mood={mood} pose={pose} lookX={lookX} lookY={lookY} walk={walk} sweat={sweat} band={band ? '#3fbf6a' : undefined} /><Older x={x} y={y} s={s} o={old} /></Squash>; };
const SipT: React.FC<Omit<React.ComponentProps<typeof Sip>, 'talk'> & {t?: number}> = ({t, ...p}) => { const {s} = useSec(); const k = useTalk('sip');
  const sc = t === undefined ? 1 : pop(s, t); if (sc <= 0) return null;
  return <g transform={`translate(${p.x},${p.y}) scale(${sc}) translate(${-p.x},${-p.y})`}><Sip {...p} talk={k} /></g>; };
const BeaT: React.FC<Omit<React.ComponentProps<typeof Bea>, 'talk'>> = (p) => { const {s} = useSec(); const k = useTalk('bea');
  return <Bea {...p} talk={k} pose={p.pose ?? (k > 0.4 && Math.sin(s * 1.8) > 0.5 ? 'point' : 'hold')} />; };
const Stamp: React.FC<{x: number; y: number; txt: string; t: number; c?: string; r?: number; size?: number}> = ({x, y, txt, t, c = DEBT, r = -8, size = 64}) => { const {s} = useSec(); if (s < t) return null;
  const k = interpolate(s, [t, t + 0.18], [2.2, 1], clamp) + spring(s, [t + 0.18], 22, 7) * 0.06; const w = txt.length * size * 0.52 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} opacity={interpolate(s, [t, t + 0.12], [0, 1], clamp)}><rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.4} rx={12} fill="none" stroke={c} strokeWidth={8} />{Tx(0, size * 0.32, txt, size, c)}</g>; };
const Tag: React.FC<{x: number; y: number; txt: string; t: number; c?: string; r?: number}> = ({x, y, txt, t, c = '#f6f3ea', r = 0}) => { const {s} = useSec(); const p = pop(s, t); if (p <= 0) return null; const w = txt.length * 22 + 50;
  return <g transform={`translate(${x},${y + Math.sin(s * 2 + x) * 5}) rotate(${r}) scale(${p})`}><rect x={-w / 2} y={-34} width={w} height={68} rx={14} fill={c} stroke={INK} strokeWidth={5} />{Tx(0, 14, txt, 40, INK)}</g>; };
const Bars: React.FC<{x: number; y: number; items: [string, number, string, number][]; max: number; h?: number; w?: number}> = ({x, y, items, max, h = 420, w = 150}) => { const {s} = useSec();
  return <g transform={`translate(${x},${y})`}><path d={`M-40,0 L${items.length * (w + 60)},0`} stroke="#4a4458" strokeWidth={5} />
    {items.map(([lab, v, c, t], i) => { const p = smooth(prog(s, t, 0.9)); const bh = h * v / max * p; return p > 0 ? <g key={i} transform={`translate(${i * (w + 60)},0)`}>
      <rect x={0} y={-bh} width={w} height={bh} rx={10} fill={c} stroke={INK} strokeWidth={5} />{Tx(w / 2, -bh - 22, lab, 46, '#f2efe8')}</g> : null; })}</g>; };
const Curve: React.FC<{x: number; y: number; w: number; h: number; r: number; max: number; p: number; c: string; label?: string}> = ({x, y, w, h, r, max, p, c, label}) => {
  const n = Math.max(2, Math.round(p * 40) + 1); const pts = Array.from({length: n}, (_, i) => { const yy = i * (40 * Math.min(1, p)) / (n - 1); return [x + yy / 40 * w, y - fv(r, yy) / max * h]; });
  const [lx, ly] = pts[pts.length - 1];
  return <g><path d={pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ')} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />
    <circle cx={lx} cy={ly} r={14} fill={c} stroke={INK} strokeWidth={4} />{label && Tx(lx + 24, ly + 16, label, 50, c, 'start')}</g>; };
const Doc: React.FC<{x: number; y: number; s?: number; r?: number; title: string; lines?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, title, lines = 5, children}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <rect x={-200} y={-250} width={400} height={500} fill="#f6f3ea" stroke={INK} strokeWidth={5} />{Tx(0, -196, title, 34, INK)}
  {Array.from({length: lines}, (_, i) => <path key={i} d={`M-160,${-140 + i * 34} L${120 - (i % 3) * 40},${-140 + i * 34}`} stroke="#c8c2b6" strokeWidth={5} strokeLinecap="round" />)}{children}</g>;
const Leaf: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-90,0 Q0,-70 90,0 Q0,40 -90,0 Z" fill="#5fd08a" stroke={INK} strokeWidth={5} /><path d="M-80,0 L80,0" stroke="#3a8a4e" strokeWidth={4} /></g>;

// ===== 1. COLD OPEN =====
export const Open: React.FC = () => { const {s} = useSec(); const room = s >= T('f03');
  const land = W('f04', 'something lands');
  const [fx, fy] = (() => { const u = smooth(interpolate(s, [land - 0.6, land + 1.0], [0, 1], clamp)); return [2100 + (1290 - 2100) * u + Math.sin(u * 9) * 50 * (1 - u), 200 + (420 - 200) * u - Math.sin(u * Math.PI) * 80]; })();
  return <Stage cam={room ? [[T('f03'), 960, 560, 1.0], [land, 1150, 560, 1.2], [T('s01'), 1220, 520, 1.3], [T('f05'), 960, 540, 1.0]] : [[0, 960, 540, 1.1], [W('f01', 'forty years'), 960, 520, 1.0], [T('f02'), 1000, 560, 1.15]]}
    over={<>{!room && <><Kin x={960} y={1000} txt="the most boring number in money" t={W('f01', 'most boring')} size={58} color="#cfcbd6" t2={W('f01', 'forty years')} />
        <Kin x={960} y={1000} txt="40 years → −$316,000" t={W('f01', 'forty years')} size={80} color={DEBT} t2={T('f02')} />
        <Kin x={960} y={1000} txt="no robbery. no bill. no email." t={T('f02')} size={64} color="#fff" /></>}
      {room && <><Kin x={960} y={1000} txt="age 25 · $500 a month" t={W('f03', 'Every month')} size={70} color="#9fe8b4" t2={land} />
        <Kin x={960} y={1000} txt="only 1%. every year. forever." t={T('f05')} size={70} color={GOLD} /></>}</>}>
    {!room && <><BG a="#1c1626" b="#07060a" /><Motes n={26} color={HONEY} o={0.22} />
      {s < T('f02') + 0.3 && <g transform={`translate(960,${560}) scale(${pop(s, 0.3) * (1 + Math.sin(s * 3) * 0.02)})`} opacity={1 - prog(s, T('f02'), 0.4)}><text x={0} y={120} textAnchor="middle" fontFamily={HAND} fontSize={420} fill={GOLD} stroke={INK} strokeWidth={14} paintOrder="stroke">1%</text></g>}
      {s > T('f02') && <><FundJar x={960} y={900} s={1.3} lvl={0.7} label="?" /><g opacity={prog(s, T('f02'), 0.6)}><path d="M1020,380 Q1060,320 1100,340 L1060,760" stroke={STRAW} strokeWidth={16} fill="none" strokeDasharray="14 14" /></g>
        {Array.from({length: 5}, (_, i) => { const p = ((s - T('f02')) * 0.6 + i / 5) % 1; return <g key={i} opacity={1 - p}><Coin x={1080 - p * 40} y={740 - p * 380} r={14} /></g>; })}</>}</>}
    {room && <><Room tone="night" window={false} lamp={1} /><Motes n={18} color={WARM} o={0.2} /><Desk x={1100} y={800} w={900} /><Lamp x={1500} y={792} />
      <FundJar x={1180} y={800} s={0.9} lvl={interpolate(s, [T('f03'), T2('f05')], [0.15, 0.4], clamp)} grow={0.8} amt={money(interpolate(s, [W('f03', 'Every month'), T2('f05')], [500, 9000], clamp))} />
      {s < land && Array.from({length: 3}, (_, i) => { const p = ((s - T('f03')) / 1.3 + i / 3) % 1; return <Coin key={i} x={1180 + (i - 1) * 30} y={420 + p * 200} r={18} />; })}
      {s > land - 0.6 && <SipT x={fx} y={fy} s={0.9} mood={s > T('f05') ? 'smug' : 'polite'} straw={interpolate(s, [land + 1, land + 1.6], [0, 210], clamp)} strawAng={-6} sip={s > T('f05') ? 0.7 : 0} />}
      <Hero x={600} y={900} mood={s > T('s01') ? 'shock' : 'smile'} pose={s < land ? 'reach' : btw(s, 'f05') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [land, T('s01')], 18, 6)} /></>}
  </Stage>; };

// ===== 2 / 15. FINN on stage =====
const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn'); const a = outro ? T('f50') : T('f06');
  const meet = W('f07', 'Meet');
  return <Stage cam={outro ? [[a, 960, 600, 1.05], [T2('f50'), 960, 580, 1.0]] : [[a, 960, 600, 1.12], [T('f07'), 1080, 580, 1.0]]}>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#0f0d0a" /><Motes n={26} color={HONEY} o={0.22} />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} /><ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Squash x={960} y={950} amt={spring(s, [a + 0.1, outro ? T('f50', 0.5) : T('f07')], 18, 6)}><Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? 'happy' : 'smile'} pose={s < a + 1.6 ? 'wave' : !outro && s > meet ? 'point' : 'down'} lookX={!outro && s > T('f07') ? 1 : 0} /></Squash>
    {!outro && s > meet - 0.3 && <g transform={`translate(1520,${560}) scale(${pop(s, meet - 0.3)})`}><Sip x={0} y={0} s={1.1} mood={s > W('f07', 'never, ever') ? 'smug' : 'polite'} straw={s > W('f07', 'just drinks') ? 200 : 0} strawAng={-8} sip={s > W('f07', 'just drinks') ? 1 : 0} /></g>}
    {!outro && <><Kin x={1520} y={260} txt="Sip." t={meet} size={110} color="#cfe6ff" />
      <Kin x={1520} y={860} txt="a fee that never sends a bill" t={W('f07', 'never, ever')} size={48} color="#cfcbd6" /></>}
    {!outro && <Kin x={960} y={130} txt="FEES." t={W('f06', 'Fees')} size={110} color={GOLD} t2={T('f07')} />}
    {outro && s > T('f50', 0.15) && <g transform={`translate(1500,330) scale(${0.8 + 0.2 * prog(s, T('f50', 0.15), 0.3) + spring(s, [T('f50', 0.15)], 20, 7) * 0.08})`} opacity={prog(s, T('f50', 0.15), 0.3)}>
      <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} />{Tx(0, 22, 'SUBSCRIBE', 64, '#fff')}</g>}
    {outro && s > W('f50', 'how big') - 0.3 && <g transform={`translate(420,${760 + Math.sin(s * 3) * 10}) scale(${pop(s, W('f50', 'how big') - 0.3)})`}><Sip x={0} y={0} s={0.5} mood="sad" straw={60} strawW={3} /></g>}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ===== 3. THE STRAW (expense ratio, no bill, leaky bucket) =====
export const StrawSc: React.FC = () => { const {s} = useSec(); const slow = s >= T('f10'); const bucket = s >= T('f10b');
  const yrs = interpolate(s, [W('f10b', 'Leave it'), W('f10b', 'one day')], [0, 40], clamp);
  return <Stage cam={bucket ? [[T('f10b'), 960, 540, 1.0], [W('f10b', 'one day'), 960, 620, 1.15]] : slow ? [[T('f10'), 960, 520, 1.0]] : [[T('f08'), 960, 540, 1.0], [T('f09'), 900, 540, 1.05], [T('y01'), 760, 600, 1.15], [T('s02'), 1200, 520, 1.2]]}
    over={<>{!slow && <><Kin x={960} y={130} txt="every fund has costs" t={T('f08')} size={80} color="#fff" t2={T('f09')} />
        <Kin x={960} y={130} txt="EXPENSE RATIO = % of ALL your money, every year" t={W('f09', 'expense ratio')} size={58} color={GOLD} /></>}
      {slow && !bucket && <><Kin x={960} y={130} txt="no check. no bill. just slower growth." t={T('f10')} size={70} color="#ffb3a8" /></>}
      {bucket && <Kin x={960} y={130} txt={`one drip... × ${Math.round(yrs)} years`} t={W('f10b', 'Leave it')} size={80} color="#cfe6ff" />}</>}>
    <BG a={bucket ? '#16202c' : '#1c1a26'} b="#0b0a10" /><Motes n={20} color={HONEY} o={0.18} /><Floor y={900} c="#14121a" />
    {!slow && <><FundJar x={960} y={900} s={1.25} lvl={0.6} label="THE FUND" />
      {[['people', 540, 380], ['computers', 1380, 380], ['paperwork', 540, 640], ['profit', 1380, 640]].map(([l, x, y], i) => <Tag key={l as string} x={x as number} y={y as number} txt={l as string} t={W('f08', l as string)} r={i % 2 ? 4 : -4} c={i === 3 ? '#ffd27a' : '#f6f3ea'} />)}
      {s > W('f09', 'straight out') && <SipT x={1100} y={420} s={0.9} t={W('f09', 'straight out')} mood={btw(s, 's02') ? 'smug' : 'polite'} straw={230} strawAng={-4} sip={1} />}
      {s > T('y01') - 0.3 && <Hero x={340} y={920} s={0.9} mood={btw(s, 's02') ? 'shock' : 'worried'} pose={btw(s, 'y01', 's02') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y01')], 18, 6)} />}</>}
    {slow && !bucket && <><FundJar x={640} y={880} s={1.1} lvl={interpolate(s, [T('f10'), T2('f10')], [0.3, 0.85], clamp)} label="NO FEE" grow={1} />
      <FundJar x={1280} y={880} s={1.1} lvl={interpolate(s, [T('f10'), T2('f10')], [0.3, 0.68], clamp)} label="WITH SIP" />
      <SipT x={1400} y={450} s={0.75} mood="smug" straw={200} strawAng={10} sip={1} />
      <Stamp x={960} y={360} txt="NO BILL" t={W('f10', 'never write')} c="#cfe6ff" /></>}
    {bucket && <g transform="translate(960,860)"><path d="M-170,-360 L170,-360 L130,0 L-130,0 Z" fill="#5a6a7a" stroke={INK} strokeWidth={6} />
      <path d={`M${-165 + (1 - yrs / 40) * 0},${-350 + yrs / 40 * 330} L${165},${-350 + yrs / 40 * 330} L130,0 L-130,0 Z`} fill="#6ab4e8" opacity={0.85} />
      <path d="M-180,-360 Q0,-420 180,-360" stroke={INK} strokeWidth={6} fill="none" />
      {Array.from({length: 4}, (_, i) => { const p = ((s * 1.2) + i / 4) % 1; return <ellipse key={i} cx={60} cy={10 + p * 120} rx={8} ry={12} fill="#6ab4e8" opacity={1 - p} />; })}</g>}
    {bucket && <Hero x={420} y={920} s={0.9} mood={s > W('f10b', 'one day') ? 'shock' : 'neutral'} lookX={1} amt={spring(s, [W('f10b', 'one day')], 18, 6)} />}
  </Stage>; };

// ===== 4. ONE PERCENT (of everything) =====
export const OneSc: React.FC = () => { const {s} = useSec(); const blocks = s >= T('f13'); const never = s >= T('f14');
  return <Stage cam={never ? [[T('f14'), 960, 540, 1.0]] : blocks ? [[T('f13'), 960, 540, 1.0], [T('s03'), 1150, 500, 1.2]] : [[T('f11'), 960, 540, 1.0], [T('y02'), 760, 600, 1.12], [T('f12'), 960, 540, 1.0]]}
    over={<>{s < T('f12') && <Kin x={960} y={130} txt="$10,000 × 1% = $100 a year" t={W('f11', 'ten thousand')} size={78} color={GOLD} />}
      {s >= T('f12') && !blocks && <><Kin x={960} y={130} txt="not 1% of the profit…" t={T('f12')} size={70} color="#cfe6ff" t2={W('f12', "It's one percent of")} />
        <Kin x={960} y={130} txt="1% of EVERYTHING. every year." t={W('f12', "It's one percent of")} size={90} color={GOLD} /></>}
      {blocks && !never && <><Kin x={960} y={130} txt="market +7% → Sip takes 1 → you keep 6" t={T('f13')} size={66} color="#fff" t2={W('f13', 'one seventh')} />
        <Kin x={960} y={130} txt="= 1/7 of your growth" t={W('f13', 'one seventh')} size={100} color="#ffb3a8" /></>}
      {never && <Kin x={960} y={130} txt="a dollar drunk never grows again" t={W('f14', 'Every dollar')} size={80} color="#ffb3a8" />}</>}>
    <BG a="#1c2430" b="#0c0e12" /><Motes n={20} color={HONEY} o={0.16} /><Floor y={900} c="#12151a" />
    {!blocks && s < T('f12') && <><g transform="translate(1080,880)">{Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(0,${-i * 44 * pop(s, T('f11') + i * 0.08)})`}><rect x={-140} y={-44} width={280} height={44} rx={6} fill="#6aa86a" stroke={INK} strokeWidth={4} />{Tx(0, -12, '$1,000', 30, INK)}</g>)}</g>
      {s > W('f11', 'hundred dollars') && <g transform={`translate(${1340 + (s - W('f11', 'hundred dollars')) * 40},${400 + Math.min(1, (s - W('f11', 'hundred dollars')) * 0.6) * 420})`}><Coin x={0} y={0} r={40} />{Tx(0, -60, '$100', 50, GOLD)}</g>}
      {s > T('y02') && <g transform={`translate(560,560) scale(${pop(s, T('y02'))})`}>{[0, 1].map((i) => <g key={i} transform={`translate(${i * 130 - 130},0)`}><circle r={56} fill="#e8b74a" stroke={INK} strokeWidth={5} /><circle r={44} fill="#e86a4a" /><circle cx={-14} cy={-10} r={8} fill="#a83a2a" /><circle cx={16} cy={12} r={8} fill="#a83a2a" /></g>)}
        <g transform="translate(140,10)"><ellipse rx={50} ry={24} fill="#f6f3ea" stroke={INK} strokeWidth={4} /><path d="M-30,-10 q10,-14 20,0 q10,-14 20,0" stroke="#5fd08a" strokeWidth={6} fill="none" />{Tx(0, 70, 'sad', 30, '#cfcbd6')}</g></g>}
      <Hero x={300} y={920} s={0.9} mood={btw(s, 'y02') ? 'smile' : 'neutral'} pose={btw(s, 'y02') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y02')], 18, 6)} /></>}
    {s >= T('f12') && !blocks && <g transform="translate(960,620)"><circle r={220} fill="#3a4a5a" stroke={INK} strokeWidth={6} />
      <path d={`M0,0 L0,-220 A220,220 0 ${prog(s, W('f12', 'plus your growth'), 0.8) > 0.5 ? 1 : 0},1 ${220 * Math.sin(prog(s, W('f12', 'plus your growth'), 0.8) * 2.4)},${-220 * Math.cos(prog(s, W('f12', 'plus your growth'), 0.8) * 2.4)} Z`} fill={PAY} stroke={INK} strokeWidth={4} />
      {Tx(-60, 30, 'your money', 40, '#f2efe8')}{s > W('f12', 'plus your growth') && Tx(110, -40, '+ growth', 36, INK)}
      <g transform="translate(250,-180)"><Sip x={0} y={0} s={0.6} mood="polite" straw={180} strawAng={20} sip={1} /></g></g>}
    {blocks && !never && <><g transform="translate(700,640)">{Array.from({length: 7}, (_, i) => { const p = pop(s, T('f13') + 0.2 + i * 0.18); const last = i === 6; const up = last ? smooth(interpolate(s, [W('f13', 'Sip takes'), W('f13', 'Sip takes') + 1.2], [0, 1], clamp)) : 0;
        return p > 0 ? <g key={i} transform={`translate(${i * 110 + up * 260},${-up * 300}) scale(${p * (1 - up * 0.6)})`}><rect x={-45} y={-80} width={90} height={160} rx={10} fill={last ? '#9a6aff' : PAY} stroke={INK} strokeWidth={5} />{Tx(0, 14, '1%', 46, INK)}</g> : null; })}</g>
      <SipT x={1520} y={360} s={1.0} mood={btw(s, 's03') ? 'tipsy' : 'polite'} straw={160} strawAng={20} sip={1} /></>}
    {never && <><FundJar x={760} y={900} s={1.3} lvl={0.55} grow={1 - prog(s, W('f14', 'Never'), 0.8)} label="MY FUND" />
      <SipT x={900} y={430} s={1.0} mood="smug" straw={250} strawAng={-4} sip={1} />
      {Array.from({length: 8}, (_, i) => { const p = ((s - T('f14')) * 0.6 + i / 8) % 1; return <g key={i} opacity={1 - p}><Coin x={800 + Math.sin(p * 6 + i) * 30} y={620 - p * 300} r={16} /></g>; })}
      {[['next year', W('f14', 'Not next')], ['in 20 years', W('f14', 'twenty years')], ['NEVER', W('f14', 'Never.')]].map(([l, t], i) => <Tag key={i} x={1420} y={420 + i * 130} txt={l as string} t={t as number} c={i === 2 ? '#ffb3a8' : '#f6f3ea'} />)}</>}
  </Stage>; };

// ===== 5. FORTY YEARS (the two curves) =====
export const Forty: React.FC = () => { const {s} = useSec(); const fees = s >= T('f19'); const babies = s >= T('f20');
  const p7 = prog(s, T('f16'), 4), p6 = prog(s, W('f17', 'Now add'), 4);
  const X0 = 360, Y0 = 860, CW = 1100, CH = 600, MAX = 1400000;
  return <Stage cam={babies ? [[T('f20'), 960, 540, 1.0], [T('y04'), 760, 600, 1.1], [T('s05'), 1200, 520, 1.15]] : fees ? [[T('f19'), 960, 540, 1.0]] : [[T('f15'), 960, 540, 1.0], [T('y03'), 820, 560, 1.08], [T('f18'), 1100, 520, 1.05], [T('s04'), 1250, 460, 1.15]]}
    over={<>{s < T('f16') && <Kin x={960} y={120} txt="$500 × 12 × 40 = $240,000 in" t={W('f15', 'two hundred')} size={80} color="#9fe8b4" />}
      {s >= T('f18') && !fees && <><Kin x={960} y={120} txt="−$316,661 ≈ ¼ of the jar" t={T('f18')} size={90} color={DEBT} /></>}
      {fees && !babies && <Kin x={960} y={120} txt="Sip's yearly drink" t={T('f19')} size={80} color="#ffb3a8" />}
      {babies && <><Kin x={960} y={120} txt="$127K in fees + $190K of growth that never happened" t={W('f20', 'hundred and twenty-seven')} size={56} color="#ffb3a8" /></>}</>}>
    <BG a="#201c2c" b="#0b0a10" /><Motes n={20} color={GOLD} o={0.16} /><Floor y={920} c="#141218" />
    {!fees && <><path d={`M${X0},${Y0} L${X0 + CW},${Y0} M${X0},${Y0} L${X0},${Y0 - CH}`} stroke="#4a4458" strokeWidth={5} />
      {[0, 10, 20, 30, 40].map((y) => Tx(X0 + y / 40 * CW, Y0 + 50, `${25 + y}`, 34, '#9a96a6'))}{Tx(X0 + CW + 20, Y0 + 50, 'age', 30, '#9a96a6', 'start')}
      <path d={`M${X0},${Y0 - 240000 / MAX * CH} L${X0 + CW * prog(s, W('f15', 'two hundred'), 1)},${Y0 - 240000 / MAX * CH}`} stroke="#9a96a6" strokeWidth={4} strokeDasharray="10 10" />
      {s > T('f16') && <Curve x={X0} y={Y0} w={CW} h={CH} r={0.07} max={MAX} p={p7} c={PAY} label={p7 >= 1 ? '$1.31M' : undefined} />}
      {s > W('f17', 'Now add') && <Curve x={X0} y={Y0} w={CW} h={CH} r={0.06} max={MAX} p={p6} c="#9a6aff" label={p6 >= 1 ? '$996K' : undefined} />}
      {s > T('f18') && <g opacity={prog(s, T('f18'), 0.4)}><path d={`M${X0 + CW + 10},${Y0 - fv(0.07, 40) / MAX * CH} L${X0 + CW + 10},${Y0 - fv(0.06, 40) / MAX * CH}`} stroke={DEBT} strokeWidth={8} /><path d={`M${X0 + CW - 6},${Y0 - fv(0.07, 40) / MAX * CH} l32,0 M${X0 + CW - 6},${Y0 - fv(0.06, 40) / MAX * CH} l32,0`} stroke={DEBT} strokeWidth={8} /></g>}
      {s > W('f17', 'Now add') && <SipT x={X0 + CW * Math.min(1, p6) - 120} y={Y0 - fv(0.06, 40 * Math.min(1, p6)) / MAX * CH - 60} s={0.5 + 0.5 * Math.min(1, p6)} fat={Math.min(1, p6)} chain={s > T('s04')} mood={btw(s, 's04') ? 'smug' : 'polite'} straw={120} strawAng={10} sip={1} />}
      <Hero x={180} y={940} s={0.8} mood={btw(s, 'y03') ? 'shock' : 'neutral'} pose={btw(s, 'y03', 'f18') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y03')], 18, 6)} /></>}
    {fees && !babies && <><g transform="translate(400,860)">{Array.from({length: 8}, (_, i) => { const yr = (i + 1) * 5; const fee = fv(0.06, yr) * 0.01; const p = smooth(prog(s, T('f19') + i * 0.35, 0.6)); const h = fee / 10000 * 480 * p;
        return <g key={i} transform={`translate(${i * 150},0)`}><rect x={0} y={-h} width={100} height={h} rx={8} fill={i === 7 ? DEBT : '#9a6aff'} stroke={INK} strokeWidth={4} />{p > 0.9 && Tx(50, -h - 16, money(fee), 30, '#f2efe8')}{Tx(50, 44, `yr ${yr}`, 30, '#9a96a6')}</g>; })}</g>
      <SipT x={1520} y={330} s={1.0} fat={1} chain mood="tipsy" straw={160} strawAng={20} sip={1} /></>}
    {babies && <><g transform="translate(560,640)"><rect x={0} y={-60} width={800 * prog(s, W('f20', 'hundred and twenty-seven'), 0.8)} height={120} rx={14} fill="#2a2632" stroke={INK} strokeWidth={5} />
        <rect x={0} y={-60} width={320 * prog(s, W('f20', 'hundred and twenty-seven'), 0.8)} height={120} rx={14} fill="#9a6aff" stroke={INK} strokeWidth={5} />{s > W('f20', 'hundred and twenty-seven') + 0.6 && Tx(160, 16, 'fees $127K', 40, '#fff')}
        {s > W('f20', 'The other') && <><rect x={320} y={-60} width={480 * prog(s, W('f20', 'The other'), 0.8)} height={120} rx={14} fill="#c86a8a" stroke={INK} strokeWidth={5} />{Tx(560, 16, 'lost growth ≈ $190K', 40, '#fff')}</>}</g>
      {s > T('y04') && Array.from({length: 6}, (_, i) => <Coin key={i} x={900 + i * 60} y={820 - Math.abs(Math.sin(s * 4 + i)) * 30} r={12} />)}
      <Hero x={300} y={920} s={0.9} mood={btw(s, 'y04') ? 'angry' : 'worried'} pose={btw(s, 'y04', 's05') ? 'point' : 'down'} lookX={1} amt={spring(s, [T('y04')], 18, 6)} old={0} />
      <SipT x={1480} y={420} s={1.0} fat={1} chain mood={btw(s, 's05') ? 'smug' : 'polite'} straw={0} /></>}
  </Stage>; };

// ===== 6. THE PROOF (SEC example) =====
export const Proof: React.FC = () => { const {s} = useSec();
  return <Stage cam={[[T('f21'), 960, 540, 1.0], [T('f22'), 1000, 540, 1.0], [T('f23'), 1060, 540, 1.05], [T('s06'), 1250, 500, 1.15], [T('f23b'), 1000, 540, 1.0]]}
    over={<>{s < T('f22') && <Kin x={960} y={120} txt="U.S. SEC · investor guide" t={W('f21', 'Securities')} size={80} color="#fff" />}
      {s >= T('f22') && <Kin x={960} y={120} txt="$100,000 · 4% a year · 20 years" t={W('f22', 'a hundred thousand')} size={76} color={GOLD} />}
      {s >= T('f23') && <Kin x={960} y={1000} txt="≈ $29,000 gone to a slightly bigger straw" t={W('f23', 'Almost thirty')} size={60} color="#ffb3a8" t2={T('f23b')} />}
      {s >= T('f23b') && <Kin x={960} y={1000} txt="20 years, 1 deposit → now imagine 40 years of deposits" t={T('f23b')} size={56} color={GOLD} />}</>}>
    <BG a="#1a2230" b="#0a0c10" /><Motes n={20} color="#cfe6ff" o={0.16} /><Floor y={900} c="#12151a" />
    <Doc x={420} y={560} s={0.9} r={-4} title="INVESTOR BULLETIN"><text x={0} y={150} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#5a6070">fees & expenses</text></Doc>
    <Bars x={900} y={820} max={220000} h={460} items={[['$208K', 208000, PAY, W('f22', 'quarter percent')], ['$179K', 179000, '#9a6aff', W('f23', 'one percent')]]} />
    {s > W('f22', 'quarter percent') && Tx(975, 870, '0.25% fee', 38, '#9fe8b4')}{s > W('f23', 'one percent') && Tx(1185, 870, '1% fee', 38, '#c9b6ff')}
    {s > T('s06') - 0.4 && <SipT x={1600} y={420} s={0.95} t={T('s06') - 0.4} mood="smug" straw={0} />}
  </Stage>; };

// ===== 7. THE COUSINS (other fees) =====
export const Cousins: React.FC = () => { const {s} = useSec();
  const fam: [string, number, number, number][] = [['SALES LOAD', 560, 360, W('f24', 'sales load')], ['ACCOUNT FEE', 1380, 330, W('f24', 'account fees')], ['ADVISER FEE', 420, 560, W('f25', 'advisers')], ['PLAN FEE', 1520, 560, W('f25', 'workplace')]];
  return <Stage cam={[[T('f24'), 960, 540, 0.95], [T('s07'), 960, 480, 1.05], [T('f25b'), 960, 560, 1.0]]}
    over={<>{s < T('s07') && <Kin x={960} y={110} txt="Sip's cousins" t={T('f24')} size={90} color="#cfe6ff" />}
      {s >= T('f25b') && <Kin x={960} y={110} txt="not secret. not illegal. just unread." t={T('f25b')} size={72} color={GOLD} />}</>}>
    <BG a="#22202c" b="#0b0a10" /><Motes n={22} color={HONEY} o={0.18} /><Floor y={900} c="#14121a" />
    <FundJar x={960} y={900} s={1.3} lvl={interpolate(s, [T('f24'), T2('f25b')], [0.7, 0.45], clamp)} label="YOUR MONEY" />
    {fam.map(([l, x, y, t], i) => s > t - 0.2 ? <g key={l}><Sip x={x} y={y} s={0.6} flip={x > 960} mood={i % 2 ? 'smug' : 'polite'} straw={180} strawAng={x > 960 ? 30 : -30} sip={1} tie={i === 0} chain={i === 2} /><Tag x={x} y={y + 140} txt={l} t={t} c="#ffd27a" /></g> : null)}
    <SipT x={960} y={300} s={0.8} mood={btw(s, 's07') ? 'smug' : 'polite'} straw={200} strawAng={0} sip={1} />
    {s > T('f25b') && <g transform={`translate(960,${560}) scale(${pop(s, T('f25b'))})`}><rect x={-220} y={-60} width={440} height={120} fill="#f6f3ea" stroke={INK} strokeWidth={5} />{Tx(0, -14, 'terms & conditions, page 47', 30, INK)}{Tx(0, 30, '(the fees are here)', 22, '#8a8476')}</g>}
  </Stage>; };

// ===== 8. HOW BIG IS A NORMAL STRAW? (ICI averages) =====
export const HowBig: React.FC = () => { const {s} = useSec(); const cost = s >= T('f28');
  return <Stage cam={cost ? [[T('f28'), 960, 540, 1.0], [T('y05'), 800, 560, 1.08], [T('s08'), 1250, 500, 1.15]] : [[T('f26'), 960, 540, 1.0], [T('f27'), 1000, 540, 1.0]]}
    over={<>{!cost && <Kin x={960} y={110} txt="average yearly fee (ICI, 2024)" t={T('f26')} size={76} color="#fff" />}
      {cost && <Kin x={960} y={110} txt="even 0.40% ≈ −$138,570 over 40 years" t={W('f28', 'about a hundred')} size={70} color="#ffb3a8" />}</>}>
    <BG a="#1c2028" b="#0a0b0e" /><Motes n={20} color={GOLD} o={0.16} /><Floor y={900} c="#12141a" />
    {!cost && <><Bars x={460} y={840} max={1.0} h={520} w={170} items={[['1.00%', 1.0, DEBT, T('f26') + 0.4], ['0.40%', 0.4, '#e8a84a', W('f26', 'zero point four')], ['0.05%', 0.05, PAY, W('f27', 'zero point zero five')]]} />
      {Tx(545, 890, 'Sip', 34, '#ffb3a8')}{s > W('f26', 'zero point four') && Tx(775, 890, 'avg stock fund', 30, '#f2c88a')}{s > W('f27', 'zero point zero five') && Tx(1005, 890, 'stock index fund', 30, '#9fe8b4')}
      <SipT x={1560} y={420} s={0.8} mood={s > W('f27', 'Five hundredths') ? 'shock' : 'polite'} straw={0} /></>}
    {cost && <><FundJar x={660} y={880} s={1.1} lvl={0.85} label="NO FEE" amt="$1.31M" /><FundJar x={1160} y={880} s={1.1} lvl={0.75} label="0.40% FEE" amt="$1.17M" amtC="#f2c88a" />
      <Hero x={300} y={920} s={0.9} mood={btw(s, 'y05') ? 'angry' : 'worried'} pose={btw(s, 'y05', 's08') ? 'point' : 'down'} lookX={1} amt={spring(s, [T('y05')], 18, 6)} />
      <SipT x={1580} y={420} s={0.95} mood={btw(s, 's08') ? 'smug' : 'polite'} straw={btw(s, 's08') ? 0 : 0} />
      {s > T('y05') && <StrawCmp x={1580} y={820} big={60} small={3} t={T('y05')} gap={110} />}</>}
  </Stage>; };

// ===== 9. BEA =====
export const BeaSc: React.FC = () => { const {s} = useSec(); const fair = s >= T('f30');
  return <Stage cam={fair ? [[T('f30'), 960, 520, 0.95], [T('f31'), 900, 540, 1.0]] : [[T('f29'), 960, 520, 0.95], [T('b01'), 1150, 540, 1.1], [T('b02'), 1300, 500, 1.05], [T('y06'), 760, 540, 1.1], [T('b03'), 1150, 540, 1.1]]}
    over={<>{s < T('b01') && <Kin x={960} y={1000} txt="Bea · 50 years of bees" t={W('f29', 'Bea has')} size={60} color="#fff3d6" />}
      {btw(s, 'b01', 'b02') && <Kin x={960} y={1000} txt="every jar has a straw. choose a smaller one." t={W('b01', 'You can')} size={56} color="#fff3d6" />}
      {btw(s, 'b02', 'y06') && <Kin x={960} y={1000} txt="bees give back. mosquitoes just take." t={W('b02', 'They give')} size={56} color="#fff3d6" />}
      {fair && <><Kin x={960} y={1000} txt="good advice can be worth paying for" t={W('f30', 'Good advice')} size={56} color="#fff3d6" t2={T('f31')} />
        <Kin x={960} y={1000} txt="the problem: paying without KNOWING" t={W('f31', 'paying without')} size={60} color="#fff3d6" /></>}</>}>
    <Garden tone="day" /><Hive x={1560} y={900} s={0.9} /><Hive x={1760} y={900} s={0.75} />
    {[0, 1, 2, 3, 4].map((i) => <Bee key={i} cx={1600 + (i % 2) * 120} cy={420 + i * 30} r={80 + i * 20} ph={i * 1.3} s={btw(s, 'b02', 'y06') ? 1.3 : 1} />)}
    <Squash x={1260} y={900} amt={spring(s, [T('b01'), T('b03')], 18, 6)}><BeaT x={1260} y={900} lookX={-1} /></Squash>
    {fair && <g transform={`translate(${960},${360}) scale(${pop(s, T('f30'))})`}><rect x={-220} y={-110} width={440} height={220} rx={20} fill="#f6f3ea" stroke={INK} strokeWidth={5} />
      {Tx(-100, -40, 'bee', 40, '#2a8a4e')}{Tx(100, -40, 'mosquito', 40, '#c83a2a')}{Tx(-100, 20, 'gives back', 30, INK)}{Tx(100, 20, 'just takes', 30, INK)}{Tx(-100, 76, '✓ worth it', 32, '#2a8a4e')}{Tx(100, 76, '✗ leak', 32, '#c83a2a')}
      <path d="M0,-90 L0,96" stroke="#c8c2b6" strokeWidth={4} /></g>}
    <Hero x={560} y={900} walk={s < T('f29') + 2.4 ? s * 8 : 0} mood={btw(s, 'y06') ? 'smile' : 'neutral'} pose={btw(s, 'y06', 'b03') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y06')], 18, 6)} />
  </Stage>; };

// ===== 10. FIND IT (fact sheet, 401(k) disclosure, ask the adviser) =====
export const FindIt: React.FC = () => { const {s} = useSec(); const mine = s >= T('y07');
  return <Stage cam={mine ? [[T('y07'), 900, 540, 1.05], [T('s09'), 1200, 520, 1.15]] : [[T('f32'), 960, 540, 1.0], [T('b04'), 1250, 560, 1.1], [T('f33'), 960, 540, 1.0], [T('f34'), 960, 540, 1.0]]}
    over={<>{s < T('b04') && <Kin x={960} y={110} txt="step 1: the fact sheet → EXPENSE RATIO" t={W('f32', 'fact sheet')} size={66} color={GOLD} />}
      {btw(s, 'f33', 'f34') && <Kin x={960} y={110} txt="401(k)? → read the fee disclosure" t={W('f33', 'fee disclosure')} size={70} color={GOLD} />}
      {btw(s, 'f34', 'y07') && <Kin x={960} y={110} txt={'"What do I pay you, in dollars, every year?"'} t={W('f34', 'What do I')} size={62} color="#fff" />}
      {mine && <Kin x={960} y={110} txt="his fund: 1.00%" t={W('y07', 'one point')} size={96} color="#ffb3a8" />}</>}>
    <Room tone="warm" window={false} lamp={1} /><Motes n={16} color={WARM} o={0.18} /><Desk x={1000} y={800} w={1000} /><Lamp x={1460} y={792} />
    {s < T('f33') && <><g transform={`translate(860,${470}) scale(${0.95 * pop(s, T('f32'))})`}><FactSheet x={0} y={0} name="A FUND" er="?.??%" erC="#5a6070" hi={prog(s, W('f32', 'expense ratio'), 0.8)} /></g>
      <g transform={`translate(${980 + Math.sin(s * 1.5) * 30},${600})`}><circle r={70} fill="#cfe6ff33" stroke={INK} strokeWidth={8} /><path d="M50,50 L110,110" stroke={INK} strokeWidth={14} strokeLinecap="round" /></g>
      {s > T('b04') - 0.6 && <Squash x={1500} y={900} amt={spring(s, [T('b04')], 18, 6)}><BeaT x={1500} y={900} s={0.9} lookX={-1} /></Squash>}</>}
    {btw(s, 'f33', 'f34') && <Doc x={960} y={520} s={0.95} title="401(k) FEE DISCLOSURE" lines={8}>{[0, 1, 2].map((i) => <g key={i}>{Tx(-150, 160 + i * 34, `fund ${'ABC'[i]}`, 26, INK, 'start')}{Tx(150, 160 + i * 34, ['0.05%', '0.62%', '1.10%'][i], 26, ['#2a8a4e', '#c87a2a', '#c83a2a'][i], 'end')}</g>)}</Doc>}
    {btw(s, 'f34', 'y07') && <><Hero x={640} y={900} s={0.9} mood="determined" pose="point" lookX={1} /><Egg x={1300} y={900} s={0.95} mood="worried" lookX={-1} sweat /><g transform="translate(1300,900)"><path d="M-30,-160 L0,-120 L30,-160 Z" fill="#2a3a6a" stroke={INK} strokeWidth={3} /></g></>}
    {mine && <><g transform={`translate(860,${460}) rotate(-3) scale(${pop(s, T('y07'))})`}><FactSheet x={0} y={0} name="GROWTH FUND" er="1.00%" hi={prog(s, W('y07', 'Expense'), 0.6)} /></g>
      <Hero x={380} y={920} s={0.9} mood={btw(s, 's09') ? 'determined' : 'worried'} pose="hold" lookX={1} />
      <SipT x={1450} y={420} s={0.9} t={T('y07') + 0.3} mood={btw(s, 's09') ? 'sad' : 'shock'} straw={0} /></>}
  </Stage>; };

// ===== 11. THE SWITCH =====
export const Switch: React.FC = () => { const {s} = useSec(); const swap = W('f35', 'So he did'); const after = s >= T('f37'); const drink = s >= T('f38');
  return <Stage cam={drink ? [[T('f38'), 960, 540, 1.0], [T('s11'), 1200, 540, 1.15]] : after ? [[T('f37'), 960, 540, 1.0]] : [[T('f35'), 960, 540, 1.0], [T('f36'), 960, 540, 1.0], [T('s10'), 1250, 480, 1.25], [T('y08'), 800, 560, 1.15]]}
    over={<>{s < T('f36') && <Kin x={960} y={110} txt="1.00% → 0.05% index fund" t={swap} size={84} color="#9fe8b4" />}
      {btw(s, 'f36', 's10') && <><Kin x={960} y={110} txt="retirement account: switching is usually tax-free" t={T('f36')} size={58} color="#9fe8b4" t2={W('f36', 'In a normal')} />
        <Kin x={960} y={110} txt="normal account: selling can mean taxes → check first" t={W('f36', 'In a normal')} size={58} color={GOLD} /></>}
      {after && !drink && <Kin x={960} y={110} txt="same $500 · same 40 years · same market" t={T('f37')} size={70} color="#fff" />}
      {drink && <Kin x={960} y={110} txt="Sip's 40-year drink: $316,661 → $18,283" t={T('f38')} size={70} color="#9fe8b4" />}</>}>
    <BG a="#132018" b="#0a0c0b" /><Motes n={22} color={PAY} o={0.2} /><Floor y={900} c="#121614" />
    {!drink && <><FundJar x={1000} y={880} s={1.15} lvl={after ? interpolate(s, [T('f37'), T2('f37')], [0.5, 0.92], clamp) : 0.5} grow={prog(s, swap, 1)} label={s > swap ? 'INDEX FUND' : 'MY FUND'}
        amt={after && s > W('f37', 'one point two') ? '≈ $1.29M' : undefined} />
      {!after && <g transform={`translate(520,${440}) rotate(${-4}) scale(${0.8 * pop(s, T('f35'))})`}><g transform={`scale(${Math.abs(Math.cos(Math.min(Math.PI, Math.max(0, (s - swap) * 4)) / 2 * 2))},1)`}>
        <FactSheet x={0} y={0} name={s > swap + 0.4 ? 'INDEX FUND' : 'GROWTH FUND'} er={s > swap + 0.4 ? '0.05%' : '1.00%'} erC={s > swap + 0.4 ? '#2a8a4e' : '#c83a2a'} hi={1} /></g></g>}
      <SipT x={1150} y={interpolate(s, [T('f37'), T('f37') + 1], [460, 520], clamp)} s={after ? 0.6 : 0.9} land={after} mood={btw(s, 's10') ? 'shock' : after ? 'sad' : 'polite'} straw={after ? 130 : 230} strawW={interpolate(s, [swap, swap + 0.6], [16, 3], clamp)} strawAng={-4} sip={s < swap ? 1 : 0} />
      <Hero x={1560} y={900} s={0.95} mood={btw(s, 'y08') ? 'determined' : after ? 'happy' : 'neutral'} band={s > T('y08')} pose={btw(s, 'y08', 'f37') ? 'fist' : after ? 'wave' : 'down'} lookX={-1} amt={spring(s, [swap, T('y08')], 18, 6)} /></>}
    {drink && <><Bars x={520} y={820} max={320000} h={500} w={200} items={[['$316,661', 316661, '#9a6aff', T('f38') + 0.2], ['$18,283', 18283, PAY, W('f38', 'about eighteen')]]} />
      {Tx(620, 870, 'at 1%', 36, '#c9b6ff')}{s > W('f38', 'about eighteen') && Tx(880, 870, 'at 0.05%', 36, '#9fe8b4')}
      <Leaf x={1450} y={700} s={interpolate(s, [T('s11'), T2('s11')], [1, 0.6], clamp)} /><SipT x={1440} y={600} s={0.45} land mood="sad" straw={60} strawW={3} />
      <Hero x={1760} y={920} s={0.8} mood="smile" band lookX={-1} /></>}
  </Stage>; };

// ===== 12. CHEAP ≠ WORSE =====
export const Cheap: React.FC = () => { const {s} = useSec(); const race = s >= T('f40'); const bea = s >= T('b06');
  return <Stage cam={bea ? [[T('b06'), 1100, 540, 1.05], [T('y09'), 800, 560, 1.1]] : race ? [[T('f40'), 960, 540, 1.0]] : [[T('f39'), 960, 540, 1.0]]}
    over={<>{!race && <Kin x={960} y={110} txt="index fund = the whole market, minus a tiny fee" t={W('f39', 'An index fund')} size={60} color="#9fe8b4" />}
      {race && !bea && <Kin x={960} y={110} txt="paying more ≠ getting more" t={W('f40', 'So paying')} size={90} color={GOLD} />}
      {bea && <Kin x={960} y={1000} txt="a fancy jar doesn't make sweeter honey" t={T('b06')} size={60} color="#fff3d6" t2={T('y09')} />}</>}>
    {!bea ? <><BG a="#1a2228" b="#0a0c0e" /><Motes n={20} color={HONEY} o={0.16} /><Floor y={900} c="#121518" /></> : <Garden tone="dusk" />}
    {!race && <g transform="translate(960,640)"><path d="M-300,40 L300,40 L250,220 L-250,220 Z" fill="#a8683a" stroke={INK} strokeWidth={6} />
      {Array.from({length: 24}, (_, i) => { const p = pop(s, T('f39') + 0.6 + i * 0.08); return p > 0 ? <g key={i} transform={`translate(${(i % 8 - 3.5) * 66},${40 - Math.floor(i / 8) * 54}) scale(${p})`}><rect x={-28} y={-48} width={56} height={52} rx={6} fill={['#6aa8e8', '#e8a84a', '#9a6aff', '#5fd08a', '#ff8aa8'][i % 5]} stroke={INK} strokeWidth={3} /></g> : null; })}
      {Tx(0, 160, 'THE WHOLE MARKET', 40, '#fff')}</g>}
    {race && !bea && <><path d="M200,820 L1720,820" stroke="#4a4458" strokeWidth={6} strokeDasharray="20 16" />
      {[['index fund · 0.05%', PAY, 1.0], ['pricey fund · 1%', '#9a6aff', 0.86]].map(([l, c, sp], i) => { const x = 260 + interpolate(s, [T('f40'), T2('f40')], [0, 1200], clamp) * (sp as number);
        return <g key={i}><Egg x={x} y={720 + i * 160 - 60} s={0.5} mood={i ? 'tired' : 'happy'} walk={s * 12} lookX={1} />{Tx(x, 720 + i * 160 - 260, l as string, 34, c as string)}{i === 1 && <Sip x={x - 60} y={720 + i * 160 - 200} s={0.4} straw={60} strawAng={20} sip={1} />}</g>; })}</>}
    {bea && <><Hive x={1600} y={900} s={0.8} />{[0, 1, 2].map((i) => <Bee key={i} cx={1620} cy={460 + i * 40} r={90 + i * 20} ph={i * 2} />)}
      <Squash x={1300} y={900} amt={spring(s, [T('b06')], 18, 6)}><BeaT x={1300} y={900} lookX={-1} /></Squash>
      {s > T('y09') && <g transform={`translate(900,${600}) scale(${pop(s, T('y09'))})`}><path d="M-110,20 L110,20 Q100,-30 0,-40 Q-100,-30 -110,20 Z" fill="#e8c27a" stroke={INK} strokeWidth={4} /><path d="M-104,6 L104,6" stroke="#5fd08a" strokeWidth={8} /><rect x={-110} y={20} width={220} height={24} rx={8} fill="#e8c27a" stroke={INK} strokeWidth={4} />
        <g transform="translate(150,-60) rotate(12)"><rect x={-60} y={-34} width={120} height={68} rx={8} fill="#f6f3ea" stroke={INK} strokeWidth={4} />{Tx(0, 12, 'TIP: $$$', 30, '#c83a2a')}</g></g>}
      <Hero x={560} y={900} mood={btw(s, 'y09') ? 'smile' : 'neutral'} pose={btw(s, 'y09') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y09')], 18, 6)} /></>}
  </Stage>; };

// ===== 13. FIVE MOVES =====
export const Moves: React.FC = () => { const {s} = useSec();
  const mv: [string, string, string][] = [['f42', '1. find your straw', 'expense ratio of every fund'], ['f43', '2. compare it', 'next to a simple index fund'], ['f44', '3. hunt the cousins', 'loads · account · adviser · plan fees'],
    ['f45', '4. think in decades', '1% of everything × 40 years = a house'], ['f46', '5. check once a year', 'the cheapest 5-minute money job']];
  return <Stage cam={[[T('f41'), 960, 540, 1.0], [T('f44'), 960, 560, 1.02], [T('b05'), 1200, 560, 1.1]]}>
    <BG a="#2a2018" b="#120d0a" /><Motes n={18} color={WARM} o={0.16} />
    <rect x={200} y={170} width={1240} height={760} rx={16} fill="#b8875a" stroke={INK} strokeWidth={8} /><rect x={224} y={194} width={1192} height={712} rx={10} fill="#c99a6a" />
    {Tx(820, 150, 'FIVE MOVES', 70, '#f2efe8')}
    {mv.map(([id, h, sub], i) => { const p = pop(s, T(id)); return p > 0 ? <g key={id} transform={`translate(${520 + (i % 2) * 600},${330 + Math.floor(i / 2) * 230}) rotate(${(i % 2 ? 2 : -2)}) scale(${p})`}>
      <rect x={-270} y={-90} width={540} height={180} fill={i === 4 ? '#fff27a' : '#f6f3ea'} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-86} r={12} fill={DEBT} stroke={INK} strokeWidth={3} />
      {Tx(0, -18, h, 46, INK)}{Tx(0, 40, sub, 30, '#5a6070')}</g> : null; })}
    <Squash x={1620} y={920} amt={spring(s, [T('b05')], 18, 6)}><BeaT x={1620} y={920} s={0.85} lookX={-1} /></Squash>
  </Stage>; };

// ===== 14. SMALL (ending) =====
export const Small: React.FC = () => { const {s} = useSec(); const wrap = s >= T('f48');
  return <Stage cam={wrap ? [[T('f48'), 960, 520, 0.95], [T('f49'), 960, 540, 1.0]] : [[T('f47'), 960, 540, 1.0], [T('s12'), 1250, 540, 1.2], [T('y10'), 900, 560, 1.1], [T('s13'), 1250, 540, 1.2]]}
    over={<>{wrap && <><Kin x={960} y={110} txt="the fees you never see drink the longest" t={T('f48')} size={66} color="#fff" t2={T('f49')} />
      <Kin x={960} y={110} txt="1% of everything. every year. forever." t={T('f49')} size={76} color={GOLD} t2={W('f49', 'So find')} />
      <Kin x={960} y={110} txt="find the straw in your jar. make it small." t={W('f49', 'So find')} size={76} color="#9fe8b4" /></>}</>}>
    <Garden tone="dusk" /><Hive x={1700} y={900} s={0.8} />{[0, 1].map((i) => <Bee key={i} cx={1700} cy={480 + i * 40} r={80} ph={i * 2} />)}
    <FundJar x={1150} y={900} s={1.0 + prog(s, T('f47'), 8) * 0.25} lvl={interpolate(s, [T('f47'), T2('f49')], [0.5, 0.95], clamp)} grow={1} label="INDEX FUND" amt={wrap ? '$1.29M' : undefined} />
    {!wrap && Array.from({length: 3}, (_, i) => { const p = ((s - T('f47')) / 1.2 + i / 3) % 1; return <Coin key={i} x={1150 + (i - 1) * 30} y={420 + p * 160} r={16} />; })}
    <SipT x={1290} y={interpolate(s, [T('f47'), T2('f47')], [520, 570], clamp)} s={interpolate(s, [T('f47'), T2('f47')], [0.6, 0.3], clamp)} land mood={btw(s, 's13') ? 'polite' : 'sad'} straw={90} strawW={3} strawAng={-10} />
    <Hero x={640} y={900} mood={btw(s, 'y10') ? 'smile' : 'happy'} band pose={btw(s, 'y10', 's13') ? 'point' : wrap ? 'wave' : 'hold'} lookX={1} amt={spring(s, [T('y10')], 18, 6)} />
  </Stage>; };
