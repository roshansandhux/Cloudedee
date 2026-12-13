// Instagram Reel r024 – PARABLE "Why do people keep paying for things that don't work? One leaky village boat explains it." Finn narrates; Tyler (sunk cost), Ruth.
// Set: misty lake dock at dawn. Graphics: 3 boats + leak drops, patch counter (5 coins each, 50 spent), "can't quit now" bubble, "swore off boats" card,
// THE QUESTION card ("would I buy it today?"), Ruth's sturdy boat, twist card (coins gone either way), real-life list. Concept = sunk cost fallacy.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R024_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#e8862a', '#a8500a', '#ffc08a'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#5a7a9a', '#2a4a6a', '#a8c0d8'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#c84a8a', '#8a1a5a', '#f0a0c8'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const Boat: React.FC<{x: number; y: number; c: string; leak?: boolean; s: number; patches?: number}> = ({x, y, c, leak, s, patches = 0}) => <g transform={`translate(${x} ${y + 6 * Math.sin(s * 2 + x)})`}>
  <path d="M-130,0 L130,0 L95,60 L-95,60Z" fill={c} stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={-120} stroke={INK} strokeWidth={6} /><path d="M4,-115 L80,-20 L4,-20Z" fill="#fff" stroke={INK} strokeWidth={5} />
  {Array.from({length: patches}, (_, i) => <rect key={i} x={-90 + i * 22} y={18} width={18} height={18} fill="#d8b878" stroke={INK} strokeWidth={3} />)}
  {leak && [0, 1, 2].map((i) => <circle key={i} cx={-40 + i * 40} cy={70 + ((s * 120 + i * 30) % 60)} r={7} fill="#6ac8ff" />)}</g>;

export const Reel024: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('f06') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const spent = Math.min(50, 5 * Math.floor(interpolate(s, [T('f03', 0.2), T('t01', 0.3)], [1, 10.99], clamp)));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #f8c8a8 0%, #e8d8e0 45%, #b8d0e0 70%, #8ab0c8 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={760} cy={900} r={90} fill="#fff0d0" opacity={0.85} />
        <path d="M0,1000 Q200,900 420,980 T1080,960 L1080,1080 L0,1080Z" fill="#7a9ab0" opacity={0.7} />
        <rect x={0} y={1060} width={1080} height={380} fill="#5a8aa8" />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${(i * 150 + s * 30) % 1180 - 100},${1110 + (i % 3) * 90} q30,-12 60,0 t60,0`} fill="none" stroke="#a8d0e8" strokeWidth={5} />)}
        {Array.from({length: 5}, (_, i) => <rect key={i} x={0} y={1340 + i * 14} width={1080} height={8} fill="#000" opacity={0} />)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#f6faff')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 74}}>3 OLD BOATS · DAY ONE</div>
        <svg width={820} height={240} style={{overflow: 'visible'}}>{[140, 410, 680].map((x, i) => <Boat key={x} x={x} y={150} c={['#c8783a', '#8a6a4a', '#a8582a'][i]} leak={s > T('f02', 0.6)} s={s} />)}</svg>
        {s > T('f02', 0.6) && <div style={{fontFamily: 'Anton, Impact', fontSize: 60, color: RED}}>💧 ALL THREE LEAK</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#fff8e8')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 70}}>VILLAGER 1: PATCH, PATCH, PATCH 🔧</div>
        <svg width={820} height={220} style={{overflow: 'visible'}}><Boat x={410} y={130} c="#c8783a" leak s={s} patches={spent / 5} /></svg>
        <div style={{display: 'flex', gap: 14}}><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>already spent</div><div style={{fontFamily: 'Anton, Impact', fontSize: 80, color: RED}}>🪙 {spent}</div></div>
          <div style={{flex: 1, padding: 12, background: '#f0f6ff', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>still leaking?</div><div style={{fontFamily: 'Anton, Impact', fontSize: 80, color: '#2a7ac8'}}>YES 💧</div></div></div>
        {s > T('t01') && <div style={{marginTop: 12, fontFamily: 'Anton, Impact', fontSize: 52, color: RED}}>"CAN'T QUIT NOW – I'D WASTE THE 50!"</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05} rot={2}><div style={{...box()}}><div style={{fontSize: 130}}>🙅‍♂️⛵</div><div style={{fontFamily: 'Anton, Impact', fontSize: 80}}>VILLAGER 2: "NO MORE BOATS. EVER."</div><div style={{fontWeight: 900, fontSize: 36, color: RED}}>fish caught: 0 🐟❌</div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 40}}>VILLAGER 3 ASKS ONE QUESTION:</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 78, lineHeight: 1.08, color: '#1f9a4a', marginTop: 8}}>"IF I DIDN'T OWN IT,<br />WOULD I BUY IT TODAY?"</div>
        {s > T('r01') && <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 8}}><span style={{fontFamily: 'Anton, Impact', fontSize: 60, color: RED}}>NO →</span><svg width={300} height={170} style={{overflow: 'visible'}}><Boat x={150} y={100} c="#2a9a6a" s={s} /></svg><span style={{fontSize: 60}}>🐟🐟</span></div>}</div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 84, lineHeight: 1.08}}>THE 50 WAS GONE<br /><span style={{color: RED}}>EITHER WAY.</span><br />ONLY THE <span style={{color: '#1f9a4a'}}>NEXT</span> COINS<br />COULD BE SAVED.</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL-LIFE LEAKY BOATS</div>
        {[['🏋️', 'the gym you never use'], ['🚗', 'the car that keeps breaking'], ['📉', 'the stock you won\'t sell "until I\'m even"']].map(([e, t], i) => s > T('f08', 0.1 + i * 0.12) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, padding: '10px 14px', background: '#ffe0de', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 56}}>{e}</span><span style={{fontWeight: 900, fontSize: 34}}>{t}</span></div>)}
        {s > T('f08', 0.7) && <div style={{marginTop: 14, fontFamily: 'Anton, Impact', fontSize: 54, color: '#1f9a4a'}}>DECIDE ON WHAT'S NEXT ➡️</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#9a6a3a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 120} y={1420} width={6} height={500} fill="#6a4020" />)}
        <Who id="r24f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#fff0d0"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'facepalm'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'armsUp'}, {t: T('f08'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'worried'}, {t: T('f05'), e: 'smirk'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'laugh'}, {t: T('f08'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r24t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#fff0d0"
          poses={[{t: 0, p: 'present'}, {t: T('f04'), p: 'headGrab'}, {t: T('f05'), p: 'slump'}, {t: T('f07'), p: 'facepalm'}, {t: T('f08'), p: 'think'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f04'), e: 'worried'}, {t: T('f05'), e: 'sad'}, {t: T('f08'), e: 'focused'}]} sweat={s > T('f04') && s < T('f05')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r24r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#fff0d0"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01'), p: 'present'}, {t: T('f07'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r01'), e: 'smirk'}, {t: T('f07'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY DO PEOPLE KEEP<br /><span style={{color: RED}}>PAYING</span> FOR THINGS<br />THAT <span style={{color: GOLD}}>DON'T WORK?</span></>} t2={T2('f01') + 0.15} y={400} size={96} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE LEAKY BOAT ⛵" color={GOLD} size={108} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="THE SUNK-COST TRAP 🪤" color={RED} size={96} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="THE OVERREACTION 🙅" color="#fff" size={100} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE SMART QUESTION 💡" color={G} size={96} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r024" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"BOAT"</span><br />IF YOU'VE GOT A LEAKY ONE ⛵</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #3a7a9a 0%, #143040 55%, #050c10 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r024/mix.wav')} />
  </AbsoluteFill>;
};
