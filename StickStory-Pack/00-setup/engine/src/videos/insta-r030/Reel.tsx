// Instagram Reel r030 – PARABLE "Should you open the store card to save 20% today? One village tailor explains it." Finn narrates; Tyler (club tab), Ruth (saved up, pays coins).
// Set: cozy tailor shop, evening lamplight. Graphics: coat 10 coins + "JOIN MY CLUB – 2 OFF TODAY!" banner, tab book with months ticking and "extras" coins piling up,
// villager 2 shivering without a coat, Ruth's saved coins → coat, twist (pay in full = discount wins / carry tab = bait), real-life card ($200 → $160 at example 30% APR, $10/mo → 21 months, $46.90 interest > $40 saved).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R030_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#3a8a5a', '#0a5a2a', '#9ad8b0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#e8783a', '#a8380a', '#ffc09a'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#5a6ad8', '#2a3a9a', '#b0b8ff'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const Tile: React.FC<{bg?: string; children: React.ReactNode}> = ({bg = '#fff', children}) => <div style={{flex: 1, padding: 12, background: bg, border: `6px solid ${INK}`, borderRadius: 16}}>{children}</div>;

export const Reel030: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('f02') + 0.6, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const mo = Math.round(interpolate(s, [T('f03', 0.3), T('f04', 0.3)], [1, 21], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const extras = Math.round(interpolate(s, [T('f03', 0.5), T('f04', 0.4)], [0, 5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const sway = Math.sin(s * 1.6) * 4;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #4a2a1a 0%, #7a4a2a 40%, #a8703a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 90} y={0} width={86} height={1420} fill={i % 2 ? '#8a5432' : '#7a4a2a'} />)}
        <g transform={`translate(540 0) rotate(${sway})`}><line x1={0} y1={0} x2={0} y2={880} stroke={INK} strokeWidth={5} /><path d="M-70,880 L70,880 L40,830 L-40,830Z" fill="#e8b83a" stroke={INK} strokeWidth={5} /><circle cx={0} cy={900} r={22} fill="#fff4b0" /></g>
        <circle cx={540} cy={900} r={260} fill="#ffd88a" opacity={0.18} />
        <g transform="translate(70 1000)"><rect x={0} y={0} width={14} height={420} fill="#3a2010" /><rect x={-40} y={0} width={240} height={12} fill="#3a2010" />
          {['#c83a3a', '#3a6ac8', '#3aa86a'].map((c, i) => <path key={c} d={`M${10 + i * 70},20 l-30,60 l0,170 l70,0 l0,-170 l-30,-60Z`} fill={c} stroke={INK} strokeWidth={5} />)}</g>
        <g transform="translate(880 1000)"><ellipse cx={0} cy={60} rx={70} ry={90} fill="#e8d0b0" stroke={INK} strokeWidth={6} /><rect x={-8} y={150} width={16} height={230} fill="#3a2010" /><path d="M-60,380 L60,380 L0,350Z" fill="#3a2010" /></g>
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fff8e8')}}><div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24}}><span style={{fontSize: 120}}>🧥</span><span style={{...A, fontSize: 96}}>🪙 10</span></div>
        {s > T('f02', 0.5) && <div style={{marginTop: 10, padding: '12px 10px', background: RED, border: `6px solid ${INK}`, borderRadius: 16, ...A, fontSize: 56, color: '#fff', transform: 'rotate(-2deg)'}}>✨ JOIN MY CLUB – 2 OFF TODAY!</div>}
        {s > T('t01') && <div style={{marginTop: 12, ...A, fontSize: 56, color: '#a8380a'}}>"FREE MONEY! PUT IT ON MY TAB!" 🤑</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box('#fbf3dc'), border: `9px solid #6a3a1a`}}><div style={{...A, fontSize: 70}}>📒 TYLER'S CLUB TAB</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}><Tile><div style={{fontWeight: 900, fontSize: 28}}>month</div><div style={{...A, fontSize: 86}}>{mo}</div></Tile>
          <Tile bg="#ffe0de"><div style={{fontWeight: 900, fontSize: 28}}>"extras for waiting"</div><div style={{fontSize: 44, minHeight: 104, lineHeight: '104px'}}>{'🪙'.repeat(Math.max(0, extras)) || '–'}</div></Tile></div>
        {s > T('f04', 0.5) && <div style={{display: 'flex', gap: 14, marginTop: 12}}><Tile bg="#d8f5e2"><div style={{fontWeight: 900, fontSize: 28}}>saved at counter</div><div style={{...A, fontSize: 64, color: '#1f9a4a'}}>🪙 2</div></Tile>
          <Tile bg="#ffe0de"><div style={{fontWeight: 900, fontSize: 28}}>paid in extras</div><div style={{...A, fontSize: 64, color: RED}}>🪙 5</div></Tile></div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05}><div style={{...box('#e8f4ff')}}><div style={{fontSize: 130}}>🥶❄️</div><div style={{...A, fontSize: 72}}>VILLAGER 2: NO COAT, EVER</div><div style={{fontWeight: 900, fontSize: 36, color: '#2a6ac8'}}>shivering all winter</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05} rot={2}><div style={{...box('#d8f5e2')}}><div style={{...A, fontSize: 66, color: '#1f9a4a'}}>RUTH: SAVE FIRST, THEN BUY</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 8, fontSize: 96}}><span>🫙</span><span style={{...A, fontSize: 70}}>🪙10 →</span><span>🧥</span></div>
        {s > T('r01', 0.6) && <div style={{fontWeight: 900, fontSize: 36}}>no club · no tab · no bill 📭</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 64}}>THE TWIST 🤯</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}><Tile bg="#d8f5e2"><div style={{fontSize: 60}}>✅</div><div style={{fontWeight: 900, fontSize: 30}}>pay the whole tab right away</div><div style={{...A, fontSize: 46, color: '#1f9a4a'}}>DISCOUNT WINS</div></Tile>
          <Tile bg="#ffe0de"><div style={{fontSize: 60}}>🪝</div><div style={{fontWeight: 900, fontSize: 30}}>carry it month after month</div><div style={{...A, fontSize: 46, color: RED}}>IT'S BAIT</div></Tile></div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta} rot={2}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 40}}>📰 REAL LIFE · STORE CARD</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 10, ...A, fontSize: 56}}><span>$200</span><span style={{color: '#1f9a4a'}}>−20%</span><span>=</span><span>$160</span></div>
        <div style={{fontWeight: 900, fontSize: 30}}>example 30% APR · paying $10 a month</div>
        {s > T('f07', 0.6) && <div style={{display: 'flex', gap: 12, marginTop: 12}}><Tile bg="#ffe0de"><div style={{fontWeight: 900, fontSize: 26}}>time</div><div style={{...A, fontSize: 56, color: RED}}>21 MO</div></Tile>
          <Tile bg="#ffe0de"><div style={{fontWeight: 900, fontSize: 26}}>interest</div><div style={{...A, fontSize: 56, color: RED}}>$46.90</div></Tile><Tile bg="#d8f5e2"><div style={{fontWeight: 900, fontSize: 26}}>you "saved"</div><div style={{...A, fontSize: 56, color: '#1f9a4a'}}>$40</div></Tile></div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#5a3418" stroke={INK} strokeWidth={8} />
        {Array.from({length: 6}, (_, i) => <rect key={i} x={0} y={1440 + i * 80} width={1080} height={6} fill="#3a2010" />)}
        <rect x={140} y={1560} width={800} height={260} rx={20} fill="#a83a3a" opacity={0.5} />
        <Who id="r30f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffd88a"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'facepalm'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'smirk'}, {t: T('f04'), e: 'worried'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'focused'}, {t: T('f07'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r30t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffd88a"
          poses={[{t: 0, p: 'think'}, {t: T('t01'), p: 'armsUp'}, {t: T('f03'), p: 'holdCup'}, {t: T('f04'), p: 'slump'}, {t: T('f06'), p: 'facepalm'}, {t: T('f07'), p: 'think'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('t01'), e: 'laugh'}, {t: T('f03'), e: 'happy'}, {t: T('f04'), e: 'sad'}, {t: T('f06'), e: 'worried'}, {t: T('f07'), e: 'focused'}]} sweat={s > T('f04') && s < T('f05')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r30r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffd88a"
          poses={[{t: 0, p: 'present'}, {t: T('f06'), p: 'point'}, {t: T('f07'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f06'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>OPEN THE <span style={{color: GOLD}}>STORE CARD</span><br />TO SAVE <span style={{color: RED}}>20%</span><br />TODAY? 🛍️</>} t2={T2('f01') + 0.15} y={400} size={100} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE VILLAGE TAILOR 🧵" color={GOLD} size={100} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="THE CLUB TAB 📒" color={RED} size={112} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="THE OVERREACTION 🥶" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="RUTH'S WAY 🫙" color={G} size={118} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="DISCOUNT OR BAIT? 🪝" color="#fff" size={100} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r030" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"STORE"</span><br />IF YOU GOT ONE 🛍️</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #a8603a 0%, #3a1a0a 55%, #0c0402 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r030/mix.wav')} />
  </AbsoluteFill>;
};
