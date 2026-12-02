// fin15 scenes A: open (candle-lit memorial portrait → night Omaha with a giant "$160B ?" vault), studio intro, ch1 who he was
// (Omaha street: certificate, 1958 house, compounding curve), ch2 how big is $160B (clock + crowd), ch3 why the kids won't get most of it
// (ladder vs couch, three keys). RESPECTFUL: Buffett is a friendly non-speaking cartoon; jokes come only from our fictional cast.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Tag} from '../../styles/stickstory/fx';
import {LineDraw} from '../ai-trillion-day/kit';
import {BigNum, BUFFETT, Card, Certificate, ChapterCard, FINN15, Floor, G, GOLD, hold, INK, Moth, Portrait, RED, RUTH15, Sign, T, TYLER15, W, Who} from './kit';

export const slideIn = (s: number, t: number, from: number) => interpolate(prog(s, t - 0.4, 0.4), [0, 1], [from, 0]);
export const Enter: React.FC<{t: number; t2?: number; from?: number; children: React.ReactNode}> = ({t, t2 = 1e9, from = 700, children}) => { const {s} = useSec();
  if (s < t - 0.4 || s > t2) return null; return <g transform={`translate(${slideIn(s, t, from)} 0)`}>{children}</g>; };
export const Bg: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: bg}} />;
type PK = {t: number; p: string}[]; type EK = {t: number; e: any}[];
export const FinnAt: React.FC<{id: string; x?: number; y?: number; R?: number; poses: PK; exprs: EK}> = ({id, x = 290, y = 650, R = 86, poses, exprs}) => <Who id={id} who="finn" x={x} y={y} R={R} L={FINN15} clipY={1080} poses={poses} exprs={exprs} />;
export const Side: React.FC<{id: string; who: 'tyler' | 'ruth'; x?: number; y?: number; R?: number; poses: PK; exprs: EK; prop?: React.ReactNode}> = ({id, who, x = 1720, y = 660, R = 84, poses, exprs, prop}) =>
  <Who id={id} who={who} x={x} y={y} R={R} L={who === 'tyler' ? TYLER15 : RUTH15} clipY={1080} poses={poses} exprs={exprs} prop={prop} />;
/** the friendly Buffett cartoon (non-speaking) */
export const Warren: React.FC<{id: string; x: number; y: number; R?: number; poses?: PK; exprs?: EK; clipY?: number; prop?: React.ReactNode}> = ({id, x, y, R = 90, poses = [{t: 0, p: 'idle'}], exprs = [{t: 0, e: 'happy'}], clipY = 1080, prop}) =>
  <Who id={id} who="-" x={x} y={y} R={R} L={BUFFETT} clipY={clipY} poses={poses} exprs={exprs} prop={prop} />;
const Candle: React.FC<{x: number; y: number}> = ({x, y}) => { const {s} = useSec(); const fl = 1 + Math.sin(s * 9 + x) * 0.08;
  return <g transform={`translate(${x} ${y})`}><rect x={-18} y={-90} width={36} height={90} rx={6} fill="#fff4dc" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-110} rx={12 * fl} ry={24 * fl} fill="#ffcf5a" style={{filter: 'drop-shadow(0 0 22px #ffb030)'}} /></g>; };

// ================= OPEN =================
export const OpenScene: React.FC = () => {
  const {s} = useSec(); const vault = s >= T('f602');
  const cam: K[] = [{t: 0, x: 960, y: 520, z: 1.06}, {t: T('f602'), x: 960, y: 540, z: 1.0}, {t: T('t601'), x: 1250, y: 540, z: 1.08}, {t: T('f603'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#05060c'}}>
    <Cam keys={hold(cam)}>
      {!vault ? <>
        <Bg bg="radial-gradient(ellipse at 50% 40%, #3a2a18 0%, #0a0806 70%)" />
        <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
          <Portrait x={1060} y={460} s={1.05}><g transform="translate(0 0)"><Warren id="w0" x={0} y={-20} R={92} clipY={170} /></g></Portrait>
          {[820, 1300, 900, 1220].map((x, i) => <Candle key={i} x={x} y={860 - (i % 2) * 20} />)}
          <rect x={-300} y={860} width={2520} height={400} fill="#1a120a" />
          <FinnAt id="f0a" x={300} y={680} poses={[{t: 0, p: 'idle'}]} exprs={[{t: 0, e: 'sad'}, {t: T('f601', 0.6), e: 'focused'}]} />
        </svg></>
      : <>
        <Bg bg="linear-gradient(#0a1230 0%, #1a2048 60%, #2a2040 100%)" />
        <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 18}, (_, i) => <rect key={i} x={-300 + i * 150} y={560 - (i * 61) % 260} width={120} height={560} fill="#151a34" />)}
          {Array.from({length: 80}, (_, i) => <rect key={'w' + i} x={-290 + (i * 67) % 2500} y={600 + (i * 31) % 240} width={10} height={14} fill="#ffd86a" opacity={0.5} />)}
          <text x={960} y={200} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#9fb4e8" opacity={0.8}>OMAHA, NEBRASKA</text></svg></Depth>
        <Floor y={860} c="#1a1a2a" top="#2a2a40" />
        <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
          <g transform={`translate(1080 560) scale(${prog(s, T('f602'), 0.6, Easing.out(Easing.back(1.4)))})`} stroke={INK} strokeWidth={10}>
            <rect x={-260} y={-260} width={520} height={520} rx={30} fill="#3a4258" /><circle r={190} fill="#4a5470" /><circle r={150} fill="#2a3044" />
            <text y={30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={GOLD} stroke="none" style={{filter: `drop-shadow(0 0 20px ${GOLD})`}}>$160B</text>
            <text y={-70} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill="#fff" stroke="none">?</text></g>
          <FinnAt id="f0" poses={[{t: 0, p: 'present'}, {t: T('t601'), p: 'idle'}, {t: T('f603'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r601'), e: 'smirk'}, {t: T('f603'), e: 'happy'}]} />
          <Enter t={T('t601')} t2={T('r601') - 0.1}><Side id="t0" who="tyler" poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></Enter>
          <Enter t={T('r601')}><Side id="r0" who="ruth" poses={[{t: 0, p: 'point'}, {t: T('f603'), p: 'idle'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
        </svg></>}
    </Cam>
    {s > W('f601', 'died') && s < T('f602') && <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 60, color: '#f4e4c4', opacity: prog(s, W('f601', 'died'), 0.6)}}>WARREN BUFFETT · 1930 – 2026</div>}
    {vault && s < T('t601') && <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center'}}><span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 110, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill'}}>WHO GETS </span><span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 110, color: '#fff', background: RED, padding: '0 20px', borderRadius: 10, border: '6px solid #000'}}>IT?</span></div>}
  </AbsoluteFill>;
};

// ================= INTRO =================
export const Intro: React.FC = () => {
  const {s} = useSec(); const agenda = s >= T('f605');
  return <AbsoluteFill style={{background: '#081018'}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 40% 40%, #1a3a4a 0%, #060c12 75%)'}} />
    <div style={{position: 'absolute', left: 560, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: '0 0 20px #47d7ff, 0 0 50px #47d7ff'}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 960, top: 210, width: 800, height: 500, borderRadius: 20, background: '#060c12', border: `10px solid ${agenda ? GOLD : '#47d7ff'}`}}>
      {!agenda && <svg width={780} height={480} style={{position: 'absolute'}}><rect x={260} y={260} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={390} y={190} s={2.2} /><text x={390} y={450} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={GOLD}>will: none · crumbs: 1</text></svg>}
      {agenda && <div style={{padding: '20px 44px', fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: '#fff', lineHeight: 1.36}}>{['👴 who he WAS', '💰 how big $160B is', '👨‍👩‍👦 why his KIDS won\'t get most', '📜 his giant PLAN', '🌍 the Gates Foundation', '🧾 taxes', '🏢 his COMPANY now', '🎰 his last WARNING', '🎓 what YOU can learn'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f605') + 0.3 + i * 0.55, 0.3)}}>{x}</div>)}</div>}
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <FinnAt id="f1" x={560} y={600} R={100} poses={[{t: 0, p: 'present'}, {t: W('f604', 'not financial'), p: 'shrug'}, {t: T('f605'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: W('f604', 'not financial'), e: 'laugh'}, {t: T('f605'), e: 'focused'}]} />
      <path d="M-300,780 L2220,780 L2220,1300 L-300,1300Z" fill="#12222c" stroke={INK} strokeWidth={8} /><rect x={-300} y={772} width={2520} height={20} fill="#24404c" stroke={INK} strokeWidth={6} />
    </svg>
    {s > W('f604', 'not financial') && s < T('f605') && <Tag x={1100} y={120} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f604', 'not financial') + 0.1} cps={24} color={RED} size={44} />}
  </AbsoluteFill>;
};

// ================= CH1 – who he was (Omaha street) =================
export const WhoScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f606'); const curve = s >= T('f610');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t602'), x: 1250, y: 540, z: 1.08}, {t: T('f608'), x: 960, y: 540, z: 1.0}, {t: T('r602'), x: 1200, y: 540, z: 1.06}, {t: T('f609'), x: 960, y: 540, z: 1.0}, {t: T('r603'), x: 1250, y: 540, z: 1.08}, {t: T('f610'), x: 960, y: 540, z: 1.0}, {t: T('t6x1'), x: 1250, y: 540, z: 1.08}, {t: T('f6x1'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#2a1e10'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#ffd8a0 0%, #f4e8d0 60%)" />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${-100 + i * 340} 560)`} stroke={INK} strokeWidth={5}><rect x={-120} y={-200} width={240} height={200} fill={['#c98a6a', '#a8b8c8', '#d8c48a'][i % 3]} /><path d="M-140,-200 L0,-300 L140,-200Z" fill="#7a4a3a" /><rect x={-30} y={-90} width={60} height={90} fill="#5a3a2a" /></g>)}</svg></Depth>
      <Floor y={860} c="#8a9a6a" top="#aab88a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f608') && <Certificate x={1150} y={360} s={0.9} r={-4} text="3 SHARES · ≈ $114" sub="age 11 · his first stock" />}
        {s >= T('f608') && s < T('r602') && <g><Sign x={1150} y={250} text="BERKSHIRE HATHAWAY" w={560} size={44} c="#eef0f6" t={W('f608', 'berkshire')} /><Sign x={1150} y={350} text="textile mill → giant company" w={560} size={32} c="#fffdf4" t={W('f608', 'turned it')} /></g>}
        {s >= T('r602') && s < T('f610') && <g transform="translate(1150 560)" stroke={INK} strokeWidth={8}><rect x={-220} y={-180} width={440} height={180} fill="#e8d8b8" /><path d="M-250,-180 L0,-320 L250,-180Z" fill="#6a4a3a" /><rect x={-40} y={-110} width={80} height={110} fill="#5a3a2a" /><rect x={90} y={-150} width={90} height={70} fill="#cfe8ff" />
          <g transform="translate(0 -380)"><rect x={-200} y={-40} width={400} height={80} rx={12} fill="#fffdf4" /><text y={16} textAnchor="middle" fontFamily="Anton, Impact" fontSize={50} fill={INK} stroke="none">1958 · $31,500</text></g>
          {s > T('f609') && <g transform="translate(330 -20)"><rect x={-40} y={-90} width={80} height={110} rx={12} fill="#c0283a" /><text y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#fff" stroke="none">COLA</text></g>}</g>}
        {curve && <g transform="translate(760 220)"><rect x={-30} y={-70} width={1000} height={520} rx={18} fill="rgba(8,10,16,0.9)" stroke={GOLD} strokeWidth={5} /><text x={0} y={-30} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">HIS FORTUNE BY AGE (illustration)</text>
          <LineDraw pts={[[20, 420], [200, 418], [380, 412], [560, 390], [700, 330], [800, 230], [880, 90], [930, 10]]} t={T('f610') + 0.3} d={2.5} color={GOLD} w={10} />
          {[['20', 20], ['40', 380], ['60', 700], ['90', 930]].map(([a, x]) => <text key={a} x={x as number} y={470} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#cfd8e8">{a}</text>)}
          {s > W('f610', 'sixty') && <text x={600} y={150} fontFamily="Anton, Impact" fontSize={54} fill={GOLD}>MOST CAME AFTER 60</text>}</g>}
        {s < T('f610') && <Warren id="w1" x={760} y={660} R={80} poses={[{t: 0, p: 'present'}, {t: T('r602'), p: 'idle'}, {t: T('f609'), p: 'holdLook'}]} exprs={[{t: 0, e: 'happy'}]} />}
        <FinnAt id="f2" poses={[{t: 0, p: 'present'}, {t: T('f607'), p: 'point'}, {t: T('t602'), p: 'idle'}, {t: T('f608'), p: 'present'}, {t: T('r602'), p: 'idle'}, {t: T('f609'), p: 'present'}, {t: T('r603'), p: 'idle'}, {t: T('f610'), p: 'point'}, {t: T('t6x1'), p: 'idle'}, {t: T('f6x1'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t602'), e: 'laugh'}, {t: T('f608'), e: 'happy'}, {t: T('f610'), e: 'focused'}, {t: T('t6x1'), e: 'smirk'}]} />
        <Enter t={T('t602')} t2={T('r602') - 0.2}><Side id="t1" who="tyler" poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'laugh'}]} /></Enter>
        <Enter t={T('r602')} t2={T('f610') - 0.2}><Side id="r1" who="ruth" poses={[{t: 0, p: 'present'}, {t: T('r603'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r603'), e: 'smirk'}]} /></Enter>
        <Enter t={T('t6x1')}><Side id="t1b" who="tyler" poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f6x1'), e: 'focused'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={1} year="1930" title="WHO WAS WARREN BUFFETT?" color={GOLD} />
  </AbsoluteFill>;
};

// ================= CH2 – how big is $160B =================
export const BigScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f611'); const crowd = s >= T('f613') && s < T('f614'); const shares = s >= T('f614');
  const yrs = Math.round(5070 * prog(s, W('f612', 'five thousand') - 0.8, 1.2, Easing.out(Easing.cubic)));
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t603'), x: 1250, y: 540, z: 1.08}, {t: T('f613'), x: 960, y: 540, z: 1.0}, {t: T('r604'), x: 1250, y: 540, z: 1.08}, {t: T('f614'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0a0a1a'}}>
    <Cam keys={hold(cam)}>
      <Bg bg={shares ? 'linear-gradient(#1a2a4a 0%, #0a1020 100%)' : 'radial-gradient(ellipse at 55% 40%, #3a2a5a 0%, #0a0614 75%)'} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Particles w={1920} h={1080} n={40} color="rgba(255,220,120,0.35)" seed="b15" rise={30} /></svg>
      <Floor y={860} c="#1a1430" top="#3a2a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!crowd && !shares && <g transform="translate(1150 420)"><circle r={250} fill="#fffdf4" stroke={INK} strokeWidth={10} />{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-220} x2={0} y2={-195} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-200} stroke={RED} strokeWidth={6} transform={`rotate(${s * 360})`} /><circle r={14} fill={INK} />
          <text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK}>$1 every second</text>
          {s > W('f612', 'five thousand') - 0.8 && <text y={-290} textAnchor="middle" fontFamily="Anton, Impact" fontSize={100} fill={GOLD} stroke={INK} strokeWidth={7} paintOrder="stroke">≈ {yrs.toLocaleString('en-US')} YEARS</text>}</g>}
        {crowd && <g transform="translate(1150 470)">{Array.from({length: 40}, (_, i) => <g key={i} transform={`translate(${(i % 10) * 70 - 315} ${Math.floor(i / 10) * 90 - 140})`} stroke={INK} strokeWidth={3}><circle cy={-24} r={16} fill={['#ffd9b0', '#c98a5e', '#f0c09c', '#8a5634'][i % 4]} /><rect x={-16} y={-8} width={32} height={40} rx={10} fill={['#3f8cff', '#ff7a3a', '#2fd07a', '#9b6bff'][i % 4]} /></g>)}
          <text y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={GOLD} stroke={INK} strokeWidth={7} paintOrder="stroke">≈ $470 EACH</text><text y={310} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">split across every person in the US</text></g>}
        {shares && <g transform="translate(1150 470)">{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${(i % 3) * 130 - 130} ${Math.floor(i / 3) * 70 - 140}) rotate(${(i % 3 - 1) * 4})`}><Certificate x={0} y={0} s={0.32} text="BRK" /></g>)}
          <text y={240} textAnchor="middle" fontFamily="Anton, Impact" fontSize={84} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">≈ 99% = BERKSHIRE SHARES</text></g>}
        <FinnAt id="f3" poses={[{t: 0, p: 'present'}, {t: T('f612'), p: 'point'}, {t: T('t603'), p: 'idle'}, {t: T('f613'), p: 'present'}, {t: T('r604'), p: 'idle'}, {t: T('f614'), p: 'point'}, {t: T('f6x2'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f612'), e: 'shock'}, {t: T('t603'), e: 'laugh'}, {t: T('f613'), e: 'happy'}, {t: T('f614'), e: 'focused'}]} />
        <Enter t={T('t603')} t2={T('f613') + 0.2}><Side id="t2" who="tyler" poses={[{t: 0, p: 'headGrab'}]} exprs={[{t: 0, e: 'shock'}]} /></Enter>
        <Enter t={T('r604')} t2={T('t604') - 0.2}><Side id="r2" who="ruth" poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></Enter>
        <Enter t={T('t604')} t2={T('f614') + 0.3}><Side id="t2b" who="tyler" poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={2} year="$160B" title="HOW BIG IS THAT?" color="#9b6bff" />
  </AbsoluteFill>;
};

// ================= CH3 – why the kids won't get most of it =================
export const KidsScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f615'); const quote = s >= T('f616') && s < T('f616b'); const keys = s >= T('f616b');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r605'), x: 1250, y: 540, z: 1.08}, {t: T('t605'), x: 1250, y: 540, z: 1.08}, {t: T('f616b'), x: 960, y: 540, z: 1.0}, {t: T('t606'), x: 1250, y: 540, z: 1.08}, {t: T('f617'), x: 960, y: 540, z: 1.0}, {t: T('r606'), x: 1250, y: 540, z: 1.08}, {t: T('f6x3'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#1a140c'}}>
    <Cam keys={hold(cam)}>
      <Bg bg="linear-gradient(#e8dcc4 0%, #c8b48c 100%)" />
      <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 8}, (_, i) => <rect key={i} x={-300 + i * 330} y={120} width={250} height={340} rx={10} fill="#d8c8a4" stroke="#a8946c" strokeWidth={6} />)}</svg></Depth>
      <Floor y={860} c="#8a6a4a" top="#a8845a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f616') && <g transform="translate(1150 420)">{['SUSIE', 'HOWARD', 'PETER'].map((n, i) => <g key={n} transform={`translate(${(i - 1) * 260} 0)`} opacity={prog(s, T('f615') + 2.5 + i * 0.5, 0.3)}><rect x={-110} y={-140} width={220} height={280} rx={16} fill="#fffdf4" stroke={INK} strokeWidth={6} /><circle cy={-40} r={50} fill="#c9b89a" stroke={INK} strokeWidth={5} /><rect x={-60} y={20} width={120} height={70} rx={24} fill="#a8946c" stroke={INK} strokeWidth={5} /><text y={125} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill={INK}>{n}</text></g>)}</g>}
        {quote && <g><g transform="translate(980 640)" stroke={INK} strokeWidth={8}><rect x={-30} y={-360} width={20} height={360} fill="#a8743a" /><rect x={50} y={-360} width={20} height={360} fill="#a8743a" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-20} y={-340 + i * 70} width={80} height={14} fill="#c9945a" />)}<text x={20} y={50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK} stroke="none">LADDER</text></g>
          <g transform="translate(1380 700)" stroke={INK} strokeWidth={8}><rect x={-180} y={-120} width={360} height={120} rx={30} fill="#7fd46a" /><rect x={-200} y={-180} width={60} height={180} rx={24} fill="#6ab45a" /><rect x={140} y={-180} width={60} height={180} rx={24} fill="#6ab45a" />{Array.from({length: 6}, (_, i) => <rect key={i} x={-150 + i * 50} y={-150} width={40} height={24} rx={4} fill="#a8d8a0" />)}<text y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK} stroke="none">MONEY COUCH</text></g></g>}
        {keys && <g transform="translate(1150 430)"><rect x={-260} y={-200} width={520} height={400} rx={24} fill="#3a4258" stroke={INK} strokeWidth={10} /><text y={-130} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">CONTROL, NOT CASH</text>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 150} 30) rotate(-30)`} stroke={INK} strokeWidth={5}><circle r={36} fill={GOLD} /><rect x={30} y={-10} width={110} height={20} fill={GOLD} /><rect x={110} y={10} width={16} height={26} fill={GOLD} /></g>)}
          {s > W('f616b', 'less than one') && <text y={160} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill={GOLD}>THEIR SHARE: {'<'} 1%</text>}</g>}
        <FinnAt id="f4" poses={[{t: 0, p: 'present'}, {t: T('f616'), p: 'point'}, {t: T('r605'), p: 'idle'}, {t: T('f616b'), p: 'present'}, {t: T('t606'), p: 'idle'}, {t: T('f617'), p: 'shrug'}, {t: T('r606'), p: 'idle'}, {t: T('f6x3'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t605'), e: 'laugh'}, {t: T('f616b'), e: 'focused'}, {t: T('r606'), e: 'happy'}]} />
        <Enter t={T('r605')} t2={T('t605') - 0.2}><Side id="r3" who="ruth" poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></Enter>
        <Enter t={T('t605')} t2={T('f617') + 0.4}><Side id="t3" who="tyler" poses={[{t: 0, p: 'armsUp'}, {t: T('t606'), p: 'shrug'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('t606'), e: 'smirk'}]} /></Enter>
        <Enter t={T('r606')}><Side id="r3b" who="ruth" poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'happy'}]} /></Enter>
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={3} year="< 1%" title="WHY HIS KIDS WON'T GET MOST OF IT" color={RED} />
    {quote && <Card x={260} y={110} w={1400} t={T('f616') + 0.3} title="BUFFETT'S IDEA (1986)" color={GOLD} size={40}><div>enough money so they feel they could do anything,</div><div>but not so much that they could do nothing</div></Card>}
  </AbsoluteFill>;
};
export {BigNum, G};
