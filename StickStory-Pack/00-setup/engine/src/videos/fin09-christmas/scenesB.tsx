// fin09 scenes B: gift-card drawer (Ruth's kitchen), Mr. Swipe's sleigh of debt, the returns mountain, North Pole security (scams),
// Ruth's Christmas club, recap (6 rules as presents), callback ending at Tyler Town (sunset). Every speaker is on screen.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Sparkle, Tag} from '../../styles/stickstory/fx';
import {RingBox} from '../../styles/stickstory/fx2';
import {Glow, Label, Money, Slam} from '../ai-trillion-day/kit';
import {beanie, Card, Chip, elfHat, FINN, Gift, GOLD, GREEN, INK, JINGLES, Lights, LINES, Moth, Piggy, RED, RUTH, santaHat, Snow, SNOW, Swipe, T, TYLER, useTalk, W, Who, hold} from './kit';
import {Fireplace, Tree} from './scenesA';

const Floor: React.FC<{y?: number; c?: string; top?: string}> = ({y = 820, c = '#2a2238', top = '#4a3a5a'}) => <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
  <path d={`M-300,${y} L2220,${y} L2220,1400 L-300,1400Z`} fill={c} stroke={INK} strokeWidth={8} /><rect x={-300} y={y - 8} width={2520} height={20} fill={top} stroke={INK} strokeWidth={6} /></svg>;
const BigNum: React.FC<{x: number; y: number; t: number; t2: number; n: React.ReactNode; sub: string; color?: string; size?: number}> = ({x, y, t, t2, n, sub, color = GOLD, size = 170}) => { const {s} = useSec(); if (s < t || s > t2) return null;
  return <div style={{position: 'absolute', left: x - 380, top: y, width: 760, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, transform: `scale(${prog(s, t, 0.35, Easing.out(Easing.back(1.6)))})`}}>
    <div style={{fontSize: size, color, WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', textShadow: `0 0 30px ${color}88`}}>{n}</div>
    <div style={{fontSize: 42, color: '#fff', WebkitTextStroke: '4px #000', paintOrder: 'stroke fill'}}>{sub}</div></div>; };
const GiftCard: React.FC<{x: number; y: number; c: string; label: string; r?: number; s?: number}> = ({x, y, c, label, r = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={5}>
  <rect x={-110} y={-70} width={220} height={140} rx={16} fill={c} /><rect x={-110} y={-20} width={220} height={22} fill="rgba(255,255,255,0.4)" strokeWidth={0} />
  <text y={50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke">{label}</text></g>;

// ================= 8. GIFT CARDS – Ruth's kitchen drawer =================
export const GiftScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f926'); const drawer = prog(s, T('f927'), 0.8, Easing.out(Easing.back(1.3)));
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r901'), x: 1260, y: 500, z: 1.35}, {t: T('f927'), x: 960, y: 540, z: 1.0}, {t: T('r902'), x: 1240, y: 500, z: 1.3}, {t: T('f929'), x: 760, y: 520, z: 1.2}, {t: T('r903'), x: 1240, y: 500, z: 1.4}, {t: T('f930'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#1a1410'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#f6e6c8 0%, #ecd3a8 70%, #d9b888 100%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 30}, (_, i) => <rect key={i} x={-300 + (i % 10) * 260} y={-100 + Math.floor(i / 10) * 260} width={240} height={240} fill="none" stroke="#e0c49a" strokeWidth={6} />)}
        <g stroke={INK} strokeWidth={6}><rect x={1380} y={110} width={420} height={300} fill="#bfe6ff" /><path d="M1590,110 V410 M1380,260 H1800" /><path d="M1360,100 Q1590,170 1820,100 L1820,140 Q1590,210 1360,140Z" fill={RED} /></g>
        <Lights x1={1380} x2={1800} y={110} sag={20} n={12} />
        <g stroke={INK} strokeWidth={5}><rect x={80} y={160} width={300} height={220} fill="#fffdf4" /><text x={230} y={210} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill={RED} stroke="none">RUTH'S RULES</text><text x={230} y={260} textAnchor="middle" fontFamily="Kalam" fontSize={26} fill={INK} stroke="none">1. pay in full</text><text x={230} y={300} textAnchor="middle" fontFamily="Kalam" fontSize={26} fill={INK} stroke="none">2. no Mr. Swipe</text><text x={230} y={340} textAnchor="middle" fontFamily="Kalam" fontSize={26} fill={INK} stroke="none">3. coupons ♥</text></g>
      </svg></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} stroke={INK} strokeWidth={8}>
        <rect x={-300} y={640} width={2520} height={500} fill="#c98a4a" /><rect x={-300} y={630} width={2520} height={26} fill="#e8b878" />
        {[-100, 420, 940, 1460].map((x) => <rect key={x} x={x} y={690} width={440} height={160} rx={10} fill="#b87a3a" />)}
        <g transform={`translate(${940 + 0} ${690 + drawer * 120})`}><rect x={0} y={0} width={440} height={160} rx={10} fill="#d89a5a" /><circle cx={220} cy={50} r={14} fill={GOLD} /></g>
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {drawer > 0.05 && <g opacity={drawer}>{[['VIDEO RENTAL', '#3f6ad8', -12], ['COFFEE $25', '#6a3a22', 8], ['MALL $50', '#c2283c', -4], ['PIZZA $15', '#e8a22a', 14], ['BOOKS $20', GREEN, -8]].map(([l, c, r], i) => <GiftCard key={i} x={1030 + (i % 3) * 140} y={720 - Math.floor(i / 3) * 70 - drawer * 60} c={c as string} label={l as string} r={r as number} s={0.62} />)}</g>}
        <Who id="fn7" who="finn" x={380} y={460} R={90} L={FINN} clipY={640} hat={santaHat} poses={[{t: 0, p: 'present'}, {t: T('r901'), p: 'idle'}, {t: T('f927'), p: 'point'}, {t: T('f929'), p: 'shrug'}, {t: T('r903'), p: 'recoil', stiff: 220}, {t: T('f930'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r901'), e: 'smirk'}, {t: T('f927'), e: 'focused'}, {t: T('f929'), e: 'smirk'}, {t: T('r903'), e: 'shock'}, {t: T('f930'), e: 'happy'}]} />
        <Who id="ru1" who="ruth" x={1500} y={460} R={92} L={RUTH} clipY={640} hat={beanie('#7b4fc4')} poses={[{t: 0, p: 'holdCup'}, {t: T('r901'), p: 'present'}, {t: T('r902'), p: 'holdLook'}, {t: T('r903'), p: 'point'}, {t: T('f930'), p: 'holdCup'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r901'), e: 'smirk'}, {t: T('r902'), e: 'happy'}, {t: T('r903'), e: 'smirk'}, {t: T('f930'), e: 'happy'}]}
          prop={<g stroke={INK} strokeWidth={4}><rect x={-26} y={-30} width={52} height={60} rx={8} fill={RED} /><path d="M26,-14 q22,0 22,16 q0,16 -22,16" fill="none" strokeWidth={6} /></g>} />
      </svg>
    </Cam>
    <Chip text="THE GIFT CARD TRAP" t={t0} color="#ff7ad9" />
    {s < T('r901') && <Card x={620} y={110} w={700} t={t0 + 0.2} title="MOST WANTED GIFTS (NRF)" color={GOLD} size={46}>
      {[['🎁 gift cards', 47], ['👕 clothing', 44]].map(([l, v], i) => <div key={l as string} style={{display: 'flex', alignItems: 'center', gap: 16}}><span style={{width: 260}}>{l}</span><div style={{height: 34, width: (v as number) * 7 * prog(s, t0 + 0.5 + i * 0.4, 0.8), background: i ? '#3fd0ff' : GOLD, borderRadius: 8, border: '3px solid #000'}} /><span>{v}%</span></div>)}</Card>}
    {s > T('r901') && s < T('f927') && <Slam x={960} y={200} t={W('r901', 'money')} text="MONEY WITH EXTRA STEPS" size={70} color={GOLD} />}
    <BigNum x={960} y={90} t={T('f927') + 0.2} t2={W('f928', 'average')} n="43%" sub="have an unused gift card (Bankrate)" color="#ff7ad9" />
    <BigNum x={960} y={90} t={W('f928', 'average')} t2={T('r902')} n={<Money from={0} to={244} t={W('f928', 'average') + 0.1} d={0.8} />} sub="avg unused · ≈ $27 BILLION in drawers" color={GOLD} />
    {s > T('r902') && s < T('f930') && <><RingBox x={1030} y={655} w={130} h={90} t={W('r902', 'video')} pad={6} sw={6} color={RED} /><Tag x={640} y={130} text="CLOSED IN 2010" sub="RUTH: 'IT MIGHT COME BACK'" t={W('r902', 'closed')} cps={24} color={RED} size={40} /></>}
    {s > T('f930') && <Card x={600} y={110} w={760} t={T('f930') + 0.2} title="LESSON 🎯" color={GREEN} size={50}><div>use gift cards in January</div><div style={{fontSize: 38, opacity: 0.85}}>in a drawer = a gift to the store</div></Card>}
  </AbsoluteFill>;
};

// ================= 9. DEBT – Mr. Swipe's sleigh =================
const Sleigh: React.FC = () => <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-260,0 Q-280,-160 -180,-170 L180,-170 Q260,-170 260,-80 L260,0Z" fill={RED} /><path d="M-300,50 L300,50 Q360,50 360,0" fill="none" strokeWidth={12} stroke={GOLD} /><path d="M-200,0 L-200,50 M200,0 L200,50" strokeWidth={10} stroke={GOLD} />
  <text x={0} y={-60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={GOLD} stroke="none">PAY LATER</text></g>;
export const DebtScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('s901'); const sw = useTalk(LINES, 'swipe'); const chart = s >= T('f934') && s < T('s903');
  const cam: K[] = [{t: t0 - 0.3, x: 1200, y: 480, z: 1.3}, {t: T('f931'), x: 960, y: 540, z: 1.0}, {t: T('f932'), x: 960, y: 540, z: 1.0}, {t: T('s903'), x: 1200, y: 480, z: 1.25}, {t: T('f936'), x: 960, y: 540, z: 1.0}, {t: T('t905'), x: 960, y: 540, z: 1.05}, {t: T('f937'), x: 960, y: 540, z: 1.0}];
  const months = Math.round(prog(s, W('f935', 'thirty'), 1.6) * 33);
  return <AbsoluteFill style={{background: '#12060a'}}>
    <Cam keys={hold(cam)} shake={[{t: t0, amp: 8}]}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 60% 30%, #5a1a2a 0%, #2a0a14 55%, #0a0206 100%)'}} />
      <Depth d={1.5}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 16}, (_, i) => <g key={i} transform={`translate(${-200 + i * 160} ${100 + (i % 3) * 60}) rotate(${(i % 5) * 9 - 18})`}><rect x={-50} y={-32} width={100} height={64} rx={8} fill={['#f3b73c', '#c2c8d6', '#2a2a33'][i % 3]} stroke={INK} strokeWidth={4} opacity={0.5} /></g>)}</svg></Depth>
      <Floor y={830} c="#3a1420" top="#6a2a3a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1400 780)"><Sleigh /></g>
        {[[1260, 640, GREEN], [1360, 610, '#3f8cff'], [1460, 630, GOLD]].map(([x, y, c], i) => <Gift key={i} x={x as number} y={y as number} w={90} c={c as string} r={RED} />)}
        <Swipe x={1420} y={430} s={0.72} talk={sw} mood={s > T('t906') && s < T('f937') ? 'shock' : 'sly'} />
        <Who id="fn8" who="finn" x={360} y={600} R={90} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'recoil'}, {t: T('f931'), p: 'facepalm'}, {t: T('f932'), p: 'present'}, {t: T('f934'), p: 'point'}, {t: T('f936'), p: 'shrug'}, {t: T('f937'), p: 'present'}]} exprs={[{t: 0, e: 'shock'}, {t: T('f931'), e: 'worried'}, {t: T('f932'), e: 'focused'}, {t: T('f936'), e: 'smirk'}, {t: T('f937'), e: 'focused'}]} />
        {s > T('t905') - 0.4 && s < T('f937') && <g transform={`translate(${interpolate(prog(s, T('t905') - 0.4, 0.4), [0, 1], [-500, 0])} 0)`}><Who id="ty3" who="tyler" x={720} y={610} R={84} L={TYLER} clipY={1080} hat={beanie(RED)} poses={[{t: 0, p: 'headGrab'}, {t: T('t906'), p: 'recoil', stiff: 220}]} exprs={[{t: 0, e: 'shock'}, {t: T('s904'), e: 'worried'}, {t: T('t906'), e: 'angry'}]} sweat /></g>}
      </svg>
    </Cam>
    <Chip text="THE DEBT HANGOVER" t={t0} color={RED} />
    {s > t0 && s < T('f932') && <Tag x={70} y={130} text="MR. SWIPE" sub="SANTA SUIT · 22% APR" t={t0 + 0.4} cps={24} color={GOLD} size={40} />}
    <BigNum x={960} y={110} t={T('f932') + 0.2} t2={T('f933')} n="37%" sub="took on holiday debt · avg $1,223 (LendingTree)" color={RED} />
    {s > W('f932', 'average') && s < T('f933') && <div style={{position: 'absolute', left: 960 - 200, top: 450, width: 400, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: GOLD, WebkitTextStroke: '6px #000', paintOrder: 'stroke fill'}}><Money from={0} to={1223} t={W('f932', 'average') + 0.1} d={0.9} /></div>}
    <BigNum x={960} y={120} t={T('f933')} t2={T('f934')} n="≈ 22%" sub="interest on cards that carry a balance" color="#ff9a3c" />
    {chart && <div style={{position: 'absolute', left: 620, top: 90, width: 1180, padding: '26px 36px', background: 'rgba(12,8,14,0.9)', border: `5px solid ${RED}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 900, color: '#fff'}}>
      <div style={{fontSize: 40}}>OWE $1,223 · PAY $50/MONTH · 22% APR</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18, width: 1100}}>{Array.from({length: 33}, (_, i) => <div key={i} style={{width: 54, height: 54, borderRadius: 8, border: '3px solid #000', background: i < months ? (i < 12 ? '#ff9a3c' : i < 24 ? RED : '#a0283c') : '#2a2430', fontSize: 18, textAlign: 'center', lineHeight: '54px'}}>{i < months ? (i % 12 === 0 ? '🎄' : '') : ''}</div>)}</div>
      {s > W('f935', 'thirty') && <div style={{fontSize: 52, marginTop: 14, color: GOLD}}>{months} MONTHS{s > W('f935', 'four hundred') ? ' · +$425 INTEREST' : ''}</div>}</div>}
    {s > T('s903') && s < T('f936') && <Slam x={760} y={240} t={W('s903', 'two christmases')} text="🧶 SWEATER PAID OFF IN 2029" size={64} color="#ff7ad9" />}
    {s > T('f936') && s < T('t905') && <Slam x={760} y={240} t={T('f936') + 0.2} text="A GIFT THAT KEEPS ON BILLING" size={66} color={GOLD} />}
    {s > T('s904') && s < T('f937') && <Tag x={720} y={140} text="MINIMUM PAYMENT = 4 CHRISTMASES" t={T('s904') + 0.2} cps={26} color={RED} size={40} />}
    {s > T('f937') && <Card x={560} y={90} w={700} t={T('f937') + 0.2} title="BUY NOW, PAY LATER 🎀" color="#ff7ad9" size={46}>
      <div>4 small payments… ×6 stores</div><div style={{opacity: prog(s, T('s9x1'), 0.3)}}>= 24 bills in January 😱</div>
      <div style={{opacity: prog(s, T('f937b'), 0.3), color: GOLD}}>$20 here + $30 there = monster</div></Card>}
  </AbsoluteFill>;
};

// ================= 10. RETURNS – the return mountain =================
export const ReturnsScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f938'); const pile = prog(s, t0 + 0.4, 2.5);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('j904'), x: 1400, y: 520, z: 1.3}, {t: T('t907'), x: 700, y: 540, z: 1.3}, {t: T('f940'), x: 960, y: 540, z: 1.0}, {t: T('r9x2'), x: 1300, y: 520, z: 1.25}, {t: T('f941c'), x: 960, y: 540, z: 1.05}];
  return <AbsoluteFill style={{background: '#14161c'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#5a6070 0%, #3a3f4c 60%, #22252e 100%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 4}, (_, i) => <g key={i} transform={`translate(${-200 + i * 600} 140)`} stroke={INK} strokeWidth={5}><rect width={500} height={560} fill="#2a2e38" />{[0, 1, 2].map((j) => <rect key={j} x={0} y={170 + j * 180} width={500} height={14} fill={GOLD} />)}{Array.from({length: 12}, (_, b) => <rect key={b} x={20 + (b % 4) * 120} y={60 + Math.floor(b / 4) * 180} width={100} height={110} fill="#c9a26a" strokeWidth={3} />)}</g>)}
        <g transform="translate(960 70)"><rect x={-240} y={-34} width={480} height={68} rx={8} fill={RED} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">RETURNS ↩</text></g></svg></Depth>
      <Floor y={830} c="#3a3f4c" top="#5a6070" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 22}, (_, i) => { const row = Math.floor(Math.sqrt(i * 2)); const p = Math.min(1, Math.max(0, pile * 24 - i)); return p > 0 && <g key={i} transform={`translate(${1420 + ((i * 97) % 380) - 190 + row * 6} ${830 - (i % 6) * 70 - row * 8 - (1 - p) * 300})`}><rect x={-60} y={-60} width={120} height={64} fill="#c9a26a" stroke={INK} strokeWidth={5} /><path d="M-60,-40 H60" stroke="#8a6a3a" strokeWidth={8} /><text y={-10} textAnchor="middle" fontSize={26} fontFamily="Montserrat" fontWeight={900} fill={RED}>↩</text></g>; })}
        <g transform={`translate(${740 + Math.sin(s * 6) * 4} 800)`} stroke={INK} strokeWidth={5} opacity={s > T('t907') - 0.2 ? 1 : 0}><ellipse rx={70} ry={22} fill="#3a3a44" /><circle cx={-20} cy={-8} r={6} fill="#7ef7ff" /><circle cx={20} cy={-8} r={6} fill="#7ef7ff" /><path d="M-22,4 l-6,18 M22,4 l6,18" stroke="#7ef7ff" strokeWidth={4} /></g>
        <Who id="fn9" who="finn" x={380} y={600} R={90} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'present'}, {t: T('j904'), p: 'idle'}, {t: T('t907'), p: 'facepalm'}, {t: T('f940'), p: 'point'}, {t: T('f941'), p: 'present'}, {t: T('f941c'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t907'), e: 'laugh'}, {t: T('f940'), e: 'focused'}, {t: T('f941'), e: 'happy'}, {t: T('f941c'), e: 'laugh'}]} />
        {s > T('j904') - 0.4 && s < T('f940') && <Who id="jg3" who="jingles" x={1100} y={620} R={76} L={JINGLES} clipY={1080} hat={elfHat} poses={[{t: 0, p: 'shrug'}, {t: T('t907'), p: 'think'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('t907'), e: 'laugh'}]} />}
        {s > T('t907') - 0.4 && s < T('f940') && <g transform={`translate(${interpolate(prog(s, T('t907') - 0.4, 0.4), [0, 1], [-400, 0])} 0)`}><Who id="ty4" who="tyler" x={760} y={600} R={84} L={TYLER} clipY={1080} hat={beanie(RED)} poses={[{t: 0, p: 'present'}, {t: W('t907', 'cried'), p: 'shrug'}]} exprs={[{t: 0, e: 'smirk'}, {t: W('t907', 'cried'), e: 'sad'}]} /></g>}
        {s > T('r9x2') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('r9x2') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="ru2" who="ruth" x={1160} y={610} R={86} L={RUTH} clipY={1080} hat={beanie('#7b4fc4')} poses={[{t: 0, p: 'present'}, {t: T('f941c'), p: 'holdLook'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f941c'), e: 'laugh'}]}
          prop={<g transform="rotate(-20)" stroke={INK} strokeWidth={4}><rect x={-50} y={-26} width={100} height={52} rx={6} fill="#7fd46a" /><text y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#1a4a1a" stroke="none">$20</text></g>} /></g>}
      </svg>
    </Cam>
    <Chip text="THE RETURN PILE" t={t0} color="#c9a26a" />
    <BigNum x={1000} y={160} t={t0 + 0.3} t2={T('j904')} n={<Money from={0} to={17} t={t0 + 0.4} d={0.8} pre="" unit="%" />} sub="of holiday sales came back (NRF, 2025)" color="#ffb36b" />
    {s > T('f939') && s < T('j904') && <Label x={1000} y={530} t={T('f939') + 0.2} center text="82% return unwanted gifts within a month" size={46} color="#fff" />}
    {s > T('j904') && s < T('t907') && <Slam x={640} y={240} t={W('j904', 'cake')} text="🎂 −1 SLICE, BIN" size={70} color="#ff7ad9" />}
    {s > T('t907') && s < T('f940') && <Tag x={1100} y={160} text="ROBOT VACUUM" sub="AFRAID OF CARPET 😢" t={T('t907') + 0.4} cps={24} color="#7ef7ff" size={40} />}
    {s > T('f940') && s < T('f941') && <Card x={860} y={140} w={800} t={T('f940') + 0.2} title="WHO PAYS FOR RETURNS?" color={RED} size={46}><div>🚚 shipping · 🔎 checking · 📦 restocking</div><div style={{color: GOLD, opacity: prog(s, W('f940', 'everyone'), 0.3)}}>→ everyone, via higher prices</div></Card>}
    {s > T('f941') && s < T('r9x2') && <Card x={860} y={140} w={800} t={T('f941') + 0.2} title="ZERO-RETURN GIFTS ✅" color={GREEN} size={50}><div>🗣️ ask what they want</div><div style={{opacity: prog(s, W('f941', 'experience'), 0.3)}}>🍕 give an experience</div></Card>}
    {s > T('f941c') && <Slam x={700} y={240} t={W('f941c', 'invest')} text="'INVEST HALF' 🖼️" size={70} color={GOLD} />}
  </AbsoluteFill>;
};

// ================= 11. SCAMS – North Pole security room =================
const ScamCard: React.FC<{n: number; title: string; body: string; t: number; x: number; c: string}> = ({n, title, body, t, x, c}) => { const {s} = useSec(); if (s < t) return null; const p = prog(s, t, 0.4, Easing.out(Easing.back(1.5)));
  return <div style={{position: 'absolute', left: x, top: 120, width: 420, padding: '20px 24px', borderRadius: 22, background: 'rgba(10,12,18,0.92)', border: `6px solid ${c}`, boxShadow: `0 0 34px ${c}66`, transform: `scale(${p}) rotate(${(n - 2) * 2}deg)`, fontFamily: S.bold, fontWeight: 900, color: '#fff'}}>
    <div style={{fontSize: 70, color: c}}>{n}</div><div style={{fontSize: 38}}>{title}</div><div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: '#cfd8e8', marginTop: 6}}>{body}</div>
    <div style={{position: 'absolute', right: 16, top: 16, padding: '4px 14px', border: `5px solid ${RED}`, color: RED, fontSize: 34, transform: `rotate(12deg) scale(${prog(s, t + 1.2, 0.2)})`}}>SCAM</div></div>; };
export const ScamScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f942'); const alarm = s > T('j905') && s < T('j905') + 2.5 ? (Math.sin(s * 14) > 0 ? 1 : 0) : 0; const cards = s >= T('j906') && s < T('f943');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('j905'), x: 1300, y: 520, z: 1.3}, {t: T('j906'), x: 960, y: 540, z: 1.0}, {t: T('f943'), x: 700, y: 540, z: 1.2}, {t: T('r904'), x: 1250, y: 520, z: 1.25}, {t: T('f944'), x: 960, y: 540, z: 1.05}];
  return <AbsoluteFill style={{background: '#060a12'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#0e1a2a 0%, #0a1220 60%, #04080e 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(${-200 + (i % 5) * 460} ${80 + Math.floor(i / 5) * 280})`} stroke={INK} strokeWidth={6}><rect width={400} height={240} rx={10} fill="#0a1a10" /><rect x={14} y={14} width={372} height={212} fill={i % 3 === 0 ? '#1a3a2a' : '#112218'} />{Array.from({length: 6}, (_, j) => <rect key={j} x={30} y={30 + j * 30} width={80 + ((i * 7 + j * 13) % 240)} height={12} fill="#3aff8a" opacity={0.35} strokeWidth={0} />)}</g>)}
      </svg></Depth>
      <div style={{position: 'absolute', inset: -400, background: `rgba(255,30,40,${alarm * 0.18})`}} />
      <Floor y={830} c="#102030" top="#20405a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="fn10" who="finn" x={380} y={610} R={90} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'present'}, {t: T('j905'), p: 'recoil'}, {t: T('j906'), p: 'think'}, {t: T('f943'), p: 'point'}, {t: T('r904'), p: 'idle'}, {t: T('f944'), p: 'shrug'}, {t: T('r905'), p: 'facepalm'}]} exprs={[{t: 0, e: 'worried'}, {t: T('j905'), e: 'shock'}, {t: T('j906'), e: 'focused'}, {t: T('f944'), e: 'smirk'}, {t: T('r905'), e: 'laugh'}]} />
        <Who id="jg4" who="jingles" x={1520} y={620} R={84} L={JINGLES} clipY={1080} hat={elfHat} rim="#ff6a6a" poses={[{t: 0, p: 'idle'}, {t: T('j905'), p: 'armsUp'}, {t: T('j906'), p: 'point'}, {t: T('j907'), p: 'present'}, {t: T('j908'), p: 'point'}, {t: T('f943'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('j905'), e: 'shock'}, {t: T('j906'), e: 'angry'}, {t: T('f943'), e: 'happy'}]} />
        {s > T('r904') - 0.4 && <g transform={`translate(0 ${interpolate(prog(s, T('r904') - 0.4, 0.4, Easing.out(Easing.back(1.3))), [0, 1], [500, 0])})`}><Who id="ru4" who="ruth" x={1080} y={620} R={84} L={RUTH} clipY={1080} hat={beanie('#7b4fc4')} poses={[{t: 0, p: 'phone'}, {t: T('f944'), p: 'present'}, {t: T('r905'), p: 'point'}]} exprs={[{t: 0, e: 'angry'}, {t: T('f944'), e: 'smirk'}, {t: T('r905'), e: 'laugh'}]} /></g>}
      </svg>
    </Cam>
    <Chip text="THE SCAM SEASON" t={t0} color={RED} />
    <BigNum x={1100} y={160} t={t0 + 0.3} t2={T('j905')} n={<Money from={0} to={15.9} t={t0 + 0.5} d={1} dec={1} unit="B" />} sub="reported lost to fraud in 2025 · a record (FTC)" color={RED} />
    {s > T('j905') && s < T('j906') && <Slam x={960} y={250} t={T('j905') + 0.1} text="🚨 SECURITY ALERT 🚨" size={90} color={RED} />}
    {cards && <><ScamCard n={1} title="📦 'PACKAGE STUCK'" body="pay a small fee via link" t={T('j906')} x={130} c="#ff9a3c" />
      <ScamCard n={2} title="🎮 $49 CONSOLE" body="site made yesterday" t={T('j907')} x={750} c="#3fd0ff" />
      <ScamCard n={3} title="🎁 'PAY IN GIFT CARDS'" body="FTC: always a scam" t={T('j908')} x={1370} c={GOLD} /></>}
    {s > T('f943') && s < T('r904') && <Card x={980} y={100} w={820} t={T('f943') + 0.2} title="SAFE MOVES ✅" color={GREEN} size={46}><div>🚫 no links from surprise texts</div><div>📱 open the store's real app yourself</div><div>⏰ rushed = probably a trap</div></Card>}
    {s > T('r904') && s < T('f944') && <Tag x={1200} y={130} text="'GRANDSON' NEEDS GIFT CARDS?" sub="HANG UP · CALL THE REAL ONE" t={T('r904') + 0.3} cps={24} color="#d9c2ff" size={38} />}
  </AbsoluteFill>;
};

// ================= 12. RUTH'S CHRISTMAS CLUB =================
export const ClubScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f945'); const sw = useTalk(LINES, 'swipe'); const fill = prog(s, T('f946'), 4);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r906'), x: 1200, y: 500, z: 1.25}, {t: T('s905'), x: 1600, y: 440, z: 1.5}, {t: T('f946'), x: 960, y: 540, z: 1.0}, {t: T('j9x2'), x: 960, y: 540, z: 1.0}, {t: T('r908'), x: 1150, y: 520, z: 1.2}, {t: T('f948'), x: 800, y: 520, z: 1.35}, {t: T('r909'), x: 1150, y: 520, z: 1.35}, {t: T('t908'), x: 960, y: 540, z: 1.0}];
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const swOn = s > T('s905') - 0.6 && s < T('s905') + 1.6;
  return <AbsoluteFill style={{background: '#1a0e12'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#5a3a52 0%, #3a2238 60%, #1e1020 100%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Fireplace x={260} y={790} /><Tree x={1780} y={800} s={0.9} />
        <g transform="translate(960 110)" stroke={INK} strokeWidth={5}><rect x={-320} y={-60} width={640} height={120} rx={14} fill="#fffdf4" />{months.map((m, i) => <g key={i}><rect x={-300 + i * 50} y={-40} width={42} height={80} rx={6} fill={i / 12 < fill ? GREEN : '#e8e0d0'} strokeWidth={3} /><text x={-279 + i * 50} y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill={INK} stroke="none">{m}</text></g>)}</g></svg></Depth>
      <Floor y={820} c="#4a2a3a" top="#7a4a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(960 790)" stroke={INK} strokeWidth={6}><path d="M-110,-260 L110,-260 L120,0 L-120,0Z" fill="rgba(200,240,255,0.35)" /><rect x={-120} y={-290} width={240} height={40} rx={8} fill={GOLD} />
          <rect x={-110} y={-250 * fill} width={220} height={250 * fill} fill="#7fd46a" opacity={0.85} strokeWidth={0} y2={0} />
          <rect x={-90} y={-180} width={180} height={50} rx={6} fill="#fffdf4" /><text y={-145} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={30} fill={RED} stroke="none">XMAS CLUB</text></g>
        <Who id="fn11" who="finn" x={420} y={600} R={88} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'present'}, {t: T('r906'), p: 'idle'}, {t: T('f946'), p: 'point'}, {t: T('j9x2'), p: 'think'}, {t: T('f947b'), p: 'present'}, {t: T('f948'), p: 'recoil', stiff: 200}, {t: T('r909'), p: 'facepalm'}, {t: T('t908'), p: 'idle'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f946'), e: 'focused'}, {t: T('f948'), e: 'shock'}, {t: T('r909'), e: 'laugh'}, {t: T('t908'), e: 'happy'}]} />
        <Who id="ru5" who="ruth" x={1320} y={600} R={92} L={RUTH} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'holdCup'}, {t: T('r906'), p: 'present'}, {t: T('r907'), p: 'point'}, {t: T('f946'), p: 'holdCup'}, {t: T('r908'), p: 'holdLook'}, {t: T('r909'), p: 'armsUp'}, {t: T('r910'), p: 'point'}, {t: T('r911'), p: 'shrug'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r906'), e: 'focused'}, {t: T('r907'), e: 'smirk'}, {t: T('r909'), e: 'laugh'}, {t: T('r910'), e: 'focused'}, {t: T('r911'), e: 'smirk'}]}
          prop={s < T('r906') || (s > T('f946') && s < T('r908')) ? <g stroke={INK} strokeWidth={4}><rect x={-26} y={-30} width={52} height={60} rx={8} fill={GREEN} /><path d="M26,-14 q22,0 22,16 q0,16 -22,16" fill="none" strokeWidth={6} /></g> : s > T('r908') && s < T('r909') ? <g transform="rotate(-10)" stroke={INK} strokeWidth={4}><rect x={-40} y={-60} width={80} height={120} fill="#fffdf4" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-28,${-40 + i * 26} H28`} strokeWidth={3} />)}</g> : undefined} />
        {swOn && <g transform={`translate(${interpolate(prog(s, T('s905') - 0.6, 0.3), [0, 1], [500, 0])} 0)`}><Swipe x={1680} y={420} s={0.5} talk={sw} mood="sad" /></g>}
        {s > T('j9x2') - 0.4 && s < T('t908') && <g transform={`translate(0 ${interpolate(prog(s, T('j9x2') - 0.4, 0.4, Easing.out(Easing.back(1.3))), [0, 1], [500, 0])})`}><Who id="jg5" who="jingles" x={720} y={640} R={70} L={JINGLES} clipY={1080} hat={elfHat} poses={[{t: 0, p: 'present'}, {t: T('f947b'), p: 'idle'}]} exprs={[{t: 0, e: 'happy'}]}
          prop={<g stroke={INK} strokeWidth={4}><rect x={-44} y={-30} width={88} height={56} fill="#f4e2b8" /><path d="M-44,-30 L0,4 L44,-30" fill="none" /></g>} /></g>}
        {s > T('t908') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('t908') - 0.4, 0.4), [0, 1], [-500, 0])} 0)`}><Who id="ty5" who="tyler" x={760} y={610} R={84} L={TYLER} clipY={1080} hat={beanie(RED)} poses={[{t: 0, p: 'shrug'}, {t: T('t909'), p: 'headGrab'}, {t: T('r911'), p: 'facepalm'}]} exprs={[{t: 0, e: 'worried'}, {t: T('t909'), e: 'sad'}, {t: T('r911'), e: 'shock'}]} /></g>}
      </svg>
    </Cam>
    <Chip text="GRANDMA'S CHRISTMAS CLUB" t={t0} color={GREEN} />
    {s > T('r907') && s < T('s905') && <Card x={100} y={200} w={600} t={T('r907') + 0.2} title="DECEMBER = ALREADY PAID" color={GREEN} size={46}><div>✓ no interest</div><div>✓ no stress</div><div>✓ no Mr. Swipe</div></Card>}
    <BigNum x={960} y={190} size={140} t={W('f946', 'hundred two') - 0.3} t2={T('f947')} n={<Money from={0} to={102} t={W('f946', 'hundred two') - 0.3} d={0.7} />} sub="a month from January ($1,223 ÷ 12)" color="#7fd46a" />
    <BigNum x={960} y={190} size={140} t={T('f947')} t2={T('j9x2')} n="$24/wk" sub="savings account pays YOU (a little)" color={GOLD} />
    {s > T('j9x2') && s < T('r908') && <Card x={60} y={110} w={680} t={T('j9x2') + 0.2} title="✉️ ELF ENVELOPES" color={GOLD} size={42}><div>1 envelope (or app budget) per person</div><div>empty = done → homemade cards</div></Card>}
    {s > T('r909') && s < T('t908') && <Slam x={1200} y={300} t={W('r909', 'coupons')} text="✂️ COUPONS > REINDEER" size={66} color={GOLD} />}
    {s > T('r910') && s < T('t909') && <Card x={60} y={110} w={680} t={T('r910') + 0.2} title="FIX TYLER TOWN 🔧" color="#d9c2ff" size={42}><div>🔌 unplug the singing reindeer</div><div>💳 pay the card down fast</div><div>📅 club starts in January</div></Card>}
  </AbsoluteFill>;
};

// ================= 13. RECAP – 6 rules as presents =================
export const RecapScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f949');
  const rules: [string, string, string][] = [['f950', '① pick a total BEFORE you shop', GOLD], ['f951', "② can't pay in full in Jan? can't afford it in Dec", RED], ['f952', '③ careful with buy now, pay later', '#ff7ad9'], ['f953', '④ use your gift cards', '#3fd0ff'], ['f954', '⑤ never pay in gift cards · no surprise links', '#ff9a3c'], ['f955', '⑥ start a Christmas fund in January', GREEN]];
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a1420 0%, #0e0408 75%)'}}>
    <Snow n={50} seed={9} o={0.5} />
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      {rules.map(([id], i) => { const op = prog(s, T(id), 0.35, Easing.out(Easing.back(2))); return <g key={id} transform={`translate(${130 + (i % 2) * 150} ${330 + Math.floor(i / 2) * 150}) scale(${0.6 + op * 0.4})`}><Gift x={0} y={0} w={110} c={rules[i][2]} r={SNOW} tilt={op > 0.5 ? -10 : 0} />{op > 0.5 && <Sparkle x={0} y={-90} t={T(id)} size={40} color={GOLD} />}</g>; })}
      <Who id="fn12" who="finn" x={520} y={640} R={96} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'present'}, {t: T('f951'), p: 'point'}, {t: T('f953'), p: 'present'}, {t: T('f955'), p: 'point'}, {t: T('f956'), p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f951'), e: 'focused'}, {t: T('f954'), e: 'angry'}, {t: T('f955'), e: 'happy'}, {t: T('f956'), e: 'laugh'}]} />
    </svg>
    <div style={{position: 'absolute', left: 820, top: 110, width: 1000, padding: '26px 40px', background: 'rgba(12,8,12,0.88)', borderLeft: `10px solid ${GOLD}`, borderRadius: 14, fontFamily: S.hand, fontWeight: 700, fontSize: 42, color: '#fff', lineHeight: 1.5}}>
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: GOLD}}>🎁 6 RULES FOR A SMART CHRISTMAS</div>
      {rules.map(([id, x, c]) => <div key={id} style={{color: c, opacity: prog(s, T(id) + 0.1, 0.3), transform: `translateX(${(1 - prog(s, T(id) + 0.1, 0.3)) * 40}px)`}}>{x}</div>)}</div>
    {s > T('f956') && <Label x={1320} y={820} t={W('f956', 'january')} center text="January you ≠ paying for December you" size={46} color={GOLD} />}
    <Chip text="RECAP" t={t0} />
  </AbsoluteFill>;
};

// ================= 14. OUTRO – Tyler Town at sunset (callback) =================
export const OutroScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('t910'); const sw = useTalk(LINES, 'swipe'); const sub = W('f959', 'subscribe'); const swX = interpolate(s, [T('s906', 1) + 0.1, T('s906', 1) + 1.5], [0, 900], clamp);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 520, z: 1.0}, {t: T('t911'), x: 1250, y: 420, z: 1.2}, {t: T('j909'), x: 960, y: 520, z: 1.0}, {t: T('f958'), x: 560, y: 520, z: 1.4}, {t: T('f959'), x: 960, y: 520, z: 1.0}];
  return <AbsoluteFill style={{background: '#1a0a14'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#ff9a6a 0%, #d85a7a 35%, #5a2a6a 70%, #2a1440 100%)'}} />
      <Depth d={1.6}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><circle cx={300} cy={420} r={120} fill="#ffd27a" opacity={0.8} /></svg></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect x={860} y={330} width={760} height={470} fill="#4a3a5a" /><path d="M800,350 L1240,90 L1680,350Z" fill="#6a4a4a" /><path d="M800,350 L1240,90 L1680,350" fill="none" stroke={SNOW} strokeWidth={22} />
          {[[930, 430], [1360, 430]].map(([x, y]) => <g key={x}><rect x={x} y={y} width={180} height={150} fill="#ffd27a" /><path d={`M${x + 90},${y} V${y + 150} M${x},${y + 75} H${x + 180}`} /></g>)}<rect x={1160} y={560} width={150} height={240} fill="#7a2a2a" /></g>
        <Lights x1={800} x2={1240} y={350} sag={-60} n={14} on={0.5} /><Lights x1={1240} x2={1680} y={90} sag={60} n={14} on={0.5} />
        {s > T('t911') - 0.3 && <g transform={`translate(1240 260) rotate(-3) scale(${prog(s, T('t911') - 0.3, 0.4, Easing.out(Easing.back(1.8)))})`} stroke={INK} strokeWidth={6}><rect x={-330} y={-70} width={660} height={140} rx={14} fill="#fffdf4" /><text y={-12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill={GREEN} stroke="none">TYLER TOWN</text><text y={44} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={38} fill={RED} stroke="none">debt free by Easter (probably)</text></g>}
      </svg>
      <Floor y={800} c="#f0e6f4" top="#ffffff" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="ty6" who="tyler" x={780} y={590} L={TYLER} R={92} clipY={1080} hat={beanie(RED)} poses={[{t: 0, p: 'armsUp'}, {t: T('f957'), p: 'idle'}, {t: T('t911'), p: 'present'}, {t: T('j909'), p: 'idle'}, {t: T('f959'), p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f957'), e: 'happy'}, {t: T('t911'), e: 'smirk'}, {t: T('f959'), e: 'laugh'}]} />
        <Who id="fn13" who="finn" x={420} y={610} R={86} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'idle'}, {t: T('f957'), p: 'point'}, {t: T('j909'), p: 'idle'}, {t: T('f958'), p: 'present'}, {t: T('f959'), p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f957'), e: 'happy'}, {t: T('f958'), e: 'laugh'}]} />
        {s > T('j909') - 0.4 && <g transform={`translate(0 ${interpolate(prog(s, T('j909') - 0.4, 0.4, Easing.out(Easing.back(1.3))), [0, 1], [500, 0])})`}><Who id="jg6" who="jingles" x={1110} y={650} R={70} L={JINGLES} clipY={1080} hat={elfHat} poses={[{t: 0, p: 'present'}, {t: T('s906'), p: 'idle'}]} exprs={[{t: 0, e: 'happy'}]}
          prop={<g stroke={INK} strokeWidth={4}><rect x={-40} y={-50} width={80} height={100} fill="#f4e2b8" /><text y={6} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={22} fill={GREEN} stroke="none">NICE ✓</text></g>} /></g>}
        {s > T('s906') - 0.5 && <g transform={`translate(${interpolate(prog(s, T('s906') - 0.5, 0.3), [0, 1], [500, 0]) + swX} 0)`}><Swipe x={1640} y={500} s={0.55} talk={sw} mood="sad" /></g>}
        {s > T('f958') && <g><Piggy x={240} y={740} s={0.45} /><Moth x={240} y={640} s={1.6} crumb={false} /><g transform="translate(320 600)" stroke={INK} strokeWidth={3}><Gift x={0} y={0} w={40} c={GREEN} /></g></g>}
      </svg>
      <Snow n={50} seed={11} o={0.6} />
    </Cam>
    {s > T('f958') && s < sub && <Tag x={70} y={120} text="MOTH'S GIFT ✅" sub="1 CRUMB · PAID IN CASH · 0% INTEREST" t={T('f958') + 0.3} cps={26} color={GOLD} size={38} />}
    {s > sub && <div style={{position: 'absolute', left: 560, top: 170, transform: `translate(-50%,-50%) scale(${prog(s, sub, 0.4, Easing.out(Easing.back(1.6)))})`, padding: '28px 80px', borderRadius: 24, background: s > sub + 1.4 ? '#2a2a33' : '#ff2d2d', border: '6px solid #fff', fontFamily: S.bold, fontWeight: 900, fontSize: 72, color: '#fff'}}>{s > sub + 1.4 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>}
    {s > T('f959') + 1 && <div style={{position: 'absolute', left: 0, width: 1920, top: 300, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 30, color: '#fff'}}>education & entertainment only · not financial advice · Finn is 14</div>}
  </AbsoluteFill>;
};
export {Glow, Particles, Depth};
