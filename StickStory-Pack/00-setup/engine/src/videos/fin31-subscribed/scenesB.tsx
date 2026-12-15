// fin31 "SUBSCRIBED." version B scenes (~10.5 min). Global time from the B voice track; every speaker on screen while talking.
// Premium motion: springy squash & stretch, keyed cameras, kinetic numbers, Otto's arms growing/retracting with cards, receipts that unroll, counters.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, Room, Grain, HAND, INK, WARM, Motes, Squash, spring, smooth, Kin, Couch, Older, FundJar, BigPhone,
  Otto, Ida, SubCard, SUBS, Library, Receipt, Notif, Wallet, OTTO, GOLD, DEBT, PAY, prog, clamp, useSec, interpolate} from './kit';
import {T, T2, W, useTalk} from './kitB';

type K = [number, number, number, number];
const useCam = (keys: K[]) => { const {s} = useSec(); const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  return `translate(960,540) scale(${g(3)}) translate(${-g(1) - Math.sin(s * 0.6) * 5},${-g(2) - Math.cos(s * 0.45) * 3})`; };
const Stage: React.FC<{cam: K[]; children: React.ReactNode; over?: React.ReactNode; bg?: string}> = ({cam, children, over, bg = '#0b0a0d'}) => { const tr = useCam(cam);
  return <AbsoluteFill style={{background: bg}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={tr}>{children}</g>{over}</svg><Grain /></AbsoluteFill>; };
const BG: React.FC<{a: string; b: string}> = ({a, b}) => { const id = `g${a.slice(1)}${b.slice(1)}`; return <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
  <rect x={-800} y={-600} width={3520} height={2280} fill={`url(#${id})`} /></>; };
const Floor: React.FC<{y?: number; c?: string}> = ({y = 900, c = '#16151b'}) => <rect x={-800} y={y} width={3520} height={900} fill={c} />;
const Tx = (x: number, y: number, txt: string, size: number, fill: string, anchor: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} textAnchor={anchor} fontFamily={HAND} fontSize={size} fill={fill}>{txt}</text>;
const pop = (s: number, t: number) => prog(s, t, 0.3) * (1 + spring(s, [t], 18, 6) * 0.12);
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const fvm = (m: number, r: number, yrs: number) => { const i = r / 12, n = yrs * 12; return m * (Math.pow(1 + i, n) - 1) / i; };
const Bubbles: React.FC<{c?: string}> = ({c = '#c9b6ff'}) => { const {s} = useSec(); return <>{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <circle key={k} cx={100 + k * 250} cy={1000 - ((s * 50 + k * 130) % 1000)} r={8 + (k % 3) * 5} fill="none" stroke={c} strokeWidth={3} opacity={0.25} />)}</>; };
const Hero: React.FC<{x: number; y: number; s?: number; mood?: any; pose?: string; lookX?: number; lookY?: number; walk?: number; sweat?: boolean; band?: boolean; amt?: number; old?: number}> =
  ({x, y, s = 1, mood = 'neutral', pose = 'down', lookX = 0, lookY = 0, walk = 0, sweat, band, amt = 0, old = 0}) => { const t = useTalk('you');
    return <Squash x={x} y={y} amt={amt}><Egg x={x} y={y} s={s} talk={t} mood={mood} pose={pose} lookX={lookX} lookY={lookY} walk={walk} sweat={sweat} band={band ? '#3fbf6a' : undefined} /><Older x={x} y={y} s={s} o={old} /></Squash>; };
const OttoT: React.FC<Omit<React.ComponentProps<typeof Otto>, 'talk'> & {t?: number}> = ({t, ...p}) => { const {s} = useSec(); const k = useTalk('otto');
  const sc = t === undefined ? 1 : pop(s, t); if (sc <= 0) return null;
  return <Squash x={p.x} y={p.y} amt={k > 0.5 ? Math.sin(s * 9) * 0.04 : 0}><g transform={`translate(${p.x},${p.y}) scale(${sc}) translate(${-p.x},${-p.y})`}><Otto {...p} talk={k} /></g></Squash>; };
const IdaT: React.FC<Omit<React.ComponentProps<typeof Ida>, 'talk'>> = (p) => { const {s} = useSec(); const k = useTalk('ida');
  return <Squash x={p.x} y={p.y} amt={k > 0.4 ? Math.sin(s * 5) * 0.025 : 0}><Ida {...p} talk={k} pose={p.pose ?? (k > 0.4 && Math.sin(s * 1.8) > 0.5 ? 'point' : k > 0.4 && Math.sin(s * 1.3) < -0.6 ? 'shrug' : 'down')} /></Squash>; };
const Stamp: React.FC<{x: number; y: number; txt: string; t: number; c?: string; r?: number; size?: number}> = ({x, y, txt, t, c = DEBT, r = -8, size = 64}) => { const {s} = useSec(); if (s < t) return null;
  const k = interpolate(s, [t, t + 0.18], [2.2, 1], clamp) + spring(s, [t + 0.18], 22, 7) * 0.06; const w = txt.length * size * 0.52 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} opacity={interpolate(s, [t, t + 0.12], [0, 1], clamp)}><rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.4} rx={12} fill="none" stroke={c} strokeWidth={8} />{Tx(0, size * 0.32, txt, size, c)}</g>; };
const Card: React.FC<{x: number; y: number; t: number; h: string; sub?: string; c?: string; r?: number; w?: number; hs?: number}> = ({x, y, t, h, sub, c = '#f6f3ea', r = 0, w = 520, hs = 46}) => { const {s} = useSec(); const p = pop(s, t); if (p <= 0) return null;
  return <g transform={`translate(${x},${y + Math.sin(s * 1.6 + x) * 4}) rotate(${r}) scale(${p})`}><rect x={-w / 2} y={-80} width={w} height={160} rx={14} fill={c} stroke={INK} strokeWidth={5} />
    {Tx(0, sub ? -8 : 16, h, hs, INK)}{sub && Tx(0, 46, sub, 30, '#5a6070')}</g>; };
const Bar: React.FC<{x: number; y: number; w?: number; h: number; c: string; lab: string; val?: string; p: number}> = ({x, y, w = 170, h, c, lab, val, p}) => p <= 0 ? null : <g transform={`translate(${x},${y})`}>
  <rect x={-w / 2} y={-h * p} width={w} height={h * p} rx={10} fill={c} stroke={INK} strokeWidth={5} />{val && Tx(0, -h * p - 22, val, 60, c)}{Tx(0, 50, lab, 36, '#cfcbd6')}</g>;
/** big phone screen (2.4×) with custom content */
const Screen: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 2.4, children}) => { const {s: sec} = useSec();
  return <g transform={`translate(${x},${y + Math.sin(sec * 1.5) * 6})`}><BigPhone x={0} y={0} s={s} glow={1}>{children}</BigPhone></g>; };
const Confetti: React.FC<{x: number; y: number; t: number; n?: number}> = ({x, y, t, n = 26}) => { const {s} = useSec(); const u = s - t; if (u < 0 || u > 2.4) return null;
  return <g>{Array.from({length: n}, (_, i) => { const a = (i * 137) % 360 * Math.PI / 180, v = 260 + (i * 53) % 220; const px = x + Math.cos(a) * v * u, py = y - Math.sin(a) * v * u + 400 * u * u;
    return <rect key={i} x={px} y={py} width={14} height={8} fill={['#ff6a5a', '#e8c23a', '#5fd08a', '#9a6ad8', '#5ac8e8'][i % 5]} transform={`rotate(${u * 400 + i * 30} ${px} ${py})`} opacity={1 - u / 2.4} />; })}</g>; };
const PartyHat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-40,0 L0,-110 L40,0 Z" fill="#ff8fb0" stroke={INK} strokeWidth={5} />
  <path d="M-26,-36 L26,-36 M-14,-70 L14,-70" stroke="#fff27a" strokeWidth={8} /><circle cx={0} cy={-114} r={12} fill="#fff27a" stroke={INK} strokeWidth={3} /></g>;
/** arms grow with the narration in the montage: count at time s from a list of word cues */
const growArms = (s: number, cues: number[]) => { let n = 1; cues.forEach((t) => { n += prog(s, t, 0.4); }); return n; };

// ===== 1. COLD OPEN =====
export const Open: React.FC = () => { const {s} = useSec(); const flat = s >= T('f03');
  const gp = prog(s, W('f01', 'eighty-six'), 0.8), rp = prog(s, W('f02', 'two hundred'), 1.2);
  return <Stage cam={flat ? [[T('f03'), 960, 560, 1.0], [T('o01'), 1200, 540, 1.18], [T('f04'), 1100, 540, 1.05], [T('f05'), 960, 540, 1.0]] : [[0, 960, 540, 1.1], [W('f01', 'Most people'), 960, 560, 1.0], [T('f02'), 960, 540, 1.0]]}
    over={<>{!flat && <><Kin x={960} y={130} txt="how much do you spend on subscriptions?" t={0.4} size={72} color="#fff" t2={W('f01', 'Got a')} />
        <Kin x={960} y={130} txt="guess. don't look." t={W('f01', 'Got a')} size={84} color="#e8d0ff" t2={W('f01', 'Most people')} />
        <Kin x={960} y={130} txt="most people guess: $86" t={W('f01', 'Most people')} size={84} color="#8fc4e8" t2={T('f02')} />
        <Kin x={960} y={130} txt="the real number: $219 a month" t={W('f02', 'two hundred')} size={84} color="#ff8a7a" /></>}
      {flat && <><Kin x={960} y={110} txt="age 26 · would guess $80 too" t={T('f03', 0.1)} size={66} color="#e8e4ee" t2={T('o01')} />
        <Kin x={960} y={110} txt="Otto: a free trial with arms." t={W('o01', 'basically')} size={72} color="#e8d0ff" t2={T('f04')} />
        <Kin x={960} y={110} txt="$219 · every single month" t={W('f04', 'two hundred')} size={80} color="#ff8a7a" t2={T('f05')} />
        <Kin x={960} y={110} txt="not about cutting the fun. about ONE question." t={T('f05', 0.2)} size={64} color="#fff" /></>}</>}>
    {!flat && <><BG a="#241a34" b="#0b0a10" /><Motes n={26} color="#c9b6ff" o={0.2} /><Bubbles /><Floor y={880} c="#120f18" />
      <Bar x={760} y={820} h={220} c="#8fc4e8" lab="the guess" val={gp > 0.9 ? '$86' : undefined} p={gp} />
      <Bar x={1160} y={820} h={560} c={DEBT} lab="the real number" val={rp > 0.9 ? '$219' : undefined} p={rp} />
      {s > W('f02', 'two and a half') && <Kin x={1520} y={420} txt="×2.5" t={W('f02', 'two and a half')} size={120} color={GOLD} />}
      <g opacity={1 - gp}><text x={960} y={620} textAnchor="middle" fontFamily={HAND} fontSize={320} fill="#e8d0ff" opacity={0.85}>?</text></g></>}
    {flat && <><Room tone="blue" window={false} lamp={0.7} /><Motes n={14} color="#c9b6ff" o={0.2} /><Couch x={640} y={900} s={1.1} col="#4a5a7a" />
      <Hero x={600} y={900} mood={s > T('o01') ? 'shock' : 'smile'} pose={s < T('o01') ? 'hold' : 'down'} lookX={1} amt={spring(s, [T('o01')], 18, 6)} />
      <Screen x={1180} y={560} s={1.8}>{Tx(0, -40, 'FREE TRIAL', 18, '#3a3a5a')}{Tx(0, -8, '7 DAYS', 28, INK)}<rect x={-40} y={20} width={80} height={30} rx={15} fill={PAY} stroke={INK} strokeWidth={2} />{Tx(0, 41, 'STARTED', 15, '#fff')}</Screen>
      {s > T('o01') - 0.4 && <OttoT x={1240} y={900} s={0.85} t={T('o01') - 0.4} mood={s > T('f04') ? 'smug' : 'happy'} arms={s > T('f04') ? 1 + 10 * prog(s, T('f04', 0.3), 3) : 1} cards={s > T('f04')} puff={s > T('f04') ? prog(s, T('f04', 0.3), 3) * 0.5 : 0} lookX={-1} />}</>}
  </Stage>; };

// ===== 2 / 14. FINN on stage =====
const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn'); const a = outro ? T('f55') : T('f06');
  return <Stage cam={outro ? [[a, 960, 600, 1.05], [T2('f55'), 960, 580, 1.0]] : [[a, 960, 600, 1.12], [T2('f06'), 960, 580, 1.02]]}>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#100c16" /><Motes n={26} color="#c9b6ff" o={0.22} />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} /><ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Squash x={960} y={950} amt={spring(s, [a + 0.1, outro ? W('f55', 'irony') : W('f06', 'Subscriptions')], 18, 6)}><Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? 'happy' : 'smile'}
      pose={s < a + 1.6 ? 'wave' : !outro && s > W('f06', 'never feel') ? 'point' : outro && s > W('f55', 'irony') && s < W('f55', 'free though') ? 'shrug' : 'down'} lookX={!outro && s > W('f06', 'never feel') ? 1 : 0} /></Squash>
    {!outro && <><Kin x={960} y={130} txt="SUBSCRIBED." t={W('f06', 'Subscriptions')} size={120} color="#e8d0ff" />
      {s > W('f06', 'never feel') - 0.3 && <g transform={`translate(1500,640) scale(${pop(s, W('f06', 'never feel') - 0.3)})`}>{[0, 1, 2].map((i) => <SubCard key={i} x={(i - 1) * 90} y={(i - 1) * -60} i={i * 3} r={(i - 1) * 8} s={1.1} />)}</g>}</>}
    {outro && s > W('f55', 'Subscribe for') - 0.2 && <g transform={`translate(1500,330) scale(${0.8 + 0.2 * prog(s, W('f55', 'Subscribe for') - 0.2, 0.3) + spring(s, [W('f55', 'Subscribe for')], 20, 7) * 0.08})`} opacity={prog(s, W('f55', 'Subscribe for') - 0.2, 0.3)}>
      <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} />{Tx(0, 22, 'SUBSCRIBE', 64, '#fff')}</g>}
    {outro && s > W('f55', 'free though') - 0.3 && <g transform={`translate(1500,560) scale(${pop(s, W('f55', 'free though') - 0.3)})`}><rect x={-150} y={-40} width={300} height={80} rx={40} fill="#f6f3ea" stroke={INK} strokeWidth={4} />{Tx(0, 14, '$0.00 / month', 40, '#1e7a3e')}</g>}
    {outro && <g transform="translate(1560,960)"><Otto x={0} y={0} s={0.4} mood="happy" arms={5} lookX={-1} /></g>}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ===== 3. THE FREE TRIAL =====
export const TrialSc: React.FC = () => { const {s} = useSec(); const d8 = s >= T('f10'); const hug = s >= T('f11');
  return <Stage cam={hug ? [[T('f11'), 1000, 540, 1.05], [T('o03'), 1150, 540, 1.15]] : d8 ? [[T('f10'), 1000, 520, 1.0], [T('f10b'), 1100, 520, 1.08]] : [[T('f07'), 1000, 540, 1.0], [T('f08'), 1150, 520, 1.1], [T('y01'), 800, 560, 1.1], [T('o02'), 1150, 540, 1.12], [T('f09'), 960, 540, 1.0]]}
    over={<>{!d8 && <><Kin x={960} y={130} txt="7 days. no commitment. cancel anytime." t={T('f07', 0.1)} size={70} color="#cfe2ff" t2={T('f08')} />
        <Kin x={960} y={130} txt="why does FREE need your card?" t={W('f08', 'Why does')} size={80} color={GOLD} t2={T('y01')} />
        <Kin x={960} y={130} txt="doing nothing = saying YES." t={W('f09', 'Doing nothing')} size={86} color="#ff8a7a" /></>}
      {d8 && !hug && <><Kin x={960} y={120} txt="DAY 8 · −$15.99" t={T('f10', 0.02)} size={90} color="#ff8a7a" t2={T('f10b')} />
        <Kin x={960} y={120} txt={'not "you were charged". "welcome to premium!"'} t={W('f10b', 'Not your')} size={60} color="#e8d0ff" /></>}
      {hug && <Kin x={960} y={120} txt="arm #1. not tight. just a little hug." t={T('f11', 0.2)} size={70} color="#e8d0ff" />}</>}>
    <Room tone="blue" window={false} lamp={0.8} /><Motes n={16} color="#c9b6ff" o={0.2} /><Couch x={560} y={900} s={1.05} col="#4a5a7a" />
    {!d8 && <Screen x={1180} y={520}>{Tx(0, -60, 'FREE TRIAL', 17, '#3a3a5a')}{Tx(0, -28, '7 DAYS', 28, INK)}{Tx(0, 0, 'cancel anytime*', 11, '#5a5a7a')}
      <rect x={-40} y={20} width={80} height={30} rx={15} fill={s > W('f09', 'Doing') ? PAY : OTTO} stroke={INK} strokeWidth={2} />{Tx(0, 41, s > W('f09', 'Doing') ? 'STARTED' : 'START', 15, '#fff')}
      {s > W('f08', 'Your card') && <g transform={`scale(${pop(s, W('f08', 'Your card'))})`}><rect x={-42} y={58} width={84} height={30} rx={5} fill="#3a5a8a" stroke={INK} strokeWidth={2} />{Tx(0, 78, 'CARD ••42', 11, '#fff')}</g>}
      {Tx(0, 100, '*then $15.99/mo · auto-renews', 7, '#7a7a96')}</Screen>}
    {!d8 && s > W('f08', 'Your card') && s < W('f08', 'Your card') + 1 && <g transform={`translate(${interpolate(s, [W('f08', 'Your card'), W('f08', 'Your card') + 0.8], [620, 1180], clamp)},${interpolate(s, [W('f08', 'Your card'), W('f08', 'Your card') + 0.8], [760, 700], clamp)})`}>
      <rect x={-60} y={-38} width={120} height={76} rx={8} fill="#3a5a8a" stroke={INK} strokeWidth={4} /></g>}
    {!d8 && s > W('f09', 'Doing') && <Stamp x={1180} y={360} txt="YES" t={W('f09', 'Doing nothing') + 0.6} c={PAY} />}
    {d8 && <><Screen x={1180} y={520}>{Tx(0, -40, 'DAY 8', 24, INK)}{Tx(0, 0, '−$15.99', 26, DEBT)}</Screen>
      <g transform={`translate(1180,280) scale(${pop(s, T('f10', 0.05))})`}><Notif x={0} y={0} title={s > T('f10b') ? 'Welcome to PREMIUM!' : 'Payment: $15.99'} sub={s > T('f10b') ? 'enjoy all the features' : 'auto-renew'} /></g>
      <Confetti x={1180} y={280} t={T('f10b', 0.1)} />
      {s < T('f10b') && [0, 1, 2].map((i) => { const ox = 300 + i * 120; return <g key={i} opacity={prog(s, T('f10', 0.3 + i * 0.12), 0.3)}><Tx2 x={ox} y={460} t="✕" />{Tx(ox, 520, ['no bill', 'no cashier', 'no moment'][i], 30, '#cfcbd6')}</g>; })}</>}
    {(s > T('o02') - 0.4 || hug) && <OttoT x={hug ? 1100 : 1240} y={900} s={0.8} t={hug ? undefined : T('o02') - 0.4} mood={hug ? 'happy' : 'smug'} arms={hug ? 1 : 0.01} lookX={-1} hug={hug ? 0.3 : 0} />}
    {hug && <Wallet x={interpolate(s, [T('f11'), T('f11', 0.5)], [640, 840], clamp)} y={interpolate(s, [T('f11'), T('f11', 0.5)], [760, 700], clamp)} s={0.8} r={-10} />}
    <Hero x={560} y={900} mood={d8 ? 'neutral' : s > T('o02') ? 'smile' : 'happy'} pose={s > T('y01') && s < T('o02') ? 'shrug' : !d8 && s < T('y01') ? 'hold' : 'down'} lookX={1} amt={spring(s, [T('y01'), T('f11')], 18, 6)} />
  </Stage>; };
const Tx2: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => <text x={x} y={y} textAnchor="middle" fontFamily={HAND} fontSize={64} fill={DEBT} stroke={INK} strokeWidth={6} paintOrder="stroke">{t}</text>;

// ===== 4. THE ARMS (subscription creep) =====
export const ArmsSc: React.FC = () => { const {s} = useSec(); const think = s >= T('f16'); const small = s >= T('f15');
  const cues = [W('f12', 'Another show'), W('f12', 'Then music'), W('f12', 'second music'), W('f13', 'a gym'), W('f13', 'meal kit'), W('f14', 'A cloud'), W('f14', 'An app for'), W('f14', 'A news'), W('f14', 'A game'), W('f14', 'relax')];
  const arms = growArms(s, cues);
  const labels: [string, string][] = [['f12', 'Another show'], ['f12', 'Then music'], ['f12', 'second music'], ['f13', 'a gym'], ['f13', 'meal kit'], ['f14', 'A cloud'], ['f14', 'An app for'], ['f14', 'A news'], ['f14', 'A game'], ['f14', 'relax']];
  const names = ['another show', 'music', 'a 2nd music app', 'gym (went twice)', 'meal kit', 'photo cloud', 'photo app', 'news (1 article)', 'game pass', 'an app to relax about money'];
  const cur = labels.reduce((k, [id, w], i) => s >= W(id, w) ? i : k, -1);
  return <Stage cam={think ? [[T('f16'), 960, 540, 1.0]] : small ? [[T('f15'), 960, 540, 1.0]] : [[T('f12'), 1100, 560, 1.1], [T('f14'), 1060, 540, 1.0], [T('o04'), 1150, 540, 1.1]]}
    over={<>{!small && cur >= 0 && <Kin key={cur} x={960} y={130} txt={`+ ${names[cur]}`} t={W(labels[cur][0], labels[cur][1])} size={78} color="#e8d0ff" t2={T('o04')} />}
      {s > T('o04') && !small && <Kin x={960} y={130} txt="a hug that never ends." t={W('o04', 'hug')} size={80} color="#ff8fb0" />}
      {small && !think && <Kin x={960} y={130} txt="nobody panics over $11.99. that's the design." t={W('f15', 'Nobody')} size={66} color="#fff" />}
      {think && <Kin x={960} y={130} txt="small + monthly + forever = no thinking" t={T('f16', 0.4)} size={72} color={GOLD} />}</>}>
    <BG a="#2a1e3e" b="#0e0a16" /><Motes n={24} color="#e8d0ff" o={0.2} speed={2} /><Bubbles /><Floor y={900} c="#150f1e" />
    {!small && <><OttoT x={1240} y={900} s={0.9 + arms * 0.025} mood={s > T('o04') ? 'happy' : 'smug'} arms={arms} cards puff={arms / 11} lookX={-1} />
      <Hero x={460} y={900} mood={arms > 6 ? 'worried' : 'neutral'} pose={arms > 3 ? 'shrug' : 'down'} lookX={1} amt={spring(s, cues, 18, 6) * 0.6} />
      <g transform="translate(460,560)" opacity={prog(s, cues[3], 0.4)}><rect x={-110} y={-36} width={220} height={72} rx={36} fill="#2b2a31" stroke="#5a5866" strokeWidth={4} />{Tx(0, 12, `${Math.round(arms)} subs`, 38, '#e9e6f0')}</g></>}
    {small && !think && <>{[6, 1, 0, 8, 9, 10, 5].map((i, k) => <SubCard key={k} x={420 + k * 180} y={560 + Math.sin(s * 2 + k) * 14} s={1.1 * pop(s, T('f15', 0.2) + k * 0.25)} r={(k - 3) * 5} i={i} />)}
      <OttoT x={1600} y={900} s={0.55} mood="smug" arms={4} lookX={-1} /></>}
    {think && <><Card x={560} y={520} t={T('f16', 0.05)} h="BIG BUY" sub="→ you stop and think" w={560} c="#e8f4e2" />
      <Card x={1360} y={520} t={W('f16', 'A small one')} h="small · monthly · forever" sub="→ skips the thinking" w={620} c="#f4e2ee" />
      <g transform="translate(560,760)" opacity={prog(s, T('f16', 0.1), 0.4)}><rect x={-70} y={-60} width={140} height={120} rx={10} fill="#c8794e" stroke={INK} strokeWidth={5} />{Tx(0, 14, '$900', 40, '#fff')}</g>
      <g transform="translate(1360,760)" opacity={prog(s, W('f16', 'A small one'), 0.4)}><SubCard i={6} s={0.9} /></g></>}
  </Stage>; };

// ===== 5. WHY WE FORGET =====
export const WhySc: React.FC = () => { const {s} = useSec(); const r1 = s >= T('f17') && s < T('f18'); const r2 = s >= T('f18') && s < T('f19'); const r3 = s >= T('f19') && s < T('y02');
  const hero = s >= T('y02') && s < T('f21'); const guess = s >= T('f21');
  return <Stage cam={guess ? [[T('f21'), 960, 540, 1.0], [T('f21b'), 960, 540, 1.04]] : hero ? [[T('y02'), 800, 560, 1.12], [T('f20'), 960, 540, 1.0], [T('o05'), 1150, 540, 1.12]] : [[T('f17'), 960, 540, 1.0], [T('f19'), 960, 540, 1.02]]}
    over={<>{r1 && <Kin x={960} y={130} txt="1. no pain" t={W('f17', 'First')} size={96} color={GOLD} />}
      {r2 && <Kin x={960} y={130} txt="2. every charge is small" t={T('f18', 0.02)} size={90} color={GOLD} />}
      {r3 && <Kin x={960} y={130} txt="3. they're spread out" t={T('f19', 0.02)} size={90} color={GOLD} />}
      {hero && <><Kin x={960} y={130} txt="designed to be invisible" t={W('y02', 'designed')} size={84} color="#e8d0ff" t2={T('f20')} />
        <Kin x={960} y={130} txt="about 3 in 4: easy to forget recurring charges" t={W('f20', 'three out')} size={64} color="#fff" t2={T('o05')} />
        <Kin x={960} y={130} txt="shh." t={W('o05', 'Shh')} size={110} color="#e8d0ff" /></>}
      {guess && <><Kin x={960} y={130} txt="they remember the big 3 or 4" t={W('f21', 'remember')} size={78} color="#fff" t2={T('f21b')} />
        <Kin x={960} y={130} txt="so: add it up. all of it. in one place." t={T('f21b', 0.2)} size={76} color={GOLD} /></>}</>}>
    <BG a="#1e1a2e" b="#0b0a10" /><Motes n={20} color="#c9b6ff" o={0.18} /><Floor y={900} c="#120f18" />
    {r1 && <><g transform="translate(600,560)"><rect x={-150} y={-90} width={300} height={180} rx={12} fill="#9fd8a8" stroke={INK} strokeWidth={5} />{Tx(0, 18, 'CASH', 64, '#1e5a3a')}
        {Tx(0, 160, 'ouch: 7/10', 44, DEBT)}<rect x={-120} y={190} width={240} height={26} rx={13} fill="#2b2a31" /><rect x={-120} y={190} width={168 * prog(s, W('f17', 'Paying with cash'), 0.8)} height={26} rx={13} fill={DEBT} /></g>
      <g transform="translate(1320,560)" opacity={prog(s, W('f17', 'automatically'), 0.4)}><rect x={-150} y={-90} width={300} height={180} rx={12} fill="#d8d2f4" stroke={INK} strokeWidth={5} />{Tx(0, 18, 'AUTOPAY', 60, OTTO)}
        {Tx(0, 160, 'ouch: 0/10', 44, '#9fe8b4')}<rect x={-120} y={190} width={240} height={26} rx={13} fill="#2b2a31" /></g>
      {s > W('f17', 'only notices') && <Kin x={960} y={880} txt="your brain only notices pain." t={W('f17', 'only notices')} size={56} color="#fff3d6" />}</>}
    {r2 && <>{SUBS.map((d, i) => { const merge = prog(s, W('f18', 'Never all'), 1.2); const x0 = 260 + (i % 6) * 280, y0 = 420 + Math.floor(i / 6) * 220;
        return <g key={i} transform={`translate(${x0 + (960 - x0) * merge * 0.15},${y0})`} opacity={pop(s, T('f18', 0.05) + i * 0.08)}><circle r={62} fill="#f2c14e" stroke={INK} strokeWidth={4} />{Tx(0, 12, `$${d.p.toFixed(0)}`, 36, '#6a4a0a')}</g>; })}
      {s > W('f18', 'one big') && <g transform={`translate(960,800) scale(${pop(s, W('f18', 'one big'))})`}><text x={0} y={0} textAnchor="middle" fontFamily={HAND} fontSize={96} fill={DEBT} stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={0.35}>$219?</text>
        <path d="M-150,-40 L150,10" stroke={DEBT} strokeWidth={8} /></g>}</>}
    {r3 && <g transform="translate(960,560)"><rect x={-420} y={-260} width={840} height={520} rx={14} fill="#f6f3ea" stroke={INK} strokeWidth={6} /><rect x={-420} y={-260} width={840} height={70} rx={14} fill={OTTO} stroke={INK} strokeWidth={6} />{Tx(0, -212, 'THIS MONTH', 40, '#fff')}
      {Array.from({length: 30}, (_, d) => { const x = -360 + (d % 7) * 120, y = -140 + Math.floor(d / 7) * 90; const hit = [2, 11, 28].indexOf(d); const on = hit >= 0 && s > W('f19', ['third', 'twelfth', 'twenty-ninth'][hit]);
        return <g key={d}><rect x={x - 50} y={y - 36} width={100} height={76} rx={8} fill={on ? '#ffe0e6' : '#fff'} stroke="#cfc8b8" strokeWidth={2} />{Tx(x - 30, y - 10, `${d + 1}`, 22, '#8a8476', 'start')}
          {on && <g transform={`translate(${x},${y + 14}) scale(${pop(s, W('f19', ['third', 'twelfth', 'twenty-ninth'][hit]))})`}><circle r={20} fill={DEBT} stroke={INK} strokeWidth={3} />{Tx(0, 8, '$', 24, '#fff')}</g>}</g>; })}</g>}
    {hero && <><Hero x={520} y={900} mood={s > T('f20') ? 'worried' : 'shock'} pose={s < T('f20') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y02')], 18, 6)} />
      {s > W('f20', 'three out') && [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${880 + i * 130},560) scale(${pop(s, W('f20', 'three out') + i * 0.12)})`}><Egg x={0} y={110} s={0.4} mood={i < 3 ? 'worried' : 'smile'} />{i < 3 && Tx(0, -80, '?', 54, GOLD)}</g>)}
      <g opacity={0.35 + 0.65 * prog(s, T('o05') - 0.4, 0.4)}><OttoT x={1500} y={900} s={0.7} mood="smug" arms={8} cards lookX={-1} /></g></>}
    {guess && <><Bar x={700} y={820} h={220} c="#8fc4e8" lab="remembered" val="$86" p={prog(s, T('f21'), 0.6)} />
      <g opacity={interpolate(s, [W('f21', 'hiding'), W('f21', 'hiding') + 0.8], [0.2, 1], clamp)}><Bar x={1220} y={820} h={540} c={DEBT} lab="hiding" val="$219" p={prog(s, T('f21'), 1)} /></g>
      <OttoT x={1520} y={900} s={0.6} mood="smug" arms={11} lookX={-1} /></>}
  </Stage>; };

// ===== 6. THE NUMBER (adding it up) =====
export const NumberSc: React.FC = () => { const {s} = useSec(); const diner = s < T('f23'); const bank = s >= T('f23') && s < T('f24'); const rec = s >= T('f24') && s < T('f26'); const sand = s >= T('f26');
  const n = interpolate(s, [T('f24', 0.05), T('f24', 0.9)], [0, 11], clamp);
  return <Stage cam={sand ? [[T('f26'), 960, 540, 1.0], [T('f26b'), 820, 560, 1.08]] : rec ? [[T('f24'), 960, 540, 1.0], [T('y04'), 880, 560, 1.05], [T('o06'), 1060, 540, 1.05]] : bank ? [[T('f23'), 1000, 520, 1.05]] : [[T('f22'), 960, 560, 1.05], [T('y03'), 760, 580, 1.15]]}
    over={<>{diner && <Kin x={960} y={120} txt="the friend's question" t={T('f22', 0.1)} size={70} color="#fff3d6" t2={T('y03')} />}
      {bank && <Kin x={960} y={120} txt="the boring thing that changes everything" t={T('f23', 0.1)} size={68} color="#fff" />}
      {rec && <><Kin x={960} y={110} txt="$2,627 a year" t={T('f25', 0.02)} size={84} color="#ff8a7a" t2={W('f25', 'ten years')} />
        <Kin x={960} y={110} txt="10 years: $26,267. a (used) car." t={W('f25', 'ten years')} size={78} color="#ff8a7a" t2={T('y04')} /></>}
      {sand && <><Kin x={960} y={120} txt="1 sandwich photo · 3 years · $575.64" t={W('f26', 'Fifteen')} size={70} color="#ff8a7a" t2={T('f26b')} />
        <Kin x={960} y={120} txt="not mad at them. mad nobody asked." t={W('f26b', 'mad that')} size={70} color="#fff" /></>}</>}>
    <Room tone="warm" window={false} lamp={1} /><Motes n={14} color={WARM} o={0.18} />
    {diner && <><rect x={420} y={700} width={1100} height={30} rx={8} fill="#b8845a" stroke={INK} strokeWidth={4} /><path d="M520,730 L520,900 M1420,730 L1420,900" stroke="#5a4a3a" strokeWidth={14} />
      <Hero x={620} y={900} mood={s > T('y03') ? 'worried' : 'neutral'} pose={s > T('y03') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('y03')], 18, 6)} />
      <Egg x={1320} y={900} look="friend" mood="smile" pose={s < T('y03') ? 'point' : 'down'} lookX={-1} />
      {s > W('y03', 'Eighty') && <Kin x={620} y={430} txt="$80? $90?" t={W('y03', 'Eighty')} size={80} color="#fff3d6" />}</>}
    {bank && <><Screen x={1100} y={560} s={2.6}>{Tx(0, -76, 'BANK · last 3 months', 9, '#3a3a5a')}
        {Array.from({length: 9}, (_, i) => { const y = -58 + i * 18 - ((s - T('f23')) * 18) % 18; const rep = i % 2 === 0;
          return <g key={i}><rect x={-46} y={y} width={92} height={15} rx={3} fill={rep && s > W('f23', 'wrote down') ? '#ffe0e6' : '#fff'} />{Tx(-42, y + 11, rep ? SUBS[i].name.toLowerCase() : ['coffee', 'groceries', 'rent', 'gas'][i % 4], 8, INK, 'start')}{Tx(42, y + 11, rep ? `$${SUBS[i].p}` : '$24.10', 8, INK, 'end')}</g>; })}</Screen>
      <Hero x={560} y={900} mood="determined" pose="hold" lookX={1} />
      <g transform="translate(560,500)" opacity={prog(s, W('f23', 'wrote down'), 0.4)}><rect x={-120} y={-80} width={240} height={160} fill="#fbf8f0" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-90,${-50 + i * 32} L${60 - i * 10},${-50 + i * 32}`} stroke="#2a3a8a" strokeWidth={4} strokeDasharray="200" strokeDashoffset={200 * (1 - prog(s, W('f23', 'wrote down') + i * 0.3, 0.4))} />)}</g></>}
    {rec && <><Receipt x={760} y={260} s={0.88} n={n} total={prog(s, W('f24', 'Two hundred'), 0.3)} />
      {s > T('f25') && <g transform={`translate(1360,560) scale(${pop(s, W('f25', 'ten years'))})`}><path d="M-160,0 L-120,-70 L80,-70 L140,0 L180,0 L180,60 L-180,60 L-180,0 Z" fill="#5a8ac8" stroke={INK} strokeWidth={5} /><circle cx={-100} cy={64} r={30} fill="#2a2a32" /><circle cx={110} cy={64} r={30} fill="#2a2a32" />{Tx(0, 40, 'USED', 36, '#fff')}</g>}
      <Hero x={380} y={900} mood={s > T('y04') ? 'angry' : 'shock'} pose={s > T('y04') && s < T('o06') ? 'point' : 'down'} lookX={1} amt={spring(s, [T('y04')], 18, 6)} />
      <OttoT x={1500} y={900} s={0.75} mood={s > T('o06') ? 'happy' : 'smug'} arms={11} cards={false} puff={0.6} lookX={-1} /></>}
    {sand && <><g transform="translate(1120,520)"><rect x={-220} y={-180} width={440} height={360} rx={18} fill="#f6f3ea" stroke={INK} strokeWidth={6} /><rect x={-190} y={-150} width={380} height={250} fill="#cfe2ff" stroke={INK} strokeWidth={3} />
        <g transform="translate(0,20)"><path d="M-110,40 L0,-80 L110,40 Z" fill="#e8c27a" stroke={INK} strokeWidth={4} /><path d="M-96,24 L96,24" stroke="#5fd08a" strokeWidth={10} /><path d="M-90,12 L90,12" stroke="#e85a5a" strokeWidth={8} /></g>
        {Tx(0, 150, 'photo app · used once', 32, INK)}</g>
      <Stamp x={1120} y={760} txt="$575.64" t={W('f26', 'Five hundred')} />
      <Hero x={520} y={900} mood={s > T('f26b') ? 'determined' : 'shock'} pose={s > W('f26', 'one sandwich') && s < T('f26b') ? 'chin' : 'down'} lookX={1} amt={spring(s, [W('f26', 'one sandwich')], 18, 6)} /></>}
  </Stage>; };

// ===== 7. THE TRICKS =====
export const TricksSc: React.FC = () => { const {s} = useSec();
  const tr: [string, string, string][] = [['f27', 'price creep', '$15.99 → $17.99'], ['f28', 'the yearly renewal', 'all 12 months in one go'], ['f29', 'easy in, hard out', '1 tap vs 6 screens'], ['f30', 'the pause button', 'it quietly starts again'], ['f31', 'hiding in the app store', 'says "APP STORE", not a name']];
  const cur = tr.reduce((k, [id], i) => s >= T(id) ? i : k, 0);
  return <Stage cam={[[T('f27'), 960, 540, 1.0], [T('o07'), 990, 550, 1.04], [T('f29'), 960, 540, 1.0], [T('o08'), 990, 550, 1.04], [T('f31'), 960, 540, 1.0]]}
    over={<><Kin key={cur} x={960} y={120} txt={`trick ${cur + 1}: ${tr[cur][1]}`} t={T(tr[cur][0])} size={80} color={GOLD} /></>}>
    <BG a="#2a1830" b="#0e0a12" /><Motes n={20} color="#ff8fb0" o={0.16} /><Floor y={900} c="#140e18" />
    {/* the five trick cards on the left, current one lit */}
    {tr.map(([id, h], i) => { const p = pop(s, T(id)); return p > 0 ? <g key={id} transform={`translate(330,${280 + i * 120}) scale(${p * (i === cur ? 1.06 : 0.94)})`} opacity={i === cur ? 1 : 0.5}>
      <rect x={-230} y={-46} width={460} height={92} rx={14} fill={i === cur ? '#f6f3ea' : '#3a3240'} stroke={INK} strokeWidth={4} />{Tx(-200, 12, `${i + 1}. ${h}`, 34, i === cur ? INK : '#cfcbd6', 'start')}</g> : null; })}
    {cur === 0 && <g transform="translate(1150,560)"><g transform={`translate(0,${-prog(s, W('f27', 'goes up'), 1.2) * 120})`}><rect x={-150} y={-60} width={300} height={120} rx={14} fill="#f6f3ea" stroke={INK} strokeWidth={5} />
        {Tx(0, 22, s > W('f27', 'goes up') + 1.2 ? '$17.99' : s > W('f27', 'goes up') + 0.6 ? '$16.99' : '$15.99', 64, s > W('f27', 'goes up') + 0.6 ? DEBT : INK)}</g>
      <path d="M200,120 L200,-120 M170,-90 L200,-120 L230,-90" stroke={DEBT} strokeWidth={10} fill="none" opacity={prog(s, W('f27', 'goes up'), 0.4)} />
      <g transform="translate(0,220)" opacity={prog(s, W('f27', 'email'), 0.4)}><rect x={-140} y={-50} width={280} height={100} rx={8} fill="#e8e4ee" stroke={INK} strokeWidth={4} /><path d="M-140,-50 L0,10 L140,-50" stroke={INK} strokeWidth={4} fill="none" />{Tx(0, 80, 'unopened', 30, '#a8a2b0')}</g></g>}
    {cur === 1 && <><g transform="translate(1050,520)"><rect x={-200} y={-180} width={400} height={360} rx={14} fill="#f6f3ea" stroke={INK} strokeWidth={6} /><rect x={-200} y={-180} width={400} height={80} rx={14} fill={DEBT} stroke={INK} strokeWidth={6} />
        {Tx(0, -126, 'TOMORROW', 44, '#fff')}{Tx(0, 0, 'RENEWS', 56, INK)}{Tx(0, 90, '$119.99 / year', 52, DEBT)}</g>
      {s > T('o07') - 0.3 && <><OttoT x={1560} y={900} s={0.7} t={T('o07') - 0.3} mood="happy" arms={6} lookX={-1} /><PartyHat x={1560} y={900 - 0.7 * 290 * 1.0} s={0.6} /><Confetti x={1560} y={500} t={T('o07')} /></>}</>}
    {cur === 2 && <g transform="translate(1180,540)"><g transform="translate(-300,0)"><rect x={-110} y={-70} width={220} height={140} rx={70} fill={PAY} stroke={INK} strokeWidth={5} />{Tx(0, 16, 'SIGN UP', 44, '#fff')}{Tx(0, 130, '1 tap', 40, '#9fe8b4')}</g>
      {['menu', 'sub-menu', 'survey', 'offer', 'offer 2', 'call us'].map((m, i) => { const p = pop(s, W('f29', ['a menu', 'sub-menu', 'survey', 'a special', 'second special', 'phone call'][i])); return p > 0 ? <g key={i} transform={`translate(${60 + (i % 3) * 190},${-120 + Math.floor(i / 3) * 170}) scale(${p})`}>
        <rect x={-80} y={-50} width={160} height={100} rx={10} fill={i === 5 ? '#ffe0e6' : '#e8e4ee'} stroke={INK} strokeWidth={4} />{Tx(0, 12, m, 32, INK)}{i < 5 && <path d="M86,0 L104,0" stroke="#cfcbd6" strokeWidth={5} />}</g> : null; })}
      {Tx(250, 250, '…to CANCEL', 40, '#ff8a7a')}</g>}
    {cur === 3 && <><g transform="translate(1080,540)"><circle r={140} fill="#f6f3ea" stroke={INK} strokeWidth={6} />
        {s < W('f30', 'quietly starts') ? <g><rect x={-50} y={-60} width={34} height={120} rx={6} fill={OTTO} /><rect x={16} y={-60} width={34} height={120} rx={6} fill={OTTO} /></g>
          : <path d="M-40,-70 L70,0 L-40,70 Z" fill={DEBT} transform={`scale(${pop(s, W('f30', 'quietly starts'))})`} />}
        {Tx(0, 220, s < W('f30', 'quietly starts') ? 'PAUSED' : 'RESUMED · −$15.99', 44, s < W('f30', 'quietly starts') ? '#cfcbd6' : '#ff8a7a')}</g>
      {s > T('o08') - 0.3 && <OttoT x={1580} y={900} s={0.65} t={T('o08') - 0.3} mood="smug" arms={6} lookX={-1} />}</>}
    {cur === 4 && <g transform="translate(1180,540)"><rect x={-300} y={-200} width={600} height={400} rx={14} fill="#fbf8f0" stroke={INK} strokeWidth={5} />{Tx(0, -140, 'CARD STATEMENT', 40, INK)}
      {['COFFEE', 'APP STORE', 'GROCERY', 'APP STORE', 'APP STORE'].map((r, i) => <g key={i}><rect x={-270} y={-110 + i * 60} width={540} height={50} rx={6} fill={r === 'APP STORE' && s > W('f31', 'They just say') ? '#ffe0e6' : '#fff'} />
        {Tx(-250, -76 + i * 60, r, 32, INK, 'start')}{Tx(250, -76 + i * 60, ['$4.50', '$9.99', '$62.10', '$11.99', '$2.99'][i], 32, INK, 'end')}</g>)}
      {s > W('f31', 'They just say') && Tx(0, 260, '…but which app?', 44, '#ff8a7a')}</g>}
  </Stage>; };

// ===== 8. IDA =====
export const IdaSc: React.FC = () => { const {s} = useSec(); const q = s >= T('i02'); const leak = s >= T('i03'); const love = s >= T('i04'); const doubt = s >= T('f35'); const paper = s >= T('f36');
  return <Stage cam={paper ? [[T('f36'), 1000, 560, 1.0]] : doubt ? [[T('f35'), 960, 560, 1.0], [T('i05'), 1100, 590, 1.05]] : love ? [[T('i04'), 1100, 590, 1.05]] : leak ? [[T('i03'), 1100, 590, 1.05], [T('f34'), 960, 560, 1.0]] : q ? [[T('i02'), 1100, 580, 1.0], [T('y05'), 800, 600, 1.08]]
    : [[T('f32'), 960, 560, 0.95], [T('i01'), 1250, 600, 1.08], [T('f32b'), 1000, 580, 1.0], [T('f33'), 1300, 600, 1.1]]}
    over={<>{!q && <><Kin x={960} y={110} txt="Ida · library · 41 years" t={T('f32', 0.1)} size={70} color="#5a3a26" t2={T('i01')} />
        <Kin x={960} y={110} txt="fine to borrow. terrible to forget." t={W('i01', 'Fine')} size={72} color="#7a2a5a" t2={T('f32b')} />
        <Kin x={960} y={110} txt="books send reminders. subscriptions don't." t={W('f32b', 'Subscriptions never')} size={64} color="#5a3a26" t2={T('f33')} />
        <Kin x={960} y={110} txt="use it · or just keep it?" t={W('f33', 'difference')} size={74} color="#7a2a5a" /></>}
      {q && !leak && <Kin x={960} y={110} txt="ONE QUESTION" t={T('i02', 0.05)} size={80} color="#7a2a5a" />}
      {leak && !love && <><Kin x={960} y={110} txt="no? it's a LEAK." t={W('i03', 'leak')} size={90} color="#b8402a" t2={T('f34')} />
        <Kin x={960} y={110} txt="now it must convince you to KEEP it." t={W('f34', 'Ida')} size={68} color="#1e5a3a" /></>}
      {love && !doubt && <Kin x={960} y={110} txt="keep what you love. love it on purpose." t={T('i04', 0.3)} size={70} color="#7a2a5a" />}
      {doubt && !paper && <Kin x={960} y={110} txt="in doubt? cancel. you can always come back." t={T('f35', 0.1)} size={66} color="#1e5a3a" />}
      {paper && <Kin x={960} y={110} txt="write the list on PAPER." t={T('f36', 0.2)} size={84} color="#7a2a5a" />}</>}>
    <Library /><Motes n={18} color={WARM} o={0.22} />
    {!q && s > T('f32b') && s < T('f33') && <g transform={`translate(780,560) scale(${pop(s, T('f32b', 0.2))})`}><rect x={-160} y={-110} width={320} height={220} fill="#f4e8c8" stroke={INK} strokeWidth={5} />{Tx(0, -50, 'DATE DUE', 40, '#7a2a5a')}{Tx(0, 20, 'in 3 weeks', 44, INK)}<path d="M-120,60 L120,60" stroke="#c8b890" strokeWidth={3} /></g>}
    {q && !leak && <g transform={`translate(960,480) scale(${pop(s, T('i02', 0.2))})`}><rect x={-360} y={-150} width={720} height={300} rx={14} fill="#fbf8f0" stroke={INK} strokeWidth={5} />
      {Tx(0, -60, 'If it charged you TODAY,', 50, INK)}{Tx(0, 10, 'for the very first time,', 44, '#5a6070')}{Tx(0, 80, 'would you sign up again?', 50, '#7a2a5a')}</g>}
    {leak && !love && <g>{[0, 1, 2].map((k) => { const u = ((s - T('i03')) * 1.2 + k / 3) % 1; return <path key={k} d="M0,0 Q-16,24 0,34 Q16,24 0,0 Z" transform={`translate(${800 + k * 60},${380 + u * 380})`} fill="#5ac8e8" stroke={INK} strokeWidth={3} opacity={1 - u} />; })}
      {s > T('f34') && <g transform="translate(800,520)"><g transform={`translate(${-prog(s, W('f34', 'Right now'), 0.5) * 160},0)`}><rect x={-140} y={-60} width={280} height={120} rx={12} fill="#e8e4ee" stroke={INK} strokeWidth={4} />{Tx(0, -8, 'BEFORE', 34, '#7a7486')}{Tx(0, 34, 'convince me to cancel', 24, INK)}</g>
        <g transform={`translate(${prog(s, W('f34', 'Ida'), 0.5) * 200},0) scale(${pop(s, W('f34', 'Ida'))})`}><rect x={-140} y={-60} width={280} height={120} rx={12} fill="#e2f4e6" stroke={INK} strokeWidth={4} />{Tx(0, -8, 'NOW', 34, '#1e7a3e')}{Tx(0, 34, 'convince me to keep', 24, INK)}</g></g>}</g>}
    {love && !doubt && <g transform={`translate(800,520) scale(${pop(s, T('i04', 0.3))})`}><path d="M0,60 C-120,-20 -80,-120 0,-60 C80,-120 120,-20 0,60 Z" fill="#ff8fb0" stroke={INK} strokeWidth={6} /><rect x={-130} y={-190} width={260} height={64} rx={12} fill="#fbf8f0" stroke={INK} strokeWidth={4} />{Tx(0, -144, 'on purpose', 44, '#7a2a5a')}</g>}
    {doubt && !paper && <g transform="translate(780,520)"><g transform={`scale(${pop(s, T('f35', 0.2))})`}><rect x={-60} y={-80} width={120} height={160} rx={6} fill="#3a6a9a" stroke={INK} strokeWidth={5} />{Tx(0, 10, 'RETURN', 26, '#f4e8c8')}</g>
      <path d={`M80,0 L${80 + 160 * prog(s, W('f35', 'sign up again'), 0.6)},0`} stroke="#1e7a3e" strokeWidth={8} /><g transform={`translate(300,0) scale(${pop(s, W('f35', 'sign up again'))})`}><rect x={-60} y={-80} width={120} height={160} rx={6} fill="#3a6a9a" stroke={INK} strokeWidth={5} />{Tx(0, 10, 'BORROW', 26, '#f4e8c8')}</g></g>}
    {paper && <g transform={`translate(800,540) rotate(-3) scale(${pop(s, T('f36', 0.2))})`}><rect x={-200} y={-200} width={400} height={400} fill="#fbf8f0" stroke={INK} strokeWidth={5} />{Tx(0, -140, 'MY SUBSCRIPTIONS', 32, INK)}
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-160,${-90 + i * 50} L${120 - (i % 3) * 40},${-90 + i * 50}`} stroke="#2a3a8a" strokeWidth={4} strokeDasharray="300" strokeDashoffset={300 * (1 - prog(s, T('f36', 0.3) + i * 0.25, 0.4))} />)}</g>}
    <IdaT x={1660} y={900} s={1.0} lookX={-1} book={!q} />
    {(q || s > T('i01')) && <Hero x={420} y={900} mood={leak ? 'determined' : 'neutral'} pose={s > T('y05') && s < T('i03') ? 'shrug' : paper ? 'hold' : 'down'} lookX={1} amt={spring(s, [T('y05'), T('i03')], 18, 6)} />}
  </Stage>; };

// ===== 9. THE CUT =====
export const CutSc: React.FC = () => { const {s} = useSec(); const how = s >= T('f39'); const offer = s >= T('f40');
  const CANCEL = [3, 4, 0, 2, 6, 8];
  const ct = [W('f37', 'The gym'), W('f37', 'The meal'), W('f37', 'Two shows'), W('f37', 'No and no'), W('f37', 'The money app'), T('f37', 0.95)];
  const g: number[] = Array(11).fill(0); CANCEL.forEach((i, k) => { g[i] = prog(s, ct[k], 0.6); }); const left = 11 - g.reduce((a, b) => a + b, 0);
  return <Stage cam={how && !offer ? [[T('f39'), 960, 540, 1.0]] : offer ? [[T('f40'), 1000, 540, 1.0], [T('o10'), 1060, 550, 1.06]] : [[T('f37'), 1060, 540, 1.0], [T('o09'), 1200, 540, 1.12], [T('y06'), 800, 560, 1.1], [T('f38'), 960, 540, 1.0]]}
    over={<>{!how && <><Kin x={960} y={110} txt="11 questions." t={T('f37', 0.05)} size={80} color="#fff" t2={T('o09')} />
        <Kin x={960} y={110} txt="+$155.94 a month · ≈ $1,871 a year" t={W('f38', 'A hundred')} size={70} color="#9fe8b4" /></>}
      {how && !offer && <Kin x={960} y={110} txt="how he cancelled" t={T('f39', 0.05)} size={80} color="#fff" />}
      {offer && <Kin x={960} y={110} txt="a cheaper leak is still a leak." t={W('f40', 'A cheaper')} size={78} color="#ff8a7a" />}</>}>
    <Room tone="dawn" window={false} lamp={0.8} /><Motes n={18} color="#ffd8b0" o={0.2} />
    {!how && <><OttoT x={1240} y={900} s={0.95 - (11 - left) * 0.025} mood={s > T('o09') ? 'plead' : s > ct[0] ? 'shock' : 'smug'} arms={11} cards gone={g} puff={left / 11 * 0.6} lookX={-1} />
      {CANCEL.map((i, k) => { const u = prog(s, ct[k], 0.9); return u > 0 && u < 1 ? <g key={k} opacity={1 - u} transform={`translate(${880 - k * 50},${380 - u * 80})`}><SubCard i={i} s={0.9} no={u * 3} r={-8 + k * 4} /></g> : null; })}
      {CANCEL.map((_, k) => <Kin key={k} x={300 + (k % 3) * 180} y={340 + Math.floor(k / 3) * 90} txt="NO." t={ct[k]} size={64} color={DEBT} t2={T('f38')} rot={(k - 2) * 5} />)}
      {s > T('f38') && <Kin x={560} y={420} txt="+$155.94" t={W('f38', 'A hundred')} size={110} color={PAY} />}
      <Hero x={460} y={900} mood={s > T('f38') ? 'happy' : 'determined'} band={s > T('f37', 0.3)} pose={s > T('f37', 0.2) && s < T('o09') ? 'point' : s > T('y06') && s < T('f38') ? 'shrug' : 'down'} lookX={1} amt={spring(s, [T('f37', 0.2), T('y06')], 18, 6)} /></>}
    {how && !offer && <g>{[['card', ['website', 'account', 'subscription', 'cancel'], 360], ['app store', ['settings', 'your name', 'subscriptions', 'cancel'], 660]].map(([lab, steps, y], r) =>
        <g key={r} transform={`translate(0,${y})`}>{Tx(200, 14, lab as string, 44, '#e8d0ff', 'start')}{(steps as string[]).map((st, i) => { const t0 = r ? W('f39', 'phone') + i * 0.6 : W('f39', 'each website') + i * 0.6; const p = pop(s, t0);
          return p > 0 ? <g key={i} transform={`translate(${560 + i * 300},0) scale(${p})`}><rect x={-125} y={-40} width={250} height={80} rx={40} fill={i === 3 ? DEBT : '#f6f3ea'} stroke={INK} strokeWidth={4} />{Tx(0, 12, st, 34, i === 3 ? '#fff' : INK)}
            {i < 3 && <path d="M135,0 L165,0 M155,-10 L165,0 L155,10" stroke="#cfcbd6" strokeWidth={5} fill="none" />}</g> : null; })}</g>)}</g>}
    {offer && <><g transform={`translate(900,520) rotate(-4) scale(${pop(s, W('f40', 'half price'))})`}><rect x={-260} y={-130} width={520} height={260} rx={18} fill="#fff27a" stroke={INK} strokeWidth={6} />{Tx(0, -40, 'WAIT! DON\'T GO!', 50, INK)}{Tx(0, 40, '50% OFF · 3 months', 54, DEBT)}</g>
      <Stamp x={900} y={540} txt="STILL A LEAK" t={W('f40', 'A cheaper')} r={-14} />
      <OttoT x={1480} y={900} s={0.65} mood={s > T('o10') ? 'sad' : 'plead'} arms={5} cards gone={[]} lookX={-1} />
      <Hero x={460} y={900} mood="determined" band pose={s > W('f40', 'He said no') && s < T('o10') ? 'guard' : 'down'} lookX={1} /></>}
  </Stage>; };

// ===== 10. THE RULES =====
export const RulesSc: React.FC = () => { const {s} = useSec(); const hab = s >= T('f43'); const disp = s >= T('f44'); const fam = s >= T('f44b');
  return <Stage cam={fam ? [[T('f44b'), 960, 540, 1.0]] : disp ? [[T('f44'), 960, 540, 1.0]] : hab ? [[T('f43'), 960, 540, 1.0], [T('i06'), 1120, 570, 1.05]] : [[T('f41'), 960, 540, 1.0], [T('f42'), 1000, 540, 1.02]]}
    over={<>{!hab && <><Kin x={960} y={110} txt="isn't there a law?" t={T('f41', 0.02)} size={84} color="#fff" t2={W('f41', 'In twenty')} />
        <Kin x={960} y={110} txt="2024: 'click to cancel' rule announced" t={W('f41', 'In twenty')} size={66} color="#9fe8b4" t2={T('f42')} />
        <Kin x={960} y={110} txt="2025: a court blocked it" t={T('f42', 0.05)} size={76} color="#ff8a7a" t2={W('f42', 'Some states')} />
        <Kin x={960} y={110} txt="some states have their own rules" t={W('f42', 'Some states')} size={70} color="#e8d0ff" /></>}
      {hab && !disp && <Kin x={960} y={110} txt="laws are nice. habits are faster." t={W('f43', 'best protection')} size={76} color={GOLD} />}
      {disp && !fam && <Kin x={960} y={110} txt="won't let you leave? screenshot → dispute" t={T('f44', 0.1)} size={68} color="#fff" />}
      {fam && <Kin x={960} y={110} txt="shared plans: is someone still using it?" t={T('f44b', 0.2)} size={68} color="#e8d0ff" />}</>}>
    <BG a="#18223a" b="#0a0c14" /><Motes n={20} color="#9fc4ff" o={0.16} /><Floor y={900} c="#10131c" />
    {!hab && <g transform="translate(960,520)"><path d="M-600,0 L600,0" stroke="#5a6478" strokeWidth={8} />
      {[['2024', 'rule announced', '#9fe8b4', W('f41', 'In twenty')], ['2025', 'court blocks it', '#ff8a7a', T('f42', 0.05)], ['now', 'states: own rules', '#e8d0ff', W('f42', 'Some states')]].map(([y, l, c, t], i) => { const p = pop(s, t as number);
        return p > 0 ? <g key={i} transform={`translate(${-400 + i * 400},0) scale(${p})`}><circle r={30} fill={c as string} stroke={INK} strokeWidth={5} />{Tx(0, -60, y as string, 60, c as string)}{Tx(0, 90, l as string, 40, '#e8e4ee')}</g> : null; })}
      {s > T('f42', 0.05) && <Stamp x={0} y={-10} txt="BLOCKED" t={T('f42', 0.15)} size={48} r={-10} />}
      {s > W('f42', 'California') && <g transform={`translate(400,230) scale(${pop(s, W('f42', 'California'))})`}><rect x={-200} y={-40} width={400} height={80} rx={40} fill="#f6f3ea" stroke={INK} strokeWidth={4} />{Tx(0, 14, 'e.g. California: cancel online', 30, INK)}</g>}</g>}
    {hab && !disp && <>{['a list', 'a calendar', 'Ida\'s question'].map((l, i) => <Card key={i} x={420 + i * 420} y={520} t={W('f43', ['a list', 'a calendar', "Ida's"][i])} h={l} w={360} r={(i - 1) * 3} />)}
      <IdaT x={1660} y={900} s={0.9} lookX={-1} /></>}
    {disp && !fam && <><g transform={`translate(640,520) scale(${pop(s, W('f44', 'screenshot'))})`}><rect x={-120} y={-200} width={240} height={400} rx={24} fill="#16161a" stroke={INK} strokeWidth={5} /><rect x={-104} y={-180} width={208} height={360} rx={10} fill="#cfe2ff" />
        {Tx(0, -60, 'CANCELLED', 34, '#1e7a3e')}{Tx(0, -10, 'confirmation', 24, INK)}{Tx(0, 24, '#A3F9-22', 24, INK)}<rect x={-104} y={-180} width={208} height={360} fill="#fff" opacity={interpolate(s, [W('f44', 'screenshot'), W('f44', 'screenshot') + 0.3], [0.9, 0], clamp)} /></g>
      <path d="M800,520 L1040,520 M1010,490 L1040,520 L1010,550" stroke="#cfcbd6" strokeWidth={8} fill="none" opacity={prog(s, W('f44', 'call your bank'), 0.4)} />
      <g transform={`translate(1300,520) scale(${pop(s, W('f44', 'call your bank'))})`}><path d="M-200,-40 L0,-150 L200,-40 Z" fill="#cfcbd6" stroke={INK} strokeWidth={5} /><rect x={-180} y={-40} width={360} height={200} fill="#e8e4ee" stroke={INK} strokeWidth={5} />
        {[-120, -40, 40, 120].map((cx) => <rect key={cx} x={cx - 14} y={-30} width={28} height={180} fill="#cfcbd6" stroke={INK} strokeWidth={3} />)}{Tx(0, 230, 'BANK: DISPUTE', 44, GOLD)}</g></>}
    {fam && <g transform="translate(960,540)">{[0, 1, 2, 3].map((i) => { const used = i !== 2; return <g key={i} transform={`translate(${-450 + i * 300},0) scale(${pop(s, T('f44b', 0.2) + i * 0.2)})`}>
      <Egg x={0} y={150} s={0.55} mood={used ? 'smile' : 'tired'} look={i === 1 ? 'friend' : 'you'} />{Tx(0, -150, used ? 'uses it' : 'moved away in 2023', 30, used ? '#9fe8b4' : '#ff8a7a')}</g>; })}
      {s > W('f44b', 'still using') && <Stamp x={150} y={-40} txt="?" t={W('f44b', 'still using')} size={80} r={0} c={GOLD} />}</g>}
  </Stage>; };

// ===== 11. FIVE MOVES (+ Ida's sixth) =====
export const Moves: React.FC = () => { const {s} = useSec();
  const mv: [string, string, string][] = [['f45', '1. do the bank scroll', '3 months · list every repeat'], ['f46', '2. ask Ida\'s question', 'not sure? cancel'], ['f47', '3. trial = calendar alert', '2 days before it ends'],
    ['f48', '4. rotate', 'one show at a time'], ['f49', '5. one card for all', 'check it monthly · 10 min'], ['i07', '6. give the savings a job', '(Ida always adds one)']];
  return <Stage cam={[[T('f45'), 960, 540, 1.0], [T('f48'), 960, 560, 1.02], [T('i07'), 1150, 560, 1.06], [T('f50'), 960, 540, 1.0]]}>
    <BG a="#2a2018" b="#120d0a" /><Motes n={18} color={WARM} o={0.16} />
    <rect x={160} y={150} width={1320} height={820} rx={16} fill="#b8875a" stroke={INK} strokeWidth={8} /><rect x={184} y={174} width={1272} height={772} rx={10} fill="#c99a6a" />
    {Tx(820, 128, s > T('i07') ? 'FIVE SIX MOVES' : 'FIVE MOVES', 70, '#f2efe8')}{s > T('i07') && <path d="M690,110 L810,110" stroke={DEBT} strokeWidth={8} />}
    {mv.map(([id, h, sub], i) => { const p = pop(s, T(id)); return p > 0 ? <g key={id} transform={`translate(${500 + (i % 2) * 640},${300 + Math.floor(i / 2) * 230}) rotate(${(i % 2 ? 2 : -2)}) scale(${p})`}>
      <rect x={-290} y={-90} width={580} height={180} fill={i === 5 ? '#fff27a' : '#f6f3ea'} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-86} r={12} fill={DEBT} stroke={INK} strokeWidth={3} />
      {Tx(0, -18, h, 44, INK)}{Tx(0, 40, sub, 30, '#5a6070')}</g> : null; })}
    {s > T('f50') && <Kin x={1140} y={950} txt="Ida always adds one." t={W('f50', 'Ida always')} size={50} color="#fff3d6" />}
    <IdaT x={1680} y={920} s={0.85} lookX={-1} />
  </Stage>; };

// ===== 12. THE ONE THAT PAYS (ending) =====
export const EndSc: React.FC = () => { const {s} = useSec(); const jar = s >= T('f52'); const work = s >= T('f53'); const kept = s >= T('f53b'); const fin = s >= T('f54');
  const yrs = interpolate(s, [W('f52', 'Ten years'), W('f52', 'Twenty years'), W('f52', 'Thirty years'), T2('f52')], [10, 20, 30, 30], clamp);
  const v = s < W('f52', 'Ten years') ? 0 : fvm(150, 0.07, yrs);
  return <Stage cam={fin ? [[T('f54'), 960, 540, 1.0]] : kept ? [[T('f53b'), 960, 540, 1.0]] : work ? [[T('f53'), 1000, 540, 1.0], [T('o11'), 1300, 560, 1.12], [T('y07'), 800, 560, 1.1]] : jar ? [[T('f52'), 960, 540, 1.0]] : [[T('f51'), 960, 540, 1.0], [W('f51', 'set up'), 1060, 540, 1.05]]}
    over={<>{!jar && <><Kin x={960} y={110} txt="$156 back: $6 snacks (important)" t={W('f51', 'six dollars')} size={66} color="#fff3d6" t2={W('f51', 'set up')} />
        <Kin x={960} y={110} txt="+ $150 a month → index fund" t={W('f51', 'set up')} size={76} color="#9fe8b4" /></>}
      {jar && !work && <Kin x={960} y={110} txt="the only subscription that pays HIM" t={T('f52', 0.02)} size={72} color={GOLD} />}
      {work && !kept && <Kin x={960} y={110} txt="same habit. turned around." t={T('f53', 0.1)} size={80} color="#9fe8b4" />}
      {kept && !fin && <Kin x={960} y={110} txt="kept 5 · chosen on purpose" t={T('f53b', 0.2)} size={76} color="#ff8fb0" />}
      {fin && <><Kin x={960} y={110} txt="never sign up for it today? stop paying tomorrow." t={T('f54', 0.02)} size={62} color="#fff" t2={W('f54', "Otto's not")} />
        <Kin x={960} y={110} txt="Otto's not evil. feed him on purpose." t={W('f54', "Otto's not")} size={76} color="#e8d0ff" /></>}</>}>
    <BG a="#1e3a2e" b="#0c1410" /><Motes n={22} color={PAY} o={0.2} speed={2} /><Floor y={900} c="#0f1712" />
    {!jar && <><g transform={`translate(1000,${480}) scale(${pop(s, T('f51', 0.05))})`}><rect x={-170} y={-60} width={340} height={120} rx={14} fill="#9fd8a8" stroke={INK} strokeWidth={5} />{Tx(0, 22, '$156', 70, '#1e5a3a')}</g>
      {s > W('f51', 'six dollars') && <g transform={`translate(${interpolate(s, [W('f51', 'six dollars'), W('f51', 'six dollars') + 0.6], [1000, 620], clamp)},640)`}><rect x={-60} y={-40} width={120} height={80} rx={10} fill="#f29a3a" stroke={INK} strokeWidth={4} />{Tx(0, 14, '$6', 40, '#fff')}{Tx(0, 80, 'snacks', 30, '#fff3d6')}</g>}
      {s > W('f51', 'set up') && <g transform={`translate(1300,${430 + Math.sin(s * 1.4) * 6}) scale(${pop(s, W('f51', 'set up'))})`}><Notif x={0} y={0} title="Auto-invest: $150" sub="every month · index fund" c="#3fbf6a" /></g>}
      <Hero x={460} y={900} mood="happy" band pose={s > W('f51', 'Important') && s < W('f51', 'set up') ? 'point' : 'hold'} lookX={1} /></>}
    {jar && <><FundJar x={1060} y={880} s={0.9 + prog(s, T('f52'), 3) * 0.3} lvl={0.1 + (v / 182996) * 0.8} grow={prog(s, T('f52'), 1)} label="INDEX FUND" amt={v > 0 ? money(v) : undefined} />
      {!work && [[W('f52', 'Ten years'), '10 yrs · ≈ $25,963'], [W('f52', 'Twenty years'), '20 yrs · ≈ $78,139'], [W('f52', 'Thirty years'), '30 yrs · ≈ $182,996']].map(([t, l], i) => <Kin key={i} x={480} y={380 + i * 110} txt={l as string} t={t as number} size={52} color={i === 2 ? GOLD : '#9fe8b4'} />)}
      {work && <g>{[0, 1, 2].map((k) => { const u = ((s - T('f53')) * 0.8 + k / 3) % 1; return <circle key={k} cx={1360 - u * 300} cy={560 - Math.sin(u * Math.PI) * 140} r={20} fill="#f2c14e" stroke={INK} strokeWidth={3} opacity={kept ? 0 : 1} />; })}
        <OttoT x={1480} y={900} s={0.6} mood={s > T('y07') ? 'smug' : s > T('o11') ? 'plead' : 'happy'} arms={5} cards={kept} lookX={-1} /></g>}
      {kept && <g>{[1, 5, 7, 9, 10].map((i, k) => <g key={k} transform={`translate(${380 + k * 150},${400 + Math.sin(s * 2 + k) * 10}) scale(${pop(s, T('f53b', 0.3) + k * 0.15)})`}><SubCard i={i} s={0.9} /><path d="M0,-40 C-30,-60 -20,-90 0,-74 C20,-90 30,-60 0,-40 Z" transform="translate(50,-30) scale(0.6)" fill="#ff8fb0" stroke={INK} strokeWidth={3} /></g>)}</g>}
      <Hero x={460} y={900} mood={s > T('y07') ? 'smile' : 'happy'} band pose={s > T('y07') && s < T('f53b') ? 'shrug' : s > W('f52', 'Thirty') && s < T('f53') ? 'fist' : 'down'} lookX={1} amt={spring(s, [W('f52', 'Thirty'), T('y07')], 18, 6)} /></>}
  </Stage>; };
