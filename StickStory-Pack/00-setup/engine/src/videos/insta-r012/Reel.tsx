// Instagram Reel r012 – PARABLE "Why do people stay stuck in debt? One fishing boat explains it." Finn narrates; Tyler (minimum payer), Ruth (aha).
// Set: harbour at sunrise (pink/orange sky, sea, pier planks, boats, gulls). Graphics: "take it now, pay later" sign, debt meter that keeps
// growing, dock savings jar, payoff bar filling in one season, aha card, real-life card ($1,000 / 22% / $25 → ~6 yrs, ~$800 interest), lesson card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R012_DUR = TR.duration + 0.3;
const CARD = '#fffaf0';
const FINN_H = {...FINN, hoodie: ['#2a5a8a', '#123a5a', '#6a9aca'] as [string, string, string]};
const TYLER_H = {...TYLER, hoodie: ['#e8a020', '#a86a00', '#ffd070'] as [string, string, string]};
const RUTH_H = {...RUTH, hoodie: ['#3a8a9a', '#1a5a6a', '#7acad8'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = CARD): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)'});

export const Reel012: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const owed = interpolate(s, [T('f04'), T('f04') + 4.5], [1000, 1819], clamp), yrs = interpolate(s, [T('f04'), T('f04') + 4.5], [0, 6], clamp);
  const paid = prog(s, T('f06', 0.45), 1.6, Easing.inOut(Easing.cubic));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #ff9ab0 0%, #ffc890 45%, #ffe8b8 70%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={540} cy={1110} r={140} fill="#fff0a0" opacity={0.85} />
        <rect x={0} y={1100} width={1080} height={320} fill="#2a8ab8" />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${(i * 190 + s * 30) % 1200 - 60},${1150 + i * 40} q30,-12 60,0 q30,12 60,0`} stroke="#bfe8ff" strokeWidth={6} fill="none" />)}
        {[[180, 1180], [880, 1210]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(s * 2 + i) * 6})`}><path d="M-90,0 L90,0 L60,40 L-60,40Z" fill={['#c8502a', '#3a7ad8'][i]} stroke={INK} strokeWidth={6} /><rect x={-4} y={-110} width={8} height={110} fill="#6a4a2a" /><path d="M4,-105 L70,-20 L4,-20Z" fill="#fff8e8" stroke={INK} strokeWidth={4} /></g>)}
        {Array.from({length: 4}, (_, i) => <path key={i} d={`M${(i * 270 + s * 60) % 1100},${220 + i * 60} q15,-15 30,0 q15,-15 30,0`} stroke={INK} strokeWidth={5} fill="none" />)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#f4e2c0')}}><div style={{fontSize: 120}}>⛵</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>TAKE IT NOW,<br />PAY LATER…</div><div style={{fontFamily: 'Anton, Impact', fontSize: 60, color: RED}}>+ A LITTLE EXTRA / MONTH</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>FISHERMAN 1 PAYS…</div><div style={{fontFamily: 'Anton, Impact', fontSize: 130, color: '#1f9a4a'}}>THE MINIMUM 😎</div><div style={{fontWeight: 800, fontSize: 34}}>smallest amount allowed</div></div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#ffe0de')}}><div style={{fontWeight: 900, fontSize: 42}}>STILL PAYING FOR THE SAME BOAT</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 130, color: RED}}>YEAR {Math.floor(yrs)}</div><div style={{fontWeight: 900, fontSize: 36}}>the extra keeps piling on what he still owes 🔁</div></div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#e6eef8')}}><div style={{fontSize: 120}}>🎣🫙</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>FISHERMAN 2: SAVES FIRST</div><div style={{fontWeight: 800, fontSize: 34}}>fishes from the dock · buys the boat years later</div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('r01') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 80}}>FISHERMAN 3: PAYS IT OFF FAST 🐟➜💰</div>
        <div style={{marginTop: 16, height: 80, background: '#eee6d6', border: `7px solid ${INK}`, borderRadius: 18, overflow: 'hidden'}}><div style={{width: `${paid * 100}%`, height: '100%', background: G}} /></div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 64, marginTop: 10, color: paid > 0.98 ? '#1f9a4a' : INK}}>{paid > 0.98 ? 'THE BOAT IS HIS ✅' : 'ONE SEASON…'}</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 96, lineHeight: 1.05}}>HE "RENTED"<br />HIS OWN BOAT<br /><span style={{color: RED}}>FOREVER</span></div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE · CREDIT CARD</div>
        <div style={{fontWeight: 900, fontSize: 40, marginTop: 6}}>$1,000 balance · ~22% interest · $25/month</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 110, color: RED, lineHeight: 1.1}}>≈ 6 YEARS</div><div style={{fontFamily: 'Anton, Impact', fontSize: 70, color: RED}}>≈ $800 JUST INTEREST</div>
        <div style={{fontWeight: 700, fontSize: 26, color: '#8a8a96', marginTop: 6}}>example maths · total paid ≈ ${Math.round(owed).toLocaleString('en-US')}</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta} rot={0}><div style={{...box('#d8f5e2')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 96, lineHeight: 1.05}}>DEBT ISN'T ALWAYS<br />THE VILLAIN.<br /><span style={{color: RED}}>SLOW PAYOFF IS.</span></div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#9a6a3a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 92} y1={1420} x2={i * 92} y2={1920} stroke="#6a4420" strokeWidth={6} />)}
        <Who id="r12f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_H} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'present'}, {t: T('f04'), p: 'shrug'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}, {t: T('f08'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'worried'}, {t: T('f06'), e: 'laugh'}, {t: T('f07'), e: 'focused'}, {t: T('f08'), e: 'smirk'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r12t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_H} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'armsUp'}, {t: T('f04'), p: 'headGrab'}, {t: T('f05'), p: 'slump'}, {t: T('f07'), p: 'think'}, {t: T('f08'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'sad'}, {t: T('f07'), e: 'worried'}, {t: T('f08'), e: 'focused'}]} sweat={s > T('f04') && s < T('f08')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r12r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_H} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f07'), p: 'holdCup'}, {t: T('f08'), p: 'point'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f07'), e: 'focused'}, {t: T('f08'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY PEOPLE STAY<br /><span style={{color: RED}}>STUCK IN DEBT</span> ⛵</>} t2={T2('f01') + 0.15} y={420} size={118} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="3 FISHERMEN · 1 OFFER" color="#fff" size={100} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="FISHERMAN 1: MINIMUM" color={GOLD} size={100} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="…YEARS LATER 😬" color={RED} size={116} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="FISHERMAN 2: WAITS" color="#fff" size={104} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="FISHERMAN 3: ATTACKS IT" color={G} size={94} />
      <Big y={110} t={T('r01')} t2={T('f07')} text="THE TRAP 🪤" color={RED} size={124} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="REAL LIFE 📰" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="THE LESSON 👇" color={G} size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r012" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"BOAT"</span><br />IF YOU'RE PAYING IT OFF FAST ⛵</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #2a8ab8 0%, #0a3a5a 55%, #020c18 100%)" glow="#ff9ab0" />
    <Audio src={staticFile('insta-r012/mix.wav')} />
  </AbsoluteFill>;
};
