// fin27 "FREE." version B scenes (~10.5 min). Global time from the B voice track; every speaker on screen while talking.
// Premium motion: springy squash & stretch, keyed cameras, kinetic numbers, bobbing Fours, self-filling calendar and jar.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, Room, Grain, HAND, INK, WARM, COLD, Motes, Squash, spring, rnd, smooth, Kin, Street, Jar,
  Four, Fours, Mo, Sneaker, Item, Checkout, Calendar, Shopfront, Shelf, Couch, TAGC, PINK, SUN, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';
import {T, T2, W, useTalk} from './kitB';

type K = [number, number, number, number];
const useCam = (keys: K[]) => { const {s} = useSec(); const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  return `translate(960,540) scale(${g(3)}) translate(${-g(1) - Math.sin(s * 0.6) * 5},${-g(2) - Math.cos(s * 0.45) * 3})`; };
const Stage: React.FC<{cam: K[]; children: React.ReactNode; over?: React.ReactNode; bg?: string}> = ({cam, children, over, bg = '#0b0a0d'}) => { const tr = useCam(cam);
  return <AbsoluteFill style={{background: bg}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={tr}>{children}</g>{over}</svg><Grain /></AbsoluteFill>; };
const btw = (s: number, a: string, b?: string) => s >= T(a) && (b ? s < T(b) : true);
const BG: React.FC<{a: string; b: string}> = ({a, b}) => { const id = `g${a.slice(1)}${b.slice(1)}`; return <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
  <rect x={-600} y={-500} width={3120} height={2080} fill={`url(#${id})`} /></>; };
const Floor: React.FC<{y?: number; c?: string}> = ({y = 900, c = '#16151b'}) => <rect x={-600} y={y} width={3120} height={800} fill={c} />;
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const Tx = (x: number, y: number, txt: string, size: number, fill: string, anchor: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} textAnchor={anchor} fontFamily={HAND} fontSize={size} fill={fill}>{txt}</text>;
const pop = (s: number, t: number) => prog(s, t, 0.3) * (1 + spring(s, [t], 18, 6) * 0.12);
const Board: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#1c1b22'}) => <rect x={x} y={y} width={w} height={h} rx={22} fill={c} stroke={INK} strokeWidth={6} />;
/** hero (bean) with optional green headband */
const Hero: React.FC<{x: number; y: number; s?: number; mood?: any; pose?: string; lookX?: number; lookY?: number; walk?: number; sweat?: boolean; band?: boolean; amt?: number; prop?: React.ReactNode}> =
  ({x, y, s = 1, mood = 'neutral', pose = 'down', lookX = 0, lookY = 0, walk = 0, sweat, band, amt = 0, prop}) => { const t = useTalk('you');
    return <Squash x={x} y={y} amt={amt}><Egg x={x} y={y} s={s} talk={t} mood={mood} pose={pose} lookX={lookX} lookY={lookY} walk={walk} sweat={sweat} band={band ? '#3fbf6a' : undefined} prop={prop} /></Squash>; };
const FoursT: React.FC<Omit<React.ComponentProps<typeof Fours>, 'talk'>> = (p) => { const t = useTalk('four'); return <Fours {...p} talk={t} />; };
const MoT: React.FC<Omit<React.ComponentProps<typeof Mo>, 'talk'>> = (p) => { const t = useTalk('mo'); return <Mo {...p} talk={t} />; };
/** sneaker store: warm wall, shelves, pedestal */
const Store: React.FC = () => <><BG a="#3a2a2a" b="#1c1414" /><Floor y={880} c="#2a1e1a" /><Motes n={18} color={WARM} o={0.22} />
  {[300, 520].map((y, r) => <g key={r}><rect x={-400} y={y} width={2720} height={14} fill="#6a4a32" />{Array.from({length: 13}, (_, i) => <Sneaker key={i} x={-320 + i * 210 + r * 80} y={y - 4} s={0.5} col={['#c84a3a', '#5a7ad0', '#3fae6a', '#e8b84a', '#8a5aa0'][(i + r) % 5]} />)}</g>)}
  <rect x={760} y={700} width={420} height={180} rx={10} fill="#e9e2d6" stroke={INK} strokeWidth={5} /></>;
const PriceTag: React.FC<{x: number; y: number; txt: string; s?: number; r?: number; strike?: number}> = ({x, y, txt, s = 1, r = 0, strike = 0}) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <path d="M-80,-40 L60,-40 L90,0 L60,40 L-80,40 Z" fill="#f6f3ea" stroke={INK} strokeWidth={5} /><circle cx={60} cy={0} r={7} fill="#fff" stroke={INK} strokeWidth={3} />{Tx(-10, 16, txt, 44, INK)}
  {strike > 0 && <path d={`M-74,24 L${-74 + 140 * strike},${24 - 48 * strike}`} stroke={DEBT} strokeWidth={8} strokeLinecap="round" />}</g>;
const Stamp: React.FC<{x: number; y: number; txt: string; t: number; c?: string; r?: number; size?: number}> = ({x, y, txt, t, c = DEBT, r = -8, size = 64}) => { const {s} = useSec(); if (s < t) return null;
  const k = interpolate(s, [t, t + 0.18], [2.2, 1], clamp) + spring(s, [t + 0.18], 22, 7) * 0.06; const w = txt.length * size * 0.52 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} opacity={interpolate(s, [t, t + 0.12], [0, 1], clamp)}><rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.4} rx={12} fill="none" stroke={c} strokeWidth={8} />{Tx(0, size * 0.32, txt, size, c)}</g>; };
const BankPhone: React.FC<{x: number; y: number; s?: number; amt: string; c?: string; r?: number; label?: string}> = ({x, y, s = 1, amt, c = '#f2efe8', r = 0, label = 'CHECKING'}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-120} y={-210} width={240} height={420} rx={34} fill="#141418" stroke={INK} strokeWidth={7} /><rect x={-104} y={-190} width={208} height={380} rx={16} fill="#1f2a3a" />
    {Tx(0, -120, label, 28, '#9aa8c0')}<text x={0} y={-40} textAnchor="middle" fontFamily={HAND} fontSize={70} fill={c}>{amt}</text><rect x={-70} y={40} width={140} height={14} rx={7} fill="#2e3a4e" /><rect x={-70} y={74} width={100} height={14} rx={7} fill="#2e3a4e" /></g>;

// ===== 1. COLD OPEN =====
export const Open: React.FC = () => { const {s} = useSec(); const store = s >= T('f03');
  const lateN = Math.round(interpolate(s, [W('f02', 'nearly'), W('f02', 'late')], [0, 47], clamp));
  const jump = W('f03', 'something tiny');
  return <Stage cam={store ? [[T('f03'), 960, 560, 1.0], [jump, 1000, 620, 1.3], [T('q01'), 1000, 560, 1.1], [T('f04'), 960, 560, 1.0], [T('f05'), 900, 600, 1.12]] : [[0, 960, 540, 1.0], [T('f02'), 960, 560, 1.06], [T('f02b'), 960, 540, 1.12]]}
    over={<>{!store && <><Kin x={960} y={250} txt="$1,000,000,000+" t={W('f01', 'billion')} size={150} color={SUN} t2={T('f02')} />
        <Kin x={960} y={380} txt="IN ONE DAY." t={W('f01', 'single day')} size={90} color="#fff" t2={T('f02')} rot={-3} />
        <Kin x={960} y={480} txt="buy now, pay later · Cyber Monday 2025" t={W('f01', 'buy now')} size={52} color="#cfcbd6" t2={T('f02')} />
        <Kin x={960} y={150} txt={`${lateN}% paid late`} t={W('f02', 'nearly')} size={110} color="#ff8a7a" t2={T('f02b')} />
        <Kin x={960} y={150} txt="≈ $21 BILLION" t={W('f02b', 'twenty-one')} size={130} color={SUN} />
        <Kin x={960} y={260} txt="split this holiday season" t={W('f02b', 'split')} size={56} color="#cfcbd6" /></>}
      {store && <><Kin x={960} y={130} txt="$50 · 0% interest" t={W('f04', 'Fifty')} size={96} color={PINK} t2={T('f05')} />
        <Kin x={960} y={130} txt="free money... right?" t={W('f04', 'free money')} size={64} color="#fff" t2={T('f05')} />
        <Kin x={960} y={1000} txt="1 bounced payment + 2 fees + 1 very bad Friday" t={W('f05', 'bounced')} size={54} color="#ff8a7a" /></>}</>}>
    {!store && <><rect x={-400} y={-400} width={2720} height={1880} fill="#121016" /><Motes n={24} color={PINK} o={0.2} />
      {s < T('f02') && Array.from({length: 18}, (_, i) => { const p = ((s * 0.25 + rnd(i)) % 1); return <g key={i} opacity={0.75}><Four x={60 + rnd(i + 7) * 1800} y={-200 + p * 1500} s={0.5 + rnd(i + 2) * 0.4} col={TAGC[i % 4]} amt="$50" r={p * 200 * (rnd(i + 4) - 0.5)} i={i} /></g>; })}
      {s >= T('f02') && s < T('f02b') && <g transform="translate(560,380)">{Array.from({length: 100}, (_, i) => { const on = i < lateN; const p = prog(s, W('f02', 'nearly') + i * 0.012, 0.3);
        return <circle key={i} cx={(i % 20) * 42} cy={Math.floor(i / 20) * 70} r={15 * p} fill={on ? DEBT : '#3a3946'} stroke={INK} strokeWidth={2} />; })}</g>}
      {s >= T('f02b') && <g transform="translate(960,700)">{Array.from({length: 28}, (_, i) => { const p = prog(s, T('f02b') + i * 0.06, 0.5); const a = (i / 28) * Math.PI * 2 + s * 0.2;
        return <g key={i} transform={`translate(${Math.cos(a) * (200 + (i % 3) * 140) * p},${Math.sin(a) * (120 + (i % 3) * 70) * p})`}><Item k={(['shoes', 'phones', 'ticket', 'jacket', 'grocery', 'laptop'] as const)[i % 6]} x={0} y={0} s={0.45} /></g>; })}</g>}</>}
    {store && <><Store />
      <g transform={`translate(970,${690 - Math.sin(s * 2) * 4})`}><Sneaker x={0} y={0} s={1.2} col="#ff6a5a" /></g>
      <PriceTag x={1120} y={600} txt="$200" r={-6 + spring(s, [jump], 20, 5) * 14} s={1 + spring(s, [jump], 20, 5) * 0.1} />
      {s > jump && <FoursT x={1300} y={860} s={0.9} amt="$50" t={jump} mood={s > T('f05') ? 'sly' : 'cheer'} />}
      <Hero x={480 + interpolate(s, [T('f03'), T('f03') + 2.5], [-300, 0], clamp)} y={900} walk={s < T('f03') + 2.5 ? s * 9 : 0}
        mood={s > T('f05') ? 'worried' : s > jump ? 'shock' : 'neutral'} pose={btw(s, 'f04', 'f05') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [jump, T('f05')], 18, 6)} /></>}
  </Stage>; };

// ===== 2 / 18. FINN on stage =====
const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn'); const a = outro ? T('f56') : T('f06');
  return <Stage cam={outro ? [[a, 960, 600, 1.05], [T2('f56'), 960, 580, 1.0]] : [[a, 960, 600, 1.12], [T('f07'), 1080, 580, 1.0]]}>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#0d0b10" /><Motes n={26} color={PINK} o={0.22} />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} /><ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Squash x={960} y={950} amt={spring(s, [a + 0.1, outro ? T('f56', 0.5) : T('f07')], 18, 6)}><Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? 'happy' : 'smile'} pose={s < a + 1.6 ? 'wave' : !outro && s > W('f07', 'Meet') ? 'point' : 'down'} lookX={!outro && s > T('f07') ? 1 : 0} /></Squash>
    {!outro && s > W('f07', 'Meet') - 0.3 && <Fours x={1520} y={900} s={0.8} gap={110} t={W('f07', 'Meet') - 0.3} mood={s > W('f07', 'split') ? 'sly' : 'cheer'} />}
    {!outro && <><Kin x={1520} y={330} txt="the Fours." t={W('f07', 'Meet')} size={96} color={PINK} />
      <Kin x={1520} y={420} txt="on every checkout page." t={W('f07', 'checkout')} size={50} color="#cfcbd6" /><Kin x={1520} y={490} txt="everything ÷ 4" t={W('f07', 'split')} size={60} color={SUN} /></>}
    {outro && s > T('f56', 0.2) && <g transform={`translate(1500,330) scale(${0.8 + 0.2 * prog(s, T('f56', 0.2), 0.3) + spring(s, [T('f56', 0.2)], 20, 7) * 0.08})`} opacity={prog(s, T('f56', 0.2), 0.3)}>
      <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} />{Tx(0, 22, 'SUBSCRIBE', 64, '#fff')}</g>}
    {outro && <><Kin x={960} y={230} txt="split it... with what?" t={W('f56', 'split it with')} size={80} color={PINK} />
      {s > W('f56', 'tiny price') && <Fours x={430} y={920} s={0.5} gap={90} t={W('f56', 'tiny price')} mood={s > W('f56', 'split it with') ? 'shock' : 'cheer'} />}</>}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ===== 3. PAY IN FOUR =====
const WK = ['TODAY', '+2 WEEKS', '+4 WEEKS', '+6 WEEKS'];
export const How: React.FC = () => { const {s} = useSec(); const ph = s >= T('f09');
  const ts = [W('f08', 'quarter today'), W('f08', 'another'), W('f08', 'another') + 0.6, W('f08', 'Four payments')];
  const press = W('f09', 'tap');
  return <Stage cam={ph ? [[T('f09'), 1100, 540, 1.0], [press, 1180, 640, 1.25], [T('y01'), 860, 580, 1.0], [T('q02'), 1100, 600, 1.05], [T('f10'), 960, 540, 1.0]] : [[T('f08'), 960, 560, 1.06], [T2('f08'), 960, 540, 1.0]]}
    over={<>{!ph && <Kin x={960} y={130} txt="$200 = 4 × $50 · six weeks" t={W('f08', 'Four payments')} size={74} color={SUN} />}
      {ph && <><Kin x={960} y={1000} txt="usually 0% interest · soft check" t={W('f09', 'Usually')} size={60} color="#9fe8b4" t2={T('y01')} />
        <Kin x={960} y={1000} txt="pay all 4 on time = $0 interest. ✔" t={W('f10', 'fair')} size={58} color="#9fe8b4" t2={W('f10', 'catch')} />
        <Kin x={960} y={1000} txt="so... where's the catch?" t={W('f10', 'catch')} size={70} color={PINK} /></>}</>}>
    <BG a="#2a1a2e" b="#0d0b10" /><Motes n={22} color={PINK} o={0.18} /><Floor y={930} c="#151319" />
    {!ph && <><path d="M360,560 L1560,560" stroke="#4a4458" strokeWidth={8} strokeLinecap="round" strokeDasharray="4 22" />
      {WK.map((w, i) => { const p = pop(s, ts[i]); return <g key={w} transform={`translate(${420 + i * 360},560)`}>
        <circle r={16} fill={p > 0 ? PINK : '#4a4458'} stroke={INK} strokeWidth={4} />{Tx(0, 80, w, 38, '#cfcbd6')}
        {p > 0 && <g transform={`scale(${p})`}><Four x={0} y={-40} s={0.95} amt="$50" col={TAGC[i]} i={i} mood="cheer" /></g>}</g>; })}
      <Hero x={960} y={940} s={0.8} mood="neutral" lookY={-0.5} /></>}
    {ph && <><Checkout x={1180} y={520} s={0.95} r={-3} price="$200.00" split="$50.00" pressed={prog(s, press, 0.2) - prog(s, press + 0.3, 0.2)} />
      {s > press && <g opacity={prog(s, press, 0.3)}>{Array.from({length: 10}, (_, i) => { const a = i * 0.63; const d = prog(s, press, 0.8) * 220; return <path key={i} d={`M${1180 + Math.cos(a) * d * 0.6},${660 + Math.sin(a) * d * 0.6} l${Math.cos(a) * 30},${Math.sin(a) * 30}`} stroke={SUN} strokeWidth={6} strokeLinecap="round" opacity={1 - prog(s, press + 0.4, 0.5)} />; })}</g>}
      <FoursT x={1600} y={940} s={0.7} gap={100} mood="cheer" />
      <Hero x={520} y={930} mood={s > T('y01') ? 'happy' : 'smile'} pose={btw(s, 'y01', 'q02') ? 'up' : 'phone'} lookX={1} amt={spring(s, [T('y01'), press], 18, 6)} /></>}
  </Stage>; };

// ===== 4. WHO PAYS? =====
export const WhoPays: React.FC = () => { const {s} = useSec(); const bsk = s >= T('f13');
  const grow = 1 + 0.1 * prog(s, W('f13', 'ten percent'), 1);
  return <Stage cam={bsk ? [[T('f13'), 960, 540, 1.0], [W('f13', 'ten percent'), 980, 600, 1.15], [T('q03'), 960, 560, 1.05]] : [[T('f11'), 960, 560, 1.05], [W('f11', 'store does'), 1300, 600, 1.15], [T('f12'), 960, 540, 1.0]]}
    over={<>{!bsk && <><Kin x={960} y={110} txt="no interest... so who pays?" t={T('f11')} size={70} color="#fff" t2={W('f11', 'store does')} />
        <Kin x={960} y={110} txt="THE STORE. a fee, usually a few %" t={W('f11', 'store does')} size={66} color={SUN} t2={T('f12')} />
        <Kin x={960} y={110} txt="because split = people buy more" t={W('f12', 'Because')} size={66} color={PINK} /></>}
      {bsk && <><Kin x={960} y={110} txt="study: big US store, after adding pay later" t={T('f13')} size={52} color="#cfcbd6" t2={W('f13', 'ten percent')} />
        <Kin x={960} y={110} txt="baskets ≈ 10% BIGGER" t={W('f13', 'ten percent')} size={96} color={SUN} /></>}</>}>
    <BG a="#1c2130" b="#0b0c10" /><Motes n={18} color={SUN} o={0.18} /><Floor y={920} c="#15161b" />
    {!bsk && <><g transform="translate(1440,920)"><rect x={-260} y={-380} width={520} height={380} fill="#c84a3a" stroke={INK} strokeWidth={6} /><rect x={-290} y={-430} width={580} height={70} rx={10} fill="#f6f3ea" stroke={INK} strokeWidth={5} />{Tx(0, -380, 'SNEAKER STORE', 44, INK)}
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-290 + i * 83},-360 L${-207 + i * 83},-360 L${-218 + i * 83},-310 L${-280 + i * 83},-310 Z`} fill={i % 2 ? '#f6f3ea' : '#c84a3a'} stroke={INK} strokeWidth={3} />)}
        <rect x={-200} y={-280} width={240} height={200} fill="#ffe7b0" stroke={INK} strokeWidth={5} /><Sneaker x={-80} y={-120} s={0.6} /><rect x={80} y={-260} width={130} height={260} fill="#5a3022" stroke={INK} strokeWidth={5} /></g>
      <g transform="translate(480,920)"><rect x={-240} y={-460} width={480} height={460} fill="#2a2f3e" stroke={INK} strokeWidth={6} />{Array.from({length: 12}, (_, i) => <rect key={i} x={-200 + (i % 4) * 105} y={-420 + Math.floor(i / 4) * 110} width={70} height={70} fill={(i + Math.floor(s * 2)) % 5 ? '#ffe7b0' : '#4a5266'} opacity={0.8} />)}
        <rect x={-180} y={-510} width={360} height={70} rx={14} fill={PINK} stroke={INK} strokeWidth={5} />{Tx(0, -460, 'PAY LATER CO.', 40, INK)}</g>
      {s > W('f11', 'store does') && Array.from({length: 7}, (_, i) => { const p = ((s - W('f11', 'store does')) * 0.5 + i / 7) % 1; return <Coin key={i} x={1300 - p * 660} y={560 - Math.sin(p * Math.PI) * 220} r={18} />; })}
      {s > W('f11', 'store does') && <g transform={`translate(960,${360 + Math.sin(s * 2) * 6}) scale(${pop(s, W('f11', 'store does'))})`}><rect x={-90} y={-40} width={180} height={80} rx={40} fill={SUN} stroke={INK} strokeWidth={5} />{Tx(0, 18, 'FEE ~%', 44, INK)}</g>}
      <Hero x={960} y={930} s={0.8} mood={s > T('f12') ? 'worried' : 'neutral'} pose={btw(s, 'f11', 'f12') ? 'shrug' : 'down'} lookX={s > W('f11', 'store does') ? 1 : -1} /></>}
    {bsk && <><g transform={`translate(960,${880}) scale(${grow * 1.1})`}><path d="M-260,-200 L260,-200 L220,0 L-220,0 Z" fill="#c84a3a" stroke={INK} strokeWidth={7} />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-230 + i * 92},-190 L${-200 + i * 80},-10`} stroke="#8a2a22" strokeWidth={5} />)}<path d="M-180,-200 Q0,-380 180,-200" stroke={INK} strokeWidth={10} fill="none" />
        {[['shoes', -150, -250], ['phones', 0, -280], ['jacket', 150, -250], ['ticket', -40, -330]].map(([k, x, y], i) => i < 3 || s > W('f13', 'ten percent') ? <Item key={i} k={k as any} x={x as number} y={(y as number) + Math.sin(s * 3 + i) * 5} s={0.7} /> : null)}</g>
      {s > T('q03') - 0.4 && <FoursT x={960} y={420} s={0.75} gap={110} t={T('q03') - 0.4} mood="cheer" />}
      <Hero x={400} y={930} mood="shock" lookX={1} amt={spring(s, [W('f13', 'ten percent')], 18, 6)} /></>}
  </Stage>; };

// ===== 5. FIFTY =====
export const Fifty: React.FC = () => { const {s} = useSec();
  const k50 = W('f14', 'It sees'), snack = W('f14', 'snack');
  return <Stage cam={[[T('f14'), 1000, 520, 1.1], [k50, 1050, 480, 1.2], [T('y02'), 800, 580, 1.05], [T('f15'), 960, 540, 1.0]]}
    over={<><Kin x={960} y={1000} txt="your brain sees $50, not $200" t={k50} size={64} color={PINK} t2={T('y02')} />
      <Kin x={960} y={1000} txt="easy yes → more yeses" t={W('f15', 'start saying')} size={70} color={SUN} /></>}>
    <BG a="#2b1a28" b="#0d0b0f" /><Motes n={24} color={PINK} o={0.2} /><Floor y={930} c="#16131a" />
    <g transform={`translate(1120,430)`}><ellipse rx={420} ry={300} fill="#f2e6f0" stroke={INK} strokeWidth={7} opacity={0.95} />
      {[0, 1, 2].map((i) => <circle key={i} cx={-360 + i * -60} cy={280 + i * 60} r={26 - i * 6} fill="#f2e6f0" stroke={INK} strokeWidth={5} />)}
      <g opacity={1 - prog(s, k50 + 0.6, 0.4)}>{Tx(0, 40, '$200', 170, INK)}<path d={`M-200,60 L${-200 + 400 * prog(s, k50, 0.5)},-40`} stroke={DEBT} strokeWidth={14} strokeLinecap="round" /></g>
      {s > k50 + 0.6 && <g transform={`scale(${pop(s, k50 + 0.6)})`}>{Tx(-60, 50, '$50', 200, '#c43a7a')}</g>}
      {s > snack && <g transform={`translate(220,0) rotate(${Math.sin(s * 3) * 6}) scale(${pop(s, snack)})`}><path d="M-60,-90 L60,-90 L70,90 L-70,90 Z" fill="#ffd34d" stroke={INK} strokeWidth={5} /><path d="M-60,-90 L-50,-110 L50,-110 L60,-90" fill="#e8a23a" stroke={INK} strokeWidth={4} />{Tx(0, 14, 'SNACK', 36, '#7a3a12')}</g>}</g>
    <Hero x={500} y={930} mood={s > T('f15') ? 'neutral' : s > T('y02') ? 'happy' : 'smile'} pose={btw(s, 'y02', 'f15') ? 'fist' : 'chin'} lookX={1} lookY={-0.5} amt={spring(s, [T('y02')], 18, 6)} />
    {s > T('f15') && [0, 1, 2].map((i) => { const p = pop(s, W('f15', 'yes') + i * 0.5); return p > 0 ? <g key={i} transform={`translate(${260 + i * 160},${620 - i * 40}) scale(${p})`}><circle r={46} fill={PAY} stroke={INK} strokeWidth={5} />{Tx(0, 16, 'YES', 34, '#0f2b18')}</g> : null; })}
  </Stage>; };

// ===== 6. SPLIT IT (montage) =====
const MONT: [any, number, number, string][] = [['shoes', 200, 50, ''], ['phones', 160, 40, 'f16'], ['ticket', 240, 60, 'f17'], ['jacket', 120, 30, 'jacket'], ['grocery', 100, 25, 'groceries']];
export const Montage: React.FC = () => { const {s} = useSec();
  const ts = [T('f16') - 0.2, W('f16', 'Headphones'), W('f17', 'Concert'), W('f17', 'jacket'), W('f17', 'groceries')];
  const sum = MONT.reduce((a, [, p], i) => a + p * prog(s, W('f18', 'Add them') + i * 0.35, 0.4), 0); const tot = s > T('f18');
  return <Stage cam={[[T('f16'), 960, 560, 1.05], [T('q04'), 960, 620, 1.1], [T('y03'), 760, 600, 1.12], [T('f18'), 960, 540, 1.0]]}
    over={<>{tot && <><text x={960} y={180} textAnchor="middle" fontFamily={HAND} fontSize={130} fill={sum > 700 ? '#ff8a7a' : '#f2efe8'} stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={prog(s, W('f18', 'Add them'), 0.3)}>${Math.round(sum)}</text>
        <Kin x={960} y={1010} txt="money he doesn't have yet." t={W('f18', 'money he')} size={66} color="#ff8a7a" /></>}
      {!tot && <Kin x={960} y={150} txt="nothing over $60!" t={W('y03', 'Nothing')} size={84} color={SUN} />}</>}>
    <BG a="#2a1a33" b="#0d0b12" /><Motes n={26} color={SUN} o={0.2} /><Floor y={930} c="#151319" />
    {MONT.map(([k, full, q], i) => { const p = pop(s, ts[i]); if (p <= 0) return null; const x = 400 + i * 280, y = 440 + (i % 2) * 70;
      return <g key={i} transform={`translate(${x},${y + Math.sin(s * 2 + i) * 6}) scale(${p})`}><Item k={k} x={0} y={0} s={1} />
        <g transform="translate(0,110)"><PriceTag x={0} y={0} txt={`$${full}`} s={0.7} strike={prog(s, ts[i] + 0.5, 0.3)} /></g>
        {s > ts[i] + 0.6 && <g transform={`translate(0,${220}) scale(${pop(s, ts[i] + 0.6)})`}><rect x={-80} y={-34} width={160} height={68} rx={34} fill={TAGC[i % 4]} stroke={INK} strokeWidth={4} />{Tx(0, 14, `4 × $${q}`, 36, INK)}</g>}</g>; })}
    <FoursT x={1600} y={940} s={0.62} gap={90} mood={tot ? 'sly' : 'cheer'} t={T('q04') - 0.3} />
    <Hero x={240} y={940} s={0.85} mood={s > T('f18') ? 'worried' : s > T('y03') ? 'happy' : 'smile'} pose={btw(s, 'y03', 'f18') ? 'up' : 'phone'} lookX={1} amt={spring(s, [T('y03')], 18, 6)} sweat={s > W('f18', 'money he')} />
  </Stage>; };

// ===== 7. STACKING =====
const APPS = ['#ff8fb8', '#7fd8f0', '#ffd34d', '#b4e86a', '#c8a0ff'];
export const Stack: React.FC = () => { const {s} = useSec(); const apps = s >= T('f21'); const friends = s >= T('f21b');
  const wob = Math.sin(s * 2.4) * 3;
  return <Stage cam={friends ? [[T('f21b'), 960, 560, 1.05], [T2('f21b'), 960, 540, 1.0]] : apps ? [[T('f21'), 960, 540, 1.0], [T('q05'), 1000, 620, 1.1]] : [[T('f19'), 960, 560, 1.1], [T('f20'), 960, 540, 1.0]]}
    over={<>{!apps && <><Kin x={960} y={110} txt="STACKING = many plans at once" t={W('f19', 'Stacking')} size={72} color="#fff" t2={T('f20')} />
        <Kin x={960} y={110} txt="≈ 6 in 10 had more than one at once" t={W('f20', 'six in ten')} size={66} color={SUN} t2={W('f20', 'third')} />
        <Kin x={960} y={110} txt="≈ 1 in 3 used different apps" t={W('f20', 'third')} size={72} color={PINK} /></>}
      {apps && !friends && <Kin x={960} y={110} txt="for years: not on credit reports" t={W('f21', 'credit reports')} size={66} color="#ff8a7a" />}
      {friends && <Kin x={960} y={110} txt="five lenders. nobody knows about the others." t={W('f21b', 'none of them')} size={60} color="#fff" />}</>}>
    <BG a="#1d1a2c" b="#0c0b10" /><Motes n={18} color={PINK} o={0.16} /><Floor y={930} c="#151419" />
    {!apps && <><g transform={`translate(1240,920) rotate(${wob * prog(s, T('f20'), 1)})`}>{MONT.map(([k, , q], i) => { const p = pop(s, T('f19') + 0.3 + i * 0.35);
        return p > 0 ? <g key={i} transform={`translate(${Math.sin(i * 1.7) * 30},${-80 - i * 130}) scale(${p})`}><rect x={-170} y={-60} width={340} height={120} rx={18} fill={TAGC[i % 4]} stroke={INK} strokeWidth={5} /><Item k={k} x={-100} y={0} s={0.5} />{Tx(60, 18, `$${q}`, 56, INK)}</g> : null; })}</g>
      <g transform="translate(540,600)">{Array.from({length: 10}, (_, i) => { const on = i < 6; const p = prog(s, W('f20', 'six in ten') + i * 0.08, 0.3);
        return p > 0 ? <g key={i} transform={`translate(${(i % 5) * 110 - 220},${Math.floor(i / 5) * 160}) scale(${p * 0.38})`}><Egg x={0} y={0} look="friend" mood={on ? 'worried' : 'neutral'} /><g transform="translate(0,-330)">{on && Tx(0, 0, '2+', 110, SUN)}</g></g> : null; })}</g>
      <Hero x={1640} y={930} s={0.8} mood="worried" lookX={-1} /></>}
    {apps && !friends && <>{APPS.map((c, i) => { const x = 420 + i * 270; const p = pop(s, T('f21') + i * 0.18);
        return <g key={i} transform={`translate(${x},460) scale(${p})`}><rect x={-90} y={-160} width={180} height={320} rx={26} fill="#141418" stroke={INK} strokeWidth={6} /><rect x={-76} y={-144} width={152} height={288} rx={12} fill={c} />
          <circle cx={0} cy={-40} r={44} fill="#fff" stroke={INK} strokeWidth={4} /><rect x={-60} y={-60} width={120} height={36} rx={10} fill={INK} />{Tx(0, 70, 'APP ' + (i + 1), 36, INK)}{Tx(0, 120, '?', 50, INK)}</g>; })}
      <FoursT x={960} y={930} s={0.7} gap={170} mood="sly" t={T('q05') - 0.3} o={prog(s, T('q05') - 0.4, 0.3)} /></>}
    {friends && <>{[0, 1, 2, 3, 4].map((i) => { const x = 360 + i * 300; const p = pop(s, T('f21b') + i * 0.15);
        return <g key={i} transform={`translate(${x},900) scale(${p})`}><Egg x={0} y={0} s={0.7} look="friend" mood="smile" pose="hold" lookX={i % 2 ? 1 : -1} prop={<Coin x={0} y={0} r={20} />} /></g>; })}
      <Hero x={960} y={940} s={0.55} mood="worried" lookY={-0.4} sweat /></>}
  </Stage>; };

// ===== 8. FRIDAY =====
export const Friday: React.FC = () => { const {s} = useSec(); const door = s >= T('q06'); const bank = s >= T('f25');
  const eq = ['$50', '+$40', '+$60', '+$25', '+$30', '= $205'];
  return <Stage cam={bank ? [[T('f25'), 960, 540, 1.0], [T('y04'), 760, 600, 1.15], [T('f26'), 1060, 540, 1.0], [T('y04b'), 760, 600, 1.1], [T('q07'), 1250, 640, 1.12]]
      : door ? [[T('q06'), 1200, 600, 1.1], [T('f24b'), 960, 540, 1.0]] : [[T('f22'), 960, 540, 1.0], [T('f23'), 960, 560, 1.06], [T('f24'), 960, 520, 1.0]]}
    over={<>{!door && <><Kin x={960} y={1000} txt="the part nobody draws on the checkout page" t={W('f22', 'nobody')} size={54} color="#cfcbd6" t2={T('f23')} />
        <Kin x={960} y={1000} txt="all 5 plans → the SAME Friday" t={W('f23', 'same Friday')} size={70} color="#ff8a7a" t2={T('f24')} />
        {eq.map((e, i) => <Kin key={i} x={430 + i * 210} y={1000} txt={e} t={T('f24', 0.08 + i * 0.1)} size={i === 5 ? 80 : 62} color={i === 5 ? '#ff8a7a' : '#fff'} t2={T('q06')} />)}
        <Kin x={960} y={120} txt="every other Friday · 6 weeks" t={W('f24', 'Every other')} size={56} color={SUN} t2={T('q06')} /></>}
      {door && !bank && <><Kin x={600} y={160} txt="checkout: $50" t={W('f24b', 'checkout')} size={80} color={PINK} /><Kin x={1340} y={160} txt="Friday: $205" t={W('f24b', 'Friday showed')} size={80} color="#ff8a7a" /></>}
      {bank && <><Kin x={960} y={110} txt="rent came out too." t={W('f25', 'rent')} size={70} color="#fff" t2={T('f26')} />
        <Kin x={960} y={1010} txt="$10 late fee + $35 bank fee = $45" t={W('f27', 'forty-five')} size={64} color="#ff8a7a" t2={T('q07')} />
        <Kin x={960} y={1010} txt="'not our fault. we just knocked.'" t={W('q07', 'not our')} size={60} color={PINK} /></>}</>}>
    {!door && <><BG a="#2a2219" b="#0e0c0a" /><Motes n={18} color={WARM} o={0.2} /><Floor y={940} c="#1a1612" />
      <Calendar x={960} y={500} s={1.15 * prog(s, T('f22'), 0.5)} hi={s > W('f23', 'same Friday') ? 1 : 0} due="$205" />
      {s > T('f23') && s < T('f24') && [0, 1, 2, 3, 4].map((i) => { const p = prog(s, T('f23') + i * 0.3, 0.8); return <g key={i} transform={`translate(${interpolate(p, [0, 1], [120 + i * 60, 600])},${interpolate(p, [0, 1], [900, 280])}) scale(0.4)`} opacity={1 - prog(s, T('f23') + i * 0.3 + 0.8, 0.2)}><Four x={0} y={0} amt={['$50', '$40', '$60', '$25', '$30'][i]} col={TAGC[i % 4]} i={i} /></g>; })}
      <Hero x={1700} y={940} s={0.8} mood={s > T('f24') ? 'shock' : 'worried'} lookX={-1} amt={spring(s, [T('f24', 0.7)], 18, 6)} /></>}
    {door && !bank && <><Room tone="night" window={false} lamp={1} /><Motes n={14} color={COLD} o={0.2} />
      <g transform="translate(1250,900)"><rect x={-150} y={-560} width={300} height={560} fill="#5a3a2a" stroke={INK} strokeWidth={6} /><rect x={-120} y={-530} width={240} height={220} fill="#4a2e20" stroke={INK} strokeWidth={4} /><circle cx={100} cy={-280} r={12} fill={SUN} />
        <g transform={`translate(${Math.sin(s * 40) * 4 * (Math.sin(s * 3) > 0 ? 1 : 0)},0)`}>{Tx(0, -600, 'KNOCK KNOCK', 50, SUN)}</g></g>
      <FoursT x={1660} y={920} s={0.8} gap={100} amt="$205" mood="cheer" />
      {s > T('f24b') && <><BankPhone x={600} y={560} amt="$50" c={PINK} label="CHECKOUT" s={pop(s, T('f24b'))} /><BankPhone x={1000} y={560} amt="$205" c="#ff8a7a" label="FRIDAY" s={pop(s, W('f24b', 'Friday showed'))} r={4} /></>}
      <Hero x={380} y={920} mood="worried" lookX={1} amt={spring(s, [T('q06')], 18, 6)} /></>}
    {bank && <><Room tone="night" window={false} lamp={1} /><Motes n={14} color={COLD} o={0.2} />
      <BankPhone x={1060} y={480} amt={s > W('f26', 'bounces') ? '$160 ✖' : '$160'} c={s > W('f26', 'bounces') ? '#ff8a7a' : '#f2efe8'} s={1.15 * pop(s, T('f25'))} r={-3} />
      <Stamp x={1060} y={470} txt="PAYMENT FAILED" t={W('f26', 'bounces')} size={56} />
      {[[W('f26', 'ten-dollar'), '$10 LATE FEE', 1480, 380], [W('f26', 'thirty-five'), '$35 BANK FEE', 1500, 600]].map(([t, txt, x, y], i) => { const p = pop(s, t as number);
        return p > 0 ? <g key={i} transform={`translate(${x},${y}) rotate(${i ? 5 : -6}) scale(${p})`}><rect x={-170} y={-50} width={340} height={100} rx={14} fill={DEBT} stroke={INK} strokeWidth={5} />{Tx(0, 18, txt as string, 46, '#2b1010')}</g> : null; })}
      {s > T('q07') - 0.4 && <FoursT x={1560} y={940} s={0.6} gap={90} amt="$205" mood="sly" t={T('q07') - 0.4} />}
      <Hero x={460} y={930} mood={s > W('f26', 'bounces') ? 'shock' : 'worried'} pose={btw(s, 'y04', 'f26') ? 'shrug' : btw(s, 'y04b', 'q07') ? 'up' : 'phone'} lookX={1} sweat={s > T('f26')} amt={spring(s, [T('y04'), W('f26', 'bounces'), T('y04b')], 18, 6)} /></>}
  </Stage>; };

// ===== 9. LATE =====
export const Late: React.FC = () => { const {s} = useSec(); const rep = s >= T('f30');
  const b34 = prog(s, W('f28', 'thirty-four'), 0.8), b47 = prog(s, W('f28', 'forty-seven'), 1.0);
  const score = Math.round(interpolate(s, [W('f30', 'Pay late'), W('f30', 'Pay late') + 1.6], [742, 668], clamp));
  return <Stage cam={rep ? [[T('f30'), 1050, 540, 1.0], [W('f30', 'Pay late'), 1250, 560, 1.15], [T('y05'), 860, 600, 1.05]] : [[T('f28'), 960, 540, 1.0], [T('f29'), 960, 560, 1.05]]}
    over={<>{!rep && <><Kin x={960} y={110} txt="paid late at least once · past year" t={W('f28', 'survey')} size={60} color="#fff" t2={T('f29')} />
        <Kin x={960} y={110} txt="no late fee ≠ no cost" t={W('f29', 'still cost')} size={76} color={SUN} /></>}
      {rep && <><Kin x={960} y={110} txt="some loans now reported · newer scores count them" t={W('f30', 'reported')} size={52} color="#fff" t2={W('f30', 'Pay late')} />
        <Kin x={960} y={110} txt="pay late → it can follow you" t={W('f30', 'Pay late')} size={72} color="#ff8a7a" /></>}</>}>
    <BG a="#2a1618" b="#0e0a0b" /><Motes n={18} color={DEBT} o={0.16} /><Floor y={930} c="#181314" />
    {!rep && <><Board x={420} y={240} w={1080} h={600} c="#1e1719" />
      {[[34, '2024', b34, '#8a8496'], [47, '2026', b47, DEBT]].map(([v, y, p, c], i) => { const h = (v as number) * 9 * (p as number);
        return <g key={i}><rect x={640 + i * 380} y={780 - h} width={240} height={h} rx={12} fill={c as string} stroke={INK} strokeWidth={5} />{Tx(760 + i * 380, 830, y as string, 40, '#cfcbd6')}
          {(p as number) > 0.05 && Tx(760 + i * 380, 760 - h, `${Math.round((v as number) * (p as number))}%`, 70, '#fff')}</g>; })}
      {s > T('f29') && [['late fee?', 'maybe'], ['bank fee?', 'maybe'], ['credit?', 'maybe']].map(([a], i) => { const p = pop(s, T('f29') + 0.4 + i * 0.7); return p > 0 ? <g key={i} transform={`translate(${1640},${360 + i * 150}) scale(${p})`}><rect x={-150} y={-46} width={300} height={92} rx={46} fill="#2e2226" stroke={DEBT} strokeWidth={4} />{Tx(0, 16, a, 44, '#ffb0a6')}</g> : null; })}
      <Hero x={240} y={940} s={0.85} mood="worried" lookX={1} /></>}
    {rep && <><g transform="translate(1250,520) rotate(-2)"><rect x={-300} y={-330} width={600} height={660} fill="#f6f3ea" stroke={INK} strokeWidth={6} />{Tx(0, -260, 'CREDIT REPORT', 48, INK)}
        {['Credit card ........ OK', 'Phone bill .......... OK', 'Pay-in-4 loan ..... LATE'].map((l, i) => <g key={i} opacity={i < 2 || s > W('f30', 'reported') ? 1 : 0}>{Tx(-250, -160 + i * 70, l, 36, i === 2 ? '#c83a2a' : '#3a3a44', 'start')}</g>)}
        <path d="M-160,220 A160,160 0 0 1 160,220" stroke="#d6cfc2" strokeWidth={30} fill="none" /><path d="M-160,220 A160,160 0 0 1 160,220" stroke={score < 700 ? DEBT : PAY} strokeWidth={30} fill="none" strokeDasharray={`${(score - 300) / 550 * 503} 600`} />
        {Tx(0, 210, `${score}`, 80, INK)}</g>
      <Hero x={500} y={930} mood={s > T('y05') ? 'shock' : 'worried'} pose={s > T('y05') ? 'up' : 'down'} lookX={1} amt={spring(s, [T('y05')], 18, 6)} /></>}
  </Stage>; };

// ===== 10. GROCERIES =====
export const Groc: React.FC = () => { const {s} = useSec(); const roll = s * 40;
  return <Stage cam={[[T('f31'), 960, 560, 1.05], [T('f32'), 960, 540, 1.0], [T('f33'), 1000, 560, 1.05], [T('q08'), 1250, 640, 1.15]]}
    over={<><rect x={0} y={40} width={1920} height={110} fill="#1a1410" opacity={0.6} /><Kin x={960} y={110} txt="look what people split now" t={W('f31', 'Look')} size={66} color="#fff" t2={T('f32')} />
      <Kin x={960} y={110} txt="≈ 1 in 4 used it for GROCERIES" t={W('f32', 'one in four')} size={76} color={SUN} t2={T('f33')} />
      <Kin x={960} y={110} txt="this week's food · next month's money" t={W('f33', 'paying for')} size={66} color="#ff8a7a" /></>}>
    <BG a="#e9e3d2" b="#cfc6b0" /><Floor y={900} c="#a89a80" />
    {[200, 420, 640].map((y, r) => <g key={r}><rect x={-600} y={y} width={3120} height={16} fill="#7a6a50" />{Array.from({length: 22}, (_, i) => { const x = -560 + i * 140 - (roll % 140);
      return <rect key={i} x={x} y={y - 90} width={110} height={90} rx={8} fill={['#e86a4a', '#5aa0d0', '#ffd34d', '#5fd08a', '#c87ad0'][(i + r * 2 + Math.floor(roll / 140)) % 5]} stroke={INK} strokeWidth={3} />; })}</g>)}
    {s > T('f33') && <g transform="translate(1300,330)" opacity={prog(s, T('f33'), 0.4)}><rect x={-260} y={-110} width={520} height={220} rx={16} fill="#f6f3ea" stroke={INK} strokeWidth={5} />{Tx(-130, -50, 'THIS WEEK', 34, '#7a7468')}{Tx(130, -50, 'NEXT MONTH', 34, '#7a7468')}
      <Item k="grocery" x={-130} y={50} s={0.6} /><g transform="translate(130,40)"><Coin x={0} y={0} r={34} /></g><path d={`M80,60 Q0,110 -70,60`} stroke={DEBT} strokeWidth={6} fill="none" markerEnd="" /><path d="M-70,60 l18,-4 l-6,16" fill={DEBT} />
      {s > W('f33', 'needs food') && <g transform={`translate(190,-10) scale(${pop(s, W('f33', 'needs food'))})`}>{Tx(0, 0, '+ food?', 34, '#c83a2a')}</g>}</g>}
    <g transform={`translate(${720},${900})`}><path d="M-160,-200 L160,-200 L130,-40 L-130,-40 Z" fill="#c8ccd8" stroke={INK} strokeWidth={6} />{Array.from({length: 5}, (_, i) => <path key={i} d={`M${-130 + i * 65},-190 L${-110 + i * 55},-50`} stroke="#8a8ea0" strokeWidth={4} />)}
      <path d="M160,-200 L220,-260" stroke={INK} strokeWidth={8} /><circle cx={-110} cy={-14} r={22} fill="#3a3946" stroke={INK} strokeWidth={4} /><circle cx={110} cy={-14} r={22} fill="#3a3946" stroke={INK} strokeWidth={4} />
      <Item k="grocery" x={-40} y={-250} s={0.8} /><path d="M40,-260 Q90,-320 130,-280" stroke="#ffd34d" strokeWidth={24} fill="none" strokeLinecap="round" />
      {s > W('f32', 'groceries') && <g transform={`translate(0,-420) scale(${pop(s, W('f32', 'groceries'))})`}><rect x={-120} y={-40} width={240} height={80} rx={40} fill={PINK} stroke={INK} strokeWidth={4} />{Tx(0, 16, '4 × $25', 42, INK)}</g>}</g>
    <Hero x={420} y={920} mood={s > T('f33') ? 'worried' : 'neutral'} pose="hold" lookX={1} />
    {s > T('q08') - 0.4 && <g><FoursT x={1420} y={900} s={0.7} gap={110} t={T('q08') - 0.4} mood="cheer" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1255 + i * 110},${760 - Math.abs(Math.sin(s * 5 + i * 1.3)) * 10} q26,-40 56,-10`} stroke="#ffd34d" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>}
  </Stage>; };

// ===== 11. LATER (pay monthly) =====
const lap = () => { const r = 0.3 / 12, n = 12, p = 1200 * r / (1 - Math.pow(1 + r, -n)); return {p, tot: p * n}; };
export const Monthly: React.FC = () => { const {s} = useSec(); const L = lap(); const two = s >= T('f35b');
  return <Stage cam={two ? [[T('f35b'), 960, 540, 1.0], [T('y06'), 760, 600, 1.12]] : [[T('f34'), 960, 560, 1.05], [T('f35'), 1100, 540, 1.05], [W('f35', 'Two hundred'), 1150, 560, 1.15]]}
    over={<>{!two && <><Kin x={960} y={110} txt="PAY MONTHLY = often a loan · up to ~36%/yr" t={W('f34', 'loans with')} size={58} color={SUN} t2={T('f35')} />
        <Kin x={960} y={110} txt={`$1,200 · 30% · 12 months ≈ $${L.p.toFixed(0)}/mo`} t={W('f35', 'twelve-hundred')} size={62} color="#fff" t2={W('f35', 'Total')} />
        <Kin x={960} y={110} txt={`total ≈ $${Math.round(L.tot).toLocaleString('en-US')} · ≈ $${Math.round(L.tot - 1200)} interest`} t={W('f35', 'Total')} size={62} color="#ff8a7a" /></>}
      {two && <Kin x={960} y={1010} txt="same button. very different deal." t={W('f35b', 'Same button')} size={68} color={SUN} />}</>}>
    <BG a="#1a2230" b="#0b0c10" /><Motes n={18} color={COLD} o={0.18} /><Floor y={930} c="#15161b" />
    {!two && <><g transform={`translate(560,520) scale(${pop(s, W('f34', 'laptop'))})`}><Item k="laptop" x={0} y={0} s={1.6} /></g>
      <g transform={`translate(560,820) scale(${pop(s, W('f34', 'couch'))})`}><Couch x={0} y={0} s={0.5} /></g>
      <g transform={`translate(1400,${560})`}><Board x={-260} y={-260} w={520} h={560} c="#141a22" />
        {Array.from({length: 12}, (_, i) => { const p = prog(s, W('f35', 'hundred seventeen') + i * 0.12, 0.3); return <g key={i} opacity={p}><rect x={-220 + (i % 4) * 110} y={-210 + Math.floor(i / 4) * 110} width={96} height={90} rx={10} fill={i * 117 > 1200 - 117 ? DEBT : '#3a4a66'} stroke={INK} strokeWidth={3} />{Tx(-172 + (i % 4) * 110, -152 + Math.floor(i / 4) * 110, '$117', 26, '#fff')}</g>; })}
        {s > W('f35', 'Two hundred') && <g transform={`translate(0,200) scale(${pop(s, W('f35', 'Two hundred'))})`}>{Tx(0, 0, '≈ $204 hiding', 50, '#ff8a7a')}{Tx(0, 50, 'behind "later"', 40, '#cfcbd6')}</g>}</g>
      <Hero x={180} y={940} s={0.8} mood={s > W('f35', 'Total') ? 'shock' : 'neutral'} lookX={1} /></>}
    {two && <>{[['PAY IN 4', 'usually 0%', PINK, PAY], ['PAY MONTHLY', 'often a real loan', '#7fa8e8', DEBT]].map(([a, b, c, c2], i) => { const p = pop(s, T('f35b') + 0.6 + i * 1.2);
        return p > 0 ? <g key={i} transform={`translate(${660 + i * 600},440) scale(${p})`}><rect x={-250} y={-80} width={500} height={160} rx={80} fill={c as string} stroke={INK} strokeWidth={6} />{Tx(0, 22, a as string, 64, INK)}
          <g transform="translate(0,150)"><rect x={-220} y={-40} width={440} height={80} rx={14} fill="#1e2430" stroke={c2 as string} strokeWidth={4} />{Tx(0, 16, b as string, 44, c2 as string)}</g></g> : null; })}
      <Hero x={960} y={940} s={0.9} mood={s > T('y06') ? 'tired' : 'neutral'} pose={s > T('y06') ? 'shrug' : 'chin'} amt={spring(s, [T('y06')], 18, 6)} /></>}
  </Stage>; };

// ===== 12. MO =====
export const MoSc: React.FC = () => { const {s} = useSec(); const tm = useTalk('mo'); const inside = s >= T('o01') - 0.3;
  return <Stage cam={inside ? [[T('o01') - 0.3, 960, 560, 1.05], [T('y07'), 760, 600, 1.15], [T('o02'), 1150, 560, 1.12], [T('y07b'), 760, 600, 1.12], [T('o02b'), 1200, 560, 1.12], [T('f37'), 960, 540, 1.0], [T('o03'), 1250, 560, 1.15], [T('q09'), 1000, 620, 1.05], [T('f38'), 960, 540, 1.0]]
      : [[T('f36'), 900, 520, 1.0], [W('f36', 'Layaway'), 760, 600, 1.3]]}
    over={<>{!inside && <Kin x={960} y={1010} txt="Mo · shoe repair since 1979" t={W('f36', 'This is Mo')} size={64} color="#fff" />}
      {inside && <><Kin x={960} y={1000} txt="pay first. take it home after." t={W('o01', 'pay a little')} size={58} color="#fff3d6" t2={T('y07')} />
        <Kin x={960} y={1000} txt="waiting is cheap. fees are not." t={W('o02b', 'Waiting')} size={62} color="#fff3d6" t2={T('f37')} />
        <Kin x={960} y={1000} txt="who's holding the shoes... and who's holding you" t={W('f37', 'who')} size={54} color="#fff3d6" t2={T('o03')} />
        <Kin x={960} y={130} txt="can't pay it once? can't pay it four times." t={W('o03', "can't pay")} size={64} color="#b02a1a" t2={T('f38')} />
        <Kin x={960} y={130} txt="the tool isn't evil. it just shouldn't decide what you can afford." t={W('f38', 'problem')} size={46} color="#6a3a12" /></>}</>}>
    {!inside && <><Street tone="day" scroll={0} /><Shopfront x={900} y={880} /><Hero x={1560} y={900} walk={s < T('f36') + 3 ? s * 8 : 0} mood="neutral" lookX={-1} /></>}
    {inside && <><BG a="#f0dcb0" b="#d8c090" /><Floor y={900} c="#8a6a4a" /><Motes n={18} color={WARM} o={0.3} />
      <Shelf x={1300} y={640} /><rect x={900} y={700} width={720} height={40} rx={8} fill="#7a5a3a" stroke={INK} strokeWidth={5} /><rect x={920} y={740} width={680} height={160} fill="#5a4230" stroke={INK} strokeWidth={5} />
      <g transform="translate(1180,700)"><rect x={-90} y={-60} width={180} height={60} fill="#5a7ad0" stroke={INK} strokeWidth={4} /><rect x={-40} y={-50} width={80} height={36} rx={4} fill="#f6f3ea" /><text x={0} y={-24} textAnchor="middle" fontFamily={HAND} fontSize={22} fill={INK}>PAID 1/4</text></g>
      <MoT x={1460} y={880} pose={s > T('o03') && s < T('q09') ? 'point' : tm > 0.3 && Math.sin(s * 2) > 0.3 ? 'shrug' : 'down'} lookX={-1} mood={s > T('q09') ? 'neutral' : 'smile'} />
      {s > T('q09') - 0.4 && <FoursT x={1080} y={690} s={0.5} gap={80} t={T('q09') - 0.4} mood="cheer" />}
      <Hero x={560} y={900} mood={s > T('f37') ? 'smile' : btw(s, 'y07', 'o02') ? 'worried' : 'neutral'} pose={btw(s, 'y07', 'o02') ? 'shrug' : btw(s, 'y07b', 'o02b') ? 'chin' : 'down'} lookX={1} amt={spring(s, [T('y07'), T('y07b')], 18, 6)} /></>}
  </Stage>; };

// ===== 13. SPLIT OR SKIP? =====
const QS: [string, string][] = [['f40', 'Could I pay it all TODAY?'], ['f41', 'Is this my ONLY plan?'], ['f42', 'Will I want it in 6 WEEKS?']];
export const Quiz: React.FC = () => { const {s} = useSec(); const play = s >= T('y08');
  const cur = QS.reduce((a, [k], i) => s >= T(k) ? i : a, -1);
  return <Stage cam={play ? [[T('y08'), 960, 540, 1.0], [T('y09'), 1000, 540, 1.02], [T('o04'), 1200, 600, 1.1]] : [[T('f39'), 960, 520, 1.0], [T('f42b'), 960, 560, 1.06]]}
    over={<>{!play && <Kin x={960} y={110} txt="SPLIT IT or SKIP IT?" t={W('f39', 'Split it')} size={96} color={SUN} />}
      {!play && <Kin x={960} y={1010} txt="one NO → close the tab. go for a walk." t={W('f42b', 'one no')} size={62} color="#fff" />}
      {play && <Kin x={960} y={110} txt="three questions + a calendar" t={W('o04', 'three')} size={74} color="#9fe8b4" />}</>}>
    <BG a="#2a1a40" b="#0e0b14" /><Motes n={26} color={SUN} o={0.2} /><Floor y={940} c="#16131c" />
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={-200 + i * 210} cy={40} r={10} fill={(i + Math.floor(s * 4)) % 2 ? SUN : PINK} opacity={0.8} />)}
    {!play && QS.map(([k, q], i) => { const p = pop(s, T(k)); if (p <= 0) return null; const on = i === cur;
      return <g key={k} transform={`translate(960,${260 + i * 180}) scale(${p * (on ? 1.05 : 0.95)})`}><rect x={-560} y={-64} width={1120} height={128} rx={64} fill={on ? '#3a2a5a' : '#241c34'} stroke={on ? SUN : '#4a3e60'} strokeWidth={6} />
        <circle cx={-480} cy={0} r={44} fill={on ? SUN : '#4a3e60'} stroke={INK} strokeWidth={4} />{Tx(-480, 16, `${i + 1}`, 52, INK)}{Tx(40, 20, q, 58, on ? '#fff' : '#a49cb8')}</g>; })}
    {play && [['shoes', 'SPLIT IT', PAY, T('y08')], ['ticket', 'SKIP IT', DEBT, W('y09', 'Skip it')], ['grocery', 'SKIP IT', DEBT, W('y09', 'Definitely')]].map(([k, st, c, t], i) => { const p = pop(s, (t as number) - 0.6);
      return p > 0 ? <g key={i} transform={`translate(${520 + i * 440},480) scale(${p})`}><rect x={-180} y={-200} width={360} height={400} rx={24} fill="#f6f3ea" stroke={INK} strokeWidth={6} /><Item k={k as any} x={0} y={-30} s={1.2} />
        <Stamp x={0} y={120} txt={st as string} t={t as number} c={c as string} size={52} /></g> : null; })}
    {!play && <Hero x={240} y={950} s={0.8} mood="determined" pose={cur >= 0 ? 'chin' : 'down'} lookX={1} />}
    {play && <Hero x={320} y={950} s={0.8} mood="happy" pose={Math.sin(s * 2) > 0 ? 'point' : 'down'} lookX={1} band amt={spring(s, [T('y08'), T('y09')], 18, 6)} />}
    {play && s > T('o04') - 0.5 && <g transform={`translate(1760,950) scale(${pop(s, T('o04') - 0.5)})`}><MoT x={0} y={0} s={0.8} pose="point" lookX={-1} /></g>}
  </Stage>; };

// ===== 14. FIVE MOVES =====
const MOVES: [string, string][] = [['f44', 'only split what you could pay today'], ['f45', 'one plan at a time'], ['f46', 'due dates in your calendar + a buffer'], ['f47', 'turn off the temptation'], ['f48', 'pay in four... to yourself first']];
export const Moves: React.FC = () => { const {s} = useSec(); const cur = MOVES.reduce((a, [k], i) => s >= T(k) ? i : a, -1); const flip = s > T('q10') - 0.4;
  return <Stage cam={[[T('f43'), 960, 540, 1.0], [T('f44'), 900, 540, 1.04], [T('f48'), 960, 560, 1.04], [T('q10'), 1350, 660, 1.15]]}
    over={<Kin x={960} y={110} txt="FIVE MOVES" t={W('f43', 'Five')} size={92} color="#fff" />}>
    <BG a="#132019" b="#0b0c0d" /><Motes n={20} color={PAY} o={0.18} /><Floor y={940} c="#131614" />
    <Board x={120} y={200} w={1180} h={700} c="#16201b" />
    {MOVES.map(([k, txt], i) => { const p = pop(s, T(k)); if (p <= 0) return null; const on = i === cur;
      return <g key={k} transform={`translate(${180},${280 + i * 125}) scale(${p})`}><circle cx={40} cy={20} r={40} fill={on ? PAY : '#2a3a32'} stroke={INK} strokeWidth={4} />{Tx(40, 36, `${i + 1}`, 48, on ? '#0f2b18' : '#9fe8b4')}
        <text x={110} y={40} fontFamily={HAND} fontSize={on ? 56 : 48} fill={on ? '#fff' : '#9aa8a0'}>{txt}</text></g>; })}
    {cur === 2 && <g transform={`translate(1560,460) scale(0.42)`}><Calendar x={0} y={0} hi={1} due="$205" /></g>}
    {cur === 3 && <g transform={`translate(1560,460) rotate(${Math.sin(s * 3) * 6})`}><rect x={-80} y={-140} width={160} height={280} rx={24} fill="#141418" stroke={INK} strokeWidth={6} /><rect x={-66} y={-124} width={132} height={248} rx={10} fill="#2e3a4e" />{Tx(0, 0, 'LOG OUT', 30, '#9fe8b4')}<path d="M-120,-160 L120,160" stroke={DEBT} strokeWidth={12} /></g>}
    {cur === 4 && <Jar x={1560} y={640} s={1.0} lvl={prog(s, T('f48'), 6) * 0.8} label="FOUR TO ME" amt={`$${Math.min(4, Math.floor(prog(s, T('f48'), 6) * 4 + 0.001)) * 50}`} />}
    <Hero x={1520} y={940} s={0.95} mood="determined" pose={Math.sin(s * 1.3) > 0.3 ? 'point' : 'down'} lookX={-1} band />
    {flip && <g transform={`translate(1780,800) rotate(${180 * prog(s, T('q10') - 0.4, 0.5) + Math.sin(s * 6) * 10}) scale(${pop(s, T('q10') - 0.4)})`}><FoursT x={0} y={0} s={0.45} gap={90} mood="shock" /></g>}
  </Stage>; };

// ===== 15. THE JAR =====
export const JarSc: React.FC = () => { const {s} = useSec(); const jar = s >= T('f51');
  const done = Math.min(4, Math.floor(interpolate(s, [T('f49'), W('f50', 'Two weeks'), W('f50', 'jacket'), W('f50', 'Six weeks'), W('f50', 'Every Four')], [0, 1, 2, 3, 4], clamp)));
  const fill = interpolate(s, [W('f51', 'Except'), W('f52', 'eight hundred')], [0, 1], clamp); const amt = Math.round(fill * 4) * 205;
  return <Stage cam={jar ? [[T('f51'), 1000, 560, 1.05], [T('f52'), 1100, 560, 1.1], [T('o05'), 1250, 600, 1.08]] : [[T('f49'), 960, 520, 1.0], [T('f50b'), 900, 560, 1.08], [T('y10'), 900, 600, 1.1]]}
    over={<>{!jar && <><Kin x={960} y={1010} txt="every Friday: pay what you owe. no new plans." t={W('f49', 'Every Friday')} size={56} color="#9fe8b4" t2={T('f50')} />
        <Kin x={960} y={1010} txt="6 weeks later: every Four is gone." t={W('f50', 'Every Four')} size={64} color="#9fe8b4" t2={T('f50b')} />
        <Kin x={960} y={1010} txt="money stops feeling like a surprise." t={W('f50b', 'Money stops')} size={62} color="#fff" /></>}
      {jar && <><Kin x={960} y={110} txt="same $205. every other Friday. into HIS jar." t={W('f51', 'Except')} size={60} color="#9fe8b4" t2={T('f52')} />
        <Kin x={960} y={110} txt="4 Fridays = $820. only this time, it's his." t={W('f52', 'eight hundred')} size={64} color={SUN} /></>}</>}>
    <BG a="#13231a" b="#0b0c0d" /><Motes n={26} color={PAY} o={0.2} /><Floor y={930} c="#131614" />
    {!jar && <><Calendar x={1150} y={480} s={0.95} hi={1} done={done} due="$205" />
      {done < 4 && <Fours x={1150} y={930} s={0.6} gap={110} amt="$205" mood={done >= 2 ? 'sad' : 'shock'} poof={prog(s, W('f50', 'Every Four'), 0.6)} />}
      {s > T('f50b') && <g transform={`translate(1480,560) scale(${pop(s, T('f50b'))})`}><BankPhone x={0} y={0} s={0.7} amt="calm" c="#9fe8b4" label="NO NEW ALERTS" /></g>}
      <Hero x={420} y={930} mood={done >= 4 ? 'happy' : 'determined'} pose={btw(s, 'y10') ? 'hug' : 'down'} lookX={1} band amt={spring(s, [W('f50', 'Every Four'), T('y10')], 18, 6)} /></>}
    {jar && <><Jar x={1150} y={880} s={1.6} lvl={fill * 0.85} label="FRIDAY JAR" amt={`$${amt}`} />
      {Array.from({length: 8}, (_, i) => { const p = ((s - T('f51')) * 0.8 + i / 8) % 1; return fill < 1 ? <Coin key={i} x={1150 + (rnd(i) - 0.5) * 140} y={160 + p * 420} r={18} /> : null; })}
      <Hero x={600} y={930} mood="happy" pose={fill >= 1 ? 'up' : 'hold'} lookX={1} band amt={spring(s, [W('f52', 'eight hundred')], 18, 6)} />
      {s > T('o05') - 0.5 && <g transform={`translate(1650,940) scale(${pop(s, T('o05') - 0.5)})`}><MoT x={0} y={0} s={0.85} pose="point" lookX={-1} /></g>}</>}
  </Stage>; };

// ===== 16. ONCE =====
export const Once: React.FC = () => { const {s} = useSec(); const pay = W('f53', 'pays'); const press = W('f53', 'Once');
  return <Stage cam={[[T('f53'), 960, 560, 1.0], [press, 1100, 580, 1.15], [T('f53b'), 960, 560, 1.02], [T('q11'), 1300, 640, 1.12], [T('y11'), 700, 600, 1.2]]}
    over={<><Kin x={960} y={110} txt="two months later." t={T('f53')} size={66} color="#cfcbd6" t2={pay} />
      <Kin x={960} y={110} txt="$200. ONCE." t={press} size={110} color="#9fe8b4" t2={T('q11')} />
      <Kin x={960} y={1010} txt="nobody knocks on Friday." t={W('f53b', 'nobody')} size={66} color="#fff" t2={T('q11')} />
      <Kin x={960} y={110} txt="'Me. I do that.'" t={T('y11')} size={90} color={SUN} /></>}>
    <Store />
    <g transform={`translate(970,${690 - Math.sin(s * 2) * 4})`}><Sneaker x={0} y={0} s={1.2} col="#ff6a5a" /></g>
    <Checkout x={1300} y={480} s={0.7} r={4} price="$200.00" pressed={0} />
    {s > press && <Stamp x={1300} y={520} txt="PAID IN FULL" t={press + 0.2} c={PAY} r={-6} size={46} />}
    {s > T('q11') - 0.4 && <FoursT x={1620} y={900} s={0.6} gap={90} t={T('q11') - 0.4} mood="shock" />}
    <Hero x={560} y={900} mood={s > T('y11') ? 'happy' : 'smile'} pose={s > press && s < T('q11') ? 'phone' : s > T('y11') ? 'up' : 'down'} lookX={1} band amt={spring(s, [press, T('y11')], 18, 6)} />
  </Stage>; };

// ===== 17. THE POINT =====
export const Plan: React.FC = () => { const {s} = useSec();
  return <Stage cam={[[T('f54'), 960, 560, 1.0], [T('f55'), 960, 540, 1.05]]}
    over={<><Kin x={960} y={140} txt="0% interest is real." t={W('f54', 'Zero')} size={84} color="#9fe8b4" t2={W('f54', 'But four')} />
      <Kin x={960} y={140} txt="4 small payments = 1 big price." t={W('f54', 'But four')} size={84} color={SUN} t2={T('f55')} />
      <Kin x={960} y={140} txt="Pay it once. Or wait." t={T('f55')} size={110} color="#fff" />
      <Kin x={960} y={250} txt="one plan · a calendar · money you already have" t={W('f55', 'One plan')} size={54} color="#9fe8b4" /></>}>
    <Street tone="dusk" scroll={s * 90} /><Motes n={20} color={WARM} o={0.25} />
    <Hero x={900} y={880} mood="happy" walk={s * 9} band lookX={1} prop={<g transform="translate(0,10)"><rect x={-40} y={-30} width={80} height={56} fill="#c84a3a" stroke={INK} strokeWidth={4} /></g>} pose="hold" />
  </Stage>; };
