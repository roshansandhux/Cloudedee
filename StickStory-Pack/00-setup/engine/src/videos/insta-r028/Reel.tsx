// Instagram Reel r028 – PARABLE "Should you buy the protection plan at checkout? One village pottery stall explains it." Finn narrates; Tyler (buys every plan), Ruth (protection jar).
// Set: pottery lane, warm afternoon. Graphics: 10-coin pot + 3-coin "crack protection" whisper, Tyler's 10 pots + 10 plans = 30, one crack → plan pays 10 (seller kept 30),
// villager 2 carrying water in his hands, Ruth's protection jar (30 in − 10 = 20 left), twist, real-life checklist (maker warranty, card benefit, emergency fund).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R028_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#d85a8a', '#8a1a4a', '#ffb0d0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#4ab0d8', '#1a6a8a', '#b0e8ff'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#a86a3a', '#6a3a1a', '#e8c0a0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const Pot: React.FC<{x: number; y: number; k?: number; c?: string; crack?: boolean}> = ({x, y, k = 1, c = '#c8683a', crack}) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  <path d="M-30,-90 L30,-90 L26,-74 Q62,-50 52,-12 Q44,8 0,10 Q-44,8 -52,-12 Q-62,-50 -26,-74Z" fill={c} stroke={INK} strokeWidth={6} /><path d="M-40,-40 Q0,-30 40,-40" fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />
  {crack && <path d="M6,-80 L-8,-58 L10,-40 L-6,-18 L6,0" fill="none" stroke={INK} strokeWidth={6} />}</g>;

export const Reel028: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('f02') + 0.6, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const nPots = Math.max(1, Math.min(10, Math.ceil(interpolate(s, [T('f03', 0.05), T('f03', 0.6)], [0, 10], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))));
  const jar = Math.min(30, 3 * Math.ceil(interpolate(s, [T('r01', 0.1), T('r01', 0.55)], [0, 10], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffd89a 0%, #ffe8c0 55%, #f0d0a0 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 360 + 20} 980)`}><rect x={0} y={0} width={330} height={440} fill={['#e8b890', '#d8c8a0', '#e8a888'][i]} stroke={INK} strokeWidth={6} />
          <rect x={120} y={260} width={90} height={180} fill="#6a3a1a" stroke={INK} strokeWidth={5} /><rect x={30} y={60} width={80} height={80} fill="#8ac0e0" stroke={INK} strokeWidth={5} /><rect x={220} y={60} width={80} height={80} fill="#8ac0e0" stroke={INK} strokeWidth={5} />
          <path d={`M-10,0 L165,-90 L340,0Z`} fill={['#b84a2a', '#8a5a3a', '#c86a3a'][i]} stroke={INK} strokeWidth={6} /></g>)}
        <rect x={0} y={1290} width={1080} height={20} fill="#8a5a2a" />{[80, 200, 760, 880, 990].map((x, i) => <Pot key={x} x={x} y={1290} k={0.7} c={['#c8683a', '#3a8ab8', '#d8a83a', '#8a5ab8', '#3aa86a'][i]} />)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fff8e8')}}><div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24}}>
        <svg width={160} height={150} style={{overflow: 'visible'}}><Pot x={80} y={130} k={1.3} /></svg><div style={{...A, fontSize: 90}}>🪙 10</div></div>
        {s > T('f02', 0.45) && <div style={{marginTop: 10, padding: 12, background: '#fff0c0', border: `6px dashed ${INK}`, borderRadius: 18}}><div style={{fontWeight: 900, fontSize: 32}}>🤫 the seller whispers…</div><div style={{...A, fontSize: 64, color: RED}}>"CRACK PROTECTION? ONLY 3!"</div></div>}
        {s > T('t01') && <div style={{marginTop: 12, ...A, fontSize: 54, color: '#1a6a8a'}}>"PROTECT EVERYTHING!" 🛡️</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER: {nPots} POTS + {nPots} PLANS</div>
        <svg width={820} height={150} style={{overflow: 'visible'}}>{Array.from({length: nPots}, (_, i) => <Pot key={i} x={45 + i * 81} y={130} k={0.66} crack={i === 6 && s > T('f04', 0.1)} />)}</svg>
        <div style={{display: 'flex', gap: 14, marginTop: 8}}><div style={{flex: 1, padding: 10, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 28}}>paid for plans</div><div style={{...A, fontSize: 72, color: RED}}>🪙 {nPots * 3}</div></div>
          <div style={{flex: 1, padding: 10, background: s > T('f04', 0.25) ? '#d8f5e2' : '#f4f4f4', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 28}}>plans paid out</div><div style={{...A, fontSize: 72, color: '#1f9a4a'}}>🪙 {s > T('f04', 0.25) ? 10 : 0}</div></div></div>
        {s > T('f04', 0.65) && <div style={{marginTop: 10, ...A, fontSize: 52, color: RED}}>SELLER KEPT THE DIFFERENCE 🤑</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05}><div style={{...box('#f0f6ff')}}><div style={{fontSize: 130}}>🙌💧</div><div style={{...A, fontSize: 70}}>VILLAGER 2: NO POTS, EVER</div><div style={{fontWeight: 900, fontSize: 36, color: RED}}>carries water in his hands 😅</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05} rot={2}><div style={{...box('#d8f5e2')}}><div style={{...A, fontSize: 66, color: '#1f9a4a'}}>RUTH'S PROTECTION JAR 🫙</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 6}}><div style={{fontSize: 140}}>🫙</div><div style={{textAlign: 'left'}}><div style={{fontWeight: 900, fontSize: 32}}>3 coins per pot →</div><div style={{...A, fontSize: 96}}>🪙 {jar}</div></div></div>
        {s > T('r01', 0.7) && <div style={{fontWeight: 900, fontSize: 34}}>a pot cracks? she pays it herself 🛠️</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 64}}>THE TWIST 🤯</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 6, ...A, fontSize: 78}}><span>🫙 30</span><span>−</span><span style={{color: RED}}>10</span><span>=</span><span style={{color: '#1f9a4a'}}>20 LEFT</span></div>
        {s > T('f06', 0.55) && <div style={{marginTop: 10, ...A, fontSize: 54, lineHeight: 1.1}}>THE PLAN IS A BUSINESS…<br /><span style={{color: RED}}>AND THE BUSINESS IS WINNING.</span></div>}</div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>📰 REAL LIFE: BEFORE YOU SAY YES</div>
        {[['🏭', "does the maker's warranty already cover it?"], ['💳', 'does your credit card add warranty protection?'], ['🛟', 'cheap stuff? your emergency fund IS the plan']].map(([e, t], i) => s > T('f07', 0.05 + i * 0.3) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, padding: '10px 14px', background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 52}}>{e}</span><span style={{fontWeight: 900, fontSize: 31}}>{t}</span></div>)}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#b8a080" stroke={INK} strokeWidth={8} />
        {Array.from({length: 24}, (_, i) => <ellipse key={i} cx={(i % 8) * 140 + (Math.floor(i / 8) % 2) * 70 + 40} cy={1470 + Math.floor(i / 8) * 90} rx={56} ry={26} fill="#a89070" stroke="#8a7050" strokeWidth={3} />)}
        <Who id="r28f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#fff0c8"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'facepalm'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'smirk'}, {t: T('f04'), e: 'focused'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r28t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#fff0c8"
          poses={[{t: 0, p: 'think'}, {t: T('t01'), p: 'armsUp'}, {t: T('f03'), p: 'holdCup'}, {t: T('f04'), p: 'present'}, {t: T('f04', 0.6), p: 'headGrab'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'facepalm'}, {t: T('f07'), p: 'think'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('t01'), e: 'laugh'}, {t: T('f04'), e: 'happy'}, {t: T('f04', 0.6), e: 'shock'}, {t: T('f05'), e: 'focused'}, {t: T('f06'), e: 'worried'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r28r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#fff0c8"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01', 0.4), p: 'present'}, {t: T('f06'), p: 'point'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r01', 0.4), e: 'smirk'}, {t: T('f06'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>SHOULD YOU BUY THE<br /><span style={{color: GOLD}}>PROTECTION PLAN</span><br />AT <span style={{color: RED}}>CHECKOUT?</span> 🛡️</>} t2={T2('f01') + 0.15} y={400} size={94} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE POTTERY STALL 🏺" color={GOLD} size={100} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="PROTECT EVERYTHING 🛡️" color={RED} size={96} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="THE OVERREACTION 🙌" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="RUTH'S JAR 🫙" color={G} size={118} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="DO THE MATH 🧮" color="#fff" size={118} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r028" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"CRACK"</span><br />IF YOU'VE BOUGHT ONE 🏺</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #b86a3a 0%, #4a2414 55%, #100804 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r028/mix.wav')} />
  </AbsoluteFill>;
};
