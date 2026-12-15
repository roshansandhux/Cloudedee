// fin26 "MINIMUM." version B scenes (~10.8 min). Global time from the B voice track; every speaker on screen while talking.
// Premium motion: springy squash & stretch, keyed cameras, kinetic numbers, shrinking Min, ball & chain, self-drawing payoff race.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, Room, Grain, HAND, INK, LED, WARM, COLD, Motes, Squash, spring, rnd, smooth, Kin, Street, Jar,
  Min, Statement, Treadmill, BallChain, Plastic, Split, Couch, Desk, Lamp, Older, Page, MINT, MINT2, GOLD, DEBT, PAY, CANDY, prog, clamp, useSec, interpolate} from './kit';
import {T, T2, W, useTalk} from './kitB';

type K = [number, number, number, number];
const useCam = (keys: K[]) => { const {s} = useSec(); const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  return `translate(960,540) scale(${g(3)}) translate(${-g(1) - Math.sin(s * 0.6) * 5},${-g(2) - Math.cos(s * 0.45) * 3})`; };
const Stage: React.FC<{cam: K[]; children: React.ReactNode; over?: React.ReactNode; bg?: string}> = ({cam, children, over, bg = '#0b0a0d'}) => { const tr = useCam(cam);
  return <AbsoluteFill style={{background: bg}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={tr}>{children}</g>{over}</svg><Grain /></AbsoluteFill>; };
const btw = (s: number, a: string, b?: string) => s >= T(a) && (b ? s < T(b) : true);
const BG: React.FC<{a: string; b: string}> = ({a, b}) => <><defs><linearGradient id={`g${a}${b}`.replace(/#/g, '')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
  <rect x={-600} y={-500} width={3120} height={2080} fill={`url(#g${a}${b})`.replace(/#(?=[0-9a-f])/gi, '')} /></>;
const Floor: React.FC<{y?: number; c?: string}> = ({y = 900, c = '#16151b'}) => <rect x={-600} y={y} width={3120} height={800} fill={c} />;
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const Tx = (x: number, y: number, txt: string, size: number, fill: string, anchor: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} textAnchor={anchor} fontFamily={HAND} fontSize={size} fill={fill}>{txt}</text>;
const pop = (s: number, t: number) => prog(s, t, 0.3) * (1 + spring(s, [t], 18, 6) * 0.12);
/** Dot: retired bank teller (old bean + green visor, pearls, name tag) */
const Dot: React.FC<{x: number; y: number; talk: number; pose?: string; mood?: any; s?: number; lookX?: number}> = ({x, y, talk, pose = 'down', mood = 'smile', s = 1, lookX = -1}) => <g>
  <Egg x={x} y={y} s={s} look="old" talk={talk} pose={pose} mood={mood} lookX={lookX} />
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-58,-270 Q0,-292 58,-270 L58,-256 Q0,-276 -58,-256 Z" fill="#3fae6a" stroke={INK} strokeWidth={4} /><path d="M-50,-258 Q0,-250 50,-258 L64,-226 Q0,-214 -64,-226 Z" fill="#3fae6a" opacity={0.55} stroke={INK} strokeWidth={3} />
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={-40 + i * 10} cy={-150 + Math.sin((i / 8) * Math.PI) * 18} r={5} fill="#f4f1e8" stroke={INK} strokeWidth={1.5} />)}
    <rect x={14} y={-118} width={46} height={26} rx={4} fill="#f4f1e8" stroke={INK} strokeWidth={2.5} />{Tx(37, -99, 'DOT', 18, INK)}</g></g>;
/** hero (bean) with optional green headband */
const Hero: React.FC<{x: number; y: number; s?: number; mood?: any; pose?: string; lookX?: number; lookY?: number; walk?: number; sweat?: boolean; band?: boolean; amt?: number; prop?: React.ReactNode; older?: number}> =
  ({x, y, s = 1, mood = 'neutral', pose = 'down', lookX = 0, lookY = 0, walk = 0, sweat, band, amt = 0, prop, older = 0}) => { const t = useTalk('you');
    return <Squash x={x} y={y} amt={amt}><Egg x={x} y={y} s={s} talk={t} mood={mood} pose={pose} lookX={lookX} lookY={lookY} walk={walk} sweat={sweat} band={band ? '#3fbf6a' : undefined} prop={prop} /><Older x={x} y={y} s={s} o={older} /></Squash>; };
const MinT: React.FC<React.ComponentProps<typeof Min>> = (p) => { const t = useTalk('min'); return <Min {...p} talk={t} />; };
const Board: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#1c1b22'}) => <rect x={x} y={y} width={w} height={h} rx={22} fill={c} stroke={INK} strokeWidth={6} />;

// ===== 1. COLD OPEN =====
export const Open: React.FC = () => { const {s} = useSec(); const room = s >= T('f03');
  return <Stage cam={room ? [[T('f03'), 960, 560, 1.0], [T('m01'), 1180, 600, 1.3], [T('f04'), 900, 560, 1.05], [T('f05'), 960, 540, 1.12]] : [[0, 960, 540, 1.0], [T('f02'), 960, 560, 1.08], [T2('f02'), 960, 540, 1.15]]}
    over={<>{!room && <><Kin x={960} y={300} txt="$1.29 TRILLION" t={W('f01', 'One')} size={150} color="#ff8a7a" t2={T('f02')} />
        <Kin x={960} y={400} txt="on American credit cards" t={W('f01', 'Americans')} size={60} color="#cfcbd6" t2={T('f02')} />
        <Kin x={960} y={520} txt="A NEW RECORD." t={W('f01', 'record')} size={84} color="#fff" t2={T('f02')} rot={-4} />
        <Kin x={960} y={200} txt="not a scary bank." t={W('f02', 'scary')} size={66} color="#cfcbd6" />
        <Kin x={960} y={980} txt="minimum." t={W('f02', 'says')} size={110} color={MINT} /></>}
      {room && <><Kin x={1220} y={170} txt="$5,000" t={W('f03', 'five thousand')} size={110} color="#ff8a7a" t2={T('f04')} />
        <Kin x={960} y={150} txt="responsible... right?" t={W('f04', 'responsible')} size={72} color="#fff" t2={T('f05')} />
        <Kin x={960} y={150} txt="almost 20 years?" t={W('f05', 'twenty')} size={96} color="#ff8a7a" /></>}</>}>
    {!room && <><rect x={-400} y={-400} width={2720} height={1880} fill="#111015" /><Motes n={24} color={GOLD} o={0.2} />
      {Array.from({length: 14}, (_, i) => { const p = ((s * 0.22 + rnd(i)) % 1); return <Plastic key={i} x={100 + rnd(i + 7) * 1720} y={-200 + p * 1500} s={0.45 + rnd(i + 2) * 0.3} r={p * 300 * (rnd(i + 4) - 0.5)} col={['#2a3a6a', '#8a2a3a', '#c8a23a', '#3a6a5a'][i % 4]} name="CARD" />; })}
      <rect x={-400} y={-400} width={2720} height={1880} fill="#000" opacity={0.45} />
      {s > W('f02', 'tiny') && <g transform={`translate(960,${780}) scale(${pop(s, W('f02', 'tiny'))})`}><Min x={0} y={0} s={1.3} mood="sweet" /></g>}</>}
    {room && <><Room tone="night" window={false} lamp={1} /><Motes n={20} color={WARM} o={0.22} /><Desk x={1050} y={760} w={900} /><Lamp x={1420} y={752} />
      <Statement x={1150} y={560} s={0.5} r={-4} box={0} />
      {s > T('m01') - 0.5 && <g transform={`translate(1250,${748}) scale(${pop(s, T('m01') - 0.4)})`}><MinT x={0} y={0} s={0.7} mood="sweet" /></g>}
      <Hero x={640} y={900} mood={s > T('f05') ? 'worried' : s > T('f03', 0.6) ? 'smile' : 'neutral'} pose={s > T('f04') && s < T('f05') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('m01'), T('f05')], 18, 6)} /></>}
  </Stage>; };

// ===== 2 / 17. FINN on stage =====
const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn'); const a = outro ? T('f62') : T('f06');
  return <Stage cam={outro ? [[a, 960, 600, 1.05], [T2('f62'), 960, 580, 1.0]] : [[a, 960, 600, 1.12], [T('f07'), 1080, 580, 1.0]]}>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#0b0a0d" /><Motes n={26} color={MINT} o={0.22} />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} /><ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Squash x={960} y={950} amt={spring(s, [a + 0.1, outro ? T('f62', 0.5) : T('f07')], 18, 6)}><Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? 'happy' : 'smile'} pose={s < a + 1.6 ? 'wave' : !outro && s > W('f07', 'Meet') ? 'point' : 'down'} lookX={!outro && s > T('f07') ? 1 : 0} /></Squash>
    {!outro && s > W('f07', 'Meet') - 0.3 && <g transform={`translate(1500,860) scale(${pop(s, W('f07', 'Meet') - 0.3)})`}><Min x={0} y={0} s={0.9} mood={s > W('f07', 'expensive') ? 'smug' : 'sweet'} /></g>}
    {!outro && <><Kin x={1500} y={330} txt="Min." t={W('f07', 'Meet')} size={96} color={MINT} />
      <Kin x={1500} y={420} txt="polite. small." t={W('f07', 'polite')} size={52} color="#cfcbd6" /><Kin x={1500} y={490} txt="most expensive thing on the page." t={W('f07', 'expensive')} size={40} color="#ff8a7a" /></>}
    {outro && s > T('f62', 0.25) && <g transform={`translate(1500,330) scale(${0.8 + 0.2 * prog(s, T('f62', 0.25), 0.3) + spring(s, [T('f62', 0.25)], 20, 7) * 0.08})`} opacity={prog(s, T('f62', 0.25), 0.3)}>
      <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} />{Tx(0, 22, 'SUBSCRIBE', 64, '#fff')}</g>}
    {outro && <><Kin x={960} y={230} txt="...for how many years?" t={W('f62', 'ask it')} size={76} color={MINT} />
      {s > W('f62', 'tiny button') && <g transform={`translate(420,900) scale(${pop(s, W('f62', 'tiny button'))})`}><Min x={0} y={0} s={0.55} mood={s > W('f62', 'ask it') ? 'nervous' : 'sweet'} /></g>}</>}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ===== 3. THE CARD =====
const ICONS: [string, number, number][] = [['couch', 1200, 640], ['laptop', 900, 820], ['flight', 1350, 990], ['dentist', 600, 640], ['takeout', 250, 820]];
export const CardSc: React.FC = () => { const {s} = useSec(); const stmt = s >= T('f10');
  const steps = ICONS.map(([w]) => W('f09', w)); let bal = 0; ICONS.forEach(([, , v], i) => { bal += v * prog(s, steps[i] + 0.3, 0.5); }); bal = Math.min(5000, Math.round(bal + (s > T('f10') ? 5000 - 4300 : 0) * prog(s, T('f10'), 0.6)));
  return <Stage cam={stmt ? [[T('f10'), 1080, 560, 1.0], [W('f10', 'Interest'), 1250, 520, 1.25], [T('m02'), 1250, 600, 1.1]] : [[T('f08'), 900, 560, 1.1], [T('f09'), 960, 540, 1.0], [T('y01'), 700, 600, 1.15], [T2('y01'), 960, 540, 1.0]]}
    over={<>{!stmt && <>{Tx(960, 90, 'BALANCE', 40, '#cfcbd6')}<text x={960} y={180} textAnchor="middle" fontFamily={HAND} fontSize={96} fill={bal > 3000 ? '#ff8a7a' : '#f2efe8'} stroke={INK} strokeWidth={10} paintOrder="stroke">${bal.toLocaleString('en-US')}</text></>}
      {!stmt && <Kin x={960} y={1010} txt="no one big crazy purchase." t={W('f08', 'Usually')} size={54} color="#cfcbd6" t2={T('f09')} />}
      {stmt && <><Kin x={1250} y={160} txt="~22% interest" t={W('f10', 'Interest')} size={84} color="#ff8a7a" t2={T('m02')} /><Kin x={1250} y={160} txt="look at me. I'm tiny!" t={T('m02', 0.3)} size={70} color={MINT} /></>}</>}>
    <Room tone="warm" window={false} lamp={1} /><Motes n={20} color={WARM} o={0.22} />
    {!stmt && <>{ICONS.map(([k, v], i) => { const t = steps[i]; const p = pop(s, t); if (p <= 0) return null; const x = 640 + i * 260, y = 380 + (i % 2) * 80;
        return <g key={k} transform={`translate(${x},${y}) scale(${p * 1.5}) rotate(${Math.sin(s * 2 + i) * 4})`}>
          {k === 'couch' && <Couch x={0} y={60} s={0.38} />}
          {k === 'laptop' && <><rect x={-70} y={-60} width={140} height={90} rx={8} fill="#2b2a31" stroke={INK} strokeWidth={5} /><rect x={-58} y={-50} width={116} height={70} fill="#5a6a8a" /><path d="M-60,-40 L60,10" stroke="#ff6a5a" strokeWidth={5} /><rect x={-90} y={30} width={180} height={16} rx={6} fill="#3a3946" stroke={INK} strokeWidth={4} /></>}
          {k === 'flight' && <path d="M-80,10 L60,-10 Q90,-14 90,0 Q90,14 60,10 L-80,-10 Z M-10,-8 L-40,-60 L-20,-60 L20,-8 M-10,8 L-40,60 L-20,60 L20,8 M-70,-6 L-84,-34 L-74,-34 L-56,-6" fill="#e9eef4" stroke={INK} strokeWidth={4} />}
          {k === 'dentist' && <path d="M-50,-60 Q-70,-60 -62,-20 Q-56,24 -36,70 Q-24,82 -18,46 Q-8,18 0,18 Q8,18 18,46 Q24,82 36,70 Q56,24 62,-20 Q70,-60 50,-60 Q24,-74 0,-56 Q-24,-74 -50,-60 Z" fill="#f4f1e8" stroke={INK} strokeWidth={5} />}
          {k === 'takeout' && <><path d="M-60,-40 L60,-40 L48,60 L-48,60 Z" fill="#f4f1e8" stroke={INK} strokeWidth={5} /><path d="M-30,-40 Q0,-90 30,-40" stroke={INK} strokeWidth={4} fill="none" /><circle cx={0} cy={10} r={14} fill="#c84a3a" /></>}
          <rect x={-56} y={78} width={112} height={44} rx={22} fill={DEBT} stroke={INK} strokeWidth={4} />{Tx(0, 110, `+$${v.toLocaleString('en-US')}`, 30, '#2b1010')}</g>; })}
      <Plastic x={1150} y={780} s={0.9} r={-6 + Math.sin(s) * 2} col="#2a3a6a" name="CARD" bal={`$${bal.toLocaleString('en-US')}`} /></>}
    {stmt && <><Statement x={1250} y={560} s={0.72 * prog(s, T('f10'), 0.4)} r={-3} box={0} />
      {s > T('m02') - 0.4 && <g transform={`translate(1600,880) scale(${pop(s, T('m02') - 0.4)})`}><MinT x={0} y={0} s={0.9} mood="sweet" /></g>}</>}
    <Hero x={380} y={900} mood={s > T('f10') ? 'worried' : s > T('y01') ? 'smile' : 'neutral'} pose={btw(s, 'y01', 'f10') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y01'), T('f10')], 18, 6)} />
  </Stage>; };

// ===== 4. MIN =====
export const MinSc: React.FC = () => { const {s} = useSec(); const split = s >= T('f13');
  return <Stage cam={split ? [[T('f13'), 960, 540, 1.0], [T('f14'), 960, 560, 1.05]] : [[T('f11'), 960, 560, 1.1], [W('f11', 'one hundred'), 860, 500, 1.25], [T('y02'), 900, 560, 1.0], [T('f12'), 960, 540, 1.0]]}
    over={<>{!split && <Kin x={1000} y={150} txt="$143.33" t={W('f11', 'one hundred')} size={130} color={MINT} />}
      {!split && <Kin x={1000} y={1010} txt="gold star ⭐" t={W('f12', 'Gold')} size={60} color={GOLD} t2={T('f13')} />}
      {split && <><Kin x={960} y={1000} txt="only $50 touches the debt" t={W('f13', 'Only fifty')} size={60} color="#9fe8b4" t2={T('f14')} />
        <Kin x={960} y={1000} txt="month 1 done: you still owe $4,950" t={W('f14', 'four thousand')} size={60} color="#ff8a7a" /></>}</>}>
    <BG a="#13231f" b="#0c0d10" /><Motes n={24} color={MINT} o={0.2} /><Floor y={930} />
    {!split && <Statement x={820} y={520} s={0.85} r={-2} box={0} />}
    {split && <><Split x={510} y={440} w={900} total={143.33} interest={93.33} t={T('f13')} label="where your $143.33 goes" />
      <g opacity={prog(s, W('f13', 'interest'), 0.4)}>{Tx(720, 610, 'the bank’s fee', 40, '#ff8a7a')}</g><g opacity={prog(s, W('f13', 'Only fifty'), 0.4)}>{Tx(1300, 610, 'your actual debt', 40, '#9fe8b4')}</g>
</>}
    <g transform={`translate(1440,920)`}><MinT x={0} y={0} s={1.1} mood={s > T('f14') ? 'smug' : 'sweet'} hop={spring(s, [T('m03')], 16, 6) * 30} /></g>
    <Hero x={340} y={940} s={0.9} mood={s > T('f14') ? 'worried' : 'happy'} pose={btw(s, 'y02', 'f12') ? 'up' : 'down'} lookX={1} amt={spring(s, [T('y02')], 18, 6)} />
  </Stage>; };

// ===== 5. SHRINKING =====
const MINS = [143.33, 141.9, 140.48, 139.08, 137.69, 136.31];
export const Shrink: React.FC = () => { const {s} = useSec(); const a = T('f15'), b = T('m04');
  const mi = Math.min(5, Math.max(0, Math.floor(interpolate(s, [a + 1, b], [0, 5.99], clamp)))); const yr = s > T('f18');
  const ms = yr ? 0.72 : 1.0 - mi * 0.04 - spring(s, [a + 1 + (b - a - 1) * mi / 6], 20, 6) * 0.06;
  return <Stage cam={[[a, 960, 600, 1.15], [T('y03'), 820, 600, 1.3], [T('f16'), 1000, 560, 1.05], [T('m04'), 1250, 640, 1.3], [T('f18'), 960, 560, 1.0]]}
    over={<>{Tx(960, 90, yr ? 'MONTH 12 · MIN $128.33' : `MONTH ${mi + 1} · MIN $${MINS[mi].toFixed(2)}`, 50, '#cfcbd6')}
      <Kin x={960} y={1000} txt="MIN = interest + 1% of what you owe" t={W('f16', 'built')} size={58} color={MINT} t2={T('f17')} />
      <Kin x={960} y={1000} txt="smaller payment = slower debt" t={W('f17', 'smaller payment')} size={60} color="#ff8a7a" t2={T('m04')} />
      <Kin x={960} y={1000} txt="moving. sweating. going nowhere." t={W('f18', 'moving')} size={62} color="#fff" /></>}>
    <BG a="#221a33" b="#0d0c12" /><Motes n={22} color={MINT} o={0.18} /><Floor y={920} c="#141318" />
    <Treadmill x={900} y={890} s={1.2} run={yr ? 1.6 : 1.1} label={yr ? '$128.33' : `$${MINS[mi].toFixed(0)}`} />
    <Hero x={820} y={880} mood={s > T('f17') ? 'tired' : 'happy'} pose={btw(s, 'y03', 'f16') ? 'up' : 'down'} walk={s * 11} sweat={s > T('f18')} amt={spring(s, [T('y03')], 18, 6)} />
    <g transform="translate(1460,900)"><MinT x={0} y={0} s={ms} mood={s > T('m04') ? 'smug' : 'sweet'} amt={yr ? '$128' : `$${MINS[mi].toFixed(0)}`} /></g>
  </Stage>; };

// ===== 6. THE BOX =====
export const BoxSc: React.FC = () => { const {s} = useSec();
  return <Stage cam={[[T('f19'), 960, 540, 1.0], [T('f20'), 1150, 560, 1.15], [T('f21'), 1170, 640, 1.5], [T('y04'), 900, 580, 1.0], [T('m05'), 1250, 600, 1.08]]}
    over={<><Kin x={960} y={110} txt="the small box nobody reads" t={W('f19', 'small box')} size={64} color="#fff" t2={T('f20')} />
      <Kin x={960} y={1010} txt="CARD Act, 2009" t={W('f20', 'law')} size={76} color={GOLD} t2={T('f21')} />
      <Kin x={960} y={1010} txt="like, two years?" t={W('y04', 'two years')} size={60} color="#cfcbd6" t2={T('m05')} /></>}>
    <Room tone="night" window={false} lamp={1} /><Motes n={18} color={COLD} o={0.2} /><Desk x={1080} y={900} w={1000} />
    <Statement x={1170} y={560} s={0.95} box={prog(s, W('f19', 'small box'), 0.6)} hi={s > W('f21', 'how long') && s < T('y04') ? 1 : 0} />
    <Hero x={420} y={920} mood={s > T('f21') ? 'worried' : 'neutral'} pose={s < T('y04') ? 'phone' : 'shrug'} lookX={1} amt={spring(s, [T('y04')], 18, 6)} />
    {s > T('m05') - 0.5 && <g transform={`translate(1700,930) scale(${pop(s, T('m05') - 0.5)})`}><MinT x={0} y={0} s={0.85} mood="nervous" />
      <g transform="translate(-150,-170) rotate(-10)"><rect x={-46} y={-80} width={92} height={160} rx={14} fill="#141418" stroke={INK} strokeWidth={5} /><rect x={-38} y={-68} width={76} height={136} rx={6} fill="#ffe7b0" />
        <path d="M-20,0 L-24,-26 L-8,-12 L8,-12 L24,-26 L20,0 Q20,24 0,24 Q-20,24 -20,0 Z" fill="#e8a24a" stroke={INK} strokeWidth={3} /><circle cx={-8} cy={2} r={3} fill={INK} /><circle cx={8} cy={2} r={3} fill={INK} /></g></g>}
  </Stage>; };

// ===== 7. 19 YEARS (time machine) =====
export const Years: React.FC = () => { const {s} = useSec(); const a = T('f22');
  const k1 = W('f23', 'One year'), k5 = W('f23', 'Five years'), k10 = W('f23', 'Ten years'), k19 = T('f25');
  const age = Math.round(interpolate(s, [a, k1, k5, k10, T('f24'), k19, W('f25', 'forty-three')], [24, 25, 29, 34, 34, 34, 43], clamp));
  const mn = s < k1 ? '$143' : s < k5 ? '$128' : s < k10 ? '$79' : s < k19 ? '$43' : '$25';
  const bal = interpolate(s, [a, k10, W('f24', 'fifteen'), k19, W('f25', 'forty-three')], [5000, 1497, 1497, 1497, 0], clamp);
  const r = 40 + 50 * Math.sqrt(bal / 5000); const old = interpolate(s, [k5, k10, k19], [0, 0.5, 1], clamp);
  const pages = [k1, k5, k10, k19].flatMap((t, j) => Array.from({length: 4}, (_, i) => [t - 0.9 + i * 0.22, j * 4 + i] as [number, number]));
  return <Stage cam={[[a, 960, 620, 1.2], [k1, 1000, 600, 1.1], [k10, 1100, 640, 1.25], [T('m06'), 1300, 640, 1.35], [k19, 960, 560, 1.0], [T('y06'), 760, 620, 1.3]]}
    over={<>{Tx(960, 90, `AGE ${age} · MINIMUM ${mn}`, 50, '#cfcbd6')}
      <Kin x={960} y={230} txt="$128" t={k1} size={110} color={MINT} t2={k5} /><Kin x={960} y={230} txt="$79" t={k5} size={110} color={MINT} t2={k10} /><Kin x={960} y={230} txt="$43" t={k10} size={110} color={MINT} t2={T('f24')} />
      <Kin x={960} y={230} txt="still owes $1,497" t={W('f24', 'still owes')} size={90} color="#ff8a7a" t2={T('m06')} />
      <Kin x={960} y={250} txt="19 YEARS." t={W('f25', 'nineteen')} size={170} color="#ff8a7a" t2={T('f25b')} />
      <Kin x={960} y={230} txt="$13,257 total" t={W('f25b', 'thirteen')} size={110} color="#ff8a7a" />
      <Kin x={960} y={340} txt="$8,257 of it = interest" t={W('f25b', 'eight thousand')} size={64} color="#fff" /></>}>
    <BG a="#2a1830" b="#0d0b12" /><Motes n={26} color="#d8a8ff" o={0.18} /><Floor y={930} c="#151319" />
    {pages.map(([t, i]) => <Page key={i} x={420} y={320} txt={`${2026 + Math.round(interpolate(t, [a, k1, k5, k10, k19], [0, 1, 5, 10, 19], clamp))}`} p={prog(s, t, 1.3)} i={i} />)}
    <Treadmill x={760} y={900} s={1.1} run={1} label="MINIMUM" />
    <BallChain x1={760} y1={840} x2={1300} y2={930 - r} r={r} label={`$${Math.round(bal).toLocaleString('en-US')}`} />
    <g transform={`translate(1300,${930 - 2 * r})`}><MinT x={0} y={0} s={interpolate(s, [a, k19], [0.6, 0.38], clamp)} mood={s > T('m06') ? 'smug' : 'sweet'} /></g>
    <Hero x={700} y={890} mood={s > W('f25', 'nineteen') ? 'shock' : s > k10 ? 'tired' : 'neutral'} pose={s > T('y05') && s < T('f24') ? 'up' : 'down'} walk={s < k19 ? s * 8 : 0} older={old} amt={spring(s, [T('y05'), T('y06')], 18, 6)} sweat={s > T('y06')} />
  </Stage>; };

// ===== 8. WHY =====
export const Why: React.FC = () => { const {s} = useSec();
  return <Stage cam={[[T('f26'), 960, 560, 1.0], [T('f27'), 1100, 540, 1.08], [T('m07'), 1380, 640, 1.3], [T('f28'), 960, 540, 1.0]]}
    over={<><Kin x={960} y={110} txt="small minimum = more months of interest" t={W('f26', 'friendliest')} size={56} color="#fff" t2={T('f27')} />
      <Kin x={960} y={110} txt="not a favor. a business plan." t={W('f27', 'favor')} size={70} color={GOLD} t2={T('m07')} />
      <Kin x={960} y={110} txt="'a long, long relationship' ♥" t={W('m07', 'long')} size={64} color={MINT} t2={T('f28')} />
      <Kin x={960} y={110} txt="no late fees. no calls. just 19 quiet years." t={W('f28', 'No late')} size={58} color="#cfcbd6" /></>}>
    <BG a="#1a2030" b="#0b0c10" /><Motes n={18} color={GOLD} o={0.18} /><Floor y={920} c="#16171c" />
    <g transform="translate(1420,920)"><path d="M-300,0 L-300,-420 L300,-420 L300,0 Z" fill="#2a2f3e" stroke={INK} strokeWidth={6} /><path d="M-340,-420 L0,-560 L340,-420 Z" fill="#3a4152" stroke={INK} strokeWidth={6} />
      {[-200, -70, 70, 200].map((x) => <rect key={x} x={x - 22} y={-400} width={44} height={330} fill="#4a5266" stroke={INK} strokeWidth={4} />)}<rect x={-90} y={-160} width={180} height={160} fill="#141418" stroke={INK} strokeWidth={5} />
      {Tx(0, -460, 'BANK', 60, '#f2efe8')}</g>
    {Array.from({length: 8}, (_, i) => { const p = ((s - T('f26')) * 0.45 + i / 8) % 1; return s > T('f26') + 0.5 ? <Coin key={i} x={480 + p * 940} y={760 - Math.sin(p * Math.PI) * 260} r={16} /> : null; })}
    <g transform="translate(1420,920)"><MinT x={0} y={0} s={0.75} mood={s > T('m07') ? 'smug' : 'sweet'} /></g>
    {s > T('m07') && [0, 1, 2].map((i) => <text key={i} x={1480 + i * 40} y={620 - ((s * 50 + i * 30) % 120)} fontSize={36} fill={CANDY} opacity={0.8}>{'♥'}</text>)}
    <Hero x={380} y={920} mood={s > T('f28') ? 'tired' : 'neutral'} pose="down" lookX={1} />
    {s > T('f28') && <g transform="translate(380,360)" opacity={prog(s, T('f28'), 0.5)}><circle r={90} fill="#f4f1e8" stroke={INK} strokeWidth={6} /><path d={`M0,0 L${Math.sin(s * 3) * 60},${-Math.cos(s * 3) * 60} M0,0 L${Math.sin(s * 0.3) * 40},${-Math.cos(s * 0.3) * 40}`} stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>}
  </Stage>; };

// ===== 9. DOT =====
export const DotSc: React.FC = () => { const {s} = useSec(); const td = useTalk('dot');
  const fixed = s > T('f30'); const mw = interpolate(s, [T('f30'), T('d03')], [300, 180], clamp);
  return <Stage cam={[[T('f29'), 1250, 600, 1.2], [T('d01'), 1250, 600, 1.35], [T('y07'), 800, 600, 1.1], [T('d02'), 1150, 580, 1.15], [T('f30'), 960, 540, 1.0]]}
    over={<><Kin x={960} y={1010} txt="Dot. bank teller, 41 years." t={W('f29', 'Dot')} size={70} color="#9fe8b4" t2={T('d01')} />
      <Kin x={960} y={130} txt="Pick a payment. Never let it shrink." t={W('d02', 'Pick')} size={70} color="#fff" t2={T('f30')} />
      {fixed && <><g opacity={prog(s, T('f30'), 0.4)}>{Tx(560, 120, 'MIN', 46, MINT)}<rect x={560 - mw / 2} y={150} width={mw} height={50} rx={14} fill={MINT} stroke={INK} strokeWidth={4} />
        {Tx(1360, 120, 'YOU', 46, '#9fe8b4')}<rect x={1210} y={150} width={300} height={50} rx={14} fill={PAY} stroke={INK} strokeWidth={4} /><rect x={1210 + mw} y={150} width={300 - mw} height={50} fill={GOLD} opacity={0.9} />
        {s > T('d03') && Tx(1360, 250, `extra $${Math.round((300 - mw) / 300 * 143)} → debt`, 40, GOLD)}</g></>}</>}>
    <BG a="#2a2219" b="#0e0c0a" /><Motes n={18} color={WARM} o={0.2} /><Floor y={930} c="#1a1612" />
    <rect x={980} y={260} width={600} height={90} rx={12} fill="#3a2e22" stroke={INK} strokeWidth={5} />{Tx(1280, 322, 'TELLER · SINCE 1984', 44, '#e8d6b0')}
    <Dot x={1280} y={800} s={1.15} talk={td} pose={s > T('d02') && s < T('f30') ? 'point' : td > 0.3 && Math.sin(s * 2) > 0.5 ? 'shrug' : 'down'} />
    <rect x={900} y={720} width={760} height={40} rx={8} fill="#7a5a3a" stroke={INK} strokeWidth={5} /><rect x={920} y={760} width={720} height={200} fill="#5a4230" stroke={INK} strokeWidth={5} />
    <Hero x={600} y={930} mood={s > T('d02') ? 'smile' : 'worried'} pose={btw(s, 'y07', 'd02') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y07')], 18, 6)} />
    {fixed && <g transform="translate(250,930)"><Min x={0} y={0} s={interpolate(s, [T('f30'), T('d03')], [0.6, 0.4], clamp)} mood="nervous" /></g>}
  </Stage>; };

// ===== 10. FIXED (payoff race) =====
const sim = (pay: (b: number, i: number) => number) => { let b = 5000; const out = [b]; for (let m = 0; m < 240 && b > 0.01; m++) { const i = b * 0.224 / 12; b = Math.max(0, b + i - Math.min(b + i, pay(b, i))); out.push(b); } return out; };
const MINP = sim((b, i) => Math.max(25, b * 0.01 + i)); const FIXP = sim(() => 143.33); const P192 = sim(() => 192);
const path = (arr: number[], p: number, X: (m: number) => number, Y: (b: number) => number) => { const n = Math.max(2, Math.floor(arr.length * p)); return arr.slice(0, n).map((b, m) => `${m ? 'L' : 'M'}${X(m).toFixed(1)},${Y(b).toFixed(1)}`).join(' '); };
export const Fixed: React.FC = () => { const {s} = useSec(); const stmt = s >= T('f34'); const X = (m: number) => 400 + m * 5.2; const Y = (b: number) => 820 - b / 5000 * 560;
  const pf = prog(s, T('f31', 0.4), T('f32') - T('f31', 0.4) + 1.5); const pm = prog(s, T('f31', 0.4), T('f32') - T('f31', 0.4) + 6);
  return <Stage cam={stmt ? [[T('f34'), 1250, 600, 1.15], [W('f34', 'three-year'), 1260, 720, 1.5], [T('f35'), 1100, 560, 1.0], [T('m08'), 1300, 600, 1.05]] : [[T('f31'), 1000, 540, 1.0], [T('f32'), 960, 540, 1.0], [T('y08'), 1100, 580, 1.05], [T('f33'), 960, 540, 1.0]]}
    over={<>{!stmt && <><Kin x={1100} y={110} txt="$143.33. every month. forever." t={W('f31', 'one hundred')} size={64} color="#9fe8b4" t2={T('f32')} />
        <Kin x={1100} y={110} txt="57 months · about $8,160" t={W('f32', 'fifty-seven')} size={70} color="#9fe8b4" t2={T('f33')} />
        <Kin x={1100} y={110} txt="saved ≈ $5,095" t={W('f33', 'five thousand')} size={110} color={GOLD} /></>}
      {stmt && <><Kin x={960} y={110} txt="$192/mo → 3 years → ≈ $6,912" t={W('f35', 'Pay that')} size={62} color="#9fe8b4" t2={W('f35', 'Two hundred')} />
        <Kin x={960} y={110} txt="$250/mo → 26 months" t={W('f35', 'Two hundred')} size={70} color="#9fe8b4" t2={T('f35b')} />
        <Kin x={960} y={110} txt="seeing the 3-year number helps people pay more" t={W('f35b', 'Researchers')} size={50} color="#fff" t2={T('m08')} />
        <Kin x={960} y={110} txt="'was it the old lady?'" t={W('m08', 'old lady')} size={66} color={MINT} /></>}</>}>
    <BG a="#10201a" b="#0b0c0e" /><Motes n={18} color={PAY} o={0.15} />
    {!stmt && <><Board x={360} y={220} w={1340} h={660} c="#141a18" />
      {[0, 60, 120, 180, 240].map((m) => <g key={m}><path d={`M${X(m)},260 L${X(m)},820`} stroke="#2a3a34" strokeWidth={2} />{Tx(X(m), 860, m ? `${m / 12} yr` : '0', 28, '#8a9a94')}</g>)}
      <path d={path(MINP, pm, X, Y)} stroke={DEBT} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={path(FIXP, pf, X, Y)} stroke={PAY} strokeWidth={9} fill="none" strokeLinecap="round" />
      {pf > 0.98 && <g transform={`translate(${X(57)},790) scale(${pop(s, T('f31', 0.4) + T('f32') - T('f31', 0.4) + 1.5)})`}><circle r={20} fill={PAY} stroke={INK} strokeWidth={4} />{Tx(0, -36, '57 mo', 40, '#9fe8b4')}</g>}
      {pm > 0.98 && <g opacity={prog(s, T('y08'), 0.5)}>{Tx(X(231) - 20, 770, '231 mo', 40, '#ff8a7a', 'end')}</g>}
      {Tx(430, 280, 'BALANCE', 30, '#8a9a94', 'start')}
      <Hero x={1820} y={980} s={0.72} mood={s > T('y08') ? 'shock' : 'neutral'} pose={btw(s, 'y08', 'f33') ? 'up' : 'down'} lookX={-1} amt={spring(s, [T('y08')], 18, 6)} band={s > T('f33')} /></>}
    {stmt && <><Statement x={1250} y={560} s={0.9} hi={2} />
      <path d={path(P192, prog(s, W('f35', 'Pay that'), 2.5), (m) => 120 + m * 14, (b) => 900 - b / 5000 * 300)} stroke={PAY} strokeWidth={7} fill="none" opacity={btw(s, 'f35', 'f35b') ? 1 : 0.3} />
      <Hero x={420} y={930} mood="smile" pose={s > T('f35') ? 'point' : 'down'} lookX={1} band />
      {s > T('m08') - 0.4 && <g transform={`translate(1720,930) scale(${pop(s, T('m08') - 0.4)})`}><MinT x={0} y={0} s={0.7} mood="nervous" /></g>}</>}
  </Stage>; };

// ===== 11. THREE CARDS =====
const CARDS: [string, string, string, string][] = [['STORE', '#d0743a', '$900', '18%'], ['BLUE', '#2a4a8a', '$2,600', '22%'], ['GOLD', '#b8922a', '$4,500', '29%']];
export const Three: React.FC = () => { const {s} = useSec(); const ts = [W('f37', 'store'), W('f37', 'blue'), W('f37', 'gold')];
  return <Stage cam={[[T('f36'), 960, 560, 1.1], [T('f37'), 960, 540, 1.0], [T('y09'), 700, 560, 1.15], [T('f38'), 960, 540, 1.0], [T('m09'), 1100, 600, 1.08], [T('f39'), 960, 540, 1.0]]}
    over={<><Kin x={960} y={120} txt="PLOT TWIST: three cards." t={W('f36', 'three')} size={80} color="#ff8a7a" t2={T('f37')} />
      <Kin x={960} y={120} txt="10% off... a lamp." t={W('y09', 'lamp')} size={74} color={GOLD} t2={T('f38')} />
      <Kin x={960} y={120} txt="$8,000 total" t={W('f38', 'Eight thousand')} size={100} color="#ff8a7a" t2={W('f38', 'gold card')} />
      <Kin x={960} y={120} txt="gold alone: ≈ 19 years (again)" t={W('f38', 'gold card')} size={66} color="#ff8a7a" t2={T('m09')} />
      <Kin x={960} y={120} txt="$450/month. which card first?" t={W('f39', 'four hundred')} size={72} color="#9fe8b4" /></>}>
    <BG a="#1f1a2c" b="#0c0b10" /><Motes n={20} color={GOLD} o={0.16} /><Floor y={930} c="#151419" />
    {s < T('f37') + 0.5 && Array.from({length: 9}, (_, i) => { const p = prog(s, T('f36') + i * 0.15, 1.2); return <g key={i} transform={`translate(${700 + rnd(i) * 800},${-100 + p * 900}) rotate(${(rnd(i + 3) - 0.5) * 60 + p * 90})`} opacity={1 - prog(s, T('f37'), 0.5)}><rect x={-70} y={-45} width={140} height={90} fill="#f4f1e8" stroke={INK} strokeWidth={4} /><path d="M-70,-45 L0,10 L70,-45" stroke={INK} strokeWidth={3} fill="none" /></g>; })}
    {CARDS.map(([n, c, b, r], i) => { const p = pop(s, ts[i]); if (p <= 0) return null; const x = 640 + i * 360;
      return <g key={n} transform={`translate(${x},620) scale(${p})`}><Plastic x={0} y={0} s={1} r={-4 + i * 4} col={c} name={n} bal={b} />{Tx(0, 140, `${r} APR`, 40, i === 2 ? '#ff8a7a' : '#cfcbd6')}
        <g transform="translate(70,-110)"><MinT x={0} y={0} s={0.42} mood={s > T('m09') ? 'smug' : 'sweet'} hop={spring(s, [T('m09') + i * 0.2], 16, 6) * 40} /></g></g>; })}
    {s > W('y09', 'lamp') && <g transform={`translate(150,${470}) scale(${pop(s, W('y09', 'lamp'))})`}><path d="M-60,-60 L60,-60 L90,40 L-90,40 Z" fill="#f2d68a" stroke={INK} strokeWidth={5} /><path d="M0,40 L0,200 M-50,200 L50,200" stroke={INK} strokeWidth={8} /></g>}
    <Hero x={300} y={930} mood={s > T('f38') ? 'worried' : 'shock'} pose={btw(s, 'y09', 'f38') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y09'), T('f36', 0.6)], 18, 6)} />
  </Stage>; };

// ===== 12. AVALANCHE vs SNOWBALL =====
export const Snow: React.FC = () => { const {s} = useSec(); const td = useTalk('dot'); const cmp = s >= T('f43'); const l = s > T('f41') && s < T('f42'), r = s > T('f42') && s < T('f43');
  const roll = prog(s, T('f42'), (T('f43') - T('f42')) * 0.9); const sr = 30 + roll * 70;
  return <Stage cam={cmp ? [[T('f43'), 960, 540, 1.0], [T('y10'), 800, 600, 1.08], [T('d05'), 1100, 580, 1.08], [T('m10'), 960, 600, 1.05]] : [[T('f40'), 960, 540, 1.0], [T('f41'), 560, 540, 1.2], [T('f42'), 1360, 540, 1.2], [T('d04'), 1400, 580, 1.15]]}
    over={<>{!cmp && <><Kin x={960} y={110} txt="pay every minimum. extra → ONE card." t={W('f40', 'Pay every')} size={58} color="#fff" t2={T('f41')} />
        <Kin x={560} y={110} txt="AVALANCHE: highest rate first" t={W('f41', 'avalanche')} size={54} color="#9cd8ff" t2={T('f42')} />
        <Kin x={1360} y={110} txt="SNOWBALL: smallest balance first" t={W('f42', 'snowball')} size={54} color="#f4f1e8" t2={T('d04')} />
        <Kin x={1360} y={110} txt="roll the payment into the next card" t={W('d04', 'roll')} size={50} color="#f4f1e8" /></>}
      {cmp && <><Kin x={960} y={1010} txt="the best plan = the one you stick with" t={W('d05', 'best plan')} size={58} color="#fff" t2={T('f44')} />
        <Kin x={960} y={1010} txt="either one beats Min." t={W('f44', 'Either')} size={66} color="#9fe8b4" /></>}</>}>
    <BG a="#16202e" b="#0a0c10" /><Motes n={30} color="#e8f0ff" o={0.25} />
    {!cmp && <><rect x={958} y={-200} width={4} height={1500} fill="#2a3346" />
      <g opacity={r ? 0.45 : 1}><path d="M120,930 L520,330 L900,930 Z" fill="#c8d8ea" stroke={INK} strokeWidth={6} /><path d="M440,450 L520,330 L600,450 L560,430 L520,460 L480,430 Z" fill="#fff" />
        <g transform={`translate(520,${290 + (l ? Math.sin(s * 8) * 6 : 0)})`}><Plastic x={0} y={0} s={0.55} col="#b8922a" name="GOLD" bal="29%" dead={prog(s, W('f41', 'kill'), 0.6)} /></g>
        {l && Array.from({length: 10}, (_, i) => { const p = ((s - T('f41')) * 0.8 + i / 10) % 1; return <circle key={i} cx={520 - 200 * p + rnd(i) * 80} cy={360 + p * 520} r={10 + rnd(i) * 14} fill="#fff" opacity={1 - p} />; })}</g>
      <g opacity={l ? 0.45 : 1}><path d="M1000,930 L1880,930" stroke="#c8d8ea" strokeWidth={10} /><path d="M1040,520 Q1400,600 1860,900" stroke="#c8d8ea" strokeWidth={18} fill="none" opacity={0.4} />
        <g transform={`translate(${1080 + roll * 640},${930 - sr - (1 - roll) * 340 + Math.pow(roll, 2) * 0}) rotate(${roll * 720})`}><circle r={sr} fill="#f4f1e8" stroke={INK} strokeWidth={5} /><path d={`M${-sr * 0.4},${-sr * 0.2} q${sr * 0.3},${-sr * 0.3} ${sr * 0.6},0`} stroke="#c8d8ea" strokeWidth={4} fill="none" /></g>
        {[['STORE', '#d0743a', 1250], ['BLUE', '#2a4a8a', 1500], ['GOLD', '#b8922a', 1740]].map(([n, c, x], i) => <Plastic key={n as string} x={x as number} y={800} s={0.38} r={-6} col={c as string} name={n as string} dead={prog(s, T('f42') + 1.5 + i * 2.2, 0.5)} />)}</g>
      {s > T('d04') - 0.5 && <g transform={`translate(1640,940) scale(${pop(s, T('d04') - 0.5)})`}><Dot x={0} y={0} s={0.6} talk={td} pose={td > 0.3 ? 'up' : 'down'} mood="happy" /></g>}</>}
    {cmp && <><Floor y={930} c="#12151b" />
      {[['AVALANCHE', 2008, '#9cd8ff', 0], ['SNOWBALL', 2334, '#f4f1e8', 1]].map(([n, v, c, i]) => { const w = (v as number) / 2400 * 820 * prog(s, T('f43') + 1 + (i as number) * 0.6, 1);
        return <g key={n as string} transform={`translate(560,${300 + (i as number) * 190})`}>{Tx(0, -20, `${n} · ≈ 23 months`, 44, c as string, 'start')}<rect x={0} y={0} width={820} height={80} rx={16} fill="#20242e" stroke={INK} strokeWidth={4} />
          <rect x={0} y={0} width={w} height={80} rx={16} fill={DEBT} />{w > 300 && Tx(w - 20, 56, `≈ $${(v as number).toLocaleString('en-US')} interest`, 38, '#2b1010', 'end')}</g>; })}
      <Hero x={300} y={930} mood={s > T('d05') ? 'smile' : 'happy'} pose={btw(s, 'y10', 'd05') ? 'point' : 'down'} lookX={1} amt={spring(s, [T('y10')], 18, 6)} />
      <Dot x={1640} y={930} talk={td} pose={td > 0.3 && Math.sin(s * 2) > 0 ? 'shrug' : 'down'} />
      <g transform="translate(1000,960)"><MinT x={0} y={0} s={0.5} mood={s > T('m10') ? 'shock' : 'sad'} /></g></>}
  </Stage>; };

// ===== 13. THE TRANSFER =====
export const Transfer: React.FC = () => { const {s} = useSec(); const td = useTalk('dot');
  const ring = prog(s, W('f49', 'clock'), 1.6); const back = s > W('f49', 'regular rate'); const refill = prog(s, W('d06', 'filling'), 1.5);
  return <Stage cam={[[T('f45'), 960, 540, 1.1], [T('f46'), 1000, 540, 1.0], [T('y11'), 760, 580, 1.12], [T('f48'), 960, 540, 1.0], [T('m11'), 1350, 600, 1.2], [T('d06'), 1100, 560, 1.0]]}
    over={<><Kin x={960} y={110} txt="Min's favorite disguise." t={W('f45', 'disguise')} size={70} color={MINT} t2={T('f46')} />
      <Kin x={960} y={110} txt="0% for 12–21 months" t={W('f46', 'zero')} size={84} color="#9fe8b4" t2={T('f47')} />
      <Kin x={960} y={110} txt="fee 3% of $5,000 = $150" t={W('f47', 'hundred and fifty')} size={72} color={GOLD} t2={T('y11')} />
      <Kin x={960} y={110} txt="$5,150 ÷ 18 ≈ $286/month" t={W('f48', 'Five thousand')} size={76} color="#9fe8b4" t2={T('f49')} />
      <Kin x={960} y={1010} txt="two problems, one fancy name." t={W('d06', 'two problems')} size={60} color="#ff8a7a" /></>}>
    <BG a={back ? '#2a1414' : '#14241e'} b="#0b0b0e" /><Motes n={22} color={back ? DEBT : PAY} o={0.2} /><Floor y={930} c="#141417" />
    <g transform={`translate(1000,560) rotate(${Math.sin(s * 1.2) * 3})`}>
      <circle r={250} fill="none" stroke="#2a3330" strokeWidth={22} /><circle r={250} fill="none" stroke={back ? DEBT : PAY} strokeWidth={22} strokeDasharray={`${ring * 1571} 1571`} transform="rotate(-90)" />
      <Plastic x={0} y={0} s={1} r={-6} col={back ? '#5a1a22' : '#1f6a4a'} name={back ? '22%+' : '0% APR'} bal="$5,150" />
      {s < T('f49') && Array.from({length: 5}, (_, i) => <text key={i} x={Math.cos(s * 1.5 + i * 1.26) * 200} y={Math.sin(s * 1.5 + i * 1.26) * 200} textAnchor="middle" fontSize={34} fill="#e8fff4" opacity={0.6}>{'✦'}</text>)}</g>
    {s > T('y11') && s < T('f48') && [0, 1, 2, 3, 4, 5].map((i) => <Plastic key={i} x={420 + (i - 2.5) * 40} y={620 - Math.abs(i - 2.5) * 10} s={0.32 * pop(s, W('y11', 'six') + i * 0.08)} r={(i - 2.5) * 12} col="#1f6a4a" name="0%" />)}
    <Hero x={360} y={930} mood={back ? 'shock' : s > T('y11') ? 'happy' : 'neutral'} pose={btw(s, 'y11', 'f48') ? 'up' : 'down'} lookX={1} amt={spring(s, [T('y11'), W('f49', 'regular rate')], 18, 6)} />
    {s > T('m11') - 0.6 && <g transform={`translate(1500,930) scale(${pop(s, T('m11') - 0.6)})`}><MinT x={0} y={0} s={0.8} mood="smug" shades /></g>}
    {s > T('d06') - 0.5 && <><g transform={`translate(1760,940) scale(${pop(s, T('d06') - 0.5)})`}><Dot x={0} y={0} s={0.62} talk={td} pose="point" /></g>
      <Plastic x={620} y={420} s={0.5 * prog(s, W('d06', 'old card'), 0.4)} r={8} col="#2a3a6a" name="OLD" bal={`$${Math.round(refill * 5000).toLocaleString('en-US')}`} /></>}
  </Stage>; };

// ===== 14. FIVE MOVES =====
const MOVES: [string, string][] = [['f51', 'pick a fixed payment'], ['f52', 'autopay the minimum + extra'], ['f53', 'avalanche or snowball'], ['f54', 'stop the leak'], ['f55', 'call for a lower rate']];
export const Moves: React.FC = () => { const {s} = useSec(); const cur = MOVES.reduce((a, [k], i) => s >= T(k) ? i : a, -1);
  return <Stage cam={[[T('f50'), 960, 540, 1.0], [T('f51'), 900, 540, 1.04], [T('f55'), 960, 560, 1.04], [T('m12'), 1300, 640, 1.15]]}
    over={<><Kin x={960} y={110} txt="FIVE MOVES" t={W('f50', 'Five')} size={92} color="#fff" /></>}>
    <BG a="#132019" b="#0b0c0d" /><Motes n={20} color={PAY} o={0.18} /><Floor y={940} c="#131614" />
    <Board x={150} y={200} w={1120} h={700} c="#16201b" />
    {MOVES.map(([k, txt], i) => { const p = pop(s, T(k)); if (p <= 0) return null; const on = i === cur;
      return <g key={k} transform={`translate(${210},${280 + i * 125}) scale(${p})`}><circle cx={40} cy={20} r={40} fill={on ? PAY : '#2a3a32'} stroke={INK} strokeWidth={4} />{Tx(40, 36, `${i + 1}`, 48, on ? '#0f2b18' : '#9fe8b4')}
        <text x={110} y={40} fontFamily={HAND} fontSize={on ? 60 : 52} fill={on ? '#fff' : '#9aa8a0'}>{txt}</text>
        {s > T(k) + 1.2 && <path d="M1000,10 l14,16 l30,-34" stroke={PAY} strokeWidth={8} fill="none" opacity={i < cur ? 1 : 0} />}</g>; })}
    {cur === 3 && <g transform={`translate(1560,520) rotate(${Math.sin(s * 3) * 6})`}><Plastic x={0} y={0} s={0.5} col="#2a3a6a" name="CARD" /><path d="M-110,-80 L110,80" stroke={DEBT} strokeWidth={14} /></g>}
    {cur === 4 && <g transform={`translate(1560,500) rotate(${Math.sin(s * 9) * 8})`}><rect x={-40} y={-70} width={80} height={140} rx={14} fill="#141418" stroke={INK} strokeWidth={5} /><rect x={-32} y={-58} width={64} height={110} rx={6} fill="#9fe8b4" />{Tx(0, 10, '☎', 44, INK)}</g>}
    <Hero x={1520} y={940} s={0.95} mood="determined" pose={Math.sin(s * 1.3) > 0.3 ? 'point' : 'down'} lookX={-1} band />
    {s > T('f55') && <g transform={`translate(1800,950) scale(${pop(s, W('f55', 'Min hates'))})`}><MinT x={0} y={0} s={0.55} mood="nervous" /></g>}
  </Stage>; };

// ===== 15. PAID =====
export const Paid: React.FC = () => { const {s} = useSec(); const td = useTalk('dot');
  const m16 = W('f57', 'sixteen'), m23 = W('f58', 'Twenty-three');
  const month = Math.round(interpolate(s, [T('f56'), W('f57', 'five'), W('f57', 'twelve'), m16, W('f58', 'blue'), m23], [1, 5, 12, 16, 20, 23], clamp));
  const deaths = [W('f58', 'store card'), W('f58', 'blue'), m16]; const bals = [[900, 0, 23], [2600, 0, 21], [4500, 0, 16]];
  const sav = prog(s, T('d07'), 4);
  return <Stage cam={[[T('f56'), 960, 560, 1.0], [m16, 1300, 560, 1.12], [T('y12'), 800, 580, 1.08], [T('f58'), 960, 540, 1.0], [T('m13'), 1150, 680, 1.2], [T('y13'), 760, 620, 1.2], [T('d07'), 1100, 560, 1.0]]}
    over={<>{Tx(960, 90, month >= 23 ? 'MONTH 23 · PAID OFF' : `MONTH ${month} · PAYING $450`, 50, month >= 23 ? '#9fe8b4' : '#cfcbd6')}
      <Kin x={960} y={200} txt="23 months. not 19 years." t={m23} size={90} color="#9fe8b4" t2={T('m13')} />
      <Kin x={960} y={200} txt="same habit, better owner." t={W('d07', 'Same habit')} size={76} color={GOLD} /></>}>
    <BG a="#13231a" b="#0b0c0d" /><Motes n={26} color={PAY} o={0.2} /><Floor y={930} c="#131614" />
    {s < T('d07') ? CARDS.map(([n, c], i) => { const d = prog(s, deaths[i], 0.6); const bal = Math.round(interpolate(month, [1, bals[i][2]], [bals[i][0], 0], clamp));
      return <g key={n} transform={`translate(${760 + i * 380},${560 - d * 30})`}><Plastic x={0} y={0} s={0.9} r={-4 + i * 4} col={c} name={n} bal={`$${bal.toLocaleString('en-US')}`} dead={d} />
        {d < 1 && <g transform="translate(80,-110)"><Min x={0} y={0} s={0.38 * (1 - d * 0.8)} mood={month > 12 ? 'nervous' : 'sweet'} /></g>}</g>; })
      : <Jar x={1320} y={880} s={1.3} lvl={sav * 0.7} label="SAVINGS" amt={`$${Math.round(sav * 450 * 6).toLocaleString('en-US')}`} />}
    {s > T('d07') && Array.from({length: 8}, (_, i) => { const p = ((s - T('d07')) * 0.8 + i / 8) % 1; return <Coin key={i} x={1320 + (rnd(i) - 0.5) * 120} y={300 + p * 400} r={16} />; })}
    <Hero x={330} y={930} mood={month >= 16 ? 'happy' : 'determined'} pose={btw(s, 'y12', 'f58') ? 'up' : btw(s, 'y13', 'd07') ? 'point' : 'down'} walk={s < m16 ? s * 6 : 0} lookX={1} band amt={spring(s, [m16, T('y12'), m23], 18, 6)} />
    {s > T('m13') - 0.5 && s < T('d07') && <g transform="translate(1150,960)"><MinT x={0} y={0} s={0.42} mood="sad" /></g>}
    {s > T('d07') - 0.5 && <g transform={`translate(1700,940) scale(${pop(s, T('d07') - 0.5)})`}><Dot x={0} y={0} s={0.8} talk={td} pose="point" lookX={-1} /></g>}
  </Stage>; };

// ===== 16. THE BANK'S PLAN =====
export const Plan: React.FC = () => { const {s} = useSec(); const st = s > T('f61');
  return <Stage cam={[[T('f59'), 960, 560, 1.05], [T('f60'), 1000, 560, 1.0], [T('f61'), 1100, 560, 1.15]]}
    over={<><Kin x={960} y={140} txt="the minimum isn't a plan." t={T('f59', 0.05)} size={78} color="#2f3646" t2={W('f59', 'designed')} />
      <Kin x={960} y={140} txt="it's the bank's plan." t={W('f59', "It's the")} size={88} color="#7a1a1a" t2={T('f60')} />
      <Kin x={960} y={140} txt="Pick a number. Keep it." t={W('f60', 'Pick')} size={96} color="#1f5c4a" t2={T('f61')} />
      <Kin x={960} y={140} txt="tonight: find the little box." t={W('f61', 'look')} size={76} color="#2f3646" /></>}>
    <Street tone="dusk" scroll={s * 90} />
    <Hero x={760} y={880} mood="smile" walk={st ? 0 : s * 8} band pose={st ? 'hold' : Math.sin(s * 0.8) > 0.6 ? 'wave' : 'down'} lookX={st ? 1 : 0} />
    {st && <Statement x={1150} y={560} s={0.5 * prog(s, T('f61'), 0.5)} box={1} hi={2} r={4} />}
    <g transform={`translate(${1500 - (s - T('f59')) * 20},900)`}><Min x={0} y={0} s={0.32} mood="sad" /></g>
  </Stage>; };
