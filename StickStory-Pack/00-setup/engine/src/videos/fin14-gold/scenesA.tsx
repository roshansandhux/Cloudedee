// fin14 scenes A: open on the thumbnail scene (night sky, a giant gold price roller coaster, Goldie at the peak), studio intro,
// ch1 why gold is valuable (museum hall → 22 m cube vs soccer field), ch2 the rocket ride (launch pad, 4 fuel tanks), ch3 the top
// (sunrise summit, chart + selfie + crack), ch4 interest rates (bank lobby seesaw: BOND pays vs GOLD 0%). Fictional characters only.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Tag} from '../../styles/stickstory/fx';
import {BigNum, Card, ChapterCard, Coin, FINN14, Floor, G, GOLD, Goldie, hold, INK, Moth, PriceChart, RED, RUTH14, Sign, SportsCar, T, TYLER14, useTalk, W, Who} from './kit';

export const slideIn = (s: number, t: number, from: number) => interpolate(prog(s, t - 0.4, 0.4), [0, 1], [from, 0]);
/** shows children from t-0.4 to t2, sliding in from `from` px */
export const Enter: React.FC<{t: number; t2?: number; from?: number; children: React.ReactNode}> = ({t, t2 = 1e9, from = 700, children}) => { const {s} = useSec();
  if (s < t - 0.4 || s > t2) return null; return <g transform={`translate(${slideIn(s, t, from)} 0)`}>{children}</g>; };
const Bg: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: bg}} />;
type PK = {t: number; p: string}[]; type EK = {t: number; e: any}[];
export const FinnAt: React.FC<{id: string; x?: number; y?: number; R?: number; poses: PK; exprs: EK}> = ({id, x = 290, y = 650, R = 86, poses, exprs}) => <Who id={id} who="finn" x={x} y={y} R={R} L={FINN14} clipY={1080} poses={poses} exprs={exprs} />;

// ================= OPEN – the thumbnail scene (gold price roller coaster) =================
const COASTER: [number, number][] = [[0, 0.15], [0.12, 0.25], [0.22, 0.4], [0.32, 0.62], [0.4, 0.95], [0.46, 0.7], [0.55, 0.78], [0.66, 0.55], [0.76, 0.6], [0.88, 0.3], [1, 0.22]];
export const OpenScene: React.FC = () => {
  const {s} = useSec(); const gt = useTalk('goldie'); const W0 = 1700, H0 = 520, X0 = 110, Y0 = 200;
  const P = COASTER.map(([u, v]) => [X0 + u * W0, Y0 + (1 - v) * H0]);
  const ride = s < T('f502') ? 0.4 : 0.4 + 0.6 * prog(s, T('f502'), 3.2, Easing.inOut(Easing.cubic));
  const seg = (u: number) => { const n = P.length - 1; let L = 0; const ls = P.slice(1).map((q, i) => { const d = Math.hypot(q[0] - P[i][0], q[1] - P[i][1]); L += d; return d; }); let rest = u * L; for (let i = 0; i < n; i++) { if (rest <= ls[i]) { const f = rest / ls[i]; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f, Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]) * 57.3]; } rest -= ls[i]; } return [...P[n], 0]; };
  const [gx, gy, ga] = seg(ride);
  const cam: K[] = [{t: 0, x: 960, y: 520, z: 1.0}, {t: T('o501'), x: 860, y: 380, z: 1.2}, {t: T('f502'), x: 960, y: 520, z: 1.0}, {t: T('t501'), x: 1300, y: 560, z: 1.12}, {t: T('o502'), x: 1500, y: 520, z: 1.15}, {t: T('f503'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#06040e'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="radial-gradient(ellipse at 50% 30%, #2a1a40 0%, #0a0614 70%)" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Particles w={1920} h={1080} n={60} color="rgba(255,220,120,0.4)" seed="o14" rise={20} /></svg>
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 22}, (_, i) => <rect key={i} x={-300 + i * 110} y={640 - (i * 53) % 220} width={90} height={500} fill="#151026" />)}</svg></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {P.slice(0, -1).map((q, i) => <line key={'p' + i} x1={q[0]} y1={q[1]} x2={q[0]} y2={900} stroke="#5a4a2a" strokeWidth={10} />)}
        <path d={`M${P.map((q) => q.join(',')).join(' L')}`} fill="none" stroke="#3a2a10" strokeWidth={30} strokeLinejoin="round" />
        <path d={`M${P.map((q) => q.join(',')).join(' L')}`} fill="none" stroke={GOLD} strokeWidth={12} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 16px ${GOLD})`}} />
        <text x={P[4][0] + 330} y={P[4][1] + 10} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">≈ $5,600 · JAN</text>
        {s > T('f502') && <text x={P[9][0]} y={P[9][1] - 60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill={RED} stroke={INK} strokeWidth={6} paintOrder="stroke">{'<'} $3,500 · NOV</text>}
        <path d="M-300,900 L2220,900 L2220,1400 L-300,1400Z" fill="#100c1c" stroke={INK} strokeWidth={8} />
        <g transform={`translate(${gx} ${gy - 70}) rotate(${ga * 0.5})`}><Goldie x={0} y={0} s={0.42} talk={gt} mood={s > T('f502') ? 'shock' : 'diva'} /></g>
        <FinnAt id="f0" x={300} y={700} poses={[{t: 0, p: 'present'}, {t: T('o501'), p: 'idle'}, {t: T('f502'), p: 'point'}, {t: T('t501'), p: 'idle'}, {t: T('f503'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f502'), e: 'shock'}, {t: T('o502'), e: 'smirk'}, {t: T('f503'), e: 'focused'}]} />
        <Enter t={T('t501')}><Who id="t0" who="tyler" x={1680} y={700} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'holdLook'}, {t: T('o502'), p: 'headGrab'}]} exprs={[{t: 0, e: 'worried'}, {t: T('o502'), e: 'shock'}]} sweat prop={<Coin x={0} y={0} s={0.5} />} /></Enter>
      </svg>
    </Cam>
    <BigNum x={960} y={60} t={W('f502', 'thirty seven')} t2={T('t501')} n="−37%" sub="in about 10 months" color={RED} size={170} />
  </AbsoluteFill>;
};

// ================= INTRO =================
export const Intro: React.FC = () => {
  const {s} = useSec(); const agenda = s >= T('f505');
  return <AbsoluteFill style={{background: '#0c0a04'}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 40% 40%, #3a2a08 0%, #0c0a04 75%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 10}, (_, i) => <path key={i} d={`M${-200 + i * 260},1080 L${100 + i * 260},0`} stroke={GOLD} strokeWidth={24} opacity={0.06} />)}</svg>
    <div style={{position: 'absolute', left: 560, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: `0 0 20px ${GOLD}, 0 0 50px ${GOLD}`}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 960, top: 220, width: 800, height: 470, borderRadius: 20, background: '#0a0804', border: `10px solid ${GOLD}`}}>
      {!agenda && <svg width={780} height={450} style={{position: 'absolute'}}><rect x={260} y={250} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={390} y={180} s={2.2} /><circle cx={480} cy={230} r={16} fill="#8a6a4a" stroke={INK} strokeWidth={4} /><text x={390} y={430} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={GOLD}>gold: 0 · buttons: 1</text></svg>}
      {agenda && <div style={{padding: '24px 50px', fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: '#fff', lineHeight: 1.4}}>{['✨ why gold is VALUABLE', '🚀 the rocket RIDE', '📉 the day it CRACKED', '4️⃣ the 4 REASONS it fell', '📜 what HISTORY says', '😱 the FOMO trap', '👛 what it means for YOU'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f505') + 0.4 + i * 0.7, 0.3)}}>{x}</div>)}</div>}
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <FinnAt id="f1" x={560} y={600} R={100} poses={[{t: 0, p: 'present'}, {t: W('f504', 'not financial'), p: 'shrug'}, {t: T('f505'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: W('f504', 'not financial'), e: 'laugh'}, {t: T('f505'), e: 'focused'}]} />
      <path d="M-300,780 L2220,780 L2220,1300 L-300,1300Z" fill="#2a2008" stroke={INK} strokeWidth={8} /><rect x={-300} y={772} width={2520} height={20} fill="#5a4410" stroke={INK} strokeWidth={6} />
    </svg>
    {s > W('f504', 'not financial') && s < T('f505') && <Tag x={1100} y={120} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f504', 'not financial') + 0.1} cps={24} color={RED} size={44} />}
  </AbsoluteFill>;
};

// ================= CH1 – why is gold valuable (museum → cube vs soccer field) =================
export const ValueScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f506'); const gt = useTalk('goldie'); const cube = s >= W('f507', 'melt') && s < T('f508');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('o503'), x: 1250, y: 520, z: 1.1}, {t: T('t502'), x: 1250, y: 540, z: 1.08}, {t: T('f508'), x: 960, y: 540, z: 1.0}, {t: T('r501'), x: 1250, y: 540, z: 1.08}, {t: T('f509'), x: 960, y: 540, z: 1.0}, {t: T('t5x1'), x: 1250, y: 540, z: 1.08}, {t: T('f5x1'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#14100a'}}>
    <Cam keys={hold(cam)}>
      <Bg bg={cube ? 'linear-gradient(#7ab8f0 0%, #cfe8ff 60%)' : 'linear-gradient(#3a2e22 0%, #1a140c 100%)'} />
      {!cube && <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-100 + i * 400} 140)`}><rect width={60} height={600} fill="#5a4a38" stroke={INK} strokeWidth={5} /><rect x={-20} y={-20} width={100} height={30} fill="#6a5a44" stroke={INK} strokeWidth={5} /></g>)}
        <text x={960} y={120} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill="#e8d4a8">MUSEUM OF SHINY THINGS</text></svg></Depth>}
      {cube ? <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><path d="M-300,700 L2220,700 L2220,1400 L-300,1400Z" fill="#3aa04a" />{Array.from({length: 10}, (_, i) => <rect key={i} x={-300 + i * 260} y={700} width={130} height={700} fill="#44b456" />)}
          <g transform="translate(1100 760)" stroke="#fff" strokeWidth={6} fill="none"><rect x={-500} y={-40} width={1000} height={200} /><line x1={0} y1={-40} x2={0} y2={160} /><circle cy={60} r={60} /></g>
          <g transform={`translate(1100 700) scale(${prog(s, W('f507', 'melt'), 0.6, Easing.out(Easing.back(1.4)))})`} stroke={INK} strokeWidth={8}><path d="M-110,0 L110,0 L110,-220 L-110,-220Z" fill={GOLD} /><path d="M-110,-220 L-50,-280 L170,-280 L110,-220Z" fill="#ffe58a" /><path d="M110,0 L170,-60 L170,-280 L110,-220Z" fill="#b8800a" /></g>
          {s > W('f507', 'twenty two') && <g><line x1={970} y1={740} x2={1230} y2={740} stroke={INK} strokeWidth={5} /><text x={1100} y={790} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">≈ 22 m</text></g>}
          <text x={1100} y={320} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">ALL GOLD EVER MINED ≈ 216,000 t</text></svg>
        : <><Floor y={860} c="#3a2e22" top="#5a4a38" /><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
          <g transform="translate(1100 860)" stroke={INK} strokeWidth={8}><rect x={-160} y={-260} width={320} height={260} fill="#6a5a44" /><rect x={-180} y={-560} width={360} height={300} fill="rgba(200,230,255,0.25)" /></g>
          {s < T('o503') - 0.4 && <Goldie x={1100} y={420} s={0.45} talk={0} />}
          <Enter t={T('o503')} t2={T('t502') - 0.1} from={0}><Goldie x={1100} y={420} s={0.45} talk={gt} /></Enter>
          {s > T('t502') - 0.4 && <Goldie x={1100} y={420} s={0.45} talk={gt} />}
          {s > T('f508') + 0.5 && s < T('f509') && <g transform="translate(1100 220)"><rect x={-200} y={-50} width={400} height={90} rx={14} fill="#fffdf4" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={50} fill={RED}>INTEREST: $0</text></g>}
        </svg></>}
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <FinnAt id="f2" poses={[{t: 0, p: 'present'}, {t: T('f507'), p: 'point'}, {t: T('o503'), p: 'idle'}, {t: T('f508'), p: 'shrug'}, {t: T('r501'), p: 'idle'}, {t: T('f509'), p: 'present'}, {t: T('f5x1'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f507'), e: 'happy'}, {t: T('f508'), e: 'smirk'}, {t: T('r501'), e: 'laugh'}, {t: T('f509'), e: 'focused'}]} />
        <Enter t={T('t502')} t2={T('r501') - 0.3}><Who id="t1" who="tyler" x={1720} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'shock'}]} /></Enter>
        <Enter t={T('r501')} t2={T('t5x1') - 0.3}><Who id="r1" who="ruth" x={1720} y={660} R={84} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
        <Enter t={T('t5x1')}><Who id="t1b" who="tyler" x={1720} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f5x1'), e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={1} year="✨" title="WHY IS GOLD VALUABLE?" color={GOLD} />
    {s > T('f509') && s < T('t5x1') && <Card x={620} y={120} w={1060} t={T('f509') + 0.2} title="GOLD'S PRICE =" color={GOLD} size={44}><div>what people BELIEVE it's worth 🤝</div></Card>}
  </AbsoluteFill>;
};

// ================= CH2 – the rocket ride (launch pad, 4 fuel tanks) =================
const FUEL: [string, string, string][] = [['f511', 'CENTRAL BANKS', '#47d7ff'], ['f512', 'RATE CUTS?', G], ['f513', 'FEAR', '#ff7a3a'], ['t503', 'HYPE', '#ff4ad8']];
export const RocketScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f510'); const gt = useTalk('goldie'); const lift = prog(s, T('f514'), 3, Easing.in(Easing.cubic)) * 500;
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('o504'), x: 1300, y: 500, z: 1.1}, {t: T('f512'), x: 960, y: 540, z: 1.0}, {t: T('o5x1'), x: 1300, y: 500, z: 1.1}, {t: T('t503'), x: 1250, y: 540, z: 1.08}, {t: T('f514'), x: 1000, y: 480, z: 1.0}];
  return <AbsoluteFill style={{background: '#0a1020'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#0a1440 0%, #3a2a6a 60%, #ff8a5a 100%)" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 50}, (_, i) => <circle key={i} cx={(i * 137) % 2200 - 140} cy={(i * 71) % 500} r={2 + (i % 3)} fill="#fff" opacity={0.7} />)}</svg>
      <Floor y={860} c="#3a3a44" top="#5a5a64" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform={`translate(1000 ${640 - lift})`} stroke={INK} strokeWidth={8}>
          {s > T('f514') && <path d={`M-60,200 Q0,${380 + Math.sin(s * 30) * 30} 60,200Z`} fill="#ff9a2a" stroke="none" style={{filter: 'drop-shadow(0 0 30px #ff9a2a)'}} />}
          <path d="M-70,200 L-70,-150 Q0,-300 70,-150 L70,200Z" fill="#f4f4f8" /><circle cy={-80} r={34} fill="#9fe8ff" /><path d="M-70,120 L-130,210 L-70,200Z M70,120 L130,210 L70,200Z" fill={RED} />
          <text y={60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={GOLD} stroke="none" transform="rotate(-90 0 60)">GOLD</text></g>
        {FUEL.map(([id, lab, c], i) => s > T(id) && <g key={id} transform={`translate(${700 + (i % 2) * 600} ${330 + Math.floor(i / 2) * 230 - (s > T('f514') ? lift : 0)}) scale(${0.8 * prog(s, T(id), 0.3, Easing.out(Easing.back(1.6)))})`} stroke={INK} strokeWidth={6}>
          <rect x={-150} y={-60} width={300} height={120} rx={60} fill={c} /><text y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK} stroke="none">{lab}</text></g>)}
        {s > W('f511', 'thousand tonnes') && s < T('f512') && <g transform="translate(700 190)"><rect x={-170} y={-50} width={340} height={90} rx={14} fill="rgba(8,10,20,0.9)" stroke="#47d7ff" strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill="#fff">1,092 t · 863 t</text></g>}
        {s > T('t503') && s < T('f514') && <g transform="translate(1560 260) scale(0.75)" stroke={INK} strokeWidth={6}><rect x={-170} y={-200} width={340} height={400} rx={30} fill="#1a1a22" /><rect x={-150} y={-170} width={300} height={320} rx={14} fill="#2a1a40" /><SportsCar x={0} y={40} s={0.6} /><text y={-110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill={GOLD} stroke="none">GOLD TO THE MOON 🚀</text></g>}
        <FinnAt id="f3" poses={[{t: 0, p: 'present'}, {t: T('f511'), p: 'point'}, {t: T('o504'), p: 'idle'}, {t: T('f512'), p: 'point'}, {t: T('f513'), p: 'present'}, {t: T('t503'), p: 'idle'}, {t: T('f514'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f512'), e: 'smirk'}, {t: T('f513'), e: 'worried'}, {t: T('r502'), e: 'laugh'}, {t: T('f514'), e: 'shock'}]} />
        <Enter t={T('o504')} t2={T('f512')}><Goldie x={1640} y={560} s={0.4} talk={gt} /></Enter>
        <Enter t={T('o5x1')} t2={T('t503')}><Goldie x={1640} y={560} s={0.4} talk={gt} /></Enter>
        <Enter t={T('t503')} t2={T('f514') + 0.3}><Who id="t2" who="tyler" x={1580} y={700} R={76} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'phone'}, {t: T('r502'), p: 'shrug'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('r502'), e: 'sad'}]} /></Enter>
        <Enter t={T('r502')} t2={T('f514') + 0.3}><Who id="r2" who="ruth" x={1820} y={700} R={76} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={2} year="🚀" title="THE ROCKET RIDE" color="#47d7ff" />
    {s > T('f514') + 0.8 && <Card x={620} y={110} w={1000} t={T('f514') + 0.8} title="HYPE CYCLE" color="#ff4ad8" size={42}><div>price up → more buyers → price up… until it isn't</div></Card>}
  </AbsoluteFill>;
};

// ================= CH3 – the top (sunrise summit: chart, selfie, crack) =================
export const TopScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f515'); const gt = useTalk('goldie');
  const pts: [number, number][] = [[0, 2600], [0.15, 3300], [0.3, 4200], [0.42, 5100], [0.47, 5590], [0.5, 5050], [0.58, 4900], [0.66, 4500], [0.75, 4300], [0.84, 4130], [0.92, 3880], [1, 3480]];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t504'), x: 1250, y: 540, z: 1.08}, {t: T('f516'), x: 960, y: 540, z: 1.0}, {t: T('o505'), x: 1300, y: 520, z: 1.1}, {t: T('f517'), x: 960, y: 540, z: 1.0}, {t: T('t5x4'), x: 1250, y: 540, z: 1.08}, {t: T('r503'), x: 1250, y: 540, z: 1.08}];
  return <AbsoluteFill style={{background: '#2a1a1a'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#ff9a6a 0%, #ffd0a0 45%, #6a5a8a 100%)" />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><path d="M-300,800 L300,420 L700,640 L1100,300 L1500,600 L2220,380 L2220,1200 L-300,1200Z" fill="#5a4a7a" /><circle cx={1560} cy={260} r={90} fill="#fff2c0" style={{filter: 'drop-shadow(0 0 50px #fff2c0)'}} /></svg></Depth>
      <Floor y={860} c="#4a3a5a" top="#6a5a7a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <PriceChart x={640} y={180} w={980} h={420} pts={s < T('f516') ? pts.slice(0, 5) : s < T('f517') ? pts.slice(0, 6) : pts} min={2400} max={5800} t={s < T('f516') ? t0 + 2.4 : s < T('f517') ? T('f516') : T('f517')} d={s < T('f517') ? 1.6 : 4.5} labels={s < T('f517') ? [[4, '≈ $5,600']] : [[4, '≈ $5,600'], [9, '$4,130 · OCT'], [11, '< $3,500']]} title="GOLD PRICE ($ / OUNCE) · 2025 → NOV 2026" />
        {s > W('f516', 'nine to ten') && s < T('f517') && <text x={1180} y={760} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill={RED} stroke={INK} strokeWidth={6} paintOrder="stroke">≈ −10% IN ONE DAY</text>}
        <FinnAt id="f4" poses={[{t: 0, p: 'present'}, {t: T('t504'), p: 'idle'}, {t: T('f516'), p: 'point'}, {t: T('o505'), p: 'idle'}, {t: T('f517'), p: 'present'}, {t: T('r503'), p: 'facepalm'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f516'), e: 'shock'}, {t: T('f517'), e: 'worried'}, {t: T('r503'), e: 'laugh'}]} />
        <Enter t={T('t504')} t2={T('f516') + 1.5}><Who id="t3" who="tyler" x={1720} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'phone'}, {t: T('f516'), p: 'headGrab'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f516'), e: 'shock'}]} /></Enter>
        <Enter t={T('o505')} t2={T('f517') + 0.5}><Goldie x={1650} y={560} s={0.4} talk={gt} mood="sad" r={-12} /></Enter>
        <Enter t={T('t5x4')} t2={T('r503') - 0.2}><Who id="t3b" who="tyler" x={1720} y={660} R={84} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'phone'}]} exprs={[{t: 0, e: 'worried'}]} sweat /></Enter>
        <Enter t={T('r503')}><Who id="r3" who="ruth" x={1720} y={660} R={84} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={3} year="JAN 29" title="THE TOP" color={GOLD} />
  </AbsoluteFill>;
};

// ================= CH4 – interest rates (bank lobby seesaw) =================
export const RatesScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f518'); const gt = useTalk('goldie'); const tilt = interpolate(prog(s, T('f520'), 1.2, Easing.out(Easing.back(1.4))), [0, 1], [0, -14]);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('o506'), x: 1300, y: 520, z: 1.1}, {t: T('t505'), x: 1250, y: 540, z: 1.08}, {t: T('f521'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0c1a14'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#e8efe6 0%, #c2d4c4 100%)" />
      <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 7}, (_, i) => <rect key={i} x={-200 + i * 360} y={100} width={70} height={700} fill="#f4f6f0" stroke={INK} strokeWidth={5} />)}
        <rect x={560} y={60} width={800} height={90} rx={10} fill="#1a4a3a" stroke={INK} strokeWidth={5} /><text x={960} y={122} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={50} fill="#fff">FIRST BANK OF PATIENCE</text></svg></Depth>
      <Floor y={860} c="#a8b8a8" top="#d8e4d8" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f520') && <g transform="translate(1100 380)"><rect x={-400} y={-130} width={800} height={260} rx={18} fill="rgba(10,20,16,0.9)" stroke={RED} strokeWidth={6} /><text y={-50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff">FED'S FAVORITE INFLATION GAUGE · OCT</text>
          {s > W('f519', 'three point eight') && <text y={70} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={RED}>≈ 3.8%</text>}</g>}
        {s >= T('f520') && <g transform="translate(1100 700)" stroke={INK} strokeWidth={8}><path d="M-40,120 L40,120 L0,40Z" fill="#8a6a4a" /><g transform={`translate(0 40) rotate(${tilt})`}><rect x={-420} y={-14} width={840} height={28} rx={10} fill="#a8743a" />
          <g transform="translate(-330 -14)"><Goldie x={0} y={-75} s={0.3} talk={gt} mood={s > T('o506') + 2 ? 'sad' : 'diva'} r={-tilt} /><text y={-200} textAnchor="middle" fontFamily="Anton, Impact" fontSize={50} fill={RED} stroke="none" transform={`rotate(${-tilt} 0 -200)`}>PAYS 0%</text></g>
          <g transform={`translate(330 -14) rotate(${-tilt})`}><rect x={-110} y={-170} width={220} height={170} rx={12} fill="#fffdf4" /><text y={-100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK} stroke="none">SAFE BOND</text><text y={-40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={48} fill="#1a8a4a" stroke="none">PAYS %</text></g></g></g>}
        <FinnAt id="f5" poses={[{t: 0, p: 'present'}, {t: T('f519'), p: 'point'}, {t: T('f520'), p: 'present'}, {t: T('o506'), p: 'idle'}, {t: T('f521'), p: 'point'}, {t: T('f5x2'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f519'), e: 'worried'}, {t: T('t505'), e: 'laugh'}, {t: T('f521'), e: 'focused'}]} />
        <Enter t={T('t505')} t2={T('f521')}><Who id="t4" who="tyler" x={1600} y={700} R={74} L={TYLER14} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('r504'), p: 'slump'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r504'), e: 'sad'}]} /></Enter>
        <Enter t={T('r504')} t2={T('f521')}><Who id="r4" who="ruth" x={1810} y={700} R={74} L={RUTH14} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={4} year="REASON 1" title="INTEREST RATES WENT UP" color={RED} />
    {s > T('f521') && <Card x={620} y={160} w={1060} t={T('f521') + 0.2} title="OPPORTUNITY COST" color={GOLD} size={42}><div>money in gold = money NOT earning interest</div>{s > T('f5x2') && <div style={{color: GOLD}}>at 4–5% interest, a 0% rock has to keep rising just to keep up</div>}</Card>}
  </AbsoluteFill>;
};
export {Sign, Coin};
