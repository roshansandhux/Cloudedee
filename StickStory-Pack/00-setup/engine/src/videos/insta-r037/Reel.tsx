// Instagram Reel r037 – PARABLE "The easiest money you'll ever save is a fee you never pay. One village library explains it." Finn narrates; Tyler (always late), Ruth (string reminder).
// Set: cozy village library interior, tall bookshelves, arched window with rain. Graphics: library rules (free, 7 days, 1 coin/day late), Tyler's fines 3+5+4 = 12,
// villager 2 buys every book (house = library), Ruth's string 2 days before + book by the door = 0 fines, twist, real life: autopay minimum + calendar reminders.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R037_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#3a7ad8', '#1a4a98', '#b0d0ff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#d85a2a', '#982a0a', '#ffc0a0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#2aa88a', '#0a6a5a', '#a0f0e0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const BOOKC = ['#d83a3a', '#2a7ad8', '#e8b02a', '#2a9a5a', '#8a4ae8', '#e86a2a'];

export const Reel037: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const fines = [3, 5, 4]; const nf = s < T('f03', 0.2) ? 0 : s < T('f03', 0.35) ? 1 : s < T('f03', 0.5) ? 2 : 3;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #6a4a3a 0%, #8a6a4a 60%, #a8885a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[0, 1].map((k) => <g key={k} transform={`translate(${k ? 700 : 20} 640)`}><rect x={0} y={0} width={360} height={780} fill="#5a3a1a" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x={10} y={20 + r * 150} width={340} height={130} fill="#3a2410" />
            {Array.from({length: 9}, (_, b) => <rect key={b} x={16 + b * 37} y={40 + r * 150 + (b % 3) * 6} width={32} height={110 - (b % 3) * 6} fill={BOOKC[(b + r + k) % 6]} stroke={INK} strokeWidth={3} />)}
            <rect x={0} y={150 + r * 150} width={360} height={12} fill="#7a5a2a" stroke={INK} strokeWidth={3} /></g>)}</g>)}
        <g transform="translate(540 980)"><path d="M-150,0 L-150,-200 Q0,-330 150,-200 L150,0Z" fill="#4a6a9a" stroke={INK} strokeWidth={8} />
          {Array.from({length: 12}, (_, i) => <line key={i} x1={-130 + (i * 23) % 260} y1={-240 + ((i * 41 + s * 300) % 230)} x2={-136 + (i * 23) % 260} y2={-222 + ((i * 41 + s * 300) % 230)} stroke="#c0d8ff" strokeWidth={4} />)}
          <line x1={0} y1={-262} x2={0} y2={0} stroke={INK} strokeWidth={6} /><line x1={-150} y1={-110} x2={150} y2={-110} stroke={INK} strokeWidth={6} /></g>
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fbf3dc'), border: `9px solid #5a3a1a`}}><div style={{...A, fontSize: 70}}>📚 LIBRARY RULES</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10}}>{[['borrow', 'FREE', '#1f9a4a'], ['return in', '7 DAYS', INK], ['each day late', '1 🪙', RED]].map(([a, b, c]) =>
          <div key={a} style={{flex: 1, padding: '10px 4px', background: '#fff', border: `5px solid ${INK}`, borderRadius: 14}}><div style={{fontWeight: 900, fontSize: 26}}>{a}</div><div style={{...A, fontSize: 56, color: c}}>{b}</div></div>)}</div>
        {s > T('t01') && <div style={{marginTop: 10, ...A, fontSize: 52, color: '#982a0a'}}>"I'LL REMEMBER. PROBABLY." 🙃</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={2}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER'S LATE FINES ⏰</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10}}>{fines.map((f, i) => <div key={i} style={{flex: 1, padding: '10px 0', background: i < nf ? '#ffe0de' : '#f4f4f4', border: `5px solid ${INK}`, borderRadius: 14, opacity: i < nf ? 1 : 0.3}}>
          <div style={{fontWeight: 900, fontSize: 26}}>book {i + 1}</div><div style={{...A, fontSize: 60, color: RED}}>{f} 🪙</div></div>)}</div>
        {s > T('f03', 0.55) && <div style={{marginTop: 12, ...A, fontSize: 70, lineHeight: 1.05}}>= <span style={{color: RED}}>12 COINS</span><br /><span style={{fontSize: 50}}>FOR BOOKS THAT WERE FREE</span></div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#f0f0f6')}}><div style={{fontSize: 120}}>🏠📚📚📚</div><div style={{...A, fontSize: 64}}>VILLAGER 2: BUYS EVERY BOOK</div><div style={{fontWeight: 900, fontSize: 38, color: RED}}>his house is now a library 😵</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 40}}>👵 RUTH'S SYSTEM</div>
        {[['🧵', 'string on finger: 2 days before'], ['🚪', 'book waits by the door']].map(([e, t], i) => s > T('r01', 0.05 + i * 0.3) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, padding: '8px 14px', background: '#fff', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 50}}>{e}</span><span style={{fontWeight: 900, fontSize: 34}}>{t}</span></div>)}
        {s > T('r01', 0.65) && <div style={{marginTop: 10, ...A, fontSize: 72, color: '#1f9a4a'}}>FINES PAID: 0 ✅</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 92, lineHeight: 1.08}}>THE BOOKS<br />NEVER COST <span style={{color: '#1f9a4a'}}>ANYTHING.</span><br /><span style={{color: RED}}>FORGETTING DID.</span></div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>💳 REAL LIFE: YOUR BILLS</div>
        {[['🔁', 'autopay at least the minimum'], ['📆', 'calendar reminder before each due date'], ['✅', 'late fee = easiest money to save']].map(([e, t], i) => s > T('f06', 0.1 + i * 0.28) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, padding: '8px 14px', background: i === 2 ? '#d8f5e2' : '#f0f6ff', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 44}}>{e}</span><span style={{fontWeight: 900, fontSize: 31}}>{t}</span></div>)}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#8a3a3a" stroke={INK} strokeWidth={8} />
        <rect x={60} y={1480} width={960} height={380} fill="#a84a4a" stroke="#d8a84a" strokeWidth={8} />
        <Who id="r37f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffe0a0"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'facepalm'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'armsUp'}, {t: T('f06'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'worried'}, {t: T('f04'), e: 'laugh'}, {t: T('f05'), e: 'happy'}, {t: T('f06'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r37t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffe0a0"
          poses={[{t: 0, p: 'shrug'}, {t: T('f03'), p: 'headGrab'}, {t: T('f04'), p: 'slump'}, {t: T('f05'), p: 'think'}, {t: T('f06'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f03'), e: 'shock'}, {t: T('f04'), e: 'sad'}, {t: T('f05'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r37r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffe0a0"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01', 0.65), p: 'armsUp'}, {t: T('f05'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('r01', 0.65), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>THE <span style={{color: GOLD}}>EASIEST MONEY</span><br />YOU'LL EVER SAVE<br />IS A <span style={{color: RED}}>FEE</span> YOU NEVER PAY</>} t2={T2('f01') + 0.15} y={400} size={86} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE VILLAGE LIBRARY 📚" color={GOLD} size={90} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="THE LATE TAX ⏰" color={RED} size={110} />
      <Big y={110} t={T('f04')} t2={T('r01')} text="THE OVERREACTION 🏠" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f05')} text="RUTH'S STRING 🧵" color={G} size={104} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f06')} t2={cta} text="REAL LIFE 💳" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r037" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"AUTO"</span><br />IF YOU'RE IN 🔁</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #8a5a2a 0%, #2a1a0a 55%, #0a0602 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r037/mix.wav')} />
  </AbsoluteFill>;
};
