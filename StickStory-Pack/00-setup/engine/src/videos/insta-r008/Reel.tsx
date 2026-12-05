// Instagram Reel r008 – PARABLE "Why gold keeps going up. One island explains it." Finn narrates; Tyler + Ruth are islanders (stay on once in).
// Set: tropical island (sky → sea, sand, palms, glowing gold cave). Graphics: fish price board (10 → 20 shells), shell printer, the cave,
// three-groups panel (spend / jar / gold), gold-vs-shell chart, real-life fact card, "not magic" warning card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R008_DUR = TR.duration + 0.3;
const SEA = '#1aa3c8', SAND = '#f2d48a', CARD = '#fffaf0';
const TYLER_I = {...TYLER, hoodie: ['#ff8a3a', '#c4581a', '#ffb88a'] as [string, string, string]};
const RUTH_I = {...RUTH, hoodie: ['#e0508a', '#a02a5a', '#f8a0c4'] as [string, string, string]};

const Shell: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <path d="M0,-30 C30,-30 40,10 26,26 L-26,26 C-40,10 -30,-30 0,-30Z" fill="#fff0e0" stroke={INK} strokeWidth={5} />
  {[-14, 0, 14].map((dx) => <line key={dx} x1={dx * 0.3} y1={-24} x2={dx} y2={24} stroke="#e0a080" strokeWidth={4} />)}</g>;

const Card: React.FC<{t: number; t2: number; children: React.ReactNode; top?: number; rot?: number; bg?: string}> = ({t, t2, children, top = 400, rot = -2, bg = CARD}) => {
  const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 90, right: 90, top, padding: '30px 30px', background: bg, border: `9px solid ${INK}`, borderRadius: 34, textAlign: 'center', fontFamily: S.bold, color: INK, transform: `rotate(${rot}deg) scale(${p})`, boxShadow: '0 16px 0 rgba(0,0,0,0.25)'}}>{children}</div>; };

const PriceBoard: React.FC<{t: number; t2: number; n: number; red?: boolean}> = ({t, t2, n, red}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 160, right: 160, top: 380, transform: `scale(${p})`}}>
    <div style={{padding: '24px 20px', background: '#8a5a2a', border: `9px solid ${INK}`, borderRadius: 20, textAlign: 'center'}}>
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: '#fff3d0'}}>MARKET PRICE</div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: 'Anton, Impact', fontSize: 120, color: red ? '#ffb0a8' : '#fff'}}>🐟 = {n}
        <svg width={90} height={90} style={{overflow: 'visible'}}><Shell x={45} y={45} s={1.3} /></svg></div></div>
    {red && s > t + 0.5 && <div style={{position: 'absolute', right: -30, top: -50, padding: '4px 20px', border: `8px solid ${RED}`, borderRadius: 12, background: 'rgba(255,255,255,0.92)', fontFamily: 'Anton, Impact', fontSize: 70, color: RED, transform: `rotate(10deg) scale(${2 - prog(s, t + 0.5, 0.25, Easing.out(Easing.back(2)))})`}}>×2 😱</div>}</div>; };

const Printer: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><g transform={`translate(540 640) scale(${p})`}>
    {Array.from({length: 26}, (_, i) => { const k = ((s - t) * 1.2 + i * 0.13) % 1.6; return <Shell key={i} x={Math.cos(i * 2.1) * 360 * k} y={-120 - 300 * k + 420 * k * k} s={0.9} r={i * 40 + s * 200} />; })}
    <rect x={-200} y={-120} width={400} height={260} rx={26} fill="#5a5a6a" stroke={INK} strokeWidth={10} /><rect x={-150} y={-150} width={300} height={40} rx={10} fill="#3a3a48" stroke={INK} strokeWidth={8} />
    <text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={GOLD}>SHELL PRINTER</text>
    <circle cx={-120} cy={100} r={22} fill={RED} stroke={INK} strokeWidth={6} /><circle cx={120} cy={100} r={22} fill={G} stroke={INK} strokeWidth={6} /></g></svg>; };

const Cave: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const glow = 0.6 + 0.4 * Math.sin(s * 4);
  return <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><g transform={`translate(540 700) scale(${p})`}>
    <path d="M-330,200 Q-330,-260 0,-280 Q330,-260 330,200Z" fill="#6a6a72" stroke={INK} strokeWidth={10} /><path d="M-200,200 Q-200,-120 0,-140 Q200,-120 200,200Z" fill="#1a1420" stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={150} rx={170} ry={60} fill={GOLD} opacity={0.35 * glow} />
    {[[-70, 150], [0, 130], [70, 150], [-35, 110], [35, 110], [0, 80]].map(([x, y], i) => <path key={i} d={`M${x - 40},${y + 20} L${x - 25},${y - 20} L${x + 25},${y - 20} L${x + 40},${y + 20}Z`} fill={GOLD} stroke={INK} strokeWidth={5} />)}
    <g transform="translate(250 160) rotate(-30)"><rect x={-8} y={-90} width={16} height={130} fill="#8a5a2a" stroke={INK} strokeWidth={5} /><path d="M-60,-90 Q0,-130 60,-90 L50,-80 Q0,-110 -50,-80Z" fill="#9a9aa6" stroke={INK} strokeWidth={5} /></g>
    <rect x={-250} y={230} width={500} height={80} rx={16} fill={CARD} stroke={INK} strokeWidth={7} /><text y={287} textAnchor="middle" fontFamily="Anton, Impact" fontSize={52} fill={INK}>NOBODY CAN PRINT IT ⛏️</text></g></svg>; };

const Groups: React.FC<{t: number; t2: number; on: number[]}> = ({t, t2, on}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null;
  const cols: [string, string, string, string][] = [['🏃', 'SPEND IT', 'fast, before prices jump', '#ffd0c8'], ['🫙', 'SAVE SHELLS', 'jar buys less every year', '#fff0b0'], ['🪙', 'BUY GOLD', 'the thing nobody can print', '#d8f8d8']];
  return <div style={{position: 'absolute', left: 50, right: 50, top: 340, display: 'flex', gap: 18, transform: `scale(${p})`}}>{cols.map(([e, h, sub, bg], i) => { const a = s >= on[i]; const hi = i === 2 && s >= on[2];
    return <div key={h} style={{flex: 1, padding: '24px 14px', background: a ? bg : '#cfd8dc', border: `8px solid ${INK}`, borderRadius: 26, textAlign: 'center', fontFamily: S.bold, color: INK, opacity: a ? 1 : 0.5, transform: `translateY(${hi ? -20 : 0}px) scale(${hi ? 1.06 : 1})`, boxShadow: hi ? `0 0 50px ${GOLD}` : 'none'}}>
      <div style={{fontSize: 90}}>{e}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 50, lineHeight: 1.05}}>{h}</div><div style={{fontWeight: 800, fontSize: 28, marginTop: 8}}>{sub}</div>
      <div style={{marginTop: 10, fontFamily: 'Anton, Impact', fontSize: 40, color: '#5a5a66'}}>GROUP {i + 1}</div></div>; })}</div>; };

const Chart: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); const p = usePop(t, t2); if (!p) return null; const k = interpolate(s, [t + 0.2, t + 2.4], [0, 1], clamp);
  const line = (f: (x: number) => number) => Array.from({length: 21}, (_, i) => i / 20).filter((x) => x <= k).map((x) => `${80 + x * 800},${f(x)}`).join(' ');
  return <div style={{position: 'absolute', left: 60, right: 60, top: 330, transform: `scale(${p})`}}><svg width={960} height={600} style={{background: CARD, border: `8px solid ${INK}`, borderRadius: 30}}>
    <polyline points={line((x) => 480 - 360 * x * x - 20 * Math.sin(x * 20))} fill="none" stroke="#d4a017" strokeWidth={16} strokeLinejoin="round" />
    <polyline points={line((x) => 160 + 280 * x)} fill="none" stroke={RED} strokeWidth={12} strokeDasharray="28 14" />
    <text x={90} y={70} fontFamily="Montserrat" fontWeight={900} fontSize={42} fill="#b8860b">— gold price (in shells)</text><text x={90} y={560} fontFamily="Montserrat" fontWeight={900} fontSize={42} fill={RED}>– – what 1 shell buys</text></svg></div>; };

export const Reel008: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #7fd4ff 0%, #bfeaff 40%, #ffe9b8 70%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={880} cy={250} r={80} fill="#fff4a8" opacity={0.9} />
        <rect x={0} y={1080} width={1080} height={340} fill={SEA} /><path d={`M0,1080 ${Array.from({length: 13}, (_, i) => `Q${i * 90 + 45},${1065 + 10 * Math.sin(s * 3 + i)} ${(i + 1) * 90},1080`).join(' ')}`} fill="none" stroke="#e8fbff" strokeWidth={8} />
        {[[90, 1300, 1], [1000, 1320, -1]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y})`}><path d={`M0,0 Q${-20 * d},-200 ${10 * d},-380`} stroke="#8a5a2a" strokeWidth={26} fill="none" />
          {[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${10 * d},-380 q${Math.cos(j * 1.3) * 160},${-40 + j * 30} ${Math.cos(j * 1.3) * 220},${60 + j * 20}`} stroke="#2fa85a" strokeWidth={30} fill="none" strokeLinecap="round" />)}</g>)}
      </svg>
      <PriceBoard t={T('f02') - 0.05} t2={T('f03') - 0.05} n={10} />
      <Cave t={T('f03') - 0.05} t2={T('f04') - 0.05} />
      <Printer t={T('f04') - 0.05} t2={T('f05') - 0.05} />
      <PriceBoard t={T('f05') - 0.05} t2={T('f06') - 0.05} n={20} red />
      <Groups t={T('f06') - 0.05} t2={T('f09') - 0.05} on={[T('f06') - 0.05, T('f07') - 0.05, T('f08') - 0.05]} />
      <Chart t={T('f09') - 0.05} t2={T('f10') - 0.05} />
      <Card t={T('f10') - 0.05} t2={T('f11') - 0.05} top={380}>
        <div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 104, color: '#b8860b', lineHeight: 1.1}}>≈ $5,589/oz</div>
        <div style={{fontWeight: 900, fontSize: 40}}>gold's record · Jan 28, 2026</div>
        <div style={{fontWeight: 700, fontSize: 32, color: '#5a5a66', marginTop: 10}}>🏦 central banks buying · 🛟 people seeking safety</div>
        <div style={{fontWeight: 700, fontSize: 24, color: '#8a8a96', marginTop: 8}}>source: CBS News, World Gold Council</div></Card>
      <Card t={T('f11') - 0.05} t2={cta} top={420} rot={2}>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 84, lineHeight: 1.05}}>NOT MAGIC ⚠️</div>
        <div style={{fontWeight: 900, fontSize: 44, marginTop: 10}}>💤 pays no interest</div><div style={{fontWeight: 900, fontSize: 44}}>📉 can fall too</div>
        <div style={{fontWeight: 900, fontSize: 44, color: '#1f9a4a'}}>🪙 nobody can print it</div></Card>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1400} width={1080} height={520} fill={SAND} stroke={INK} strokeWidth={8} />
        {Array.from({length: 9}, (_, i) => <Shell key={i} x={60 + i * 120} y={1880} s={0.7} r={i * 37} />)}
        <Who id="r8f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'present'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'point'}, {t: T('f08'), p: 'armsUp'}, {t: T('f09'), p: 'present'}, {t: T('f11'), p: 'think'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f02'), e: 'happy'}, {t: T('f05'), e: 'shock'}, {t: T('f06'), e: 'focused'}, {t: T('f08'), e: 'laugh'}, {t: T('f11'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r8t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_I} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'armsUp'}, {t: T('f05'), p: 'headGrab'}, {t: T('f06'), p: 'holdCup'}, {t: T('f09'), p: 'think'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f05'), e: 'shock'}, {t: T('f06'), e: 'worried'}, {t: T('f09'), e: 'focused'}]} sweat={s > T('f05') && s < T('f08')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r8r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_I} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'present'}, {t: T('f09'), p: 'holdCup'}, {t: T('f11'), p: 'point'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f09'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY <span style={{color: GOLD}}>GOLD</span> KEEPS<br />GOING UP 🪙</>} t2={T2('f01') + 0.15} y={420} size={122} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE ISLAND 🏝️" color="#fff" size={120} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="THE GOLD CAVE ✨" color={GOLD} size={116} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="THE CHIEF PRINTS MORE" color={RED} size={96} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="SAME FISH. MORE SHELLS." color="#fff" size={96} />
      <Big y={110} t={T('f06')} t2={T('r01')} text="3 GROUPS. 3 CHOICES." color={GOLD} size={104} />
      <Big y={110} t={T('r01')} t2={T('f09')} text={'"PAPER IS A PROMISE"'} color="#fff" size={100} />
      <Big y={110} t={T('f09')} t2={T('f10')} text="TRUST ⬇ GOLD ⬆" color={GOLD} size={124} />
      <Big y={110} t={T('f10')} t2={T('f11')} text="REAL LIFE 📰" color="#fff" size={124} />
      <Big y={110} t={T('f11')} t2={cta} text="BUT CAREFUL 👇" color={RED} size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r008" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"GOLD"</span><br />IF YOU'D PICK THE CAVE 🪙</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #1aa3c8 0%, #0a4a6a 55%, #021420 100%)" glow="#d4a017" />
    <Audio src={staticFile('insta-r008/mix.wav')} />
  </AbsoluteFill>;
};
