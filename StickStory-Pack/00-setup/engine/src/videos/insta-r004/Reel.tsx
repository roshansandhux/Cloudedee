// Instagram Reel r004 – "A penny vs a million" (creator-reel-script structure: hook · clarify · proof · twist · comment CTA).
// Set: daytime game-show stage "PENNY vs MILLION" (red curtains, gold stage, spotlights). Main graphic: live scoreboard with a
// day counter and two LINEAR bars (the penny bar stays invisible until the last days – that is the lesson).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R004_DUR = TR.duration + 0.3;
const BLUE = '#2a6bff', CREAM = '#fff6dc';
const money = (v: number) => v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : `$${v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

/** scoreboard: day counter + penny value vs fixed $1M, linear bars */
const Board: React.FC<{t: number; t2: number; day: number; freeze?: boolean}> = ({t, t2, day, freeze}) => {
  const p = usePop(t, t2); if (!p) return null; const d = Math.max(1, Math.floor(day)); const penny = 0.01 * 2 ** (d - 1); const MAX = 5368709.12; const H = 520;
  const pH = Math.max(6, (penny / MAX) * H), mH = (1e6 / MAX) * H; const win = penny > 1e6;
  return <div style={{position: 'absolute', left: 70, top: 300, width: 940, transform: `scale(${p})`, fontFamily: S.bold}}>
    <div style={{padding: '16px 0', textAlign: 'center', background: INK, border: `8px solid ${GOLD}`, borderRadius: '30px 30px 0 0', color: GOLD, fontWeight: 900, fontSize: 56, letterSpacing: 2}}>
      DAY <span style={{display: 'inline-block', minWidth: 90, color: '#fff', fontFamily: 'Anton, Impact', fontSize: 72}}>{d}</span> / 30 {freeze ? '⏸' : ''}</div>
    <div style={{position: 'relative', height: H + 190, background: CREAM, border: `8px solid ${INK}`, borderTop: 'none', borderRadius: '0 0 30px 30px'}}>
      {[[0, '🪙 PENNY', penny, pH, win ? G : '#c98a2a'], [1, '💼 MILLION', 1e6, mH, BLUE]].map(([i, label, v, h, col]: any) =>
        <div key={i} style={{position: 'absolute', left: 90 + i * 430, bottom: 30, width: 330, textAlign: 'center'}}>
          <div style={{fontFamily: 'Anton, Impact', fontSize: 64, color: INK, marginBottom: 8}}>{money(v)}</div>
          <div style={{margin: '0 auto', width: 220, height: h, background: col, border: `7px solid ${INK}`, borderRadius: '18px 18px 0 0', boxShadow: win && i === 0 ? `0 0 50px ${G}` : 'none'}} />
          <div style={{marginTop: 10, fontWeight: 900, fontSize: 42, color: INK}}>{label}</div></div>)}
    </div></div>;
};

export const Reel004: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  // day counter: 1→10 during f03, 10→20 during f04, 20→30 during f05; freeze at 29 for the twist, then 30
  const day = s < T('f03') ? 1 : s < T('f04') ? interpolate(s, [T('f03'), T('f03', 0.5)], [1, 10], clamp) : s < T('f05') ? interpolate(s, [T('f04'), T('f04', 0.6)], [10, 20], clamp)
    : s < T('f06') ? interpolate(s, [T('f05'), T('f05', 0.7)], [20, 30.99], {...clamp, easing: Easing.in(Easing.quad)}) : s < T('f06', 0.45) ? 29 : 30;
  const tIn = T('t01') - 0.35; const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #7a0f1c 0%, #b8202e 45%, #5a0a14 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 135 - 20},0 Q${i * 135 + 50},700 ${i * 135 - 10},1420 L${i * 135 + 60},1420 Q${i * 135 + 120},700 ${i * 135 + 70},0Z`} fill="rgba(0,0,0,0.18)" />)}
        {[200, 880].map((x, i) => <path key={x} d={`M${x},-40 L${x - 260 + i * 120},1420 L${x + 260 - i * 120},1420Z`} fill="rgba(255,240,180,0.10)" opacity={0.7 + 0.3 * Math.sin(s * 2 + i)} />)}
      </svg>
      <Board t={T('f02', 0.4)} t2={T('f07') - 0.05} day={day} freeze={s > T('f06') && s < T('f06', 0.45)} />
      {s > T('t01') && s < T('f02', 0.4) && <div style={{position: 'absolute', left: 300, top: 420, width: 480, height: 330, transform: `rotate(-4deg) scale(${prog(s, T('t01'), 0.35, Easing.out(Easing.back(1.6)))})`}}>
        <div style={{position: 'absolute', left: 170, top: -40, width: 140, height: 70, border: `14px solid ${INK}`, borderBottom: 'none', borderRadius: '30px 30px 0 0'}} />
        <div style={{position: 'absolute', inset: 0, background: '#4a3020', border: `9px solid ${INK}`, borderRadius: 30, textAlign: 'center', lineHeight: '310px', fontFamily: 'Anton, Impact', fontSize: 90, color: G}}>$1,000,000</div></div>}
      {s > T('f07') - 0.05 && <div style={{position: 'absolute', left: 90, right: 90, top: 430, padding: '40px 30px', background: CREAM, border: `9px solid ${INK}`, borderRadius: 36, textAlign: 'center', fontFamily: S.bold, transform: `rotate(-1.5deg) scale(${prog(s, T('f07') - 0.05, 0.35, Easing.out(Easing.back(1.5)))})`}}>
        <div style={{fontWeight: 900, fontSize: 76, color: INK, lineHeight: 1.1}}>START <span style={{color: '#1f9a4a'}}>EARLY</span>.<br />DON'T <span style={{color: RED}}>QUIT</span>.</div>
        <div style={{marginTop: 18, fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: '#5a5a66'}}>real investing grows way slower · never guaranteed</div></div>}
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#e0a92a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={45 + i * 90} cy={1440} r={10} fill={s % 0.6 < 0.3 === (i % 2 === 0) ? '#fff6a8' : '#a8701a'} />)}
        <Who id="r4f" who="finn" tr={TR} x={interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 290])} y={1460} R={125} L={FINN} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('t01'), p: 'shrug'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('t02'), p: 'think'}, {t: T('f05'), p: 'armsUp'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'point'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('t01'), e: 'happy'}, {t: T('t02'), e: 'smirk'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'focused'}, {t: T('f07'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r4t" who="tyler" tr={TR} x={790} y={1465} R={120} L={TYLER} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'armsUp'}, {t: T('f02'), p: 'holdCup'}, {t: T('t02'), p: 'armsUp'}, {t: T('t03'), p: 'point'}, {t: T('f05', 0.6), p: 'recoil'}, {t: T('t04'), p: 'headGrab'}, {t: T('f07'), p: 'slump'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f03'), e: 'smirk'}, {t: T('t02'), e: 'laugh'}, {t: T('f05', 0.6), e: 'shock'}, {t: T('f07'), e: 'sad'}]} sweat={s > T('f05', 0.6)} /></g>}
      </svg>
      <Hook text={<>1¢ <span style={{color: G}}>&gt;</span> $1,000,000<span style={{color: GOLD}}>?!</span></>} t2={T2('f01') + 0.15} y={340} size={130} />
      <Big y={110} t={T('t01')} t2={T('f02')} text="TYLER TAKES THE $1M 💼" color={'#9ad7ff'} size={96} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="1¢ × 2 EVERY DAY 📈" color={GOLD} size={108} />
      <Big y={110} t={T('f03')} t2={T('t03')} text="…SLOWWW 🐢" color="#fff" size={120} />
      <Big y={110} t={T('t03')} t2={T('f05')} text="STILL LOSING 😬" color={RED} size={120} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="DAY 30: $5.37 MILLION 🤯" color={G} size={92} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="HALF CAME ON THE LAST DAY" color={GOLD} size={88} />
      <Big y={110} t={T('f07')} t2={cta} text="THE COMPOUNDING RULE 👇" color="#fff" size={96} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r004" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"PENNY"</span><br />IF YOU'D TAKE IT 🪙</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #e0303e 0%, #7a0f1c 55%, #2a0408 100%)" glow="#2a6bff" />
    <Audio src={staticFile('insta-r004/mix.wav')} />
  </AbsoluteFill>;
};
