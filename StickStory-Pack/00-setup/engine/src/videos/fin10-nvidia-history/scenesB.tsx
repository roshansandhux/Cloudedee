// fin10 scenes B: 2012 AlexNet (Toronto lab), 2018 crypto crash (mining room + chart), 2022 the Arm deal dies (Swipe), 2022–25 the rocket
// (market-cap milestones), 2025 DeepSeek day (red trading floor), 2026 now (CEO caricature + Senate), lessons (Ruth's kitchen), outro.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Sparkle, Tag} from '../../styles/stickstory/fx';
import {Chip, DataCenter, Glow, Label, LineDraw, Money, Slam, Ticker} from '../ai-trillion-day/kit';
import {Gigi, JacketChair, Swipe} from '../fin08-nvidia/kit';
import {BigNum, Card, CEO, ChapterCard, FINN, Floor, G, GOLD, hold, INK, Moth, RED, RUTH, T, TYLER, useTalk, W, Who} from './kit';

// ================= CH6 – 2012 AlexNet =================
export const AlexScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f127'); const gt = useTalk('gigi'); const pics = ['🐱', '🐶', '🚗', '🍕', '🦒', '✈️'];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('g106'), x: 1250, y: 520, z: 1.2}, {t: T('f129'), x: 960, y: 540, z: 1.0}, {t: T('t1x2'), x: 760, y: 540, z: 1.2}, {t: T('f129b'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#08060e'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 50% 30%, #2a1a4a 0%, #120a22 65%, #06040c 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><text x={960} y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#cfc2ff">UNIVERSITY LAB · TORONTO · 2012</text>
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${-200 + i * 180},${200 + (i % 3) * 50} L${-40 + i * 180},${330 - (i % 2) * 60}`} stroke="#8a6aff" strokeWidth={3} opacity={0.4} />)}
        {Array.from({length: 22}, (_, i) => <circle key={i} cx={-200 + (i % 11) * 230} cy={200 + Math.floor(i / 11) * 130} r={16} fill="#b8a6ff" opacity={0.3 + 0.4 * Math.abs(Math.sin(s * 3 + i))} />)}</svg></Depth>
      <Floor y={820} c="#1a1430" top="#2a2248" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(980 700)" stroke={INK} strokeWidth={6}><rect x={-260} y={-60} width={520} height={130} rx={14} fill="#2a2a36" />{[-120, 120].map((x) => <g key={x} transform={`translate(${x} 4)`}><rect x={-100} y={-44} width={200} height={90} rx={10} fill="#141418" /><circle r={30} fill="#333" /><g transform={`rotate(${s * 700})`}><path d="M0,-26 L6,0 L0,26 L-6,0Z M-26,0 L0,6 L26,0 L0,-6Z" fill="#8a8a9a" strokeWidth={0} /></g></g>)}
          <text y={-80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke="none">2 GAMING GPUs + CUDA</text></g>
        {s > T('f128') && pics.map((p, i) => { const on = s > T('f128') + 0.6 + i * 0.35; return <g key={i} transform={`translate(${720 + i * 105} 470)`} opacity={on ? 1 : 0.2}><rect x={-44} y={-44} width={88} height={88} rx={10} fill="#fff" stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" fontSize={56}>{p}</text>{on && <text x={30} y={-30} fontSize={30} fill={G}>✓</text>}</g>; })}
        {s > T('g106') - 0.3 && s < T('f129') && <Gigi x={1620} y={560} s={0.45} talk={gt} />}
        <Who id="f8" who="finn" x={360} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f128'), p: 'point'}, {t: T('g106'), p: 'idle'}, {t: T('f129'), p: 'armsUp'}, {t: T('t1x2'), p: 'idle'}, {t: T('f129b'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f128'), e: 'happy'}, {t: T('f129'), e: 'laugh'}, {t: T('f129b'), e: 'happy'}]} />
        {s > T('t1x2') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('t1x2') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t5" who="tyler" x={680} y={620} R={80} L={TYLER} clipY={1080} poses={[{t: 0, p: 'think'}]} exprs={[{t: 0, e: 'shock'}, {t: T('f129b'), e: 'happy'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={6} year="2012" title="THE SPARK: ALEXNET" color="#b8a6ff" />
    {s > T('f129') && s < T('t1x2') && <Slam x={1250} y={260} t={W('f129', 'married')} text="💍 AI + NVIDIA" size={90} color="#ff7ad9" />}
  </AbsoluteFill>;
};

// ================= CH7 – 2018 crypto crash =================
export const CryptoScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f130'); const crash = W('f132', 'fell');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t106'), x: 760, y: 540, z: 1.2}, {t: T('f133'), x: 960, y: 540, z: 1.0}, {t: T('r105'), x: 1250, y: 520, z: 1.2}];
  const fifty = s >= T('f133');
  return <AbsoluteFill style={{background: '#0c0604'}}>
    <Cam keys={hold(cam)} shake={[{t: crash, amp: 12}]}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: s > crash ? 'radial-gradient(ellipse at 50% 40%, #4a1210 0%, #1a0604 70%)' : 'radial-gradient(ellipse at 50% 40%, #3a2a0a 0%, #140c04 70%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(${-200 + i * 230} 160)`} stroke={INK} strokeWidth={4}><rect width={200} height={420} fill="#1a1a1e" />{Array.from({length: 6}, (_, j) => <rect key={j} x={14} y={14 + j * 68} width={172} height={54} rx={6} fill="#2a2a30" />)}{Array.from({length: 6}, (_, j) => <circle key={j} cx={170} cy={40 + j * 68} r={6} fill={s > crash ? '#444' : GOLD} strokeWidth={0} />)}</g>)}
        <text x={960} y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={GOLD}>CRYPTO MINING FARM · 2017</text></svg></Depth>
      <Floor y={820} c="#2a1a10" top="#4a3018" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!fifty && <g transform="translate(1000 250)"><rect x={-20} y={-20} width={880} height={420} rx={16} fill="#0a0c12" stroke={INK} strokeWidth={8} /><text x={20} y={30} fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#dfe6f5">NVDA 2017 → 2018</text>
          <LineDraw pts={[[20, 360], [150, 300], [280, 220], [400, 120], [480, 80], [560, 200], [640, 290], [720, 320], [840, 330]]} t={T('f131')} d={3.2} color={s > crash ? RED : G} w={10} fillTo={400} />
          {s > crash && <text x={600} y={150} fontFamily="Anton, Impact" fontSize={110} fill={RED} stroke="#000" strokeWidth={4} paintOrder="stroke">−50%</text>}</g>}
        {fifty && <g transform="translate(1250 420)">{[['$100', 1, G], ['−50%', 0.5, RED], ['+100% needed', 1, GOLD]].map(([l, h, c], i) => { const p = prog(s, T('f133') + 0.4 + i * 1.1, 0.6); return <g key={i} transform={`translate(${(i - 1) * 230} 0)`}><rect x={-80} y={240 - 320 * (h as number) * p} width={160} height={320 * (h as number) * p} rx={10} fill={c as string} stroke={INK} strokeWidth={6} /><text y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">{l}</text></g>; })}</g>}
        <Who id="f9" who="finn" x={380} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f131'), p: 'point'}, {t: crash, p: 'headGrab'}, {t: T('t106'), p: 'idle'}, {t: T('f133'), p: 'present'}, {t: T('r105'), p: 'idle'}]} exprs={[{t: 0, e: 'happy'}, {t: crash, e: 'shock'}, {t: T('f133'), e: 'focused'}]} sweat={s > crash && s < T('f133')} />
        {s > T('t106') - 0.4 && s < T('r105') && <g transform={`translate(${interpolate(prog(s, T('t106') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t6" who="tyler" x={700} y={620} R={80} L={TYLER} clipY={1080} poses={[{t: 0, p: 'headGrab'}]} exprs={[{t: 0, e: 'shock'}]} /></g>}
        {s > T('r105') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('r105') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="r5" who="ruth" x={1640} y={620} R={86} L={RUTH} clipY={1080} poses={[{t: 0, p: 'point'}, {t: T('r105', 0.6), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r105', 0.6), e: 'angry'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={7} year="2018" title="THE CRYPTO CRASH" color={RED} />
    {s > T('r105') && <Card x={600} y={110} w={800} t={T('r105') + 0.2} title="RUTH'S RULE 👵" color={GOLD} size={44}><div>🚫 no panic selling</div><div>🚫 no borrowed money</div></Card>}
  </AbsoluteFill>;
};

// ================= CH8 – 2022 the Arm deal dies =================
export const ArmScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f134'); const gt = useTalk('gigi'); const sw = useTalk('swipe'); const rip = W('f135', 'cancelled');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('g107'), x: 1250, y: 520, z: 1.15}, {t: T('s101'), x: 1300, y: 480, z: 1.2}, {t: T('f136'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0a0a10'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#3a3a4a 0%, #22222e 70%, #12121a 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${-100 + i * 280} 200)`}><circle r={60} fill="#5a5a6a" /><text y={12} textAnchor="middle" fontSize={50}>{['🇺🇸', '🇬🇧', '🇪🇺', '🇨🇳', '🇯🇵', '🇰🇷', '🇺🇸', '🇬🇧'][i]}</text></g>)}
        <text x={960} y={90} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#cfd8e8">REGULATORS WORLDWIDE 🧐</text></svg></Depth>
      <Floor y={820} c="#2a2a36" top="#4a4a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1000 560)">{[-1, 1].map((sd) => { const off = s > rip ? prog(s, rip, 0.6) * 90 * sd : 0; return <g key={sd} transform={`translate(${off} ${s > rip ? prog(s, rip, 0.6) * 40 : 0}) rotate(${s > rip ? sd * 8 * prog(s, rip, 0.6) : 0})`}><clipPath id={`c${sd}`}><path d={sd < 0 ? 'M-300,-260 L10,-260 L-20,-80 L20,40 L-10,260 L-300,260Z' : 'M10,-260 L300,-260 L300,260 L-10,260 L20,40 L-20,-80Z'} /></clipPath>
          <g clipPath={`url(#c${sd})`} stroke={INK} strokeWidth={6}><rect x={-240} y={-240} width={480} height={480} fill="#fffdf4" /><text y={-160} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={INK} stroke="none">DEAL: NVIDIA + ARM</text><text y={-60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={G} stroke="none">$40B</text>
            {[0, 1, 2].map((i) => <rect key={i} x={-180} y={20 + i * 50} width={360 - i * 80} height={18} rx={6} fill="#c9ccd6" strokeWidth={0} />)}</g></g>; })}
          {s > rip && <text y={0} textAnchor="middle" fontFamily="Anton, Impact" fontSize={130} fill={RED} stroke="#000" strokeWidth={5} paintOrder="stroke" transform="rotate(-12)" opacity={prog(s, rip + 0.3, 0.3)}>CANCELLED</text>}</g>
        {s > T('g107') - 0.3 && s < T('s101') && <Gigi x={1620} y={560} s={0.42} talk={gt} mood="sad" />}
        {s > T('s101') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('s101') - 0.4, 0.35), [0, 1], [500, 0])} 0)`}><Swipe x={1600} y={500} s={0.62} talk={sw} mood={s > T('f136') && s < T('s102') ? 'shock' : 'sly'} /></g>}
        <Who id="f10" who="finn" x={380} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f135'), p: 'shrug'}, {t: rip, p: 'facepalm'}, {t: T('s101'), p: 'idle'}, {t: T('f136'), p: 'point'}, {t: T('s102'), p: 'facepalm'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f135'), e: 'worried'}, {t: T('f136'), e: 'angry'}, {t: T('s102'), e: 'smirk'}]} />
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={8} year="2022" title="THE DEAL THAT DIED" color="#9aa7b8" />
    <BigNum x={960} y={100} t={W('g107', 'one point')} t2={T('s101')} n={<Money from={0} to={1.25} t={W('g107', 'one point')} d={0.7} dec={2} unit="B" />} sub="prepayment lost (SEC filing, Feb 8 2022)" color={RED} size={140} />
  </AbsoluteFill>;
};

// ================= CH9 – the rocket (2022–2025) =================
const MILES: [string, string, number][] = [['f139', '2023', 1], ['f139', 'JUN 2024', 3], ['f140', 'JUL 9, 2025', 4], ['f140', 'OCT 29, 2025', 5]];
export const RocketScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f137'); const gt = useTalk('gigi'); const climb = prog(s, T('f139'), (T('t107') - T('f139')), Easing.inOut(Easing.quad));
  const at = [T('f139'), W('f139', 'three trillion'), T('f140'), W('f140', 'october')];
  const cap = s < at[0] ? 0.4 : s < at[1] ? 1 : s < at[2] ? 3 : s < at[3] ? 4 : 5;
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('g1x1'), x: 1300, y: 520, z: 1.2}, {t: T('f138'), x: 960, y: 540, z: 1.0}, {t: T('g108'), x: 1300, y: 520, z: 1.2}, {t: T('f139'), x: 960, y: 540, z: 1.0}, {t: T('t107'), x: 760, y: 540, z: 1.2}, {t: T('f141'), x: 960, y: 540, z: 1.0}, {t: T('r1x2'), x: 1250, y: 520, z: 1.2}];
  const rocket = s >= T('f139') && s < T('f141');
  return <AbsoluteFill style={{background: '#020410'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: `linear-gradient(#020414 0%, #0a1a4a ${60 - climb * 40}%, #1a3a8a 100%)`}} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Particles w={1920} h={1080} n={80} color="rgba(255,255,255,0.7)" seed="rk" rise={rocket ? 300 : 10} size={2} /></svg>
      {!rocket && <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f139') && <g transform="translate(1200 800)">{[-300, 0, 300].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><DataCenter w={260} glow={G} /></g>)}</g>}
        {s >= T('f137') && s < T('f137b') && <g transform="translate(1200 330)"><rect x={-260} y={-70} width={520} height={140} rx={24} fill="#fff" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={INK}>💬 ChatGPT · Nov 2022</text></g>}
        {s > T('g1x1') - 0.3 && s < T('f139') && <Gigi x={1620} y={420} s={0.42} talk={gt} />}
        {s >= T('f141') && <g transform="translate(1200 600)">{Array.from({length: 10}, (_, i) => { const p = prog(s, W('f141', 'ten for one') + i * 0.08, 0.3); return <path key={i} d={`M0,0 L${Math.cos(i * 0.628) * 220},${Math.sin(i * 0.628) * 220} A220,220 0 0 1 ${Math.cos((i + 1) * 0.628) * 220},${Math.sin((i + 1) * 0.628) * 220}Z`} fill="#ffb84a" stroke={INK} strokeWidth={5} transform={`translate(${Math.cos((i + 0.5) * 0.628) * 30 * p} ${Math.sin((i + 0.5) * 0.628) * 30 * p})`} />; })}<text y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">10-FOR-1 SPLIT · JUNE 2024 🍕</text></g>}
      </svg>}
      {rocket && <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform={`translate(1000 ${900 - climb * 560}) rotate(${Math.sin(s * 9) * 2})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
          <path d="M-60,120 Q-90,170 -40,200 L40,200 Q90,170 60,120Z" fill="#ff9a3c" />{[0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 30},200 L${-30 + i * 30 + Math.sin(s * 30 + i) * 8},${280 + Math.abs(Math.sin(s * 25 + i)) * 60}`} stroke={GOLD} strokeWidth={22} strokeLinecap="round" opacity={0.85} />)}
          <path d="M0,-200 Q90,-80 70,140 L-70,140 Q-90,-80 0,-200Z" fill="#eef2f7" /><circle cy={-50} r={40} fill="#1a1d24" /><text y={-38} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={G} stroke="none">NV</text>
          <path d="M-70,60 L-130,150 L-70,130Z M70,60 L130,150 L70,130Z" fill={G} /></g>
        {MILES.map(([, lab, v], i) => s > at[i] && <g key={i} transform={`translate(1580 ${900 - i * 150})`} opacity={prog(s, at[i], 0.3)}><rect x={-200} y={-50} width={400} height={100} rx={16} fill="rgba(10,12,18,0.9)" stroke={v >= 4 ? GOLD : G} strokeWidth={5} /><text y={-8} textAnchor="middle" fontFamily="Anton, Impact" fontSize={50} fill={v >= 4 ? GOLD : G}>${v} TRILLION</text><text y={34} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#fff">{lab}{v >= 4 ? ' · FIRST EVER' : ''}</text></g>)}
      </svg>}
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="f11" who="finn" x={300} y={620} R={86} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f137b'), p: 'think'}, {t: T('f138'), p: 'point'}, {t: T('f139'), p: 'armsUp'}, {t: T('t107'), p: 'idle'}, {t: T('f141'), p: 'present'}, {t: T('f141b'), p: 'point'}, {t: T('r1x2'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f139'), e: 'laugh'}, {t: T('f141'), e: 'happy'}, {t: T('f141b'), e: 'focused'}]} />
        {s > T('t107') - 0.4 && s < T('f141') && <g transform={`translate(${interpolate(prog(s, T('t107') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t7" who="tyler" x={560} y={630} R={78} L={TYLER} clipY={1080} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></g>}
        {s > T('r1x2') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('r1x2') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="r6" who="ruth" x={1650} y={620} R={86} L={RUTH} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'shock'}, {t: T('r1x2', 0.5), e: 'laugh'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={9} year="2022 → 2025" title="THE ROCKET 🚀" color={G} />
    {rocket && <div style={{position: 'absolute', left: 1350, top: 90, width: 460, textAlign: 'center', fontFamily: 'Anton, Impact, sans-serif', fontSize: 110, color: cap >= 4 ? GOLD : G, WebkitTextStroke: '6px #000', paintOrder: 'stroke fill'}}>${cap}T<div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 32, color: '#fff', WebkitTextStroke: '0px'}}>company value</div></div>}
    {s > T('f141b') && s < T('r1x2') && <Card x={900} y={130} w={900} t={T('f141b') + 0.2} title="3 MONTHS OF REVENUE (Q3)" color={G} size={46}><div>💰 $115.8 BILLION total</div><div>🏢 $107.6B from data centers</div></Card>}
  </AbsoluteFill>;
};

// ================= CH10 – Jan 27 2025 DeepSeek day =================
export const DeepSeekScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f142'); const hit = W('f144', 'drops');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f144'), x: 1100, y: 500, z: 1.15}, {t: T('t108'), x: 760, y: 540, z: 1.2}, {t: T('f145'), x: 960, y: 540, z: 1.0}, {t: T('r1x3'), x: 1250, y: 520, z: 1.2}];
  const red = s > hit && s < T('f145') ? 1 : 0;
  return <AbsoluteFill style={{background: '#0a0404'}}>
    <Cam keys={hold(cam)} shake={[{t: hit, amp: 16}]}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: red ? 'radial-gradient(ellipse at 50% 40%, #6a0a0a 0%, #200404 70%)' : 'radial-gradient(ellipse at 50% 40%, #1a2a4a 0%, #06080e 70%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-200 + i * 420} 150)`}><rect width={360} height={240} rx={10} fill="#05070c" stroke={INK} strokeWidth={6} /><LineDraw pts={[[10, 60], [100, 50], [180, 70], [220, 160], [260, 200], [350, 210]]} t={hit - 0.2 + i * 0.05} d={0.8} color={red || s > hit ? RED : G} w={6} /></g>)}</svg></Depth>
      <Floor y={820} c="#2a1010" top="#4a2020" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s > T('f143') && s < hit && <g transform="translate(1250 600)"><rect x={-300} y={-110} width={600} height={220} rx={20} fill="#fff" stroke={INK} strokeWidth={6} /><text y={-30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={INK}>🐋 DeepSeek (China)</text><text y={40} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={38} fill={RED}>"strong AI, far fewer chips"</text></g>}
        {s > T('f145') && <g transform="translate(1250 700)"><rect x={-20} y={-380} width={560} height={360} rx={14} fill="#0a0c12" stroke={INK} strokeWidth={6} transform="translate(-270 0)" /><svg x={-290} y={-380} width={560} height={360}><LineDraw pts={[[20, 120], [80, 280], [160, 230], [240, 180], [320, 150], [400, 90], [480, 60], [540, 40]]} t={T('f145') + 0.3} d={2} color={G} w={8} /></svg><text y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#fff">came back → new records in 2025</text></g>}
        <Who id="f12" who="finn" x={380} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f143'), p: 'point'}, {t: hit, p: 'recoil', stiff: 240}, {t: T('t108'), p: 'idle'}, {t: T('f145'), p: 'present'}, {t: T('r1x3'), p: 'idle'}]} exprs={[{t: 0, e: 'worried'}, {t: hit, e: 'shock'}, {t: T('f145'), e: 'focused'}]} sweat={s > hit && s < T('f145')} />
        {s > T('t108') - 0.4 && s < T('f145') && <g transform={`translate(${interpolate(prog(s, T('t108') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t8" who="tyler" x={720} y={620} R={80} L={TYLER} clipY={1080} poses={[{t: 0, p: 'headGrab'}]} exprs={[{t: 0, e: 'shock'}]} sweat /></g>}
        {s > T('r1x3') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('r1x3') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="r7" who="ruth" x={1660} y={620} R={86} L={RUTH} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></g>}
      </svg>
    </Cam>
    {red > 0 && <><div style={{position: 'absolute', left: 0, right: 0, bottom: 70}}><Ticker y={0} red={1} /></div>
      <BigNum x={1200} y={110} t={hit} t2={T('f145')} n="−17%" sub="in ONE day" color={RED} size={170} />
      {s > W('f144', 'five hundred') && <div style={{position: 'absolute', left: 820, top: 420, width: 800, textAlign: 'center', fontFamily: 'Anton, Impact, sans-serif', fontSize: 110, color: '#fff', WebkitTextStroke: '6px #000', paintOrder: 'stroke fill'}}>−<Money from={0} to={589} t={W('f144', 'five hundred')} d={0.9} unit="B" /><div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 34}}>biggest 1-day loss in US history</div></div>}</>}
    <ChapterCard t={t0 + 0.2} n={10} year="JAN 27, 2025" title="THE $589 BILLION DAY" color={RED} />
  </AbsoluteFill>;
};

// ================= CH11 – now: November 2026 =================
export const NowScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f146'); const gt = useTalk('gigi'); const ceoGone = s > T('f147') && s < W('f147', 'reinstated');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f147'), x: 1150, y: 520, z: 1.15}, {t: T('f148'), x: 960, y: 540, z: 1.0}, {t: T('g109'), x: 1250, y: 520, z: 1.2}, {t: T('f149'), x: 960, y: 540, z: 1.0}, {t: T('t1x3'), x: 760, y: 540, z: 1.2}, {t: T('t1x4'), x: 760, y: 540, z: 1.2}, {t: T('f149c'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0a0a0c'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#4a3628 0%, #2a1c14 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 9}, (_, i) => <rect key={i} x={-260 + i * 300} y={0} width={240} height={760} fill="#5a4030" stroke="#2a1a12" strokeWidth={5} />)}
        <circle cx={960} cy={220} r={110} fill="#c9a55a" stroke={INK} strokeWidth={8} /><text x={960} y={234} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill={INK}>U.S. SENATE</text></svg></Depth>
      <Floor y={820} c="#5a2a2a" top="#7a3a3a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f149') && <g transform="translate(1180 820)">{ceoGone ? <JacketChair x={0} y={0} s={0.55} label="CEO: STEPPED DOWN" /> : <Who id="ceo1" x={0} y={-210} R={86} L={CEO} clipY={0} poses={[{t: 0, p: 'idle'}, {t: T('f148'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: W('f147', 'reinstated'), e: 'smirk'}]} />}</g>}
        {s > T('g109') - 0.3 && s < T('f149') && <Gigi x={1650} y={540} s={0.42} talk={gt} />}
        {s >= T('f149') && <g transform="translate(1250 560)">{[['BUSINESS', G, 0.92], ['STOCK PRICE', RED, 0.45 + 0.4 * Math.abs(Math.sin(s * 2.2))]].map(([l, c, h], i) => <g key={i} transform={`translate(${(i - 0.5) * 300} 0)`}><rect x={-90} y={220 - 380 * (h as number)} width={180} height={380 * (h as number)} rx={12} fill={c as string} stroke={INK} strokeWidth={6} /><text y={270} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#fff">{l}</text></g>)}</g>}
        <Who id="f13" who="finn" x={380} y={610} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f147'), p: 'shrug'}, {t: T('f148'), p: 'point'}, {t: T('g109'), p: 'idle'}, {t: T('f149'), p: 'present'}, {t: T('f149b'), p: 'point'}, {t: T('t1x3'), p: 'idle'}, {t: T('f149c'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f147'), e: 'worried'}, {t: T('f149'), e: 'focused'}, {t: T('t1x3'), e: 'smirk'}, {t: T('f149c'), e: 'happy'}]} />
        {s > T('t1x3') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('t1x3') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t9" who="tyler" x={720} y={620} R={80} L={TYLER} clipY={1080} poses={[{t: 0, p: 'shrug'}, {t: T('t1x4'), p: 'facepalm'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('t1x4'), e: 'worried'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={11} year="NOV 2026" title="RIGHT NOW" color={GOLD} />
    {s > T('f146') && s < T('f147') && <BigNum x={1250} y={160} t={W('f146', 'record')} t2={T('f147')} n="$239.24" sub="record close · Oct 6, 2026" color={G} size={140} />}
    {s > T('f147') && s < T('f148') && <Card x={980} y={110} w={820} t={T('f147') + 0.3} title="NOV 12 → NOV 23" color={GOLD} size={42}><div>CEO stepped down (board: code of conduct)</div><div style={{opacity: prog(s, W('f147', 'reinstated'), 0.3)}}>→ reinstated 11 days later</div></Card>}
    {s > T('f148') && s < T('g109') && <Card x={980} y={110} w={820} t={T('f148') + 0.3} title="THIS WEEK" color="#3fd0ff" size={42}><div>🔎 independent investigation ongoing</div><div>🏛️ Thu Dec 3: Senate, chip export rules</div><div style={{color: RED}}>📉 November: about −25%</div></Card>}
    {s > T('f149b') && s < T('t1x4') && <Card x={980} y={110} w={820} t={T('f149b') + 0.2} title="COUNT THE FALLS" color={RED} size={42}><div>2018: ≈ −50%</div><div>2022: $40B deal dies</div><div>2025: −17% in a day</div><div>2026: ≈ −25% in Nov</div></Card>}
  </AbsoluteFill>;
};

// ================= CH12 – lessons (Ruth's kitchen) =================
export const LessonsScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f150'); const sw = useTalk('swipe');
  const rules: [string, string, string][] = [['r106', '① never sold in a crash? almost nobody', GOLD], ['f151', '② one stock can fall 50% → index funds', '#3fd0ff'], ['r107', '③ no money you need soon · no borrowed money', RED], ['f152', '④ time > timing', G]];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('s103'), x: 1300, y: 480, z: 1.2}, {t: T('f152'), x: 960, y: 540, z: 1.0}, {t: T('t109'), x: 960, y: 540, z: 1.0}, {t: T('f153'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#1a1410'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#f6e6c8 0%, #ecd3a8 70%, #d9b888 100%)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} stroke={INK} strokeWidth={8}><rect x={-300} y={660} width={2520} height={500} fill="#c98a4a" /><rect x={-300} y={650} width={2520} height={24} fill="#e8b878" /></svg>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="f14" who="finn" x={300} y={470} R={88} L={FINN} clipY={660} poses={[{t: 0, p: 'think'}, {t: T('r106'), p: 'idle'}, {t: T('f151'), p: 'present'}, {t: T('r107'), p: 'idle'}, {t: T('f152'), p: 'point'}, {t: T('f153'), p: 'present'}, {t: T('t110'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f151'), e: 'happy'}, {t: T('f152'), e: 'focused'}, {t: T('t110'), e: 'laugh'}]} />
        <Who id="r8" who="ruth" x={1660} y={470} R={90} L={RUTH} clipY={660} poses={[{t: 0, p: 'holdCup'}, {t: T('r106'), p: 'point'}, {t: T('f151'), p: 'holdCup'}, {t: T('r107'), p: 'point'}, {t: T('s103'), p: 'holdLook'}, {t: T('f152'), p: 'holdCup'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r106'), e: 'focused'}, {t: T('r107'), e: 'angry'}, {t: T('s103'), e: 'smirk'}]}
          prop={<g stroke={INK} strokeWidth={4}><rect x={-26} y={-30} width={52} height={60} rx={8} fill="#2f8a7a" /><path d="M26,-14 q22,0 22,16 q0,16 -22,16" fill="none" strokeWidth={6} /></g>} />
        {s > T('r107') - 0.4 && s < T('f152') && <g transform={`translate(${interpolate(prog(s, T('r107') - 0.4, 0.35), [0, 1], [500, 0])} 0)`}><Swipe x={1180} y={540} s={0.42} talk={sw} mood="shock" /></g>}
        {s > T('t109') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('t109') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t10" who="tyler" x={560} y={480} R={80} L={TYLER} clipY={660} poses={[{t: 0, p: 'shrug'}, {t: T('t110'), p: 'armsUp'}]} exprs={[{t: 0, e: 'sad'}, {t: T('f153'), e: 'focused'}, {t: T('t110'), e: 'laugh'}]} /></g>}
      </svg>
    </Cam>
    <div style={{position: 'absolute', left: 720, top: 50, width: 740, padding: '18px 30px', background: '#1f3a2a', border: '12px solid #8a5a2a', borderRadius: 10, fontFamily: S.hand, fontWeight: 700, fontSize: 31, color: '#fff', lineHeight: 1.5, boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: GOLD}}>33 YEARS OF NVIDIA → 4 LESSONS</div>
      {rules.map(([id, x, c]) => <div key={id} style={{color: c, opacity: prog(s, T(id) + 0.2, 0.3)}}>{x}</div>)}
      {s > T('f153') && <div style={{color: '#fff', opacity: prog(s, W('f153', 'start'), 0.3)}}>⏳ start small, now</div>}</div>
    <ChapterCard t={t0 + 0.2} n={12} year="1993 → 2026" title="WHAT WE LEARN" color={GOLD} />
  </AbsoluteFill>;
};

// ================= OUTRO =================
export const OutroScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f154'); const gt = useTalk('gigi'); const sub = W('f155', 'subscribe');
  const pts: [number, number][] = [[60, 560], [200, 520], [320, 600], [420, 470], [520, 360], [600, 470], [700, 300], [800, 180], [880, 330], [960, 240], [1060, 120], [1140, 220]];
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0f3a1c 0%, #030a05 75%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Particles w={1920} h={1080} n={60} color="rgba(118,255,58,0.4)" seed="o10" rise={30} />
      <g transform="translate(640 120)"><rect x={0} y={0} width={1200} height={640} rx={20} fill="rgba(5,10,8,0.8)" stroke={G} strokeWidth={5} /><LineDraw pts={pts} t={t0 + 0.2} d={3} color={G} w={10} />
        {[['1993 🍽️', 60, 560], ['1997 😰', 320, 600], ['2018 📉', 600, 470], ['2025 🚀$5T', 1060, 120], ['2026 🎢', 1140, 220]].map(([l, x, y], i) => <text key={i} x={(x as number)} y={(y as number) + 50} fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff" opacity={prog(s, t0 + 0.5 + i * 0.5, 0.3)}>{l}</text>)}</g>
      <Who id="f15" who="finn" x={330} y={620} R={96} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('g110'), p: 'idle'}, {t: T('f155'), p: 'point'}, {t: sub, p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('g110'), e: 'laugh'}, {t: T('f155'), e: 'happy'}, {t: sub, e: 'laugh'}]} />
      {s > T('g110') - 0.3 && <Gigi x={1650} y={860} s={0.4} talk={gt} />}
      {s > T('f155') && <Moth x={560} y={420} s={1.8} />}
    </svg>
    {s > sub && <div style={{position: 'absolute', left: 1240, top: 860, transform: `translate(-50%,-50%) scale(${prog(s, sub, 0.4, Easing.out(Easing.back(1.6)))})`, padding: '24px 70px', borderRadius: 24, background: s > sub + 1.4 ? '#2a2a33' : '#ff2d2d', border: '6px solid #fff', fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: '#fff'}}>{s > sub + 1.4 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>}
    {s > T('f155') + 1 && <div style={{position: 'absolute', left: 0, width: 1920, top: 1000, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 28, color: '#9fb3d9'}}>education & entertainment only · not financial advice · Finn is 14</div>}
  </AbsoluteFill>;
};
export {Chip, Glow, Label, Slam, Sparkle, Tag, Depth, clamp};
