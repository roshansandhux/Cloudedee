// Instagram Reel r031 – PARABLE "Are you paying more than your neighbor for the exact same thing? One village windmill explains it." Finn narrates; Tyler (never asks), Ruth (asks yearly).
// Set: windmill on a breezy green hill, bright noon, spinning sails. Graphics: miller's price board (new customers 5/sack), Tyler's yearly creep 5→6→7→8,
// "8 vs 5 – same flour" card, villager 2 grinding with two rocks, Ruth's one question → back to 5, twist, real-life call checklist (phone, internet, insurance).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R031_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#e8c83a', '#a8880a', '#fff0a0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#3a9a9a', '#0a5a5a', '#a0e8e8'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#d84a6a', '#8a1a3a', '#ffb0c0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};

export const Reel031: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('f03') + 0.2, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const yrs = s < T('f03', 0.3) ? 1 : s < T('f03', 0.55) ? 2 : s < T('f03', 0.78) ? 3 : 4;
  const rot = s * 50;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #4ab0f0 0%, #a8dcff 55%, #e8f8ff 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[[150, 260], [700, 330], [420, 200]].map(([x, y], i) => <g key={i} transform={`translate(${(x + s * 20) % 1300 - 120} ${y + 700})`}><ellipse cx={0} cy={0} rx={100} ry={36} fill="#fff" opacity={0.9} /><ellipse cx={55} cy={-20} rx={66} ry={32} fill="#fff" opacity={0.9} /></g>)}
        <path d="M-20,1440 Q300,1000 760,1080 T1100,1200 L1100,1440Z" fill="#6ac84a" stroke={INK} strokeWidth={6} />
        <g transform="translate(780 1080)"><path d="M-60,0 L-40,-230 L40,-230 L60,0Z" fill="#f0e0c0" stroke={INK} strokeWidth={6} /><path d="M-55,-230 L0,-290 L55,-230Z" fill="#c84a3a" stroke={INK} strokeWidth={6} />
          <rect x={-16} y={-60} width={32} height={60} fill="#6a3a1a" stroke={INK} strokeWidth={4} />
          <g transform={`translate(0 -240) rotate(${rot})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-10} y={-190} width={20} height={190} fill="#8a5a2a" stroke={INK} strokeWidth={4} /><rect x={10} y={-180} width={46} height={150} fill="#fff" stroke={INK} strokeWidth={4} /></g>)}<circle r={16} fill={INK} /></g></g>
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fbf3dc'), border: `9px solid #6a3a1a`}}><div style={{...A, fontSize: 70}}>🌾 THE MILLER'S PRICES</div>
        <div style={{marginTop: 10, padding: 14, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 34}}>NEW customers</div><div style={{...A, fontSize: 96, color: '#1f9a4a'}}>🪙 5 / sack</div></div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={2}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER (LOYAL CUSTOMER)</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10}}>{[5, 6, 7, 8].map((p, i) => <div key={p} style={{flex: 1, padding: '10px 0', background: i < yrs ? (i ? '#ffe0de' : '#fff') : '#f4f4f4', border: `5px solid ${INK}`, borderRadius: 14, opacity: i < yrs ? 1 : 0.3}}>
          <div style={{fontWeight: 900, fontSize: 26}}>year {i + 1}</div><div style={{...A, fontSize: 60, color: i ? RED : INK}}>{p}</div></div>)}</div>
        {s > T('t01') && <div style={{marginTop: 12, ...A, fontSize: 52, color: '#0a5a5a'}}>"I'M LOYAL! BEST PRICE… RIGHT?" 🤔</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 70}}>SAME FLOUR 🌾</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>Tyler pays</div><div style={{...A, fontSize: 96, color: RED}}>8</div></div>
          <div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>new neighbor pays</div><div style={{...A, fontSize: 96, color: '#1f9a4a'}}>5</div></div></div></div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#f0f0f6')}}><div style={{fontSize: 130}}>🪨🌾🪨</div><div style={{...A, fontSize: 70}}>VILLAGER 2: GRINDS WITH ROCKS</div><div style={{fontWeight: 900, fontSize: 36, color: RED}}>1 sack = 1 whole week 😩</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 38}}>👵 RUTH, ONCE A YEAR:</div>
        <div style={{...A, fontSize: 64, color: '#1f9a4a', lineHeight: 1.08, marginTop: 6}}>"WHAT DO NEW CUSTOMERS PAY?<br />I'M TRYING THE OTHER MILL."</div>
        {s > T('r01', 0.65) && <div style={{marginTop: 10, ...A, fontSize: 80}}><span style={{color: RED, textDecoration: 'line-through'}}>8</span> → <span style={{color: '#1f9a4a'}}>5</span> ✅</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 86, lineHeight: 1.08}}>THE PRICE WAS<br /><span style={{color: RED}}>NEVER FIXED.</span><br />IT WAS WAITING<br />FOR YOU TO <span style={{color: '#1f9a4a'}}>ASK.</span></div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>📞 REAL LIFE: CALL ONCE A YEAR</div>
        <div style={{display: 'flex', gap: 10, marginTop: 12}}>{['📱 phone', '🌐 internet', '🛡️ insurance'].map((x) => <div key={x} style={{flex: 1, padding: '12px 4px', background: '#f0f6ff', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 30}}>{x}</div>)}</div>
        {[['💬', 'ask for their best price'], ['⚖️', "say you're comparing offers"], ['🙂', 'be polite – and ready to switch']].map(([e, t], i) => s > T('f07', 0.3 + i * 0.2) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, padding: '8px 14px', background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 46}}>{e}</span><span style={{fontWeight: 900, fontSize: 32}}>{t}</span></div>)}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#4aa83a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 20}, (_, i) => <path key={i} d={`M${(i * 97) % 1080},${1480 + (i * 61) % 400} l8,-20 l8,20`} fill="#2a8a2a" />)}
        <Who id="r31f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'facepalm'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'smirk'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r31t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'holdCup'}, {t: T('t01'), p: 'present'}, {t: T('f04'), p: 'recoil'}, {t: T('f05'), p: 'slump'}, {t: T('f06'), p: 'think'}, {t: T('f07'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'happy'}, {t: T('t01'), e: 'smirk'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'sad'}, {t: T('f06'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r31r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'present'}, {t: T('f06'), p: 'point'}, {t: T('f07'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f06'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>ARE YOU PAYING <span style={{color: RED}}>MORE</span><br />THAN YOUR NEIGHBOR<br />FOR THE <span style={{color: GOLD}}>SAME THING?</span></>} t2={T2('f01') + 0.15} y={400} size={90} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE VILLAGE WINDMILL 🌾" color={GOLD} size={92} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="THE LOYALTY TAX 📈" color={RED} size={106} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="THE OVERREACTION 🪨" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="RUTH'S ONE QUESTION 💬" color={G} size={92} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 📞" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r031" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"CALL"</span><br />IF YOU'LL CALL 📞</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #3a8ac8 0%, #0a2a4a 55%, #02080e 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r031/mix.wav')} />
  </AbsoluteFill>;
};
