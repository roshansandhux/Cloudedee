// Instagram Reel r010 – PARABLE "Why own a little of everything? One fruit market explains it." Finn narrates; Tyler = all-in mangoes, Ruth = the basket.
// Set: sunny fruit market (row of striped stalls). Graphics: 3 wallets, mango all-in, coins under the bed, basket of 10 fruits, storm,
// stall scoreboard after the storm, real-life index-fund card, "can still drop" card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R010_DUR = TR.duration + 0.3;
const CARD = '#fffaf0', FRUITS = ['🥭', '🍎', '🍌', '🫐', '🍊', '🍇', '🍐', '🍓', '🍍', '🥝'];
const TYLER_M = {...TYLER, hoodie: ['#ffb020', '#c47a00', '#ffd070'] as [string, string, string]};
const RUTH_M = {...RUTH, hoodie: ['#3a9a6a', '#1a5a3a', '#7ad8a8'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = CARD): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)'});

export const Reel010: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('f05') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const storm = s > T('f06') && s < T('f07');
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: storm ? 'linear-gradient(180deg, #3a4458 0%, #6a7488 60%, #9aa0aa 100%)' : 'linear-gradient(180deg, #8fd8ff 0%, #d8f2ff 55%, #fff2c8 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${i * 220 - 10} 1150)`}>
          <rect x={10} y={40} width={200} height={230} fill="#c8a070" stroke={INK} strokeWidth={6} />
          {Array.from({length: 5}, (_, j) => <path key={j} d={`M${j * 44},0 L${j * 44 + 44},0 L${j * 44 + 44},50 Q${j * 44 + 22},70 ${j * 44},50Z`} fill={j % 2 ? '#fff' : ['#e8323e', '#2a8ad8', '#3fa85a', '#f0a020', '#a64dff'][i]} stroke={INK} strokeWidth={5} />)}
          <text x={110} y={190} textAnchor="middle" fontSize={70}>{FRUITS[i * 2]}</text></g>)}
        {storm && Array.from({length: 40}, (_, i) => <line key={i} x1={(i * 53 + s * 600) % 1100} y1={(i * 97 + s * 1400) % 1400} x2={(i * 53 + s * 600) % 1100 - 20} y2={(i * 97 + s * 1400) % 1400 + 50} stroke="#cfe0ff" strokeWidth={4} />)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05} rot={0}><div style={{display: 'flex', gap: 20}}>{['FRIEND 1', 'FRIEND 2', 'FRIEND 3'].map((n, i) => <div key={n} style={{...box(['#ffe6c0', '#e6e6f0', '#d8f5e2'][i]), flex: 1, padding: '20px 10px'}}>
        <div style={{fontSize: 90}}>👛</div><div style={{fontFamily: 'Anton, Impact', fontSize: 64}}>100 🪙</div><div style={{fontWeight: 900, fontSize: 30}}>{n}</div></div>)}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05}><div style={{...box('#fff0c8')}}><div style={{fontSize: 160}}>🥭</div><div style={{fontFamily: 'Anton, Impact', fontSize: 90}}>ALL 100 🪙 → MANGOES</div><div style={{fontWeight: 900, fontSize: 34}}>friend 1 · "it looks amazing"</div></div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#e6e6f0')}}><div style={{fontSize: 150}}>🛏️</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>100 🪙 UNDER THE BED</div><div style={{fontWeight: 900, fontSize: 34}}>friend 2 · safe… but it never grows</div></div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontSize: 150}}>🧺</div>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, fontSize: 64}}>{FRUITS.map((f) => <span key={f}>{f}</span>)}</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 70, marginTop: 8}}>10 🪙 IN EACH STALL</div><div style={{fontWeight: 900, fontSize: 32}}>friend 3 · a tiny piece of everything</div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={3}><div style={{...box('#3a4458'), color: '#fff'}}><div style={{fontSize: 160}}>⛈️</div><div style={{fontFamily: 'Anton, Impact', fontSize: 100, color: '#ff8a8a'}}>🥭 MANGO TREES: GONE</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box('#e6e6f0')}}><div style={{fontSize: 130}}>🛏️🪙</div><div style={{fontFamily: 'Anton, Impact', fontSize: 90}}>STILL 100 🪙</div><div style={{fontFamily: 'Anton, Impact', fontSize: 64, color: RED}}>…BUT PRICES WENT UP 📉</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={T('f09') - 0.05} rot={0}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 40, marginBottom: 12}}>🧺 THE BASKET AFTER THE STORM</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12}}>{FRUITS.map((f, i) => { const d = i === 0 ? '❌' : [2, 5, 8].includes(i) ? '➖' : '⬆'; return <div key={f} style={{padding: '8px 0', background: '#fff', border: `5px solid ${INK}`, borderRadius: 16}}>
          <div style={{fontSize: 64}}>{f}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 46, color: d === '❌' ? RED : d === '⬆' ? '#1f9a4a' : '#6a6a72'}}>{d}</div></div>; })}</div></div></Pop>
      <Pop t={T('f09') - 0.05} t2={T('f10') - 0.05}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.05}}>INDEX FUND<br />= THE BASKET 🧺</div><div style={{fontWeight: 900, fontSize: 40, marginTop: 10}}>S&amp;P 500 fund ≈ 500 big companies</div></div></Pop>
      <Pop t={T('f10') - 0.05} t2={cta} rot={2}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 48}}>📉 can still drop in a bad year</div><div style={{fontFamily: 'Anton, Impact', fontSize: 88, color: '#1f9a4a', marginTop: 10}}>BUT ONE STORM<br />CAN'T WIPE IT OUT</div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#c89a5a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 130} y={1420} width={8} height={500} fill="rgba(0,0,0,0.12)" />)}
        <Who id="r10f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'present'}, {t: T('f06'), p: 'recoil'}, {t: T('f08'), p: 'point'}, {t: T('f09'), p: 'present'}, {t: T('f10'), p: 'think'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f02'), e: 'happy'}, {t: T('f06'), e: 'shock'}, {t: T('f08'), e: 'happy'}, {t: T('f10'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r10t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_M} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'armsUp'}, {t: T('f04'), p: 'holdCup'}, {t: T('f06'), p: 'headGrab'}, {t: T('f07'), p: 'slump'}, {t: T('f09'), p: 'think'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f06'), e: 'shock'}, {t: T('f07'), e: 'sad'}, {t: T('f09'), e: 'focused'}]} sweat={s > T('f06') && s < T('f09')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r10r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_M} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'present'}, {t: T('f06'), p: 'holdCup'}, {t: T('r01'), p: 'point'}, {t: T('f09'), p: 'holdCup'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f06'), e: 'focused'}, {t: T('r01'), e: 'smirk'}]} /></g>}
      </svg>
      <Hook text={<>WHY OWN A LITTLE<br />OF <span style={{color: G}}>EVERYTHING</span>? 🧺</>} t2={T2('f01') + 0.15} y={420} size={116} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="3 FRIENDS · 100 COINS" color="#fff" size={100} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="FRIEND 1: ALL IN 🥭" color={GOLD} size={104} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="FRIEND 2: HIDE IT 🛏️" color="#fff" size={104} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="FRIEND 3: A BASKET 🧺" color={G} size={100} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THEN… A STORM ⛈️" color={RED} size={116} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE BED: SLOWLY LOSING" color="#fff" size={94} />
      <Big y={110} t={T('f08')} t2={T('r01')} text="THE BASKET: STILL GROWING" color={G} size={90} />
      <Big y={110} t={T('r01')} t2={T('f09')} text={'"I WANTED A BASKET"'} color={GOLD} size={104} />
      <Big y={110} t={T('f09')} t2={T('f10')} text="REAL LIFE 📰" color="#fff" size={124} />
      <Big y={110} t={T('f10')} t2={cta} text="NOT RISK-FREE 👇" color={RED} size={116} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r010" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"BASKET"</span><br />IF YOU'D OWN IT ALL 🧺</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #3fa85a 0%, #1a5a3a 55%, #041a0c 100%)" glow="#f0a020" />
    <Audio src={staticFile('insta-r010/mix.wav')} />
  </AbsoluteFill>;
};
