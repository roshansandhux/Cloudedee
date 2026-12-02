// fin13 scenes A: open on the thumbnail scene (night container port, Tag slapping tariff stickers on everything), studio intro,
// ch1 what a tariff is (customs gate, Officer Carla), ch2 the journey of one toy (map + 3 options + NY Fed 90%), ch3 the washer/dryer
// mystery (appliance store), ch4 1930 (sepia harbour + boomerang retaliation). Fictional characters only, every speaker on screen,
// mouths follow the voice, no captions.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Tag} from '../../styles/stickstory/fx';
import {LineDraw} from '../ai-trillion-day/kit';
import {Appliance, BigNum, Box, CARLA, capHat, Card, ChapterCard, Crane, FINN13, Floor, G, GOLD, hold, INK, Moth, PriceTag, RED, Robot, RUTH13, Ship, Sign, Sticker, T, TagGuy, TYLER13, useTalk, W, Who} from './kit';

export const slideIn = (s: number, t: number, from: number) => interpolate(prog(s, t - 0.4, 0.4), [0, 1], [from, 0]);
const NightSky: React.FC<{c1?: string; c2?: string}> = ({c1 = '#0a1430', c2 = '#1a0a2a'}) => <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: `linear-gradient(${c1} 0%, ${c2} 70%)`}} />;
const Water: React.FC<{y: number; c?: string}> = ({y, c = '#0a2a4a'}) => { const {s} = useSec();
  return <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><rect x={-400} y={y} width={2720} height={900} fill={c} />
    {Array.from({length: 18}, (_, i) => <path key={i} d={`M${-300 + ((i * 173 + s * 40) % 2400)},${y + 30 + (i % 5) * 46} q30,-10 60,0`} stroke="#4a8ac8" strokeWidth={4} fill="none" opacity={0.5} />)}</svg>; };

// ================= OPEN – the thumbnail scene (night port) =================
export const OpenScene: React.FC = () => {
  const {s} = useSec(); const tt = useTalk('tag');
  const cam: K[] = [{t: 0, x: 960, y: 520, z: 1.0}, {t: T('x401'), x: 1200, y: 470, z: 1.18}, {t: T('f402'), x: 960, y: 540, z: 1.0}, {t: T('t401'), x: 1250, y: 540, z: 1.12}, {t: T('f403'), x: 960, y: 540, z: 1.0}, {t: T('x402'), x: 1200, y: 470, z: 1.18}];
  const tags = [[640, 360, -12], [820, 300, 8], [1500, 320, -6], [1720, 400, 12], [980, 420, -4]];
  return <AbsoluteFill style={{background: '#050a18'}}>
    <Cam keys={hold(cam)}>
      <NightSky />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 26}, (_, i) => <rect key={i} x={-300 + i * 100} y={360 - (i * 37) % 160} width={70} height={300} fill="#141c34" />)}
        {Array.from({length: 90}, (_, i) => <rect key={'w' + i} x={-290 + (i * 61) % 2500} y={380 + (i * 29) % 200} width={10} height={14} fill="#ffd86a" opacity={0.5} />)}</svg></Depth>
      <Depth d={1.15}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Crane x={260} y={620} s={0.9} /><Crane x={1700} y={620} s={0.9} c="#d84a2a" /></svg></Depth>
      <Water y={620} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Ship x={980} y={610} s={0.95} />
        {tags.map(([x, y, r], i) => <Sticker key={i} x={x} y={y} r={r} s={0.8} t={0.6 + i * 0.5} />)}
        <path d="M-300,760 L2220,760 L2220,1400 L-300,1400Z" fill="#3a3a44" stroke={INK} strokeWidth={8} /><rect x={-300} y={752} width={2520} height={20} fill="#e8c02a" stroke={INK} strokeWidth={6} />
        <TagGuy x={1240} y={410} s={0.62} talk={tt} mood={s > T('x402') ? 'happy' : 'smug'} />
        <Who id="f0" who="finn" x={330} y={650} R={88} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('x401'), p: 'idle'}, {t: T('f402'), p: 'point'}, {t: T('t401'), p: 'idle'}, {t: T('f403'), p: 'present'}, {t: T('x402'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('x401'), e: 'worried'}, {t: T('f402'), e: 'shock'}, {t: T('f403'), e: 'happy'}, {t: T('x402'), e: 'smirk'}]} />
        {s > T('t401') - 0.4 && <g transform={`translate(${slideIn(s, T('t401'), 700)} 0)`}><Who id="t0" who="tyler" x={1680} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'headGrab'}, {t: T('f403'), p: 'idle'}, {t: T('x402'), p: 'facepalm'}]} exprs={[{t: 0, e: 'worried'}, {t: T('f403'), e: 'shock'}, {t: T('x402'), e: 'sad'}]} sweat={s < T('f403') + 2} /></g>}
      </svg>
    </Cam>
    <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', opacity: interpolate(s, [0, 0.3, T('f402'), T('f402') + 0.4], [0, 1, 1, 0], clamp)}}>
      <span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 120, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill'}}>WHO </span>
      <span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 120, color: '#fff', background: RED, padding: '0 22px', borderRadius: 10, border: '6px solid #000'}}>PAYS?</span></div>
    <BigNum x={960} y={90} t={W('f402', 'two point six')} t2={T('t401')} n={<span>2.6% <span style={{color: '#fff'}}>→</span> 13%</span>} sub="average US tariff rate during 2025 (NY Fed)" color={RED} size={140} />
  </AbsoluteFill>;
};

// ================= INTRO =================
export const Intro: React.FC = () => {
  const {s} = useSec(); const agenda = s >= T('f405');
  return <AbsoluteFill style={{background: '#1a0c08'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#3a1a10 0%, #1a0c08 70%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 12}, (_, i) => <rect key={i} x={-100 + i * 180} y={0} width={90} height={1080} fill="#ff8a4a" opacity={0.06} />)}</svg>
    <div style={{position: 'absolute', left: 560, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: '0 0 20px #ff6a2a, 0 0 50px #ff6a2a'}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 960, top: 220, width: 800, height: 470, borderRadius: 20, background: '#120a08', border: `10px solid ${agenda ? GOLD : '#ff6a2a'}`}}>
      {!agenda && <svg width={780} height={450} style={{position: 'absolute'}}><rect x={260} y={250} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={390} y={180} s={2.2} /><text x={390} y={430} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={GOLD}>imports: dust</text></svg>}
      {agenda && <div style={{padding: '30px 50px', fontFamily: S.hand, fontWeight: 700, fontSize: 42, color: '#fff', lineHeight: 1.45}}>{['🏷️ what a tariff IS', '🚢 the journey of ONE toy', '🧺 the washing machine MYSTERY', '📜 the 1930 MISTAKE', '⚖️ the Supreme Court TWIST', '👛 what it means for YOU'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f405') + 0.4 + i * 0.7, 0.3)}}>{x}</div>)}</div>}
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <Who id="f1" who="finn" x={560} y={600} R={100} L={FINN13} clipY={790} poses={[{t: 0, p: 'present'}, {t: W('f404', 'not financial'), p: 'shrug'}, {t: T('f405'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: W('f404', 'not financial'), e: 'laugh'}, {t: T('f405'), e: 'focused'}]} />
      <path d="M-300,780 L2220,780 L2220,1300 L-300,1300Z" fill="#3a1a10" stroke={INK} strokeWidth={8} /><rect x={-300} y={772} width={2520} height={20} fill="#6a3a20" stroke={INK} strokeWidth={6} />
    </svg>
    {s > W('f404', 'not financial') && s < T('f405') && <Tag x={1100} y={120} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f404', 'not financial') + 0.1} cps={24} color={RED} size={44} />}
  </AbsoluteFill>;
};

// ================= CH1 – what is a tariff (customs gate) =================
export const WhatScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f406'); const maths = s >= T('f408');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('c401'), x: 1300, y: 520, z: 1.15}, {t: T('t402'), x: 760, y: 540, z: 1.12}, {t: T('f408'), x: 960, y: 540, z: 1.0}, {t: T('c402'), x: 1300, y: 520, z: 1.15}, {t: T('f409'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0c1420'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#7ab4e8 0%, #cfe4f4 60%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 9}, (_, i) => <Box key={i} x={-200 + i * 260} y={470 - (i % 3) * 80} w={240} h={80} c={['#d84a2a', '#2a7ad8', '#2aa86a', '#e8a42a'][i % 4]} />)}<Crane x={1750} y={560} s={0.7} /></svg></Depth>
      <Floor y={860} c="#5a5a64" top="#8a8a94" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1400 860)" stroke={INK} strokeWidth={8}><rect x={-230} y={-430} width={460} height={430} fill="#e8eef6" /><rect x={-260} y={-470} width={520} height={60} fill="#1f3460" /><text y={-428} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill="#fff" stroke="none">U.S. CUSTOMS</text>
          <rect x={-190} y={-380} width={380} height={200} fill="#9fd4ff" opacity={0.6} /><rect x={-230} y={-170} width={460} height={40} fill="#c9d0dc" /></g>
        <rect x={1660} y={640} width={420} height={26} fill="#e83a2a" stroke={INK} strokeWidth={6} transform={`rotate(${s > T('f409') ? -60 : 0} 1660 653)`} />
        <Who id="c1" who="carla" x={1400} y={600} R={78} L={CARLA} hat={capHat} clipY={690} poses={[{t: 0, p: 'idle'}, {t: T('c401'), p: 'present'}, {t: T('c402'), p: 'point'}, {t: T('f409'), p: 'idle'}]} exprs={[{t: 0, e: 'neutral'}, {t: T('c401'), e: 'focused'}, {t: T('c402'), e: 'smirk'}]} />
        <Who id="f2" who="finn" x={300} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f407'), p: 'point'}, {t: T('c401'), p: 'idle'}, {t: T('f408'), p: 'present'}, {t: T('f409'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f407'), e: 'smirk'}, {t: T('f408'), e: 'focused'}, {t: T('f409'), e: 'happy'}]} />
        {s > T('t402') - 0.4 && <g transform={`translate(${slideIn(s, T('t402'), -700)} 0)`}><Who id="t1" who="tyler" x={720} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f408'), p: 'idle'}, {t: T('t403'), p: 'headGrab'}, {t: T('f409'), p: 'slump'}]} exprs={[{t: 0, e: 'shock'}, {t: T('f408'), e: 'worried'}, {t: T('t403'), e: 'shock'}, {t: T('f409'), e: 'sad'}]} sweat={s > T('t403')} /></g>}
        {s > T('f408') && s < T('t403') && <g><Robot x={1000} y={780} s={0.7} /><Sticker x={1050} y={640} t={W('f408', 'twenty percent')} text="+$2" /></g>}
        {s >= T('t403') && <g transform="translate(1000 820)">{Array.from({length: 14}, (_, i) => <g key={i} transform={`translate(${(i % 7) * 36 - 108} ${-Math.floor(i / 7) * 60})`} stroke={INK} strokeWidth={4}><rect x={-16} y={-60} width={32} height={60} rx={6} fill="#3f8cff" /></g>)}</g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={1} year="TAX" title="WHAT IS A TARIFF?" color={GOLD} />
    {s > T('f406') + 2.3 && s < T('c401') && <Card x={720} y={130} w={980} t={T('f406') + 2.3} title="TARIFF =" color={GOLD} size={46}><div>a tax on IMPORTS 📦</div><div style={{fontSize: 36, color: '#cfd8e8'}}>paid at the border by the company bringing goods in</div></Card>}
    {maths && s < T('f409') && <Card x={880} y={110} w={860} t={T('f408') + 0.3} title="EXAMPLE" color={G} size={44}>
      <div>robot: $10 × 20% tariff = <b style={{color: GOLD}}>$2</b></div>{s > T('t403') && <div>5,000 robots → <b style={{color: RED}}>$10,000</b> due</div>}</Card>}
    {s > T('f409') && <Card x={760} y={130} w={980} t={T('f409') + 0.3} title="WHO PAYS IN THE END?" color={RED} size={46}><div>Tyler has 3 options… 🤔</div></Card>}
  </AbsoluteFill>;
};

// ================= CH2 – the journey of one toy (map → 3 options → NY Fed) =================
const MapPacific: React.FC<{p: number}> = ({p}) => { const {s} = useSec(); const pts: [number, number][] = [[1500, 560], [1200, 430], [800, 400], [430, 470]];
  const seg = (u: number) => { const n = pts.length - 1; const k = Math.min(n - 1, Math.floor(u * n)); const f = u * n - k; return [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f]; };
  const [sx, sy] = seg(p);
  return <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
    <defs><radialGradient id="oc13" cx="50%" cy="45%" r="70%"><stop offset="0" stopColor="#0f3a6a" /><stop offset="1" stopColor="#04122a" /></radialGradient></defs>
    <rect x={-400} y={-300} width={2720} height={1680} fill="url(#oc13)" />
    {Array.from({length: 14}, (_, i) => <line key={i} x1={-400} y1={i * 90} x2={2320} y2={i * 90} stroke="#2a5a8a" strokeWidth={2} opacity={0.25} />)}
    <path d="M1460,180 Q1640,240 1700,420 Q1740,620 1600,760 Q1500,820 1460,700 Q1520,600 1440,520 Q1400,420 1460,320Z" fill="#2a4a3a" stroke="#7affc8" strokeWidth={4} style={{filter: 'drop-shadow(0 0 14px #2affa8)'}} />
    <path d="M80,200 Q300,240 420,380 Q470,520 380,700 Q260,820 120,760 Q20,600 60,420Z" fill="#3a3a2a" stroke="#ffd86a" strokeWidth={4} style={{filter: 'drop-shadow(0 0 14px #ffd86a)'}} />
    <path d={`M${pts.map((q) => q.join(',')).join(' L')}`} fill="none" stroke="#ffd86a" strokeWidth={6} strokeDasharray="22 16" strokeDashoffset={-s * 60} opacity={0.8} />
    <g transform={`translate(1500 560)`}><rect x={-60} y={-80} width={120} height={80} fill="#8a8a94" stroke={INK} strokeWidth={5} /><rect x={20} y={-130} width={26} height={60} fill="#6a6a74" stroke={INK} strokeWidth={5} /><circle cx={33} cy={-150 - (s * 30) % 40} r={14} fill="#c9ccd6" opacity={0.6} /></g>
    <text x={1560} y={640} fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">FACTORY (ASIA)</text>
    <g transform="translate(430 470)"><circle r={18} fill={RED} stroke="#fff" strokeWidth={5} /><text x={-30} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">PORT OF L.A.</text></g>
    <text x={960} y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#9fd4ff" opacity={0.7}>PACIFIC OCEAN</text>
    <g transform={`translate(${sx} ${sy - 30}) scale(0.18) scale(-1 1)`}><Ship x={0} y={0} /></g>
  </svg>; };
export const JourneyScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f410'); const tt = useTalk('tag');
  const map = s < T('f411'); const opts = s >= T('f411') && s < T('f413'); const fed = s >= T('f413');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('x403'), x: 560, y: 520, z: 1.3}, {t: T('f411'), x: 960, y: 540, z: 1.0}, {t: T('r401'), x: 1300, y: 540, z: 1.1}, {t: T('f413'), x: 960, y: 540, z: 1.0}, {t: T('t404'), x: 1250, y: 540, z: 1.1}, {t: T('f415'), x: 960, y: 540, z: 1.0}, {t: T('x404'), x: 1250, y: 500, z: 1.12}];
  const opt = (i: number) => s > [T('f411'), W('f412', 'option two'), W('f412', 'option three')][i];
  return <AbsoluteFill style={{background: '#04122a'}}>
    <Cam keys={hold(cam)}>
      {map && <><MapPacific p={prog(s, t0 + 2.3, T('x403') - t0 - 1.5, Easing.inOut(Easing.cubic))} />
        <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{s > T('x403') - 0.3 && <TagGuy x={600} y={330} s={0.4} talk={tt} mood="happy" />}</svg></>}
      {!map && <>
        <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: fed ? 'linear-gradient(#0e2a1c 0%, #04140c 100%)' : 'linear-gradient(#2a1a3a 0%, #120a1c 100%)'}} />
        <Floor y={860} c={fed ? '#14301e' : '#2a1a3a'} top={fed ? '#2a5a3a' : '#4a3a5a'} />
        <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
          {opts && [['FACTORY CUTS PRICE', '🏭'], ['TYLER EARNS LESS', '🧸'], ['SHOPPER PAYS MORE', '🛒']].map(([lab, ic], i) => opt(i) && <g key={i} transform={`translate(${720 + i * 380} 380)`}><rect x={-170} y={-200} width={340} height={360} rx={24} fill="rgba(10,8,18,0.85)" stroke={[G, GOLD, RED][i]} strokeWidth={6} />
            <text y={-60} textAnchor="middle" fontSize={130}>{ic}</text><text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{lab.split(' ').slice(0, 2).join(' ')}</text><text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={[G, GOLD, RED][i]}>{lab.split(' ').slice(2).join(' ')}</text><text y={-215} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill={[G, GOLD, RED][i]}>OPTION {i + 1}</text></g>)}
          {fed && s < T('f415') && <g transform="translate(1180 420)"><circle r={250} fill="#2a5a3a" stroke={INK} strokeWidth={8} />
            <g transform={`scale(${prog(s, W('f414', 'ninety'), 0.6, Easing.out(Easing.back(1.4)))})`}><circle r={250} fill={RED} stroke={INK} strokeWidth={8} /><path d="M0,0 L0,-250 A250,250 0 0 0 -146.9,-202.3 Z" fill="#2fd07a" stroke={INK} strokeWidth={8} /><text x={-70} y={-150} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK}>foreign</text></g>
            {s > W('f414', 'ninety') && <text y={30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">~90%</text>}
            <text y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">paid by US firms + shoppers (2025)</text></g>}
          {s >= T('f415') && <g transform="translate(860 200)"><rect x={0} y={0} width={920} height={500} rx={16} fill="rgba(4,12,8,0.88)" stroke={G} strokeWidth={5} /><text x={30} y={56} fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#cfffe0">SHARE PAID BY AMERICANS (2025)</text>
            {[['Jan–Aug', 94], ['Sep–Oct', 92], ['Nov', 86]].map(([l, v], i) => { const h = 300 * (v as number) / 100 * prog(s, T('f415') + 0.3 + i * 0.5, 0.5); return <g key={i}><rect x={120 + i * 260} y={460 - h} width={160} height={h} rx={10} fill={RED} stroke={INK} strokeWidth={5} /><text x={200 + i * 260} y={450 - h} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill="#fff">{v}%</text><text x={200 + i * 260} y={492} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#cfd8e8">{l}</text></g>; })}</g>}
          {s > T('r401') - 0.4 && s < T('f413') && <g transform={`translate(${slideIn(s, T('r401'), 600)} 0)`}><Who id="r1" who="ruth" x={1700} y={700} R={80} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'holdLook'}]} exprs={[{t: 0, e: 'smirk'}]} prop={<g transform="translate(0 -20)" stroke={INK} strokeWidth={4}><rect x={-30} y={-40} width={60} height={80} rx={18} fill="#ff7ad9" /><circle cx={-10} cy={-10} r={6} fill="#fff" /><circle cx={10} cy={-10} r={6} fill="#fff" /></g>} /></g>}
          {(s > T('t404') - 0.4 && s < T('f415') + 0.2) && <g transform={`translate(${slideIn(s, T('t404'), 600)} 0)`}><Who id="t2" who="tyler" x={1700} y={680} R={80} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'shock'}]} /></g>}
          {s > T('x404') - 0.4 && <g transform={`translate(${slideIn(s, T('x404'), 600)} 0)`}><TagGuy x={1680} y={560} s={0.45} talk={tt} mood="smug" /></g>}
          <Who id="f3" who="finn" x={300} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f412'), p: 'point'}, {t: T('r401'), p: 'idle'}, {t: T('f413'), p: 'present'}, {t: T('f414'), p: 'point'}, {t: T('t404'), p: 'idle'}, {t: T('f415'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r401'), e: 'laugh'}, {t: T('f414'), e: 'shock'}, {t: T('f415'), e: 'focused'}]} />
        </svg></>}
      {map && <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Who id="f3m" who="finn" x={220} y={760} R={70} L={FINN13} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'happy'}]} /></svg>}
    </Cam>
    <ChapterCard t={t0 + 0.2} n={2} year="🚢" title="THE JOURNEY OF ONE TOY" color="#47d7ff" />
    {fed && s < T('t404') && <Tag x={70} y={110} text="NEW YORK FED STUDY" sub="Feb 2026 · 2025 import data" t={T('f413') + 0.3} cps={26} color={G} size={36} />}
  </AbsoluteFill>;
};

// ================= CH3 – the washing machine mystery (appliance store) =================
export const WasherScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f416'); const tt = useTalk('tag');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f417'), x: 800, y: 500, z: 1.15}, {t: T('f418'), x: 1200, y: 500, z: 1.15}, {t: T('r402'), x: 1250, y: 540, z: 1.05}, {t: T('f419'), x: 960, y: 540, z: 1.0}, {t: T('t405'), x: 1100, y: 540, z: 1.08}, {t: T('f420'), x: 960, y: 540, z: 1.0}, {t: T('x405'), x: 1250, y: 500, z: 1.12}];
  const local = s > W('f419', 'companies that made');
  return <AbsoluteFill style={{background: '#e8eef6'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#f4f6fb 0%, #d8e0ee 100%)'}} />
      <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 8}, (_, i) => <rect key={i} x={-200 + i * 300} y={60} width={200} height={20} rx={10} fill="#fffbe0" style={{filter: 'drop-shadow(0 0 20px #fffbe0)'}} />)}
        <rect x={-300} y={140} width={2520} height={70} fill="#2a7ad8" /><text x={960} y={192} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill="#fff">APPLIANCE WORLD · 2018</text></svg></Depth>
      <Floor y={860} c="#c9ccd6" top="#eef0f6" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Appliance x={760} y={860} kind="washer" /><Appliance x={1060} y={860} kind="dryer" />{local && <g><Appliance x={1440} y={860} kind="washer" s={0.85} /><Sign x={1440} y={540} text="MADE IN USA" w={260} size={30} c="#eef4ff" t={W('f419', 'companies that made')} /></g>}
        <PriceTag x={760} y={480} from={1000} to={1120} t={W('f417', 'twelve')} s={0.8} />
        <PriceTag x={1060} y={480} from={600} to={672} t={W('f418', 'twelve')} s={0.8} r={-6} />
        {local && <PriceTag x={1440} y={420} from={900} to={1000} t={W('f419', 'raised their prices') + 0.2} s={0.7} />}
        {s > W('f418', "didn't even") && s < T('r402') && <g transform="translate(1060 330)"><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={RED} stroke="#fff" strokeWidth={6} paintOrder="stroke">NO TARIFF?!</text></g>}
        {s > T('r402') && s < T('f419') && <text x={910} y={560} textAnchor="middle" fontSize={110}>❤️</text>}
        <Who id="f4" who="finn" x={290} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f417'), p: 'point'}, {t: T('f418'), p: 'headGrab'}, {t: T('r402'), p: 'idle'}, {t: T('f419'), p: 'present'}, {t: T('f420'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f418'), e: 'shock'}, {t: T('r402'), e: 'happy'}, {t: T('f420'), e: 'worried'}]} />
        {s > T('r402') - 0.4 && s < T('t405') && <g transform={`translate(${slideIn(s, T('r402'), 700)} 0)`}><Who id="r2" who="ruth" x={1720} y={660} R={84} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f419'), p: 'idle'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
        {s > T('t405') - 0.4 && s < T('x405') && <g transform={`translate(${slideIn(s, T('t405'), 700)} 0)`}><Who id="t3" who="tyler" x={1720} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'shrug'}, {t: T('f420'), p: 'headGrab'}]} exprs={[{t: 0, e: 'shock'}, {t: T('f420'), e: 'worried'}]} /></g>}
        {s > T('x405') - 0.4 && <g transform={`translate(${slideIn(s, T('x405'), 700)} 0)`}><TagGuy x={1700} y={560} s={0.45} talk={tt} mood="happy" /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={3} year="2018" title="THE WASHING MACHINE MYSTERY" color="#47d7ff" />
    {s > T('f420') && s < T('x405') && <Card x={560} y={110} w={1000} t={T('f420') + 0.2} title="HIDDEN COST" color={RED} size={42}><div>prices rose on things that never crossed a border</div><div style={{fontSize: 30, color: '#cfd8e8'}}>Flaaen, Hortaçsu & Tintelnot · American Economic Review 2020</div></Card>}
  </AbsoluteFill>;
};

// ================= CH4 – 1930 (sepia harbour, boomerang) =================
export const HistoryScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f421'); const back = s >= T('f423'); const fall = s >= T('f424');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f422'), x: 1100, y: 500, z: 1.1}, {t: T('f423'), x: 960, y: 540, z: 1.0}, {t: T('r403'), x: 1300, y: 540, z: 1.1}, {t: T('f424'), x: 960, y: 540, z: 1.0}, {t: T('t406'), x: 1250, y: 540, z: 1.1}, {t: T('f425'), x: 960, y: 540, z: 1.0}];
  const sep = {filter: 'sepia(0.85) saturate(1.2)'};
  return <AbsoluteFill style={{background: '#2a2014'}}>
    <Cam keys={hold(cam)}>
      <div style={{...sep, position: 'absolute', inset: 0}}>
        <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#e8d8b0 0%, #b8a070 100%)'}} />
        <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${-100 + i * 320} 600)`} stroke={INK} strokeWidth={5}><rect x={-60} y={-260 - (i % 3) * 60} width={120} height={260 + (i % 3) * 60} fill="#8a7a5a" /><rect x={-14} y={-330 - (i % 3) * 60} width={28} height={80} fill="#6a5a3a" /></g>)}</svg></Depth>
        <Floor y={860} c="#7a6a4a" top="#9a8a6a" />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!fall && <g transform="translate(1150 420) rotate(-3)" stroke={INK} strokeWidth={8}><rect x={-300} y={-260} width={600} height={430} rx={8} fill="#f2e8cc" /><text y={-190} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill={INK} stroke="none">THE DAILY LEDGER · 1930</text><line x1={-270} y1={-160} x2={270} y2={-160} />
          <text y={-60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={INK} stroke="none">TARIFFS UP</text><text y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#8a2a1a" stroke="none">on 20,000+ kinds of goods</text>
          {back && <text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill="#8a2a1a" stroke="none">…other countries hit back</text>}</g>}
        {back && !fall && [0, 1, 2].map((i) => { const a = prog(s, T('f423') + 0.4 + i * 0.4, 1.4); return <g key={i} transform={`translate(${1700 - a * 700} ${300 + i * 140 + Math.sin(a * 3.14) * -80}) rotate(${a * 720})`} stroke={INK} strokeWidth={5}><path d="M-50,0 Q0,-40 50,0 Q0,-20 -50,0Z" fill="#a8743a" /></g>; })}
        {fall && <g transform="translate(1150 200)"><rect x={-330} y={0} width={660} height={520} rx={16} fill="rgba(30,22,10,0.9)" stroke={GOLD} strokeWidth={5} /><text y={56} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#ffe8b0">US IMPORTS</text>
          {[['1929', 1], ['1931', 1 - 0.42 * prog(s, W('f424', 'forty'), 0.8)]].map(([l, v], i) => <g key={i}><rect x={-200 + i * 240} y={460 - 340 * (v as number)} width={160} height={340 * (v as number)} rx={10} fill={i ? RED : '#c9a26a'} stroke={INK} strokeWidth={5} /><text x={-120 + i * 240} y={500} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{l}</text></g>)}
          {s > W('f424', 'forty') && <text x={160} y={230} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill={RED}>−40%+</text>}</g>}
        {s > T('t406') && s < T('f425') && <g>{Array.from({length: 8}, (_, i) => { const a = (s - T('t406')) * 2 + i; return <circle key={i} cx={900 + Math.cos(a * 2.1) * 400} cy={400 + Math.sin(a * 1.7) * 200} r={22} fill={['#ff7a3a', '#7ae84a', '#ffd84a', '#ff4a8a'][i % 4]} stroke={INK} strokeWidth={4} />; })}</g>}
        <Who id="f5" who="finn" x={290} y={650} R={86} L={FINN13} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f422'), p: 'point'}, {t: T('f423'), p: 'shrug'}, {t: T('r403'), p: 'idle'}, {t: T('f424'), p: 'present'}, {t: T('t406'), p: 'idle'}, {t: T('f425'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f423'), e: 'worried'}, {t: T('t406'), e: 'laugh'}, {t: T('f425'), e: 'happy'}]} />
        {s > T('r403') - 0.4 && s < T('t406') && <g transform={`translate(${slideIn(s, T('r403'), 700)} 0)`}><Who id="r3" who="ruth" x={1720} y={660} R={84} L={RUTH13} clipY={1080} poses={[{t: 0, p: 'point'}, {t: T('f424'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}]} /></g>}
        {s > T('t406') - 0.4 && <g transform={`translate(${slideIn(s, T('t406'), 700)} 0)`}><Who id="t4" who="tyler" x={1720} y={660} R={84} L={TYLER13} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f425'), p: 'idle'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f425'), e: 'happy'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={4} year="1930" title="THE FAMOUS MISTAKE" color={GOLD} />
    {s > T('f424') + 0.5 && s < T('t406') && <Card x={240} y={760} w={760} t={T('f424') + 0.6} title="FAIR NOTE" color={GOLD} size={34}><div>the Great Depression was the bigger cause</div></Card>}
    {s > T('f425') + 0.3 && <Card x={560} y={130} w={1000} t={T('f425') + 0.3} title="AFTER WORLD WAR II" color={G} size={42}><div>countries spent decades cutting tariffs again 📉</div></Card>}
  </AbsoluteFill>;
};
export {Particles, LineDraw, Moth};
