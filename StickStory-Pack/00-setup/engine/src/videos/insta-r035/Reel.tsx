// Instagram Reel r035 – PARABLE "Free shipping can cost you more than shipping. One river ferry explains it." Finn narrates; Tyler (buys extra sacks to ride free), Ruth (pays 1 coin).
// Set: sunny river dock, wooden ferry rocking on rippling water, far bank with trees. Graphics: ferry sign 1 coin / FREE with 5 sacks, 3 sacks each, Tyler +2 sacks = 4 coins,
// villager 2 swims with sacks on his head, Ruth pays 1, twist "saved 1 by spending 4", real life: free-shipping minimum checklist.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R035_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#e84a8a', '#a81a5a', '#ffb0d0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#4ab04a', '#1a701a', '#b0f0b0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#e8c83a', '#a8880a', '#fff0a0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const Sacks: React.FC<{n: number; extra?: number}> = ({n, extra = 0}) => <div style={{fontSize: 70, letterSpacing: 4}}>{'🎒'.repeat(0)}{Array.from({length: n}, (_, i) => <span key={i} style={{filter: i >= n - extra ? 'hue-rotate(120deg)' : undefined}}>🌾</span>)}</div>;

export const Reel035: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const bob = Math.sin(s * 2) * 8;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #5ac0ff 0%, #b0e4ff 60%, #e8f8ff 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d="M-20,1000 Q300,940 600,990 T1100,960 L1100,1060 L-20,1060Z" fill="#5aa84a" stroke={INK} strokeWidth={6} />
        {[120, 330, 820, 980].map((x, i) => <g key={i} transform={`translate(${x} ${990 - (i % 2) * 20})`}><rect x={-8} y={-40} width={16} height={40} fill="#6a3a1a" /><circle cx={0} cy={-70} r={46} fill="#2a8a3a" stroke={INK} strokeWidth={5} /></g>)}
        <rect x={-20} y={1050} width={1120} height={250} fill="#2a8ae8" stroke={INK} strokeWidth={6} />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${((i * 110 + s * 40) % 1200) - 60},${1090 + (i % 4) * 50} q20,-12 40,0 q20,12 40,0`} fill="none" stroke="#b0e0ff" strokeWidth={5} />)}
        <g transform={`translate(640 ${1170 + bob})`}><path d="M-220,-30 L220,-30 L180,40 L-180,40Z" fill="#a8683a" stroke={INK} strokeWidth={6} />
          <rect x={-6} y={-160} width={12} height={130} fill="#6a3a1a" stroke={INK} strokeWidth={3} /><path d="M6,-155 L120,-80 L6,-60Z" fill="#fff" stroke={INK} strokeWidth={4} /></g>
        <rect x={-20} y={1290} width={500} height={40} fill="#8a5a2a" stroke={INK} strokeWidth={6} />
        {[40, 200, 360].map((x) => <rect key={x} x={x} y={1320} width={26} height={110} fill="#6a3a1a" stroke={INK} strokeWidth={4} />)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fbf3dc'), border: `9px solid #6a3a1a`}}><div style={{...A, fontSize: 70}}>⛴️ THE FERRYMAN'S SIGN</div>
        <div style={{...A, fontSize: 96, lineHeight: 1.05}}>RIDE: 🪙 1 COIN</div>
        {s > T('f02', 0.45) && <div style={{marginTop: 10, padding: 12, background: '#ffe14a', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{...A, fontSize: 70, color: RED}}>CARRY 5 SACKS =<br />RIDE FREE! 🎉</div></div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={2}><div style={{...box()}}><div style={{...A, fontSize: 66}}>EACH VILLAGER HAS</div><Sacks n={3} /><div style={{...A, fontSize: 80}}>3 SACKS</div>
        {s > T('t01') && <div style={{marginTop: 6, ...A, fontSize: 50, color: '#1a701a'}}>"I'LL JUST BUY 2 MORE!" 😎</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER'S "FREE" RIDE</div><Sacks n={5} extra={2} />
        <div style={{display: 'flex', gap: 14, marginTop: 6}}><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 28}}>2 extra sacks</div><div style={{...A, fontSize: 84, color: RED}}>−4 🪙</div></div>
          <div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 28}}>ride saved</div><div style={{...A, fontSize: 84, color: '#1f9a4a'}}>+1 🪙</div></div></div>
        {s > T('f04', 0.6) && <div style={{marginTop: 8, fontWeight: 900, fontSize: 36, color: RED}}>…and he didn't even need them 🤦</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#e0f0ff')}}><div style={{fontSize: 120}}>🏊‍♂️🌾🌊</div><div style={{...A, fontSize: 66}}>VILLAGER 2: SWIMS ACROSS</div><div style={{fontWeight: 900, fontSize: 38, color: RED}}>soggy bread for a week 🍞💧</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 40}}>👵 RUTH: PAYS THE 1 COIN</div><Sacks n={3} />
        <div style={{...A, fontSize: 66, color: '#1f9a4a', lineHeight: 1.08}}>3 SACKS · 1 COIN · DONE ✅</div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 86, lineHeight: 1.08}}>TYLER RODE <span style={{color: '#1f9a4a'}}>FREE</span><br />…AND PAID <span style={{color: RED}}>THE MOST.</span><br /><span style={{fontSize: 66}}>SAVED 1 COIN BY SPENDING 4</span></div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 40}}>🛒 REAL LIFE: FREE-SHIPPING DEALS</div>
        {[['🧮', 'check the maths first'], ['✅', 'only add things you\'d buy anyway'], ['📦', 'otherwise – just pay the shipping']].map(([e, t], i) => s > T('f07', 0.1 + i * 0.25) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, padding: '8px 14px', background: i === 2 ? '#d8f5e2' : '#f0f6ff', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 46}}>{e}</span><span style={{fontWeight: 900, fontSize: 32}}>{t}</span></div>)}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#c8a068" stroke={INK} strokeWidth={8} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={0} y1={1480 + i * 50} x2={1080} y2={1480 + i * 50} stroke="#a8804a" strokeWidth={4} />)}
        <Who id="r35f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'shrug'}, {t: T('f04'), p: 'facepalm'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'worried'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r35t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'armsUp'}, {t: T('f04'), p: 'holdCup'}, {t: T('f05'), p: 'idle'}, {t: T('f06'), p: 'slump'}, {t: T('f07'), p: 'think'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f04'), e: 'happy'}, {t: T('f06'), e: 'sad'}, {t: T('f07'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r35r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'holdCup'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f06'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<><span style={{color: GOLD}}>FREE SHIPPING</span><br />CAN COST YOU <span style={{color: RED}}>MORE</span><br />THAN SHIPPING</>} t2={T2('f01') + 0.15} y={400} size={96} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE RIVER FERRY ⛴️" color={GOLD} size={100} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="THE FREE-RIDE TRAP 🎒" color={RED} size={96} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="THE OVERREACTION 🌊" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="RUTH'S ONE COIN 🪙" color={G} size={100} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 🛒" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r035" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"FREE"</span><br />IF IT GOT YOU 📦</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #2a8ae8 0%, #0a2a5a 55%, #02060e 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r035/mix.wav')} />
  </AbsoluteFill>;
};
