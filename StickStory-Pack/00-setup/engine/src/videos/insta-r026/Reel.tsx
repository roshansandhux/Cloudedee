// Instagram Reel r026 – PARABLE "Why can a $4 coffee cost you $39? One village bridge explains it." Finn narrates; Tyler (overdrafts), Ruth.
// Set: river bridge + toll booth at sunset. Graphics: pouch at the bridge, 3 coins vs 4-coin bread, "keeper covers it" + 35 FEE stamp (4+35=39),
// 4-crossing fee counter (140), villager 2 hiding coins under bed, Ruth's "if empty: say NO" sign + low-coin bell, twist, real-life card (overdraft, US Reg E opt-out, alert).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R026_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#3a6ad8', '#1a3a8a', '#9ab8ff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#d84a3a', '#8a1a0a', '#ffa89a'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#3aa88a', '#0a6a4a', '#9ae8d0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const Tile: React.FC<{bg?: string; children: React.ReactNode}> = ({bg = '#fff', children}) => <div style={{flex: 1, padding: 12, background: bg, border: `6px solid ${INK}`, borderRadius: 16}}>{children}</div>;
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};

export const Reel026: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('f03') + 0.2, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const cross = Math.min(4, 1 + Math.floor(interpolate(s, [T('f05', 0.05), T('f05', 0.5)], [0, 3.99], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #ff9a5a 0%, #ffc88a 40%, #ffe0b0 62%, #6ab0c8 62%, #3a7a9a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={820} cy={1020} r={110} fill="#fff0b0" opacity={0.9} />
        <path d="M0,1130 Q160,1060 330,1120 T700,1100 T1080,1110 L1080,1190 L0,1190Z" fill="#a8604a" opacity={0.55} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${(i * 170 + s * 40) % 1200 - 120},${1250 + (i % 3) * 50} q30,-12 60,0 t60,0`} fill="none" stroke="#bfe6f5" strokeWidth={5} />)}
        <path d="M-20,1260 Q540,1120 1100,1260" fill="none" stroke="#6a3a1a" strokeWidth={34} />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 95} y1={1255 - 120 * Math.sin(Math.PI * (i * 95 + 20) / 1120)} x2={i * 95} y2={1340} stroke="#6a3a1a" strokeWidth={10} />)}
        <g transform="translate(880 1060)"><rect x={0} y={40} width={170} height={150} fill="#e8c890" stroke={INK} strokeWidth={6} /><path d="M-20,50 L85,-10 L190,50Z" fill="#c84a3a" stroke={INK} strokeWidth={6} />
          <rect x={45} y={80} width={80} height={60} fill="#3a2a1a" /><text x={85} y={180} textAnchor="middle" fontFamily="Anton, Impact" fontSize={26} fill={INK}>TOLL</text></g>
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fff8e8')}}><div style={{...A, fontSize: 70}}>THE BRIDGE = YOUR BANK 🌉</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, marginTop: 10, fontSize: 96}}><span>👝</span><span style={{...A, fontSize: 70}}>→</span><span>💂</span><span style={{...A, fontSize: 70}}>→</span><span>🛒</span></div>
        <div style={{fontWeight: 900, fontSize: 34}}>your coin pouch · the keeper · the market</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={2}><div style={{...box()}}><div style={{display: 'flex', gap: 14}}>
        <Tile bg="#f0f6ff"><div style={{fontWeight: 900, fontSize: 30}}>in the pouch</div><div style={{...A, fontSize: 88}}>🪙 3</div></Tile>
        <Tile bg="#fff0c0"><div style={{fontWeight: 900, fontSize: 30}}>bread costs</div><div style={{...A, fontSize: 88}}>🍞 4</div></Tile></div>
        {s > T('t01') && <div style={{marginTop: 14, ...A, fontSize: 56, color: '#2a7a2a'}}>"HE LET ME THROUGH! NICE GUY!" 😇</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#ffe0de')}}><div style={{fontWeight: 900, fontSize: 40}}>THE KEEPER "COVERED" 1 COIN…</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 10, ...A, fontSize: 84}}><span>🍞 4</span><span>+</span><span style={{color: RED, transform: `scale(${s > T('f04', 0.3) ? 1 : 0})`, display: 'inline-block'}}>FEE 35</span></div>
        {s > T('f04', 0.7) && <div style={{...A, fontSize: 96, color: RED}}>= 39 COINS 😱</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05} rot={2}><div style={{...box()}}><div style={{...A, fontSize: 70}}>ONE BAD DAY 📅</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10}}>{[1, 2, 3, 4].map((i) => <div key={i} style={{flex: 1, padding: '10px 0', background: i <= cross ? '#ffe0de' : '#f4f4f4', border: `5px solid ${INK}`, borderRadius: 14, fontWeight: 900, fontSize: 28}}>
          cross {i}<div style={{...A, fontSize: 48, color: i <= cross ? RED : '#bbb'}}>−35</div></div>)}</div>
        <div style={{marginTop: 12, fontWeight: 900, fontSize: 36}}>fees today: <span style={{...A, fontSize: 80, color: RED}}>{cross * 35}</span> 🪙</div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('r01') - 0.05}><div style={{...box('#f0f6ff')}}><div style={{fontSize: 120}}>🛏️🪙🙈</div><div style={{...A, fontSize: 64}}>VILLAGER 2: COINS UNDER THE BED</div><div style={{fontWeight: 900, fontSize: 36, color: RED}}>market trips: 0 · bread: 0</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#d8f5e2')}}><div style={{...A, fontSize: 62, color: '#1f9a4a'}}>RUTH'S 2 RULES</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}><Tile><div style={{fontSize: 70}}>🚫</div><div style={{fontWeight: 900, fontSize: 32}}>pouch empty?<br />just say NO</div></Tile>
          <Tile><div style={{fontSize: 70, transform: `rotate(${s > T('r01', 0.5) ? 15 * Math.sin(s * 25) : 0}deg)`}}>🔔</div><div style={{fontWeight: 900, fontSize: 32}}>bell rings<br />when coins are low</div></Tile></div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 84, lineHeight: 1.08}}>HEARING <span style={{color: '#1f9a4a'}}>"NO"</span> COSTS 0.<br />HEARING <span style={{color: RED}}>"YES"</span><br />COST MORE THAN<br />THE BREAD.</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>📰 REAL LIFE: OVERDRAFT FEES</div>
        <div style={{marginTop: 10, fontWeight: 900, fontSize: 32}}>some banks ≈ <span style={{color: RED}}>$35</span> · many cut them · check yours</div>
        {[['🚫', 'US: turn OFF overdraft coverage for debit & ATM → declined, no fee'], ['🔔', 'set a low-balance alert in your bank app']].map(([e, t], i) => s > T('f08', 0.45 + i * 0.25) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, padding: '10px 14px', background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 52}}>{e}</span><span style={{fontWeight: 900, fontSize: 31}}>{t}</span></div>)}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#8a9a5a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 80 + 20},1440 l10,-22 l10,22`} fill="#6a7a3a" />)}
        <Who id="r26f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#fff0b0"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f04'), p: 'point'}, {t: T('f05'), p: 'facepalm'}, {t: T('f06'), p: 'shrug'}, {t: T('f07'), p: 'armsUp'}, {t: T('f08'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'smirk'}, {t: T('f05'), e: 'worried'}, {t: T('f06'), e: 'smirk'}, {t: T('f07'), e: 'laugh'}, {t: T('f08'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r26t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#fff0b0"
          poses={[{t: 0, p: 'holdCup'}, {t: T('t01'), p: 'armsUp'}, {t: T('f04'), p: 'recoil'}, {t: T('f05'), p: 'slump'}, {t: T('f07'), p: 'facepalm'}, {t: T('f08'), p: 'think'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('t01'), e: 'laugh'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'sad'}, {t: T('f08'), e: 'focused'}]} sweat={s > T('f04') && s < T('f06')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r26r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#fff0b0"
          poses={[{t: 0, p: 'present'}, {t: T('f07'), p: 'point'}, {t: T('f08'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f07'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY CAN A <span style={{color: GOLD}}>$4 COFFEE</span><br />COST YOU<br /><span style={{color: RED}}>$39?</span> ☕</>} t2={T2('f01') + 0.15} y={400} size={100} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE VILLAGE BRIDGE 🌉" color={GOLD} size={100} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="3 COINS, 4-COIN BREAD 🍞" color="#fff" size={88} />
      <Big y={110} t={T('f04')} t2={T('f06')} text="THE 'FAVOR' 💸" color={RED} size={116} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="THE OVERREACTION 🙈" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f07')} text="RUTH'S RULES 🔔" color={G} size={112} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r026" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"ALERT"</span><br />IF YOU'RE SETTING ONE UP 🔔</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #c8603a 0%, #4a1a0a 55%, #100402 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r026/mix.wav')} />
  </AbsoluteFill>;
};
