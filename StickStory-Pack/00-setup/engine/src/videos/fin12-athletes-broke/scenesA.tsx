// fin12 scenes A: open on the thumbnail scene (Ray Rocket under stadium lights, his cars/chains/boat swirling into a money vortex), studio intro,
// the 78% myth (magazine vs court records), the shrinking paycheck (locker room), the career clock (scoreboard + life timeline),
// lifestyle creep (mansion + bills). Fictional characters only. Every speaker on screen, mouths follow the voice, no captions.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Tag} from '../../styles/stickstory/fx';
import {LineDraw, Money, Slam} from '../ai-trillion-day/kit';
import {Gigi} from '../fin08-nvidia/kit';
import {BigNum, Card, ChapterCard, FINN12, Floor, G, GOLD, hold, INK, Jersey, Moth, PROMISE, RAY, RED, RUTH12, Sign, Stadium, T, TYLER12, useTalk, W, Who} from './kit';

const slideIn = (s: number, t: number, from: number) => interpolate(prog(s, t - 0.4, 0.4), [0, 1], [from, 0]);
const Car: React.FC<{c: string}> = ({c}) => <g stroke={INK} strokeWidth={6}><path d="M-110,0 L-90,-40 L-40,-70 L50,-70 L90,-40 L120,-30 L120,10 L-110,10Z" fill={c} /><circle cx={-60} cy={12} r={22} fill="#222" /><circle cx={70} cy={12} r={22} fill="#222" /><path d="M-30,-62 L40,-62 L70,-38 L-60,-38Z" fill="#9fe8ff" /></g>;
const Chain: React.FC = () => <g fill="none" stroke={GOLD} strokeWidth={14} style={{filter: `drop-shadow(0 0 10px ${GOLD})`}}><ellipse rx={70} ry={50} /><circle cy={58} r={22} fill={GOLD} stroke={INK} strokeWidth={4} /></g>;
const Boat: React.FC = () => <g stroke={INK} strokeWidth={6}><path d="M-120,0 L120,0 L90,40 L-90,40Z" fill="#fff" /><path d="M-20,0 L-20,-110 L60,-10Z" fill="#9fe8ff" /></g>;

// ================= OPEN – the thumbnail scene =================
export const OpenScene: React.FC = () => {
  const {s} = useSec(); const spin = s * 1.4; const pull = prog(s, T('f302'), 6);
  const cam: K[] = [{t: 0, x: 960, y: 520, z: 1.0}, {t: T('y301'), x: 1150, y: 500, z: 1.2}, {t: T('f302'), x: 960, y: 520, z: 1.0}, {t: T('y302'), x: 1150, y: 500, z: 1.2}, {t: T('f304'), x: 960, y: 540, z: 1.0}];
  const items = [<Car key="a" c={RED} />, <Car key="b" c="#3f8cff" />, <Chain key="c" />, <Boat key="d" />, <Car key="e" c={GOLD} />, <Chain key="f" />];
  return <AbsoluteFill style={{background: '#04140a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 50% 30%, #12301c 0%, #04100a 70%)'}} />
      <Depth d={1.3}><Stadium /></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1450 400)">{s > T('f302') && <ellipse rx={300 * (1 - pull * 0.3)} ry={120 * (1 - pull * 0.3)} fill="none" stroke={G} strokeWidth={10} strokeDasharray="40 30" strokeDashoffset={-s * 200} style={{filter: `drop-shadow(0 0 20px ${G})`}} />}
          {items.map((it, i) => { const a = spin + i * 1.05; const r = (300 - pull * 200) * (1 - (i % 2) * 0.2); return <g key={i} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r * 0.42}) scale(${0.6 - pull * 0.35}) rotate(${a * 40})`} opacity={1 - pull * 0.6}>{it}</g>; })}</g>
        <Who id="ray0" who="ray" x={1000} y={560} R={104} L={RAY} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f302'), p: 'idle'}, {t: T('y302'), p: 'shrug'}, {t: T('f304'), p: 'headGrab'}, {t: T('y3x1'), p: 'present'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f302'), e: 'focused'}, {t: T('y302'), e: 'smirk'}, {t: T('f304'), e: 'shock'}, {t: T('y3x1'), e: 'smirk'}]} />
        <Jersey x={1000} y={560} R={104} />
        <Who id="f0" who="finn" x={330} y={640} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('y301'), p: 'idle'}, {t: T('f302'), p: 'point'}, {t: T('f303'), p: 'shrug'}, {t: T('f304'), p: 'facepalm'}, {t: T('f3x1'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f302'), e: 'worried'}, {t: T('f304'), e: 'smirk'}, {t: T('f3x1'), e: 'happy'}]} />
      </svg>
    </Cam>
    <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', opacity: interpolate(s, [0, 0.3, T('f302'), T('f302') + 0.4], [0, 1, 1, 0], clamp)}}>
      <span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 116, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill'}}>RICH → </span>
      <span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 116, color: '#fff', background: RED, padding: '0 20px', borderRadius: 10, border: '6px solid #000'}}>BROKE</span></div>
    <BigNum x={960} y={100} t={W('f302', 'one in six')} t2={T('f303')} n="1 IN 6" sub="filed for bankruptcy within 12 years of retiring" color={RED} size={150} />
    {s > T('f3x1') && <Tag x={70} y={110} text="RAY ROCKET · #00" sub="FICTIONAL ROOKIE · REAL NUMBERS" t={T('f3x1') + 0.2} cps={26} color={GOLD} size={38} />}
  </AbsoluteFill>;
};

// ================= INTRO =================
export const Intro: React.FC = () => {
  const {s} = useSec(); const t0 = T('f305'); const agenda = s >= T('f306');
  return <AbsoluteFill style={{background: '#08101e'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#14284a 0%, #0a1426 70%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-200 + i * 280},0 L${-60 + i * 280},1080`} stroke="#2a4a8a" strokeWidth={30} opacity={0.3} />)}</svg>
    <div style={{position: 'absolute', left: 560, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: '0 0 20px #3f8cff, 0 0 50px #3f8cff'}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 960, top: 220, width: 780, height: 460, borderRadius: 20, background: '#0a0e18', border: `10px solid ${agenda ? GOLD : '#3f8cff'}`}}>
      {!agenda && <svg width={760} height={440} style={{position: 'absolute'}}><rect x={250} y={250} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={380} y={180} s={2.2} /><text x={380} y={420} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={GOLD}>contracts signed: 0</text></svg>}
      {agenda && <div style={{padding: '34px 50px', fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: '#fff', lineHeight: 1.5}}>{['🧐 the famous MYTH', '💸 where the paycheck GOES', '⏱️ the short CAREER', '🪤 the TRAPS', '🎓 what YOU can learn'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f306') + 0.4 + i * 0.6, 0.3)}}>{x}</div>)}</div>}
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <Who id="f1" who="finn" x={560} y={600} R={100} L={FINN12} clipY={790} poses={[{t: 0, p: 'present'}, {t: W('f305', 'not financial'), p: 'shrug'}, {t: T('f306'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: W('f305', 'not financial'), e: 'laugh'}, {t: T('f306'), e: 'focused'}]} />
      <path d="M-300,780 L2220,780 L2220,1300 L-300,1300Z" fill="#1a2a4a" stroke={INK} strokeWidth={8} /><rect x={-300} y={772} width={2520} height={20} fill="#2a4a7a" stroke={INK} strokeWidth={6} />
    </svg>
    {s > W('f305', 'not financial') && s < T('f306') && <Tag x={1100} y={120} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f305', 'not financial') + 0.1} cps={24} color={RED} size={44} />}
  </AbsoluteFill>;
};

// ================= CH1 – the myth =================
export const MythScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f307'); const courts = s >= T('f309'); const chart = s >= T('f311');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t301'), x: 760, y: 540, z: 1.15}, {t: T('f309'), x: 960, y: 540, z: 1.0}, {t: T('r301'), x: 1250, y: 520, z: 1.15}, {t: T('f312'), x: 960, y: 540, z: 1.0}, {t: T('r3x1'), x: 1250, y: 520, z: 1.15}, {t: T('f312c'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#14100a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: courts ? 'linear-gradient(#5a4a32 0%, #3a2e1e 100%)' : 'linear-gradient(#f2e6d0 0%, #d8c8a8 100%)'}} />
      {courts && <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${-200 + i * 340} 140)`} stroke={INK} strokeWidth={5}><rect width={260} height={560} fill="#6a5a3a" />{[0, 1, 2, 3].map((j) => <g key={j}><rect x={16} y={16 + j * 134} width={228} height={116} fill="#8a7a52" /><rect x={100} y={60 + j * 134} width={60} height={16} rx={6} fill="#c9a26a" /></g>)}</g>)}
        <text x={960} y={100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#ffe8b0">COURT RECORDS · 1996–2003 DRAFTS</text></svg></Depth>}
      <Floor y={860} c={courts ? '#3a2e1e' : '#c9b898'} top={courts ? '#5a4a32' : '#e2d2b2'} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!courts && <g transform="translate(1200 480) rotate(-4)" stroke={INK} strokeWidth={8}><rect x={-260} y={-330} width={520} height={660} rx={10} fill="#fffdf4" /><rect x={-260} y={-330} width={520} height={120} fill={RED} /><text y={-250} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#fff" stroke="none">MAGAZINE · 2009</text>
          <text y={-40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={220} fill={RED} stroke="none">78%</text><text y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} fill={INK} stroke="none">"broke or financially stressed"</text>
          {s > W('f308', 'mixed') && <g transform="rotate(-14)"><rect x={-230} y={120} width={460} height={110} rx={12} fill="none" stroke={RED} strokeWidth={12} /><text y={200} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={64} fill={RED} stroke="none">VAGUE?!</text></g>}</g>}
        {chart && s < T('f312') && <g transform="translate(860 200)"><rect x={0} y={0} width={920} height={560} rx={16} fill="rgba(10,8,4,0.88)" stroke={GOLD} strokeWidth={5} /><text x={30} y={50} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#ffe8b0">FILED FOR BANKRUPTCY (cumulative)</text>
          <LineDraw pts={[[60, 500], [160, 480], [300, 420], [460, 340], [620, 250], [780, 170], [880, 120]]} t={T('f311')} d={2} color={RED} w={10} />
          {s > W('f311', 'two percent') && <text x={150} y={460} fontFamily="Anton, Impact" fontSize={56} fill="#fff">1.9% · yr 2</text>}{s > W('f311', 'fifteen') && <text x={580} y={110} fontFamily="Anton, Impact" fontSize={64} fill={RED}>15.7% · yr 12</text>}</g>}
        {s >= T('f312') && s < T('f312c') && <g transform="translate(1250 520)">{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${(i - 2.5) * 110} 0)`} stroke={INK} strokeWidth={5}><circle cy={-60} r={34} fill={i === 0 ? RED : '#c9a26a'} /><rect x={-30} y={-26} width={60} height={90} rx={20} fill={i === 0 ? RED : '#8a7a52'} /></g>)}<text y={140} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">1 IN 6 · more pay ≠ safer</text></g>}
        <Who id="f2" who="finn" x={330} y={650} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f308'), p: 'point'}, {t: T('t301'), p: 'idle'}, {t: T('f309'), p: 'present'}, {t: T('f311'), p: 'point'}, {t: T('r301'), p: 'idle'}, {t: T('f312'), p: 'shrug'}, {t: T('f312c'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f308'), e: 'focused'}, {t: T('f311'), e: 'worried'}, {t: T('f312'), e: 'shock'}, {t: T('f312c'), e: 'focused'}]} />
        {s > T('t301') - 0.4 && s < T('f309') && <g transform={`translate(${slideIn(s, T('t301'), -500)} 0)`}><Who id="t1" who="tyler" x={640} y={660} R={80} L={TYLER12} clipY={1080} poses={[{t: 0, p: 'phone'}]} exprs={[{t: 0, e: 'worried'}]} sweat /></g>}
        {s > T('r301') - 0.4 && s < T('f312c') && (s < T('f312') || s > T('r3x1') - 0.4) && <g transform={`translate(${slideIn(s, T('r301'), 500)} 0)`}><Who id="r1" who="ruth" x={1700} y={660} R={84} L={RUTH12} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r3x1'), e: 'smirk'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={1} year="78%?" title="THE FAMOUS MYTH" color={RED} />
    {s > T('f312b') && s < T('r3x1') && <Card x={900} y={120} w={880} t={T('f312b') + 0.2} title="SURPRISE 😮" color={GOLD} size={42}><div>retired players' bankruptcy rate ≈ or {'>'}</div><div>regular people the same age</div></Card>}
    {s > T('f312c') && <Card x={900} y={140} w={880} t={T('f312c') + 0.2} title="BANKRUPT ≠ THE ONLY PROBLEM" color={GOLD} size={42}><div>many never file but still burn money</div><div>much faster than planned</div></Card>}
  </AbsoluteFill>;
};

// ================= CH2 – the shrinking paycheck (locker room) =================
const BITES: [string, string, number][] = [['f314', 'AGENT · up to 3%', 0.03], ['f315', 'FEDERAL TAX · up to 37%', 0.25], ['f316', 'STATE + JOCK TAX', 0.12]];
export const PaycheckScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f313'); const gt = useTalk('gigi'); const left = s >= T('f317') ? 504450 : 885000;
  const bitten = BITES.filter(([id]) => s > T(id)).length;
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('y303'), x: 1250, y: 520, z: 1.15}, {t: T('f314'), x: 960, y: 540, z: 1.0}, {t: T('p301'), x: 1300, y: 500, z: 1.15}, {t: T('f315'), x: 960, y: 540, z: 1.0}, {t: T('g3x3'), x: 1250, y: 520, z: 1.15}, {t: T('y304'), x: 1250, y: 520, z: 1.15}, {t: T('f317'), x: 960, y: 540, z: 1.0}, {t: T('r302'), x: 1250, y: 520, z: 1.15}, {t: T('f317b'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0e1218'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#3a4252 0%, #22283a 100%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(${-200 + i * 230} 140)`} stroke={INK} strokeWidth={5}><rect width={200} height={560} rx={6} fill="#4a5a7a" /><rect x={20} y={30} width={160} height={14} fill="#2a3450" /><rect x={20} y={56} width={160} height={14} fill="#2a3450" /><circle cx={170} cy={300} r={10} fill="#c9ccd6" /><text x={100} y={500} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#c9ccd6" stroke="none">{i === 4 ? '00' : 10 + i * 7}</text></g>)}</svg></Depth>
      <Floor y={860} c="#2a2e38" top="#4a5060" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('r302') && <g transform="translate(1100 330) rotate(-3)" stroke={INK} strokeWidth={8}><rect x={-330} y={-130} width={660} height={260} rx={14} fill="#e8f4e0" />{BITES.slice(0, bitten).map(([id], i) => <circle key={id} cx={330 - i * 70} cy={-130 + i * 120} r={70} fill="#3a4252" strokeWidth={0} />)}
          <text x={-300} y={-70} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#2a5a2a" stroke="none">PAY TO: RAY ROCKET</text><text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#1a4a1a" stroke="none">${left.toLocaleString('en-US')}</text>
          {s >= T('f317') && <text y={100} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill={RED} stroke="none">example · roughly</text>}</g>}
        {BITES.slice(0, bitten).map(([id, lab], i) => s < T('f317') && <Sign key={id} x={1600} y={560 + i * 90} text={lab} w={480} c={i ? '#fffdf4' : GOLD} size={30} t={T(id)} />)}
        {s > T('f316') && s < T('f317') && <g transform="translate(1100 640)">{Array.from({length: 15}, (_, i) => <rect key={i} x={-330 + (i % 5) * 132} y={Math.floor(i / 5) * 60} width={110} height={48} rx={6} fill={i < Math.floor(prog(s, T('f316'), 3) * 15) ? '#ff9a3c' : '#4a5060'} stroke={INK} strokeWidth={3} />)}<text y={220} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">away-game states = more tax returns</text></g>}
        {s > T('r302') && <g transform="translate(1150 560)" stroke={INK} strokeWidth={8}><path d="M-300,0 Q0,120 300,0 L260,-30 Q0,60 -260,-30Z" fill="#a8743a" /><text y={170} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill="#fff" stroke="none">a nice canoe 🛶</text></g>}
        {s > T('g3x3') - 0.3 && s < T('y304') && <Gigi x={1650} y={520} s={0.4} talk={gt} />}
        <Who id="f3" who="finn" x={330} y={650} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('y303'), p: 'idle'}, {t: T('f314'), p: 'point'}, {t: T('p301'), p: 'idle'}, {t: T('f315'), p: 'point'}, {t: T('f317'), p: 'present'}, {t: T('f317b'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('y303'), e: 'smirk'}, {t: T('f315'), e: 'worried'}, {t: T('f317'), e: 'focused'}]} />
        {(s < T('p301') - 0.4 || s > T('y304') - 0.5) && <g><Who id="ray1" who="ray" x={720} y={600} R={92} L={RAY} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f314'), p: 'idle'}, {t: T('y304'), p: 'headGrab'}, {t: T('r302'), p: 'shrug'}, {t: T('y3x2'), p: 'present'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f314'), e: 'worried'}, {t: T('y304'), e: 'shock'}, {t: T('y3x2'), e: 'sad'}]} /><Jersey x={720} y={600} R={92} /></g>}
        {s > T('p301') - 0.4 && s < T('f315') && <g transform={`translate(${slideIn(s, T('p301'), 600)} 0)`}><Who id="p1" who="promise" x={1650} y={640} R={86} L={PROMISE} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
        {s > T('r302') - 0.4 && s < T('f317b') && <g transform={`translate(${slideIn(s, T('r302'), 500)} 0)`}><Who id="r2" who="ruth" x={1700} y={660} R={84} L={RUTH12} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={2} year="$885,000" title="THE SHRINKING PAYCHECK" color={G} />
    {s > T('f317b') && <Card x={900} y={130} w={880} t={T('f317b') + 0.2} title="BIGGER SALARY…" color={GOLD} size={44}><div>…usually means bigger spending too 🏠🚗</div></Card>}
  </AbsoluteFill>;
};

// ================= CH3 – the career clock =================
export const ClockScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f318'); const gt = useTalk('gigi'); const life = s >= T('f320') && s < T('f321b');
  const clock = Math.max(0, 15 * 60 - Math.floor((s - t0) * 40));
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('g301'), x: 1250, y: 520, z: 1.15}, {t: T('f320'), x: 960, y: 540, z: 1.0}, {t: T('y305'), x: 760, y: 540, z: 1.15}, {t: T('f321'), x: 960, y: 540, z: 1.0}, {t: T('y3x3'), x: 760, y: 540, z: 1.15}, {t: T('f321c'), x: 960, y: 540, z: 1.0}, {t: T('g3x1'), x: 1250, y: 520, z: 1.15}];
  return <AbsoluteFill style={{background: '#04100a'}}>
    <Cam keys={hold(cam)} shake={[{t: W('f321c', 'tackle'), amp: 12}]}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 50% 30%, #1a2a4a 0%, #060a14 70%)'}} />
      <Depth d={1.3}><Stadium /></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!life && <g transform="translate(1180 250)" stroke={INK} strokeWidth={8}><rect x={-300} y={-130} width={600} height={240} rx={18} fill="#0a0a0e" /><text y={-70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#cfd8e8" stroke="none">CAREER CLOCK</text>
          <text y={60} textAnchor="middle" fontFamily="Courier New" fontWeight={900} fontSize={120} fill={RED} stroke="none" style={{filter: `drop-shadow(0 0 16px ${RED})`}}>{String(Math.floor(clock / 60)).padStart(2, '0')}:{String(clock % 60).padStart(2, '0')}</text></g>}
        {s > T('f319') && !life && s < T('f321b') && <g transform="translate(1180 520)">{[['NFL (union)', 3.3, '#ff9a3c'], ['NFL (league)*', 6, GOLD], ['NBA', 4.5, '#3fd0ff'], ['MOST JOBS', 40, '#8a8a94']].map(([n, v, c], i) => { const w = Math.min(560, (v as number) * 14) * prog(s, T('f319') + 0.4 + i * 0.5, 0.6); return <g key={n as string} transform={`translate(-300 ${i * 70})`}><text x={0} y={30} fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">{n}</text><rect x={180} y={6} width={w} height={34} rx={8} fill={c as string} stroke={INK} strokeWidth={4} /><text x={190 + w} y={32} fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">{v} yrs</text></g>; })}</g>}
        {life && <g transform="translate(860 300)"><rect x={0} y={0} width={940} height={420} rx={16} fill="rgba(4,8,12,0.9)" stroke={GOLD} strokeWidth={5} /><text x={30} y={60} fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#fff">RAY'S LIFE · AGE 22 → 80</text>
          <rect x={40} y={110} width={860} height={60} rx={10} fill="#2a3040" /><rect x={40} y={110} width={860 * (4 / 58)} height={60} rx={10} fill={G} /><text x={50} y={210} fontFamily="Montserrat" fontWeight={900} fontSize={26} fill={G}>paid years ↑</text>
          <text x={470} y={300} textAnchor="middle" fontFamily="Anton, Impact" fontSize={72} fill={GOLD}>$2M ÷ 50 yrs ≈ $40K/yr</text><text x={470} y={360} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill="#cfd8e8">example · before any investing</text></g>}
        {s >= T('f321b') && s < T('g3x1') && <g transform="translate(1250 520) rotate(-4)" stroke={INK} strokeWidth={8}><rect x={-280} y={-200} width={560} height={400} rx={10} fill="#fffdf4" /><text y={-130} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={INK} stroke="none">5-YEAR CONTRACT</text>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-220 + i * 90} y={-60} width={70} height={140} rx={8} fill={i === 0 ? G : '#d8dbe4'} strokeWidth={4} />)}<text y={150} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill={RED} stroke="none">only part is guaranteed</text></g>}
        {s > T('g301') - 0.3 && s < T('f320') && <Gigi x={1650} y={520} s={0.4} talk={gt} />}{s > T('g3x1') - 0.3 && <Gigi x={1500} y={480} s={0.5} talk={gt} />}
        <Who id="f4" who="finn" x={330} y={650} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f319'), p: 'point'}, {t: T('g301'), p: 'idle'}, {t: T('f320'), p: 'present'}, {t: T('f321'), p: 'think'}, {t: T('f321b'), p: 'point'}, {t: T('f321c'), p: 'present'}, {t: T('g3x1'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f320'), e: 'worried'}, {t: T('f321c'), e: 'focused'}, {t: T('g3x1'), e: 'happy'}]} />
        {s > T('y305') - 0.4 && s < T('g3x1') && <g transform={`translate(${slideIn(s, T('y305'), -500)} 0)`}><Who id="ray2" who="ray" x={680} y={620} R={88} L={RAY} clipY={1080} poses={[{t: 0, p: 'headGrab'}, {t: T('y3x3'), p: 'shrug'}]} exprs={[{t: 0, e: 'shock'}, {t: T('y3x3'), e: 'worried'}]} sweat /><Jersey x={680} y={620} R={88} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={3} year="⏱️" title="THE CAREER CLOCK" color={RED} />
    {s > T('f319') && s < T('f320') && <div style={{position: 'absolute', left: 900, top: 820, fontFamily: S.hand, fontWeight: 700, fontSize: 28, color: '#cfd8e8'}}>*players on an opening-day roster as rookies</div>}
  </AbsoluteFill>;
};

// ================= CH4 – lifestyle creep (mansion) =================
export const LifestyleScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f322'); const bills = Math.round(prog(s, T('y306'), (T('f324') - T('y306'))) * 38);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('y306'), x: 900, y: 540, z: 1.05}, {t: T('t302'), x: 760, y: 540, z: 1.15}, {t: T('r303'), x: 1250, y: 520, z: 1.15}, {t: T('f324'), x: 960, y: 540, z: 1.0}, {t: T('y3x4'), x: 900, y: 540, z: 1.1}, {t: T('r3x2'), x: 1250, y: 520, z: 1.15}];
  return <AbsoluteFill style={{background: '#8fd0ff'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#5ab4ff 0%, #bfe6ff 70%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><g stroke={INK} strokeWidth={8}><rect x={300} y={240} width={1320} height={460} fill="#f2efe6" /><path d="M240,250 L960,40 L1680,250Z" fill="#c9a26a" />{Array.from({length: 8}, (_, i) => <rect key={i} x={360 + i * 155} y={300} width={110} height={150} fill="#9fd6ff" />)}{Array.from({length: 6}, (_, i) => <rect key={i} x={420 + i * 220} y={470} width={30} height={230} fill="#fff" />)}<rect x={900} y={540} width={120} height={160} fill="#8a5a2a" /></g></svg></Depth>
      <Floor y={860} c="#5aa84a" top="#7ac45a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {[0, 1].map((i) => s > T('y306') + i * 1.2 && <ellipse key={i} cx={1250 + i * 380} cy={900} rx={170} ry={44} fill="#3fd0ff" stroke={INK} strokeWidth={6} opacity={prog(s, T('y306') + i * 1.2, 0.3)} />)}
        {s > W('y306', 'boat') && <g transform="translate(1650 860) scale(0.8)" stroke={INK} strokeWidth={6}><path d="M-160,0 L160,0 L120,50 L-120,50Z" fill="#fff" /><g transform="translate(0 -30) scale(0.4)"><path d="M-160,0 L160,0 L120,50 L-120,50Z" fill="#9fe8ff" /></g></g>}
        <Who id="f5" who="finn" x={330} y={660} R={86} L={FINN12} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('y306'), p: 'idle'}, {t: T('f323'), p: 'point'}, {t: T('t302'), p: 'idle'}, {t: T('f324'), p: 'present'}, {t: T('y3x4'), p: 'facepalm'}]} exprs={[{t: 0, e: 'focused'}, {t: T('y306'), e: 'shock'}, {t: T('f324'), e: 'focused'}, {t: T('y3x4'), e: 'smirk'}]} />
        {(s < T('t302') - 0.4 || s > T('y3x4') - 0.4) && <g><Who id="ray3" who="ray" x={960} y={650} R={88} L={RAY} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('y306'), p: 'armsUp'}, {t: T('y3x4'), p: 'shrug'}]} exprs={[{t: 0, e: 'happy'}, {t: T('y306'), e: 'laugh'}, {t: T('y3x4'), e: 'smirk'}]} /><Jersey x={960} y={650} R={88} /></g>}
        {s > T('t302') - 0.4 && s < T('f324') && <g transform={`translate(${slideIn(s, T('t302'), -500)} 0)`}><Who id="t2" who="tyler" x={680} y={670} R={80} L={TYLER12} clipY={1080} poses={[{t: 0, p: 'phone'}]} exprs={[{t: 0, e: 'worried'}]} /></g>}
        {s > T('r303') - 0.4 && (s < T('f324') || s > T('r3x2') - 0.4) && <g transform={`translate(${slideIn(s, T('r303'), 500)} 0)`}><Who id="r3" who="ruth" x={1700} y={670} R={84} L={RUTH12} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={4} year="🏠🚗🛥️" title="LIFESTYLE CREEP" color={GOLD} />
    {s > T('y306') && <div style={{position: 'absolute', left: 1360, top: 120, width: 460, padding: '16px 24px', background: 'rgba(10,10,14,0.86)', border: `5px solid ${RED}`, borderRadius: 18, fontFamily: S.bold, fontWeight: 900, color: '#fff', textAlign: 'center'}}><div style={{fontSize: 28}}>MONTHLY BILLS 🧾</div><div style={{fontSize: 80, color: RED}}>{bills}</div><div style={{fontSize: 24, color: '#cfd8e8'}}>taxes · insurance · repairs · staff</div></div>}
    {s > T('f324') && s < T('y3x4') && <Card x={600} y={130} w={720} t={T('f324') + 0.2} title="THE FIX" color={G} size={44}><div>decide your lifestyle BEFORE</div><div>the money arrives 📝</div></Card>}
  </AbsoluteFill>;
};
export {Money, Particles, Slam, PROMISE};
