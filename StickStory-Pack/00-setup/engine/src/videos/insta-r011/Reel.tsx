// Instagram Reel r011 – PARABLE "Why does your bank pay you almost nothing? One granary explains it." Finn narrates; Ruth comments; Tyler = farmer who switches.
// Set: golden wheat village – big red granary (left) + small blue granary down the road (right). Graphics: +1 bag deal, granary → baker flow (+7),
// split YOU +1 / KEEPER +6, THE SPREAD bars, dusty sacks, road sign +4, 1 vs 4 bars, winking keeper card, real-life card, checklist.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R011_DUR = TR.duration + 0.3;
const CARD = '#fffaf0', WHEAT = '#e8b84a';
const FINN_W = {...FINN, hoodie: ['#6a8a2a', '#3a5a0a', '#a8c86a'] as [string, string, string]};
const TYLER_W = {...TYLER, hoodie: ['#2a6ad8', '#0a3a9a', '#7aa8ff'] as [string, string, string]};
const RUTH_W = {...RUTH, hoodie: ['#c8502a', '#8a2a0a', '#f08a6a'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = CARD): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)'});
const Bar: React.FC<{label: string; v: number; max: number; color: string; t: number}> = ({label, v, max, color, t}) => { const {s} = useSec(); const k = prog(s, t, 0.8, Easing.out(Easing.cubic));
  return <div style={{display: 'flex', alignItems: 'center', margin: '14px 0'}}><div style={{width: 230, textAlign: 'left', fontWeight: 900, fontSize: 36}}>{label}</div>
    <div style={{flex: 1, height: 74, background: '#eee6d6', border: `6px solid ${INK}`, borderRadius: 16, overflow: 'hidden'}}><div style={{width: `${(v / max) * 100 * k}%`, height: '100%', background: color}} /></div>
    <div style={{width: 120, fontFamily: 'Anton, Impact', fontSize: 64}}>+{v}</div></div>; };

export const Reel011: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const rIn = T('r01') - 0.35, tIn = T('f06') - 0.35;
  const ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, rIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #a8d8ff 0%, #e8f4ff 45%, #ffe8b0 75%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={0} y={1100} width={1080} height={320} fill={WHEAT} />
        {Array.from({length: 46}, (_, i) => <path key={i} d={`M${i * 24},1420 q${4 + 4 * Math.sin(s * 2 + i)},-60 ${2},-${110 + (i % 4) * 20}`} stroke="#c8902a" strokeWidth={5} fill="none" />)}
        <g transform="translate(40 860)"><rect x={0} y={80} width={240} height={220} fill="#b8322e" stroke={INK} strokeWidth={8} /><path d="M-20,90 L120,0 L260,90Z" fill="#7a1a1a" stroke={INK} strokeWidth={8} /><rect x={85} y={190} width={70} height={110} fill="#5a1a1a" stroke={INK} strokeWidth={6} /><text x={120} y={150} textAnchor="middle" fontFamily="Anton, Impact" fontSize={38} fill="#fff">BIG</text></g>
        <g transform="translate(860 960) scale(0.6)"><rect x={0} y={80} width={240} height={220} fill="#2a6ad8" stroke={INK} strokeWidth={10} /><path d="M-20,90 L120,0 L260,90Z" fill="#0a3a8a" stroke={INK} strokeWidth={10} /><rect x={85} y={190} width={70} height={110} fill="#0a2a5a" stroke={INK} strokeWidth={8} /></g>
        <path d="M280,1180 Q600,1120 880,1160" stroke="#d8c08a" strokeWidth={30} fill="none" />
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box()}}><div style={{fontSize: 120}}>🏚️🌾</div><div style={{fontFamily: 'Anton, Impact', fontSize: 92}}>100 BAGS → +1 BAG</div><div style={{fontWeight: 900, fontSize: 36}}>per year, from the big granary</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('r01') - 0.05} rot={0}><div style={{...box()}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontFamily: 'Anton, Impact'}}>
          <div style={{fontSize: 110}}>🏚️</div><div style={{fontSize: 46}}>lends ➜<br /><span style={{color: '#1f9a4a', fontSize: 60}}>⬅ +7</span></div><div style={{fontSize: 110}}>🥖</div></div>
        <div style={{fontWeight: 900, fontSize: 38, marginTop: 10}}>the baker pays back 7 extra bags</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f04') - 0.05} rot={0}><div style={{display: 'flex', gap: 20}}>
        <div style={{...box('#ffe0de'), flex: 1}}><div style={{fontWeight: 900, fontSize: 40}}>YOU</div><div style={{fontFamily: 'Anton, Impact', fontSize: 130, color: RED}}>+1</div></div>
        <div style={{...box('#fff0c0'), flex: 1}}><div style={{fontWeight: 900, fontSize: 40}}>KEEPER</div><div style={{fontFamily: 'Anton, Impact', fontSize: 130, color: '#b8860b'}}>+6</div></div></div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 100}}>THE SPREAD 💰</div>
        <Bar label="pays you" v={1} max={7} color={RED} t={T('f04') + 0.2} /><Bar label="charges" v={7} max={7} color={G} t={T('f04') + 0.5} /></div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#eee6d6')}}><div style={{fontSize: 130}}>🌾🕸️</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>NEVER CHECKS…</div><div style={{fontWeight: 900, fontSize: 38}}>years later: still +1 bag</div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={0}><div style={{...box()}}><div style={{display: 'inline-block', padding: '10px 30px', background: '#2a6ad8', border: `7px solid ${INK}`, borderRadius: 14, fontFamily: 'Anton, Impact', fontSize: 64, color: '#fff'}}>OTHER GRANARY ➜</div>
        <Bar label="big" v={1} max={4} color={RED} t={T('f06') + 0.4} /><Bar label="other" v={4} max={4} color={G} t={T('f06') + 0.8} /><div style={{fontWeight: 900, fontSize: 36}}>same grain · 4× the bags</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05} rot={3}><div style={{...box('#fff0c0')}}><div style={{fontSize: 140}}>😏</div><div style={{fontFamily: 'Anton, Impact', fontSize: 80}}>COUNTING ON YOU<br />NEVER CHECKING</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={T('f09') - 0.05}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84, lineHeight: 1.08}}>SAVINGS RATES VARY<br />A LOT BETWEEN BANKS</div>
        <div style={{fontWeight: 900, fontSize: 36, marginTop: 10}}>online high-yield accounts often pay way more</div></div></Pop>
      <Pop t={T('f09') - 0.05} t2={cta} rot={0}><div style={{...box('#d8f5e2')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 96}}>✅ CHECK YOUR RATE</div><div style={{fontWeight: 900, fontSize: 40, marginTop: 6}}>same money · different granary</div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#a8782a" stroke={INK} strokeWidth={8} />
        <Who id="r11f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_W} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'present'}, {t: T('f04'), p: 'point'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'think'}, {t: T('f08'), p: 'present'}, {t: T('f09'), p: 'point'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'focused'}, {t: T('f07'), e: 'smirk'}, {t: T('f09'), e: 'happy'}]} />
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r11r" who="ruth" tr={TR} x={540} y={1475} R={105} L={RUTH_W} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f04'), p: 'holdCup'}, {t: T('f07'), p: 'point'}, {t: T('f08'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f04'), e: 'focused'}, {t: T('f07'), e: 'laugh'}]} /></g>}
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r11t" who="tyler" tr={TR} x={880} y={1470} R={108} L={TYLER_W} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'present'}, {t: T('t01'), p: 'headGrab'}, {t: T('f07'), p: 'think'}, {t: T('f09'), p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: T('t01'), e: 'shock'}, {t: T('f07'), e: 'focused'}, {t: T('f09'), e: 'laugh'}]} /></g>}
      </svg>
      <Hook text={<>WHY DOES YOUR BANK<br />PAY YOU <span style={{color: RED}}>~NOTHING</span>? 🌾</>} t2={T2('f01') + 0.15} y={420} size={108} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE GRANARY 🌾" color="#fff" size={120} />
      <Big y={110} t={T('f03')} t2={T('r01')} text="YOUR GRAIN GETS LENT OUT" color={GOLD} size={88} />
      <Big y={110} t={T('r01')} t2={T('f04')} text={'"CLEVER MAN" 😏'} color="#fff" size={112} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="THE GAP = PROFIT" color={G} size={112} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="FARMER 1: NEVER CHECKS" color={RED} size={94} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="FARMER 2: SHOPS AROUND" color={G} size={94} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE SECRET 🤫" color={GOLD} size={120} />
      <Big y={110} t={T('f08')} t2={T('f09')} text="REAL LIFE 📰" color="#fff" size={124} />
      <Big y={110} t={T('f09')} t2={cta} text="YOUR MOVE 👇" color={G} size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r011" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"GRAIN"</span><br />IF YOU'LL CHECK YOUR RATE 🌾</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #e8b84a 0%, #8a5a1a 55%, #201004 100%)" glow="#2a6ad8" />
    <Audio src={staticFile('insta-r011/mix.wav')} />
  </AbsoluteFill>;
};
