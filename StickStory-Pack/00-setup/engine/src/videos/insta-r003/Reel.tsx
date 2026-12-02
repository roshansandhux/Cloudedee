// Instagram Reel r003 – "Buy now, pay later trap" (9:16). Finn + Tyler. Set: neon night mall (purple/pink),
// main graphics = phone checkout with "4 × $50" button, shopping cart, a payment calendar that fills with 4 overlapping plans.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R003_DUR = TR.duration + 0.3;
const PINK = '#ff4fd8', CYAN = '#3ff0ff', PURPLE = '#2a0f4a';

const Checkout: React.FC<{t: number; t2: number; cart: number[]}> = ({t, t2, cart}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const pulse = 1 + Math.max(0, Math.sin(s * 8)) * 0.05;
  const items: [string, string][] = [['🧥', 'Hoodie'], ['👟', 'Shoes'], ['🎧', 'Headphones']];
  return <div style={{position: 'absolute', left: 230, top: 290, width: 620, height: 880, transform: `scale(${p})`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 70, background: '#121218', border: `10px solid ${INK}`, boxShadow: `0 0 0 8px ${PINK}, 0 0 70px ${PINK}88`}} />
    <div style={{position: 'absolute', left: 34, right: 34, top: 40, bottom: 40, borderRadius: 44, background: '#fbf7ff', overflow: 'hidden', fontFamily: S.bold, color: INK}}>
      <div style={{padding: '24px 30px 10px', fontWeight: 900, fontSize: 40}}>🛍️ Checkout</div>
      {items.map(([e, n], i) => s >= cart[i] && <div key={n} style={{display: 'flex', alignItems: 'center', margin: '0 22px 12px', padding: '12px 18px', background: '#fff', borderRadius: 18, boxShadow: '0 3px 0 #ddd', transform: `scale(${prog(s, cart[i], 0.25, Easing.out(Easing.back(1.8)))})`}}>
        <div style={{fontSize: 64, marginRight: 16}}>{e}</div><div style={{flex: 1, fontWeight: 800, fontSize: 36}}>{n}</div><div style={{fontWeight: 900, fontSize: 38}}>{['$200', '$120', '$80'][i]}</div></div>)}
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 170, padding: '16px 0', textAlign: 'center', borderRadius: 24, background: '#1c1c24', color: '#fff', fontWeight: 900, fontSize: 40}}>Pay now</div>
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 40, padding: '18px 0', textAlign: 'center', borderRadius: 24, background: `linear-gradient(90deg, ${PINK}, #a64dff)`, color: '#fff', fontWeight: 900, fontSize: 38, whiteSpace: 'nowrap', transform: `scale(${pulse})`, border: `5px solid ${INK}`}}>4 easy payments ✨</div>
    </div></div>; };

const Equation: React.FC<{t: number; t2: number}> = ({t, t2}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 60, right: 60, top: 470, transform: `scale(${p})`, textAlign: 'center'}}>
    <div style={{display: 'flex', justifyContent: 'center', gap: 18}}>{[0, 1, 2, 3].map((i) => <div key={i} style={{width: 200, padding: '26px 0', background: '#fff', border: `7px solid ${INK}`, borderRadius: 22, fontFamily: 'Anton, Impact', fontSize: 80, color: PURPLE, transform: `rotate(${[-4, 3, -2, 4][i]}deg)`}}>$50</div>)}</div>
    <div style={{marginTop: 30, fontFamily: 'Anton, Impact', fontSize: 150, color: GOLD, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill'}}>= $200 STILL</div></div>; };

const Fees: React.FC<{t: number; t2: number; t3: number}> = ({t, t2, t3}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 150, top: 420, width: 780, transform: `scale(${p})`}}>
    <div style={{padding: '30px 34px', background: '#fff', border: `8px solid ${INK}`, borderRadius: 30, fontFamily: S.bold, color: INK, boxShadow: '0 16px 0 rgba(0,0,0,0.35)'}}>
      <div style={{fontWeight: 900, fontSize: 42}}>📅 Payment 3 of 4 · <span style={{color: RED}}>MISSED</span></div>
      <div style={{marginTop: 16, display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 40}}><span>Payment</span><span>$50.00</span></div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 40, color: RED}}><span>+ late fee</span><span>⚠️</span></div>
      {s > t3 && <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 40, color: '#a64dff', opacity: prog(s, t3, 0.3)}}><span>+ interest (longer plans)</span><span>📈</span></div>}
    </div>
    <div style={{position: 'absolute', right: -50, top: -130, padding: '6px 22px', border: `8px solid ${RED}`, borderRadius: 14, background: 'rgba(255,255,255,0.9)', fontFamily: 'Anton, Impact', fontSize: 80, color: RED, transform: `rotate(12deg) scale(${2 - prog(s, t + 0.5, 0.25, Easing.out(Easing.back(2)))})`, opacity: prog(s, t + 0.5, 0.2)}}>LATE</div></div>; };

/** 8-week calendar; each plan adds a coloured payment every 2 weeks (4 payments) */
const Calendar: React.FC<{t: number; t2: number; plans: number[]}> = ({t, t2, plans}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  const cols = ['#ff4fd8', '#3ff0ff', '#ffcf3a', '#76ff3a'], names = ['🧥', '👟', '🎧', '🎮'];
  return <div style={{position: 'absolute', left: 70, top: 340, width: 940, padding: 24, background: '#fbf7ff', border: `8px solid ${INK}`, borderRadius: 30, transform: `scale(${p})`, fontFamily: S.bold}}>
    <div style={{fontWeight: 900, fontSize: 40, color: INK, marginBottom: 12}}>📆 Next 8 weeks</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12}}>
      {Array.from({length: 8}, (_, w) => <div key={w} style={{height: 150, background: '#fff', border: `5px solid ${INK}`, borderRadius: 16, padding: 8, position: 'relative'}}>
        <div style={{fontWeight: 800, fontSize: 24, color: '#888'}}>wk {w + 1}</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 4}}>{plans.map((pt, k) => w % 2 === k % 2 && s > pt + w * 0.06 ? <div key={k} style={{width: 58, height: 58, borderRadius: 14, background: cols[k], border: `4px solid ${INK}`, textAlign: 'center', fontSize: 36, lineHeight: '52px'}}>{names[k]}</div> : null)}</div>
      </div>)}</div></div>; };

export const Reel003: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35; const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: `linear-gradient(180deg, #160626 0%, ${PURPLE} 50%, #4a1060 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-40 + i * 240} y={160 + (i % 2) * 60} width={160} height={1100} rx={20} fill="none" stroke={i % 2 ? CYAN : PINK} strokeWidth={5} opacity={0.22 + 0.08 * Math.sin(s * 3 + i)} />)}
        <text x={880} y={1240} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="none" stroke={PINK} strokeWidth={4} opacity={0.5 + 0.3 * Math.sin(s * 6)}>SALE</text>
      </svg>
      <Checkout t={T('f01') - 0.1} t2={T('f02') - 0.05} cart={[0.1, T('t01', 0.45), T('t01', 0.75)]} />
      <Equation t={T('f02') - 0.05} t2={T('f03') - 0.05} />
      <Fees t={T('f03') - 0.05} t2={T('t02') - 0.05} t3={T('f03', 0.55)} />
      <Calendar t={T('t02') - 0.05} t2={T('f05') - 0.05} plans={[T('t02', 0.15), T('t02', 0.35), T('t02', 0.55), T('t02', 0.8)]} />
      {s > T('f05') - 0.05 && <div style={{position: 'absolute', left: 90, right: 90, top: 470, padding: '40px 30px', background: '#fff', border: `9px solid ${INK}`, borderRadius: 36, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: PURPLE, lineHeight: 1.15, transform: `rotate(-2deg) scale(${prog(s, T('f05') - 0.05, 0.35, Easing.out(Easing.back(1.5)))})`, boxShadow: `0 0 60px ${CYAN}88`}}>
        Can't afford it <span style={{color: RED}}>today</span>?<br />Splitting it <span style={{color: RED}}>won't</span> fix that. ✂️❌</div>}
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#1a0a2a" stroke={INK} strokeWidth={8} />
        <rect x={0} y={1412} width={1080} height={16} fill={PINK} opacity={0.85} />
        <Who id="r3f" who="finn" tr={TR} x={interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 290])} y={1460} R={125} L={FINN} clipY={1920} rim={PINK}
          poses={[{t: 0, p: 'present'}, {t: T('t01'), p: 'facepalm'}, {t: T('f02'), p: 'point'}, {t: T('f03'), p: 'present'}, {t: T('t02'), p: 'think'}, {t: T('f04'), p: 'point'}, {t: T('f05'), p: 'present'}]}
          exprs={[{t: 0, e: 'happy'}, {t: T('t01'), e: 'worried'}, {t: T('f02'), e: 'focused'}, {t: T('t02'), e: 'smirk'}, {t: T('f04'), e: 'focused'}, {t: T('f05'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r3t" who="tyler" tr={TR} x={790} y={1465} R={120} L={TYLER} clipY={1920} rim={CYAN}
          poses={[{t: 0, p: 'armsUp'}, {t: T('t01', 0.5), p: 'phone'}, {t: T('f02'), p: 'shrug'}, {t: T('f03'), p: 'recoil'}, {t: T('t02'), p: 'phone'}, {t: T('f04'), p: 'headGrab'}, {t: T('f05'), p: 'slump'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f02'), e: 'focused'}, {t: T('f03'), e: 'shock'}, {t: T('t02'), e: 'worried'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'sad'}]} sweat={s > T('f04')} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('t01')} text={<>$200… OR <span style={{color: PINK}}>4 × $50</span>? 🤩</>} size={100} />
      <Big y={110} t={T('t01')} t2={T('f02')} text="ADD TO CART ×3 🛒" color={CYAN} size={110} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="SPLIT ≠ CHEAPER ✂️" color={GOLD} size={112} />
      <Big y={110} t={T('f03')} t2={T('t02')} text="MISS ONE = FEE 💸" color={RED} size={112} />
      <Big y={110} t={T('t02')} t2={T('f05')} text="4 PLANS · EVERY 2 WEEKS 😵" color={PINK} size={88} />
      <Big y={110} t={T('f05')} t2={cta} text="THE RULE 👇" color={G} size={120} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r003" top={<>SEND THIS TO A<br /><span style={{color: '#3ff0ff'}}>"PAY LATER" FRIEND 📤</span></>} button="+ FOLLOW" bg={`radial-gradient(ellipse at 50% 38%, #a64dff 0%, ${PURPLE} 55%, #0c0416 100%)`} glow="#ff4fd8" />
    <Audio src={staticFile('insta-r003/mix.wav')} />
  </AbsoluteFill>;
};
