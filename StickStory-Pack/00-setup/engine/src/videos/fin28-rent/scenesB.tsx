// fin28 "RENT." version B scenes (~10.5 min). Global time from the B voice track; every speaker on screen while talking.
// Premium motion: springy squash & stretch, keyed cameras, kinetic numbers, Percy bobbing/tipping his hat, self-drawing charts, coin drips.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, Room, Grain, HAND, INK, WARM, Motes, Squash, spring, rnd, smooth, Kin, Street, Jar, Desk, Lamp, Plastic, Statement,
  Percy, Pearl, Building, Bank, Wallet, Drip, RaceBar, Suitcase, PURP, LILAC, GOLD, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';
import {T, T2, W, useTalk} from './kitB';
import {Bed, Blanket, lieX} from '../fin23-later/kit';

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
/** hero (bean) with optional green headband */
const Hero: React.FC<{x: number; y: number; s?: number; mood?: any; pose?: string; lookX?: number; lookY?: number; walk?: number; sweat?: boolean; band?: boolean; amt?: number; prop?: React.ReactNode}> =
  ({x, y, s = 1, mood = 'neutral', pose = 'down', lookX = 0, lookY = 0, walk = 0, sweat, band, amt = 0, prop}) => { const t = useTalk('you');
    return <Squash x={x} y={y} amt={amt}><Egg x={x} y={y} s={s} talk={t} mood={mood} pose={pose} lookX={lookX} lookY={lookY} walk={walk} sweat={sweat} band={band ? '#3fbf6a' : undefined} prop={prop} /></Squash>; };
const PercyT: React.FC<Omit<React.ComponentProps<typeof Percy>, 'talk'> & {t?: number}> = ({t, ...p}) => { const {s} = useSec(); const k = useTalk('percy');
  const sc = t === undefined ? 1 : pop(s, t); if (sc <= 0) return null;
  return <g transform={`translate(${p.x},${p.y}) scale(${sc}) translate(${-p.x},${-p.y})`}><Percy {...p} talk={k} tip={k > 0.5 && Math.sin(s * 1.5) > 0.7 ? 1 : p.tip} /></g>; };
const PearlT: React.FC<Omit<React.ComponentProps<typeof Pearl>, 'talk'>> = (p) => { const {s} = useSec(); const k = useTalk('pearl');
  return <Pearl {...p} talk={k} pose={p.pose ?? (k > 0.4 && Math.sin(s * 1.8) > 0.5 ? 'point' : 'down')} />; };
const Stamp: React.FC<{x: number; y: number; txt: string; t: number; c?: string; r?: number; size?: number}> = ({x, y, txt, t, c = DEBT, r = -8, size = 64}) => { const {s} = useSec(); if (s < t) return null;
  const k = interpolate(s, [t, t + 0.18], [2.2, 1], clamp) + spring(s, [t + 0.18], 22, 7) * 0.06; const w = txt.length * size * 0.52 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} opacity={interpolate(s, [t, t + 0.12], [0, 1], clamp)}><rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.4} rx={12} fill="none" stroke={c} strokeWidth={8} />{Tx(0, size * 0.32, txt, size, c)}</g>; };
const Door: React.FC<{x: number; y: number; open?: number; c?: string; label?: string}> = ({x, y, open = 0, c = '#3a5a8a', label}) => <g transform={`translate(${x},${y})`}>
  <rect x={-130} y={-430} width={260} height={430} fill="#141218" stroke={INK} strokeWidth={6} /><rect x={-150} y={-450} width={300} height={24} rx={6} fill="#5a4a6a" stroke={INK} strokeWidth={4} />
  <g transform={`scale(${1 - open * 0.85},1) translate(${-130 * open},0)`}><rect x={-120} y={-420} width={240} height={420} fill={c} stroke={INK} strokeWidth={5} /><circle cx={80} cy={-210} r={12} fill={GOLD} stroke={INK} strokeWidth={3} />
    <rect x={-80} y={-380} width={160} height={120} rx={8} fill="none" stroke="#0004" strokeWidth={5} /><rect x={-80} y={-200} width={160} height={150} rx={8} fill="none" stroke="#0004" strokeWidth={5} /></g>
  {label && <><rect x={-110} y={-520} width={220} height={52} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={4} />{Tx(0, -482, label, 34, INK)}</>}</g>;
const Bike: React.FC<{x: number; y: number; s?: number; spin?: number}> = ({x, y, s = 1, spin = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  {[-110, 110].map((cx) => <g key={cx} transform={`translate(${cx},-70) rotate(${spin * 57})`}><circle r={70} fill="none" stroke={INK} strokeWidth={9} />{[0, 60, 120].map((a) => <path key={a} d="M-66,0 L66,0" stroke="#5a5866" strokeWidth={3} transform={`rotate(${a})`} />)}</g>)}
  <path d="M-110,-70 L-30,-170 L80,-170 L110,-70 M-30,-170 L10,-70 L80,-170 M10,-70 L-110,-70" stroke="#e8483a" strokeWidth={10} fill="none" strokeLinejoin="round" />
  <path d="M-46,-190 L-6,-190" stroke={INK} strokeWidth={12} strokeLinecap="round" /><path d="M80,-170 L70,-220 L110,-224" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;

// ===== 1. COLD OPEN =====
export const Open: React.FC = () => { const {s} = useSec(); const room = s >= T('f03');
  const moveIn = W('f04', 'something moves');
  return <Stage cam={room ? [[T('f03'), 960, 560, 1.0], [moveIn, 1150, 600, 1.2], [T('p01'), 1180, 620, 1.3], [T('f05'), 960, 560, 1.0]] : [[0, 960, 540, 0.95], [W('f01', 'twenty-two'), 1060, 520, 1.1], [T('f02'), 960, 540, 1.0]]}
    over={<>{!room && <><Kin x={960} y={140} txt="YOUR BANK PAYS YOU 0.39%" t={W('f01', 'zero point')} size={84} color="#9fe8b4" t2={T('f02')} />
        <Kin x={960} y={140} txt="≈ 56× THE PRICE." t={W('f02', 'fifty-six')} size={120} color="#ff8a7a" />
        <Kin x={960} y={1000} txt="it doesn't feel like shopping. it feels like nothing." t={W('f02', 'And most')} size={56} color="#cfcbd6" /></>}
      {room && <><Kin x={960} y={120} txt={'$3,000 · "I\'ll pay it later"'} t={W('f03', 'Three thousand')} size={76} color={GOLD} t2={moveIn} />
        <Kin x={960} y={120} txt="RENT: $55 / MONTH" t={W('p01', 'Rent is')} size={100} color="#ff8a7a" />
        <Kin x={960} y={1000} txt="for nothing he can eat, wear, or sit on." t={W('f05', 'For nothing')} size={60} color="#cfcbd6" /></>}</>}>
    {!room && <><BG a="#141a26" b="#07080b" /><Motes n={22} color={GOLD} o={0.2} /><Floor y={880} c="#101116" />
      <Bank x={960} y={880} s={1.0} hiL={prog(s, W('f01', 'zero point'), 0.5)} hiR={prog(s, W('f01', 'twenty-two'), 0.5)} />
      {s > W('f01', 'borrow') && <g opacity={prog(s, W('f01', 'borrow'), 0.5)}><path d="M800,560 Q960,420 1120,560" stroke={GOLD} strokeWidth={8} fill="none" strokeDasharray="18 14" strokeDashoffset={-s * 60} /><path d="M1120,560 l-30,-6 l14,-24" fill={GOLD} /></g>}
      {s > W('f01', 'twenty-two') && Array.from({length: 6}, (_, i) => <Drip key={i} x={1140 + (i - 2.5) * 40} y={660} period={1.4} off={i * 0.23} color={DEBT} />)}</>}
    {room && <><Room tone="night" window lamp={1} /><Motes n={18} color={LILAC} o={0.2} /><Desk x={960} y={760} w={900} /><Lamp x={600} y={760} />
      <Wallet x={1180} y={760} s={0.8} bed={s > moveIn} />
      <g transform={`translate(840,${700 + Math.sin(s * 2) * 3}) rotate(-6)`}><Plastic x={0} y={0} s={0.7} col="#2a3a6a" name="CARD" bal="$3,000" /></g>
      {s > moveIn && <PercyT x={1200} y={700} s={0.5} t={moveIn} mood={s > T('f05') ? 'sly' : 'smug'} keys={s > T('p01')} />}
      <Hero x={360} y={920} mood={s > T('p01') ? 'shock' : s > moveIn ? 'worried' : 'tired'} pose={btw(s, 'f05') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [moveIn, T('p01')], 18, 6)} sweat={s > T('p01')} /></>}
  </Stage>; };

// ===== 2 / 16. FINN on stage =====
const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn'); const a = outro ? T('f57') : T('f06');
  const meet = W('f07', 'Meet');
  return <Stage cam={outro ? [[a, 960, 600, 1.05], [T2('f57'), 960, 580, 1.0]] : [[a, 960, 600, 1.12], [T('f07'), 1080, 580, 1.0]]}>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#0e0b12" /><Motes n={26} color={LILAC} o={0.22} />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} /><ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Squash x={960} y={950} amt={spring(s, [a + 0.1, outro ? T('f57', 0.5) : T('f07')], 18, 6)}><Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? 'happy' : 'smile'} pose={s < a + 1.6 ? 'wave' : !outro && s > meet ? 'point' : 'down'} lookX={!outro && s > T('f07') ? 1 : 0} /></Squash>
    {!outro && s > meet - 0.3 && <g transform={`translate(1520,920) scale(${pop(s, meet - 0.3)})`}><Percy x={0} y={0} s={0.95} mood={s > W('f07', 'extremely') ? 'smug' : 'happy'} tip={prog(s, W('f07', 'Percy is'), 0.3) - prog(s, W('f07', 'Percy is') + 0.8, 0.3)} /></g>}
    {!outro && <><Kin x={1520} y={300} txt="Percy." t={meet} size={110} color={LILAC} />
      <Kin x={1520} y={400} txt="collects rent on every dollar you borrow" t={W('f07', 'collects')} size={44} color="#cfcbd6" /></>}
    {!outro && <Kin x={960} y={130} txt="rent... for money." t={W('f06', 'Not for a home')} size={80} color={GOLD} t2={T('f07')} />}
    {outro && s > T('f57', 0.15) && <g transform={`translate(1500,330) scale(${0.8 + 0.2 * prog(s, T('f57', 0.15), 0.3) + spring(s, [T('f57', 0.15)], 20, 7) * 0.08})`} opacity={prog(s, T('f57', 0.15), 0.3)}>
      <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} />{Tx(0, 22, 'SUBSCRIBE', 64, '#fff')}</g>}
    {outro && s > W('f57', 'tiny percent') - 0.3 && <g transform={`translate(430,930) scale(${pop(s, W('f57', 'tiny percent') - 0.3)})`}><Percy x={0} y={0} s={0.55} mood="sly" tip={prog(s, W('f57', 'top hat'), 0.3)} /></g>}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ===== 3. INTEREST = RENT (bike) =====
export const BikeSc: React.FC = () => { const {s} = useSec(); const money2 = s >= T('f09'); const both = s >= T('f10');
  const days = Math.min(7, Math.floor(interpolate(s, [W('f08', 'every day'), T2('f08')], [1, 7.9], clamp)));
  return <Stage cam={money2 ? [[T('f09'), 960, 560, 1.0], [T('y01'), 760, 600, 1.15], [T('p02'), 1200, 620, 1.2], [T('f10'), 960, 540, 0.95]] : [[T('f08'), 960, 560, 1.05], [W('f08', 'rent a bike'), 900, 600, 1.15]]}
    over={<>{!money2 && <><Kin x={960} y={120} txt="interest = RENT" t={W('f08', "It's rent")} size={110} color={GOLD} />
        <Kin x={960} y={1000} txt={`day ${days} → $${days * 5}`} t={W('f08', 'every day')} size={70} color="#fff" /></>}
      {money2 && !both && <><Kin x={960} y={120} txt="borrow $1 → pay rent every day" t={W('f09', 'borrow a dollar')} size={70} color={GOLD} t2={W('f09', 'called interest')} />
        <Kin x={960} y={120} txt="the rent is called INTEREST." t={W('f09', 'called interest')} size={84} color="#ff8a7a" /></>}
      {both && <><Kin x={960} y={110} txt="it works both ways" t={T('f10')} size={80} color="#fff" />
        <Kin x={960} y={1000} txt="the bank pays YOU rent too... just a lot less" t={W('f10', 'bank pays')} size={56} color="#9fe8b4" /></>}</>}>
    {!money2 && <><Street tone="day" scroll={0} />
      <g transform="translate(1250,880)"><rect x={-240} y={-330} width={480} height={330} fill="#3a8a6a" stroke={INK} strokeWidth={6} /><rect x={-270} y={-390} width={540} height={70} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={5} />{Tx(0, -340, 'BIKE RENTAL · $5/DAY', 42, INK)}
        <rect x={-180} y={-260} width={360} height={160} fill="#ffe7b0" stroke={INK} strokeWidth={5} /></g>
      <Bike x={760 + interpolate(s, [W('f08', 'rent a bike'), T2('f08')], [0, 120], clamp)} y={880} s={1} spin={s * (s > W('f08', 'rent a bike') ? 3 : 0)} />
      <Hero x={500} y={900} mood="smile" pose={s > W('f08', 'rent a bike') ? 'point' : 'down'} lookX={1} amt={spring(s, [W('f08', 'rent a bike')], 18, 6)} /></>}
    {money2 && <><BG a="#2a2236" b="#0d0b10" /><Motes n={22} color={GOLD} o={0.2} /><Floor y={900} c="#16131a" />
      {!both && <><g transform={`translate(960,${520 + Math.sin(s * 2) * 8})`}><rect x={-180} y={-90} width={360} height={180} rx={14} fill="#6aa86a" stroke={INK} strokeWidth={6} /><circle r={56} fill="#8ac88a" stroke={INK} strokeWidth={4} />{Tx(0, 22, '$1', 64, INK)}</g>
        {s > W('f09', 'every day') && <g transform="translate(960,720)">{Array.from({length: 7}, (_, i) => { const p = pop(s, W('f09', 'every day') + i * 0.2); return p > 0 ? <g key={i} transform={`translate(${(i - 3) * 90},0) scale(${p})`}><Coin x={0} y={0} r={22} /></g> : null; })}</g>}</>}
      {both && <><Bank x={960} y={900} s={0.75} hiL={prog(s, W('f10', 'bank pays'), 0.5)} hiR={0.6} />
        <path d="M500,560 Q620,440 760,520" stroke={PAY} strokeWidth={8} fill="none" strokeDasharray="16 12" strokeDashoffset={s * 50} /><path d="M1420,560 Q1300,440 1160,520" stroke={DEBT} strokeWidth={8} fill="none" strokeDasharray="16 12" strokeDashoffset={-s * 50} /></>}
      <Hero x={360} y={920} mood={btw(s, 'p02') ? 'worried' : btw(s, 'y01') ? 'shock' : 'neutral'} pose={btw(s, 'y01', 'p02') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y01'), T('p02')], 18, 6)} />
      {s > T('y01') && <PercyT x={1560} y={920} s={0.85} t={T('y01') + 0.4} mood="happy" />}</>}
  </Stage>; };

// ===== 4. APR (22%, $1.81 a day) =====
export const Apr: React.FC = () => { const {s} = useSec(); const yo = useTalk('you'); const ang = interpolate(s, [W('f12', 'twenty-two'), W('f12', 'twenty-two') + 1.2], [-120, -120 + 240 * 0.22 * 2.2], {...clamp, easing: smooth}) + spring(s, [W('f12', 'twenty-two') + 1.2], 16, 5) * 6;
  const night = s >= T('y02') && s < T('f14');
  const daily = s >= T('f14');
  return <Stage cam={[[T('f11'), 960, 540, 1.0], [T('f12'), 820, 560, 1.1], [T('f13'), 960, 540, 1.0], [T('y02'), 760, 640, 1.12], [T('p03'), 1180, 640, 1.15], [T('f14'), 960, 540, 1.0]]}
    over={<>{s < T('f13') && <><Kin x={960} y={110} txt="A.P.R. = annual percentage rate" t={W('f11', 'A P R')} size={74} color="#fff" t2={T('f12')} />
        <Kin x={960} y={110} txt="≈ 22¢ of rent per $1, per year" t={W('f12', 'That means')} size={74} color={GOLD} /></>}
      {s >= T('f13') && s < T('y02') && <><Kin x={420} y={260} txt="$660 / year" t={W('f13', 'six hundred')} size={96} color="#ff8a7a" /><Kin x={960} y={260} txt="$55 / month" t={W('f13', 'Fifty-five')} size={96} color="#ff8a7a" /><Kin x={1500} y={260} txt="$1.81 / day" t={W('f13', 'dollar eighty')} size={96} color={GOLD} /></>}
      {daily && <><Kin x={960} y={110} txt="22% ÷ 365 ≈ 0.06% every day" t={W('f14', 'divided')} size={84} color={GOLD} /></>}</>}>
    <BG a={night ? '#121628' : '#28203a'} b="#0b0a10" /><Motes n={20} color={LILAC} o={0.18} /><Floor y={900} c="#14121a" />
    {!night && !daily && <g transform="translate(960,640)"><path d="M-300,0 A300,300 0 0 1 300,0" stroke="#2a2632" strokeWidth={48} fill="none" /><path d="M-300,0 A300,300 0 0 1 -150,-260" stroke={PAY} strokeWidth={48} fill="none" />
      <path d="M-150,-260 A300,300 0 0 1 150,-260" stroke={GOLD} strokeWidth={48} fill="none" /><path d="M150,-260 A300,300 0 0 1 300,0" stroke={DEBT} strokeWidth={48} fill="none" />
      <g transform={`rotate(${ang})`}><path d="M0,0 L0,-250" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M0,0 L0,-250" stroke="#f6f3ea" strokeWidth={6} strokeLinecap="round" /></g><circle r={26} fill={INK} />
      {Tx(0, 110, s > W('f12', 'twenty-two') ? '22% APR' : 'APR', 90, s > W('f12', 'twenty-two') ? '#ff8a7a' : '#f2efe8')}
      {s >= T('f13') && <g transform="translate(0,-420)">{Array.from({length: 3}, (_, i) => <Drip key={i} x={(i - 1) * 60} y={0} period={1.1} off={i * 0.37} />)}</g>}</g>}
    {night && <><Room tone="night" /><Bed x={760} y={860} w={820} /><Egg x={lieX(760, 820)} y={776} tilt={-90} body={false} talk={yo} mood={btw(s, 'p03') ? 'worried' : 'shock'} lookY={-1} lookX={1} /><Blanket x={760} y={860} w={820} />
      {btw(s, 'p03') && Tx(520, 560, 'z z z', 54, '#cfcbd6')}
      {Array.from({length: 4}, (_, i) => <Drip key={i} x={1100 + i * 50} y={520} period={1.3} off={i * 0.3} />)}
      <PercyT x={1400} y={880} s={0.8} mood="sly" /></>}
    {daily && <><g transform="translate(960,620)">{Array.from({length: 35}, (_, i) => { const p = prog(s, T('f14') + i * 0.12, 0.3); return <g key={i} transform={`translate(${(i % 7 - 3) * 120},${Math.floor(i / 7) * 80 - 160}) scale(${p})`}><rect x={-50} y={-30} width={100} height={60} rx={8} fill={p >= 1 ? '#3a2426' : '#2a2632'} stroke={INK} strokeWidth={3} />{Tx(0, 12, '-$1.81', 26, '#ff9a8a')}</g>; })}</g>
      <Hero x={260} y={940} s={0.8} mood="worried" lookX={1} /><PercyT x={1680} y={940} s={0.7} mood="smug" /></>}
  </Stage>; };

// ===== 5. GRACE PERIOD =====
export const Grace: React.FC = () => { const {s} = useSec(); const inside = s >= W('f16b', 'carry a balance');
  const open = inside ? prog(s, W('f16b', 'carry a balance'), 0.6) : 0;
  return <Stage cam={[[T('f15'), 960, 560, 1.0], [T('f16'), 900, 560, 1.05], [T('p04'), 1200, 620, 1.2], [T('f16b'), 960, 560, 1.0], [T('y03'), 760, 620, 1.12], [T('f16c'), 960, 560, 1.0]]}
    over={<>{s < T('f16b') && <><Kin x={960} y={110} txt="the GRACE PERIOD" t={W('f16', 'grace period')} size={100} color="#9fe8b4" t2={W('f16', 'full statement')} />
        <Kin x={960} y={110} txt="pay the FULL statement balance by the due date" t={W('f16', 'full statement')} size={62} color="#9fe8b4" t2={W('f16', 'zero interest')} />
        <Kin x={960} y={110} txt="→ usually $0 interest. no Percy." t={W('f16', 'zero interest')} size={80} color="#9fe8b4" /></>}
      {s >= T('f16b') && <><Kin x={960} y={110} txt="carry a balance → Percy gets the keys" t={W('f16b', 'carry a balance')} size={70} color="#ff8a7a" t2={W('f16b', 'Later is')} />
        <Kin x={960} y={110} txt={'"later" is his front door.'} t={W('f16b', 'Later is')} size={86} color={LILAC} t2={T('y03')} />
        <Kin x={960} y={110} txt="this guy already carried a balance..." t={W('f16c', 'already carried')} size={70} color="#ff8a7a" /></>}</>}>
    <Street tone="night" scroll={0} />
    <Door x={960} y={880} open={open} label="HIS WALLET" />
    {s < W('f16', 'zero interest') + 0.2 || inside ? null : <Stamp x={560} y={500} txt="PAID IN FULL" t={W('f16', 'zero interest')} c={PAY} />}
    <g transform={`translate(${inside ? interpolate(s, [W('f16b', 'carry a balance'), W('f16b', 'carry a balance') + 1.5], [1340, 960], clamp) : 1340},0)`}>
      <PercyT x={0} y={900} s={0.8} mood={inside ? 'happy' : s > T('p04') ? 'shock' : 'sad'} suitcase={!inside} keys={inside} walk={inside && s < W('f16b', 'carry a balance') + 1.5 ? s * 10 : 0} /></g>
    <Hero x={480} y={910} mood={btw(s, 'f16c') ? 'worried' : btw(s, 'y03') ? 'smile' : 'neutral'} pose={btw(s, 'y03', 'f16c') ? 'point' : 'down'} lookX={1} amt={spring(s, [T('y03')], 18, 6)} />
  </Stage>; };

// ===== 6. RENT ON RENT (compound) =====
export const Comp: React.FC = () => { const {s} = useSec(); const curve = s >= T('f19'); const rule = s >= T('f20');
  const yrs = interpolate(s, [W('f19', 'Left'), W('f19', 'five years')], [0, 5], clamp);
  const bal = 3000 * Math.pow(1 + 0.22 / 12, yrs * 12);
  return <Stage cam={[[T('f17'), 960, 560, 1.0], [T('f18'), 900, 580, 1.05], [T('p05'), 1200, 620, 1.15], [T('f19'), 960, 540, 1.0], [T('f20'), 960, 520, 1.0], [T('y04'), 760, 620, 1.12]]}
    over={<>{!curve && <><Kin x={960} y={110} txt="unpaid rent gets ADDED to what you owe" t={T('f17')} size={66} color="#ff8a7a" t2={T('f18')} />
        <Kin x={960} y={110} txt="rent on rent = COMPOUND INTEREST" t={W('f18', 'compound')} size={80} color={GOLD} /></>}
      {curve && !rule && <Kin x={960} y={110} txt="no payments: $3,000 → ≈ $8,900 in 5 years" t={W('f19', 'almost nine')} size={66} color="#ff8a7a" />}
      {rule && <><Kin x={960} y={110} txt="RULE OF 72" t={W('f20', 'rule of')} size={110} color={GOLD} t2={T('f20b')} />
        <Kin x={960} y={110} txt="72 ÷ 22 ≈ 3.3 → doubles every ~3 years" t={W('f20b', 'Seventy-two divided')} size={72} color={GOLD} /></>}</>}>
    <BG a="#2a1a20" b="#0d0a0c" /><Motes n={20} color={DEBT} o={0.18} /><Floor y={900} c="#16121a" />
    {!curve && <g transform="translate(960,890)">{[['$3,000', 300, '#3a3a5a', T('f17')], ['+$55', 60, DEBT, W('f18', 'Month one')], ['+$56.01', 64, '#ff8a6a', W('f18', 'Month two')]].map(([l, h, c, t], i) => {
        const y0 = i === 0 ? 0 : i === 1 ? -300 : -360; const p = pop(s, t as number); return p > 0 ? <g key={i} transform={`translate(0,${y0 - (1 - Math.min(1, p)) * 200})`}><rect x={-160} y={-(h as number)} width={320} height={h as number} rx={8} fill={c as string} stroke={INK} strokeWidth={5} />{Tx(0, -(h as number) / 2 + 16, l as string, i ? 40 : 60, '#fff')}</g> : null; })}</g>}
    {curve && !rule && <g transform="translate(460,820)"><path d="M0,0 L1000,0 M0,0 L0,-560" stroke="#4a4458" strokeWidth={5} />
      <path d={Array.from({length: Math.max(2, Math.floor(yrs * 12) + 1)}, (_, i) => `${i ? 'L' : 'M'}${i / 60 * 1000},${-3000 * Math.pow(1 + 0.22 / 12, i) / 9000 * 520}`).join(' ')} stroke={DEBT} strokeWidth={10} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((y) => Tx(y * 200, 50, `${y}y`, 32, '#9a96a6'))}
      <g transform={`translate(${yrs / 5 * 1000},${-bal / 9000 * 520})`}><circle r={14} fill={DEBT} stroke={INK} strokeWidth={4} />{Tx(0, -30, money(bal), 54, '#ff8a7a')}</g></g>}
    {rule && <><Board x={560} y={300} w={800} h={380} c="#1e2a22" />{Tx(960, 430, '72 ÷ rate', 90, '#f2efe8')}{s > W('f20b', 'Seventy-two divided') && Tx(960, 580, '72 ÷ 22 ≈ 3.3 yrs', 80, GOLD)}</>}
    <Hero x={rule ? 300 : 280} y={930} s={0.85} mood={btw(s, 'y04') ? 'shock' : curve ? 'worried' : 'neutral'} pose={btw(s, 'y04') ? 'guard' : 'down'} lookX={1} sweat={btw(s, 'y04')} amt={spring(s, [T('y04')], 18, 6)} />
    <PercyT x={1500} y={930} s={0.8} mood={btw(s, 'y04') ? 'happy' : 'smug'} />
  </Stage>; };

// ===== 7. THE OTHER SIDE (savings at 0.39%) =====
export const Sav: React.FC = () => { const {s} = useSec(); const race = s >= T('f23');
  return <Stage cam={race ? [[T('f23'), 960, 540, 1.0], [T('p06'), 1200, 600, 1.1]] : [[T('f21'), 960, 520, 0.95], [T('f22'), 760, 480, 1.05], [T('y05'), 700, 500, 1.1]]}
    over={<>{!race && <><Kin x={960} y={110} txt="savings: $1,000" t={W('f21', 'One thousand')} size={84} color="#9fe8b4" t2={T('f22')} />
        <Kin x={960} y={110} txt="national average ≈ 0.39% → $3.90 a YEAR" t={W('f22', 'three dollars')} size={68} color="#9fe8b4" /></>}
      {race && <Kin x={960} y={110} txt="72 ÷ 0.39 ≈ 178 years to double" t={W('f23', 'hundred and seventy')} size={74} color="#9fe8b4" />}</>}>
    {!race && <><Street tone="day" scroll={0} /><Bank x={960} y={880} s={1.0} hiL={prog(s, T('f22'), 0.5)} />
      {s > T('y05') - 0.3 && <g transform={`translate(${520},${720}) rotate(${Math.sin(s * 3) * 5}) scale(${pop(s, T('y05') - 0.3)})`}><path d="M-60,12 L60,12 L48,-16 L-48,-16 Z" fill="#e8c27a" stroke={INK} strokeWidth={4} /><path d="M-52,-12 L52,-12" stroke="#5fd08a" strokeWidth={6} /><path d="M-48,-16 Q0,-56 48,-16" fill="#e8c27a" stroke={INK} strokeWidth={4} />{Tx(0, 60, '$3.90', 40, INK)}</g>}
      <Hero x={300} y={900} mood={btw(s, 'y05') ? 'sad' : 'neutral'} pose={btw(s, 'y05') ? 'shrug' : 'down'} lookX={1} lookY={-0.3} amt={spring(s, [T('y05')], 18, 6)} /></>}
    {race && <><BG a="#1c1a26" b="#0c0b10" /><Motes n={18} color={LILAC} o={0.16} /><Floor y={920} c="#141218" />
      <RaceBar x={360} y={420} w={1000} label="his debt at 22% doubles in" years="≈ 3.5 yrs" fill={prog(s, W('f23', 'rule'), 1)} c={DEBT} />
      <RaceBar x={360} y={640} w={1000} label="his savings at 0.39% double in" years="≈ 178 yrs" fill={prog(s, W('f23', 'hundred and seventy'), 6) * 0.02} c={PAY} />
      {s > W('f23', 'hundred and seventy') && [0, 1, 2].map((i) => <g key={i} transform={`translate(${420 + i * 50},${700 + ((s * 30 + i * 20) % 40)})`}><path d="M0,0 q10,-20 20,0" stroke="#9fe8b4" strokeWidth={4} fill="none" /></g>)}
      <Hero x={220} y={950} s={0.75} mood="tired" lookX={1} /><PercyT x={1620} y={950} s={0.8} mood="smug" tip={prog(s, T('p06', 0.5), 0.3)} /></>}
  </Stage>; };

// ===== 8. THE SPREAD =====
export const Spread: React.FC = () => { const {s} = useSec(); const tenant = s >= T('f26');
  return <Stage cam={[[T('f24'), 960, 540, 0.95], [T('f25'), 960, 480, 1.0], [T('f26'), 960, 560, 0.95], [T('y06'), 700, 500, 1.05], [T('p07'), 1250, 500, 1.08]]}
    over={<>{s < T('f25') && <Kin x={960} y={110} txt="rents YOUR money at 0.39% · rents money TO YOU at 22%" t={W('f24', 'rents his money')} size={50} color="#fff" />}
      {s >= T('f25') && s < T('f26') && <><Kin x={960} y={110} txt="THE SPREAD ≈ 21.6 points" t={W('f25', 'spread')} size={100} color={GOLD} /><Kin x={960} y={1000} txt="banks are landlords. of money." t={W('f25', 'landlords')} size={64} color="#cfcbd6" /></>}
      {tenant && <Kin x={960} y={110} txt="he pays BOTH sides" t={W('f26', 'both sides')} size={100} color="#ff8a7a" />}</>}>
    <BG a="#141a26" b="#07080b" /><Motes n={22} color={GOLD} o={0.18} /><Floor y={880} c="#101116" />
    <Bank x={960} y={880} s={1.0} hiL={1} hiR={1} />
    <g opacity={prog(s, W('f24', 'rents his money'), 0.5)}><path d="M300,700 Q500,520 760,600" stroke={PAY} strokeWidth={8} fill="none" strokeDasharray="16 12" strokeDashoffset={-s * 50} />{Tx(420, 560, '0.39%', 44, '#9fe8b4')}</g>
    <g opacity={prog(s, W('f24', 'twenty-two'), 0.5)}><path d="M1160,600 Q1420,520 1620,700" stroke={DEBT} strokeWidth={8} fill="none" strokeDasharray="16 12" strokeDashoffset={-s * 50} />{Tx(1500, 560, '22%', 44, '#ff9a8a')}</g>
    <Hero x={tenant ? 300 : 260} y={900} mood={btw(s, 'y06') ? 'shock' : tenant ? 'worried' : 'neutral'} pose={btw(s, 'y06', 'p07') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y06')], 18, 6)} />
    {tenant && <g transform={`translate(${1500 + 300 * (1 - prog(s, T('f26') + 1, 0.8))},0)`}><PercyT x={0} y={900} s={0.85} mood="happy" tip={prog(s, T('p07'), 0.3)} /></g>}
    {tenant && <g transform="translate(300,560)" opacity={prog(s, W('f26', 'both sides'), 0.4)}><rect x={-90} y={-30} width={180} height={60} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={4} />{Tx(0, 14, 'TENANT', 38, INK)}</g>}
  </Stage>; };

// ===== 9. PEARL =====
export const PearlSc: React.FC = () => { const {s} = useSec();
  return <Stage cam={[[T('f27'), 960, 520, 0.95], [T('r01'), 1150, 520, 1.08], [T('y07'), 800, 520, 1.08], [T('r02'), 1100, 520, 1.05], [T('p08'), 1350, 520, 1.08], [T('r03'), 1150, 520, 1.06], [T('f29'), 960, 520, 1.0], [T('y08'), 800, 520, 1.08], [T('r04'), 1100, 520, 1.06]]}
    over={<>{s >= T('f28') && s < T('r02') && <Kin x={960} y={110} txt="Pearl · landlord since 1971" t={W('f28', 'This is Pearl')} size={84} color="#ffd9a0" t2={T('r01')} />}
      {s >= T('r02') && s < T('r03') && <Kin x={960} y={110} txt="evict your most expensive tenant" t={W('r02', 'evict')} size={80} color="#ffd9a0" />}
      {s >= T('r03') && s < T('y08') && <><Kin x={960} y={110} txt="pay off 22% debt = earn 22%. guaranteed." t={W('r03', "That's like")} size={68} color="#9fe8b4" /></>}
      {s >= T('r04') && <Kin x={960} y={110} txt="keep a small cushion" t={W('r04', 'cushion')} size={84} color="#ffd9a0" />}</>}>
    <Street tone="day" scroll={0} /><Building x={960} y={880} s={0.95} />
    <Squash x={1260} y={900} amt={spring(s, [T('r01'), T('r02'), T('r03'), T('r04')], 18, 6)}><PearlT x={1260} y={900} lookX={-1} /></Squash>
    <Hero x={520} y={900} walk={s < T('f27') + 2 ? s * 8 : 0} mood={btw(s, 'y08') ? 'worried' : btw(s, 'r03') ? 'determined' : btw(s, 'y07') ? 'sad' : 'neutral'} pose={btw(s, 'y07', 'r02') ? 'shrug' : btw(s, 'r03', 'y08') ? 'fist' : 'down'} lookX={1} amt={spring(s, [T('y07'), T('y08')], 18, 6)} />
    <g transform={`translate(1620,0)`}><PercyT x={0} y={900} s={0.7} mood={btw(s, 'p08', 'r03') ? 'shock' : btw(s, 'r02') ? 'sad' : 'smug'} /></g>
    {btw(s, 'r04') && <g transform={`translate(760,${500 + Math.sin(s * 2) * 6}) scale(${pop(s, W('r04', 'cushion'))})`}><rect x={-110} y={-50} width={220} height={100} rx={44} fill="#e8b8d0" stroke={INK} strokeWidth={5} />{Tx(0, 14, 'CUSHION', 40, INK)}</g>}
  </Stage>; };

// ===== 10. EVICTION (fixed payment, rent shopping, call) =====
export const Evict: React.FC = () => { const {s} = useSec(); const list = s >= T('f33'); const call = s >= T('f34');
  return <Stage cam={call ? [[T('f34'), 960, 560, 1.0], [T('p10'), 1100, 600, 1.05]] : list ? [[T('f33'), 960, 540, 1.0], [T('y09'), 900, 560, 1.05]] : [[T('f30'), 960, 540, 1.0], [T('f32'), 960, 520, 1.0], [T('p09'), 1100, 540, 1.0]]}
    over={<>{!list && <Kin x={960} y={110} txt="small cushion + a FIXED payment. every month." t={W('f30', 'fixed')} size={62} color="#9fe8b4" />}
      {list && !call && <Kin x={960} y={110} txt="RENT SHOPPING: is this worth the rent?" t={W('f33', 'rent shopping')} size={70} color={GOLD} />}
      {call && <Kin x={960} y={110} txt={'call: "can I get a lower rate?"'} t={W('f34', 'called')} size={74} color="#9fe8b4" />}</>}>
    <BG a="#1a2a22" b="#0a0d0b" /><Motes n={20} color={PAY} o={0.18} /><Floor y={920} c="#121614" />
    {!list && <g transform="translate(360,330)">
      <RaceBar x={0} y={60} w={900} label="$100 / month" years="44 mo · $1,395 interest" fill={prog(s, W('f31', 'one hundred'), 1.5)} c={DEBT} />
      <RaceBar x={0} y={260} w={900 * 18 / 44} label="$200 / month" years="18 mo · $541 interest" fill={prog(s, W('f32', 'two hundred'), 1.0)} c={PAY} />
      {s > W('f32', 'eight hundred') && <g transform={`translate(560,420) scale(${pop(s, W('f32', 'eight hundred'))})`}><rect x={-200} y={-50} width={400} height={100} rx={20} fill={PAY} stroke={INK} strokeWidth={5} />{Tx(0, 18, 'keeps ≈ $854', 54, INK)}</g>}</g>}
    {list && !call && <><Board x={560} y={220} w={800} h={540} c="#f6f3ea" />
      {[['3 streaming apps', W('y09', 'Three')], ['gym (birthday only)', W('y09', 'gym')], ['phone plan from 1999-ish', W('y09', 'phone plan')]].map(([l, t], i) => <g key={i}>{Tx(620, 330 + i * 150, l as string, 54, INK, 'start')}<Stamp x={1180} y={316 + i * 150} txt="EVICTED" t={W('y09', 'Evicted') + i * 0.5} size={40} /></g>)}</>}
    {call && <><g transform={`translate(700,${560 + Math.sin(s * 3) * 4}) rotate(-8)`}><rect x={-80} y={-150} width={160} height={300} rx={26} fill="#141418" stroke={INK} strokeWidth={6} /><rect x={-68} y={-134} width={136} height={268} rx={12} fill="#1f3a2a" />{Tx(0, -40, 'CARD CO.', 26, '#9fe8b4')}{Tx(0, 20, '☎', 60, '#9fe8b4')}</g>
      {s > W('f34', 'sometimes') && <g transform={`translate(960,400) scale(${pop(s, W('f34', 'sometimes'))})`}><rect x={-170} y={-46} width={340} height={92} rx={20} fill="#1e2a22" stroke={PAY} strokeWidth={5} />{Tx(0, 18, '22% → lower?', 50, '#9fe8b4')}</g>}</>}
    <Hero x={call ? 400 : 260} y={940} s={0.85} band={list} mood={btw(s, 'y09') ? 'determined' : 'smile'} pose={call ? 'phone' : btw(s, 'y09') ? 'point' : 'down'} lookX={1} amt={spring(s, [T('y09'), W('y09', 'Evicted')], 18, 6)} />
    {(!list || call) && <PercyT x={1660} y={940} s={0.75} mood={btw(s, 'p10') ? 'shock' : btw(s, 'p09') ? 'sad' : 'smug'} />}
  </Stage>; };

// ===== 11. LANDLORD (high-yield savings, FDIC) =====
export const Land: React.FC = () => { const {s} = useSec(); const ins = s >= T('f38');
  const rate = s > W('f36', 'four point') ? 4.4 : 0.39; const amt = interpolate(s, [W('f37', 'forty-four'), W('f37', 'forty-four') + 1.2], [3.9, 44], clamp);
  return <Stage cam={[[T('f35'), 960, 540, 1.0], [T('f36'), 1000, 560, 1.05], [T('y10'), 760, 620, 1.12], [T('f38'), 960, 540, 1.0], [T('r05'), 1200, 600, 1.12]]}
    over={<>{s < T('f36') && <Kin x={960} y={110} txt="become a landlord. with money." t={W('f35', 'landlord')} size={84} color={GOLD} />}
      {s >= T('f36') && !ins && <><Kin x={960} y={110} txt="high-yield savings ≈ 4.4% (best ones, Dec 2026)" t={W('f36', 'high-yield')} size={58} color="#9fe8b4" t2={T('f37')} />
        <Kin x={960} y={110} txt="$3.90 → ≈ $44 a year · ≈ 11× more" t={W('f37', 'forty-four')} size={76} color="#9fe8b4" /></>}
      {ins && <Kin x={960} y={110} txt="FDIC insured · up to $250,000" t={W('f38', 'FDIC')} size={84} color="#9fe8b4" />}</>}>
    <BG a="#13231a" b="#0b0c0d" /><Motes n={22} color={PAY} o={0.2} /><Floor y={920} c="#131614" />
    {!ins && <><Jar x={1200} y={900} s={1.5} lvl={interpolate(s, [T('f36'), T2('f37')], [0.2, 0.55], clamp)} label={`${rate}% SAVINGS`} amt={`+$${amt.toFixed(2)}/yr`} />
      {s > W('f36', 'four point') && Array.from({length: 6}, (_, i) => { const p = ((s * 0.7 + i / 6) % 1); return <g key={i} opacity={1 - p}><Coin x={1320 + rnd(i) * 40} y={300 + p * 200} r={16} /></g>; })}</>}
    {ins && <g transform={`translate(1200,${600 + Math.sin(s * 2) * 6}) scale(${pop(s, W('f38', 'FDIC'))})`}><path d="M0,-220 L180,-150 L160,60 Q100,180 0,230 Q-100,180 -160,60 L-180,-150 Z" fill="#2a4a3a" stroke={INK} strokeWidth={7} />
      <path d="M0,-180 L140,-125 L124,50 Q76,150 0,190 Q-76,150 -124,50 L-140,-125 Z" fill="none" stroke={PAY} strokeWidth={5} />{Tx(0, -20, 'FDIC', 70, '#9fe8b4')}{Tx(0, 50, '$250,000', 44, '#f2efe8')}</g>}
    <Hero x={420} y={930} band mood={btw(s, 'y10') ? 'shock' : 'smile'} pose={btw(s, 'y10', 'f38') ? 'up' : 'down'} lookX={1} amt={spring(s, [T('y10')], 18, 6)} />
    {ins && <Squash x={760} y={930} amt={spring(s, [T('r05')], 18, 6)}><PearlT x={760} y={930} s={0.9} lookX={1} /></Squash>}
  </Stage>; };

// ===== 12. COLLECTING (index fund, 7%, $244k) =====
export const Collect: React.FC = () => { const {s} = useSec(); const chart = s >= T('f42');
  const yrs = interpolate(s, [W('f42', 'Collected'), W('f42', 'grows to') + 1.2], [0, 30], clamp);
  const fv = (y: number) => 200 * ((Math.pow(1 + 0.07 / 12, y * 12) - 1) / (0.07 / 12));
  return <Stage cam={chart ? [[T('f42'), 960, 540, 1.0], [T('y11'), 900, 560, 1.05], [T('r06'), 1100, 580, 1.08]] : [[T('f39'), 960, 540, 1.0], [T('f41'), 960, 540, 1.0], [T('p11'), 1400, 640, 1.15]]}
    over={<>{!chart && <><Kin x={960} y={110} txt="index fund: a slice of many companies" t={W('f39', 'index fund')} size={68} color={GOLD} t2={T('f40')} />
        <Kin x={960} y={110} txt="long-run US stocks ≈ 10%/yr · NOT guaranteed · we use 7%" t={W('f40', 'ten percent')} size={50} color="#fff" t2={T('f41')} />
        <Kin x={960} y={110} txt="7% → doubles about every 10 years" t={W('f41', 'doubles')} size={76} color="#9fe8b4" /></>}
      {chart && <><Kin x={960} y={110} txt="$200/month · 30 years · 7%" t={T('f42')} size={74} color="#9fe8b4" /><Kin x={960} y={1000} txt="put in $72,000 → the rest is rent paid to HIM" t={W('f43', 'seventy-two')} size={56} color={GOLD} /></>}</>}>
    <BG a="#141c28" b="#090b0f" /><Motes n={22} color={GOLD} o={0.18} /><Floor y={930} c="#11131a" />
    {!chart && <><g transform="translate(1000,560)">{Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2 + s * 0.15; const p = prog(s, W('f39', 'many companies') + i * 0.08, 0.4);
        return <g key={i} transform={`translate(${Math.cos(a) * 260 * p},${Math.sin(a) * 170 * p})`}><rect x={-46} y={-60} width={92} height={120} fill={['#5a7ad0', '#c84a3a', '#3fae6a', '#e8b84a'][i % 4]} stroke={INK} strokeWidth={4} />{[0, 1, 2].map((r) => <rect key={r} x={-30} y={-44 + r * 34} width={60} height={18} fill="#ffe7b0" opacity={0.8} />)}</g>; })}
        <circle r={90} fill="#1e2a3a" stroke={GOLD} strokeWidth={6} />{Tx(0, 18, 'INDEX', 50, GOLD)}</g>
      <Hero x={320} y={940} s={0.85} band mood="smile" lookX={1} /><PercyT x={1700} y={940} s={0.75} mood={btw(s, 'p11') ? 'shock' : 'sad'} /></>}
    {chart && <><g transform="translate(420,840)"><path d="M0,0 L1080,0 M0,0 L0,-600" stroke="#4a4458" strokeWidth={5} />
      <path d={`M0,0 L${yrs / 30 * 1080},${-(yrs * 2400) / 250000 * 580}`} stroke="#9a96a6" strokeWidth={6} strokeDasharray="12 10" />
      <path d={Array.from({length: Math.max(2, Math.floor(yrs * 4) + 1)}, (_, i) => `${i ? 'L' : 'M'}${(i / 4) / 30 * 1080},${-fv(i / 4) / 250000 * 580}`).join(' ')} stroke={PAY} strokeWidth={10} fill="none" strokeLinecap="round" />
      {[0, 10, 20, 30].map((y) => Tx(y / 30 * 1080, 50, `${y}y`, 32, '#9a96a6'))}
      <g transform={`translate(${yrs / 30 * 1080},${-fv(yrs) / 250000 * 580})`}><circle r={14} fill={PAY} stroke={INK} strokeWidth={4} />{Tx(-20, -30, money(fv(yrs)), 60, '#9fe8b4', 'end')}</g></g>
      <Hero x={240} y={960} s={0.7} band mood={btw(s, 'y11') ? 'shock' : 'happy'} lookX={1} /><Squash x={1720} y={960} amt={spring(s, [T('r06')], 18, 6)}><PearlT x={1720} y={960} s={0.75} lookX={-1} /></Squash></>}
  </Stage>; };

// ===== 13. FIVE MOVES =====
const MOVES: [string, string][] = [['f45', 'pay the FULL statement · live in the grace period'], ['f46', 'fixed payment · evict the highest rate first'], ['f47', 'small cushion · no window for Percy'], ['f48', 'high-yield savings · FDIC insured'], ['f49', 'pay yourself rent · automatic, on payday']];
export const Moves: React.FC = () => { const {s} = useSec();
  return <Stage cam={[[T('f44'), 960, 540, 1.0], [T('p12'), 1060, 540, 1.0]]}
    over={<Kin x={960} y={110} txt="5 moves to stop paying rent on money" t={T('f44')} size={72} color={GOLD} />}>
    <BG a="#221a30" b="#0b0a10" /><Motes n={20} color={LILAC} o={0.18} /><Floor y={940} c="#14121a" />
    {MOVES.map(([id, txt], i) => { const p = pop(s, T(id)); const cur = btw(s, id, MOVES[i + 1]?.[0] ?? 'p12');
      return p > 0 ? <g key={id} transform={`translate(${360 + (cur ? 10 : 0)},${230 + i * 125}) scale(${p})`}><rect x={0} y={-48} width={1100} height={96} rx={20} fill={cur ? '#2e2440' : '#1c1826'} stroke={cur ? GOLD : INK} strokeWidth={5} />
        <circle cx={50} cy={0} r={32} fill={GOLD} stroke={INK} strokeWidth={4} />{Tx(50, 14, String(i + 1), 40, INK)}{Tx(110, 16, txt, 46, '#f2efe8', 'start')}</g> : null; })}
    <PercyT x={1650} y={960} s={0.7} mood={btw(s, 'p12') ? 'sad' : 'shock'} />
    {btw(s, 'p12') && <g transform={`translate(1520,${800}) rotate(-8) scale(${pop(s, T('p12', 0.4))})`}><rect x={-60} y={-80} width={120} height={160} fill="#f6f3ea" stroke={INK} strokeWidth={4} />{Tx(0, -40, 'RECEIPT', 22, INK)}{[0, 1, 2].map((r) => <path key={r} d={`M-40,${-10 + r * 24} L40,${-10 + r * 24}`} stroke="#b8b2a6" strokeWidth={3} />)}</g>}
    <Hero x={220} y={960} s={0.7} band mood="determined" pose={Math.sin(s * 1.5) > 0.6 ? 'point' : 'down'} lookX={1} />
  </Stage>; };

// ===== 14. MOVING OUT (payoff) =====
export const MoveOut: React.FC = () => { const {s} = useSec(); const m0 = T('f51'), m18 = W('f51', 'eighteen') + 0.6;
  const month = interpolate(s, [T('f50'), m18], [0, 18], clamp); const bal = Math.max(0, 3000 * (1 - month / 18));
  const leave = T2('p13') + 0.2;
  return <Stage cam={[[T('f50'), 960, 560, 1.0], [T('f52'), 1100, 600, 1.05], [T('y12'), 960, 580, 1.0]]}
    over={<>{s < T('f52') && <Kin x={960} y={110} txt={`MONTH ${Math.max(1, Math.round(month))} · $200 every month`} t={T('f50')} size={70} color="#9fe8b4" />}
      {s >= m0 && s < T('f52') && <><Kin x={480} y={1000} txt="month 6: rent ≈ $41" t={W('f51', 'Month six')} size={52} color="#ff9a8a" /><Kin x={960} y={1000} txt="month 12: < $25" t={W('f51', 'Month twelve')} size={52} color="#ff9a8a" /><Kin x={1440} y={1000} txt="month 18: $0" t={W('f51', 'eighteen')} size={52} color="#9fe8b4" /></>}</>}>
    <Room tone="warm" window={false} lamp={1} /><Motes n={18} color={PAY} o={0.2} />
    <g transform="translate(900,520)"><Plastic x={0} y={0} s={1.1} r={-4} col="#2a3a6a" name="CARD" bal={money(bal)} dead={prog(s, m18, 0.6)} /></g>
    {s < m18 && Array.from({length: 6}, (_, i) => { const p = ((s - T('f50')) * 0.6 + i / 6) % 1; return s > T('f50') ? <Coin key={i} x={480 + p * 380} y={620 - Math.sin(p * Math.PI) * 180} r={16} /> : null; })}
    <g transform={`translate(${1440 + interpolate(s, [leave, leave + 4], [0, 800], clamp)},0)`}><PercyT x={0} y={900} s={interpolate(month, [0, 18], [0.8, 0.6], clamp)} mood={s > m18 ? 'sad' : 'shock'} keys={s < m18} suitcase={s > T('f52')} walk={s > leave ? s * 10 : 0} /></g>
    <Hero x={340} y={900} band mood={s > m18 ? 'happy' : 'determined'} pose={btw(s, 'y12') ? 'wave' : s > m18 ? 'up' : 'hold'} lookX={1} amt={spring(s, [m18, T('y12')], 18, 6)} />
  </Stage>; };

// ===== 15. DIRECTION (collecting rent) =====
export const Dir: React.FC = () => { const {s} = useSec(); const stoop = s >= T('y13'); const door = s >= T('f55');
  const amt = interpolate(s, [T('f53'), T2('f54')], [1000, 1400], clamp);
  return <Stage cam={door ? [[T('f55'), 960, 540, 1.0], [T('f56'), 960, 560, 1.06]] : stoop ? [[T('y13'), 900, 600, 1.05], [T('r07'), 1100, 600, 1.1]] : [[T('f53'), 960, 560, 1.05], [T('f54'), 1100, 600, 1.12]]}
    over={<>{!stoop && <Kin x={760} y={180} txt="same $200. new direction." t={W('f53', 'changed direction')} size={74} color="#9fe8b4" />}
      {door && <><Kin x={960} y={110} txt="interest isn't good or bad. it's just rent." t={W('f55', "It's not good")} size={64} color="#fff" t2={T('f56')} />
        <Kin x={960} y={110} txt="Stop paying rent on money. Start collecting it." t={T('f56')} size={70} color={GOLD} /></>}</>}>
    {!stoop && <><BG a="#13231a" b="#0b0c0d" /><Motes n={24} color={PAY} o={0.2} /><Floor y={900} c="#131614" />
      <Jar x={1200} y={880} s={1.5} lvl={interpolate(s, [T('f53'), T2('f54')], [0.1, 0.6], clamp)} label="4.4% SAVINGS" amt={money(amt)} />
      {Array.from({length: 8}, (_, i) => { const p = ((s * 0.8 + i / 8) % 1); return <g key={i} opacity={1 - p}><Coin x={1290 + rnd(i) * 40} y={250 + p * 240} r={18} /></g>; })}
      <path d={`M520,720 Q860,${520 + Math.sin(s * 2) * 10} 1060,620`} stroke={PAY} strokeWidth={8} fill="none" strokeDasharray="18 14" strokeDashoffset={-s * 60} />
      {s > W('f54', 'Interest paid') && <g transform={`translate(680,420) scale(${1.3 * pop(s, W('f54', 'Interest paid'))})`}><rect x={-150} y={-60} width={300} height={120} rx={14} fill="#f6f3ea" stroke={INK} strokeWidth={5} />{Tx(0, -16, 'INTEREST PAID TO YOU', 24, INK)}{Tx(0, 36, '+ $3.67', 48, '#2a8a4a')}</g>}
      <Hero x={420} y={900} band mood="happy" pose="point" lookX={1} /></>}
    {stoop && !door && <><Street tone="dusk" scroll={0} /><Building x={960} y={880} s={0.85} />
      <Hero x={720} y={900} band mood="happy" lookX={1} amt={spring(s, [T('y13')], 18, 6)} /><Squash x={1260} y={900} amt={spring(s, [T('r07')], 18, 6)}><PearlT x={1260} y={900} lookX={-1} /></Squash></>}
    {door && <><BG a="#1e1a28" b="#0b0a10" /><rect x={-800} y={-600} width={1760} height={2280} fill={DEBT} opacity={0.12} /><rect x={960} y={-600} width={1760} height={2280} fill={PAY} opacity={0.14 + 0.1 * prog(s, T('f56'), 0.8)} /><Motes n={22} color={GOLD} o={0.2} /><Floor y={900} c="#14121a" />
      <Door x={960} y={900} open={0.5 + 0.5 * prog(s, T('f56'), 0.8)} c="#3a5a8a" />
      {Tx(560, 700, 'PAY RENT', 56, '#ff9a8a')}{Tx(1360, 700, 'COLLECT RENT', 56, '#9fe8b4')}
      <Hero x={1360 - 200 * (1 - prog(s, T('f56'), 1))} y={910} s={0.85} band mood="happy" lookX={-1} /></>}
  </Stage>; };
