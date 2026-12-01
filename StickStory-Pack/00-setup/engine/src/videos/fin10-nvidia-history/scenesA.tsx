// fin10 scenes A: Tyler's "time machine" garage (cold open), title, Finn's studio (intro + CPU vs GPU), 1993 diner booth, 1995 NV1 flop + Sega,
// 1997 "one month of payroll", 1999 IPO + first GPU + Xbox + 3dfx, 2006 CUDA lab. Every speaker on screen, mouths follow the voice audio.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, Flash, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Shock, Sparkle, Tag} from '../../styles/stickstory/fx';
import {Calendar, Chip, Glow, Label, LineDraw, Money, Slam} from '../ai-trillion-day/kit';
import {Gigi} from '../fin08-nvidia/kit';
import {BigNum, C, Card, CEO, CEO_YOUNG, ChapterCard, FINN, Floor, FOUNDER_B, FOUNDER_C, G, GOLD, hold, INK, Moth, RED, RUTH, T, T2, TYLER, useTalk, W, Who} from './kit';

// ================= COLD OPEN – Tyler's garage "time machine" =================
export const ColdOpen: React.FC = () => {
  const {s} = useSec(); const big = T('f103');
  const cam: K[] = [{t: 0, x: 1000, y: 520, z: 1.2}, {t: T('f101'), x: 700, y: 540, z: 1.3}, {t: T('t102'), x: 1000, y: 520, z: 1.2}, {t: T('f102'), x: 960, y: 540, z: 1.0}, {t: T('t103'), x: 1100, y: 520, z: 1.3}, {t: T('f104'), x: 960, y: 540, z: 1.0}];
  const ding = Math.sin(s * 40) * (s > T('t103') && s < T('f104') ? 6 : 0);
  return <AbsoluteFill style={{background: '#14100c'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#4a4038 0%, #2e2620 70%, #1a1410 100%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-260 + i * 280} y={80} width={260} height={480} fill="#5a4e44" stroke="#2a221c" strokeWidth={6} />)}
        <g stroke={INK} strokeWidth={5}><rect x={120} y={160} width={300} height={200} fill="#0b0f18" /><text x={270} y={210} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={G} stroke="none">NVDA</text></g>
        <svg x={120} y={160} width={300} height={200}><LineDraw pts={[[10, 180], [80, 170], [140, 150], [190, 90], [230, 40], [260, 110], [290, 120]]} t={0.3} d={1.4} color={G} w={6} /></svg>
      </svg></Depth>
      <Floor y={820} c="#3a322a" top="#5a4e44" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform={`translate(${1250 + ding} 700)`} stroke={INK} strokeWidth={8}>
          <rect x={-200} y={-150} width={400} height={240} rx={18} fill="#d8dbe4" /><rect x={-170} y={-120} width={250} height={180} rx={10} fill={s > T('t103') ? '#ffd27a' : '#1a1d24'} style={s > T('t103') ? {filter: 'drop-shadow(0 0 30px #ffd27a)'} : undefined} />
          {[0, 1, 2].map((i) => <circle key={i} cx={140} cy={-80 + i * 60} r={16} fill={['#e5302f', G, GOLD][i]} />)}
          <g transform="translate(-60 -200) rotate(-6)"><rect x={-90} y={-60} width={180} height={110} fill="#fffdf4" /><rect x={-90} y={-60} width={180} height={34} fill={RED} /><text y={-36} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#fff" stroke="none">JAN 1999</text><text y={32} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill={INK} stroke="none">22</text></g>
          <text x={0} y={140} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={GOLD} stroke="none">TIME MACHINE (microwave)</text></g>
        <Who id="t1" who="tyler" x={820} y={600} L={TYLER} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f101'), p: 'shrug'}, {t: T('t102'), p: 'present'}, {t: T('t103'), p: 'armsUp'}, {t: T('f104'), p: 'idle'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f101'), e: 'sad'}, {t: T('t102'), e: 'focused'}, {t: T('t103'), e: 'laugh'}, {t: T('f104'), e: 'worried'}]} />
        <Who id="f1" who="finn" x={430} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'idle'}, {t: T('f101'), p: 'facepalm'}, {t: T('f102'), p: 'present'}, {t: T('f103'), p: 'point'}, {t: T('f104'), p: 'think'}, {t: T('f105'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f102'), e: 'focused'}, {t: T('f103'), e: 'happy'}, {t: T('f104'), e: 'worried'}, {t: T('f105'), e: 'focused'}]} />
      </svg>
    </Cam>
    <Tag x={70} y={80} text="TYLER'S GARAGE" sub="DESTINATION: 1999" t={0.4} cps={22} color={GOLD} size={38} />
    <BigNum x={1300} y={110} t={T('f102') + 0.3} t2={W('f103', 'six point') - 0.3} n="$1,000 ÷ $12" sub="= 83 shares (IPO · Jan 22, 1999)" color="#9fe8ff" size={110} />
    <BigNum x={1300} y={110} t={W('f103', 'six point') - 0.3} t2={T('f104')} n={<Money from={0} to={6.1} t={W('f103', 'six point') - 0.2} d={1} dec={1} unit="M" />} sub="≈ 40,000 shares after 6 splits" color={GOLD} />
    {s > T('f104') && s < T('f105') && <Slam x={1300} y={240} t={W('f104', 'crash')} text="📉 CRASH AFTER CRASH" size={76} color={RED} />}
    {s > T('f105') && <Label x={1250} y={180} t={T('f105') + 0.3} center text="almost died → $5 trillion → cliffs" size={50} color={G} />}
  </AbsoluteFill>;
};

// ================= TITLE =================
export const TitleCard: React.FC = () => {
  const {s} = useSec(); const t = T2('f105') + 0.1;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #0d2414 0%, #030805 70%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><Particles w={1920} h={1080} n={70} color="rgba(118,255,58,0.45)" seed="t10" rise={60} /><Shock x={960} y={500} t={t + 0.1} r={900} color={G} /></svg>
    <div style={{position: 'absolute', left: 960, top: 480, transform: `translate(-50%,-50%) scale(${interpolate(s, [t, t + 0.15, t + 0.3], [0.4, 1.1, 1], clamp)})`, textAlign: 'center', fontFamily: 'Anton, Impact, sans-serif', lineHeight: 0.98}}>
      <div style={{fontSize: 110, color: '#fff', WebkitTextStroke: '6px #000', paintOrder: 'stroke fill'}}>NVIDIA</div>
      <div style={{fontSize: 80, color: '#cfd8e8', WebkitTextStroke: '5px #000', paintOrder: 'stroke fill'}}>FROM DENNY'S BOOTH TO</div>
      <div style={{fontSize: 200, color: G, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textShadow: `0 0 50px ${G}`}}>$5 TRILLION</div>
      <div style={{fontSize: 70, color: RED, WebkitTextStroke: '5px #000', paintOrder: 'stroke fill'}}>(AND BACK DOWN?)</div></div>
    <Flash t={t} d={0.3} color="150,255,120" max={0.4} />
  </AbsoluteFill>;
};

// ================= INTRO – studio, CPU vs GPU =================
export const Intro: React.FC = () => {
  const {s} = useSec(); const t0 = T('f106'); const gt = useTalk('gigi'); const cpu = s >= T('f107b') && s < T('f108');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f107'), x: 900, y: 540, z: 1.05}, {t: T('g101'), x: 1250, y: 520, z: 1.25}, {t: T('f107b'), x: 960, y: 540, z: 1.0}, {t: T('t1x1'), x: 960, y: 540, z: 1.0}, {t: T('f108'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#050a08'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 50% 30%, #12301c 0%, #06120a 65%, #020604 100%)'}} />
      <Depth d={1.5}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i * 97) % 2200 - 140},${(i * 53) % 700} h${40 + (i % 5) * 30} v${30 + (i % 3) * 20}`} stroke={G} strokeWidth={3} fill="none" opacity={0.18} />)}</svg></Depth>
      <div style={{position: 'absolute', left: 560, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: `0 0 20px ${G}, 0 0 50px ${G}`}}>FINNOMICS</div>
      <Floor y={800} c="#0c1a10" top="#1d3a24" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!cpu && <g transform={`scale(${prog(s, t0 + 0.3, 0.4, Easing.out(Easing.back(1.5)))})`} style={{transformOrigin: '1320px 560px'}}><Gigi x={1320} y={520} s={0.8} talk={gt} /></g>}
        {s < T('g101') && <g><rect x={1080} y={720} width={240} height={70} rx={10} fill="#ff9ec0" stroke={INK} strokeWidth={5} /><Moth x={1200} y={680} s={1.6} /><g transform="translate(1250 735)"><Chip w={40} color={G} label="" /></g></g>}
        {cpu && <g>
          <g transform="translate(1100 420)"><rect x={-150} y={-150} width={300} height={300} rx={20} fill="#1a1d24" stroke={INK} strokeWidth={6} /><text y={-160 - 20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#9fe8ff">CPU</text>
            <circle cx={0} cy={0} r={46} fill="#9fe8ff" style={{filter: 'drop-shadow(0 0 16px #9fe8ff)'}} /><text y={90} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill="#fff">1 genius 🧠</text></g>
          <g transform="translate(1560 420)"><rect x={-150} y={-150} width={300} height={300} rx={20} fill="#1a1d24" stroke={INK} strokeWidth={6} /><text y={-180} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={G}>GPU</text>
            {Array.from({length: 64}, (_, i) => <circle key={i} cx={-105 + (i % 8) * 30} cy={-105 + Math.floor(i / 8) * 30} r={10} fill={G} opacity={0.4 + 0.6 * Math.abs(Math.sin(s * 6 + i))} />)}
            <text y={190} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill="#fff">a stadium of students 🏟️</text></g></g>}
        <Who id="f2" who="finn" x={520} y={600} R={98} L={FINN} clipY={800} poses={[{t: 0, p: 'present'}, {t: T('f107'), p: 'point'}, {t: T('g101'), p: 'idle'}, {t: T('f107b'), p: 'present'}, {t: T('t1x1'), p: 'think'}, {t: T('f107c'), p: 'point'}, {t: T('f108'), p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f107'), e: 'focused'}, {t: T('g101'), e: 'happy'}, {t: T('f107c'), e: 'laugh'}, {t: T('f108'), e: 'laugh'}]} />
        {s > T('t1x1') - 0.4 && s < T('f108') && <g transform={`translate(${interpolate(prog(s, T('t1x1') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t2" who="tyler" x={230} y={620} R={80} L={TYLER} clipY={800} poses={[{t: 0, p: 'think'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f107c'), e: 'laugh'}]} /></g>}
      </svg>
    </Cam>
    {s > T('f106') && s < T('f107') && <Tag x={1000} y={160} text="NOT FINANCIAL ADVICE" sub="(I'M 14 · MOTH OWNS 1 STICKER)" t={W('f106', 'not financial') + 0.1} cps={26} color={RED} size={40} />}
    {s > T('f107') && s < T('g101') && <Card x={980} y={150} w={820} t={T('f107') + 0.3} title="NVIDIA MAKES GPUs" color={G}><div>🎮 then: video games</div><div style={{opacity: prog(s, W('f107', 'now'), 0.3)}}>🤖 now: the engine of AI</div></Card>}
    {s > T('f108') && <Label x={1250} y={200} t={T('f108') + 0.3} center text="rise · fall · rise · fall · 🚀 · fall" size={54} color={GOLD} />}
  </AbsoluteFill>;
};

// ================= CH1 – 1993 diner booth =================
const Diner: React.FC = () => { const {s} = useSec();
  return <>
    <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#f2d9a8 0%, #e0b878 60%, #a87a4a 100%)'}} />
    <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      {Array.from({length: 5}, (_, i) => <g key={i} stroke={INK} strokeWidth={6}><rect x={-160 + i * 460} y={120} width={360} height={300} rx={12} fill="#9fd6ff" /><path d={`M${20 + i * 460},120 V420`} strokeWidth={5} /><rect x={-170 + i * 460} y={110} width={380} height={34} fill={RED} /></g>)}
      <g transform="translate(960 80)"><rect x={-180} y={-40} width={360} height={80} rx={40} fill={RED} stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill="#fff">DINER · open 24h</text></g>
      {Array.from({length: 26}, (_, i) => <rect key={i} x={-300 + i * 100} y={470} width={50} height={50} fill={i % 2 ? '#fff' : '#222'} />)}
    </svg></Depth>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <path d="M300,560 Q300,480 380,480 L560,480 L560,860 L300,860Z M1360,480 L1540,480 Q1620,480 1620,560 L1620,860 L1360,860Z" fill="#c2283c" stroke={INK} strokeWidth={8} />
      <rect x={-300} y={820} width={2520} height={400} fill="#5a3a2a" />
      {Array.from({length: 3}, (_, i) => <g key={i} transform={`translate(${780 + i * 180} 748)`}><path d="M-26,-40 L26,-40 L22,10 L-22,10Z" fill="#fff" stroke={INK} strokeWidth={4} /><path d="M26,-28 q18,0 18,12 q0,12 -18,12" fill="none" stroke={INK} strokeWidth={4} />{[0, 1].map((k) => <path key={k} d={`M${-8 + k * 14},-50 q8,-${16 + 6 * Math.sin(s * 3 + i + k)} 0,-36`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />)}</g>)}
    </svg>
  </>; };
export const DinerScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f109'); const napkin = s > T('f110');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 520, z: 1.0}, {t: T('f110'), x: 960, y: 520, z: 1.1}, {t: T('f111'), x: 760, y: 500, z: 1.35}, {t: T('r101'), x: 1300, y: 520, z: 1.25}, {t: T('f112'), x: 960, y: 540, z: 1.0}, {t: T('f113'), x: 960, y: 520, z: 1.05}];
  const rIn = s > T('r101') - 0.4 && s < T('f113');
  return <AbsoluteFill style={{background: '#2a1a10'}}>
    <Cam keys={hold(cam)}>
      <div style={{filter: 'sepia(0.35) saturate(1.1)'}}><Diner /></div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="j1" x={700} y={600} R={84} L={CEO_YOUNG} clipY={760} poses={[{t: 0, p: 'present'}, {t: T('f110', 0.5), p: 'point'}, {t: T('f111'), p: 'holdCup'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f110'), e: 'focused'}, {t: T('f113'), e: 'smirk'}]} />
        <Who id="c1" x={960} y={590} R={80} L={FOUNDER_B} clipY={760} poses={[{t: 0, p: 'think'}, {t: T('f110', 0.6), p: 'holdCup'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f113'), e: 'laugh'}]} />
        <Who id="p1" x={1210} y={600} R={82} L={FOUNDER_C} clipY={760} poses={[{t: 0, p: 'holdCup'}, {t: T('f110', 0.7), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f113'), e: 'laugh'}]} />
        <rect x={560} y={760} width={800} height={60} rx={10} fill="#e8e0d0" stroke={INK} strokeWidth={6} />
        {napkin && <g transform="translate(960 740) rotate(-4)"><rect x={-120} y={-34} width={240} height={50} fill="#fff" stroke={INK} strokeWidth={4} /><path d="M-90,-6 l40,-18 l40,10 l40,-20 l40,14" stroke="#3f8cff" strokeWidth={4} fill="none" /><text x={80} y={2} fontFamily="Kalam" fontSize={20} fill={RED}>3D!</text></g>}
        <Who id="f3" who="finn" x={250} y={630} R={80} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f111'), p: 'point'}, {t: T('f112'), p: 'shrug'}, {t: T('f113'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f111'), e: 'happy'}, {t: T('f112'), e: 'smirk'}, {t: T('f113'), e: 'happy'}]} />
        {rIn && <g transform={`translate(${interpolate(prog(s, T('r101') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="r1" who="ruth" x={1640} y={630} R={84} L={RUTH} clipY={1080} poses={[{t: 0, p: 'holdCup'}, {t: T('r101', 0.6), p: 'shrug'}, {t: T('r102'), p: 'armsUp'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('r101', 0.6), e: 'worried'}, {t: T('r102'), e: 'laugh'}]}
          prop={<g stroke={INK} strokeWidth={4}><path d="M-22,-30 L22,-30 L18,10 L-18,10Z" fill="#fff" /></g>} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={1} year="1993" title="THE DINER BOOTH" color={GOLD} />
    {s > T('f110') && s < T('f111') && <>{[['JENSEN HUANG', 700], ['CHRIS MALACHOWSKY', 960], ['CURTIS PRIEM', 1210]].map(([n, x], i) => <div key={n} style={{position: 'absolute', left: (x as number) - 120, top: 290 - (i % 2) * 70, width: 240, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 22, color: '#fff', background: 'rgba(10,10,14,0.8)', borderRadius: 10, padding: '6px 0', opacity: prog(s, T('f110') + 0.2 + i * 0.5, 0.3)}}>{n}</div>)}</>}
    {s > T('f111') && s < T('r101') && <Tag x={1100} y={150} text="TEEN JOB: DENNY'S 🍽️" sub="DISHES → FOUNDER" t={T('f111') + 0.3} cps={24} color={GOLD} size={40} />}
    {s > T('f113') && <Card x={1180} y={130} w={620} t={T('f113') + 0.2} title='"INVIDIA" = ENVY (LATIN)' color={G} size={44}><div>name idea: make everyone</div><div>jealous of the graphics 😏</div></Card>}
  </AbsoluteFill>;
};

// ================= CH2 – 1995 NV1 flop + Sega =================
export const FlopScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f114'); const gt = useTalk('gigi'); const sega = s > T('f115');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f115'), x: 1100, y: 520, z: 1.1}, {t: T('g102'), x: 1300, y: 520, z: 1.2}, {t: T('f116'), x: 800, y: 540, z: 1.15}, {t: T('r1x1'), x: 1200, y: 520, z: 1.2}];
  return <AbsoluteFill style={{background: '#10101a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#2a2a4a 0%, #1a1a30 70%, #0c0c18 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><g transform="translate(960 160)"><rect x={-420} y={-60} width={840} height={110} rx={14} fill="#3a3a6a" stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={50} fill="#fff">TECH EXPO 1995</text></g>
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={-200 + i * 200} cy={300} r={60} fill="#fff6b0" opacity={0.08} />)}</svg></Depth>
      <Floor y={820} c="#2a2a40" top="#3a3a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(760 720)" stroke={INK} strokeWidth={6}><rect x={-160} y={-120} width={320} height={220} rx={10} fill="#4a4a6a" /><text y={-140} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke="none">NV1 (1995)</text>
          <g transform="translate(0 -10)"><Chip w={120} color="#9a9aaa" label="NV1" crack={prog(s, W('f114', 'nobody'), 0.6)} /></g>
          {s > W('f114', 'nobody') && Array.from({length: 3}, (_, i) => <text key={i} x={-100 + i * 100} y={-40 - ((s * 40 + i * 30) % 120)} fontSize={36} stroke="none" opacity={0.7}>🦗</text>)}</g>
        {sega && <g transform={`translate(1400 640) scale(${prog(s, T('f115'), 0.4, Easing.out(Easing.back(1.5)))})`} stroke={INK} strokeWidth={6}><rect x={-160} y={-80} width={320} height={160} rx={20} fill="#2a3a8a" /><rect x={-120} y={-40} width={240} height={60} rx={10} fill="#1a1a2a" /><circle cx={-90} cy={50} r={14} fill={RED} /><circle cx={90} cy={50} r={14} fill={GOLD} />
          <text y={-100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#fff" stroke="none">GAME CONSOLE DEAL</text>
          {s > W('f115', 'falls') && s < T('g102') && <path d="M-180,-100 L180,100 M180,-100 L-180,100" stroke={RED} strokeWidth={20} />}</g>}
        {s > T('g102') - 0.4 && <g transform={`scale(${prog(s, T('g102') - 0.4, 0.4, Easing.out(Easing.back(1.5)))})`} style={{transformOrigin: '1100px 520px'}}><Gigi x={1100} y={480} s={0.55} talk={gt} /></g>}
        <Who id="f4" who="finn" x={330} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: W('f114', 'nobody'), p: 'facepalm'}, {t: T('f115'), p: 'point'}, {t: T('f116'), p: 'present'}, {t: T('r1x1'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: W('f114', 'nobody'), e: 'worried'}, {t: T('f116'), e: 'happy'}]} />
        {s > T('r1x1') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('r1x1') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="r2" who="ruth" x={1650} y={630} R={84} L={RUTH} clipY={1080} poses={[{t: 0, p: 'point'}, {t: T('r1x1', 0.6), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r1x1', 0.6), e: 'happy'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={2} year="1995" title="THE FIRST CHIP FLOPS" color={RED} />
    <BigNum x={960} y={150} t={W('g102', 'five million')} t2={T('f116')} n={<Money from={0} to={5} t={W('g102', 'five million')} d={0.6} unit="M" />} sub="Sega invested anyway" color={G} />
    {s > T('f116') && s < T('r1x1') && <Card x={1000} y={150} w={800} t={T('f116') + 0.2} title="LESSON 1 💡" color={GOLD} size={44}><div>admit mistakes fast</div><div style={{fontSize: 36, opacity: 0.85}}>honesty kept the money coming</div></Card>}
  </AbsoluteFill>;
};

// ================= CH3 – 1997 one month of payroll =================
export const PayrollScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f117'); const gt = useTalk('gigi'); const saved = s > W('g103', 'worked');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f118'), x: 1150, y: 480, z: 1.25}, {t: T('g103'), x: 960, y: 540, z: 1.0}, {t: T('t104'), x: 760, y: 540, z: 1.15}, {t: T('f119'), x: 960, y: 540, z: 1.0}];
  const days = Math.max(1, 30 - Math.floor(prog(s, T('f118'), 3) * 29));
  return <AbsoluteFill style={{background: '#0a0c10'}}>
    <Cam keys={hold(cam)} shake={[{t: W('g103', 'worked'), amp: 6}]}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: saved ? 'radial-gradient(ellipse at 60% 40%, #1d4a2a 0%, #0a1a10 70%)' : 'radial-gradient(ellipse at 60% 40%, #3a1a1a 0%, #140808 70%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 6}, (_, i) => <rect key={i} x={-200 + i * 420} y={200} width={340} height={420} fill="#1a1a22" stroke="#2a2a36" strokeWidth={6} />)}</svg></Depth>
      <Floor y={820} c="#1a1a24" top="#2a2a38" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1250 420)" stroke={INK} strokeWidth={6}><rect x={-200} y={-200} width={400} height={360} rx={18} fill="#f7f3ea" /><rect x={-200} y={-200} width={400} height={90} rx={18} fill={saved ? G : RED} />
          <text y={-140} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#fff" stroke="none">PAYROLL LEFT</text>
          <text y={70} textAnchor="middle" fontFamily="Anton, Impact" fontSize={180} fill={saved ? '#1a5a2a' : INK} stroke="none">{saved ? '✓' : days}</text><text y={140} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK} stroke="none">{saved ? 'SAVED' : 'DAYS'}</text></g>
        {s > T('g103') - 0.3 && <g transform={`scale(${prog(s, T('g103') - 0.3, 0.4, Easing.out(Easing.back(1.5)))})`} style={{transformOrigin: '1640px 700px'}}><Gigi x={1640} y={640} s={0.45} talk={gt} /></g>}
        {saved && <g transform="translate(860 720)"><Chip w={130} color={G} label="RIVA" /><Sparkle x={0} y={-90} t={W('g103', 'worked')} size={60} color={G} /></g>}
        <Who id="f5" who="finn" x={380} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f118'), p: 'headGrab'}, {t: T('g103'), p: 'idle'}, {t: W('g103', 'worked'), p: 'armsUp'}, {t: T('t104'), p: 'facepalm'}, {t: T('f119'), p: 'present'}]} exprs={[{t: 0, e: 'worried'}, {t: T('f118'), e: 'shock'}, {t: W('g103', 'worked'), e: 'laugh'}, {t: T('f119'), e: 'focused'}]} sweat={s > T('f118') && s < W('g103', 'worked')} />
        {s > T('t104') - 0.4 && s < T('f119') && <g transform={`translate(${interpolate(prog(s, T('t104') - 0.4, 0.35), [0, 1], [-400, 0])} 0)`}><Who id="t3" who="tyler" x={700} y={620} R={80} L={TYLER} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('r103'), e: 'sad'}]} /></g>}
        {s > T('r103') - 0.4 && s < T('f119') && <g transform={`translate(${interpolate(prog(s, T('r103') - 0.4, 0.35), [0, 1], [500, 0])} 0)`}><Who id="r3" who="ruth" x={1000} y={630} R={80} L={RUTH} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={3} year="1997" title="30 DAYS TO LIVE" color={RED} />
    {saved && s < T('t104') && <BigNum x={600} y={130} t={W('g103', 'million')} t2={T('t104')} n="1,000,000+" sub="RIVA 128 sold in 4 months" color={G} size={130} />}
    {s > T('f119') && <Card x={980} y={110} w={820} t={T('f119') + 0.2} title="THE MINDSET 🧠" color={GOLD} size={44}><div>"act like we're ~30 days</div><div>from going out of business"</div></Card>}
  </AbsoluteFill>;
};

// ================= CH4 – 1999 IPO, first GPU, Xbox, 3dfx =================
export const IpoScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f120'); const gt = useTalk('gigi'); const bell = s > t0 && s < T('f121');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 520, z: 1.0}, {t: T('f121'), x: 1150, y: 520, z: 1.15}, {t: T('g104'), x: 1350, y: 500, z: 1.25}, {t: T('f122'), x: 960, y: 540, z: 1.0}, {t: T('t105'), x: 760, y: 540, z: 1.2}, {t: T('f122b'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0a0a14'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#1a2a5a 0%, #0e1838 60%, #060a1a 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 7}, (_, i) => <rect key={i} x={-200 + i * 360} y={120} width={80} height={600} fill="#c9c2b2" stroke={INK} strokeWidth={5} />)}
        <path d="M-300,120 L2220,120 L2220,40 L960,-60 L-300,40Z" fill="#e8e0d0" stroke={INK} strokeWidth={6} /><text x={960} y={100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={INK}>STOCK MARKET · JAN 22, 1999</text></svg></Depth>
      <Floor y={820} c="#2a2a40" top="#4a4a6a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {bell && <g transform={`translate(1200 400) rotate(${Math.sin(s * 18) * 14})`} stroke={INK} strokeWidth={6}><path d="M-80,60 Q-80,-60 0,-70 Q80,-60 80,60Z" fill={GOLD} /><circle cy={74} r={16} fill={GOLD} />{[0, 1, 2].map((i) => <path key={i} d={`M${100 + i * 26},${-20 + i * 10} l30,-10`} strokeWidth={5} />)}</g>}
        {s > T('f121') && s < T('f122') && <g transform="translate(1250 560)"><g transform={`scale(${prog(s, T('f121'), 0.4, Easing.out(Easing.back(1.5)))})`}><rect x={-260} y={-120} width={520} height={200} rx={14} fill="#1a2a1a" stroke={INK} strokeWidth={6} /><rect x={-230} y={-90} width={180} height={140} rx={8} fill={G} stroke={INK} strokeWidth={5} /><text x={70} y={-10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">GeForce 256</text><text x={70} y={40} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill={G}>"first GPU"</text></g></g>}
        {s > T('g104') - 0.3 && s < T('f122') && <Gigi x={1640} y={480} s={0.42} talk={gt} />}
        {s > T('f122') && <g transform={`translate(1250 620) scale(${prog(s, T('f122'), 0.4, Easing.out(Easing.back(1.5)))})`} stroke={INK} strokeWidth={6}><rect x={-200} y={-90} width={400} height={170} rx={30} fill="#2a2a2e" /><circle r={56} fill={G} style={{filter: `drop-shadow(0 0 20px ${G})`}} /><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="#fff" strokeWidth={14} /><text y={-110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke="none">FIRST XBOX (2001) · NVIDIA INSIDE</text></g>}
        <Who id="f6" who="finn" x={380} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f121'), p: 'present'}, {t: T('f122'), p: 'point'}, {t: T('t105'), p: 'idle'}, {t: T('f122b'), p: 'present'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f121'), e: 'happy'}, {t: T('f122b'), e: 'focused'}]} />
        {s > T('t105') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('t105') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t4" who="tyler" x={720} y={620} R={80} L={TYLER} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f122b'), p: 'think'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f122b'), e: 'focused'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={4} year="1999" title="GOING PUBLIC" color="#3fd0ff" />
    <BigNum x={1250} y={640} t={W('f120', 'twelve')} t2={T('f121')} n="$12" sub="per share at the IPO" color={G} size={140} />
    {s > T('f122b') && <Card x={980} y={130} w={820} t={T('f122b') + 0.2} title="2000: BOUGHT RIVAL 3dfx's ASSETS" color={GOLD} size={42}><div>the underdog became the boss 👑</div></Card>}
  </AbsoluteFill>;
};

// ================= CH5 – 2006 CUDA lab =================
export const CudaScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f123'); const gt = useTalk('gigi');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('g105'), x: 1250, y: 520, z: 1.2}, {t: T('f125'), x: 960, y: 540, z: 1.0}, {t: T('r104'), x: 1250, y: 520, z: 1.2}, {t: T('f126'), x: 960, y: 540, z: 1.0}];
  const icons = ['🌦️ weather', '💊 medicine', '🪐 physics', '🧬 DNA'];
  return <AbsoluteFill style={{background: '#06101a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#e8f2f8 0%, #c8d8e4 70%, #a8bccc 100%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${-200 + i * 500} 140)`} stroke={INK} strokeWidth={5}><rect width={400} height={260} rx={10} fill="#0e1a24" />{Array.from({length: 7}, (_, j) => <rect key={j} x={20} y={20 + j * 32} width={80 + ((i * 41 + j * 67) % 260)} height={14} fill={G} opacity={0.5} strokeWidth={0} />)}</g>)}
        <text x={960} y={100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#2a3a4a">RESEARCH LAB · 2006</text></svg></Depth>
      <Floor y={820} c="#9aaab8" top="#c8d8e4" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1000 640)"><Chip w={150} color={G} label="CUDA" /></g>
        {s > T('f124') && icons.map((x, i) => { const p = prog(s, T('f124') + 0.6 + i * 0.5, 0.5, Easing.out(Easing.back(1.4))); const a = -2.2 + i * 0.9; return <g key={x} transform={`translate(${1000 + Math.cos(a) * 300 * p} ${640 + Math.sin(a) * 220 * p})`} opacity={p}><rect x={-110} y={-34} width={220} height={60} rx={30} fill="#fff" stroke={INK} strokeWidth={4} /><text y={8} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill={INK}>{x}</text></g>; })}
        {s > T('g105') - 0.3 && s < T('f125') && <Gigi x={1600} y={560} s={0.45} talk={gt} />}
        <Who id="f7" who="finn" x={380} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f124'), p: 'point'}, {t: T('g105'), p: 'idle'}, {t: T('f125'), p: 'shrug'}, {t: T('f126'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f124'), e: 'happy'}, {t: T('f125'), e: 'worried'}, {t: T('f126'), e: 'laugh'}]} />
        {s > T('r104') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('r104') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="r4" who="ruth" x={1600} y={620} R={86} L={RUTH} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f126'), p: 'armsUp'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f126'), e: 'laugh'}]}
          prop={<g stroke={INK} strokeWidth={4}><rect x={-34} y={-30} width={68} height={44} rx={16} fill="#e0b070" /></g>} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={5} year="2006" title="THE WEIRD BET: CUDA" color={G} />
    {s > T('f125') && s < T('r104') && <Card x={980} y={130} w={820} t={T('f125') + 0.2} title="WALL STREET: 🙄" color={RED} size={44}><div>"expensive" · "nobody uses it"</div></Card>}
  </AbsoluteFill>;
};
export {Calendar, Glow, Slam, C, CEO, T2};
