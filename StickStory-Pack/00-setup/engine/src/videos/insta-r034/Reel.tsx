// Instagram Reel r034 – PARABLE "Why do some people stay broke, even with a good job? One lantern explains it." Finn narrates; Tyler (new lantern every season), Ruth (keeps hers).
// Set: village lantern shop at blue dusk, glowing windows, stars. Graphics: lantern 12 coins, "NEW MODEL – 5% SHINIER", Tyler's 4 seasons = 48 coins,
// villager 2 in the dark, Ruth's jar (12 + 36 saved), twist "same light, +36 coins", real life: keep the phone, save the upgrade money.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R034_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#2ab0b0', '#0a7070', '#a0f0f0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#e8a03a', '#a8600a', '#ffd8a0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#a05ad8', '#6a2a98', '#e0c0ff'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const Lantern: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <circle cx={0} cy={0} r={90} fill="#ffe58a" opacity={0.28 * glow} /><path d="M-10,-70 Q0,-95 10,-70" fill="none" stroke={INK} strokeWidth={5} />
  <rect x={-34} y={-70} width={68} height={14} fill="#5a3a1a" stroke={INK} strokeWidth={4} /><rect x={-28} y={-56} width={56} height={84} rx={8} fill="#ffe58a" stroke={INK} strokeWidth={5} />
  <rect x={-34} y={28} width={68} height={14} fill="#5a3a1a" stroke={INK} strokeWidth={4} /><path d="M0,-30 Q12,-10 0,8 Q-12,-10 0,-30Z" fill="#ff9a2a" /></g>;

export const Reel034: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const n = s < T('f04', 0.2) ? 1 : s < T('f04', 0.4) ? 2 : s < T('f04', 0.55) ? 3 : 4;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #0a1a4a 0%, #2a4a8a 55%, #6a7ab8 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 173) % 1080} cy={680 + (i * 97) % 360} r={2 + (i % 3)} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(s * 2 + i))} />)}
        <g transform="translate(560 1200)"><rect x={0} y={-330} width={440} height={330} fill="#6a4a3a" stroke={INK} strokeWidth={6} /><path d="M-30,-330 L220,-450 L470,-330Z" fill="#3a2a2a" stroke={INK} strokeWidth={6} />
          <rect x={40} y={-260} width={160} height={130} fill="#ffd86a" stroke={INK} strokeWidth={5} /><rect x={240} y={-260} width={160} height={130} fill="#ffd86a" stroke={INK} strokeWidth={5} />
          <rect x={90} y={-320} width={260} height={50} fill="#fbf3dc" stroke={INK} strokeWidth={5} /><text x={220} y={-283} textAnchor="middle" fontFamily="Anton, Impact" fontSize={36} fill={INK}>LANTERN SHOP</text></g>
        <path d="M-20,1220 Q400,1160 1100,1220 L1100,1440 L-20,1440Z" fill="#3a5a3a" stroke={INK} strokeWidth={6} />
        <Lantern x={640} y={1060} s={0.8} /><Lantern x={920} y={1060} s={0.8} />
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fbf3dc')}}><div style={{...A, fontSize: 72}}>🏮 ONE LANTERN EACH</div>
        <div style={{...A, fontSize: 130, color: '#1f9a4a', lineHeight: 1.05}}>🪙 12 COINS</div><div style={{fontWeight: 900, fontSize: 38}}>works great ✅</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={3}><div style={{...box('#ffe14a')}}><div style={{fontWeight: 900, fontSize: 40}}>✨ NEXT SEASON ✨</div>
        <div style={{...A, fontSize: 96, lineHeight: 1.05}}>NEW MODEL!<br /><span style={{color: RED}}>5% SHINIER</span></div><div style={{fontWeight: 900, fontSize: 36}}>(same light)</div>
        {s > T('t01') && <div style={{marginTop: 10, ...A, fontSize: 52, color: '#a8600a'}}>"MINE LOOKS SO OLD NOW!" 😩</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER'S LANTERNS 🏮</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10}}>{[1, 2, 3, 4].map((i) => <div key={i} style={{flex: 1, padding: '10px 0', background: i <= n ? '#ffe0de' : '#f4f4f4', border: `5px solid ${INK}`, borderRadius: 14, opacity: i <= n ? 1 : 0.3}}>
          <div style={{fontWeight: 900, fontSize: 26}}>season {i}</div><div style={{...A, fontSize: 56, color: RED}}>12</div></div>)}</div>
        {s > T('f04', 0.55) && <div style={{marginTop: 12, ...A, fontSize: 80, color: RED}}>= 48 COINS 😬</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#2a2a3a'), color: '#fff'}}><div style={{fontSize: 130}}>🌑📖🤕</div><div style={{...A, fontSize: 66}}>VILLAGER 2: NO LANTERN AT ALL</div><div style={{fontWeight: 900, fontSize: 38, color: '#ff8a80'}}>reads in the dark · trips a lot</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 38}}>👵 RUTH: KEEPS IT UNTIL IT BREAKS</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 10}}><div style={{fontSize: 110}}>🫙</div>
          <div style={{...A, fontSize: 64, color: '#1f9a4a', lineHeight: 1.08, textAlign: 'left'}}>+ THE NEW-LANTERN<br />MONEY, EVERY SEASON</div></div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 70}}>AFTER 4 SEASONS</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>Tyler spent</div><div style={{...A, fontSize: 96, color: RED}}>48</div></div>
          <div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>Ruth spent 12</div><div style={{...A, fontSize: 96, color: '#1f9a4a'}}>+36 🫙</div></div></div>
        <div style={{marginTop: 10, ...A, fontSize: 56}}>SAME LIGHT 💡</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>📱 REAL LIFE: YOUR PHONE</div>
        <div style={{marginTop: 12, padding: 12, background: '#f0f6ff', border: `6px solid ${INK}`, borderRadius: 18, ...A, fontSize: 60}}>STILL WORKS? KEEP IT ✅</div>
        {s > T('f07', 0.35) && <div style={{marginTop: 12, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 18, fontWeight: 900, fontSize: 38}}>🫙 put the upgrade money aside</div>}
        {s > T('f07', 0.7) && <div style={{marginTop: 12, ...A, fontSize: 52, color: '#1f9a4a'}}>GOOD JOB → REAL SAVINGS 💪</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#4a5a6a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 8}, (_, i) => <rect key={i} x={i * 140 + 10} y={1460 + (i % 2) * 120} width={120} height={60} rx={10} fill="#5a6a7a" stroke={INK} strokeWidth={4} />)}
        <Who id="r34f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffe58a"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'shrug'}, {t: T('f04'), p: 'facepalm'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'smirk'}, {t: T('f04'), e: 'worried'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r34t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffe58a"
          poses={[{t: 0, p: 'headGrab'}, {t: T('f04'), p: 'holdCup'}, {t: T('f05'), p: 'idle'}, {t: T('f06'), p: 'slump'}, {t: T('f07'), p: 'think'}]}
          exprs={[{t: 0, e: 'worried'}, {t: T('f04'), e: 'happy'}, {t: T('f06'), e: 'sad'}, {t: T('f07'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r34r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffe58a"
          poses={[{t: 0, p: 'holdCup'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f06'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY DO SOME PEOPLE<br />STAY <span style={{color: RED}}>BROKE</span>, EVEN<br />WITH A <span style={{color: GOLD}}>GOOD JOB?</span></>} t2={T2('f01') + 0.15} y={400} size={92} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE LANTERN 🏮" color={GOLD} size={110} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="THE UPGRADE TRAP ✨" color={RED} size={100} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="THE OVERREACTION 🌑" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="RUTH'S JAR 🫙" color={G} size={110} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 📱" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r034" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"KEEP"</span><br />IF IT STILL WORKS 📱</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #2a6ab8 0%, #0a1a4a 55%, #02050e 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r034/mix.wav')} />
  </AbsoluteFill>;
};
