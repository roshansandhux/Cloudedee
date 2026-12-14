// fin23 "LATER." scenes – animated short film style. Global time (seconds) from the voice track; every speaker on screen.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {Bed, Blanket, lieX, Clock, COLD, Egg, Grain, Hand, HAND, INK, Later, LED, MAG, Phone, Pill, Room, T, T2, useTalk, W, WARM, lerp} from './kit';

type K = {t: number; x: number; y: number; z: number};
const smooth = (u: number) => u * u * (3 - 2 * u);
const useCam = (keys: K[]) => { const {s} = useSec(); const ts = keys.map((k) => k.t);
  const g = (p: 'x' | 'y' | 'z') => keys.length === 1 ? keys[0][p] : interpolate(s, ts, keys.map((k) => k[p]), {...clamp, easing: smooth});
  return `translate(960,540) scale(${g('z')}) translate(${-g('x') - Math.sin(s * 0.7) * 5},${-g('y') - Math.cos(s * 0.53) * 4})`; };
const Stage: React.FC<{cam: K[]; children: React.ReactNode; bg?: string}> = ({cam, children, bg = '#0b0a0d'}) => { const tr = useCam(cam);
  return <AbsoluteFill style={{background: bg}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={tr}>{children}</g></svg><Grain /></AbsoluteFill>; };
const k = (t: number, x: number, y: number, z: number): K => ({t, x, y, z});
const fadeIn = (s: number, t: number, d = 0.4) => prog(s, t, d);
const Paycheck: React.FC = () => <g transform="rotate(-12)"><rect x={-44} y={-30} width={88} height={56} rx={4} fill="#f3eee2" stroke={INK} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#2e6b3f">$</text></g>;
const Coin: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 16, o = 1}) => <g opacity={o}><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={4} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a5a10">$</text></g>;

// ======================= 1. COLD OPEN – the paycheck and the word =======================
export const OpenScene: React.FC = () => { const {s} = useSec(); const ty = useTalk('later');
  const eyes = fadeIn(s, T('l01') - 0.3, 0.6);
  const cam = [k(0, 960, 520, 1), k(T('f02'), 760, 520, 1.3), k(T('l01'), 930, 470, 1.45), k(T('f03', 0.6), 900, 500, 1.15), k(T('f04'), 960, 520, 1), k(T('f06'), 960, 520, 1.02), k(T2('f06'), 930, 470, 1.6)];
  return <Stage cam={cam}><Room tone="night" />
    <Later x={1120} y={790} s={0.78} talk={ty} eyes={eyes} mood="sly" />
    <Bed x={820} y={860} w={1040} />
    <Egg x={700} y={880} s={1} sit mood={s < T('l01') ? 'smile' : s < T('f04') ? 'neutral' : 'worried'} pose="hold" prop={<g transform="translate(-40,-10)"><Paycheck /></g>} lookX={s > T('l01') ? 0.8 : 0} lookY={0.3} />
    <Clock x={1420} y={740} s={0.8} txt="6:02" />
    {[0, 1, 2, 3, 4, 5].map((i) => { const t0 = T('f05') + i * 0.55; const p = prog(s, t0, 2.4); return p > 0 && p < 1 ? <Coin key={i} x={660 + i * 30 + Math.sin(p * 6 + i) * 30} y={820 - p * 520} o={1 - p} /> : null; })}
    <Hand x={960} y={250} txt="$447,000." t={W('f04', 'four hundred')} size={170} color={LED} />
  </Stage>; };

// ======================= 2. INTRO – Finn on a dark stage =======================
export const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn');
  const a = outro ? T('f61') : T('f07'); const shadow = outro ? 0 : fadeIn(s, T('f08'), 0.6);
  const cam = outro ? [k(a, 960, 600, 1), k(T('f63'), 1060, 640, 1.2), k(T('f64'), 960, 600, 1), k(T('f66'), 960, 600, 1.05)] : [k(a, 960, 600, 1.1), k(T('f08'), 860, 600, 1)];
  const crumbs = outro ? Math.min(14, Math.floor(prog(s, T('f63', 0.3), 1.2) * 14)) : 0;
  return <Stage cam={cam}>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#0b0a0d" />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} />
    <ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? (s > T('f63') && s < T('f64') ? 'happy' : 'smile') : s > T('f08') ? 'worried' : 'smile'} pose={s < a + 1.6 ? 'wave' : outro && s > T('f66') ? 'point' : 'down'} lookX={!outro && s > T('f08') ? -1 : 0} />
    {/* piggy bank + moth */}
    <g transform="translate(1340,930)" filter="url(#wob)">
      <ellipse cx={0} cy={-60} rx={95} ry={70} fill="#f2a4b8" stroke={INK} strokeWidth={6} /><circle cx={-70} cy={-70} r={26} fill="#f2a4b8" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={-136} width={40} height={8} rx={3} fill={INK} /><circle cx={30} cy={-80} r={6} fill={INK} />
      <path d="M-50,0 L-50,-10 M50,0 L50,-10" stroke={INK} strokeWidth={10} />
      <g transform={`translate(${10 + Math.sin(s * 3) * 20},${-180 + Math.cos(s * 4) * 10})`}><ellipse cx={-12} cy={0} rx={14} ry={9} fill="#d8cfc0" stroke={INK} strokeWidth={3} /><ellipse cx={12} cy={0} rx={14} ry={9} fill="#d8cfc0" stroke={INK} strokeWidth={3} /><circle cx={0} cy={2} r={5} fill={INK} /></g>
      {Array.from({length: crumbs}).map((_, i) => <circle key={i} cx={130 + (i % 5) * 16} cy={-8 - Math.floor(i / 5) * 14} r={6} fill="#c8954a" stroke={INK} strokeWidth={2} />)}
    </g>
    {outro && crumbs > 0 && <Hand x={1520} y={760} txt="14 crumbs." t={T('f63', 0.5)} size={56} />}
    {!outro && shadow > 0 && <Later x={260} y={980} s={0.55} eyes={shadow} />}
    {outro && <Hand x={960} y={230} txt="Later is a place." t={T('f61', 0.2)} size={110} />}
    {outro && s > T('f66') && <g transform={`translate(960,${430}) scale(${0.8 + 0.2 * prog(s, T('f66', 0.4), 0.3)})`} opacity={prog(s, T('f66', 0.4), 0.3)}>
      <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} />
      <text x={0} y={22} textAnchor="middle" fontFamily={HAND} fontSize={64} fill="#fff">SUBSCRIBE</text></g>}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ======================= 3. AGE 20 – five dollars a day =======================
export const Age20: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tl = useTalk('later');
  const grow = lerp(s, [T('f12'), T('l03')], [0.85, 1.05]);
  const cam = [k(T('f09') - 0.3, 960, 540, 1), k(T('y01'), 760, 560, 1.3), k(T('f11'), 1050, 520, 1), k(T('l02'), 900, 480, 1.25), k(T('f13'), 960, 540, 1), k(T('y02'), 760, 560, 1.25), k(T('f14'), 960, 520, 1), k(T('f16b'), 960, 540, 1.08)];
  const tiny = ['later', 'next month', 'after the trip', 'Monday', 'when I earn more', 'after the holidays', "I'm young", 'one more time', 'next year', 'it\'s only $5'];
  return <Stage cam={cam}><Room tone="dawn" />
    <Later x={1080} y={800} s={grow * 0.8} talk={tl} eyes={fadeIn(s, T('f12', 0.5), 0.6)} mood={s > T('l03') ? 'smug' : 'sly'} />
    <Bed x={820} y={860} w={1040} />
    <Egg x={700} y={880} sit pose="phone" talk={ty} mood={s < T('l02') ? 'smile' : s < T('y02') ? 'worried' : 'tired'} lookX={s > T('l02') && s < T('y02') ? 0.8 : -0.3} lookY={-0.2} prop={<Phone s={0.22} x={4} y={-24} />} />
    <Pill x={660} y={290} txt="$5 a day?" t={T('y01', 0.1)} dark={false} />
    {s > T('f11') && s < T('f13') && <g opacity={fadeIn(s, T('f11'))}>
      <Hand x={1440} y={330} txt="$5 a day" t={T('f11')} size={84} />
      <Hand x={1440} y={420} txt="≈ $150 a month" t={T('f11', 0.3)} size={70} color={WARM} />
      <g transform="translate(1440,560)" filter="url(#wob)"><path d="M-50,-40 L50,-40 L40,50 L-40,50 Z" fill="#f3eee2" stroke={INK} strokeWidth={5} /><path d="M50,-20 Q80,-10 50,20" stroke={INK} strokeWidth={5} fill="none" /><path d="M-20,-60 Q-10,-80 -20,-100 M10,-60 Q20,-80 10,-100" stroke="#cfc8bc" strokeWidth={4} fill="none" /></g>
    </g>}
    <Pill x={1300} y={300} txt="you're twenty" t={T('l02', 0.2)} />
    <Pill x={1480} y={410} txt="you have time" t={T('l02', 0.5)} />
    <Pill x={1340} y={180} txt="you deserve it" t={T('l03', 0.2)} />
    <Pill x={1520} y={540} txt="saving is for old people" t={T('l03', 0.7)} />
    <Hand x={960} y={980} txt="NEXT MONTH." t={W('f14', 'Next month')} size={120} />
    {s > T('f16') && <g transform="translate(400,330)" filter="url(#wob)">{[0, 1, 2, 3].map((i) => { const p = prog(s, T('f16') + i * 0.6, 0.5); return <g key={i} transform={`rotate(${-6 + i * 4}) translate(${i * 10},${-p * 0})`} opacity={i === 3 ? 1 : 1 - p * 0.0}>
      <rect x={-120} y={-100} width={240} height={200} rx={8} fill="#f3eee2" stroke={INK} strokeWidth={5} /><rect x={-120} y={-100} width={240} height={50} fill={LED} stroke={INK} strokeWidth={5} />
      <text x={0} y={40} textAnchor="middle" fontFamily={HAND} fontSize={i === 3 ? 44 : 40} fill={INK}>{i === 3 ? 'never?' : 'next month'}</text></g>; })}</g>}
    {tiny.map((w, i) => <Pill key={w} x={150 + ((i * 397) % 1600)} y={120 + ((i * 211) % 700)} txt={w} t={T('f16b') + i * 0.22} s={0.7} />)}
  </Stage>; };

// ======================= 4. AGE 22 – everyone else's best day =======================
const Post: React.FC<{x: number; y: number; kind: number; t: number; flip: number; r: number}> = ({x, y, kind, t, flip, r}) => { const {s} = useSec(); const p = fadeIn(s, t, 0.5); if (p <= 0) return null;
  const sx = Math.abs(Math.cos(flip * Math.PI)); const back = flip > 0.5;
  const pics = [<g key="b"><rect x={-130} y={-120} width={260} height={150} fill="#7fc8ff" /><rect x={-130} y={-10} width={260} height={40} fill="#3a8ad8" /><circle cx={70} cy={-80} r={24} fill="#ffd34a" /></g>,
    <g key="c"><rect x={-130} y={-120} width={260} height={150} fill="#ffb27a" /><path d="M-90,10 L-70,-40 L60,-40 L90,10 Z" fill="#e8262b" stroke={INK} strokeWidth={4} /><circle cx={-50} cy={14} r={16} fill={INK} /><circle cx={50} cy={14} r={16} fill={INK} /></g>,
    <g key="p"><rect x={-130} y={-120} width={260} height={150} fill="#3a2a5a" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-110 + i * 32} y={-100 + (i % 3) * 30} width={10} height={16} fill={['#ff5a8a', '#ffd34a', '#5affc8'][i % 3]} />)}</g>];
  const backs = ['CARD BALANCE $3,240', 'PAY IN 4 · LATE FEE', 'MIN. PAYMENT DUE'];
  return <g transform={`translate(${x},${y - (1 - p) * 40}) rotate(${r}) scale(${sx},1)`} opacity={p} filter="url(#wob)">
    <rect x={-150} y={-160} width={300} height={260} rx={14} fill={back ? '#2b1a1e' : '#f3eee2'} stroke={INK} strokeWidth={6} />
    {!back ? <>{pics[kind]}<text x={-120} y={78} fontFamily={HAND} fontSize={34} fill={LED}>♥ 2.1k</text></> : <text x={0} y={-10} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#ffb4b4">{backs[kind]}</text>}
  </g>; };
export const Age22: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tl = useTalk('later');
  const cam = [k(T('f16c') - 0.3, 960, 540, 1), k(T('l03b'), 700, 560, 1.15), k(T('f16d'), 1100, 520, 1.05), k(T('y02b'), 760, 600, 1.2), k(T('f16e'), 960, 520, 1)];
  const flip = (i: number) => prog(s, W('f16d', 'card') + i * 0.5, 0.5);
  return <Stage cam={cam}><Room tone="blue" window={false} />
    <Later x={360} y={760} s={0.7} talk={tl} eyes={fadeIn(s, T('l03b') - 0.4)} mood="smug" />
    <g filter="url(#wob)"><rect x={360} y={700} width={720} height={150} rx={30} fill="#3a3044" stroke={INK} strokeWidth={6} /><rect x={340} y={600} width={760} height={120} rx={40} fill="#4a3e56" stroke={INK} strokeWidth={6} /></g>
    <Egg x={720} y={860} sit pose="phone" talk={ty} mood={s < T('f16d') ? 'neutral' : 'worried'} lookX={0.6} lookY={-0.4} prop={<Phone s={0.22} x={4} y={-24} />} glow={COLD} />
    <Post x={1120} y={440} kind={0} t={W('f16c', 'vacations')} flip={flip(0)} r={-5} />
    <Post x={1420} y={420} kind={1} t={W('f16c', 'cars')} flip={flip(1)} r={4} />
    <Post x={1500} y={700} kind={2} t={W('f16c', 'nights')} flip={flip(2)} r={-3} />
    {[[1120, 600], [1420, 580], [1500, 860]].map(([x, y], i) => <Later key={i} x={x} y={y} s={0.16} eyes={fadeIn(s, T('f16e', 0.3) + i * 0.3)} />)}
  </Stage>; };

// ======================= 5. AGE 25 – lifestyle creep =======================
export const Age25: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tl = useTalk('later');
  const inc = lerp(s, [T('f17'), T('f19', 0.8)], [0.25, 0.85]), sp = lerp(s, [T('f18'), T('f20')], [0.2, 0.84]);
  const cam = [k(T('f17') - 0.3, 960, 540, 1), k(T('l04'), 1250, 520, 1.15), k(T('f19'), 760, 540, 1.05), k(T('f21'), 960, 540, 1), k(T('l06'), 1250, 480, 1.2), k(T('f22'), 960, 540, 1)];
  return <Stage cam={cam}><Room tone="warm" lamp={1} />
    {/* bars */}
    <g filter="url(#wob)"><path d="M380,880 L1060,880" stroke="#cfc8bc" strokeWidth={6} />
      <rect x={460} y={880 - inc * 560} width={180} height={inc * 560} fill="#4fbf6a" stroke={INK} strokeWidth={6} />
      <rect x={760} y={880 - sp * 560} width={180} height={sp * 560} fill="#e8564a" stroke={INK} strokeWidth={6} /></g>
    <Hand x={550} y={950} txt="INCOME" t={T('f17')} size={54} />
    <Hand x={850} y={950} txt="SPENDING" t={T('f18')} size={54} />
    <Hand x={720} y={220} txt="lifestyle creep." t={W('f19', 'Lifestyle')} size={90} color={WARM} />
    <Later x={1300} y={660} s={lerp(s, [T('f17'), T('f22', 0.8)], [0.62, 0.92])} talk={tl} eyes={fadeIn(s, T('f18'))} mood={s > T('l05') ? 'smug' : 'sly'} />
    <Egg x={1300} y={900} pose={s > T('f21') ? 'phone' : 'shrug'} talk={ty} mood={s > T('y03') && s < T('f19') ? 'worried' : s > T('f22') ? 'tired' : 'smile'} lookX={-0.3} prop={s > T('f21') ? <Phone s={0.22} x={4} y={-24} /> : undefined} />
    <Pill x={1000} y={240} txt="SALE -40%" t={W('f21', 'Sale')} dark={false} />
    <Pill x={1620} y={200} txt="FREE SHIPPING" t={W('f21', 'Free')} dark={false} />
    <Pill x={1060} y={400} txt="ONLY 3 LEFT!" t={W('f21', 'Only three')} dark={false} />
    <g>{s > W('f21', 'Buy now') && <rect x={1420} y={330} width={420} height={80} rx={40} fill="none" stroke={MAG} strokeWidth={s > T('l06') ? 8 : 0} filter="url(#glowS)" />}
      <Pill x={1630} y={370} txt="BUY NOW, PAY LATER" t={W('f21', 'Buy now')} dark={false} /></g>
  </Stage>; };

// ======================= 6. AGE 30 – 5:00 a.m., $0.00, and the other you =======================
export const Age30: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tl = useTalk('later');
  const door = fadeIn(s, T('f25', 0.3), 0.8); const jar = lerp(s, [T('f28'), T('f29', 0.8)], [0.05, 0.75]);
  const cam = [k(T('f23') - 0.3, 900, 560, 1.15), k(T('f23', 0.6), 1240, 520, 1.5), k(T('f24'), 1100, 440, 1.25), k(T('y04'), 760, 560, 1.3), k(T('l07'), 860, 640, 1.1), k(T('f25'), 1100, 540, 0.95), k(T('f26', 0.5), 1500, 540, 1.1), k(T('f29'), 1450, 540, 1.05), k(T('y05'), 1060, 540, 0.9), k(T('f30'), 1060, 540, 0.95)];
  return <Stage cam={cam}><Room tone="night" />
    {door > 0 && <g opacity={door}><rect x={1560} y={300} width={300} height={560} fill={WARM} /><path d="M1560,860 L1860,860 L2140,1100 L1300,1100 Z" fill={WARM} opacity={0.25} /></g>}
    <Bed x={760} y={860} w={980} />
    <Egg x={700} y={760} body pose="phone" talk={ty} mood={s < T('f24') ? 'tired' : s < T('l07') ? 'sad' : s > T('y05') ? 'neutral' : 'shock'} lookX={0.5} lookY={-0.3} prop={<Phone s={0.22} x={4} y={-24} />} glow={COLD} />
    <Later x={1020} y={800} s={0.75} talk={tl} eyes={fadeIn(s, T('l07') - 0.5)} mood="smug" />
    <Clock x={1330} y={740} s={0.8} txt="5:00" />
    {s > T('f24') - 0.3 && s < T('f25') && <g transform="translate(1150,420)" opacity={fadeIn(s, T('f24') - 0.3)}><Phone s={1.5}><text x={0} y={-50} textAnchor="middle" fontFamily={HAND} fontSize={22} fill={INK}>INVESTED</text><text x={0} y={0} textAnchor="middle" fontFamily={HAND} fontSize={36} fill={LED}>$0.00</text></Phone></g>}
    {door > 0 && <Egg x={1700} y={860} talk={0} mood="smile" pose="hold" glow={WARM} prop={<g transform="translate(-40,-20)" filter="url(#wob)"><rect x={-40} y={-80} width={80} height={100} rx={12} fill="rgba(220,240,255,0.35)" stroke={INK} strokeWidth={4} /><rect x={-36} y={20 - jar * 96} width={72} height={jar * 96} fill="#f2c14e" /></g>} />}
    <Hand x={1560} y={250} txt="TODAY." t={W('f27', 'Today')} size={100} color={WARM} />
    <Hand x={1700} y={150} txt="$5/day since 20" t={T('f28', 0.2)} size={50} />
    <Hand x={1300} y={1000} txt="put in $18,000" t={W('f29', 'eighteen')} size={56} />
    <Hand x={1300} y={1060} txt="worth ≈ $27,400" t={W('f29', 'twenty seven')} size={56} color={WARM} />
  </Stage>; };

// ======================= 7. THE MATH – two curves, a snowball, doubles =======================
const fv = (y: number) => y <= 0 ? 0 : 150 * ((1 + 0.08 / 12) ** (y * 12) - 1) / (0.08 / 12);
const X = (a: number) => 260 + (a - 20) * (1240 / 45), Y = (v: number) => 900 - (v / 820000) * 680;
const curve = (st: number, upto: number) => { let d = ''; for (let a = st; a <= upto + 0.001; a += 0.5) d += `${d ? 'L' : 'M'}${X(a).toFixed(1)},${Y(fv(a - st)).toFixed(1)} `; return d; };
export const Maths: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tl = useTalk('later');
  const pA = lerp(s, [T('f31', 0.5), T('f35', 0.7)], [20, 65]), pB = lerp(s, [T('f33'), T('f33', 0.8)], [30, 65]);
  const snow = s > T('f37') - 0.3 && s < T('f38') - 0.3, dbl = s >= T('f38') - 0.3 && s < T('f41') - 0.3, last = s >= T('f41') - 0.3;
  const graph = !snow && !dbl && !last;
  const cam = graph ? [k(T('f31') - 0.3, 960, 560, 1), k(T('f35'), 1100, 520, 1.08), k(T('y06'), 1200, 560, 1.05), k(T('l08'), 1300, 480, 1.1)] : [k(0, 960, 540, 1)];
  return <Stage cam={cam} bg="#101412">
    <rect x={-300} y={-300} width={2520} height={1680} fill="#121815" />
    {graph && <g>
      <path d={`M${X(20)},${Y(0)} L${X(65) + 20},${Y(0)} M${X(20)},${Y(0)} L${X(20)},${Y(820000)}`} stroke="#cfd8cf" strokeWidth={5} filter="url(#wob)" />
      {[20, 30, 40, 50, 65].map((a) => <text key={a} x={X(a)} y={950} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#cfd8cf">{a}</text>)}
      <text x={X(42)} y={1010} textAnchor="middle" fontFamily={HAND} fontSize={36} fill="#8a978a">age · $5 a day · 8% a year (not guaranteed)</text>
      <path d={curve(20, pA)} stroke={WARM} strokeWidth={9} fill="none" filter="url(#wob)" />
      {s > T('f33') && <path d={curve(30, pB)} stroke="#8fb4ff" strokeWidth={9} fill="none" filter="url(#wob)" />}
      <Hand x={X(30)} y={Y(0) - 30} txt="you start" t={T('f33')} size={42} color="#8fb4ff" anchor="start" />
      <Hand x={X(65) + 30} y={Y(344082) + 14} txt="$344,000" t={W('f33', 'three hundred')} size={60} color="#8fb4ff" anchor="start" />
      <Hand x={X(65) + 30} y={Y(791181) + 14} txt="$791,000" t={W('f35', 'seven hundred')} size={60} color={WARM} anchor="start" />
      {s > T('y06') - 0.2 && <g opacity={fadeIn(s, T('y06') - 0.2)}><path d={`M${X(65)},${Y(791181)} L${X(65)},${Y(344082)}`} stroke={LED} strokeWidth={6} strokeDasharray="14 10" />
        <Hand x={X(65) - 30} y={Y(560000)} txt="+$447,000" t={T('y06') - 0.2} size={66} color={LED} anchor="end" /></g>}
      <Hand x={X(32)} y={Y(640000)} txt="only $18,000 more put in" t={W('f35', 'Only eighteen')} size={50} anchor="middle" />
      <Hand x={X(32)} y={Y(520000)} txt="the first 10 years" t={T('f36', 0.2)} size={58} color={WARM} />
      <Egg x={1730} y={1030} s={0.6} talk={ty} mood={s > T('y06') ? 'shock' : 'neutral'} lookX={-1} lookY={-0.6} />
      <Later x={1800} y={560} s={0.3} talk={tl} eyes={fadeIn(s, T('l08') - 0.5)} mood="mad" />
      <Hand x={960} y={110} txt="not guaranteed." t={W('f32', 'Nothing')} size={60} color="#cfd8cf" />
    </g>}
    {snow && <g>
      <path d="M-200,300 Q600,420 1100,760 Q1500,1000 2200,1060 L2200,1300 L-200,1300 Z" fill="#dfe6ee" stroke={INK} strokeWidth={6} filter="url(#wob)" />
      {(() => { const p = prog(s, T('f37b'), (T2('f37c') - T('f37b'))); const x = 120 + p * 1500; const r = 14 + p * p * 190; const y = 300 + (x + 200) * 0.18 + p * 380 - r;
        return <g transform={`translate(${x},${y}) rotate(${p * 900})`} filter="url(#wob)"><circle r={r} fill="#fff" stroke={INK} strokeWidth={6} /><path d={`M${-r * 0.5},0 L${r * 0.5},0`} stroke="#c8d4e0" strokeWidth={5} /></g>; })()}
      <Hand x={420} y={180} txt="tiny. boring. most people quit." t={T('f37b')} size={64} />
      <Hand x={1300} y={240} txt="then it grows on its own." t={T('f37c')} size={70} color={WARM} />
    </g>}
    {dbl && <g>
      <Hand x={960} y={130} txt="money doubles ≈ every 9 years" t={T('f38')} size={72} color={WARM} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const h = 2 ** i / 32 * 500; const show = prog(s, T('f38', 0.3) + i * 0.35, 0.3);
        return <g key={i}><rect x={200 + i * 120} y={900 - h * show} width={90} height={h * show} fill="#f2c14e" stroke={INK} strokeWidth={5} filter="url(#wob)" /></g>; })}
      <Hand x={500} y={980} txt="start at 20: 5 doubles" t={T('f38', 0.3)} size={46} />
      {[0, 1, 2, 3, 4].map((i) => { const h = 2 ** i / 32 * 500; const show = prog(s, T('f39') + i * 0.3, 0.3);
        return <rect key={i} x={1050 + i * 120} y={900 - h * show} width={90} height={h * show} fill="#8fb4ff" stroke={INK} strokeWidth={5} filter="url(#wob)" />; })}
      {s > W('f39', 'One missing') && <><rect x={1050 + 5 * 120} y={400} width={90} height={500} fill="none" stroke={LED} strokeWidth={6} strokeDasharray="16 12" /><Hand x={1695} y={370} txt="missing!" t={W('f39', 'One missing')} size={50} color={LED} /></>}
      <Hand x={1350} y={980} txt="start at 30: 4 doubles" t={T('f39')} size={46} />
      <Hand x={960} y={250} txt="you lose the TIME." t={W('f40', 'You lose')} size={80} color={LED} />
    </g>}
    {last && <g>
      <Hand x={960} y={300} txt="to catch up from 30:" t={T('f41')} size={70} />
      <Hand x={960} y={430} txt="$150 → $345 a month" t={W('f41', 'three hundred')} size={110} color={WARM} />
      <Later x={1380} y={900} s={0.75} talk={tl} eyes={1} mood="smug" />
      <Egg x={560} y={1000} talk={ty} mood={s > T('f42') ? 'determined' : 'worried'} lookX={1} />
      <Pill x={1380} y={560} txt="you're too young" t={W('f42', 'too young')} />
      <Pill x={1380} y={650} txt="it's too late" t={W('f42', 'too late')} />
    </g>}
  </Stage>; };

// ======================= 8. AGE 40 – four jars =======================
const Jar: React.FC<{x: number; fill: number; label: string; val: string; t: number; c: string}> = ({x, fill, label, val, t, c}) => { const {s} = useSec(); const p = fadeIn(s, t, 0.5); if (p <= 0) return null; const h = 360 * fill * prog(s, t, 1.2);
  return <g opacity={p}><g filter="url(#wob)"><rect x={x - 110} y={480} width={220} height={380} rx={30} fill="rgba(220,240,255,0.10)" stroke="#e8e4da" strokeWidth={6} /><rect x={x - 120} y={450} width={240} height={40} rx={10} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
    <rect x={x - 100} y={850 - h} width={200} height={h} rx={16} fill={c} /></g>
    <text x={x} y={930} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#cfc8bc">{label}</text>
    <text x={x} y={420} textAnchor="middle" fontFamily={HAND} fontSize={60} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">{val}</text></g>; };
export const Age40: React.FC = () => { const {s} = useSec(); const ty = useTalk('you');
  const cam = [k(T('f43') - 0.3, 960, 540, 1), k(T('f44'), 960, 560, 1.02), k(T('y07'), 800, 580, 1.06), k(T('f46'), 960, 540, 1)];
  return <Stage cam={cam}><rect x={-300} y={-300} width={2520} height={1680} fill="#15131a" />
    <Jar x={560} fill={1} label="start at 20" val="$791K" t={T('f43', 0.2)} c={WARM} />
    <Jar x={880} fill={0.435} label="start at 30" val="$344K" t={T('f43', 0.5)} c="#8fb4ff" />
    <Jar x={1200} fill={0.18} label="start at 40" val="$143K" t={T('f44')} c="#b98fff" />
    <Jar x={1520} fill={0.0} label="never" val="$0" t={T('f45b', 0.6)} c="#666" />
    <Hand x={1040} y={180} txt="every 10 years: more than half gone" t={T('f45', 0.3)} size={60} color={LED} />
    <Egg x={250} y={930} talk={ty} mood={s > T('f46') ? 'determined' : 'worried'} lookX={1} lookY={-0.4} />
    <Hand x={960} y={1050} txt="2nd best time: TODAY." t={W('f46', 'second best')} size={74} color={WARM} />
  </Stage>; };

// ======================= 9. SIX MOVES – fighting the blanket =======================
const MOVES: [string, string][] = [['f48', '1. make it AUTOMATIC'], ['f49', '2. start TINY'], ['f50', '3. keep it BORING'], ['f51', '4. save the RAISE'], ['f52', '5. emergency fund'], ['f53', '6. answer: "TODAY."']];
export const Moves: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tl = useTalk('later');
  const n = MOVES.filter(([id]) => s >= T(id)).length; const size = lerp(s, MOVES.map(([id]) => T(id) + 0.3).concat([T('f54', 0.6)]), [0.95, 0.85, 0.76, 0.68, 0.6, 0.52, 0.42]);
  const punch = s > T('f47', 0.6) && s < T('f47', 0.9);
  const cam = [k(T('f47') - 0.3, 960, 540, 1), k(T('f48'), 1000, 540, 1.02), k(T('f54'), 1000, 550, 1.03)];
  return <Stage cam={cam}><rect x={-300} y={-300} width={2520} height={1680} fill="#17121c" />
    <ellipse cx={1150} cy={900} rx={900} ry={90} fill="#000" opacity={0.35} />
    <Egg x={760} y={920} talk={ty} pose={punch ? 'fist' : n >= 6 ? 'point' : 'down'} mood={punch ? 'angry' : 'determined'} lookX={1} />
    <Later x={1450} y={860} s={size} talk={tl} eyes={1} mood={s > T('l10') && s < T('f49') ? 'mad' : 'smug'} />
    {MOVES.map(([id, txt], i) => <Hand key={id} x={190} y={170 + i * 80} txt={txt} t={T(id)} size={60} color={i === n - 1 ? WARM : '#cfc8bc'} anchor="start" />)}
    {s > T('f48b') && s < T('f49') && <g transform="translate(1250,300)" opacity={fadeIn(s, T('f48b'))}><Phone s={1.1}><text x={0} y={-40} textAnchor="middle" fontFamily={HAND} fontSize={24} fill={INK}>PAYDAY</text><text x={0} y={0} textAnchor="middle" fontFamily={HAND} fontSize={26} fill="#2e6b3f">→ invest ✓</text></Phone></g>}
    <Hand x={1300} y={300} txt="$1/day from 20 ≈ $158,000" t={W('f49', 'One dollar')} size={52} color={WARM} />
    <Hand x={1320} y={380} txt="buy the whole haystack" t={T('f50b')} size={54} />
    <Hand x={1320} y={460} txt="3–6 months of costs" t={W('f52b', 'Three')} size={54} />
  </Stage>; };

// ======================= 10. CLIMAX – age 20 again, 5:00 a.m. =======================
export const Climax: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tl = useTalk('later');
  const porch = s >= T('f59b') - 0.4; const up = prog(s, W('y08', 'No') + 0.5, 0.6);
  const cam = porch ? [k(T('f59b') - 0.4, 960, 540, 1.05), k(T('y10'), 820, 600, 1.2), k(T('l14'), 1060, 700, 1.1), k(T('f60'), 960, 520, 1)] :
    [k(T('f55') - 0.3, 960, 540, 1), k(T('f55', 0.7), 1300, 600, 1.4), k(T('f56'), 820, 640, 1.3), k(T('y08'), 760, 600, 1.45), k(T('f57'), 960, 540, 1), k(T('f58'), 960, 540, 1.05), k(T('f59'), 1300, 420, 1.1)];
  if (porch) return <Stage cam={cam} bg="#2a1a1a">
    <rect x={-300} y={-300} width={2520} height={1200} fill="#f2a86a" /><circle cx={1500} cy={640} r={180} fill="#ffe0a0" opacity={fadeIn(s, T('f59b'), 2)} />
    <rect x={-300} y={640} width={2520} height={300} fill="#c97a4a" opacity={0.6} />
    <g filter="url(#wob)"><rect x={300} y={780} width={1100} height={60} fill="#6a4a32" stroke={INK} strokeWidth={6} /><rect x={300} y={840} width={1100} height={260} fill="#4a3222" stroke={INK} strokeWidth={6} />
      <path d="M560,780 L560,620 L760,620 L760,780 M580,700 L740,700" stroke={INK} strokeWidth={10} fill="none" /></g>
    <Later x={1100} y={1000} s={0.22} talk={tl} eyes={fadeIn(s, T('l14') - 0.6)} mood="sly" />
    <Egg x={660} y={790} sit look="old" talk={ty} mood={s > T('l14') ? 'smile' : 'happy'} pose="cup" lookX={s > T('l14') && s < T('f60') ? 1 : 0.6} lookY={-0.3} prop={<g filter="url(#wob)"><rect x={-16} y={-24} width={32} height={30} rx={4} fill="#f3eee2" stroke={INK} strokeWidth={4} /></g>} />
    <Hand x={1300} y={320} txt="age 65." t={T('f59b')} size={80} color="#3a2216" />
    <Hand x={960} y={420} txt="TODAY." t={T('f60')} size={220} />
  </Stage>;
  return <Stage cam={cam}><Room tone="dawn" />
    <Bed x={820} y={860} w={1040} />
    {up < 0.5 ? <><Egg x={lieX(820, 1040)} y={770} tilt={-90} body={false} talk={ty} mood={s < W('y08', 'No') ? 'tired' : 'determined'} lookX={-0.5} /><Blanket x={820} y={860} w={1040} /></>
      : <Egg x={560} y={820} sit talk={ty} pose={s > T('f57') ? 'phone' : 'down'} mood="determined" lookX={0.5} band="#3fbf6a" prop={s > T('f57') ? <Phone s={0.22} x={4} y={-24} /> : undefined} />}
    <Later x={1100 + up * 260} y={830} s={0.75 - up * 0.3} talk={tl} eyes={fadeIn(s, T('f56'))} mood={up > 0.5 ? 'mad' : 'sly'} />
    <Clock x={1420} y={740} s={0.8} txt="5:00" ring={s > T('f55', 0.6) && s < T('f56')} />
    {s > T('f57', 0.3) && s < T('f58b') && <g transform="translate(1250,380)" opacity={fadeIn(s, T('f57', 0.3))}><Phone s={1.4}><text x={0} y={-50} textAnchor="middle" fontFamily={HAND} fontSize={22} fill={INK}>AUTO-INVEST</text><text x={0} y={-6} textAnchor="middle" fontFamily={HAND} fontSize={32} fill="#2e6b3f">$5 / day</text><text x={0} y={46} textAnchor="middle" fontFamily={HAND} fontSize={36} fill="#2e6b3f">✓</text></Phone></g>}
    {s > T('f58b') && <g transform="translate(1300,380)">{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={prog(s, T('f58b') + i * 0.5, 0.3)} transform={`translate(${(i % 3) * 130 - 130},${Math.floor(i / 3) * 140 - 70})`} filter="url(#wob)"><rect x={-55} y={-55} width={110} height={110} rx={8} fill="#f3eee2" stroke={INK} strokeWidth={4} /><text x={0} y={22} textAnchor="middle" fontFamily={HAND} fontSize={60} fill="#2e6b3f">✓</text></g>)}</g>}
    {s > T('f59') && <g opacity={fadeIn(s, T('f59'))}><path d="M1100,640 Q1300,620 1500,700 Q1700,800 1900,820" stroke="#dfe6ee" strokeWidth={10} fill="none" /><circle cx={1110} cy={616} r={22} fill="#fff" stroke={INK} strokeWidth={5} /></g>}
  </Stage>; };
