// Instagram Reel r005 – "The 24-hour rule" (hook · clarify · proof · twist · comment CTA). Finn + Grandma Ruth (in a dressing gown).
// Set: Finn's bedroom at 2 a.m. – dark blue, moonlit window, glowing digital clock. Graphics: 2 a.m. cart, hourglass, calculator,
// reminder notification, fake countdown timer, "guilt-free" stamp.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R005_DUR = TR.duration + 0.3;
const NIGHT = '#0d1433', MOON = '#fff2c4', CYAN = '#6ee7ff';
const RUTH_ROBE = {...RUTH, hoodie: ['#d98ac0', '#a3528a', '#f4b8de'] as [string, string, string]};

const Cart: React.FC<{t: number; t2: number; meh?: number}> = ({t, t2, meh = 1e9}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  const items: [string, string, string][] = [['🐱', 'LED cat-ear headphones', '$59'], ['🛋️', 'Inflatable couch', '$64'], ['🚽', 'Glow-in-the-dark toilet seat', '$52']];
  return <div style={{position: 'absolute', left: 200, top: 330, width: 680, transform: `scale(${p})`, fontFamily: S.bold}}>
    <div style={{padding: '26px 26px 20px', background: '#151a2e', border: `9px solid ${INK}`, borderRadius: 60, boxShadow: `0 0 80px ${CYAN}55`}}>
      <div style={{background: '#f6f8ff', borderRadius: 36, padding: '22px 22px 14px'}}>
        <div style={{fontWeight: 900, fontSize: 40, color: INK, marginBottom: 14}}>🛒 Your cart · 2:07 AM</div>
        {items.map(([e, n, pr], i) => { const m = s > meh + i * 0.25; return <div key={n} style={{position: 'relative', display: 'flex', alignItems: 'center', padding: '12px 14px', marginBottom: 10, background: '#fff', borderRadius: 18, boxShadow: '0 3px 0 #dde', opacity: m ? 0.5 : 1}}>
          <div style={{fontSize: 56, marginRight: 14}}>{e}</div><div style={{flex: 1, fontWeight: 800, fontSize: 32, color: INK}}>{n}</div><div style={{fontWeight: 900, fontSize: 36, color: RED}}>{pr}</div>
          {m && <div style={{position: 'absolute', right: 110, top: 8, fontSize: 54, transform: `scale(${prog(s, meh + i * 0.25, 0.2, Easing.out(Easing.back(2)))})`}}>🤔</div>}</div>; })}
      </div></div></div>; };

const Hourglass: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const f = interpolate(s, [t, t2], [0, 1], clamp);
  return <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><g transform={`translate(540 720) scale(${p}) rotate(${Math.sin(s * 2) * 3})`} stroke={INK} strokeWidth={10} strokeLinejoin="round">
    <rect x={-190} y={-330} width={380} height={50} rx={16} fill="#c98a3a" /><rect x={-190} y={280} width={380} height={50} rx={16} fill="#c98a3a" />
    <path d="M-150,-280 L150,-280 Q150,-120 20,0 Q150,120 150,280 L-150,280 Q-150,120 -20,0 Q-150,-120 -150,-280Z" fill="rgba(200,240,255,0.35)" />
    <path d={`M${-130 + 110 * f},${-260 + 230 * f} L${130 - 110 * f},${-260 + 230 * f} L15,-20 L-15,-20Z`} fill={GOLD} stroke="none" />
    <path d={`M-140,270 L140,270 L${120 - 80 * f},${270 - 200 * f} L${-120 + 80 * f},${270 - 200 * f}Z`} fill={GOLD} stroke="none" />
    <text y={420} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">24 HOURS</text></g></svg>; };

const Calc: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const r = s > t + 1.6;
  return <div style={{position: 'absolute', left: 230, top: 330, width: 620, padding: 30, background: '#2d3350', border: `9px solid ${INK}`, borderRadius: 40, transform: `rotate(-3deg) scale(${p})`, fontFamily: S.bold}}>
    <div style={{padding: '22px 26px', background: '#bfe8c0', border: `6px solid ${INK}`, borderRadius: 18, textAlign: 'right', fontFamily: 'Anton, Impact', color: INK}}>
      <div style={{fontSize: 52}}>$50 × 2 × 52 weeks</div><div style={{fontSize: 110, color: r ? '#b4141e' : INK}}>{r ? '= $5,200' : '= …'}</div></div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 22}}>{'789÷456×123−0.=+'.split('').map((k) => <div key={k} style={{height: 80, background: '#e6e8f2', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'center', lineHeight: '70px', fontSize: 44, fontWeight: 900, color: INK}}>{k}</div>)}</div></div>; };

const Reminder: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const drop = interpolate(s, [t + 0.8, t + 1.2], [-300, 0], {...clamp, easing: Easing.out(Easing.back(1.5))});
  return <div style={{position: 'absolute', left: 120, right: 120, top: 380, transform: `scale(${p})`, fontFamily: S.bold}}>
    <div style={{padding: '30px 34px', background: '#f6f8ff', border: `8px solid ${INK}`, borderRadius: 34, textAlign: 'center'}}>
      <div style={{fontSize: 46, fontWeight: 900, color: INK}}>✅ Saved to cart</div><div style={{fontSize: 34, color: '#5a6478', fontWeight: 700}}>app closed · see you tomorrow</div></div>
    <div style={{marginTop: 30, padding: '24px 30px', background: '#fff', border: `7px solid ${INK}`, borderRadius: 30, boxShadow: '0 12px 0 rgba(0,0,0,0.3)', transform: `translateY(${drop}px)`, display: 'flex', alignItems: 'center'}}>
      <div style={{fontSize: 64, marginRight: 20}}>⏰</div><div><div style={{fontWeight: 900, fontSize: 38, color: INK}}>Tomorrow · 9:00 AM</div><div style={{fontWeight: 700, fontSize: 32, color: '#5a6478'}}>Still want the toilet seat?</div></div></div></div>; };

const Timer: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const left = Math.max(0, 599 - Math.floor((s - t) * 3)); const mm = Math.floor(left / 60), ss = left % 60;
  return <div style={{position: 'absolute', left: 140, right: 140, top: 400, transform: `scale(${p * (1 + 0.03 * Math.sin(s * 14))})`, textAlign: 'center', fontFamily: S.bold}}>
    <div style={{padding: '24px 0', background: RED, border: `9px solid ${INK}`, borderRadius: 30, color: '#fff'}}><div style={{fontWeight: 900, fontSize: 48}}>⚠️ HURRY! DEAL ENDS IN</div>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 170, lineHeight: 1.1}}>{String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}</div></div>
    {s > t + 1.6 && <div style={{position: 'absolute', right: 20, top: 360, padding: '6px 22px', border: `8px solid ${GOLD}`, borderRadius: 14, background: INK, fontFamily: 'Anton, Impact', fontSize: 72, color: GOLD, transform: `rotate(10deg) scale(${2 - prog(s, t + 1.6, 0.25, Easing.out(Easing.back(2)))})`}}>BUILT TO RUSH YOU</div>}</div>; };

export const Reel005: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const rIn = T('r01') - 0.35; const ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: `linear-gradient(180deg, #060a1e 0%, ${NIGHT} 55%, #1a2350 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={700} y={250} width={300} height={260} rx={12} fill="#0a1030" stroke="#2a3466" strokeWidth={10} />
        <circle cx={850} cy={350} r={60} fill={MOON} opacity={0.9} /><circle cx={875} cy={335} r={52} fill="#0a1030" />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={60 + (i * 97) % 300} r={3} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(s * 2 + i))} />)}
        <rect x={60} y={260} width={210} height={90} rx={14} fill="#05070f" stroke="#2a3466" strokeWidth={6} />
        <text x={165} y={325} textAnchor="middle" fontFamily="Anton, Impact" fontSize={62} fill={RED} opacity={Math.sin(s * 4) > -0.6 ? 1 : 0.4}>2:07</text>
        <ellipse cx={290} cy={1200} rx={420} ry={260} fill={`${CYAN}`} opacity={0.06} />
      </svg>
      <Cart t={T('r01') - 0.1} t2={T('f02') + 0.1} />
      <Hourglass t={T('f02') + 0.1} t2={T('f03') - 0.05} />
      <Calc t={T('f03') - 0.05} t2={T('f04') - 0.05} />
      <Reminder t={T('f04') - 0.05} t2={T('r03') - 0.05} />
      <Timer t={T('r03') - 0.05} t2={T('f05') - 0.05} />
      <Cart t={T('f05') - 0.05} t2={T('f06') - 0.05} meh={T('f05', 0.4)} />
      {s > T('f06') - 0.05 && <div style={{position: 'absolute', left: 150, right: 150, top: 520, padding: '30px 0', textAlign: 'center', background: G, border: `10px solid ${INK}`, borderRadius: 34, fontFamily: 'Anton, Impact', fontSize: 108, color: INK, transform: `rotate(-4deg) scale(${prog(s, T('f06') - 0.05, 0.35, Easing.out(Easing.back(1.8)))})`}}>GUILT-FREE ✅</div>}
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#141a3a" stroke={INK} strokeWidth={8} />
        <rect x={-40} y={1330} width={560} height={110} rx={30} fill="#3a4a8a" stroke={INK} strokeWidth={8} /><rect x={-20} y={1300} width={200} height={70} rx={30} fill="#eef0ff" stroke={INK} strokeWidth={6} />
        <Who id="r5f" who="finn" tr={TR} x={interpolate(prog(s, rIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 290])} y={1460} R={125} L={FINN} clipY={1920} rim={CYAN}
          poses={[{t: 0, p: 'phone'}, {t: T('r01'), p: 'recoil'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'phone'}, {t: T('r03'), p: 'headGrab'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'armsUp'}]}
          exprs={[{t: 0, e: 'happy'}, {t: T('r01'), e: 'shock'}, {t: T('f02'), e: 'focused'}, {t: T('r02'), e: 'laugh'}, {t: T('r03'), e: 'worried'}, {t: T('f05'), e: 'smirk'}, {t: T('f06'), e: 'laugh'}]} />
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r5r" who="ruth" tr={TR} x={790} y={1470} R={118} L={RUTH_ROBE} clipY={1920} rim={MOON}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'holdCup'}, {t: T('r02'), p: 'armsUp'}, {t: T('f04'), p: 'holdCup'}, {t: T('r03'), p: 'point'}, {t: T('f05'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('r02'), e: 'laugh'}, {t: T('f04'), e: 'happy'}, {t: T('r03'), e: 'smirk'}, {t: T('f06'), e: 'laugh'}]} /></g>}
      </svg>
      <Hook text={<>STOP BUYING STUFF<br />AT <span style={{color: RED}}>2 AM</span> 🌙</>} t2={T2('f01') + 0.15} y={430} size={118} />
      <Big y={110} t={T('r01')} t2={T('f02')} text="GRANDMA CAUGHT ME 👀" color={MOON} size={100} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="THE 24-HOUR RULE ⏳" color={GOLD} size={108} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="$5,200 A YEAR 😳" color={RED} size={120} />
      <Big y={110} t={T('f04')} t2={T('r03')} text="CART → CLOSE → WAIT" color={CYAN} size={100} />
      <Big y={110} t={T('r03')} t2={T('f05')} text="FAKE URGENCY ⏱️" color={RED} size={116} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="NEXT DAY: MEH 🤷" color={GOLD} size={116} />
      <Big y={110} t={T('f06')} t2={cta} text="STILL WANT IT? BUY IT" color={G} size={100} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r005" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"WAIT"</span><br />IF YOU'RE TRYING IT ⏳</>} button="+ FOLLOW" bg={`radial-gradient(ellipse at 50% 38%, #3a4ab8 0%, ${NIGHT} 60%, #03050f 100%)`} glow="#6ee7ff" />
    <Audio src={staticFile('insta-r005/mix.wav')} />
  </AbsoluteFill>;
};
