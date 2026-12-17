// Instagram Reel r032 – PARABLE "Why do some people pay three times more for the same thing? One village cart explains it." Finn narrates; Tyler (rent-to-own), Ruth (saves first).
// Set: dusty market road at golden afternoon, cart maker's shed with a cart. Graphics: cart 30 coins, "ONLY 1 COIN A WEEK!" sign, Tyler's week counter 10→50→90,
// "90 for a 30 cart" card, villager 2 hauling sacks, Ruth's coin jar 30 weeks → buys cart, twist, real-life "weekly × weeks" calculator.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R032_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#e86a3a', '#a83a0a', '#ffc0a0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#5a6ae8', '#2a3aa8', '#b0c0ff'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#4ab07a', '#1a7040', '#b0f0c8'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};

const Cart: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-110,-110 L110,-110 L95,-30 L-95,-30Z" fill="#b8742a" stroke={INK} strokeWidth={6} />
  {[-60, 0, 60].map((d) => <line key={d} x1={d} y1={-108} x2={d * 0.9} y2={-32} stroke="#7a4a1a" strokeWidth={5} />)}
  <line x1={110} y1={-70} x2={200} y2={-40} stroke="#7a4a1a" strokeWidth={10} strokeLinecap="round" />
  {[-60, 60].map((d) => <g key={d} transform={`translate(${d} -10)`}><circle r={34} fill="#8a5a2a" stroke={INK} strokeWidth={6} /><circle r={8} fill={INK} />
    {[0, 60, 120].map((a) => <line key={a} x1={0} y1={-30} x2={0} y2={30} transform={`rotate(${a})`} stroke={INK} strokeWidth={3} />)}</g>)}</g>;

export const Reel032: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const wk = s < T('f04', 0.12) ? 0 : s < T('f04', 0.25) ? 10 : s < T('f04', 0.38) ? 50 : 90;
  const jar = Math.min(30, Math.max(0, Math.round(interpolate(s, [T('r01', 0.05), T('r01', 0.5)], [0, 30], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #f0a050 0%, #ffd890 50%, #fff0d0 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={860} cy={760} r={110} fill="#fff4c0" opacity={0.85} />
        <path d="M-20,1150 Q260,1040 560,1110 T1100,1080 L1100,1440 L-20,1440Z" fill="#c89a5a" stroke={INK} strokeWidth={6} />
        <g transform="translate(130 1180)"><rect x={0} y={-220} width={300} height={220} fill="#a8683a" stroke={INK} strokeWidth={6} /><path d="M-30,-220 L150,-320 L330,-220Z" fill="#6a3a1a" stroke={INK} strokeWidth={6} />
          <rect x={40} y={-190} width={220} height={60} fill="#fbf3dc" stroke={INK} strokeWidth={5} /><text x={150} y={-148} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill={INK}>CART MAKER</text></g>
        <Cart x={720} y={1290} s={1.1} />
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fbf3dc'), border: `9px solid #6a3a1a`}}><div style={{...A, fontSize: 72}}>🛒 ONE NEW CART</div>
        <div style={{...A, fontSize: 130, color: '#1f9a4a', lineHeight: 1.05}}>🪙 30 COINS</div><div style={{fontWeight: 900, fontSize: 36, color: RED}}>nobody has 30 coins 😬</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={3}><div style={{...box('#ffe14a')}}><div style={{fontWeight: 900, fontSize: 40}}>NEW SIGN:</div>
        <div style={{...A, fontSize: 96, lineHeight: 1.05}}>TAKE IT HOME TODAY!<br /><span style={{color: RED}}>ONLY 1 COIN</span><br />A WEEK!</div>
        {s > T('t01') && <div style={{marginTop: 10, ...A, fontSize: 54, color: '#2a3aa8'}}>"1 COIN? THAT'S NOTHING!" 😎</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER'S CART 🛒</div>
        <div style={{display: 'flex', gap: 12, marginTop: 10}}>{[10, 50, 90].map((w) => <div key={w} style={{flex: 1, padding: '10px 0', background: wk >= w ? '#ffe0de' : '#f4f4f4', border: `5px solid ${INK}`, borderRadius: 14, opacity: wk >= w ? 1 : 0.3}}>
          <div style={{fontWeight: 900, fontSize: 28}}>week {w}</div><div style={{...A, fontSize: 64, color: RED}}>{w} 🪙</div></div>)}</div>
        {s > T('f04', 0.6) && <div style={{marginTop: 14, ...A, fontSize: 70, lineHeight: 1.05}}>PAID <span style={{color: RED}}>90</span> FOR A <span style={{color: '#1f9a4a'}}>30</span> CART<br /><span style={{color: RED}}>= 3× THE PRICE</span></div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#f0f0f6')}}><div style={{fontSize: 130}}>🧍‍♂️🎒🌾🌾</div><div style={{...A, fontSize: 68}}>VILLAGER 2: NO CART AT ALL</div><div style={{fontWeight: 900, fontSize: 36, color: RED}}>carries every sack on his back 😩</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 38}}>👵 RUTH: 1 COIN A WEEK → HER JAR</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, marginTop: 10}}><div style={{fontSize: 120}}>🫙</div><div style={{...A, fontSize: 110, color: '#1f9a4a'}}>{jar} / 30</div></div>
        {s > T('r01', 0.55) && <div style={{...A, fontSize: 64, lineHeight: 1.08}}>WEEK 30: BUYS THE CART ✅<br /><span style={{color: '#1f9a4a'}}>THEN THE COINS STAY HERS</span></div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 84, lineHeight: 1.08}}>SAME <span style={{color: GOLD, WebkitTextStroke: '3px #17110d'}}>1 COIN</span> A WEEK.<br />TYLER PAID THE<br /><span style={{color: RED}}>CART MAKER.</span><br />RUTH PAID <span style={{color: '#1f9a4a'}}>HERSELF</span><br />FIRST.</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>📺 REAL LIFE: RENT-TO-OWN</div>
        <div style={{display: 'flex', gap: 10, marginTop: 12}}>{['📺 TVs', '📱 phones', '🛋️ furniture'].map((x) => <div key={x} style={{flex: 1, padding: '12px 4px', background: '#f0f6ff', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 32}}>{x}</div>)}</div>
        {s > T('f07', 0.4) && <div style={{marginTop: 14, padding: '12px 10px', background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 18}}><div style={{fontWeight: 900, fontSize: 32}}>before you sign:</div>
          <div style={{...A, fontSize: 62}}>WEEKLY × WEEKS = 😳</div></div>}
        {s > T('f07', 0.75) && <div style={{marginTop: 12, padding: '10px', background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 36}}>✅ save first · or buy used</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#b8874a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={(i * 131) % 1080} cy={1490 + (i * 67) % 380} r={6 + (i % 3) * 3} fill="#9a6a32" />)}
        <Who id="r32f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'facepalm'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'smirk'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r32t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'armsUp'}, {t: T('f04'), p: 'idle'}, {t: T('f04', 0.6), p: 'recoil'}, {t: T('f05'), p: 'slump'}, {t: T('f06'), p: 'think'}, {t: T('f07'), p: 'idle'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f04'), e: 'happy'}, {t: T('f04', 0.6), e: 'shock'}, {t: T('f05'), e: 'sad'}, {t: T('f06'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r32r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01', 0.55), p: 'armsUp'}, {t: T('f06'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('r01', 0.55), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY DO SOME PEOPLE<br />PAY <span style={{color: RED}}>3× MORE</span><br />FOR THE <span style={{color: GOLD}}>SAME THING?</span></>} t2={T2('f01') + 0.15} y={400} size={92} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE VILLAGE CART 🛒" color={GOLD} size={96} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="THE WEEKLY TRAP ⏳" color={RED} size={100} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="THE OVERREACTION 🎒" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="RUTH'S COIN JAR 🫙" color={G} size={100} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 📺" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r032" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"WEEKS"</span><br />IF IT SHOCKED YOU 😳</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #c86a3a 0%, #4a1a0a 55%, #0e0402 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r032/mix.wav')} />
  </AbsoluteFill>;
};
