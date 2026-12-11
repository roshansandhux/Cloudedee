// Instagram Reel r021 – PARABLE "Why do people who look rich go broke? One village hat contest explains it." Finn narrates; Tyler (hat race), Ruth (plain hat, full chest).
// Set: sunny village green, contest stage + bunting. Graphics: equal start (10 coins/week + straw hat), growing hats (feather → bells → bird → fountain),
// hidden coin chests emptying, Ruth's chest filling, twist card, real-life card "wealth = what you own – what you owe".
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R021_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#e84a6a', '#a81a3a', '#ff9ab0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#4a8ae8', '#1a4aa8', '#9ac0ff'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#6ab84a', '#3a7a1a', '#b0e89a'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const Chest: React.FC<{v: number; label: string; hat: string}> = ({v, label, hat}) => <div style={{flex: 1, textAlign: 'center'}}>
  <div style={{fontSize: 90, height: 110}}>{hat}</div>
  <div style={{height: 180, width: 170, margin: '0 auto', border: `7px solid ${INK}`, borderRadius: 16, position: 'relative', background: '#7a4a20', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${v * 100}%`, background: `repeating-linear-gradient(0deg, ${GOLD} 0 16px, #e0a820 16px 20px)`}} /></div>
  <div style={{fontWeight: 900, fontSize: 30, marginTop: 8}}>{label}</div></div>;

export const Reel021: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('f06') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const drain = interpolate(s, [T('f05', 0.3), T('f05', 0.9)], [0.6, 0.05], clamp), fill = interpolate(s, [T('f06', 0.4), T('r01', 0.6)], [0.6, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #7ac8ff 0%, #bfe6ff 55%, #e8f6ff 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={150} cy={1000} r={70} fill="#fff6b0" opacity={0.8} />
        {[[120, 1180, 160], [900, 1160, 190]].map(([x, y, r], i) => <g key={i}><rect x={x - 14} y={y} width={28} height={240} fill="#7a4a2a" stroke={INK} strokeWidth={5} /><circle cx={x} cy={y} r={r * 0.6} fill="#5ab84a" stroke={INK} strokeWidth={6} /></g>)}
        <rect x={0} y={1300} width={1080} height={140} fill="#8ad86a" />
        <path d="M0,1040 Q270,1120 540,1040 T1080,1040" fill="none" stroke={INK} strokeWidth={4} />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 80 + 10},${1050 + 40 * Math.sin((i / 13) * Math.PI) * 0.6} l30,0 l-15,40z`} fill={['#ff5a5a', '#ffd05a', '#5ab0ff'][i % 3]} stroke={INK} strokeWidth={3} />)}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fff8e0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 80}}>EVERYONE STARTS EQUAL</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 30, marginTop: 10, fontSize: 110}}>👒👒👒</div><div style={{fontWeight: 900, fontSize: 40}}>🪙 10 coins a week · 1 plain straw hat</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 72}}>THE HAT RACE 🏁</div>
        <div style={{display: 'flex', justifyContent: 'space-around', marginTop: 10}}>
          <div><div style={{fontSize: 100}}>{s > T('f04', 0.2) ? '🐦' : '🪶'}</div><div style={{fontSize: 90, marginTop: -30}}>👒</div><div style={{fontWeight: 900, fontSize: 30}}>Villager 1</div></div>
          {s > T('t01') && <div><div style={{fontSize: 100}}>{s > T('f04', 0.6) ? '⛲' : '🪶🔔'}</div><div style={{fontSize: 90, marginTop: -30}}>👒</div><div style={{fontWeight: 900, fontSize: 30}}>Tyler</div></div>}</div>
        {s > T('t01', 0.65) && s < T('f04') && <div style={{marginTop: 10, fontWeight: 900, fontSize: 34, color: RED}}>💳 bought with BORROWED coins</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f07') - 0.05}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 70}}>WHAT NOBODY SEES 👀</div>
        <div style={{display: 'flex', marginTop: 12}}><Chest v={drain} label="Villager 1" hat="🐦" /><Chest v={drain * 0.7} label="Tyler" hat="⛲" />{s > T('f06') - 0.1 && <Chest v={fill} label="Villager 3" hat="👒" />}</div>
        {s > T('f05', 0.5) && s < T('f06') && <div style={{marginTop: 10, fontWeight: 900, fontSize: 34, color: RED}}>taller hats · emptier chests</div>}
        {s > T('r01', 0.6) && <div style={{marginTop: 10, fontWeight: 900, fontSize: 34, color: '#1f9a4a'}}>plain hat · FULL chest · owes nobody</div>}</div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 82, lineHeight: 1.08}}>THE FANCY HATS<br /><span style={{color: RED}}>LOOKED</span> RICH.<br />THE PLAIN HAT<br /><span style={{color: '#1f9a4a'}}>WAS</span> RICH. 👒</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta} rot={2}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 82, lineHeight: 1.05}}>RICH = WHAT YOU <span style={{color: '#1f9a4a'}}>OWN</span><br />– WHAT YOU <span style={{color: RED}}>OWE</span></div>
        {s > T('f08', 0.55) && <div style={{marginTop: 14, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 34}}>🚗👟📱 spending to impress = an empty chest in disguise</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#c89a5a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 10}, (_, i) => <rect key={i} x={0} y={1420 + i * 50} width={1080} height={4} fill="#a87a3a" />)}
        <Who id="r21f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#fff6b0"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'point'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'think'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'armsUp'}, {t: T('f08'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'worried'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'laugh'}, {t: T('f08'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r21t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#fff6b0"
          poses={[{t: 0, p: 'present'}, {t: T('f04'), p: 'armsUp'}, {t: T('f05'), p: 'headGrab'}, {t: T('f07'), p: 'slump'}, {t: T('f08'), p: 'think'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f04'), e: 'laugh'}, {t: T('f05'), e: 'shock'}, {t: T('f07'), e: 'sad'}, {t: T('f08'), e: 'focused'}]} sweat={s > T('f05') && s < T('f07')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r21r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#fff6b0"
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01'), p: 'present'}, {t: T('f07'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r01'), e: 'smirk'}, {t: T('f08'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY DO PEOPLE WHO<br /><span style={{color: GOLD}}>LOOK RICH</span> GO <span style={{color: RED}}>BROKE?</span></>} t2={T2('f01') + 0.15} y={420} size={100} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE HAT CONTEST 👒" color={GOLD} size={104} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="THE HATS GROW… 🪶" color="#fff" size={108} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="THE CHESTS SHRINK 📉" color={RED} size={100} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="VILLAGER 3: PLAIN HAT 👒" color={G} size={92} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r021" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"HAT"</span><br />IF YOU'VE SEEN A HAT RACE 👒</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #3a8ac8 0%, #14305a 55%, #050c18 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r021/mix.wav')} />
  </AbsoluteFill>;
};
