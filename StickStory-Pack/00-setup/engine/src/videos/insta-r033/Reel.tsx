// Instagram Reel r033 – PARABLE "Is the giant size really cheaper? One honey stall says no." Finn narrates; Tyler (grabs the biggest jar), Ruth (divides price by spoons).
// Set: covered market honey stall, warm morning, striped awning, buzzing bees. Graphics: small jar 3 coins/12 spoons vs FAMILY SIZE 9/30, villager 2 tasting spoons 1 coin each,
// Ruth's division 3÷12 = ¼ vs 9÷30 = 0.3, same 9 coins: 36 vs 30 spoons, twist, real-life shelf tag with unit price circled.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R033_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#8a5ae8', '#4a2aa8', '#d0c0ff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#e84a4a', '#a81a1a', '#ffb0b0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#3a8ad8', '#1a4a98', '#b0d8ff'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};
const Jar: React.FC<{x: number; y: number; w: number; h: number; label: string}> = ({x, y, w, h, label}) => <g transform={`translate(${x} ${y})`}>
  <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.18} fill="#f0a820" stroke={INK} strokeWidth={6} /><rect x={-w * 0.4} y={-h - 26} width={w * 0.8} height={30} rx={6} fill="#c84a3a" stroke={INK} strokeWidth={5} />
  <rect x={-w * 0.36} y={-h * 0.62} width={w * 0.72} height={h * 0.3} fill="#fbf3dc" stroke={INK} strokeWidth={4} />
  <text x={0} y={-h * 0.42} textAnchor="middle" fontFamily="Anton, Impact" fontSize={Math.min(30, w * 0.16)} fill={INK}>{label}</text></g>;

export const Reel033: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffe08a 0%, #fff2c8 60%, #fffaf0 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 120},640 L${i * 120 + 120},640 L${i * 120 + 120},700 Q${i * 120 + 60},740 ${i * 120},700Z`} fill={i % 2 ? '#fff' : '#e8a020'} stroke={INK} strokeWidth={5} />)}
        <rect x={60} y={700} width={14} height={720} fill="#7a4a1a" stroke={INK} strokeWidth={4} /><rect x={1006} y={700} width={14} height={720} fill="#7a4a1a" stroke={INK} strokeWidth={4} />
        <rect x={40} y={1180} width={1000} height={70} fill="#a8683a" stroke={INK} strokeWidth={6} />
        <Jar x={260} y={1180} w={110} h={150} label="12 🥄" /><Jar x={430} y={1180} w={110} h={150} label="12 🥄" /><Jar x={760} y={1180} w={230} h={320} label="FAMILY SIZE" />
        {[[200, 880], [620, 820], [900, 940]].map(([x, y], i) => { const bx = x + Math.sin(s * 3 + i * 2) * 40, by = y + Math.cos(s * 4 + i) * 22;
          return <g key={i} transform={`translate(${bx} ${by})`}><ellipse rx={18} ry={13} fill="#ffd21a" stroke={INK} strokeWidth={4} /><path d="M-6,-12 L-6,12 M4,-12 L4,12" stroke={INK} strokeWidth={4} />
            <ellipse cx={-4} cy={-18} rx={10} ry={7} fill="#e8f8ff" stroke={INK} strokeWidth={3} opacity={0.9} /></g>; })}
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fbf3dc'), border: `9px solid #a8683a`}}><div style={{...A, fontSize: 70}}>🍯 THE HONEY STALL</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}>
          <div style={{flex: 1, padding: 12, background: '#fff', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>small jar</div><div style={{...A, fontSize: 70}}>🪙 3</div><div style={{fontWeight: 900, fontSize: 32}}>12 spoons</div></div>
          {s > T('f02', 0.45) && <div style={{flex: 1, padding: 12, background: '#ffe14a', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 26, color: RED}}>FAMILY SIZE! BEST VALUE!</div><div style={{...A, fontSize: 70}}>🪙 9</div><div style={{fontWeight: 900, fontSize: 32}}>30 spoons</div></div>}</div>
        {s > T('t01') && <div style={{marginTop: 12, ...A, fontSize: 54, color: '#a81a1a'}}>"BIGGEST = BEST DEAL!" 😎</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#f0f0f6')}}><div style={{fontSize: 130}}>🥄🥄🥄</div><div style={{...A, fontSize: 68}}>VILLAGER 2: TASTING SPOONS</div><div style={{fontWeight: 900, fontSize: 38, color: RED}}>1 coin per spoon 💸 very fancy</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f04') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 40}}>👵 RUTH JUST DIVIDES:</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}>
          <div style={{flex: 1, padding: 12, background: '#fff', border: `6px solid ${s > T('r01', 0.75) ? '#1f9a4a' : INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 28}}>small</div><div style={{...A, fontSize: 52}}>3 ÷ 12</div><div style={{...A, fontSize: 60, color: '#1f9a4a'}}>¼ coin</div><div style={{fontWeight: 900, fontSize: 24}}>per spoon</div></div>
          {s > T('r01', 0.4) && <div style={{flex: 1, padding: 12, background: '#fff', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 28}}>family size</div><div style={{...A, fontSize: 52}}>9 ÷ 30</div><div style={{...A, fontSize: 60, color: RED}}>0.3 coin</div><div style={{fontWeight: 900, fontSize: 24}}>per spoon</div></div>}</div>
        {s > T('r01', 0.75) && <div style={{marginTop: 12, ...A, fontSize: 64, color: '#1f9a4a'}}>THE LITTLE ONE WINS 🏆</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 66}}>SAME 9 COINS 🪙</div>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}><div style={{flex: 1, padding: 12, background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>Ruth: 3 small jars</div><div style={{...A, fontSize: 96, color: '#1f9a4a'}}>36 🥄</div></div>
          <div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>Tyler: 1 giant jar</div><div style={{...A, fontSize: 96, color: RED}}>30 🥄</div></div></div></div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 92, lineHeight: 1.08}}>THE LABEL SAID<br /><span style={{color: RED}}>"BEST VALUE."</span><br />THE MATHS<br /><span style={{color: '#1f9a4a'}}>NEVER DID.</span></div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={cta} rot={1}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>🏷️ REAL LIFE: READ THE SHELF TAG</div>
        <div style={{position: 'relative', marginTop: 14, padding: '14px 18px', background: '#fffbe0', border: `6px solid ${INK}`, borderRadius: 10, textAlign: 'left'}}>
          <div style={{fontWeight: 900, fontSize: 30}}>HONEY 32 OZ</div><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{padding: '4px 12px', border: `5px solid ${s > T('f06', 0.25) ? RED : 'transparent'}`, borderRadius: 40}}><div style={{fontWeight: 900, fontSize: 24}}>UNIT PRICE</div><div style={{...A, fontSize: 52}}>32.0¢ / oz</div></div>
            <div style={{...A, fontSize: 80}}>$10.24</div></div></div>
        {s > T('f06', 0.45) && <div style={{marginTop: 12, padding: 10, background: '#f0f6ff', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 34}}>per ounce · or per item</div>}
        {s > T('f06', 0.7) && <div style={{marginTop: 10, padding: 10, background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 34}}>✅ bigger is often cheaper – not always</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#c8a068" stroke={INK} strokeWidth={8} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={i * 130} y1={1420} x2={i * 130 - 60} y2={1920} stroke="#a8804a" strokeWidth={5} />)}
        <Who id="r33f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'facepalm'}, {t: T('f04'), p: 'point'}, {t: T('f05'), p: 'armsUp'}, {t: T('f06'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'laugh'}, {t: T('f04'), e: 'smirk'}, {t: T('f05'), e: 'happy'}, {t: T('f06'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r33t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'armsUp'}, {t: T('f03'), p: 'holdCup'}, {t: T('f04'), p: 'recoil'}, {t: T('f05'), p: 'slump'}, {t: T('f06'), p: 'think'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f03'), e: 'happy'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'sad'}, {t: T('f06'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r33r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffffff"
          poses={[{t: 0, p: 'think'}, {t: T('r01', 0.75), p: 'armsUp'}, {t: T('f04'), p: 'holdCup'}, {t: T('f05'), p: 'holdCup'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r01', 0.75), e: 'happy'}, {t: T('f05'), e: 'smirk'}]} /></g>}
      </svg>
      <Hook text={<>IS THE <span style={{color: GOLD}}>GIANT SIZE</span><br />REALLY <span style={{color: RED}}>CHEAPER?</span></>} t2={T2('f01') + 0.15} y={400} size={104} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE HONEY STALL 🍯" color={GOLD} size={96} />
      <Big y={110} t={T('f03')} t2={T('r01')} text="THE OVERREACTION 🥄" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f05')} text="RUTH'S MATHS ➗" color={G} size={110} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f06')} t2={cta} text="REAL LIFE 🏷️" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r033" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"UNIT"</span><br />IF YOU'LL CHECK 🏷️</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #c8981a 0%, #4a3002 55%, #0e0800 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r033/mix.wav')} />
  </AbsoluteFill>;
};
