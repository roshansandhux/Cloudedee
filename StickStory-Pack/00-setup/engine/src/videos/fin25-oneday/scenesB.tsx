// fin25 "ONE DAY." version B scenes (~10.5 min). Global time from the B voice track; every speaker on screen while talking.
// Premium motion: springy squash & stretch, keyed cameras, rain/lightning, kinetic numbers, falling dominoes, coins, umbrella pops.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, Room, Bed, Blanket, lieX, Grain, HAND, INK, PAPER, LED, WARM, COLD, Motes, Squash, spring, rnd, smooth,
  Murph, Umbrella, Jar, Rain, Street, Bill, Domino, LoanSign, Phone, Car, flashAt, UMB, BOLT, prog, clamp, useSec, interpolate} from './kit';
import {T, T2, W, useTalk} from './kitB';

type K = [number, number, number, number];
const useCam = (keys: K[]) => { const {s} = useSec(); const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  return `translate(960,540) scale(${g(3)}) translate(${-g(1) - Math.sin(s * 0.6) * 5},${-g(2) - Math.cos(s * 0.45) * 3})`; };
const Stage: React.FC<{cam: K[]; children: React.ReactNode; over?: React.ReactNode; flash?: number}> = ({cam, children, over, flash = 0}) => { const tr = useCam(cam);
  return <AbsoluteFill style={{background: '#0b0a0d'}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={tr}>{children}</g>{over}</svg>
    {flash > 0 && <AbsoluteFill style={{background: '#e8eeff', opacity: flash * 0.5, mixBlendMode: 'screen'}} />}<Grain /></AbsoluteFill>; };
const Kin: React.FC<{x: number; y: number; txt: string; t: number; size?: number; color?: string; t2?: number; rot?: number}> = ({x, y, txt, t, size = 90, color = '#fff', t2, rot = 0}) => {
  const {s} = useSec(); if (s < t || (t2 && s > t2)) return null; const p = prog(s, t, 0.25); const sc = interpolate(s, [t, t + 0.12, t + 0.3], [0.5, 1.12, 1], clamp);
  return <text x={x} y={y} textAnchor="middle" transform={`translate(${x},${y}) rotate(${rot}) scale(${sc}) translate(${-x},${-y})`} fontFamily={HAND} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 8} paintOrder="stroke" opacity={t2 ? Math.min(p, interpolate(s, [t2 - 0.3, t2], [1, 0], clamp)) : p}>{txt}</text>; };
const btw = (s: number, a: string, b?: string) => s >= T(a) && (b ? s < T(b) : true);
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 18}) => <g><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={3} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily={HAND} fontSize={r * 1.1} fill="#8a6a1a">$</text></g>;
const Gran: React.FC<{x: number; y: number; talk: number; pose?: string; mood?: any; s?: number; lookX?: number}> = ({x, y, talk, pose = 'down', mood = 'smile', s = 1, lookX = -1}) => <g>
  <Egg x={x} y={y} s={s} look="old" talk={talk} pose={pose} mood={mood} lookX={lookX} />
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={-300} rx={30} ry={22} fill="#e8e4dc" stroke={INK} strokeWidth={4} /><circle cx={-16} cy={-232} r={14} fill="none" stroke={INK} strokeWidth={3} /><circle cx={16} cy={-232} r={14} fill="none" stroke={INK} strokeWidth={3} /></g></g>;
const Cap: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-56,-252 Q-58,-310 0,-312 Q58,-310 56,-252 Z" fill="#3a5a8a" stroke={INK} strokeWidth={4} /><path d="M10,-256 L90,-250 L60,-238 Z" fill="#2a4a78" stroke={INK} strokeWidth={4} /></g>;
const Beans: React.FC<{x: number; y: number; n: number; hi: number; t: number; cols?: number; gap?: number; hiCol?: string; sc?: number}> = ({x, y, n, hi, t, cols = 10, gap = 76, hiCol = '#ff6a5a', sc = 0.26}) => { const {s} = useSec();
  return <g>{Array.from({length: n}, (_, i) => { const p = prog(s, t + i * 0.012, 0.3); const on = s > t + 1.4 && i < hi;
    return <g key={i} transform={`translate(${x + (i % cols) * gap},${y + Math.floor(i / cols) * (gap * 1.35) - (on ? Math.abs(Math.sin(s * 5 + i)) * 6 : 0)}) scale(${sc * p})`}><Egg x={0} y={0} mood={on ? 'worried' : 'neutral'} glow={on ? hiCol : undefined} /></g>; })}</g>; };
const BigPh: React.FC<{x: number; y: number; r?: number; s?: number; children: React.ReactNode; light?: string}> = ({x, y, r = 0, s = 1, children, light = '#e9eef4'}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect x={-160} y={-270} width={320} height={540} rx={40} fill="#141418" stroke={INK} strokeWidth={8} /><rect x={-140} y={-240} width={280} height={480} rx={20} fill={light} />{children}</g>;
const T_ = (x: number, y: number, txt: string, size: number, fill: string) => <text x={x} y={y} textAnchor="middle" fontFamily={HAND} fontSize={size} fill={fill}>{txt}</text>;

// ===== 1. COLD OPEN =====
export const Open: React.FC = () => { const {s} = useSec(); const tm = useTalk('murph'); const grid = s < T('f02') + 0.2; const icons = btw(s, 'f02', 'f03'); const street = s >= T('f03');
  return <Stage cam={street ? [[T('f03'), 960, 540, 1.0], [T('m01'), 1180, 420, 1.25], [T('f04'), 1000, 480, 1.05], [T('f05'), 900, 560, 1.15]] : [[0, 960, 540, 1.0], [T2('f01'), 960, 540, 1.05]]}
    flash={street ? flashAt(s, [T('f04', 0.6)]) : 0}
    over={<>{grid && <><Kin x={960} y={150} txt="37 out of 100" t={W('f01', 'thirty')} size={110} color="#ff8a7a" /><Kin x={960} y={1010} txt="couldn't pay a $400 surprise with cash" t={W('f01', 'four hundred')} size={54} color="#cfcbd6" /></>}
      {icons && <Kin x={960} y={160} txt="not a vacation. a surprise." t={T('f02', 0.05)} size={74} color="#fff" />}
      {street && s < T('m01') && <Kin x={960} y={140} txt="$0 between him and a bad day" t={W('f03', 'exactly zero')} size={70} color="#ff8a7a" />}
      {s > T('f05') && <Kin x={960} y={990} txt="how do you stop one day from wrecking a year?" t={T('f05', 0.4)} size={58} color="#fff" />}</>}>
    {grid && <><rect x={-200} y={-200} width={2320} height={1480} fill="#121216" /><Beans x={600} y={330} n={100} hi={37} t={0.3} gap={78} /></>}
    {icons && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141418" /><Motes n={20} color={COLD} o={0.2} />
      {[['tire', 460], ['tooth', 960], ['fridge', 1460]].map(([k, x], i) => { const p = prog(s, W('f02', k as string), 0.35); if (p <= 0) return null; const b = spring(s, [W('f02', k as string)], 18, 6);
        return <g key={k as string} transform={`translate(${x},600) scale(${p * (1 + b * 0.1)})`}>
          {k === 'tire' && <><circle r={130} fill="#1a1a1e" stroke={INK} strokeWidth={6} /><circle r={60} fill="#8a8a96" /><path d="M90,-90 l40,-40 M110,-60 l50,-20" stroke={LED} strokeWidth={8} /></>}
          {k === 'tooth' && <><path d="M-80,-110 Q-110,-110 -100,-40 Q-90,40 -60,120 Q-40,140 -30,80 Q-15,30 0,30 Q15,30 30,80 Q40,140 60,120 Q90,40 100,-40 Q110,-110 80,-110 Q40,-130 0,-100 Q-40,-130 -80,-110 Z" fill="#f4f1e8" stroke={INK} strokeWidth={6} /><path d="M-10,-90 L10,-50 L-6,-20" stroke={INK} strokeWidth={5} fill="none" /></>}
          {k === 'fridge' && <><rect x={-90} y={-150} width={180} height={300} rx={14} fill="#dfe6ee" stroke={INK} strokeWidth={6} /><path d="M-90,-40 L90,-40 M60,-120 L60,-70 M60,-20 L60,40" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((j) => <circle key={j} cx={-30 + j * 30} cy={-180 - ((s * 40 + j * 20) % 50)} r={10 + j * 3} fill="#9a96a0" opacity={0.5} />)}</>}
        </g>; })}</>}
    {street && <><Street tone="day" scroll={s * 120} />
      <Murph x={1250 + Math.sin(s * 0.5) * 30} y={interpolate(s, [T('f03'), T('f04')], [230, 280], clamp)} s={interpolate(s, [T('f03'), T('m01'), T('f04'), T2('f04')], [0.3, 0.45, 0.5, 0.9], clamp)} talk={tm} eyes={prog(s, T('m01') - 0.6, 0.5)} mood="smug" bolt={flashAt(s, [T('f04', 0.6)])} />
      <Squash x={860} y={880} amt={spring(s, [T('f04', 0.6)], 18, 6)}><Egg x={860} y={880} walk={s < T('f04', 0.6) ? s * 9 : 0} mood={s > T('f04', 0.6) ? 'worried' : 'happy'} lookX={s > T('f04', 0.6) ? 1 : 0} lookY={s > T('f04', 0.6) ? -0.5 : 0} /></Squash></>}
  </Stage>; };

// ===== 2/15. FINN on stage =====
const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn'); const a = outro ? T('f59') : T('f06');
  return <Stage cam={outro ? [[a, 960, 600, 1.05], [T2('f59'), 960, 580, 1.0]] : [[a, 960, 600, 1.12], [T('f07'), 1060, 580, 1.0]]}>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#0b0a0d" /><Motes n={26} color={outro ? UMB : '#9cc8f0'} o={0.25} />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} /><ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Squash x={960} y={950} amt={spring(s, [a + 0.1, outro ? T('f59', 0.5) : T('f07')], 18, 6)}><Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? 'happy' : 'smile'} pose={s < a + 1.6 ? 'wave' : !outro && s > W('f07', 'Murph') ? 'point' : 'down'} band={outro ? UMB : undefined} lookX={!outro && s > T('f07') ? 1 : 0} /></Squash>
    {outro && <Umbrella x={1080} y={760} open={1} tilt={8} s={1.1} />}
    {!outro && s > W('f07', 'Murph') - 0.3 && <Murph x={1460} y={420} s={0.45 * prog(s, W('f07', 'Murph') - 0.3, 0.5)} mood="smug" />}
    {!outro && <Kin x={1460} y={680} txt="Murph." t={W('f07', 'Murph')} size={80} color="#9aa8c4" />}
    {!outro && <Kin x={1460} y={770} txt="whatever can go wrong, will." t={W('f07', 'whatever')} size={46} color="#cfcbd6" />}
    {outro && s > T('f59', 0.5) && <g transform={`translate(1500,${330}) scale(${0.8 + 0.2 * prog(s, T('f59', 0.5), 0.3) + spring(s, [T('f59', 0.5)], 20, 7) * 0.08})`} opacity={prog(s, T('f59', 0.5), 0.3)}>
      <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} />{T_(0, 22, 'SUBSCRIBE', 64, '#fff')}</g>}
    {outro && <Kin x={960} y={240} txt="buy the umbrella while it's sunny." t={T('f59', 0.6)} size={70} color="#9fe8b4" />}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ===== 3. PAYDAY =====
export const Payday: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tm = useTalk('murph'); const rope = btw(s, 'f12b', 'm02'); const clock = s >= T('m02');
  const labels = ['RENT', 'PHONE', 'CAR', 'STREAMING', 'TAKEOUT', 'TAKEOUT', 'GAME', 'GYM', 'MUSIC APP'];
  const bal = Math.round(interpolate(s, [T('f08'), W('f09', 'Rent'), T2('f09b'), T('f10'), W('f10', 'nothing')], [1840, 1840, 300, 43, 0], clamp));
  return <Stage cam={rope ? [[T('f12b'), 960, 480, 1.0]] : clock ? [[T('m02'), 1200, 500, 1.2]] : [[T('f08'), 900, 560, 1.15], [T('f09'), 960, 540, 1.0], [T('y01'), 760, 600, 1.2], [T('f11'), 960, 560, 1.0]]}
    over={<>{!rope && !clock && <><text x={960} y={110} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#cfcbd6">BALANCE</text>
        <text x={960} y={200} textAnchor="middle" fontFamily={HAND} fontSize={96} fill={bal < 100 ? '#ff8a7a' : '#9fe8b4'} stroke={INK} strokeWidth={10} paintOrder="stroke">${bal.toLocaleString('en-US')}</text></>}
      {s > T('f11') && s < T('f12b') && <Kin x={960} y={1000} txt="fine... right up until the day it isn't." t={W('f11', 'Right up')} size={56} color="#cfcbd6" />}
      {rope && <Kin x={960} y={140} txt="no net." t={W('f12b', 'no net')} size={100} color="#ff8a7a" />}</>}>
    {!rope && !clock && <><Room tone="warm" window lamp={1} /><Motes n={22} color={WARM} o={0.25} />
      <Squash x={760} y={860} amt={spring(s, [T('f08'), T('f10'), T('y01')], 20, 6)}><Egg x={760} y={860} pose={s < W('f09', 'Rent') ? 'up' : s < T('y01') ? 'phone' : s < T('f11') ? 'shrug' : 'down'} mood={s < W('f09', 'Rent') ? 'happy' : s < T('y01') ? 'worried' : 'smile'} talk={ty} lookX={1} prop={s >= W('f09', 'Rent') && s < T('y01') ? <Phone /> : undefined} /></Squash>
      {s < W('f09', 'Rent') && Array.from({length: 16}, (_, i) => { const p = prog(s, T('f08', 0.2) + i * 0.08, 0.9); return p > 0 && p < 1 ? <Coin key={i} x={760 + (rnd(i) - 0.5) * 320} y={-40 + p * 760} /> : null; })}
      {labels.map((lb, i) => { const t = interpolate(i, [0, 8], [W('f09', 'Rent'), T('f09b', 0.7)]); const p = prog(s, t, 1.4, (u) => u); if (p <= 0 || p >= 1) return null;
        const x = 800 + p * 1100, y = 600 - Math.sin(p * Math.PI) * 300 - (i % 3) * 30; return <g key={i} opacity={1 - p * 0.6}><Coin x={x} y={y} r={26} /><text x={x} y={y - 40} textAnchor="middle" fontFamily={HAND} fontSize={38} fill={WARM} stroke={INK} strokeWidth={6} paintOrder="stroke">{lb}</text></g>; })}</>}
    {rope && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141826" />{Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 5) * 500} r={1.5} fill="#fff" opacity={0.5} />)}
      <rect x={-200} y={420} width={420} height={900} fill="#232a3c" /><rect x={1700} y={420} width={420} height={900} fill="#232a3c" /><path d="M220,430 Q960,470 1700,430" stroke="#cfcbd6" strokeWidth={5} fill="none" />
      <g transform={`translate(${interpolate(s, [T('f12b'), T2('f12b')], [500, 1100], clamp)},452) rotate(${Math.sin(s * 3) * 8})`}><Egg x={0} y={0} s={0.6} mood="worried" sweat arms={{l: [100, 20], r: [100, 20]}} /></g>
      <text x={960} y={1000} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#6a6a76">(no net)</text></>}
    {clock && <><Street tone="day" /><Murph x={1200} y={380} s={0.7} talk={tm} mood="smug" />
      <g transform="translate(900,520)"><circle r={90} fill="#f4f1e8" stroke={INK} strokeWidth={6} /><path d={`M0,0 L0,-60`} stroke={INK} strokeWidth={6} transform={`rotate(${s * 360})`} /><path d="M0,0 L40,0" stroke={INK} strokeWidth={6} /></g>
      <Egg x={600} y={880} walk={s * 9} mood="happy" /></>}
  </Stage>; };

// ===== 4. SUNNY =====
export const Sunny: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tm = useTalk('murph'); const brain = btw(s, 'f14', 'f15'); const stats = btw(s, 'f15', 'f16'); const late = s >= T('f16');
  return <Stage cam={brain || stats ? [[T('f14'), 960, 540, 1]] : late ? [[T('f16'), 960, 540, 1.0], [T('f16b'), 1100, 500, 1.12]] : [[T('f13'), 960, 540, 1.0], [T('y02'), 820, 620, 1.2], [T('m03'), 1150, 460, 1.15]]}
    over={<>{stats && <><Kin x={480} y={200} txt="~ half could cover $1,000" t={W('f15', 'half')} size={56} color="#9fe8b4" /><Kin x={1440} y={200} txt="1 in 3 would borrow" t={W('f15', 'third')} size={56} color="#ff8a7a" />
        <Kin x={960} y={1020} txt="Bankrate survey, January 2026" t={T('f15', 0.2)} size={28} color="#6a6672" /></>}
      {brain && <Kin x={960} y={140} txt="tigers: YES.  car in 6 months: ...meh." t={T('f14', 0.3)} size={60} color="#fff" />}
      {late && s < T('f16b') && <Kin x={960} y={140} txt="nobody buys an umbrella when it's sunny" t={T('f16', 0.2)} size={58} color="#2f3646" />}
      {s > T('f16b') && <Kin x={960} y={140} txt="no warning. no appointment." t={T('f16b', 0.15)} size={68} color="#2f3646" />}</>}>
    {!brain && !stats && <><Street tone="day" scroll={s * 120} /><Motes n={14} color="#fff" o={0.25} />
      <Murph x={(late ? 1560 : 1250) + Math.sin(s * 0.5) * 30} y={late ? 320 : 260} s={interpolate(s, [T('f13'), T('m03'), T2('m03')], [0.4, 0.5, 0.7], clamp)} talk={tm} mood="smug" />
      <Squash x={820} y={880} amt={spring(s, [T('y02'), T('m03')], 18, 6)}><Egg x={820} y={880} walk={late ? 0 : s * 9} mood="happy" talk={ty} pose={btw(s, 'y02', 'm03') ? 'shrug' : 'down'} lookX={late ? 1 : 0} /></Squash>
      {late && <g transform="translate(1180,880)"><rect x={-160} y={-300} width={320} height={300} fill="#e8e2d0" stroke={INK} strokeWidth={5} /><rect x={-180} y={-340} width={360} height={60} fill={UMB} stroke={INK} strokeWidth={5} />{T_(0, -298, 'UMBRELLAS', 40, '#fff')}
        <rect x={-120} y={-250} width={240} height={140} fill="#bcd6e8" stroke={INK} strokeWidth={4} />{T_(0, -170, 'nobody here', 30, '#5a6070')}<rect x={-40} y={-100} width={80} height={100} fill="#8a6a4a" stroke={INK} strokeWidth={4} /></g>}
      {s > T('f16b') && <g transform="translate(560,420) rotate(-4)"><rect x={-130} y={-120} width={260} height={240} rx={10} fill="#f4f1e8" stroke={INK} strokeWidth={5} /><rect x={-130} y={-120} width={260} height={50} fill="#c84a3a" />{T_(0, -82, 'NEXT TUESDAY', 30, '#fff')}
        {Array.from({length: 12}, (_, i) => <rect key={i} x={-110 + (i % 4) * 56} y={-50 + Math.floor(i / 4) * 52} width={44} height={40} fill={i === 9 ? '#9aa8c4' : '#e0dbd0'} />)}</g>}</>}
    {brain && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141418" />
      <g transform="translate(960,560)"><path d="M-300,0 Q-320,-260 -60,-260 Q0,-330 80,-270 Q320,-280 310,-20 Q330,200 60,220 Q-20,280 -100,220 Q-330,230 -300,0 Z" fill="#f2a4b8" stroke={INK} strokeWidth={6} />
        <g transform={`translate(-130,-40) scale(${1 + Math.abs(spring(s, [T('f14', 0.2)], 16, 5)) * 0.2})`}><circle r={90} fill="#ff9a3a" stroke={INK} strokeWidth={5} />{[-40, 0, 40].map((x) => <path key={x} d={`M${x},-88 l10,40`} stroke={INK} strokeWidth={8} />)}<circle cx={-30} cy={-10} r={10} fill={INK} /><circle cx={30} cy={-10} r={10} fill={INK} /><path d="M-30,40 Q0,60 30,40" stroke={INK} strokeWidth={6} fill="none" /></g>
        <g transform="translate(170,40) scale(0.25)"><Car x={0} y={0} /></g>{T_(170, 110, 'zzz', 40, '#5a6070')}</g></>}
    {stats && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141418" /><Beans x={250} y={380} n={50} hi={0} t={T('f15', 0.1)} cols={10} gap={50} sc={0.17} />
      <g>{Array.from({length: 100}, (_, i) => { const on = i < 47 && s > W('f15', 'half') + 0.5; return null; })}</g>
      <Beans x={1180} y={380} n={30} hi={10} t={W('f15', 'third')} cols={6} gap={80} sc={0.22} />
      {s > W('f15', 'half') && <rect x={235} y={340} width={470} height={Math.min(1, prog(s, W('f15', 'half') + 0.3, 0.8)) * 360} fill="#3fbf6a" opacity={0.15} />}</>}
  </Stage>; };

// ===== 5. TUESDAY =====
export const Tuesday: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tm = useTalk('murph'); const bang = W('f18', 'Clunk'); const shop = s >= T('f19'); const phone = btw(s, 'f20', 'y03') && s > W('f20', 'checks');
  return <Stage cam={shop ? [[T('f19'), 960, 560, 1.0], [T('f20'), 1100, 560, 1.1], [T('y03'), 760, 600, 1.2], [T('m05'), 1150, 480, 1.1], [T('f21'), 960, 540, 1.0]] : [[T('f17'), 900, 560, 1.0], [bang, 960, 600, 1.15], [T('m04'), 960, 470, 0.95]]}
    flash={flashAt(s, [T('m04') - 0.6])}
    over={<>{shop && s > W('f20', 'Twelve') && s < T('y03') && <Kin x={1300} y={200} txt="$1,200" t={W('f20', 'Twelve')} size={130} color={LED} />}
      {s > T('f21') && <Kin x={960} y={160} txt="problem solved? no. problem MOVED." t={W('f21', 'Wrong')} size={70} color="#ff8a7a" />}</>}>
    {!shop && <><Street tone={s > bang - 0.5 ? 'grey' : 'day'} scroll={s < bang ? s * 900 : bang * 900 + (1 - Math.exp(-(s - bang) * 6)) * 120} /><Rain n={60} o={prog(s, T('m04') - 0.6, 1.2) * 0.6} />
      <g transform={`rotate(${s > bang ? Math.min(2, (s - bang) * 6) : Math.sin(s * 20) * 0.6},900,860)`}><Car x={900} y={880} /><circle cx={940} cy={750} r={22} fill="#f2efe8" stroke={INK} strokeWidth={3} /></g>
      {s < bang && [0, 1, 2].map((i) => { const p = ((s * 0.7 + i / 3) % 1); return <text key={i} x={960 + p * 80} y={680 - p * 120} fontFamily={HAND} fontSize={40} fill={INK} opacity={1 - p}>♪</text>; })}
      {s > bang && Array.from({length: 10}, (_, i) => { const p = ((s - bang) * 0.5 + i / 10) % 1; return <circle key={i} cx={1150 + p * 80 + Math.sin(p * 9 + i) * 20} cy={800 - p * 300} r={20 + p * 40} fill="#8a8a96" opacity={0.6 * (1 - p)} />; })}
      <Murph x={980} y={interpolate(s, [bang, T('m04') - 0.6], [-200, 260], {...clamp, easing: smooth})} s={interpolate(s, [bang, T('m04')], [0.6, 1.2], clamp)} talk={tm} mood="happy" rain={s > T('m04') - 0.6 ? 0.8 : 0} bolt={flashAt(s, [T('m04') - 0.6])} /></>}
    {shop && <><rect x={-600} y={-400} width={3120} height={1260} fill="#3a3e48" /><rect x={-600} y={860} width={3120} height={600} fill="#24262c" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={200 + i * 420} y={180} width={300} height={40} fill="#4a4e58" />)}<path d="M1460,860 L1460,500 L1700,500" stroke="#6a6e78" strokeWidth={14} fill="none" />
      <Car x={1440} y={880} s={0.9} /><g transform="translate(1530,620)"><path d="M-60,0 L60,0" stroke="#8a8a96" strokeWidth={10} /></g>
      <g><Egg x={1150} y={880} look="friend" mood="neutral" pose={s < T('f20') ? 'chin' : 'hold'} lookX={-1} /><Cap x={1150} y={880} /></g>
      <Squash x={620} y={880} amt={spring(s, [T('y03'), W('f21', 'credit')], 18, 6)}><Egg x={620} y={880} mood={s < T('f20') ? 'worried' : 'shock'} talk={ty} pose={s < T('y03') ? 'chin' : s < T('m05') ? 'up' : 'reach'} sweat={s > T('f20')} lookX={1} /></Squash>
      <Murph x={900} y={230} s={0.85} talk={tm} mood="smug" rain={0.3} />
      {s > T('f20') && <Bill x={1150} y={560 - (1 - prog(s, T('f20'), 0.5)) * 500} r={-6 + spring(s, [T('f20', 0.1)]) * 6} t="REPAIR" amt="$1,200" s={0.9} />}
      {phone && <BigPh x={760} y={480} r={-4} s={0.8}>{T_(0, -160, 'CHECKING', 38, '#5a6070')}{T_(0, -60, '$43.12', 84, '#c22a2a')}</BigPh>}
      {s > W('f21', 'credit') && <g transform={`translate(${interpolate(s, [W('f21', 'credit'), W('f21', 'credit') + 0.5], [400, 760], {...clamp, easing: smooth})},640) rotate(-10)`}><rect x={-130} y={-80} width={260} height={160} rx={20} fill="#2a3a6a" stroke={INK} strokeWidth={6} /><rect x={-90} y={-30} width={50} height={38} rx={6} fill="#e8c23a" /><text x={-90} y={60} fontFamily={HAND} fontSize={28} fill="#f2efe8">•••• 2209</text></g>}</>}
  </Stage>; };

// ===== 6. DOMINOES =====
export const Dominoes: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tm = useTalk('murph'); const ds: [string, string, string][] = [['f23', 'late', 'LATE'], ['f23', 'loses', 'LOST SHIFT'], ['f23', 'smaller', 'SMALLER PAY'], ['f24', 'rent is late', 'RENT LATE'], ['f24', 'late fee', 'LATE FEE'], ['f24', 'another fee', 'OVERDRAFT'], ['f24b', 'cut off', 'PHONE OFF'], ['f24c', 'friend', 'BORROW']];
  const friend = btw(s, 'f24c', 'y04');
  return <Stage cam={friend ? [[T('f24c'), 960, 560, 1.1]] : [[T('f22'), 560, 640, 1.2], [T('f24'), 960, 620, 1.1], [T('f24b'), 1240, 620, 1.15], [T('y04'), 1500, 620, 1.2], [T('f25'), 960, 520, 0.95], [T('m06'), 1000, 460, 1.05]]}
    flash={flashAt(s, [T('f26', 0.5)])}
    over={<>{s > T('f25') && s < T('f26') && <Kin x={960} y={170} txt="being broke is expensive." t={W('f25', 'Being broke')} size={90} color="#ff8a7a" />}
      {s > T('f26') && <Kin x={960} y={170} txt="one bad day → one bad month" t={T('f26', 0.1)} size={74} color="#fff" />}</>}>
    {!friend && <><rect x={-600} y={-400} width={3120} height={1860} fill="#16181e" /><rect x={-600} y={860} width={3120} height={600} fill="#0e0f13" /><Rain n={50} o={0.35} />
      {ds.map(([id, w, lb], i) => <Domino key={i} x={320 + i * 150} y={860} t={W(id, w)} label={lb} />)}
      <Murph x={interpolate(s, [T('f22'), T2('f24c')], [380, 1300], clamp)} y={300} s={1.1} talk={tm} mood="happy" rain={s > T('f23') ? 0.9 : 0.2} bills bolt={flashAt(s, [T('f26', 0.5)])} />
      <Squash x={1560} y={860} amt={spring(s, [T('y04'), T('f25')], 18, 6) * -1.3}><Egg x={1560} y={860} mood={s > T('y04') ? 'shock' : 'sad'} talk={ty} pose={s > T('y04') ? 'up' : 'shrug'} sweat lookX={-1} /></Squash></>}
    {friend && <><Room tone="blue" window={false} /><Egg x={760} y={860} mood="sad" pose="hug" lookY={1} lookX={0.4} /><Egg x={1160} y={860} look="friend" mood="worried" pose="chin" lookY={1} lookX={-0.4} />
      {[0, 1, 2].map((i) => <text key={i} x={960 + (i - 1) * 40} y={500 - ((s * 30 + i * 20) % 40)} fontFamily={HAND} fontSize={40} fill="#6a6a76">.</text>)}{T_(960, 400, '(awkward)', 40, '#6a6a76')}</>}
  </Stage>; };

// ===== 7. THE SHORTCUT =====
export const Shortcut: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tm = useTalk('murph'); const calc = btw(s, 'f28', 'f30'); const loop = btw(s, 'f30', 'f30b'); const trap = s >= T('f30b');
  return <Stage cam={calc || loop ? [[T('f28'), 960, 540, 1]] : trap ? [[T('f30b'), 960, 540, 1.05], [T('y05'), 820, 600, 1.15]] : [[T('f27'), 1060, 520, 1.1], [T('m07'), 1200, 460, 1.15]]}
    over={<>{calc && <><Kin x={960} y={240} txt="$15 per $100" t={T('f28', 0.05)} size={110} color="#ffcc33" /><Kin x={960} y={360} txt="...for 2 weeks" t={W('f28', 'two weeks')} size={70} color="#cfcbd6" />
        <Kin x={960} y={560} txt="$15 × 26 = $390 a year" t={W('f29', 'twenty-six')} size={90} color="#fff" /><Kin x={960} y={780} txt="≈ 390% a year" t={W('f29', 'almost four')} size={150} color={LED} rot={-4} />
        <Kin x={960} y={1010} txt="typical two-week payday loan (CFPB)" t={T('f29', 0.3)} size={28} color="#6a6672" /></>}
      {loop && <Kin x={960} y={160} txt="roll it over. and over. and over." t={W('f30', 'roll')} size={70} color="#ffcc33" />}
      {trap && <Kin x={960} y={150} txt="a trapdoor with a nice sign on it" t={W('f30b', 'trapdoor')} size={70} color="#ff8a7a" />}</>}>
    {!calc && !loop && <><Street tone="night" /><Rain n={70} o={0.5} /><LoanSign x={1180} y={860} s={1.2} />
      {!trap && <Murph x={1500} y={330} s={0.9} talk={tm} mood="smug" rain={0.3} />}
      {trap && <><rect x={1000} y={860} width={360} height={20} fill="#000" /><path d={`M1000,860 L${1000 + Math.cos(prog(s, T('f30b', 0.3), 0.5) * 1.3) * 180},${860 + Math.sin(prog(s, T('f30b', 0.3), 0.5) * 1.3) * 180}`} stroke="#6a4a32" strokeWidth={16} /></>}
      <Squash x={700} y={880} amt={spring(s, [T('y05')], 18, 6)}><Egg x={s < T('y05') ? 700 : 700 - (s - T('y05')) * 140} y={880} mood={s < T('y05') ? 'worried' : 'determined'} talk={ty} pose={btw(s, 'y05') && s < T('y05', 0.5) ? 'guard' : 'down'} lookX={s < T('y05') ? 1 : -1} walk={s > T('y05', 0.5) ? s * 10 : 0} /></Squash></>}
    {calc && <rect x={-200} y={-200} width={2320} height={1480} fill="#141418" />}
    {loop && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141418" /><g transform={`translate(960,600) rotate(${s * 90})`}><circle r={240} fill="none" stroke="#ffcc33" strokeWidth={20} strokeDasharray="300 80" />
      {[0, 1, 2].map((i) => <g key={i} transform={`rotate(${i * 120}) translate(240,0)`}><path d="M-24,-20 L0,24 L24,-20 Z" fill="#ffcc33" /></g>)}</g>
      <g transform={`translate(960,600) rotate(${-s * 90})`}><Coin x={0} y={0} r={60} /></g>
      <g transform={`translate(${960 + Math.cos(s * 1.6) * 360},${600 + Math.sin(s * 1.6) * 200}) scale(0.45)`}><Egg x={0} y={0} mood="worried" walk={s * 14} sweat /></g></>}
  </Stage>; };

// ===== 8. THE MATH =====
export const MathSc: React.FC = () => { const {s} = useSec(); const tm = useTalk('murph'); const jar = btw(s, 'f34b', 'f35'); const storm = s >= T('f35');
  const t0 = T('f32'); const mo = interpolate(s, [t0 + 0.3, T2('f33')], [0, 89], clamp); const bal = (m: number, pay: number | null) => { let b = 1200; for (let i = 0; i < m; i++) { const it = b * 0.224 / 12; const p = pay ?? Math.max(b * 0.01 + it, 25); b = Math.max(0, b + it - p); } return b; };
  return <Stage cam={storm ? [[T('f35'), 960, 560, 1.0], [T('m08'), 960, 480, 1.1]] : [[T('f31'), 960, 540, 1.0], [T2('f34b'), 960, 540, 1.04]]} flash={storm ? flashAt(s, [T('f36', 0.2)]) : 0}
    over={<>{!storm && !jar && <><Kin x={960} y={130} txt="$1,200 at ~22% · minimum payments" t={T('f31', 0.3)} size={60} color="#fff" />
        {s > t0 && <text x={1720} y={300} textAnchor="end" fontFamily={HAND} fontSize={60} fill="#ff8a7a" stroke={INK} strokeWidth={8} paintOrder="stroke">month {Math.round(mo)}</text>}
        <Kin x={1300} y={420} txt="≈ 7½ years" t={W('f32', 'seven')} size={100} color={LED} t2={T('f34')} />
        <Kin x={1300} y={560} txt="≈ $2,364 paid" t={W('f33', 'two thousand')} size={90} color="#ff8a7a" t2={T('f34')} />
        <Kin x={1300} y={420} txt="$100/mo → 14 months" t={W('f34', 'hundred a month')} size={80} color="#ffcc33" /><Kin x={1300} y={540} txt="≈ $1,371 paid" t={W('f34', 'fourteen')} size={70} color="#ffcc33" /></>}
      {jar && <><Kin x={1300} y={300} txt="interest: $0" t={W('f34b', 'Interest')} size={80} color="#9fe8b4" /><Kin x={1300} y={420} txt="fees: $0" t={W('f34b', 'Fees')} size={80} color="#9fe8b4" /><Kin x={1300} y={540} txt="years: 0" t={W('f34b', 'Years')} size={80} color="#9fe8b4" /></>}
      {storm && <Kin x={960} y={150} txt="nothing between him and the storm." t={T('f36', 0.05)} size={74} color="#fff" />}</>}>
    {!storm && !jar && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141418" />
      <g transform="translate(200,860)"><path d="M0,0 L900,0 M0,0 L0,-520" stroke="#6a6a76" strokeWidth={4} />{T_(0, 50, '0', 30, '#9a96a0')}{T_(900, 50, '89 months', 30, '#9a96a0')}{T_(-40, -500, '$1,200', 28, '#9a96a0')}
        {(() => { const pts: string[] = []; for (let m = 0; m <= mo; m++) pts.push(`${m / 89 * 900},${-bal(m, null) / 1200 * 500}`); return pts.length > 1 ? <path d={'M' + pts.join(' L')} stroke={LED} strokeWidth={8} fill="none" /> : null; })()}
        {s > T('f34') && (() => { const k = prog(s, T('f34'), 2.5, (u) => u) * 14; const pts: string[] = []; for (let m = 0; m <= k; m++) pts.push(`${m / 89 * 900},${-bal(m, 100) / 1200 * 500}`); return pts.length > 1 ? <path d={'M' + pts.join(' L')} stroke="#ffcc33" strokeWidth={8} fill="none" /> : null; })()}</g>
      </>}
    {jar && <><Street tone="day" /><Jar x={760} y={880} s={1.1} lvl={interpolate(s, [T('f34b', 0.3), T('f34b', 0.5)], [1, 0.08], clamp)} amt="$1,300" /><Bill x={1280} y={760} t="REPAIR" amt="PAID" red={false} s={0.9} /></>}
    {storm && <><Street tone="night" /><Rain n={120} o={0.8} /><Murph x={900} y={300} s={1.4} talk={tm} mood="happy" rain={1} bolt={flashAt(s, [T('f36', 0.2)])} />
      <Egg x={900} y={880} sit mood="sad" pose="hug" lookY={1} />{s < T('f36') && <g transform="translate(1400,880)"><Car x={0} y={0} s={0.7} /></g>}</>}
  </Stage>; };

// ===== 9. GRAN =====
export const GranSc: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tg = useTalk('gran'); const past = btw(s, 'g03b', 'g03c');
  const who = [...[['y06', 'you'], ['g02', 'gran'], ['f38', 'jar'], ['g03', 'gran'], ['g03b', 'past'], ['y06b', 'you'], ['g03c', 'gran'], ['y07', 'you'], ['g04', 'gran'], ['f39', 'both']]].reverse().find(([id]) => s >= T(id as string));
  const cam: K[] = [[T('f37'), 960, 560, 1.0], [T('g01'), 1100, 560, 1.1], [T('y06'), 760, 600, 1.15], [T('g02'), 1100, 560, 1.12], [T('f38'), 1300, 470, 1.4], [T('g03'), 1150, 520, 1.1], [T('y06b'), 760, 600, 1.15], [T('g03c'), 1100, 560, 1.12], [T('y07'), 760, 600, 1.15], [T('g04'), 1100, 560, 1.15], [T('f39'), 960, 540, 1.0]];
  void who;
  return <Stage cam={past ? [[T('g03b'), 960, 540, 1.0]] : cam}
    over={<>{s > T('g02') && s < T('f38') && <Kin x={960} y={140} txt="buy the umbrella when it's sunny." t={W('g02', 'You buy')} size={70} color="#9fe8b4" />}
      {past && <Kin x={960} y={140} txt="1982" t={T('g03b')} size={110} color="#e8d2a0" />}
      {s > T('g04') && <Kin x={960} y={140} txt="tiny is fine. zero is the problem." t={W('g04', 'Tiny')} size={74} color="#9fe8b4" />}</>}>
    {!past && <><Room tone="warm" window lamp={1} /><Motes n={18} color={WARM} o={0.25} />
      <rect x={1180} y={560} width={380} height={18} fill="#6a4a32" stroke={INK} strokeWidth={4} /><Jar x={1300} y={556} s={0.55} lvl={0.8} />
      <rect x={760} y={720} width={420} height={18} rx={4} fill="#6a4a32" stroke={INK} strokeWidth={4} /><path d="M800,738 L800,860 M1140,738 L1140,860" stroke="#4a3424" strokeWidth={10} />
      <ellipse cx={960} cy={712} rx={60} ry={14} fill="#f4f1e8" stroke={INK} strokeWidth={3} />{[0, 1].map((i) => <path key={i} d={`M${950 + i * 20},${690 - ((s * 30 + i * 20) % 40)} q8,-12 0,-24`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.5} />)}
      <Squash x={660} y={860} amt={spring(s, [T('y06'), T('y06b'), T('y07')], 18, 6)}><Egg x={660} y={860} mood={s < T('g02') ? 'sad' : s < T('y07') ? 'neutral' : s < T('g04') ? 'worried' : 'smile'} talk={ty} lookX={1} pose={btw(s, 'y06b', 'g03c') ? 'up' : 'hug'} /></Squash>
      {s < T('g01') + 2 && Array.from({length: 5}, (_, i) => { const p = ((s * 0.6 + i / 5) % 1); return <circle key={i} cx={630 + i * 16} cy={590 + p * 200} r={5} fill="#9cc8f0" opacity={1 - p} />; })}
      <Squash x={1060} y={860} amt={spring(s, [T('g01'), T('g02'), T('g04')], 16, 6)}><Gran x={1060} y={860} talk={tg} pose={btw(s, 'f38', 'g03b') ? 'point' : btw(s, 'g02', 'f38') ? 'reach' : 'down'} mood="smile" /></Squash>
      {btw(s, 'g02', 'f38') && <Umbrella x={980} y={720} open={prog(s, W('g02', 'umbrella'), 0.5) * (1 + spring(s, [W('g02', 'umbrella') + 0.5], 18, 7) * 0.1)} tilt={-18} s={1.05} />}</>}
    {past && <><rect x={-200} y={-200} width={2320} height={1480} fill="#5a4a3a" /><rect x={-200} y={860} width={2320} height={600} fill="#3a2e24" />
      <g transform="translate(1260,860)"><rect x={-130} y={-360} width={260} height={360} rx={10} fill="#8a8a8a" stroke={INK} strokeWidth={6} />{T_(0, -300, 'FURNACE', 36, '#2a2a2a')}<path d="M-90,-120 L90,-120" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((i) => <circle key={i} cx={60 + i * 20} cy={-400 - ((s * 30 + i * 20) % 60)} r={16} fill="#6a6a6a" opacity={0.6} />)}</g>
      <g transform={`translate(${interpolate(s, [T('g03b', 0.5), T2('g03b')], [500, 820], clamp)},860)`}><Gran x={0} y={0} talk={tg} pose="hold" mood="determined" lookX={1} /></g><Jar x={820} y={720} s={0.4} lvl={0.6} />
      <rect x={-200} y={-200} width={2320} height={1480} fill="#c8a070" opacity={0.18} /></>}
  </Stage>; };

// ===== 10. FIVE MOVES =====
export const Moves: React.FC = () => { const {s} = useSec();
  const mv: [string, string, string][] = [['f41', '1', 'start tiny: $25 a week'], ['f42', '2', 'make it automatic'], ['f43', '3', 'its own account'], ['f44', '4', '$1,000 → 3–6 months'], ['f45', '5', 'used it? refill it']];
  const cur = [...mv].reverse().find(([id]) => s >= T(id)); const safe = s >= T('f45b'); const id = cur ? cur[0] : 'f40';
  return <Stage cam={[[T('f40'), 960, 540, 1.0], [T2('f45b'), 1000, 540, 1.04]]}
    over={<>{mv.map(([mid, n, txt], i) => { const p = prog(s, T(mid), 0.4); if (p <= 0) return null; const on = cur && cur[0] === mid && !safe;
      return <g key={mid} transform={`translate(${100 - (1 - p) * 200},${220 + i * 120})`} opacity={p}><rect x={0} y={-50} width={660} height={92} rx={20} fill={on ? '#22303a' : '#1e1d24'} stroke={on ? UMB : '#3a3846'} strokeWidth={4} />{T_(44, 14, n, 48, on ? UMB : '#9a96a0')}<text x={100} y={14} fontFamily={HAND} fontSize={42} fill={on ? '#fff' : '#9a96a0'}>{txt}</text></g>; })}
      {s < T('f41') && <Kin x={960} y={540} txt="5 moves." t={T('f40', 0.2)} size={150} color={UMB} />}
      {safe && <Kin x={1340} y={180} txt="boring + safe + reachable" t={W('f45b', 'boring')} size={60} color="#9fe8b4" />}</>}>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#141317" /><rect x={-200} y={860} width={2320} height={600} fill="#0e0d10" /><Motes n={22} color={UMB} o={0.2} />
    <Squash x={1180} y={860} amt={spring(s, mv.map((m) => T(m[0])), 18, 6)}><Egg x={1180} y={860} band={UMB} mood="smile" pose={id === 'f41' ? 'hold' : id === 'f42' ? 'phone' : id === 'f43' ? 'point' : id === 'f44' ? 'up' : 'reach'} lookX={1} prop={id === 'f42' ? <Phone /> : undefined} /></Squash>
    {!safe && id === 'f41' && <g><Jar x={1520} y={860} s={0.6} lvl={0.1} />{s > W('f41', 'swaps') && <g transform={`translate(1500,${560 - prog(s, W('f41', 'swaps'), 0.6) * 200})`} opacity={1 - prog(s, W('f41', 'swaps') + 0.4, 0.4)}><rect x={-50} y={-40} width={100} height={70} rx={6} fill="#e8833a" stroke={INK} strokeWidth={4} />{T_(0, 6, 'TAKEOUT', 22, INK)}<path d="M-60,-50 L60,40 M60,-50 L-60,40" stroke={LED} strokeWidth={8} /></g>}</g>}
    {!safe && id === 'f42' && <BigPh x={1560} y={520} s={0.7} light="#e9f4ec">{T_(0, -150, 'PAYDAY', 36, '#5a6070')}{T_(0, -60, 'AUTO $25', 60, '#2e6b3f')}{T_(0, 20, '→ RAINY DAY', 36, '#2e6b3f')}</BigPh>}
    {!safe && id === 'f43' && <g transform="translate(1560,560) rotate(-6)"><rect x={-180} y={-110} width={360} height={220} rx={24} fill="#2e6b3f" stroke={INK} strokeWidth={6} />{T_(0, -30, 'RAINY DAY', 50, '#fff')}{T_(0, 40, 'only for rain', 30, '#cfe8d6')}</g>}
    {!safe && id === 'f44' && <g transform="translate(1380,420)"><rect x={0} y={-30} width={460} height={60} rx={30} fill="#2b2a31" /><rect x={0} y={-30} width={460 * prog(s, T('f44', 0.1), 2.5, (u) => u)} height={60} rx={30} fill={UMB} />{T_(120, 80, '$1,000', 40, '#9fe8b4')}{T_(380, 80, '3–6 months', 40, '#9fe8b4')}</g>}
    {!safe && id === 'f45' && <g><Jar x={1520} y={860} s={0.6} lvl={interpolate(s, [T('f45'), T('f45', 0.4), T('f45', 0.9)], [0.8, 0.1, 0.8], clamp)} /><g transform={`translate(1520,420) rotate(${s * 120})`}><path d="M-60,0 A60,60 0 1 1 0,60" stroke={UMB} strokeWidth={10} fill="none" /><path d="M-6,46 L0,70 L20,54 Z" fill={UMB} /></g></g>}
    {safe && <><g transform="translate(1440,700)"><rect x={-130} y={-170} width={260} height={240} rx={16} fill="#5a6070" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-50} r={60} fill="#3a3e48" stroke={INK} strokeWidth={5} /><path d="M0,-50 L40,-50" stroke="#cfcbd6" strokeWidth={6} transform={`rotate(${s * 60},0,-50)`} />{T_(0, 50, 'SAVINGS', 32, '#fff')}<path d="M-100,-210 L100,-210" stroke={UMB} strokeWidth={8} />{T_(0, -225, '✓', 50, UMB)}</g>
      <g transform="translate(1760,700)"><path d="M-120,-200 L-60,-120 L-10,-170 L40,-40 L110,20" stroke={LED} strokeWidth={8} fill="none" /><path d="M-130,40 L130,40 M-130,40 L-130,-220" stroke="#6a6a76" strokeWidth={4} />{T_(0, 90, 'stocks: can drop', 30, '#ff8a7a')}<path d="M-120,-230 L120,30 M120,-230 L-120,30" stroke={LED} strokeWidth={6} opacity={0.6} /></g></>}
  </Stage>; };

// ===== 11. EMERGENCY? quiz =====
export const Quiz: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tm = useTalk('murph');
  const items: [string, string, string, boolean][] = [['f45d', 'Concert', 'FRONT ROW', false], ['f45d', 'Sneakers', '50% OFF', false], ['f45e', 'tooth', 'TOOTH', true], ['f45e', 'Car', "CAR WON'T START", true], ['f45e', 'job', 'LOST JOB', true]];
  return <Stage cam={[[T('f45c'), 960, 540, 1.0], [T2('f45d'), 960, 540, 1.0], [T('m09b'), 1300, 520, 1.1], [T('f45e'), 960, 540, 1.0], [T('y08b'), 760, 600, 1.15], [T('f45f'), 960, 560, 1.0], [T('y08'), 760, 600, 1.15], [T('m09'), 1300, 460, 1.1]]}
    over={<>{s < T('f45d') && <Kin x={960} y={160} txt="EMERGENCY... or NOT?" t={T('f45c', 0.5)} size={100} color="#ffcc33" />}
      {s > T('f45f') && s < T('y08') && <Kin x={960} y={150} txt="excited? → not an emergency." t={T('f45f')} size={70} color="#9fe8b4" />}</>}>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#2a1e3a" /><rect x={-200} y={860} width={2320} height={600} fill="#1a1226" />
    {Array.from({length: 18}, (_, i) => <circle key={i} cx={100 + i * 100} cy={60} r={10} fill={Math.sin(s * 6 + i) > 0 ? '#ffcc33' : '#6a4a20'} />)}
    {items.map(([id, w, lb, yes], i) => { const t = W(id, w); const p = prog(s, t, 0.35); if (p <= 0 || s > T('f45f')) return null; const st = prog(s, t + 0.7, 0.2);
      return <g key={i} transform={`translate(${300 + i * 330},${470}) scale(${p})`}><rect x={-140} y={-110} width={280} height={220} rx={18} fill="#f4f1e8" stroke={INK} strokeWidth={5} />{T_(0, 10, lb, lb.length > 10 ? 30 : 40, INK)}
        {st > 0 && <text x={0} y={150} textAnchor="middle" fontFamily={HAND} fontSize={38 * (2.2 - st * 1.2)} fill={yes ? '#2e8f50' : '#c22a2a'} transform="rotate(-8,0,150)">{yes ? 'EMERGENCY' : 'NOT ONE'}</text>}</g>; })}
    <Squash x={760} y={880} amt={spring(s, [T('y08b'), T('y08')], 18, 6)}><Egg x={760} y={880} band={s > T('y08') ? UMB : undefined} mood={s > T('y08') ? 'determined' : 'smile'} talk={ty} pose={btw(s, 'y08') ? 'fist' : 'chin'} lookX={1} /></Squash>
    <Murph x={s > T('m09') ? 1400 + (s - T('m09')) * 200 : 1400} y={s > T('m09') ? 300 - (s - T('m09')) * 60 : 300} s={0.7} talk={tm} mood={s > T('m09') ? 'grumpy' : 'smug'} />
    {btw(s, 'm09b', 'f45e') && <g transform="translate(1250,420) rotate(10)"><rect x={-70} y={-40} width={140} height={80} rx={8} fill="#e8833a" stroke={INK} strokeWidth={4} />{T_(0, 10, 'LTD ED.', 28, INK)}</g>}
    {s > T('y08') && <Kin x={760} y={420} txt="$25 / week" t={T('y08', 0.3)} size={60} color="#9fe8b4" />}
  </Stage>; };

// ===== 12. WEEKS =====
export const Weeks: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tm = useTalk('murph'); const sleep = btw(s, 'f49', 'f50');
  const wk = Math.round(interpolate(s, [T('f46'), T('f47'), T('f48'), T('f48b'), T('f49')], [1, 10, 20, 30, 52], clamp)); const amt = wk * 25;
  const lvl = interpolate(s, [T('f46'), T('f47'), T('f48'), T('f48', 0.5), T('f48', 0.9), T('f48b'), T('f49')], [0.02, 0.19, 0.38, 0.25, 0.38, 0.58, 1], clamp);
  return <Stage cam={sleep ? [[T('f49'), 960, 560, 1.0], [T('y09'), 760, 620, 1.2], [T('f50'), 900, 560, 1.05]] : [[T('f46'), 960, 560, 1.1], [T('f48'), 960, 540, 1.0], [T('f50b'), 1080, 520, 1.1], [T('f50c'), 1200, 420, 1.15]]}
    over={<><text x={1700} y={170} textAnchor="end" fontFamily={HAND} fontSize={70} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">WEEK {Math.min(52, wk)}</text>
      <text x={1700} y={250} textAnchor="end" fontFamily={HAND} fontSize={60} fill="#9fe8b4" stroke={INK} strokeWidth={8} paintOrder="stroke">${(s > T('f48') && s < T('f48', 0.9) ? 360 : amt).toLocaleString('en-US')}</text>
      {s > T('f50') && s < T('f50b') && <Kin x={960} y={1000} txt="an emergency fund pays for calm." t={W('f50', 'pays')} size={60} color="#9fe8b4" />}
      {s > T('f48b') && s < T('f49') && <Kin x={960} y={160} txt="raise: ½ fun · ½ jar" t={W('f48b', 'Half')} size={70} color="#ffcc33" />}</>}>
    {!sleep && <>{(() => { const tone = s < T('f47') ? 'day' : s < T('f48') ? 'dusk' : s < T('f48b') ? 'grey' : 'day'; return <Street tone={tone as any} />; })()}
      {s > T('f48') && s < T('f48b') && <Rain n={40} o={0.4} />}
      <Jar x={1180} y={860} s={1.2} lvl={lvl} />
      {Array.from({length: 24}, (_, i) => { const t = T('f46') + i * ((T('f49') - T('f46')) / 24); const p = prog(s, t, 0.5, (u) => u * u); return p > 0 && p < 1 ? <Coin key={i} x={1180 + (rnd(i) - 0.5) * 60} y={300 + p * 400} /> : null; })}
      <Squash x={800} y={880} amt={spring(s, [T('f47'), T('f48'), T('f49')], 18, 6)}><Egg x={800} y={880} band={UMB} mood="smile" pose={btw(s, 'f48', 'f48b') ? 'reach' : 'hold'} lookX={1} /></Squash>
      {btw(s, 'f48', 'f48b') && <g transform="translate(480,880)"><circle r={60} cy={-60} fill="#1a1a1e" stroke={INK} strokeWidth={5} /><circle r={24} cy={-60} fill="#8a8a96" />{T_(0, -150, 'flat tire', 36, '#fff')}</g>}
      {s > T('f50b') && Array.from({length: 8}, (_, i) => { const p = ((s * 0.6 + i / 8) % 1); return <path key={i} d="M0,-10 L3,-3 L10,0 L3,3 L0,10 L-3,3 L-10,0 L-3,-3 Z" transform={`translate(${1100 + (rnd(i) - 0.5) * 240},${560 - p * 200})`} fill="#ffe08a" opacity={1 - p} />; })}
      {s > T('f50c') && <Murph x={1300} y={300} s={0.35} mood="grumpy" talk={tm} />}</>}
    {sleep && <><rect x={-200} y={-200} width={2320} height={1480} fill="#101018" /><circle cx={1500} cy={260} r={80} fill="#f2efe8" opacity={0.85} /><circle cx={1530} cy={240} r={70} fill="#101018" />
      <Bed x={860} y={860} w={820} />{s < T('y09') ? <><Egg x={lieX(860, 820)} y={776} tilt={-90} body={false} mood="smile" /><Blanket x={860} y={860} w={820} />
        {[0, 1, 2].map((i) => <text key={i} x={600 + i * 40 + Math.sin(s * 2 + i) * 10} y={600 - ((s * 30 + i * 40) % 120)} fontFamily={HAND} fontSize={40 + i * 10} fill="#9a96a0">z</text>)}</>
        : <Egg x={640} y={800} sit mood="smile" talk={ty} lookX={1} />}
      <Jar x={1400} y={860} s={0.6} lvl={1} amt="$1,300" /></>}
  </Stage>; };

// ===== 13. AGAIN =====
export const Again: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'), tm = useTalk('murph'); const bang = W('f52', 'Clunk'); const opn = W('f53', 'opens');
  return <Stage cam={[[T('f51'), 900, 560, 1.0], [bang, 960, 600, 1.15], [T('m10'), 960, 470, 0.95], [T('y10'), 860, 600, 1.2], [opn, 960, 520, 1.0], [T('m11'), 1000, 460, 1.1], [T('f55'), 960, 540, 1.0], [T('f55b'), 1000, 480, 1.1]]}
    flash={flashAt(s, [T('m10') - 0.5])}
    over={<>{s > T('f54') && s < T('m11') && <Kin x={960} y={150} txt="no card. no fees. no trapdoor." t={T('f54', 0.05)} size={74} color="#9fe8b4" />}
      {s > T('f55') && s < T('f55b') && <Kin x={960} y={150} txt="same storm. different day." t={W('f55', 'Same storm')} size={84} color="#fff" />}</>}>
    <Street tone={s < bang - 0.3 || s > T('f55') ? 'day' : 'grey'} scroll={s < bang ? s * 900 : bang * 900 + (1 - Math.exp(-(s - bang) * 6)) * 120} />
    {s > T('m10') - 0.5 && s < T('f55') && <Rain n={90} o={0.6} />}
    <g transform={`rotate(${s > bang ? Math.min(2, (s - bang) * 6) : 0},900,860)`}><Car x={1150} y={880} /></g>
    {s > bang && s < T('f54') && Array.from({length: 8}, (_, i) => { const p = ((s - bang) * 0.5 + i / 8) % 1; return <circle key={i} cx={1400 + p * 80} cy={800 - p * 300} r={20 + p * 40} fill="#8a8a96" opacity={0.6 * (1 - p)} />; })}
    <Murph x={interpolate(s, [T('f55'), T2('f55b')], [960, 1500], clamp)} y={interpolate(s, [bang, T('m10') - 0.5, T('f55'), T2('f55b')], [-200, 260, 260, 220], {...clamp, easing: smooth})}
      s={interpolate(s, [bang, T('m10'), T('m11'), T('f55')], [0.6, 1.3, 1.3, 0.45], clamp)} talk={tm} mood={s > opn ? (s > T('m11') - 0.3 ? 'grumpy' : 'shock') : 'happy'} rain={s > T('m10') - 0.5 && s < T('f55') ? 0.9 : s > T('f55b') ? 0.4 : 0} bolt={flashAt(s, [T('m10') - 0.5])} />
    <Squash x={700} y={880} amt={spring(s, [T('y10'), opn], 18, 6)}><Egg x={700} y={880} mood={s < T('y10') ? 'worried' : 'smile'} band={UMB} talk={ty} pose={s > opn ? 'reach' : 'chin'} lookX={1} lookY={-0.4} /></Squash>
    {s > opn && <><Umbrella x={790} y={740} open={prog(s, opn, 0.45) * (1 + spring(s, [opn + 0.5], 18, 7) * 0.12)} tilt={8} />
      {s < T('f55') && Array.from({length: 8}, (_, i) => { const p = ((s * 2 + i / 8) % 1); return <circle key={i} cx={700 + (i - 4) * 50 + (i - 4) * p * 30} cy={400 - Math.sin(p * Math.PI) * 40 + p * 60} r={5} fill="#9cc8f0" opacity={1 - p} />; })}</>}
    {s > W('f53', 'Pays') && <><Jar x={430} y={880} s={0.6} lvl={interpolate(s, [W('f53', 'Pays'), W('f53', 'Pays') + 1, W('f53', 'refills'), W('f53', 'refills') + 1.5], [1, 0.08, 0.08, 0.5], clamp)} />
      <Bill x={1250} y={560} r={4} t="REPAIR" amt="$1,200" s={0.9} />{s > W('f53', 'Pays') + 0.8 && <text x={1250} y={590} textAnchor="middle" fontFamily={HAND} fontSize={110} fill="#2e8f50" transform="rotate(-14,1250,590)">PAID</text>}</>}
    {btw(s, 'f53') && s < T('f54') && s > W('f53', 'bus') && <g transform={`translate(${2000 - (s - W('f53', 'bus')) * 300},860)`}><rect x={-220} y={-200} width={440} height={180} rx={20} fill="#e8b83a" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-190 + i * 100} y={-170} width={70} height={60} fill="#9ad0ff" />)}<circle cx={-140} cy={-20} r={30} fill="#141418" /><circle cx={140} cy={-20} r={30} fill="#141418" /></g>}
  </Stage>; };

// ===== 14. BE READY =====
export const Ready: React.FC = () => { const {s} = useSec(); const tg = useTalk('gran'); const grid = s < T('f57'); const ph = btw(s, 'f57', 'f58'); const fin = s >= T('f58');
  return <Stage cam={fin ? [[T('f58'), 960, 560, 1.0], [T('g05'), 1060, 560, 1.12]] : [[T('f56'), 960, 540, 1.0], [T2('f57b'), 960, 540, 1.04]]}
    flash={fin && s < T('g05') ? flashAt(s, [T('f58', 0.5)]) : 0}
    over={<>{grid && <Kin x={960} y={150} txt="you don't have to be one of the 37." t={W('f56', "You don't")} size={70} color="#9fe8b4" />}
      {ph && <Kin x={960} y={150} txt="pick a number. move it first." t={T('f57', 0.2)} size={70} color="#fff" />}
      {fin && s < T('g05') && <Kin x={960} y={150} txt="not IF. WHEN." t={W('f58', 'if')} size={120} color="#fff" />}</>}>
    {grid && <><rect x={-200} y={-200} width={2320} height={1480} fill="#121216" /><Beans x={600} y={330} n={100} hi={37} t={T('f56', 0.05)} gap={78} hiCol={UMB} /></>}
    {ph && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141317" /><Motes n={22} color={UMB} o={0.2} />
      <BigPh x={760} y={560} s={0.9} light="#e9f4ec">{T_(0, -170, 'NEW TRANSFER', 34, '#5a6070')}
        {[['$5', 0], ['$10', 1], ['$25', 2]].map(([v, i]) => <g key={v as string} opacity={prog(s, T('f57', 0.35 + (i as number) * 0.12), 0.3)}><rect x={-110} y={-120 + (i as number) * 90} width={220} height={70} rx={35} fill={i === 2 ? UMB : '#cfd6e0'} />{T_(0, -72 + (i as number) * 90, v as string, 44, i === 2 ? '#fff' : '#5a6070')}</g>)}
        {s > T('f57b') && <>{T_(0, 180, 'RAINY DAY ✓', 36, '#2e6b3f')}</>}</BigPh>
      <Egg x={1260} y={880} band={UMB} mood="happy" pose="point" lookX={-1} /></>}
    {fin && <><Street tone={s < T('g05') ? 'grey' : 'night'} /><Rain n={90} o={0.7} /><Murph x={960} y={240} s={1.0} mood={s < T('g05') ? 'smug' : 'grumpy'} rain={1} bolt={flashAt(s, [T('f58', 0.5)])} />
      <Egg x={820} y={880} band={UMB} mood="smile" pose="reach" lookX={1} /><Umbrella x={910} y={740} open={1} tilt={6} s={1.25} />
      <Gran x={1080} y={880} talk={tg} pose="hold" mood="happy" lookX={-1} /><ellipse cx={1040} cy={700} rx={40} ry={10} fill="#f4f1e8" stroke={INK} strokeWidth={3} />
      {[0, 1].map((i) => <path key={i} d={`M${1030 + i * 20},${680 - ((s * 30 + i * 20) % 40)} q8,-12 0,-24`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.5} />)}</>}
  </Stage>; };
