// Instagram Reel r009 – PARABLE "Why is the Fed raising rates? One apple village explains it." Finn narrates; Tyler (borrower) + Ruth (village elder).
// Set: autumn apple village (orange sky, orchard hills, little bank). Graphics: 100-apple grid + coin bags, bank sign LOANS 1% → 8%,
// apple price tag $1 → $3 (INFLATION) → cools to $1.50, slow apple stand, real-life Fed card, "what it means for you" cards.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R009_DUR = TR.duration + 0.3;
const CARD = '#fff8ec', APPLE = '#e8323e';
const FINN_A = {...FINN, hoodie: ['#c86a1a', '#7a3a0a', '#f0a050'] as [string, string, string]};
const TYLER_A = {...TYLER, hoodie: ['#3a7ad8', '#1a4a9a', '#7ab0ff'] as [string, string, string]};
const RUTH_A = {...RUTH, hoodie: ['#7a3a8a', '#4a1a5a', '#b07ac0'] as [string, string, string]};

const Apple: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 14}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={APPLE} stroke={INK} strokeWidth={3} /><path d={`M0,${-r} l3,${-r * 0.5}`} stroke="#5a3a1a" strokeWidth={3} /><ellipse cx={r * 0.4} cy={-r * 1.1} rx={r * 0.4} ry={r * 0.2} fill="#3fa85a" /></g>;

const Pop: React.FC<{t: number; t2: number; top?: number; children: React.ReactNode; rot?: number}> = ({t, t2, top = 360, children, rot = -2}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = CARD): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)'});

const BankSign: React.FC<{t: number; t2: number; flip: number}> = ({t, t2, flip}) => { const {s} = useSec(); const hi = s >= flip; const f = prog(s, flip, 0.3, Easing.out(Easing.back(2)));
  return <Pop t={t} t2={t2} top={360}><div style={{...box('#f4e2c0')}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 64}}>🏦 VILLAGE BANK</div>
    <div style={{marginTop: 14, padding: '14px 0', background: hi ? RED : G, border: `7px solid ${INK}`, borderRadius: 20, fontFamily: 'Anton, Impact', fontSize: 120, color: hi ? '#fff' : INK, transform: hi ? `rotateX(${(1 - f) * 90}deg)` : 'none'}}>LOANS {hi ? '8%' : '1%'} {hi ? '⬆' : '🎉'}</div>
    <div style={{marginTop: 12, fontWeight: 800, fontSize: 34, color: '#5a5a66'}}>{hi ? 'borrowing now costs more' : 'borrowing is super cheap'}</div></div></Pop>; };

const PriceTag: React.FC<{t: number; t2: number; from: number; to: number; label?: string; color?: string}> = ({t, t2, from, to, label, color = RED}) => { const {s} = useSec(); const v = interpolate(s, [t + 0.4, t + 1.6], [from, to], clamp);
  return <Pop t={t} t2={t2} top={380} rot={3}><div style={{...box()}}>
    <div style={{fontSize: 120}}>🍎</div><div style={{fontFamily: 'Anton, Impact', fontSize: 150, color, lineHeight: 1}}>${v.toFixed(2)}</div>
    {label && <div style={{marginTop: 10, display: 'inline-block', padding: '6px 24px', background: color, border: `6px solid ${INK}`, borderRadius: 14, fontFamily: 'Anton, Impact', fontSize: 64, color: '#fff'}}>{label}</div>}</div></Pop>; };

export const Reel009: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const pGrid = usePop(T('f02') - 0.05, T('f03') - 0.05);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #ff9a4a 0%, #ffc47a 45%, #ffe2a8 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d="M-50,1200 Q250,1000 540,1150 T1130,1120 L1130,1420 L-50,1420Z" fill="#c8a040" stroke={INK} strokeWidth={6} />
        {[[120, 1180], [330, 1130], [760, 1150], [960, 1170]].map(([x, y], i) => <g key={i}><rect x={x - 12} y={y - 10} width={24} height={110} fill="#6a3a1a" stroke={INK} strokeWidth={5} /><circle cx={x} cy={y - 50} r={80} fill="#d86a1a" stroke={INK} strokeWidth={6} />
          {[[-30, -70], [25, -40], [-10, -20], [40, -85]].map(([dx, dy], j) => <Apple key={j} x={x + dx} y={y + dy} r={11} />)}</g>)}
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${(i * 97 + s * 40 * (i % 3 + 1)) % 1100},${(i * 151 + s * 90) % 1400} q10,-8 20,0 q-10,8 -20,0`} fill={['#d86a1a', '#c8502a', '#e8a030'][i % 3]} stroke={INK} strokeWidth={2} />)}
      </svg>
      {pGrid > 0 && <div style={{position: 'absolute', left: 140, right: 140, top: 350, transform: `scale(${pGrid})`}}><div style={{...box()}}>
        <svg width={700} height={420}>{Array.from({length: 100}, (_, i) => <Apple key={i} x={50 + (i % 10) * 66} y={36 + Math.floor(i / 10) * 40} r={15} />)}</svg>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 66}}>100 APPLES A YEAR · 💰💰💰</div></div></div>}
      <BankSign t={T('f03') - 0.05} t2={T('t01') + 0.6} flip={1e9} />
      <PriceTag t={T('f04') - 0.05} t2={T('f05') - 0.05} from={1} to={3} label="INFLATION" />
      <BankSign t={T('f05') - 0.05} t2={T('f06') - 0.05} flip={T('f05', 0.6)} />
      <PriceTag t={T('f06') - 0.05} t2={T('f07') - 0.05} from={3} to={1.5} label="COOLING ❄️" color="#2a8ad8" />
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05} top={380}><div style={{...box('#f4e2c0')}}>
        <div style={{fontSize: 110}}>🍎🧺</div><div style={{fontFamily: 'Anton, Impact', fontSize: 92}}>SLOW DAY 😕</div>
        <div style={{fontWeight: 800, fontSize: 38, marginTop: 8}}>fewer buyers · fewer new jobs</div><div style={{fontWeight: 800, fontSize: 34, color: '#5a5a66'}}>it works slowly – and it stings</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={T('f09') - 0.05} top={380}><div style={{...box()}}>
        <div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 96, lineHeight: 1.1}}>THE FED · DEC 8–9</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 80, color: RED}}>expected: +0.25% ⬆</div>
        <div style={{fontWeight: 700, fontSize: 26, color: '#8a8a96', marginTop: 8}}>most economists in a Reuters poll · not a done deal</div></div></Pop>
      <Pop t={T('f09') - 0.05} t2={cta} top={380} rot={0}><div style={{display: 'flex', gap: 22}}>
        <div style={{...box('#ffe0de'), flex: 1}}><div style={{fontSize: 90}}>💳</div><div style={{fontFamily: 'Anton, Impact', fontSize: 60}}>CARD INTEREST</div><div style={{fontFamily: 'Anton, Impact', fontSize: 90, color: RED}}>⬆</div></div>
        <div style={{...box('#dcf8e4'), flex: 1}}><div style={{fontSize: 90}}>🏦</div><div style={{fontFamily: 'Anton, Impact', fontSize: 60}}>SAVINGS PAY</div><div style={{fontFamily: 'Anton, Impact', fontSize: 90, color: '#1f9a4a'}}>⬆</div></div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1400} width={1080} height={520} fill="#8a5a2a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 8}, (_, i) => <rect key={i} x={i * 140} y={1400} width={70} height={520} fill="rgba(0,0,0,0.08)" />)}
        <Who id="r9f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_A} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'present'}, {t: T('f04'), p: 'headGrab'}, {t: T('f05'), p: 'point'}, {t: T('f07'), p: 'shrug'}, {t: T('f08'), p: 'present'}, {t: T('f09'), p: 'point'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'focused'}, {t: T('f07'), e: 'worried'}, {t: T('f08'), e: 'focused'}, {t: T('f09'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r9t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_A} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'armsUp'}, {t: T('f04'), p: 'holdCup'}, {t: T('r01'), p: 'recoil'}, {t: T('f06'), p: 'think'}, {t: T('f07'), p: 'slump'}, {t: T('f09'), p: 'point'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f04'), e: 'happy'}, {t: T('r01'), e: 'shock'}, {t: T('f06'), e: 'focused'}, {t: T('f07'), e: 'sad'}, {t: T('f09'), e: 'happy'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r9r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_A} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f06'), p: 'holdCup'}, {t: T('f09'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f06'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY IS THE FED<br />RAISING <span style={{color: RED}}>RATES</span>? 🍎</>} t2={T2('f01') + 0.15} y={420} size={118} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE APPLE VILLAGE 🍎" color="#fff" size={104} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="CHEAP BORROWING 🎉" color={G} size={104} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="TOO MANY COINS 💰" color={RED} size={108} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="THE ELDER'S ONE MOVE" color="#fff" size={100} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="LESS BORROWING ❄️" color="#2a6ad8" size={108} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE CATCH 😬" color={RED} size={120} />
      <Big y={110} t={T('f08')} t2={T('f09')} text="REAL LIFE 📰" color="#fff" size={124} />
      <Big y={110} t={T('f09')} t2={cta} text="WHAT IT MEANS FOR YOU" color={GOLD} size={96} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r009" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"FED"</span><br />IF YOU'LL PAY YOUR CARD FIRST 💳</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #ff9a4a 0%, #a8401a 55%, #2a0c04 100%)" glow="#e8323e" />
    <Audio src={staticFile('insta-r009/mix.wav')} />
  </AbsoluteFill>;
};
