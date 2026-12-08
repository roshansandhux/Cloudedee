// Instagram Reel r015 – PARABLE "Why do you leave the store with more than you planned? One market explains it." Finn narrates; Tyler (duck), Ruth (list).
// Set: cosy town market at night with fairy lights (December). Graphics: store map with the path to the bread at the back, eye-level shelf,
// .99 price tag + checkout candy, three shoppers cards, "the store has a plan" card, list-as-shield card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R015_DUR = TR.duration + 0.3;
const CARD = '#fffaf0';
const FINN_N = {...FINN, hoodie: ['#2a8a7a', '#0a5a4a', '#6ad8c8'] as [string, string, string]};
const TYLER_N = {...TYLER, hoodie: ['#e8c020', '#a88a00', '#fff070'] as [string, string, string]};
const RUTH_N = {...RUTH, hoodie: ['#a83a3a', '#6a1a1a', '#e87a7a'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = CARD): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)'});

const StoreMap: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const k = interpolate(s, [t + 0.6, t + 3.5], [0, 1], clamp);
  const path = 'M380,540 L380,440 L80,440 L80,300 L680,300 L680,160 L380,160 L380,70';
  return <div style={{position: 'absolute', left: 80, right: 80, top: 360, transform: `scale(${p})`}}><div style={{...box(), padding: 18}}>
    <svg width={760} height={600}>
      <rect x={20} y={20} width={720} height={560} rx={20} fill="#f4ecdc" stroke={INK} strokeWidth={6} />
      {[[140, 360, '🍪'], [520, 360, '🕯️'], [200, 220, '🦆'], [560, 220, '🧸'], [180, 100, '🍫']].map(([x, y, e]: any) => <g key={e}><rect x={x - 90} y={y - 40} width={180} height={70} rx={12} fill="#fff" stroke={INK} strokeWidth={5} /><text x={x} y={y + 10} textAnchor="middle" fontSize={50}>{e}</text></g>)}
      <rect x={300} y={30} width={160} height={70} rx={12} fill={GOLD} stroke={INK} strokeWidth={6} /><text x={380} y={80} textAnchor="middle" fontSize={50}>🍞</text>
      <rect x={320} y={540} width={120} height={36} fill="#3a8a5a" stroke={INK} strokeWidth={5} /><text x={380} y={567} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#fff">ENTRANCE</text>
      <path d={path} stroke={RED} strokeWidth={10} fill="none" strokeDasharray="2200" strokeDashoffset={2200 * (1 - k)} strokeLinecap="round" />
    </svg><div style={{fontFamily: 'Anton, Impact', fontSize: 56}}>BREAD = ALL THE WAY AT THE BACK</div></div></div>; };

export const Reel015: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #0e1838 0%, #2a2a5a 50%, #5a3a5a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d={`M0,260 ${Array.from({length: 9}, (_, i) => `Q${i * 135 + 67},330 ${(i + 1) * 135},260`).join(' ')}`} stroke="#3a3a3a" strokeWidth={4} fill="none" />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={i * 64 + 30} cy={280 + Math.sin(i * 1.3) * 18} r={11} fill={['#ffd84a', '#ff6a8a', '#6ae0ff', '#8aff8a'][i % 4]} opacity={0.6 + 0.4 * Math.abs(Math.sin(s * 3 + i))} />)}
        {[[60, 1080], [800, 1060]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={240} height={340} fill="#7a4a2a" stroke={INK} strokeWidth={6} />
          {Array.from({length: 5}, (_, j) => <path key={j} d={`M${x + j * 48},${y} l48,0 l0,40 q-24,18 -48,0Z`} fill={j % 2 ? '#fff' : ['#d8323e', '#2a8a5a'][i]} stroke={INK} strokeWidth={4} />)}</g>)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box()}}><div style={{fontSize: 150}}>🍞</div><div style={{fontFamily: 'Anton, Impact', fontSize: 92}}>EVERYONE COMES FOR BREAD</div></div></Pop>
      <StoreMap t={T('f03') - 0.05} t2={T('f04') - 0.05} />
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05} rot={0}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 40, marginBottom: 10}}>THE SHELF 👀</div>
        {[['👀 EYE LEVEL', '$8.99 fancy brand', '#ffe0de'], ['', '$5.49', '#f4ecdc'], ['👟 DOWN LOW', '$2.99 the deal', '#d8f5e2']].map(([l, p, bg], i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '10px 0', padding: '14px 20px', background: bg, border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 38}}><span>{l || '…'}</span><span>{p}</span></div>)}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05} rot={0}><div style={{display: 'flex', gap: 20}}>
        <div style={{...box('#fff0c0'), flex: 1}}><div style={{fontFamily: 'Anton, Impact', fontSize: 110}}>$3.99</div><div style={{fontWeight: 900, fontSize: 32}}>feels like $3… it's $4</div></div>
        <div style={{...box('#ffe0de'), flex: 1}}><div style={{fontSize: 110}}>🍬🧾</div><div style={{fontWeight: 900, fontSize: 32}}>candy at the checkout</div></div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('r01') - 0.05} rot={0}><div style={{display: 'flex', gap: 16}}>{[['🛒🦆', 'WANDERS', 'buys whatever looks fun', '#ffe0de', T('f06')], ['😰🚫', 'PANICS', 'skips the bread too', '#e6e6f0', T('f07')], ['📝🍞', 'HAS A LIST', 'in, bread, out', '#d8f5e2', T('f08')]].map(([e, h, sub, bg, at]: any, i) => { const on = s >= at - 0.05;
        return <div key={h} style={{...box(on ? bg : '#cfd8dc'), flex: 1, padding: '20px 10px', opacity: on ? 1 : 0.45, transform: `scale(${i === 2 && on ? 1.06 : 1})`}}><div style={{fontSize: 80}}>{e}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 50}}>{h}</div><div style={{fontWeight: 800, fontSize: 26}}>{sub}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 36, color: '#6a6a72', marginTop: 6}}>SHOPPER {i + 1}</div></div>; })}</div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f09') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.05}}>THE STORE HAS A PLAN.<br /><span style={{color: '#1f9a4a'}}>SO SHOULD YOU.</span></div></div></Pop>
      <Pop t={T('f09') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 76, lineHeight: 1.1}}>STORES DESIGN AISLES<br />TO MAKE YOU BUY MORE</div>
        <div style={{marginTop: 12, display: 'inline-block', padding: '10px 26px', background: G, border: `7px solid ${INK}`, borderRadius: 18, fontFamily: 'Anton, Impact', fontSize: 64}}>🛡️ LIST + BUDGET</div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#4a3a4a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 8}, (_, i) => Array.from({length: 4}, (_, j) => <rect key={`${i}-${j}`} x={i * 140 + (j % 2) * 70} y={1420 + j * 125} width={70} height={125} fill={(i + j) % 2 ? '#5a4a5a' : '#4a3a4a'} />))}
        <Who id="r15f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_N} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('t01'), p: 'facepalm'}, {t: T('f04'), p: 'present'}, {t: T('f08'), p: 'armsUp'}, {t: T('f09'), p: 'point'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f02'), e: 'happy'}, {t: T('t01'), e: 'laugh'}, {t: T('f04'), e: 'focused'}, {t: T('f08'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r15t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_N} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'armsUp'}, {t: T('f04'), p: 'holdCup'}, {t: T('f06'), p: 'armsUp'}, {t: T('f08'), p: 'think'}, {t: T('f09'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f04'), e: 'happy'}, {t: T('f08'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r15r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_N} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f09'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f09'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY YOU ALWAYS<br />BUY <span style={{color: GOLD}}>MORE</span> THAN PLANNED 🛒</>} t2={T2('f01') + 0.15} y={420} size={106} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE MARKET 🏪" color="#fff" size={120} />
      <Big y={110} t={T('f03')} t2={T('t01')} text="TRICK 1: THE LONG WALK" color={GOLD} size={96} />
      <Big y={110} t={T('t01')} t2={T('f04')} text="…AND A DUCK 🦆" color="#fff" size={116} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="TRICK 2: EYE LEVEL 👀" color={GOLD} size={100} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="TRICK 3: .99 + CANDY" color={GOLD} size={100} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="3 SHOPPERS" color="#fff" size={124} />
      <Big y={110} t={T('r01')} t2={T('f09')} text="GRANDMA'S RULE" color={G} size={116} />
      <Big y={110} t={T('f09')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r015" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"LIST"</span><br />IF YOU'RE BRINGING ONE 📝</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #5a3a8a 0%, #1a1438 55%, #06040e 100%)" glow="#d8323e" />
    <Audio src={staticFile('insta-r015/mix.wav')} />
  </AbsoluteFill>;
};
