// fin24 "COMPARE." version B scenes (~10 min). Global time from the B voice track; every speaker on screen while talking.
// Premium motion: springy squash & stretch, camera keyed to the words, kinetic numbers, floating posts, particles.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, Room, Bed, Blanket, lieX, Clock, Grain, HAND, INK, PAPER, WARM, COLD, LED,
  Feed, Post, Motes, Hearts, Squash, spring, rnd, fade, smooth, F1, F2, F3, GREEN, prog, clamp, useSec, interpolate} from './kit';
import {Beanie, Box, Receipt, Car, Bench, BigPhone} from './FilmA';
import {T, T2, W, useTalk} from './kitB';

type K = [number, number, number, number]; // t, x, y, z
const useCam = (keys: K[]) => { const {s} = useSec(); const ts = keys.map((k) => k[0]); const g = (i: number) => keys.length === 1 ? keys[0][i] : interpolate(s, ts, keys.map((k) => k[i]), {...clamp, easing: smooth});
  return `translate(960,540) scale(${g(3)}) translate(${-g(1) - Math.sin(s * 0.6) * 5},${-g(2) - Math.cos(s * 0.45) * 3})`; };
const Stage: React.FC<{cam: K[]; children: React.ReactNode; over?: React.ReactNode}> = ({cam, children, over}) => { const tr = useCam(cam);
  return <AbsoluteFill style={{background: '#0b0a0d'}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={tr}>{children}</g>{over}</svg><Grain /></AbsoluteFill>; };
/** handwritten kinetic text (screen space, inside the svg overlay) */
const Kin: React.FC<{x: number; y: number; txt: string; t: number; size?: number; color?: string; t2?: number; rot?: number}> = ({x, y, txt, t, size = 90, color = '#fff', t2, rot = 0}) => {
  const {s} = useSec(); if (s < t || (t2 && s > t2)) return null; const p = prog(s, t, 0.25); const sc = interpolate(s, [t, t + 0.12, t + 0.3], [0.5, 1.12, 1], clamp);
  return <text x={x} y={y} textAnchor="middle" transform={`translate(${x},${y}) rotate(${rot}) scale(${sc}) translate(${-x},${-y})`} fontFamily={HAND} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 8} paintOrder="stroke" opacity={t2 ? Math.min(p, interpolate(s, [t2 - 0.3, t2], [1, 0], clamp)) : p}>{txt}</text>; };
const between = (s: number, a: string, b?: string) => s >= T(a) && (b ? s < T(b) : true);
const Piggy: React.FC<{x: number; y: number}> = ({x, y}) => { const {s} = useSec(); return <g transform={`translate(${x},${y})`}>
  <ellipse cx={0} cy={-60} rx={95} ry={70} fill="#f2a4b8" stroke={INK} strokeWidth={6} /><circle cx={-70} cy={-70} r={26} fill="#f2a4b8" stroke={INK} strokeWidth={5} /><rect x={-20} y={-136} width={40} height={8} rx={3} fill={INK} /><circle cx={30} cy={-80} r={6} fill={INK} /><path d="M-50,0 L-50,-10 M50,0 L50,-10" stroke={INK} strokeWidth={10} />
  <g transform={`translate(${10 + Math.sin(s * 3) * 20},${-180 + Math.cos(s * 4) * 10})`}><ellipse cx={-12} cy={0} rx={14} ry={9} fill="#d8cfc0" stroke={INK} strokeWidth={3} /><ellipse cx={12} cy={0} rx={14} ry={9} fill="#d8cfc0" stroke={INK} strokeWidth={3} /><circle cx={0} cy={2} r={5} fill={INK} /></g></g>; };
const Phone: React.FC = () => <rect x={-14} y={-24} width={28} height={50} rx={5} fill="#141418" />;
const MiniBeans: React.FC<{x: number; y: number; n: number; hi: number; t: number; cols?: number}> = ({x, y, n, hi, t, cols = 10}) => { const {s} = useSec();
  return <g>{Array.from({length: n}, (_, i) => { const p = prog(s, t + i * 0.08, 0.3); const on = s > t + n * 0.08 + 0.3 && i < hi;
    return <g key={i} transform={`translate(${x + (i % cols) * 90},${y + Math.floor(i / cols) * 150 - (on ? 10 + Math.abs(Math.sin(s * 5 + i)) * 8 : 0)}) scale(${0.32 * p})`}><Egg x={0} y={0} mood={on ? 'worried' : 'neutral'} glow={on ? F2 : undefined} /></g>; })}</g>; };

// ===== 1. COLD OPEN =====
export const Open: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'); const big = 1 - prog(s, T('f02', 0.15), 1.2);
  return <Stage cam={[[0, 960, 560, 1.05], [T('f03'), 900, 580, 1.0], [T('s01'), 1100, 520, 1.05], [T('f04'), 960, 520, 0.95], [T2('f05'), 760, 600, 1.4]]}
    over={<>{big > 0 && <g transform={`translate(${960 - (1 - big) * 260},${540 + (1 - big) * 120}) scale(${0.3 + big * 2.1})`} opacity={Math.min(1, big * 3)}><Post x={0} y={0} kind="beach" likes={Math.round(interpolate(s, [0.3, T2('f01')], [0, 4210], clamp))} /></g>}
      <Kin x={960} y={200} txt="$1,900" t={W('f02', 'nineteen')} t2={T2('f02') + 0.8} size={130} color={LED} rot={-4} />
      <Kin x={960} y={210} txt="$1,000,000" t={W('f04', 'one million')} t2={T2('f04') + 0.6} size={150} color={GREEN} rot={-3} /></>}>
    <Room tone="night" window={false} /><Motes n={28} color={COLD} o={0.22} speed={5} />
    <g transform={`translate(0,${(1 - prog(s, T('s01') - 0.8, 0.9)) * 700})`}><Feed x={1380} y={860} s={0.95} talk={tf} eyes={prog(s, T('s01') - 0.2, 0.4)} likes={Math.round(interpolate(s, [T('s01'), T2('f05')], [12403, 64120], clamp))} /></g>
    <Bed x={860} y={860} w={820} />
    <Squash x={640} y={800} amt={spring(s, [T('s01'), W('f04', 'thank')])}><Egg x={640} y={800} sit pose="phone" mood={s > W('f04', 'thank') ? 'smile' : s > T('s01') ? 'worried' : 'tired'} lookX={1} prop={<Phone />} /></Squash>
    <ellipse cx={700} cy={640} rx={110} ry={90} fill={F2} opacity={0.08} />
  </Stage>; };

// ===== 2. INTRO – Finn =====
export const FinnStage: React.FC<{outro?: boolean}> = ({outro}) => { const {s} = useSec(); const tf = useTalk('finn'); const a = outro ? T('f66') : T('f06');
  const cam: K[] = outro ? [[a, 960, 600, 1.05], [T('f66b'), 1000, 620, 1.12], [T('f67'), 960, 600, 1]] : [[a, 960, 600, 1.12], [T('f07'), 1060, 600, 1.0]];
  return <Stage cam={cam}><rect x={-300} y={-300} width={2520} height={1680} fill="#0b0a0d" /><Motes n={26} color={outro ? GREEN : F1} o={0.25} />
    <path d="M760,-100 L1160,-100 L1460,980 L460,980 Z" fill="#fff" opacity={0.06} /><ellipse cx={960} cy={960} rx={420} ry={60} fill="#fff" opacity={0.08} />
    <Squash x={960} y={950} amt={spring(s, [a + 0.1, outro ? T('f67') : T('f07')], 18, 6)}><Egg x={960} y={950} s={1.25} look="finn" talk={tf} mood={outro ? 'happy' : 'smile'} pose={s < a + 1.6 ? 'wave' : !outro && s > W('f07', 'pocket') ? 'point' : outro && s > T('f67') ? 'wave' : 'down'} band={outro ? GREEN : undefined} lookX={!outro && s > T('f07') ? 1 : 0} /></Squash>
    <Piggy x={560} y={940} />
    {!outro && s > W('f07', 'pocket') && <Feed x={1460} y={950} s={0.3 * prog(s, W('f07', 'pocket'), 0.5)} mood="sly" />}
    {!outro && <Kin x={1460} y={700} txt="the Feed." t={W('f07', 'Feed')} size={70} color={F2} />}
    {outro && <><Kin x={960} y={230} txt="Their highlight reel." t={T('f66', 0.6)} size={80} color="#cfcbd6" /><Kin x={960} y={330} txt="Your real life." t={T('f66', 0.8)} size={90} color={GREEN} />
      {s > T('f67', 0.25) && <g transform={`translate(1460,${560}) scale(${0.8 + 0.2 * prog(s, T('f67', 0.25), 0.3) + spring(s, [T('f67', 0.25)], 20, 7) * 0.08})`} opacity={prog(s, T('f67', 0.25), 0.3)}>
        <rect x={-230} y={-55} width={460} height={110} rx={55} fill="#e8262b" stroke={INK} strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fontFamily={HAND} fontSize={64} fill="#fff">SUBSCRIBE</text></g>}
      {s > W('f67', 'pancakes') && <g transform="translate(560,760)">{[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-i * 16} rx={60} ry={12} fill="#d8954a" stroke={INK} strokeWidth={3} />)}{[0, 1].map((i) => <path key={i} d={`M${-12 + i * 24},${-50 - ((s * 40 + i * 20) % 40)} q8,-12 0,-24`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.5} />)}</g>}</>}
  </Stage>; };
export const Intro: React.FC = () => <FinnStage />;
export const Outro: React.FC = () => <FinnStage outro />;

// ===== 3. THE FEED =====
export const FeedSc: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'), ty = useTalk('you');
  const lying = s < T('y01') - 0.3; const split = between(s, 'f11', 'f13'); const stats = s >= T('f13');
  const posts: [string, any, number, number, number][] = [['beach', 'beach', 360, 320, -8], ['car', 'car', 760, 240, 6], ['party', 'party', 1030, 430, -4], ['keys', 'face', 560, 470, 5]];
  return <Stage cam={split ? [[T('f11'), 960, 540, 1]] : stats ? [[T('f13'), 960, 540, 1], [T2('f15'), 960, 540, 1.05]] : [[T('f08'), 700, 640, 1.35], [T('f09'), 900, 600, 1.05], [T('s02'), 1100, 560, 1.0], [T('s03'), 1000, 540, 1.12]]}
    over={<>{split && <><Kin x={480} y={150} txt="your behind the scenes" t={T('f11', 0.3)} size={58} color="#cfcbd6" /><Kin x={1440} y={150} txt="their highlight reel" t={T('f11', 0.5)} size={58} color={F1} />
      <Kin x={960} y={1000} txt="rigged." t={W('f12', 'rigged')} size={90} color={LED} rot={-4} /></>}
      {stats && <><Kin x={960} y={110} txt="it's not just you." t={T('f13')} size={60} color="#cfcbd6" /><Kin x={480} y={200} txt="1 in 3 adults" t={W('f13', 'one in three')} size={72} color={F1} /><Kin x={1440} y={200} txt="6 in 10 Gen Z" t={W('f13', 'six in ten')} size={72} color={F2} />
        <Kin x={960} y={980} txt="~ half impulse-bought from the feed" t={T('f14', 0.3)} size={56} color="#cfcbd6" /><Kin x={960} y={1050} txt="LendingTree / Bankrate surveys" t={T('f13', 0.5)} size={26} color="#6a6672" /></>}</>}>
    {!split && !stats && <><Room tone="night" window={false} /><Motes n={24} color={COLD} o={0.22} speed={5} />
      <Feed x={1380} y={860} s={0.95} talk={tf} eyes={prog(s, T('s02') - 0.6, 0.5)} likes={Math.round(interpolate(s, [T('f08'), T2('s03')], [64120, 99031], clamp))} mood={s > T('s03') ? 'hungry' : 'sly'} reach={prog(s, T('s03'), 0.4)} />
      <Bed x={860} y={860} w={820} />
      {lying ? <><Egg x={lieX(860, 820)} y={776} tilt={-90} body={false} mood="tired" lookY={-1} lookX={1} /><Blanket x={860} y={860} w={820} /><g transform="translate(560,640) rotate(-12) scale(0.5)"><rect x={-60} y={-110} width={120} height={220} rx={18} fill="#16161a" stroke={INK} strokeWidth={6} /><rect x={-50} y={-96} width={100} height={192} rx={8} fill="url(#feedG)" opacity={0.85} /></g></>
        : <Squash x={640} y={800} amt={spring(s, [T('y01') - 0.3, T('s03')])}><Egg x={640} y={800} sit pose="phone" mood={s > T('s03') ? 'shock' : 'worried'} talk={ty} lookX={1} sweat={s > T('s03')} prop={<Phone />} /></Squash>}
      {posts.map(([w, k, px, py, r], i) => { const t = W('f10', w === 'keys' ? 'friend' : w === 'beach' ? 'beach' : w === 'car' ? 'car' : 'party'); const p = prog(s, t, 1); if (p <= 0) return null;
        return <g key={w}><Post x={560 + (px - 560) * p} y={640 + (py - 640) * p} s={0.25 + 0.42 * p} kind={k} likes={Math.round([4210, 18332, 9870, 21004][i] * p)} r={r * p} o={fade(s, t, T('y01'), 0.4)} /><Hearts x={px} y={py - 60} t={t + 0.8} n={5} /></g>; })}
      {between(s, 'f10b', 's02') && [['laundry', 300], ['cereal', 620], ['smoke', 940]].map(([k, x], i) => { const p = prog(s, T('f10b', 0.15 + i * 0.25), 0.4); return p > 0 ? <g key={k as string} transform={`translate(${x},250) scale(${p})`}>
        <rect x={-130} y={-110} width={260} height={200} rx={14} fill="#2b2a31" stroke="#5a5866" strokeWidth={4} />
        {k === 'laundry' && <>{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={-40 + j * 26} cy={40 - (j % 2) * 30} rx={50} ry={26} fill={['#7a8ac8', '#c87a7a', '#7ac89a', '#c8b87a'][j]} stroke={INK} strokeWidth={3} />)}</>}
        {k === 'cereal' && <><path d="M-70,0 Q0,90 70,0 Z" fill="#f2efe8" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={-40 + j * 20} cy={-6} r={8} fill="#e8b05a" />)}</>}
        {k === 'smoke' && <><path d="M-80,40 L-60,0 L50,0 L80,40 Z" fill="#8a8a96" stroke={INK} strokeWidth={3} />{[0, 1, 2].map((j) => <circle key={j} cx={90 + j * 10} cy={10 - j * 30 - (s * 20) % 20} r={14 + j * 6} fill="#9a96a0" opacity={0.6} />)}</>}
        <path d="M-120,-100 L120,80" stroke={LED} strokeWidth={6} opacity={0.0} /></g> : null; })}</>}
    {split && <><rect x={-200} y={-200} width={1160} height={1480} fill="#1c1b20" /><rect x={960} y={-200} width={1160} height={1480} fill="#2a1a2a" />
      <path d="M960,-100 L960,1180" stroke="#fff" strokeWidth={4} opacity={0.3} />
      <g transform="translate(480,820)"><Egg x={0} y={0} mood="tired" pose="cup" /><g transform="translate(-260,0)">{[0, 1, 2].map((j) => <ellipse key={j} cx={j * 40} cy={-20 - j * 14} rx={60} ry={24} fill={['#7a8ac8', '#c87a7a', '#7ac89a'][j]} stroke={INK} strokeWidth={3} />)}</g><g transform="translate(220,-10)"><path d="M-50,0 Q0,60 50,0 Z" fill="#f2efe8" stroke={INK} strokeWidth={3} /></g></g>
      <Post x={1440} y={560} s={1.5} kind="beach" likes={4210} r={2} /><Hearts x={1440} y={360} t={T('f11', 0.4)} n={10} dur={4} />
      <g transform={`translate(960,950) rotate(${-14 * prog(s, W('f12', 'lose'), 0.8)})`}><rect x={-420} y={-8} width={840} height={16} rx={8} fill="#cfcbd6" /><circle cx={-400} cy={-30} r={26} fill="#9a96a0" /><circle cx={400} cy={-30} r={26} fill={F1} /></g><path d="M960,958 L930,1020 L990,1020 Z" fill="#cfcbd6" /></>}
    {stats && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141317" />
      <MiniBeans x={290} y={500} n={3} hi={1} t={W('f13', 'one in three') + 0.3} cols={3} /><MiniBeans x={1080} y={430} n={10} hi={6} t={W('f13', 'six in ten') + 0.3} cols={5} />
      {s > T('f14') && <g transform={`translate(960,${800 - Math.abs(spring(s, [T('f14', 0.2)], 16, 6)) * 30})`}><path d="M-80,-60 L-60,0 L60,0 L80,-60 Z M-100,-80 L-80,-60" fill="none" stroke={F1} strokeWidth={8} strokeLinejoin="round" /><circle cx={-40} cy={20} r={12} fill={F1} /><circle cx={40} cy={20} r={12} fill={F1} /></g>}</>}
  </Stage>; };

// ===== 4. SNEAKERS =====
export const Sneakers: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'); const buy = W('f17', 'taps'); const chips = s >= T('f20'); const chart = between(s, 'f19', 'f20');
  return <Stage cam={chart ? [[T('f19'), 960, 540, 1]] : [[T('f16'), 960, 560, 1.15], [T('s04'), 860, 560, 1.0], [T('f18'), 1060, 560, 1.12], [T('s05'), 960, 560, 1.05], [T('f20'), 1100, 580, 1.2]]}
    over={<>{s > buy && !chart && <Kin x={960} y={140} txt="$180" t={buy} t2={T('f18')} size={110} color={LED} />}
      {s > T('f18b') && !chart && !chips && <Kin x={1700} y={150} txt="still 3." t={W('f18b', 'still')} size={60} color="#cfcbd6" />}
      {chips && <Kin x={1200} y={200} txt="4 minutes." t={W('f20', 'four')} size={80} color={WARM} />}
      {chart && <><Kin x={960} y={140} txt="how buying to feel better works" t={T('f19', 0.05)} size={54} color="#cfcbd6" /></>}</>}>
    {!chart && <><Room tone="blue" window={false} /><Motes n={22} color={F1} o={0.2} />
      <Feed x={380} y={860} s={0.72} talk={tf} mood={s > T('s05') ? 'hungry' : 'sly'} reach={prog(s, T('s04'), 0.4) * (1 - prog(s, buy, 0.4))} likes={Math.round(interpolate(s, [T('f16'), T2('f20')], [99031, 101220], clamp))} />
      {!chips && <BigPhone x={820} y={480} s={0.78} r={-4}><Post x={0} y={-40} s={0.95} kind="shoes" likes={2051} /><rect x={-100} y={150} width={200} height={70} rx={35} fill={s > buy ? GREEN : F2} /><text x={0} y={198} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#fff">{s > buy ? 'PAID ✓' : 'BUY $180'}</text></BigPhone>}
      {s > buy + 0.2 && <Box x={1180} y={860 - Math.max(0, (1 - prog(s, buy + 0.2, 0.45, (u) => u * u)) * 700) - Math.abs(spring(s, [buy + 0.65], 18, 9)) * 40} />}
      <Squash x={1360} y={860} amt={spring(s, [buy, T('f18'), T('s05')], 20, 6) * (s > T('s05') ? -1.4 : 1)}><Egg x={1360} y={860} pose={chips ? 'cup' : s < buy ? 'point' : s < T('s05') ? 'wave' : 'down'} mood={chips ? 'smile' : s < buy ? 'neutral' : s < T('f18b') ? 'happy' : 'sad'} lookX={-1} /></Squash>
      {s > buy && s < T('f18') && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={1360 + Math.cos(s * 6 + i) * 80} cy={600 + Math.sin(s * 7 + i * 2) * 60} r={9} fill={[F1, F2, GREEN][i % 3]} filter="url(#glowS)" />)}
      {s > T('f18') && !chips && <><Post x={1700} y={330} s={0.55} kind="shoes" likes={Math.round(interpolate(s, [T('f18', 0.5), T2('f18')], [0, 3], clamp))} r={5} />
        {s > T('f18b') && <g transform={`translate(1700,520) rotate(${s * 360})`}><path d="M0,-30 A30,30 0 1 1 -28,10" stroke="#cfcbd6" strokeWidth={6} fill="none" /></g>}</>}
      {chips && <g transform={`translate(1460,${780})`}><path d="M-60,-120 L60,-120 L50,40 L-50,40 Z" fill="#e8c23a" stroke={INK} strokeWidth={4} /><text x={0} y={-30} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={INK}>CHIPS</text></g>}</>}
    {chart && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141317" />
      <g transform="translate(260,820)"><path d="M0,0 L1400,0 M0,0 L0,-560" stroke="#6a6a76" strokeWidth={4} />
        {(() => { const p = prog(s, T('f19', 0.1), T2('f19') - T('f19') - 0.5, (u) => u); const pts: number[][] = []; for (let i = 0; i <= 140; i++) { const x = i / 140; if (x > p) break; const ph = (x * 3) % 1; const v = 0.3 + (ph < 0.08 ? ph / 0.08 * 0.6 : 0.6 * Math.exp(-(ph - 0.08) * 6)) - (ph > 0.6 ? 0.25 * (ph - 0.6) / 0.4 : 0); pts.push([x * 1400, -v * 520]); }
          return <>{pts.length > 1 && <path d={'M' + pts.map((q) => q.join(',')).join(' L')} stroke={F2} strokeWidth={8} fill="none" strokeLinecap="round" />}
            {[0, 1, 2].map((i) => i / 3 < p && <text key={i} x={i / 3 * 1400 + 40} y={-520} fontFamily={HAND} fontSize={36} fill={F1}>buy!</text>)}</>; })()}
        <text x={0} y={50} fontFamily={HAND} fontSize={34} fill="#9a96a0">good feeling</text></g></>}
  </Stage>; };

// ===== 5. BRUNCH =====
export const Brunch: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'); const halo = between(s, 'f24', 'f25'); const race = between(s, 'f25', 'f26'); const big = s >= T('f26');
  const receipts: [string, string][] = [['sixty', '$64'], ['fifty', '$58'], ['seventy', '$71'], ['shirt', '$45'], ['delivery', '$38']];
  return <Stage cam={race || big ? [[T('f25'), 960, 540, 1]] : [[T('f21'), 900, 520, 1.2], [T('s06'), 1100, 560, 1.0], [T('f22'), 700, 560, 1.15], [T('f23'), 1060, 560, 1.0], [T('f24'), 840, 620, 1.35]]}
    over={<>{s > T('f23b') && s < T('f24') && Array.from({length: 18}, (_, i) => { const t = T('f23b', 0.25) + i * 0.15; const p = prog(s, t, 0.25); return p > 0 ? <text key={i} x={200 + rnd(i) * 1520} y={200 + rnd(i + 7) * 600} fontFamily={HAND} fontSize={40} fill={F1} opacity={p}>yes.</text> : null; })}
      {big && <><Kin x={960} y={430} txt="$10 a day" t={W('f26', 'ten')} size={130} color={F1} /><Kin x={960} y={600} txt="= $300 a month" t={W('f26', 'three hundred')} size={110} color={F2} /><Kin x={960} y={800} txt="remember this." t={W('f26', 'remember')} size={70} color="#cfcbd6" rot={-3} /></>}
      {race && <Kin x={960} y={150} txt="a race against people who aren't even running" t={T('f25', 0.2)} size={52} color="#cfcbd6" />}</>}>
    {!race && !big && <><Room tone="warm" window={false} lamp={1} /><Motes n={18} color={WARM} o={0.25} />
      <Feed x={1640} y={860} s={0.62} talk={tf} mood="hungry" />
      <rect x={560} y={700} width={560} height={20} rx={6} fill="#6a4a32" stroke={INK} strokeWidth={4} /><path d="M600,720 L600,860 M1080,720 L1080,860" stroke="#4a3424" strokeWidth={12} />
      <ellipse cx={840} cy={690} rx={110} ry={20} fill="#fff" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={840} cy={680 - i * 16} rx={70} ry={13} fill="#d8954a" stroke={INK} strokeWidth={3} />)}
      {halo && <><ellipse cx={840} cy={590} rx={60} ry={14} fill="none" stroke="#ffe08a" strokeWidth={6} filter="url(#glowS)" /><text x={840} y={560} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#ffe08a">innocent</text></>}
      {s < W('f22', 'cold') && [0, 1, 2].map((i) => <path key={i} d={`M${810 + i * 30},${610 - ((s * 40 + i * 20) % 60)} q10,-15 0,-30`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.4} />)}
      {s < T('f23') ? <><rect x={420} y={760} width={150} height={20} fill="#5a3a24" stroke={INK} strokeWidth={3} /><path d="M430,780 L430,860 M560,780 L560,860" stroke="#4a3424" strokeWidth={10} />
        <Squash x={495} y={s > T('f22') ? 760 : 860} amt={spring(s, [T('f22'), W('f22', 'photo')], 20, 6)}><Egg x={495} y={s > T('f22') ? 760 : 860} pose={s > T('f22') ? 'reach' : 'down'} mood="happy" lookX={1} lookY={s > T('f22') ? 1 : 0} prop={<Phone />} /></Squash></>
        : <Egg x={1240} y={860} pose={halo ? 'shrug' : 'cup'} mood={halo ? 'smile' : 'sad'} lookX={-1} lookY={1} />}
      {receipts.map(([w, a], i) => { const p = prog(s, W('f23', w), 0.35); if (p <= 0) return null; return <Receipt key={i} x={1380 + i * 38} y={420 - (1 - p) * 500 + i * 10} amt={a} r={-12 + i * 7} />; })}</>}
    {race && <><rect x={-200} y={-200} width={2320} height={1480} fill="#1a1820" /><rect x={-200} y={860} width={2320} height={600} fill="#121116" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${((i * 420 - s * 600) % 2100 + 2100) % 2100 - 100},880 l120,0`} stroke="#4a4652" strokeWidth={6} />)}
      <Egg x={620} y={860} walk={s * 14} arms={{l: [Math.sin(s * 14) * 40, 60], r: [-Math.sin(s * 14) * 40, 60]}} mood="worried" sweat lookX={1} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1100 + i * 260},${860})`}><rect x={-6} y={-40} width={12} height={40} fill="#6a5a4a" /><Post x={0} y={-180} s={0.6} kind={(['beach', 'car', 'party'] as const)[i]} likes={[4210, 18332, 9870][i]} /></g>)}</>}
    {big && <rect x={-200} y={-200} width={2320} height={1480} fill="#141317" />}
  </Stage>; };

// ===== 6. THE TRIP =====
export const Trip: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'); const yesno = between(s, 'f28', 'f29'); const meter = s >= T('f30b');
  const pull = prog(s, T('f30', 0.35), 2.2);
  return <Stage cam={meter ? [[T('f30b'), 960, 540, 1]] : yesno ? [[T('f28'), 960, 540, 1]] : [[T('f27'), 960, 540, 1.0], [T('f29'), 960, 560, 1.15], [T('f30', 0.3), 960, 560, 1.12], [T('f30', 0.3) + 2.2, 960, 520, 0.6]]}
    over={<>{s < T('s07') && <Kin x={960} y={160} txt="Jay: 4,000 likes" t={T('f27', 0.4)} size={60} color={F1} />}
      {yesno && <><Kin x={560} y={300} txt="YES!" t={W('f28', 'card says')} size={140} color={GREEN} rot={-6} /><Kin x={1360} y={300} txt="no." t={W('f28', 'says no')} size={120} color={LED} rot={4} /><Kin x={960} y={960} txt="$1,900 on the card" t={W('f28', 'nineteen')} size={60} color="#cfcbd6" /></>}
      {s > T('f29') && s < T('f30') && <Kin x={960} y={200} txt="living my best life ✨" t={W('f29', 'caption')} size={70} color="#fff" />}
      {meter && <Kin x={960} y={160} txt="it grows while he sleeps" t={W('f30b', 'grows')} size={64} color={LED} />}</>}>
    {!yesno && !meter && <>{s < T('s07') + 0.1 ? <><rect x={-600} y={-400} width={3120} height={1860} fill="#121116" /><BigPhone x={960} y={560} s={0.9}><Post x={0} y={-20} s={1} kind="beach" likes={Math.round(interpolate(s, [T('f27'), T2('f27')], [0, 4012], clamp))} /></BigPhone><Hearts x={960} y={300} t={T('f27', 0.4)} n={12} dur={3} /></>
      : <><rect x={-1200} y={-800} width={4320} height={2600} fill="#141216" />
        <g><rect x={260} y={120} width={1400} height={760} fill="#ff9e6a" /><circle cx={1180} cy={520} r={130} fill="#ffe08a" /><rect x={260} y={560} width={1400} height={320} fill="#2f6ab8" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${300 + i * 260 + (s * 30) % 260},${620 + i * 40} l90,0`} stroke="#fff" strokeWidth={5} opacity={0.45} />)}
          <rect x={260} y={820} width={1400} height={60} fill="#f2d29a" /><rect x={246} y={106} width={1428} height={788} fill="none" stroke="#e8e2d4" strokeWidth={28} /></g>
        <Squash x={760} y={860} amt={spring(s, [T('f29')], 20, 6)}><Egg x={760} y={860} pose={s < T('f29') ? 'down' : 'wave'} mood="happy" lookX={1} /></Squash>
        <g transform="translate(760,610)"><rect x={-46} y={-14} width={40} height={22} rx={8} fill="#111" /><rect x={6} y={-14} width={40} height={22} rx={8} fill="#111" /></g>
        <Feed x={1460} y={860} s={0.6} talk={tf} />
        {pull > 0 && <g><rect x={860} y={930} width={200} height={110} rx={14} fill="#2a2a32" stroke={INK} strokeWidth={5} /><Receipt x={960} y={1040} amt="$1,900" len={40 + prog(s, T('f30', 0.4), 4, (u) => u) * 560} /></g>}</>}</>}
    {yesno && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141317" />
      <g transform={`translate(560,620) rotate(${-8 + spring(s, [W('f28', 'card says')], 18, 6) * 6})`}><rect x={-220} y={-140} width={440} height={280} rx={26} fill="url(#feedG)" stroke={INK} strokeWidth={6} /><rect x={-170} y={-70} width={70} height={50} rx={8} fill="#ffe08a" /><text x={-170} y={100} fontFamily={HAND} fontSize={40} fill="#fff">•••• 4821</text></g>
      <g transform="translate(1360,640)"><rect x={-200} y={-160} width={400} height={300} rx={16} fill="#2b2a31" stroke="#5a5866" strokeWidth={5} /><text x={0} y={-60} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#cfcbd6">BANK</text><text x={0} y={40} textAnchor="middle" fontFamily={HAND} fontSize={80} fill="#9a96a0">$212</text></g></>}
    {meter && <><rect x={-200} y={-200} width={2320} height={1480} fill="#101018" /><circle cx={1500} cy={260} r={80} fill="#f2efe8" opacity={0.85} /><circle cx={1530} cy={240} r={70} fill="#101018" />
      <Bed x={760} y={860} w={820} /><Egg x={lieX(760, 820)} y={776} tilt={-90} body={false} mood="tired" /><Blanket x={760} y={860} w={820} />
      {[0, 1, 2].map((i) => <text key={i} x={500 + i * 40 + Math.sin(s * 2 + i) * 10} y={600 - ((s * 30 + i * 40) % 120)} fontFamily={HAND} fontSize={40 + i * 10} fill="#9a96a0">z</text>)}
      <g transform="translate(1400,640)"><rect x={-230} y={-90} width={460} height={180} rx={20} fill="#2b2a31" stroke={LED} strokeWidth={4} /><text x={0} y={-30} textAnchor="middle" fontFamily={HAND} fontSize={36} fill="#cfcbd6">CARD BALANCE</text>
        <text x={0} y={50} textAnchor="middle" fontFamily={HAND} fontSize={72} fill={LED}>${Math.round(interpolate(s, [T('f30b'), T2('f30b')], [1900, 1944], clamp)).toLocaleString('en-US')}.{String(Math.floor((s * 37) % 100)).padStart(2, '0')}</text></g></>}
  </Stage>; };

// ===== 7. THE CAR =====
export const CarSc: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'), ty = useTalk('you'); const race = between(s, 'f33', 'f34b'); const crowd = between(s, 'f34b', 'y02');
  return <Stage cam={race || crowd ? [[T('f33'), 960, 540, 1]] : [[T('f31'), 960, 560, 0.95], [T('s08'), 1100, 560, 1.08], [T('f32'), 1000, 520, 1.0], [T('y02'), 1250, 600, 1.25]]}
    over={<>{race && <Kin x={960} y={150} txt="lifestyle creep" t={W('f33', 'lifestyle')} size={90} color={F2} />}
      {crowd && <Kin x={960} y={150} txt="who is he trying to impress?" t={T('f34b', 0.05)} size={64} color="#cfcbd6" />}</>}>
    {!race && !crowd && <><rect x={-600} y={-400} width={3120} height={1260} fill="#2a2234" /><rect x={-600} y={500} width={3120} height={360} fill="#1e1a26" />
      <g>{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={r + '' + c} x={150 + c * 110} y={340 + r * 140} width={70} height={90} fill={(r + c) % 2 ? '#ffd28a' : '#3a3448'} opacity={0.9} />))}<rect x={120} y={300} width={360} height={560} fill="none" stroke="#4a4458" strokeWidth={8} /></g>
      <rect x={-600} y={860} width={3120} height={600} fill="#121214" />
      <g transform={`translate(0,${-Math.max(0, 1 - prog(s, T('f31', 0.3), 0.6)) * 0})`}><Car x={1000} y={860} /></g>
      <Squash x={1330} y={860} amt={spring(s, [T('s08'), T('f32'), T('y02')], 20, 6)}><Egg x={1330} y={860} pose={s < T('f32') ? 'chin' : s < T('y02') ? 'up' : 'shrug'} mood={s < T('f32') ? 'smile' : s < T('y02') ? 'shock' : 'worried'} talk={ty} lookX={-1} sweat={s > T('f32')} /></Squash>
      <Feed x={1660} y={860} s={0.62} talk={tf} mood="sly" />
      {[['eighty nine', 'Payment due $489', 0], ['insurance', 'Insurance $230', 1], ['rent', 'Rent due', 2]].map(([w, txt, i]) => { const t = W('f32', w as string); const p = prog(s, t, 0.3); if (p <= 0) return null;
        return <g key={i as number} transform={`translate(${780 + (i as number) * 90},${360 - (i as number) * 70}) scale(${0.6 + 0.4 * p})`} opacity={p}><rect x={-170} y={-32} width={340} height={64} rx={16} fill="#2b2a31" stroke={F2} strokeWidth={3} /><text x={0} y={12} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#f2efe8">{txt as string}</text></g>; })}</>}
    {race && <><rect x={-200} y={-200} width={2320} height={1480} fill="#1a1820" /><rect x={-200} y={860} width={2320} height={600} fill="#121116" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${((i * 420 - s * 700) % 2100 + 2100) % 2100 - 100},880 l120,0`} stroke="#4a4652" strokeWidth={6} />)}
      <Egg x={560} y={860} walk={s * 16} arms={{l: [Math.sin(s * 16) * 50, 60], r: [-Math.sin(s * 16) * 50, 60]}} mood="worried" sweat lookX={1} />
      {(() => { const fx = 1300 + prog(s, T('f33', 0.4), 6, (u) => u) * 400; return <g transform={`translate(${fx},860)`}><path d="M0,0 L0,-300" stroke="#cfcbd6" strokeWidth={8} />{[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => <rect key={r + '' + c} x={c * 30} y={-300 + r * 24} width={30} height={24} fill={(r + c) % 2 ? '#fff' : '#141418'} />))}<text x={60} y={-330} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={F1}>FINISH</text></g>; })()}
      {s > T('f34') && [0, 1, 2].map((i) => { const p = prog(s, T('f34', 0.15 + i * 0.25), 0.4); return p > 0 ? <Post key={i} x={900 + i * 300} y={300} s={0.5 * p} kind={(['party', 'car', 'beach'] as const)[i]} likes={[52000, 88000, 120000][i]} r={(i - 1) * 6} /> : null; })}</>}
    {crowd && <><rect x={-200} y={-200} width={2320} height={1480} fill="#17161b" /><rect x={-200} y={860} width={2320} height={600} fill="#101014" />
      {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${((i * 240 + s * 60) % 2160) - 120},${860 + (i % 2) * 20}) scale(0.55)`}><Egg x={0} y={0} pose="phone" mood="neutral" lookY={1} walk={s * 10 + i} prop={<Phone />} /></g>)}
      <g transform="translate(960,860) scale(0.8)"><Egg x={0} y={0} pose="wave" mood="worried" lookX={-1} /></g></>}
  </Stage>; };

// ===== 8. 3 A.M. =====
export const Night: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'); const graph = s >= T('f37'); const hb = Math.max(0, Math.sin(s * 7.5)) ** 8;
  return <Stage cam={graph ? [[T('f37'), 960, 540, 1]] : [[T('f35'), 860, 640, 1.3], [T('f36'), 1000, 640, 1.25], [T('s09'), 960, 560, 1.0]]}
    over={<>{!graph && s > T('f36') && <><Kin x={760} y={240} txt="$9,600" t={W('f36', 'nine thousand')} size={110} color={LED} /><Kin x={760} y={340} txt="minimum: $240" t={W('f36', 'minimum')} size={64} color="#cfcbd6" /></>}
      {graph && <><Kin x={960} y={220} txt="~22% a year" t={W('f37', 'twenty two')} t2={T('f38')} size={130} color={LED} />
        <Kin x={960} y={200} txt="≈ $180 a month. Just interest." t={W('f38', 'hundred and eighty')} t2={T('f39')} size={84} color={F1} />
        <Kin x={960} y={190} txt="almost 25 years" t={W('f39', 'twenty five')} t2={T('f40')} size={110} color={LED} /><Kin x={960} y={320} txt="≈ $26,400 paid" t={W('f39', 'twenty six')} t2={T('f40')} size={84} color={F2} />
        <Kin x={960} y={1010} txt="$9,600 at 22.4% (Fed G.19, Q3 2026) · paying the minimum (1% + interest)" t={T('f37', 0.3)} size={28} color="#6a6672" />
        <Kin x={960} y={200} txt="the likes lasted a day." t={T('f41')} size={80} color="#cfcbd6" /><Kin x={960} y={300} txt="the payments last years." t={W('f41', 'payments')} size={80} color={LED} /></>}</>}>
    {!graph && <><Room tone="night" window={false} /><Bed x={860} y={860} w={820} /><Egg x={lieX(860, 820)} y={776} tilt={-90} body={false} mood="worried" lookY={-1} lookX={1} /><Blanket x={860} y={860} w={820} />
      <Clock x={330} y={770} s={0.55} txt="3:00" />
      <g transform={`translate(1000,${700 - Math.sin(s) * 6}) rotate(-6) scale(${1 + spring(s, [T('f36')], 16, 6) * 0.08})`}><rect x={-150} y={-70} width={300} height={140} rx={8} fill="#f4f1e8" stroke={INK} strokeWidth={4} /><text x={0} y={-12} textAnchor="middle" fontFamily={HAND} fontSize={32} fill={INK}>STATEMENT</text><text x={0} y={42} textAnchor="middle" fontFamily={HAND} fontSize={50} fill="#c22a2a">$9,600</text></g>
      <Feed x={1440} y={880} s={interpolate(s, [T('f35'), T2('s09')], [0.9, 1.4], clamp)} talk={tf} mood="hungry" reach={prog(s, T('s09'), 1)} eyes={prog(s, T('f36') - 0.5, 0.6)} />
      <rect x={-600} y={-400} width={3120} height={1860} fill="#460014" opacity={0.12 + hb * 0.12} /></>}
    {graph && <><rect x={-200} y={-200} width={2320} height={1480} fill="#141317" />
      {s > T('f38') && s < T('f39') && <g transform="translate(960,700)"><ellipse cx={0} cy={0} rx={160} ry={110} fill="#2b2a31" stroke="#5a5866" strokeWidth={5} /><ellipse cx={0} cy={80} rx={26} ry={10} fill="#000" />
        {Array.from({length: 8}, (_, i) => { const p = ((s * 1.5 + i / 8) % 1); return <circle key={i} cx={(rnd(i) - 0.5) * 20} cy={90 + p * 220} r={14} fill="#ffc23d" stroke={INK} strokeWidth={3} opacity={1 - p} />; })}</g>}
      {s > T('f39') && s < T('f41') && <g transform="translate(360,720)"><rect x={0} y={-30} width={1200} height={60} rx={30} fill="#2b2a31" /><rect x={0} y={-30} width={1200 * prog(s, T('f39', 0.2), 3, (u) => u)} height={60} rx={30} fill={LED} />
        {[0, 5, 10, 15, 20, 25].map((y) => <text key={y} x={y / 25 * 1200} y={80} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#9a96a0">{y}y</text>)}
        {s > T('f40') && <><rect x={200} y={-360} width={160} height={prog(s, T('f40', 0.3), 0.6) * 260} transform="scale(1,-1) translate(0,330)" fill="#9a96a0" /><rect x={760} y={-360} width={160} height={prog(s, T('f40', 0.4), 0.8) * 560} transform="scale(1,-1) translate(0,330)" fill={LED} />
          <text x={280} y={-110} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#cfcbd6" opacity={prog(s, T('f40', 0.3), 0.4)}>stuff $9,600</text><text x={840} y={-110} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={LED} opacity={prog(s, T('f40', 0.4), 0.4)}>paid $26,400</text></>}</g>}</>}
  </Stage>; };

// ===== 9. THE TWIST =====
export const Twist: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'), ty = useTalk('you'), tj = useTalk('jay'); const city = between(s, 'f44', 's10'); const loop = s >= T('f45b');
  return <Stage cam={city ? [[T('f44'), 960, 520, 1.45], [T2('f45'), 960, 520, 0.95]] : loop ? [[T('f45b'), 960, 540, 1]] : [[T('f42'), 960, 560, 1.0], [T('j01'), 1300, 600, 1.12], [T('y03'), 640, 600, 1.12], [T('j02'), 1300, 600, 1.12], [T('f43'), 1300, 580, 1.0], [T('s10'), 960, 560, 1.0]]}
    over={<>{s > T('f43') && s < T('f44') && <Kin x={1440} y={160} txt="Jay has a Feed too." t={W('f43', 'Jay has')} size={70} color={F2} />}
      {city && <Kin x={960} y={1020} txt="nobody posts the 3 a.m. part." t={T('f45')} size={60} color="#cfcbd6" />}
      {loop && <Kin x={960} y={150} txt="chasing each other's photos" t={T('f45b', 0.4)} size={64} color={F1} />}</>}>
    {!city && !loop && <>{s < T('s10') ? <>
      <g><rect x={-200} y={-200} width={1160} height={1480} fill="#1b1b1e" /><Bed x={480} y={860} w={700} /><Squash x={360} y={800} amt={spring(s, [T('y03')], 20, 6)}><Egg x={360} y={800} sit pose="phone" mood={s > T('y03') ? 'shock' : 'worried'} talk={ty} lookX={1} prop={<Phone />} /></Squash><Clock x={760} y={560} s={0.4} txt="3:00" /></g>
      <g><rect x={960} y={-200} width={1160} height={1480} fill="#181b22" /><Bed x={1460} y={860} w={700} />
        <Squash x={1340} y={800} amt={spring(s, [T('j01'), T('j02')], 20, 6)}><Egg x={1340} y={800} sit look="friend" pose="phone" mood={s > T('j02') ? 'sad' : 'worried'} talk={tj} lookX={-1} prop={<Phone />} /></Squash><Beanie x={1340} y={800} />
        {s > T('f43') && <Feed x={1720} y={860} s={0.6 * prog(s, T('f43'), 0.6)} talk={0.25 + 0.25 * Math.abs(Math.sin(s * 6))} mood="sly" />}</g>
      <path d="M960,-100 L960,1180" stroke="#000" strokeWidth={14} />
      {s > T('j01') && <g opacity={0.6}><path d={`M480,560 Q960,${420 + Math.sin(s * 3) * 20} 1440,560`} stroke="#cfcbd6" strokeWidth={4} strokeDasharray="10 14" fill="none" /></g>}
      {s < T('j01') && <Post x={1440} y={330} s={0.5} kind="beach" likes={4012} />}</>
      : <><Room tone="night" window={false} /><Egg x={640} y={860} mood="determined" lookX={1} /><Feed x={1300} y={860} s={1.0} talk={tf} mood="hungry" glitch={0.6} reach={1} /></>}</>}
    {city && <><rect x={-600} y={-400} width={3120} height={1860} fill="#14121a" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 9) * 300} r={1.5} fill="#fff" opacity={0.5} />)}
      <rect x={460} y={140} width={1000} height={760} fill="#24212c" stroke={INK} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => { const c = i % 4, r = Math.floor(i / 4); const wx = 540 + c * 230, wy = 200 + r * 230;
        return <g key={i}><rect x={wx} y={wy} width={160} height={170} fill="#0d0c12" stroke="#3a3648" strokeWidth={6} /><ellipse cx={wx + 80} cy={wy + 110} rx={70} ry={50} fill={F2} opacity={0.12 + 0.06 * Math.sin(s * 3 + i)} />
          <g transform={`translate(${wx + 62},${wy + 168}) scale(0.32)`}><Egg x={0} y={0} sit mood="worried" pose="phone" look={i % 3 ? 'friend' : 'you'} /></g>
          <g transform={`translate(${wx + 130},${wy + 70})`} opacity={0.8 + 0.2 * Math.sin(s * 4 + i)}><path d="M-12,0 L-2,-3 M2,-3 L12,0" stroke={F1} strokeWidth={4} /></g></g>; })}
      <rect x={-600} y={900} width={3120} height={600} fill="#0c0b10" /></>}
    {loop && <><rect x={-200} y={-200} width={2320} height={1480} fill="#17161b" /><ellipse cx={960} cy={620} rx={560} ry={260} fill="none" stroke="#3a3648" strokeWidth={40} />
      {[0, 1].map((i) => { const a = s * 1.6 + i * Math.PI; const x = 960 + Math.cos(a) * 560, y = 620 + Math.sin(a) * 260 + 40; return <g key={i} transform={`translate(${x},${y}) scale(0.55)`}>
        <Egg x={0} y={0} look={i ? 'friend' : 'you'} walk={s * 16} flip={Math.sin(a) > 0} mood="worried" sweat arms={{l: [40, 60], r: [40, 60]}} />{i === 1 && <Beanie x={0} y={0} />}</g>; })}</>}
  </Stage>; };

// ===== 10. THE FLIP =====
export const Flip: React.FC = () => { const {s} = useSec(); const ty = useTalk('you'); const flipT = W('f47', 'camera');
  return <Stage cam={[[T('f46'), 760, 600, 1.35], [flipT, 820, 600, 1.2], [T('f48'), 900, 580, 1.05], [T('y04'), 760, 600, 1.15]]}
    over={<>{s > T('f48') && <Kin x={1300} y={220} txt="him vs. him." t={W('f48', 'Himself')} size={90} color={GREEN} />}</>}>
    <Room tone="night" window={false} /><Motes n={30} color={s > T('y04') ? GREEN : F2} o={0.25} />
    <Feed x={1380} y={860} s={interpolate(s, [flipT, T('f48')], [1.0, 0.35], clamp)} talk={0} mood="scared" glitch={s > flipT && s < T('f48') ? 1 : 0} eyes={interpolate(s, [flipT, T('f48')], [1, 0.3], clamp)} />
    <Bed x={860} y={860} w={820} />
    {s < T('y04') ? <Squash x={640} y={800} amt={spring(s, [flipT])}><Egg x={640} y={800} sit pose="reach" mood={s < flipT ? 'worried' : 'neutral'} lookX={1} lookY={-0.4} /></Squash>
      : <Squash x={620} y={860} amt={spring(s, [T('y04')], 18, 5) * -1.2}><Egg x={620} y={860} pose="fist" mood="determined" band={GREEN} talk={ty} lookX={1} /></Squash>}
    {s < T('y04') && <g transform="translate(760,560)"><g transform={`scale(${s < flipT ? 1 : Math.cos(Math.min(1, (s - flipT) / 0.5) * Math.PI)},1)`}><rect x={-60} y={-100} width={120} height={200} rx={16} fill="#141418" stroke={INK} strokeWidth={5} />
      {s < flipT + 0.25 ? <rect x={-50} y={-88} width={100} height={176} rx={8} fill="url(#feedG)" opacity={0.85} /> : <g><rect x={-50} y={-88} width={100} height={176} rx={8} fill="#2b2a31" /><ellipse cx={0} cy={-6} rx={30} ry={40} fill={PAPER} stroke={INK} strokeWidth={3} /><path d="M-10,-14 L-10,-8 M10,-14 L10,-8" stroke={INK} strokeWidth={4} strokeLinecap="round" /><path d="M-9,10 Q0,16 9,10" stroke={INK} strokeWidth={3} fill="none" /></g>}</g></g>}
    {s > T('y04') && s < T('y04') + 1.6 && Array.from({length: 14}, (_, i) => { const p = (s - T('y04')) / 1.6; const a = rnd(i) * 6.28; return <circle key={i} cx={620 + Math.cos(a) * (60 + p * 200)} cy={620 + Math.sin(a) * (60 + p * 160)} r={5 * (1 - p)} fill={GREEN} />; })}
  </Stage>; };

// ===== 11. FIVE MOVES =====
export const Moves: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed');
  const mv: [string, string, string][] = [['f50', '1', 'flip the camera'], ['f51', '2', 'mute the buy-triggers'], ['f52', '3', 'the 48-hour rule'], ['f53', '4', 'pay yourself first'], ['f54', '5', 'be rich in private']];
  const cur = [...mv].reverse().find(([id]) => s >= T(id)); const mont = s >= T('f55'); const cardT = T('f56');
  return <Stage cam={mont ? [[T('f55'), 960, 540, 1.0], [T('s11'), 1100, 560, 1.05]] : [[T('f49'), 960, 540, 1.0], [T2('f54b'), 1000, 540, 1.05]]}
    over={<>{!mont && mv.map(([id, n, txt], i) => { const p = prog(s, T(id), 0.4); if (p <= 0) return null; const on = cur && cur[0] === id;
      return <g key={id} transform={`translate(${120 - (1 - p) * 200},${200 + i * 120})`} opacity={p}><rect x={0} y={-50} width={620} height={92} rx={20} fill={on ? '#22303a' : '#1e1d24'} stroke={on ? GREEN : '#3a3846'} strokeWidth={4} /><text x={40} y={14} fontFamily={HAND} fontSize={48} fill={on ? GREEN : '#9a96a0'}>{n}</text><text x={100} y={14} fontFamily={HAND} fontSize={44} fill={on ? '#fff' : '#9a96a0'}>{txt}</text></g>; })}
      {s < T('f50') && <Kin x={960} y={540} txt="5 moves." t={T('f49', 0.2)} size={150} color={GREEN} />}
      {mont && s < cardT && <Kin x={960} y={140} txt="return · give back · bus · pancakes at home" t={T('f55', 0.1)} size={52} color={GREEN} />}
      {s > cardT && s < T('s11') && <><Kin x={960} y={200} txt="$400 a month, not the minimum" t={W('f56', 'four hundred')} size={70} color={GREEN} /><Kin x={960} y={300} txt="< 3 years → $0" t={W('f56', 'under three')} size={80} color={GREEN} /></>}</>}>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#141317" /><rect x={-200} y={860} width={2320} height={600} fill="#0e0d10" /><Motes n={22} color={GREEN} o={0.2} />
    {!mont && <g>{(() => { const id = cur ? cur[0] : 'f49'; const x = 1300;
      return <g><Squash x={x} y={860} amt={spring(s, mv.map((m) => T(m[0])), 18, 6)}><Egg x={x} y={860} band={GREEN} mood="smile" pose={id === 'f50' ? 'phone' : id === 'f51' ? 'point' : id === 'f52' ? 'chin' : id === 'f53' ? 'hold' : id === 'f54' || id === 'f54b' ? 'cup' : 'wave'} lookX={-1} prop={id === 'f50' ? <Phone /> : undefined} /></Squash>
        {id === 'f51' && <g transform="translate(1560,520)"><rect x={-110} y={-50} width={220} height={100} rx={20} fill="#2b2a31" stroke={F2} strokeWidth={4} /><text x={0} y={14} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#fff">🔇 mute</text></g>}
        {id === 'f52' && <g transform={`translate(1600,560) rotate(${(s * 40) % 180 < 160 ? 0 : 180})`}><path d="M-50,-80 L50,-80 L0,0 L50,80 L-50,80 L0,0 Z" fill="#2b2a31" stroke="#cfcbd6" strokeWidth={5} /><path d={`M-30,${-70 + prog(s, T('f52'), 6, (u) => u) * 60} L30,${-70 + prog(s, T('f52'), 6, (u) => u) * 60} L0,0 Z`} fill={WARM} /><text x={0} y={140} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={WARM}>48h</text></g>}
        {id === 'f53' && <g transform="translate(1600,600)"><rect x={-90} y={-60} width={180} height={110} rx={10} fill="#f3eee2" stroke={INK} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#2e6b3f">payday</text>
          {[0, 1, 2].map((i) => { const p = ((s - T('f53')) * 0.8 + i / 3) % 1; return <circle key={i} cx={100 + p * 160} cy={-p * 60} r={14} fill="#ffc23d" stroke={INK} strokeWidth={3} />; })}<path d="M260,-20 L260,60 Q260,80 280,80 L340,80 Q360,80 360,60 L360,-20" fill="#ffffff20" stroke="#cfd6e0" strokeWidth={4} /></g>}
        {(id === 'f54' || id === 'f54b') && <g transform="translate(1620,640)"><rect x={-40} y={-80} width={80} height={90} rx={10} fill="#f2efe8" stroke={INK} strokeWidth={4} />{[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20},${-100 - ((s * 40 + i * 20) % 40)} q8,-12 0,-24`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.5} />)}
          <g transform="translate(160,0)" opacity={0.6}><rect x={-34} y={-70} width={68} height={70} rx={4} fill={F2} stroke={INK} strokeWidth={4} /><path d="M-60,-90 L60,20 M60,-90 L-60,20" stroke={LED} strokeWidth={8} /></g></g>}</g>; })()}</g>}
    {mont && <>{s < cardT ? <>{(() => { const seg = (s - T('f55')) / Math.max(1, cardT - T('f55')); return <g>
        <Box x={interpolate(seg, [0, 0.25], [520, 1500], clamp)} y={700} /><Egg x={760} y={860} band={GREEN} mood="smile" pose={seg < 0.3 ? 'reach' : seg < 0.55 ? 'wave' : 'hold'} lookX={1} />
        {seg > 0.25 && <Car x={interpolate(seg, [0.25, 0.55], [1100, 2600], clamp)} y={860} s={0.8} />}
        {seg > 0.6 && <g transform="translate(1200,720)">{(() => { const p = ((s * 0.8) % 1); const up = Math.sin(p * Math.PI) * 200; return <ellipse cx={0} cy={-up} rx={60} ry={12} fill="#d8954a" stroke={INK} strokeWidth={3} transform={`rotate(${p * 360},0,${-up})`} />; })()}<rect x={-100} y={10} width={200} height={20} rx={8} fill="#2a2a30" /></g>}</g>; })()}</>
      : <><g transform="translate(700,560)"><rect x={-320} y={-200} width={640} height={400} rx={30} fill="#2b2a36" stroke="#0a0a0c" strokeWidth={6} /><text x={-270} y={-100} fontFamily={HAND} fontSize={48} fill="#cfcbd6">CARD BALANCE</text>
          <text x={-270} y={40} fontFamily={HAND} fontSize={110} fill={s > T('s11') - 0.6 ? '#9fe8b4' : LED}>${Math.round(interpolate(s, [cardT, T('s11') - 0.6], [9600, 0], clamp)).toLocaleString('en-US')}</text>
          {s > T('s11') - 0.6 && <text x={0} y={140} textAnchor="middle" transform={`rotate(-10) scale(${interpolate(s, [T('s11') - 0.6, T('s11') - 0.45, T('s11') - 0.25], [2.4, 0.92, 1], clamp)})`} fontFamily={HAND} fontSize={100} fill={GREEN} stroke={GREEN} strokeWidth={2}>PAID OFF</text>}</g>
        <Feed x={1500} y={860} s={interpolate(s, [T('s11'), T2('s11')], [0.7, 0.25], clamp)} talk={tf} mood="scared" glitch={0.8} /></>}</>}
  </Stage>; };

// ===== 12. THE MATH =====
export const MathSc: React.FC = () => { const {s} = useSec(); const forest = s >= T('f61b'); const tag = s >= T('f62');
  const val = (y: number) => { const i = 0.08 / 12, m = y * 12; return 300 * ((1 + i) ** m - 1) / i; };
  const yrs = interpolate(s, [T('f58', 0.7), W('f59', 'twenty'), W('f60', 'forty'), T2('f60')], [0, 10, 20, 40], clamp);
  return <Stage cam={forest ? [[T('f61b'), 960, 560, 1.1], [T2('f61b'), 960, 520, 0.95]] : [[T('f57'), 960, 540, 1.08], [T2('f61'), 960, 540, 1.0]]}
    over={<>{!forest && s > T('f58') && <><text x={1820} y={210} textAnchor="end" fontFamily={HAND} fontSize={110} fill={GREEN} stroke={INK} strokeWidth={12} paintOrder="stroke">${Math.round(val(yrs)).toLocaleString('en-US')}</text>
        <text x={1820} y={280} textAnchor="end" fontFamily={HAND} fontSize={44} fill="#9a96a0">after {Math.round(yrs)} years · $300/mo · 8% avg (not guaranteed)</text></>}
      {s > T('f61') && !forest && <Kin x={1320} y={420} txt="you put in $144,000" t={W('f61', 'hundred and forty')} size={60} color="#cfcbd6" />}
      {tag && <><Kin x={960} y={200} txt="the Instagram life:" t={T('f62', 0.05)} size={64} color="#cfcbd6" /><Kin x={960} y={340} txt="≈ $1,000,000" t={W('f62', 'million')} size={150} color={LED} rot={-3} /></>}</>}>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#121418" /><Motes n={30} color={GREEN} o={0.2} />
    {s < T('f57', 0.5) && <><Kin x={960} y={540} txt="$300 a month" t={T('f57', 0.05)} size={120} color={F1} /></>}
    {!forest && s > T('f57', 0.5) && <><g transform="translate(420,860)"><path d="M-150,-380 L-150,-20 Q-150,0 -130,0 L130,0 Q150,0 150,-20 L150,-380" fill="#ffffff10" stroke="#cfd6e0" strokeWidth={6} />
        <rect x={-144} y={-6 - (yrs / 40) * 360} width={288} height={(yrs / 40) * 360} fill={GREEN} opacity={0.75} />
        {Array.from({length: 40}, (_, i) => { const t = T('f58') + i * 0.5; const p = (s - t) / 0.5; if (p < 0 || p > 1) return null; return <g key={i} transform={`translate(${(rnd(i) - 0.5) * 160},${-560 + p * (520 - (yrs / 40) * 360)})`}><circle r={22} fill="#ffc23d" stroke={INK} strokeWidth={3} /><text y={9} textAnchor="middle" fontFamily={HAND} fontSize={24} fill={INK}>$10</text></g>; })}</g>
      <g transform="translate(760,840)"><path d="M0,0 L1000,0 M0,0 L0,-480" stroke="#6a6a76" strokeWidth={4} />
        {(() => { const pts = Array.from({length: 41}, (_, y) => [y / 40 * 1000, -val(y) / val(40) * 460]).filter((q, y) => y <= yrs); return <>{pts.length > 1 && <path d={'M' + pts.map((q) => q.join(',')).join(' L')} stroke={GREEN} strokeWidth={8} fill="none" strokeLinecap="round" />}{pts.length > 0 && <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={12} fill={GREEN} />}
          {s > T('f61') && <path d={`M0,0 L1000,${-144000 / val(40) * 460}`} stroke="#9a96a0" strokeWidth={5} strokeDasharray="12 10" />}</>; })()}
        <text x={0} y={48} fontFamily={HAND} fontSize={34} fill="#9a96a0">age 25</text><text x={1000} y={48} textAnchor="end" fontFamily={HAND} fontSize={34} fill="#9a96a0">age 65</text></g></>}
    {forest && <>{Array.from({length: 14}, (_, i) => { const p = prog(s, T('f61b', 0.2) + i * 0.25, 1.2); const x = 160 + i * 120 + (i % 2) * 30, h = (180 + rnd(i) * 220) * p;
      return <g key={i} transform={`translate(${x},860)`}><rect x={-8} y={-h * 0.5} width={16} height={h * 0.5} fill="#5a3a24" /><circle cx={0} cy={-h * 0.6} r={Math.max(0.1, h * 0.32)} fill={i % 2 ? '#2f8a4a' : GREEN} /></g>; })}
      <rect x={-200} y={860} width={2320} height={600} fill="#0e120e" /><Egg x={960} y={860} band={GREEN} mood="happy" pose="up" s={0.8} /></>}
  </Stage>; };

// ===== 13. ENOUGH =====
export const Enough: React.FC = () => { const {s} = useSec(); const tf = useTalk('feed'), ty = useTalk('you'); const poof = T2('y05') + 0.2;
  return <Stage cam={[[T('f63'), 960, 560, 1.0], [T('s12'), 1100, 600, 1.18], [T('y05'), 900, 600, 1.15], [T('f65'), 960, 560, 1.0]]}
    over={<>{s > T('f65') && <Kin x={960} y={160} txt="enough is a number you choose." t={W('f65', 'enough is')} size={68} color="#fff8ee" />}</>}>
    <rect x={-600} y={-400} width={3120} height={1260} fill="#e08a5a" /><circle cx={1500} cy={520} r={150} fill="#ffd28a" /><rect x={-600} y={560} width={3120} height={300} fill="#9a5a4a" opacity={0.6} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 700},860)`}><rect x={-14} y={-300} width={28} height={300} fill="#4a2e22" /><circle cx={0} cy={-330} r={110} fill="#5a3a2a" /></g>)}
    <rect x={-600} y={860} width={3120} height={600} fill="#3a2a24" /><Motes n={24} color="#ffd28a" o={0.5} speed={-14} />
    <Bench x={960} y={860} />
    <Squash x={820} y={800} amt={spring(s, [T('f63', 0.6), T('y05')], 16, 5)}><Egg x={820} y={800} sit mood="happy" band={GREEN} talk={ty} pose={s > T('y05') ? 'shrug' : 'down'} lookX={s > T('s12') && s < T2('y05') ? 1 : 0.6} /></Squash>
    <g><Squash x={1060} y={800} amt={spring(s, [T('f63', 0.7), T('f64')], 16, 5)}><Egg x={1060} y={800} sit look="friend" mood="happy" pose="down" lookX={-1} band={GREEN} /></Squash><Beanie x={1060} y={800} /></g>
    {s < poof + 0.6 && <Feed x={1240} y={800} s={0.26 * (1 - prog(s, poof, 0.6))} talk={tf} mood="small" />}
    {s > poof && s < poof + 2.2 && Array.from({length: 26}, (_, i) => { const p = (s - poof) / 2.2; const a = rnd(i) * 6.28; return <circle key={i} cx={1240 + Math.cos(a) * p * 220} cy={740 + Math.sin(a) * p * 160 - p * 80} r={6 * (1 - p)} fill={[F1, F2, F3][i % 3]} opacity={1 - p} />; })}
  </Stage>; };
