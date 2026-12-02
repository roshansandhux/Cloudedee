// Instagram Reel r002 – "The $20-a-week emergency fund" (9:16). Finn + Grandma Ruth. Set: warm kitchen at sunset,
// main graphic = a glass savings jar that fills week by week (52 × $20 = $1,040). Music lofi_chill.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Money} from '../ai-trillion-day/kit';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R002_DUR = TR.duration + 0.3;
const CREAM = '#fff4e0', ORANGE = '#ff8a3a';

const Car: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const shake = s < t + 1.2 ? Math.sin(s * 60) * 6 : 0;
  return <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><g transform={`translate(${540 + shake} 760) scale(${p})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    {[0, 1, 2].map((i) => <circle key={i} cx={150 + i * 40} cy={-190 - ((s * 80 + i * 60) % 180)} r={40 + i * 10} fill="#9a9aa6" opacity={0.75} stroke="none" />)}
    <path d="M-300,40 L-300,-60 Q-280,-90 -230,-95 L-150,-190 Q-130,-210 -90,-210 L120,-210 Q160,-210 180,-185 L250,-95 Q300,-90 310,-60 L310,40Z" fill="#3a8ad6" />
    <path d="M-120,-180 L-50,-180 L-50,-100 L-180,-100Z M-20,-180 L110,-180 L170,-100 L-20,-100Z" fill="#bfe6ff" />
    <circle cx={-170} cy={40} r={62} fill="#2a2a30" /><circle cx={-170} cy={40} r={24} fill="#c8c8d0" /><circle cx={190} cy={40} r={62} fill="#2a2a30" /><circle cx={190} cy={40} r={24} fill="#c8c8d0" />
    <rect x={260} y={-70} width={50} height={26} rx={8} fill="#ffe27a" />
  </g></svg>; };

const Bill: React.FC<{t: number; t2: number}> = ({t, t2}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 560, top: 470, width: 400, padding: '20px 26px', background: '#fff', border: `7px solid ${INK}`, borderRadius: 8, transform: `rotate(6deg) scale(${p})`, boxShadow: '0 14px 0 rgba(0,0,0,0.3)', fontFamily: S.bold, fontWeight: 800, color: INK}}>
    <div style={{fontSize: 34}}>🔧 REPAIR SHOP</div><div style={{fontSize: 26, color: '#6a6a72', margin: '6px 0'}}>alternator + labour</div>
    <div style={{borderTop: '4px dashed #aaa', paddingTop: 8, fontFamily: 'Anton, Impact', fontSize: 84, color: RED}}>$500.00</div></div>; };

const Card: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const up = interpolate(s, [t + 0.4, t + 2.4], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 200, top: 420, width: 680, height: 420, transform: `rotate(-5deg) scale(${p})`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: 'linear-gradient(135deg,#3a3a48,#14141c)', border: `8px solid ${INK}`, boxShadow: '0 18px 0 rgba(0,0,0,0.35)'}} />
    <div style={{position: 'absolute', left: 50, top: 70, width: 110, height: 80, borderRadius: 14, background: GOLD, border: `5px solid ${INK}`}} />
    <div style={{position: 'absolute', left: 50, top: 210, fontFamily: 'Montserrat', fontWeight: 800, fontSize: 46, color: '#ddd', letterSpacing: 6}}>•••• •••• 4821</div>
    <div style={{position: 'absolute', right: 40, top: 40, padding: '6px 18px', background: RED, border: `5px solid ${INK}`, borderRadius: 14, fontFamily: 'Anton, Impact', fontSize: 56, color: '#fff', transform: `translateY(${-up * 40}px)`}}>INTEREST ⬆</div></div>; };

/** glass jar that fills from `fill` 0..1, with a label and a counter */
const Jar: React.FC<{t: number; t2: number; fillT: number; locked?: number}> = ({t, t2, fillT, locked = 1e9}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  const fill = interpolate(s, [fillT, fillT + 2.6], [0.04, 0.92], {...clamp, easing: Easing.inOut(Easing.cubic)}); const wk = Math.round(interpolate(s, [fillT, fillT + 2.6], [0, 52], clamp)); const H = 560;
  return <div style={{position: 'absolute', left: 290, top: 330, width: 500, height: 700, transform: `scale(${p})`}}>
    <svg width={500} height={700} style={{position: 'absolute', overflow: 'visible'}}>
      <defs><clipPath id="jar2"><path d="M60,120 Q40,140 40,200 L40,620 Q40,680 100,680 L400,680 Q460,680 460,620 L460,200 Q460,140 440,120Z" /></clipPath></defs>
      <rect x={70} y={40} width={360} height={80} rx={18} fill={s > locked ? '#c9971a' : '#7a7a86'} stroke={INK} strokeWidth={8} />
      <g clipPath="url(#jar2)"><rect x={0} y={680 - H * fill} width={500} height={H} fill="#6ed46a" />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={70 + (i * 97) % 370} cy={660 - ((i * 53) % Math.max(10, H * fill - 20))} r={30} fill={GOLD} stroke={INK} strokeWidth={5} opacity={fill > 0.1 ? 1 : 0} />)}</g>
      <path d="M60,120 Q40,140 40,200 L40,620 Q40,680 100,680 L400,680 Q460,680 460,620 L460,200 Q460,140 440,120Z" fill="rgba(200,240,255,0.25)" stroke={INK} strokeWidth={9} />
      <path d="M80,220 L80,560" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6} />
      {s > locked && <g transform={`translate(250 80) scale(${prog(s, locked, 0.3, Easing.out(Easing.back(2)))})`}><rect x={-60} y={-10} width={120} height={100} rx={16} fill={GOLD} stroke={INK} strokeWidth={7} /><path d="M-36,-10 L-36,-50 Q-36,-90 0,-90 Q36,-90 36,-50 L36,-10" fill="none" stroke={INK} strokeWidth={14} /></g>}
    </svg>
    <div style={{position: 'absolute', left: 90, top: 260, width: 320, padding: '10px 0', background: CREAM, border: `6px solid ${INK}`, borderRadius: 14, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 38, color: INK, transform: 'rotate(-3deg)'}}>EMERGENCY<br />FUND 🫙</div>
    {s >= fillT && <div style={{position: 'absolute', left: -40, right: -40, top: 710, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: '#fff', WebkitTextStroke: '4px #000', paintOrder: 'stroke fill'}}>week {wk} · ${(wk * 20).toLocaleString('en-US')}</div>}
  </div>; };

const AutoSave: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const on = s > t + 0.9; const fly = interpolate(s, [t + 1.3, t + 2.3], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 140, top: 380, width: 800, transform: `scale(${p})`}}>
    <div style={{padding: '30px 36px', background: '#fff', border: `8px solid ${INK}`, borderRadius: 34, boxShadow: '0 16px 0 rgba(0,0,0,0.3)', fontFamily: S.bold, color: INK}}>
      <div style={{fontWeight: 900, fontSize: 46}}>🔁 Automatic transfer</div>
      <div style={{display: 'flex', alignItems: 'center', marginTop: 18}}><div style={{flex: 1, fontWeight: 800, fontSize: 38}}>$20 every payday</div>
        <div style={{width: 150, height: 80, borderRadius: 40, background: on ? G : '#c8c8d0', border: `6px solid ${INK}`, position: 'relative'}}><div style={{position: 'absolute', top: 4, left: on ? 74 : 4, width: 60, height: 60, borderRadius: 30, background: '#fff', border: `5px solid ${INK}`}} /></div></div>
      <div style={{marginTop: 22, display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 34}}><span>🏦 Checking</span><span style={{color: '#1f9a4a'}}>🔒 Savings</span></div>
      <div style={{position: 'relative', height: 70}}><div style={{position: 'absolute', top: 10, left: `${8 + fly * 62}%`, fontSize: 50}}>💵</div></div>
    </div></div>; };

export const Reel002: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const ruthIn = T('r01') - 0.35; const ry = interpolate(prog(s, ruthIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffcf8a 0%, #ffad6a 40%, #e8784a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 96} y={0} width={44} height={1000} fill="rgba(255,255,255,0.10)" />)}
        <rect x={40} y={1000} width={1000} height={22} fill="#a8643a" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={80 + i * 230} y={920} width={70} height={80} rx={10} fill={['#7ad0ff', '#ff9ab8', '#b8f07a', '#ffe27a'][i]} stroke={INK} strokeWidth={6} />)}
      </svg>
      <Car t={T('f01') - 0.1} t2={T2('f01') + 0.1} />
      <Bill t={T('f01', 0.55)} t2={T2('f01') + 0.1} />
      <Card t={T('f02') - 0.1} t2={T2('f02') + 0.15} />
      <Jar t={T('r01') - 0.1} t2={T('r03') - 0.05} fillT={T('r02', 0.4)} />
      <AutoSave t={T('r03') - 0.05} t2={T('f05') - 0.05} />
      <Jar t={T('f05') - 0.05} t2={cta} fillT={-10} locked={T('f05', 0.3)} />
      {s > T('f05', 0.55) && <div style={{position: 'absolute', left: 690, top: 760, padding: '12px 26px', background: RED, border: `7px solid ${INK}`, borderRadius: 16, fontFamily: 'Anton, Impact', fontSize: 66, color: '#fff', textAlign: 'center', lineHeight: 1.05, transform: `rotate(8deg) scale(${prog(s, T('f05', 0.55), 0.3, Easing.out(Easing.back(2)))})`}}>🏷️ SALE ≠<br />EMERGENCY</div>}
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#b5683e" stroke={INK} strokeWidth={8} />
        {Array.from({length: 7}, (_, i) => <line key={i} x1={i * 180} y1={1420} x2={i * 180 - 120} y2={1920} stroke="#8a4a2a" strokeWidth={6} />)}
        <Who id="r2f" who="finn" tr={TR} x={interpolate(prog(s, ruthIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 290])} y={1460} R={125} L={FINN} clipY={1920}
          poses={[{t: 0, p: 'present'}, {t: T('f01', 0.5), p: 'headGrab'}, {t: T('f02'), p: 'shrug'}, {t: T('f03'), p: 'recoil'}, {t: T('f04'), p: 'armsUp'}, {t: T('r03'), p: 'think'}, {t: T('f05'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f01', 0.5), e: 'shock'}, {t: T('f02'), e: 'worried'}, {t: T('r01'), e: 'focused'}, {t: T('f03'), e: 'worried'}, {t: T('f04'), e: 'laugh'}, {t: T('r03'), e: 'happy'}, {t: T('f05'), e: 'smirk'}]} sweat={s > T('f01', 0.5) && s < T('r01')} />
        {s > ruthIn && <g transform={`translate(0 ${ry})`}><Who id="r2r" who="ruth" tr={TR} x={790} y={1470} R={118} L={RUTH} clipY={1920}
          poses={[{t: 0, p: 'present'}, {t: T('f03'), p: 'holdCup'}, {t: T('r02'), p: 'point'}, {t: T('f04'), p: 'holdCup'}, {t: T('r03'), p: 'phone'}, {t: T('f05'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'happy'}, {t: T('r02'), e: 'focused'}, {t: T('f04'), e: 'laugh'}, {t: T('r03'), e: 'focused'}, {t: T('f05'), e: 'smirk'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('f02')} text={<>SURPRISE: <span style={{color: RED}}>$500</span> REPAIR 🚗💥</>} size={88} />
      <Big y={110} t={T('f02')} t2={T('r01')} text="→ CREDIT CARD 💳📈" color={RED} size={104} />
      <Big y={110} t={T('r01')} t2={T('f03')} text="EMERGENCY FUND 🫙" color={G} size={110} />
      <Big y={110} t={T('f03')} t2={T('r02', 0.35)} text="$1,000 AT ONCE?! 😰" color={GOLD} size={110} />
      <Big y={110} t={T('r02', 0.35)} t2={T('f04')} text={<>$20/WEEK = <span style={{color: G}}><Money from={0} to={1040} t={T('r02', 0.4)} d={2.6} /></span>/YEAR</>} size={90} />
      <Big y={110} t={T('f04')} t2={T('r03')} text="= 2 SNACKS + A DRINK 🍫🥤" color={GOLD} size={92} />
      <Big y={110} t={T('r03')} t2={T('f05')} text="AUTO-SAVE ON PAYDAY 🔁" color={G} size={96} />
      <Big y={110} t={T('f05')} t2={cta} text="ONLY REAL EMERGENCIES 🔒" color={ORANGE} size={94} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r002" top={<>SAVE THIS 📌<br /><span style={{color: '#ffcf3a'}}>NEW TIP EVERY DAY</span></>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #ff9a4a 0%, #b8462a 55%, #3a140c 100%)" glow="#ff8a3a" />
    <Audio src={staticFile('insta-r002/mix.wav')} />
  </AbsoluteFill>;
};
