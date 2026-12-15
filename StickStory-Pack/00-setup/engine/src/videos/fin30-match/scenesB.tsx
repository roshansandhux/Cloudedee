// fin30 "MATCH." version B scenes (~11 min). Global time from the B voice track; every speaker on screen while talking.
// Premium motion: springy squash & stretch, keyed cameras, kinetic numbers, Lefty's tail sway/hops/sack, flying envelopes, self-drawing curves.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, Room, Grain, HAND, INK, WARM, Motes, Squash, spring, smooth, Kin, Desk, Older, Page, FundJar,
  Lefty, Gus, Cart, Env, Office, Table, Form, Packet, BadgeCard, GOLD, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';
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
const Coin: React.FC<{x: number; y: number; r?: number; txt?: string}> = ({x, y, r = 18, txt = '$'}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">{txt}</text></g>;
const Tx = (x: number, y: number, txt: string, size: number, fill: string, anchor: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} textAnchor={anchor} fontFamily={HAND} fontSize={size} fill={fill}>{txt}</text>;
const pop = (s: number, t: number) => prog(s, t, 0.3) * (1 + spring(s, [t], 18, 6) * 0.12);
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const fvm = (m: number, r: number, yrs: number) => { const i = r / 12, n = yrs * 12; return m * (Math.pow(1 + i, n) - 1) / i; };
const Hero: React.FC<{x: number; y: number; s?: number; mood?: any; pose?: string; lookX?: number; lookY?: number; walk?: number; sweat?: boolean; band?: boolean; amt?: number; old?: number}> =
  ({x, y, s = 1, mood = 'neutral', pose = 'down', lookX = 0, lookY = 0, walk = 0, sweat, band, amt = 0, old = 0}) => { const t = useTalk('you');
    return <Squash x={x} y={y} amt={amt}><Egg x={x} y={y} s={s} talk={t} mood={mood} pose={pose} lookX={lookX} lookY={lookY} walk={walk} sweat={sweat} band={band ? '#3fbf6a' : undefined} /><Older x={x} y={y} s={s} o={old} /></Squash>; };
const LeftyT: React.FC<Omit<React.ComponentProps<typeof Lefty>, 'talk'> & {t?: number}> = ({t, ...p}) => { const {s} = useSec(); const k = useTalk('lefty');
  const sc = t === undefined ? 1 : pop(s, t); if (sc <= 0) return null;
  return <Squash x={p.x} y={p.y} amt={k > 0.5 ? Math.sin(s * 9) * 0.03 : 0}><g transform={`translate(${p.x},${p.y}) scale(${sc}) translate(${-p.x},${-p.y})`}><Lefty {...p} talk={k} /></g></Squash>; };
const GusT: React.FC<Omit<React.ComponentProps<typeof Gus>, 'talk'>> = (p) => { const {s} = useSec(); const k = useTalk('gus');
  return <Gus {...p} talk={k} pose={p.pose ?? (k > 0.4 && Math.sin(s * 1.8) > 0.5 ? 'point' : k > 0.4 && Math.sin(s * 1.3) < -0.6 ? 'shrug' : 'down')} />; };
const Stamp: React.FC<{x: number; y: number; txt: string; t: number; c?: string; r?: number; size?: number}> = ({x, y, txt, t, c = DEBT, r = -8, size = 64}) => { const {s} = useSec(); if (s < t) return null;
  const k = interpolate(s, [t, t + 0.18], [2.2, 1], clamp) + spring(s, [t + 0.18], 22, 7) * 0.06; const w = txt.length * size * 0.52 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} opacity={interpolate(s, [t, t + 0.12], [0, 1], clamp)}><rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.4} rx={12} fill="none" stroke={c} strokeWidth={8} />{Tx(0, size * 0.32, txt, size, c)}</g>; };
const Card: React.FC<{x: number; y: number; t: number; h: string; sub?: string; c?: string; r?: number; w?: number}> = ({x, y, t, h, sub, c = '#f6f3ea', r = 0, w = 520}) => { const {s} = useSec(); const p = pop(s, t); if (p <= 0) return null;
  return <g transform={`translate(${x},${y + Math.sin(s * 1.6 + x) * 4}) rotate(${r}) scale(${p})`}><rect x={-w / 2} y={-80} width={w} height={160} rx={14} fill={c} stroke={INK} strokeWidth={5} />
    {Tx(0, sub ? -8 : 16, h, 46, INK)}{sub && Tx(0, 46, sub, 30, '#5a6070')}</g>; };
const Bar: React.FC<{x: number; y: number; w?: number; h: number; c: string; lab: string; val?: string; p: number}> = ({x, y, w = 160, h, c, lab, val, p}) => p <= 0 ? null : <g transform={`translate(${x},${y})`}>
  <rect x={-w / 2} y={-h * p} width={w} height={h * p} rx={10} fill={c} stroke={INK} strokeWidth={5} />{val && Tx(0, -h * p - 22, val, 52, '#f2efe8')}{Tx(0, 50, lab, 36, '#cfcbd6')}</g>;
const Pigeon: React.FC<{x: number; y: number; cols?: number; rows?: number}> = ({x, y, cols = 6, rows = 3}) => <g transform={`translate(${x},${y})`}>{Array.from({length: cols * rows}, (_, i) => <g key={i}>
  <rect x={(i % cols) * 110} y={Math.floor(i / cols) * 100} width={104} height={94} fill="#5a4030" stroke={INK} strokeWidth={4} />
  <rect x={(i % cols) * 110 + 14} y={Math.floor(i / cols) * 100 + 40} width={76} height={40} fill={i === cols + 3 ? GOLD : '#e8e2d4'} stroke={INK} strokeWidth={2} /></g>)}</g>;
const Sandwich: React.FC<{x: number; y: number; s?: number; half?: boolean}> = ({x, y, s = 1, half}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d={half ? 'M-80,20 L0,-60 L0,20 Z' : 'M-80,20 L0,-60 L80,20 Z'} fill="#e8c27a" stroke={INK} strokeWidth={4} /><path d={half ? 'M-70,8 L0,8' : 'M-70,8 L70,8'} stroke="#5fd08a" strokeWidth={8} /><path d={half ? 'M-66,0 L0,0' : 'M-66,0 L66,0'} stroke="#e85a5a" strokeWidth={6} /></g>;
const Chair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-160,0 L-120,-120 L140,-100 L170,0" stroke="#e8e2d4" strokeWidth={10} fill="none" /><path d="M-130,-110 L120,-92 L150,-170 L-100,-190 Z" fill="#e85a5a" stroke={INK} strokeWidth={4} opacity={0.85} /></g>;
const Shades: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y - 232 * s}) scale(${s})`}><rect x={-62} y={-20} width={54} height={30} rx={10} fill={INK} /><rect x={8} y={-20} width={54} height={30} rx={10} fill={INK} /><path d="M-8,-8 L8,-8" stroke={INK} strokeWidth={5} /></g>;

// ===== 1. COLD OPEN =====
export const Open: React.FC = () => { const {s} = useSec(); const office = s >= T('f03');
  return <Stage cam={office ? [[T('f03'), 960, 560, 1.0], [T('f04'), 1120, 540, 1.15], [T('l01'), 1300, 540, 1.25], [T('f05'), 1100, 540, 1.05]] : [[0, 960, 540, 1.1], [W('f01', 'one in four'), 960, 560, 1.0], [T('f02'), 1000, 560, 1.12]]}
    over={<>{!office && <><Kin x={960} y={130} txt="$1,500 a year. FREE." t={W('f01', 'fifteen')} size={96} color={GOLD} t2={W('f01', 'one in four')} />
        <Kin x={960} y={130} txt="about 1 in 4 say: no thanks." t={W('f01', 'one in four')} size={84} color="#ffb3a8" t2={T('f02')} />
        <Kin x={960} y={130} txt="one form. never filled in." t={T('f02')} size={80} color="#fff" /></>}
      {office && <><Kin x={960} y={110} txt="age 23 · $50,000 a year" t={T('f03', 0.1)} size={66} color="#2f3646" t2={T('f04')} />
        <Kin x={960} y={110} txt="nobody reads page 41." t={W('f04', 'Nobody')} size={72} color="#b8402a" t2={T('f05')} />
        <Kin x={960} y={110} txt="Lefty wants $328,102." t={W('f05', 'three hundred')} size={80} color="#b8402a" /></>}</>}>
    {!office && <><BG a="#1e1a14" b="#08070a" /><Motes n={26} color={GOLD} o={0.22} />
      {s < T('f02') && [0, 1, 2, 3].map((i) => { const last = i === 3; return <g key={i}><Egg x={480 + i * 320} y={900} s={0.8} mood={last ? 'neutral' : 'happy'} pose={last ? 'down' : s > W('f01', 'here') ? 'hold' : 'down'} lookX={last ? -1 : 0} flip={last && s > W('f01', 'no thanks')} />
        {!last && s > W('f01', 'here') && <Env x={480 + i * 320} y={700} s={0.35 * pop(s, W('f01', 'here') + i * 0.15)} glow={0.8} />}
        {last && s > W('f01', 'one in four') && <Stamp x={480 + i * 320} y={560} txt="NO THANKS" t={W('f01', 'no thanks')} size={40} />}</g>; })}
      {s >= T('f02') && <><Table x={960} y={760} w={760} /><Env x={960} y={690} s={0.9} glow={0.8} name="MATCH · YOU" />
        {Array.from({length: 8}, (_, i) => <Page key={i} x={1300} y={500} txt={['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG'][i]} p={interpolate(s, [T('f02', 0.3) + i * 0.5, T('f02', 0.3) + i * 0.5 + 1.4], [0, 1], clamp)} i={i} />)}
        <g opacity={prog(s, W('f02', 'Year after'), 1.5) * 0.6}>{Array.from({length: 30}, (_, i) => <circle key={i} cx={880 + (i * 37) % 170} cy={640 + (i * 23) % 50} r={3} fill="#a8a2b0" />)}</g></>}</>}
    {office && <><Office tone="day" /><Motes n={14} color="#fff" o={0.25} /><Desk x={1100} y={820} w={820} />
      <Packet x={1240} y={720} s={0.75 + pop(s, W('f04', 'page forty')) * 0.1} page={s > W('f04', 'page forty') ? 'p. 41 · FREE MONEY' : undefined} />
      {s > T('l01') - 0.4 && <LeftyT x={1520} y={interpolate(s, [T('l01') - 0.4, T('l01') + 0.1], [1150, 900], clamp)} s={0.95} mood={s > T('f05') ? 'smug' : 'sly'} sack={btw(s, 'f05') ? 0.5 : 0} lookX={-1} />}
      <Hero x={640} y={900} mood={s > T('l01') ? 'shock' : 'smile'} pose={s < T('f03', 0.4) ? 'wave' : 'down'} lookX={1} walk={s < T('f03', 0.3) ? s * 8 : 0} amt={spring(s, [T('l01')], 18, 6)} />
      <BadgeCard x={640} y={740} s={0.45} /></>}
  </Stage>; };

// ===== 2 / 14. FINN on stage =====
const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn'); const a = outro ? T('f54') : T('f06');
  return <Stage cam={outro ? [[a, 960, 600, 1.05], [T2('f54'), 960, 580, 1.0]] : [[a, 960, 600, 1.12], [T2('f06'), 960, 580, 1.02]]}>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#0e0d0a" /><Motes n={26} color={GOLD} o={0.22} />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} /><ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Squash x={960} y={950} amt={spring(s, [a + 0.1, outro ? T('f54', 0.5) : W('f06', 'The match')], 18, 6)}><Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? 'happy' : 'smile'} pose={s < a + 1.6 ? 'wave' : !outro && s > W('f06', 'free lunch') ? 'point' : 'down'} lookX={!outro && s > W('f06', 'free lunch') ? 1 : 0} /></Squash>
    {!outro && <><Kin x={960} y={130} txt="MATCH." t={W('f06', 'The match')} size={120} color={GOLD} />
      {s > W('f06', 'free lunch') - 0.3 && <g transform={`translate(1500,${640}) scale(${pop(s, W('f06', 'free lunch') - 0.3)})`}><Env x={0} y={0} s={1.0} glow={1} /></g>}</>}
    {outro && s > T('f54', 0.15) && <g transform={`translate(1500,330) scale(${0.8 + 0.2 * prog(s, T('f54', 0.15), 0.3) + spring(s, [T('f54', 0.15)], 20, 7) * 0.08})`} opacity={prog(s, T('f54', 0.15), 0.3)}>
      <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} />{Tx(0, 22, 'SUBSCRIBE', 64, '#fff')}</g>}
    {outro && s > W('f54', 'comments') - 0.3 && <g transform={`translate(1500,${900}) scale(${pop(s, W('f54', 'comments') - 0.3)})`}><Lefty x={0} y={0} s={0.55} mood="munch" /><Sandwich x={60} y={-150} s={0.5} half /></g>}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ===== 3. THE JAR (what a 401(k) is) =====
export const JarSc: React.FC = () => { const {s} = useSec(); const tax = s >= T('f09'); const lock = s >= T('f10'); const lim = s >= T('f11');
  const slice = smooth(interpolate(s, [W('f08', 'Every payday'), W('f08', 'automatically')], [0, 1], clamp));
  return <Stage cam={lim ? [[T('f11'), 960, 540, 1.0]] : lock ? [[T('f10'), 960, 540, 1.05]] : tax ? [[T('f09'), 960, 540, 1.0], [T('y01'), 760, 580, 1.12]] : [[T('f07'), 960, 540, 1.0], [T('f08'), 1000, 560, 1.05]]}
    over={<>{!tax && <><Kin x={960} y={130} txt="401(k) = a section number in tax law" t={W('f07', 'four oh one')} size={66} color="#cfcbd6" t2={T('f08')} />
        <Kin x={960} y={130} txt="a jar at work. filled before you see it." t={T('f08')} size={74} color={GOLD} /></>}
      {tax && !lock && <Kin x={960} y={130} txt="goes in BEFORE income tax · grows for decades" t={T('f09', 0.1)} size={62} color="#9fe8b4" />}
      {lock && !lim && <Kin x={960} y={130} txt="money for future you, protected from present you" t={W('f10', "That's the point")} size={62} color="#fff" />}
      {lim && <><Kin x={960} y={130} txt="2026 limit: $24,500 a year" t={W('f11', 'twenty twenty-six')} size={84} color="#cfcbd6" t2={W('f11', 'part that')} />
        <Kin x={960} y={130} txt="watch the part that's FREE." t={W('f11', 'part that')} size={90} color={GOLD} /></>}</>}>
    <BG a="#1a2230" b="#0b0c12" /><Motes n={20} color={GOLD} o={0.16} /><Floor y={900} c="#12141a" />
    <FundJar x={1240} y={900} s={1.3} lvl={interpolate(s, [T('f08'), T2('f11')], [0.15, 0.7], clamp)} grow={tax ? 1 : 0} label="401(k)" />
    {!lock && <g transform="translate(560,520)"><rect x={-260} y={-80} width={520} height={160} rx={10} fill="#e8f4e2" stroke={INK} strokeWidth={5} />{Tx(-40, 16, 'PAYCHECK', 52, '#2e6b3f')}
      {slice > 0 && <g transform={`translate(${200 + slice * 540},${-slice * 120 + Math.sin(slice * Math.PI) * -80}) scale(${1 - slice * 0.4})`}><rect x={-60} y={-80} width={120} height={160} fill="#b8e8c4" stroke={INK} strokeWidth={5} />{Tx(0, 14, '6%', 44, INK)}</g>}</g>}
    {tax && !lock && <g transform={`translate(${560},${700})`} opacity={prog(s, T('f09', 0.3), 0.5)}><rect x={-120} y={-50} width={240} height={100} rx={10} fill="#5a4a6a" stroke={INK} strokeWidth={5} />{Tx(0, 14, 'TAX: later', 46, '#f2efe8')}
      <path d="M140,0 L260,0" stroke="#cfcbd6" strokeWidth={6} strokeDasharray="12 10" /></g>}
    {lock && <g transform={`translate(1240,${560}) scale(${pop(s, T('f10', 0.1))})`}><rect x={-70} y={-20} width={140} height={110} rx={14} fill={GOLD} stroke={INK} strokeWidth={6} /><path d="M-44,-20 L-44,-60 A44,44 0 0 1 44,-60 L44,-20" stroke={INK} strokeWidth={14} fill="none" /><circle cx={0} cy={36} r={12} fill={INK} /></g>}
    {lock && !lim && <g opacity={prog(s, W('f10', 'penalty'), 0.4)}><Stamp x={560} y={480} txt="EARLY = TAX + PENALTY" t={W('f10', 'penalty')} size={44} /></g>}
    {s > T('y01') - 0.4 && !lim && <Hero x={520} y={920} s={0.95} mood={btw(s, 'y01', 'f10') ? 'worried' : 'neutral'} pose={btw(s, 'y01', 'f10') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y01')], 18, 6)} />}
  </Stage>; };

// ===== 4. THE MATCH (50 cents per dollar up to 6%) =====
export const MatchSc: React.FC = () => { const {s} = useSec(); const maths = s >= T('f14'); const other = s >= T('f16');
  return <Stage cam={other ? [[T('f16'), 960, 540, 1.0]] : maths ? [[T('f14'), 960, 540, 1.0], [T('y02'), 760, 580, 1.12], [T('f15'), 960, 540, 1.0]] : [[T('f12'), 960, 540, 1.0], [T('f13'), 1000, 540, 1.05]]}
    over={<>{!maths && <><Kin x={960} y={130} txt="you save → the company ADDS more" t={T('f12', 0.2)} size={72} color={GOLD} t2={T('f13')} />
        <Kin x={960} y={130} txt="50¢ for every $1 · up to 6% of pay" t={T('f13', 0.2)} size={78} color={GOLD} /></>}
      {maths && !other && <Kin x={960} y={130} txt="no saving → no match." t={W('f15', 'No saving')} size={86} color="#ffb3a8" />}
      {other && <Kin x={960} y={130} txt="every plan is different: read your summary" t={T('f16', 0.1)} size={66} color="#fff" />}</>}>
    <BG a="#22201a" b="#0c0b09" /><Motes n={20} color={GOLD} o={0.18} /><Floor y={900} c="#16140f" />
    {!maths && <>{/* coin + half coin */}
      <g transform="translate(700,560)"><g transform={`scale(${pop(s, W('f12', 'You save'))})`}><Coin x={0} y={0} r={90} txt="$1" /></g>
        {s > W('f12', 'adds more') && <g transform={`translate(${260 - (1 - prog(s, W('f12', 'adds more'), 0.6)) * 200},0) scale(${pop(s, W('f12', 'adds more'))})`}><Coin x={0} y={0} r={64} txt="50¢" /></g>}
        {s > W('f12', 'adds more') && <g transform={`translate(520,${-220 + Math.sin(s * 2) * 8})`} opacity={prog(s, W('f12', 'adds more'), 0.4)}><rect x={-40} y={-20} width={80} height={110} rx={20} fill="#f6d6b8" stroke={INK} strokeWidth={5} />{Tx(0, -40, 'COMPANY', 30, '#cfcbd6')}</g>}</g>
      {s > T('f13') && <g transform={`translate(1360,560) scale(${pop(s, T('f13'))})`}><rect x={-260} y={-160} width={520} height={320} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={5} />
        {Tx(0, -100, 'HIS PLAN', 38, '#3a5a8a')}{Tx(0, -20, '+50¢ per $1', 64, INK)}{Tx(0, 50, 'up to 6% of pay', 48, '#1e7a3e')}{Tx(0, 120, '(a very common deal)', 28, '#8a8476')}</g>}</>}
    {maths && !other && <>
      <Bar x={560} y={820} h={360} c="#8fc4e8" lab="he saves 6%" val={s > W('f14', 'three thousand') ? '$3,000/yr' : undefined} p={prog(s, W('f14', 'six percent'), 0.8)} />
      <Bar x={860} y={820} h={180} c={GOLD} lab="company +3%" val={s > W('f14', 'Fifteen hundred') ? '$1,500/yr' : undefined} p={prog(s, W('f14', 'adds half'), 0.8)} />
      <Kin x={560} y={300} txt="$250/mo" t={W('f14', 'two hundred and fifty')} size={56} color="#cfe6ff" />
      <Kin x={860} y={420} txt="$125/mo" t={W('f14', 'hundred and twenty-five')} size={56} color={GOLD} />
      {s > W('f15', 'No saving') && <g><Env x={1400} y={560} s={0.9} glow={0.3} /><path d="M1280,440 L1520,680 M1520,440 L1280,680" stroke={DEBT} strokeWidth={16} strokeLinecap="round" opacity={prog(s, W('f15', 'No saving'), 0.3)} /></g>}
      {s > T('y02') - 0.4 && <Hero x={1300} y={920} s={0.9} mood={btw(s, 'y02', 'f15') ? 'shock' : 'worried'} pose={btw(s, 'y02', 'f15') ? 'shrug' : 'down'} lookX={-1} amt={spring(s, [T('y02')], 18, 6)} />}</>}
    {other && <><Card x={560} y={420} t={W('f16', 'dollar for dollar')} h="$1 per $1" sub="up to 3–4% of pay" r={-3} />
      <Card x={1360} y={420} t={T('f16', 0.05)} h="50¢ per $1" sub="up to 6% (his plan)" c="#fff6d0" r={3} />
      <Card x={960} y={660} t={W('f16', 'nothing at all')} h="no match" sub="(it happens)" c="#e8e2d4" />
      <Card x={960} y={860} t={W('f16', 'worth thousands')} h="boring = worth thousands" c="#c8f0d4" w={620} /></>}
  </Stage>; };

// ===== 5. LEFTY (payday, the gold envelope on the table) =====
export const LeftySc: React.FC = () => { const {s} = useSec(); const note = s >= T('f18'); const mont = s >= T('f19');
  const mi = Math.min(11, Math.floor(interpolate(s, [T('f19', 0.2), T2('f19')], [0, 12], clamp))); const mp = interpolate(s, [T('f19', 0.2), T2('f19')], [0, 12], clamp) % 1;
  return <Stage cam={mont ? [[T('f19'), 960, 540, 1.0], [T('l05'), 1250, 540, 1.15]] : note ? [[T('f18'), 960, 540, 1.0], [T('l04'), 1300, 540, 1.2]] : [[T('f17'), 960, 540, 1.0], [T('y03'), 760, 580, 1.12], [T('l02'), 1250, 540, 1.2], [T('y04'), 800, 580, 1.1], [T('l03'), 1250, 520, 1.2]]}
    over={<>{!note && <Kin x={960} y={110} txt="payday: two envelopes" t={T('f17', 0.1)} size={70} color="#2f3646" t2={T('y03')} />}
      {note && !mont && <Kin x={960} y={110} txt="real life: unclaimed match just stays with the company" t={T('f18', 0.2)} size={52} color="#2f3646" />}
      {mont && <Kin x={960} y={110} txt="12 paydays. 12 gold envelopes. 0 claimed." t={T('f19', 0.1)} size={62} color="#b8402a" />}</>}>
    <Office tone={note && !mont ? 'dusk' : 'day'} /><Motes n={16} color={GOLD} o={0.18} /><Table x={1000} y={760} w={760} />
    {!mont && <>{s < T('y03') && <Env x={860} y={690} s={0.7} pay />}
      <Env x={1120} y={690} s={0.7 * pop(s, W('f17', 'gold one'))} glow={prog(s, W('f17', 'gold one'), 0.6)} name="MATCH · YOU" amt="$125" />
      {s > T('l02') - 0.4 && <LeftyT x={1460} y={interpolate(s, [T('l02') - 0.4, T('l02') + 0.1], [1150, 900], clamp)} s={0.95} mood={btw(s, 'l04') ? 'smug' : 'sly'} sack={btw(s, 'l03') ? 0.4 : 0} grab={btw(s, 'l02', 'y04') ? 0.6 : 0} lookX={-1} />}
      {note && <Stamp x={1120} y={460} txt="STAYS WITH THE COMPANY" t={W('f18', 'just stays')} size={40} c="#3a5a8a" r={-4} />}
      <Hero x={600} y={900} mood={s > T('l02') ? 'shock' : btw(s, 'y03') ? 'neutral' : 'smile'} pose={btw(s, 'y03', 'l02') ? 'shrug' : s < T('y03') ? 'hold' : 'down'} lookX={1} amt={spring(s, [T('y03'), T('l02')], 18, 6)} />
      {s > T('y03') && <Env x={660} y={760} s={0.3} pay />}</>}
    {mont && <><Env x={860} y={690} s={0.65} pay />
      <Env x={1120 + smooth(Math.min(1, mp * 2)) * 300} y={690 - Math.sin(Math.min(1, mp * 2) * Math.PI) * 120} s={0.65 * (1 - smooth(Math.max(0, mp * 2 - 1)))} glow={0.6} />
      <g transform="translate(1000,330)"><rect x={-110} y={-70} width={220} height={140} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={5} /><rect x={-110} y={-70} width={220} height={40} fill="#c83a3a" stroke={INK} strokeWidth={5} />
        {Tx(0, 46, ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][mi], 64, INK)}</g>
      <LeftyT x={1500} y={900} s={1.0} mood={btw(s, 'l05') ? 'smug' : mp < 0.5 ? 'sly' : 'munch'} sack={0.4 + 0.6 * prog(s, T('f19'), T2('l05') - T('f19'))} grab={Math.max(0, Math.sin(mp * Math.PI)) * (s < T('l05') ? 0.8 : 0)} lookX={-1} />
      <Hero x={560} y={900} mood="neutral" pose={mp < 0.4 ? 'hold' : 'down'} lookX={1} /></>}
  </Stage>; };

// ===== 6. WHY? (four reasons + the study) =====
export const WhySc: React.FC = () => { const {s} = useSec(); const study = s >= T('f23');
  return <Stage cam={study ? [[T('f23'), 960, 540, 1.0], [T('f25'), 960, 560, 1.02], [T('l07'), 1250, 540, 1.15]] : [[T('f20'), 960, 540, 1.0], [T('l06'), 1250, 560, 1.15]]}
    over={<>{!study && <Kin x={960} y={130} txt="why skip free money?" t={T('f20', 0.1)} size={90} color="#fff" />}
      {study && s < T('f24') && <Kin x={960} y={130} txt="study of 4.4 million workers: 1 in 4 missed the full match" t={T('f23', 0.2)} size={52} color="#fff" />}
      {s >= T('f24') && s < T('f25') && <Kin x={960} y={130} txt="≈ $1,336 a year each · ≈ $24 BILLION a year" t={T('f24', 0.1)} size={64} color={GOLD} />}
      {s >= T('f25') && <Kin x={960} y={130} txt="under 30s: about twice as likely to miss it" t={T('f25', 0.1)} size={66} color="#ffb3a8" />}</>}>
    <BG a="#24201c" b="#0d0b0a" /><Motes n={20} color={WARM} o={0.16} /><Floor y={900} c="#16130f" />
    {!study && <><Card x={560} y={360} t={W('f21', 'Reason one')} h="1. feels like a pay cut" r={-3} />
      <Card x={1240} y={360} t={W('f21', 'Reason two')} h="2. retirement = 100 years away" r={3} w={600} />
      <Card x={560} y={590} t={W('f22', 'Reason three')} h="3. the form (and the password)" r={2} w={600} />
      <Card x={1240} y={590} t={W('f22', 'Reason four')} h="4. nobody explains it" r={-2} />
      {s > T('l06') - 0.5 && <LeftyT x={1560} y={900} s={0.9} t={T('l06') - 0.5} mood="smug" sack={0.5} lookX={-1} />}
      {s > T('l06') && <Card x={1160} y={790} t={T('l06', 0.3)} h="5. Lefty (very charming)" c="#ffd6a8" r={-4} w={560} />}
      <Hero x={460} y={920} s={0.85} mood="worried" lookX={1} sweat={btw(s, 'f21')} /></>}
    {study && s < T('f24') && <>{Array.from({length: 8}, (_, i) => { const miss = i % 4 === 3; return <g key={i}><Egg x={300 + i * 190} y={880} s={0.55} mood={miss ? 'neutral' : 'happy'} pose={miss ? 'down' : 'hold'} lookX={0} />
      {!miss && <Env x={300 + i * 190} y={740} s={0.22 * pop(s, T('f23', 0.4) + i * 0.08)} glow={0.6} />}{miss && <g opacity={prog(s, W('f23', 'one in four'), 0.4)}><circle cx={300 + i * 190} cy={760} r={110} fill="none" stroke={DEBT} strokeWidth={8} /></g>}</g>; })}</>}
    {s >= T('f24') && s < T('f25') && <><g transform={`translate(960,560) scale(${pop(s, T('f24', 0.1))})`}><Env x={0} y={0} s={1.4} glow={1} amt="$1,336/yr" />
      {Array.from({length: 24}, (_, i) => { const u = ((s - T('f24')) * 0.4 + i / 24) % 1; return <g key={i} opacity={(1 - u) * prog(s, W('f24', 'twenty-four'), 0.4)}><Env x={-800 + (i * 137) % 1600} y={-500 + u * 900} s={0.25} r={i * 30} /></g>; })}</g></>}
    {s >= T('f25') && <><Bar x={700} y={820} h={420} c="#ffb3a8" lab="under 30" val="30%" p={prog(s, W('f25', 'under thirty'), 0.8)} />
      <Bar x={1000} y={820} h={224} c="#8fc4e8" lab="over 60" val="16%" p={prog(s, W('f25', 'over sixty'), 0.8)} />
      {Tx(850, 900, 'missed the full match', 34, '#cfcbd6')}
      {s > T('l07') - 0.5 && <LeftyT x={1450} y={900} s={0.95} t={T('l07') - 0.5} mood="sly" sack={1} lookX={-1} />}</>}
  </Stage>; };

// ===== 7. THE MATH ($125 a month → $328K; +50% on day one) =====
export const MathSc: React.FC = () => { const {s} = useSec(); const beach = s >= T('l08') - 0.3 && s < T('f30'); const fifty = s >= T('f30');
  const p = smooth(interpolate(s, [W('f28', 'for forty'), T2('f28')], [0, 1], clamp)); const yrs = p * 40;
  const val = fvm(125, 0.07, Math.max(0.0001, yrs));
  return <Stage cam={fifty ? [[T('f30'), 960, 540, 1.0]] : beach ? [[T('l08'), 1250, 540, 1.1], [T('y06'), 760, 580, 1.12], [T('l09'), 1250, 520, 1.15]] : [[T('f26'), 960, 540, 1.0], [T('y05'), 860, 560, 1.05], [T('f29'), 960, 540, 1.0]]}
    over={<>{s < T('f27') && <Kin x={960} y={130} txt="$125 a month… is not just $125" t={T('f26', 0.2)} size={76} color="#fff" />}
      {s >= T('f27') && s < T('f28') && <Kin x={960} y={130} txt="invested · ~7% a year (careful guess, not a promise)" t={T('f27', 0.1)} size={58} color="#cfcbd6" />}
      {s >= T('f28') && !beach && !fifty && <Kin x={960} y={130} txt="$125/mo · 7% · 40 years" t={T('f28', 0.05)} size={74} color={GOLD} />}
      {fifty && s < T('f31') && <Kin x={960} y={130} txt="the match = +50% on day one" t={T('f30', 0.2)} size={86} color={PAY} />}
      {s >= T('f31') && <Kin x={960} y={130} txt="you won't find +50% anywhere else" t={T('f31', 0.5)} size={76} color="#fff" />}</>}>
    <BG a="#1a1e2e" b="#0b0c14" /><Motes n={22} color={GOLD} o={0.16} /><Floor y={920} c="#12131a" />
    {!beach && !fifty && <>
      <path d="M300,820 L1700,820 M300,820 L300,260" stroke="#4a4e62" strokeWidth={5} />
      {[0, 10, 20, 30, 40].map((y) => <g key={y}>{Tx(300 + y * 35, 870, `${23 + y}`, 34, '#8a8ea8')}</g>)}
      {s >= T('f28') && <path d={Array.from({length: Math.max(2, Math.round(p * 60) + 1)}, (_, i) => { const yy = i / Math.max(1, Math.round(p * 60)) * yrs; return `${i ? 'L' : 'M'}${300 + yy * 35},${820 - fvm(125, 0.07, Math.max(0.0001, yy)) / 340000 * 540}`; }).join(' ')} stroke={GOLD} strokeWidth={10} fill="none" strokeLinecap="round" />}
      {s >= T('f28') && <><circle cx={300 + yrs * 35} cy={820 - val / 340000 * 540} r={14} fill={GOLD} stroke={INK} strokeWidth={4} />{Tx(Math.min(1500, 300 + yrs * 35) + 20, 820 - val / 340000 * 540 - 30, money(val), 60, GOLD, 'end')}</>}
      {s >= T('f29') && <g transform="translate(1500,820)"><rect x={-60} y={-540 * 60000 / 340000} width={120} height={540 * 60000 / 340000} fill="#8fc4e8" stroke={INK} strokeWidth={4} opacity={prog(s, W('f29', 'sixty thousand'), 0.5)} />
        <rect x={-60} y={-540 * 328102 / 340000} width={120} height={540 * 268102 / 340000} fill={GOLD} stroke={INK} strokeWidth={4} opacity={prog(s, W('f29', 'Compounding'), 0.5)} />
        {s > W('f29', 'sixty thousand') && Tx(-90, -60, 'company: $60,000', 34, '#cfe6ff', 'end')}{s > W('f29', 'Compounding') && Tx(-90, -360, 'growth: $268,102', 34, GOLD, 'end')}</g>}
      {Array.from({length: 10}, (_, i) => { const u = ((s - T('f26')) * 0.4 + i / 10) % 1; return s < T('f28') ? <g key={i} opacity={1 - u}><Env x={500 + (i * 131) % 1000} y={300 + u * 500} s={0.25} r={i * 25} /></g> : null; })}
      {s > T('y05') - 0.4 && <Hero x={480} y={940} s={0.8} mood={btw(s, 'y05') ? 'shock' : 'neutral'} lookX={1} lookY={-0.5} amt={spring(s, [T('y05')], 18, 6)} />}</>}
    {beach && <><BG a="#ffb27a" b="#ffd6a0" /><rect x={-800} y={760} width={3520} height={500} fill="#e8d29a" /><rect x={-800} y={680} width={3520} height={80} fill="#3aa8c8" />
      <circle cx={1600} cy={300} r={90} fill="#fff3b0" /><Chair x={1300} y={900} s={1.1} />
      <LeftyT x={1300} y={880} s={1.0} mood="smug" sack={1.1} lookX={-1} /><Shades x={1300} y={880} s={1.0} />
      <Hero x={560} y={920} mood={btw(s, 'y06') ? 'angry' : 'shock'} pose={btw(s, 'y06', 'l09') ? 'point' : 'down'} lookX={1} old={1} amt={spring(s, [T('y06')], 18, 6)} />
      {s > W('l09', 'You left') && <Stamp x={1000} y={380} txt="LEFT ON THE TABLE" t={W('l09', 'You left')} size={50} />}</>}
    {fifty && <><g transform="translate(700,560)"><Coin x={0} y={0} r={90} txt="$1" /><g transform={`translate(230,0) scale(${pop(s, W('f30', 'fifty percent'))})`}><Coin x={0} y={0} r={64} txt="50¢" /></g>
        {Tx(115, 180, 'same day', 44, '#9fe8b4')}</g>
      {s >= T('f31') && <><Bar x={1240} y={840} h={80} c="#8fc4e8" lab="stocks: ≈10%/yr avg" val="≈10%" p={prog(s, W('f31', 'ten percent'), 0.6)} />
        <Bar x={1560} y={840} h={400} c={PAY} lab="match: day one" val="+50%" p={prog(s, W('f31', 'Fifty percent'), 0.8)} /></>}</>}
  </Stage>; };

// ===== 8. GUS (mailroom; before taxes; start smaller and climb) =====
export const GusSc: React.FC = () => { const {s} = useSec(); const tax = s >= T('f33') && s < T('g04'); const climb = s >= T('g05');
  const room = <><Room tone="warm" window={false} lamp={1} /><Motes n={18} color={WARM} o={0.2} /><Pigeon x={1060} y={300} /><Cart x={1640} y={900} /></>;
  return <Stage cam={climb ? [[T('g05'), 1000, 540, 1.0], [T('f36'), 960, 540, 1.0]] : tax ? [[T('f33'), 960, 540, 1.0]] : [[T('f32'), 960, 540, 0.95], [T('g01'), 1250, 520, 1.15], [T('g02'), 1200, 520, 1.1], [T('y07'), 700, 560, 1.12], [T('g03'), 1250, 520, 1.15], [T('g04'), 1200, 520, 1.1], [T('y08'), 700, 560, 1.12]]}
    over={<>{s < T('g01') && <Kin x={960} y={130} txt="Gus · mailroom · 38 years" t={T('f32', 0.1)} size={76} color="#cfe8d8" />}
      {btw(s, 'g02', 'y07') && <Kin x={960} y={130} txt="signed up: day one, 1988" t={W('g02', 'first day')} size={72} color="#cfe8d8" />}
      {tax && s < T('f35') && <Kin x={960} y={130} txt="before tax → your paycheck drops LESS" t={T('f33', 0.2)} size={70} color="#9fe8b4" />}
      {s >= T('f35') && s < T('g04') && <Kin x={960} y={130} txt="give up ≈ $220 · jar gets $375" t={T('f35', 0.2)} size={78} color={GOLD} />}
      {climb && s < T('f36') && <Kin x={960} y={130} txt="start smaller. climb with every raise." t={T('g05', 0.3)} size={70} color="#cfe8d8" />}
      {s >= T('f36') && <Kin x={960} y={130} txt="auto-increase: +1% a year → full match" t={T('f36', 0.2)} size={68} color="#9fe8b4" />}</>}>
    {room}
    {!tax && !climb && <>
      <Squash x={1250} y={900} amt={spring(s, [T('g01'), T('g03'), T('g04')], 18, 6)}><GusT x={1250} y={900} walk={s < T('f32', 0.5) ? s * 7 : 0} lookX={-1}
        pose={btw(s, 'g01', 'g02') ? 'hold' : undefined} /></Squash>
      {btw(s, 'g01', 'g02') && <Env x={1110} y={720} s={0.55 * pop(s, T('g01', 0.3))} r={-8} glow={1} />}
      {s > T('y07') - 0.4 && <Hero x={520} y={900} mood={btw(s, 'y07', 'g03') ? 'worried' : btw(s, 'y08') ? 'worried' : 'neutral'} pose={btw(s, 'y07', 'g03') || btw(s, 'y08') ? 'shrug' : 'down'} lookX={1} sweat={btw(s, 'y07', 'g03')} amt={spring(s, [T('y07'), T('y08')], 18, 6)} />}
      {s >= T('g04') && <Kin x={760} y={420} txt="pay $220 → get $375" t={T('g04', 0.1)} size={70} color={GOLD} />}</>}
    {tax && <><rect x={-300} y={-300} width={2520} height={1680} fill="#13161a" opacity={0.92} />
      <g transform="translate(560,560)"><rect x={-240} y={-200} width={480} height={400} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={5} />{Tx(0, -140, 'MONTHLY PAY', 40, '#3a5a8a')}
        {Tx(-200, -60, 'saved (6%)', 36, INK, 'start')}{Tx(200, -60, '−$250', 40, '#c83a2a', 'end')}
        {s > W('f34', 'twelve percent') && <>{Tx(-200, 10, 'tax saved (12%)', 36, INK, 'start')}{Tx(200, 10, '+$30', 40, '#1e7a3e', 'end')}</>}
        {s > W('f34', 'about two hundred and twenty') && <><path d="M-200,40 L200,40" stroke={INK} strokeWidth={4} />{Tx(-200, 110, 'take-home', 40, INK, 'start')}{Tx(200, 110, '−$220', 50, '#c83a2a', 'end')}</>}
        {s > W('f34', 'State') && Tx(0, 175, '(state tax can change it a bit)', 26, '#8a8476')}</g>
      {s >= T('f35') && <><Kin x={1250} y={340} txt="$250 + $125 = $375 a month" t={W('f35', 'his jar')} size={60} color="#9fe8b4" />
        <FundJar x={1250} y={900} s={1.1} lvl={0.3 + prog(s, W('f35', 'Three hundred and seventy'), 1.2) * 0.4} grow={1} label="401(k)" /></>}</>}
    {climb && <>{[3, 4, 5, 6].map((p, i) => { const pp = pop(s, W('g05', 'Three percent') + i * 0.5); return pp > 0 ? <g key={p} transform={`translate(${520 + i * 220},${860 - i * 90}) scale(${pp})`}>
        <rect x={-100} y={0} width={200} height={60 + i * 90} fill={i === 3 ? GOLD : '#8fc4e8'} stroke={INK} strokeWidth={5} />{Tx(0, 50, `${p}%`, 54, INK)}{i === 3 && Tx(0, -20, 'FULL MATCH', 34, GOLD)}</g> : null; })}
      <Egg x={520 + Math.min(3, Math.floor(interpolate(s, [T('g05', 0.3), T2('f36')], [0, 4], clamp))) * 220} y={860 - Math.min(3, Math.floor(interpolate(s, [T('g05', 0.3), T2('f36')], [0, 4], clamp))) * 90} s={0.55} mood="happy" />
      <Squash x={1560} y={900} amt={spring(s, [T('g05')], 18, 6)}><GusT x={1560} y={900} lookX={-1} /></Squash></>}
  </Stage>; };

// ===== 9. THE FORM =====
export const FormSc: React.FC = () => { const {s} = useSec(); const signT = W('f37', 'Six percent');
  return <Stage cam={[[T('f37'), 1000, 560, 1.12], [T('l10'), 1250, 540, 1.18], [T('y09'), 820, 560, 1.15], [T('l11'), 1300, 540, 1.22]]}
    over={<><Kin x={960} y={110} txt="one form · 6% · 4 minutes" t={T('f37', 0.1)} size={70} color="#2f3646" t2={T('l10')} />
      <Kin x={960} y={110} txt="(3 of them finding the password)" t={W('f37', 'Three of them')} size={56} color="#5a6070" t2={T('l10')} /></>}>
    <Office tone="day" /><Motes n={18} color={PAY} o={0.2} /><Desk x={1000} y={820} w={820} />
    <Form x={1000} y={540} s={0.75} pct={s > signT ? '6%' : '0%'} sign={prog(s, signT + 0.3, 1.0)} hi={prog(s, T('f37', 0.15), 0.5)} />
    {s > T('l10') - 0.5 && <LeftyT x={interpolate(s, [T('l10') - 0.5, T('l10')], [2100, 1500], clamp)} y={900} s={0.95} mood={btw(s, 'l11') ? 'sad' : btw(s, 'y09') ? 'shock' : 'sly'} sack={0.8} grab={btw(s, 'l10', 'y09') ? 0.9 : 0} lookX={-1} />}
    {s > T('y09') && <Env x={620} y={700} s={0.45} glow={1} r={-10} />}
    <Hero x={560} y={900} mood={s > T('y09') ? 'determined' : 'neutral'} band={s > T('y09')} pose={btw(s, 'y09', 'l11') ? 'fist' : s < T('l10') ? 'reach' : 'hold'} lookX={1} amt={spring(s, [signT, T('y09')], 18, 6)} />
  </Stage>; };

// ===== 10. THE TRAP (auto-enrollment at 3%) =====
export const TrapSc: React.FC = () => { const {s} = useSec(); const half = s >= T('f39'); const cost = s >= T('f40');
  return <Stage cam={cost ? [[T('f40'), 960, 540, 1.0]] : half ? [[T('f39'), 960, 540, 1.0], [T('l12'), 1250, 540, 1.15]] : [[T('f38'), 960, 540, 1.0]]}
    over={<>{!half && <Kin x={960} y={130} txt="since 2025: most NEW plans sign you up automatically" t={T('f38', 0.3)} size={56} color="#fff" />}
      {half && !cost && <Kin x={960} y={130} txt="auto 3% → only HALF the match" t={W('f39', 'three percent only')} size={80} color="#ffb3a8" />}
      {cost && <Kin x={960} y={130} txt="half left behind ≈ $750/yr ≈ $164,051 in 40 yrs" t={T('f40', 0.2)} size={62} color="#ffb3a8" t2={W('f40', 'So even')} />}
      {cost && <Kin x={960} y={130} txt="signed up for you? CHECK THE NUMBER." t={W('f40', 'So even')} size={76} color={GOLD} />}</>}>
    <BG a="#1e2430" b="#0b0d12" /><Motes n={20} color="#8fc4e8" o={0.16} /><Floor y={900} c="#12141a" />
    {!half && <><Form x={960} y={540} s={0.9 * pop(s, T('f38', 0.2))} pct={s > W('f38', 'automatically') ? '3%' : ''} sign={prog(s, W('f38', 'automatically'), 0.8)} />
      <g transform={`translate(${1400 + Math.sin(s * 3) * 10},${500})`} opacity={prog(s, W('f38', 'automatically'), 0.4)}><rect x={-70} y={-90} width={140} height={150} rx={20} fill="#9aa8c0" stroke={INK} strokeWidth={5} />
        <circle cx={-26} cy={-30} r={14} fill="#ffe27a" stroke={INK} strokeWidth={3} /><circle cx={26} cy={-30} r={14} fill="#ffe27a" stroke={INK} strokeWidth={3} /><path d="M-30,20 L30,20" stroke={INK} strokeWidth={5} /><path d="M0,-90 L0,-130" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-136} r={8} fill={DEBT} />{Tx(0, 110, 'AUTO', 34, '#cfcbd6')}</g></>}
    {half && !cost && <>
      <Bar x={560} y={820} h={360} c="#8fc4e8" lab="needed: 6%" val="6%" p={prog(s, T('f39', 0.4), 0.6)} />
      <Bar x={800} y={820} h={180} c="#8fc4e8" lab="auto: 3%" val="3%" p={prog(s, W('f39', 'often just'), 0.6)} />
      <Bar x={1100} y={820} h={180} c={GOLD} lab="match: full" val="+3%" p={prog(s, W('f39', 'fifty percent match'), 0.6)} />
      <Bar x={1340} y={820} h={90} c={GOLD} lab="match: auto" val="+1.5%" p={prog(s, W('f39', 'half the match'), 0.6)} />
      {s > T('l12') - 0.5 && <><LeftyT x={1640} y={900} s={0.85} t={T('l12') - 0.5} mood="munch" sack={0.5} lookX={-1} /><Sandwich x={1720} y={720} s={0.6} half /></>}</>}
    {cost && <><Env x={960} y={540} s={1.3} glow={1} amt="$750/yr" />
      <g transform={`translate(${960},${540}) scale(${pop(s, W('f40', 'about a hundred'))})`} opacity={prog(s, W('f40', 'about a hundred'), 0.3)}><Stamp x={0} y={220} txt="≈ $164,051" t={W('f40', 'about a hundred')} size={70} /></g>
      <Hero x={420} y={920} s={0.85} mood="determined" band pose={s > W('f40', 'So even') ? 'point' : 'down'} lookX={1} /></>}
  </Stage>; };

// ===== 11. VESTING (+ what about debt?) =====
export const VestSc: React.FC = () => { const {s} = useSec(); const sched = s >= T('f42'); const date = s >= T('f43'); const debt = s >= T('f44');
  return <Stage cam={debt ? [[T('f44'), 960, 540, 1.0]] : date ? [[T('f43'), 960, 540, 1.0]] : sched ? [[T('f42'), 960, 540, 1.0], [T('g06'), 1200, 540, 1.1], [T('l13'), 1250, 540, 1.15]] : [[T('f41'), 960, 540, 1.0]]}
    over={<>{!sched && <Kin x={960} y={130} txt="your money: always 100% yours. the match: may VEST." t={T('f41', 0.2)} size={56} color="#fff" />}
      {sched && !date && <Kin x={960} y={130} txt="all after up to 3 yrs · or bit by bit over up to 6" t={T('f42', 0.1)} size={62} color="#cfe6ff" />}
      {date && !debt && <Kin x={960} y={130} txt="change jobs? fine. just know the date." t={T('f43', 0.1)} size={72} color={GOLD} />}
      {debt && <Kin x={960} y={130} txt="card debt? many experts: grab the match first, then attack the debt" t={T('f44', 0.2)} size={52} color="#fff" />}</>}>
    <BG a="#1c2028" b="#0b0c10" /><Motes n={20} color={GOLD} o={0.14} /><Floor y={900} c="#121318" />
    {!sched && <><FundJar x={700} y={900} s={1.1} lvl={0.6} label="YOUR $" amt="100%" /><FundJar x={1240} y={900} s={1.1} lvl={0.4} label="MATCH" amt="vests…" amtC={GOLD} />
      <g transform="translate(1240,640)" opacity={prog(s, W('f41', 'waiting period'), 0.4)}><circle r={60} fill="#f6f3ea" stroke={INK} strokeWidth={5} /><path d={`M0,0 L0,-40 M0,0 L${Math.sin(s * 3) * 30},${-Math.cos(s * 3) * 30}`} stroke={INK} strokeWidth={5} strokeLinecap="round" /></g></>}
    {sched && !date && <>
      <path d="M300,820 L1500,820 M300,820 L300,320" stroke="#4a4e62" strokeWidth={5} />{[0, 1, 2, 3, 4, 5, 6].map((y) => <g key={y}>{Tx(300 + y * 190, 870, `yr ${y}`, 30, '#8a8ea8')}</g>)}
      <path d={`M300,820 L${300 + 3 * 190},820 L${300 + 3 * 190},320 L1440,320`} stroke={GOLD} strokeWidth={10} fill="none" strokeDasharray={2400} strokeDashoffset={2400 * (1 - prog(s, W('f42', 'after up to three'), 1.2))} />
      <path d={`M300,820 L${300 + 2 * 190},820 L${300 + 2 * 190},720 L${300 + 3 * 190},720 L${300 + 3 * 190},620 L${300 + 4 * 190},620 L${300 + 4 * 190},520 L${300 + 5 * 190},520 L${300 + 5 * 190},420 L${300 + 6 * 190},420 L${300 + 6 * 190},320`} stroke="#8fc4e8" strokeWidth={10} fill="none" strokeDasharray={2400} strokeDashoffset={2400 * (1 - prog(s, W('f42', 'a bit at a time'), 1.2))} />
      {s > W('f42', 'after up to three') && Tx(300 + 3 * 190 + 20, 300, 'cliff: all at once', 34, GOLD, 'start')}{s > W('f42', 'a bit at a time') && Tx(300 + 4 * 190, 600, 'graded', 34, '#8fc4e8', 'start')}
      {s > T('g06') - 0.5 && <Squash x={1650} y={900} amt={spring(s, [T('g06')], 18, 6)}><GusT x={1650} y={900} lookX={-1} /></Squash>}
      {s > T('l13') - 0.5 && <><LeftyT x={1250} y={900} s={0.8} t={T('l13') - 0.5} mood="smug" lookX={1} />
        <g transform={`translate(1110,800) scale(${pop(s, W('l13', 'fruit'))})`}><path d="M-60,0 L60,0 L44,50 L-44,50 Z" fill="#c8a878" stroke={INK} strokeWidth={4} />{[-30, 0, 30].map((x, i) => <circle key={i} cx={x} cy={-12} r={20} fill={['#e85a5a', '#ffd24a', '#5fd08a'][i]} stroke={INK} strokeWidth={3} />)}</g></>}</>}
    {date && !debt && <><g transform={`translate(960,520) scale(${pop(s, T('f43', 0.1))})`}><rect x={-200} y={-170} width={400} height={340} rx={14} fill="#f6f3ea" stroke={INK} strokeWidth={6} /><rect x={-200} y={-170} width={400} height={80} fill="#c83a3a" stroke={INK} strokeWidth={6} />
        {Tx(0, -112, 'VESTING DATE', 44, '#fff')}{Tx(0, 40, '3 yrs', 110, INK)}{Tx(0, 130, 'circle it.', 40, '#5a6070')}</g>
      <circle cx={960} cy={560} r={180} fill="none" stroke={DEBT} strokeWidth={10} strokeDasharray={1200} strokeDashoffset={1200 * (1 - prog(s, W('f43', 'knowing the date'), 0.8))} />
      <Hero x={460} y={920} s={0.9} mood="determined" band lookX={1} /></>}
    {debt && <><g transform={`translate(960,620) rotate(${interpolate(s, [W('f44', 'fifty percent'), W('f44', 'fifty percent') + 0.8], [0, -8], clamp)})`}>
        <path d="M-460,0 L460,0" stroke="#cfcbd6" strokeWidth={12} /><path d="M0,0 L-40,140 L40,140 Z" fill="#6a6e82" stroke={INK} strokeWidth={4} />
        <g transform="translate(-340,-80)"><Coin x={0} y={0} r={80} txt="+50%" />{Tx(0, 140, 'match, now', 36, '#9fe8b4')}</g>
        <g transform="translate(340,-60)"><rect x={-110} y={-60} width={220} height={130} rx={14} fill="#2a3a6a" stroke={INK} strokeWidth={5} />{Tx(0, 20, '≈22% card', 44, '#ffb3a8')}{Tx(0, 140, 'then attack it', 36, '#ffb3a8')}</g></g></>}
  </Stage>; };

// ===== 12. FIVE MOVES =====
export const Moves: React.FC = () => { const {s} = useSec();
  const mv: [string, string, string][] = [['f46', '1. find the formula', 'ask HR: how much for the FULL match?'], ['f47', '2. put in at least that', 'one % below = free money left'], ['f48', '3. auto-enrolled? check', '3% may be only half'],
    ['f49', '4. can\'t yet? climb', 'automatic +1% a year'], ['f50', '5. know your vesting date', 'before you leave a job']];
  return <Stage cam={[[T('f45'), 960, 540, 1.0], [T('f48'), 960, 560, 1.02], [T('g07'), 1200, 560, 1.1]]}>
    <BG a="#2a2018" b="#120d0a" /><Motes n={18} color={WARM} o={0.16} />
    <rect x={200} y={170} width={1240} height={760} rx={16} fill="#b8875a" stroke={INK} strokeWidth={8} /><rect x={224} y={194} width={1192} height={712} rx={10} fill="#c99a6a" />
    {Tx(820, 150, 'FIVE MOVES', 70, '#f2efe8')}
    {mv.map(([id, h, sub], i) => { const p = pop(s, T(id)); return p > 0 ? <g key={id} transform={`translate(${520 + (i % 2) * 600},${330 + Math.floor(i / 2) * 230}) rotate(${(i % 2 ? 2 : -2)}) scale(${p})`}>
      <rect x={-270} y={-90} width={540} height={180} fill={i === 4 ? '#fff27a' : '#f6f3ea'} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-86} r={12} fill={DEBT} stroke={INK} strokeWidth={3} />
      {Tx(0, -18, h, 44, INK)}{Tx(0, 40, sub, 30, '#5a6070')}</g> : null; })}
    <Squash x={1640} y={920} amt={spring(s, [T('g07')], 18, 6)}><GusT x={1640} y={920} s={0.85} lookX={-1} /></Squash>
  </Stage>; };

// ===== 13. PICK IT UP (ending) =====
export const EndSc: React.FC = () => { const {s} = useSec(); const jar = s >= T('f52'); const wrap = s >= T('f53');
  const v = interpolate(s, [W('f52', 'Forty years'), W('f52', 'Almost a million')], [0, 984305], clamp);
  return <Stage cam={wrap ? [[T('f53'), 960, 540, 0.98]] : jar ? [[T('f52'), 960, 540, 1.0], [T('y10'), 900, 560, 1.12], [T('l14'), 1250, 540, 1.18]] : [[T('f51'), 960, 540, 1.0]]}
    over={<>{!jar && <Kin x={960} y={110} txt="every payday: BOTH envelopes go home" t={T('f51', 0.1)} size={70} color="#2f3646" />}
      {jar && !wrap && <Kin x={960} y={110} txt="$375/mo · 40 yrs · 7% → age 63" t={T('f52', 0.05)} size={66} color="#1e5a3a" t2={T('y10')} />}
      {wrap && <><Kin x={960} y={110} txt="the closest thing to free money in a paycheck" t={T('f53')} size={60} color="#2f3646" t2={W('f53', 'But free')} />
        <Kin x={960} y={110} txt="free money only works if you pick it up." t={W('f53', 'But free')} size={70} color="#1e5a3a" t2={W('f53', 'So read')} />
        <Kin x={960} y={110} txt="read page 41." t={W('f53', 'So read')} size={100} color="#b8402a" /></>}</>}>
    <Office tone="dusk" /><Motes n={18} color={GOLD} o={0.2} />
    {!jar && <>{[0, 1, 2, 3].map((k) => { const u = ((s - T('f51')) * 0.5 + k / 4) % 1;
        return <g key={k} opacity={Math.min(1, (1 - u) * 3)}><Env x={1500 - u * 800} y={560 - Math.sin(u * Math.PI) * 140} s={0.45} glow={0.5} /><Env x={1560 - u * 800} y={620 - Math.sin(u * Math.PI) * 140} s={0.4} pay /></g>; })}
      <Hero x={620} y={900} mood="happy" band pose="hold" lookX={1} walk={s * 6} /></>}
    {jar && <><FundJar x={1100} y={900} s={1.25} lvl={0.15 + v / 984305 * 0.8} grow={1} label="401(k)" amt={money(v)} />
      {s > W('f52', 'about a third') && <g transform="translate(1250,330)" opacity={prog(s, W('f52', 'about a third'), 0.5)}><rect x={0} y={-50} width={340} height={110} rx={18} fill="#2b2333" opacity={0.92} /><path d="M20,60 L-60,190" stroke={GOLD} strokeWidth={5} />{Tx(170, -6, '≈ 1/3 from', 36, GOLD)}{Tx(170, 38, 'gold envelopes', 36, GOLD)}</g>}
      <Hero x={600} y={900} mood={btw(s, 'y10') ? 'smile' : 'happy'} band pose={btw(s, 'y10', 'l14') ? 'reach' : wrap ? 'wave' : 'hold'} lookX={1} amt={spring(s, [T('y10')], 18, 6)} />
      {s > T('y10') - 0.4 && <><LeftyT x={1560} y={900} s={0.9} mood={btw(s, 'l14') ? 'munch' : 'sad'} sack={0.15} lookX={-1} />
        <g transform={`translate(${interpolate(s, [W('y10', 'half'), T2('y10')], [720, 1450], clamp)},${700 - Math.sin(interpolate(s, [W('y10', 'half'), T2('y10')], [0, Math.PI], clamp)) * 120})`}><Sandwich x={0} y={0} s={0.55} half /></g></>}</>}
  </Stage>; };
