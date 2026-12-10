// Instagram Reel r019 – PARABLE "Where does all your money go? One spaceship fuel gauge explains it." Finn narrates; Tyler (checks only at month end).
// Set: spaceship cockpit in deep space (stars, ringed planet, dashboard). Graphics: 3 ships same tank, EMPTY alarm, captain's log of burns,
// the leak ($6/day), kinetic math $6 → $180/mo → $2,190/yr (checked), twist card, "30-day log" card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R019_DUR = TR.duration + 0.3;
const CY = '#5af0ff', PANEL = '#0e1a3a';
const FINN_L = {...FINN, hoodie: ['#e8e8f0', '#9a9ab0', '#ffffff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#e86a2a', '#a83a0a', '#ffa87a'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = PANEL, col = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `8px solid ${CY}`, borderRadius: 28, textAlign: 'center', fontFamily: S.bold, color: col, boxShadow: `0 0 40px ${CY}66, 0 14px 0 rgba(0,0,0,0.4)`});
const Gauge: React.FC<{v: number; label: string; col?: string}> = ({v, label, col = G}) => <div style={{flex: 1, textAlign: 'center'}}>
  <div style={{height: 260, width: 90, margin: '0 auto', border: `6px solid ${CY}`, borderRadius: 18, position: 'relative', background: '#050a1a', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${v * 100}%`, background: v < 0.15 ? RED : col}} /></div>
  <div style={{fontWeight: 900, fontSize: 32, marginTop: 10}}>{label}</div></div>;

export const Reel019: React.FC = () => {
  const {s, f} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 260]);
  const drain = interpolate(s, [T('f03', 0.25), T('f03', 0.7)], [1, 0], clamp);
  const n = (a: number, b: number, from: number, to: number) => Math.round(interpolate(s, [a, b], [from, to], clamp));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #1a1a5a 0%, #0a0a24 60%, #02020a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 90}, (_, i) => { const x = ((i * 397) % 1080 + s * (10 + (i % 5) * 8)) % 1080; return <circle key={i} cx={x} cy={(i * 211) % 1400} r={1 + (i % 3)} fill="#fff" opacity={0.4 + 0.3 * Math.sin(f / 9 + i)} />; })}
        <g transform="translate(860 300)"><circle r={110} fill="#c86ae8" stroke={INK} strokeWidth={6} /><ellipse rx={190} ry={34} fill="none" stroke="#ffd08a" strokeWidth={12} transform="rotate(-18)" /></g>
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 76, color: CY}}>3 SHIPS · SAME TANK</div>
        <div style={{display: 'flex', marginTop: 18}}>{['🚀 1', '🚀 2', '🚀 3'].map((l) => <Gauge key={l} v={1} label={l} />)}</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('t01') - 0.05}><div style={{...box(PANEL)}}><div style={{fontFamily: 'Anton, Impact', fontSize: 76, color: CY}}>SHIP 1 · NEVER LOOKS</div>
        <div style={{display: 'flex', alignItems: 'center', marginTop: 14}}><Gauge v={drain} label="fuel" /><div style={{flex: 1.4, fontFamily: 'Anton, Impact', fontSize: 92, color: RED, opacity: drain < 0.05 ? (Math.floor(f / 6) % 2 ? 1 : 0.35) : 0}}>⚠️ EMPTY<br /><span style={{fontSize: 54}}>WHY??</span></div></div></div></Pop>
      <Pop t={T('t01') - 0.05} t2={T('f04') - 0.05} rot={2}><div style={{...box('#2a0e14')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 76, color: '#ffa87a'}}>SHIP 2 · CHECKS ON DAY 30</div>
        <div style={{fontSize: 130, marginTop: 10}}>📅➡️🪫</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84, color: RED}}>"IT SAID ZERO."</div></div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f06') - 0.05} top={340}><div style={{...box('#f4f0e0', INK), border: `8px solid ${INK}`, boxShadow: '0 14px 0 rgba(0,0,0,0.4)', textAlign: 'left'}}>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 64, textAlign: 'center'}}>📓 SHIP 3 · CAPTAIN'S LOG</div>
        {[['Day 1', 'main engine', '$40'], ['Day 2', 'snack stop', '$6'], ['Day 3', 'little boost', '$6'], ['Day 4', 'snack stop', '$6']].map(([d, w, a], i) =>
          s > T('f04', 0.25 + i * 0.2) && <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: S.hand, fontWeight: 700, fontSize: 48, borderBottom: '3px dashed #c8c0a0', padding: '4px 0', color: i && s > T('f05') ? RED : INK}}><span>{d} · {w}</span><span>{a}</span></div>)}
        {s > T('f05', 0.2) && <div style={{marginTop: 12, padding: '8px 14px', background: '#ffe0de', border: `6px solid ${RED}`, borderRadius: 14, fontFamily: 'Anton, Impact', fontSize: 62, color: RED, textAlign: 'center'}}>💧 LEAK: $6 A DAY</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 40, color: CY}}>"SOUNDS LIKE NOTHING…"</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.1, marginTop: 6}}>$6 / DAY</div>
        {s > T('f06', 0.45) && <div style={{fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.1, color: GOLD}}>${n(T('f06', 0.45), T('f06', 0.65), 6, 180)} / MONTH</div>}
        {s > T('f06', 0.75) && <div style={{fontFamily: 'Anton, Impact', fontSize: 120, lineHeight: 1.1, color: RED}}>${n(T('f06', 0.75), T('f06', 0.95), 180, 2190).toLocaleString('en-US')} / YEAR</div>}
        <div style={{fontWeight: 800, fontSize: 28, color: '#aab6d6', marginTop: 6}}>6 × 30 = 180 · 6 × 365 = 2,190</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 84, lineHeight: 1.08}}>NOT MORE FUEL.<br /><span style={{color: G}}>SHIP 3 SAW THE LEAK</span><br />AND PLUGGED IT 🔧</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta} rot={2}><div style={{...box('#0e2a1a')}}><div style={{fontWeight: 900, fontSize: 44, color: G}}>✅ TRY IT</div><div style={{fontFamily: 'Anton, Impact', fontSize: 90, lineHeight: 1.05}}>WRITE DOWN EVERY<br />PURCHASE FOR<br /><span style={{color: GOLD}}>30 DAYS</span></div>
        <div style={{fontWeight: 900, fontSize: 34, marginTop: 10}}>you can't fix a leak you can't see 👀</div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <path d="M0,1400 L1080,1400 L1080,1920 L0,1920Z" fill="#1a2448" stroke={CY} strokeWidth={6} />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={60 + i * 88} cy={1440} r={12} fill={['#ff5a5a', '#5aff8a', '#ffd05a', CY][(i + Math.floor(f / 15)) % 4]} opacity={0.85} />)}
        <Who id="r19f" who="finn" tr={TR} x={fx} y={1470} R={115} L={FINN_L} clipY={1920} rim={CY}
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'recoil'}, {t: T('f04'), p: 'point'}, {t: T('f05'), p: 'present'}, {t: T('f06'), p: 'headGrab'}, {t: T('f07'), p: 'armsUp'}, {t: T('f08'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f03'), e: 'worried'}, {t: T('f04'), e: 'happy'}, {t: T('f06'), e: 'shock'}, {t: T('f07'), e: 'laugh'}, {t: T('f08'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r19t" who="tyler" tr={TR} x={800} y={1475} R={108} L={TYLER_L} clipY={1920} rim={CY}
          poses={[{t: 0, p: 'shrug'}, {t: T('f04'), p: 'think'}, {t: T('f06'), p: 'headGrab'}, {t: T('f07'), p: 'facepalm'}, {t: T('f08'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f04'), e: 'focused'}, {t: T('f06'), e: 'shock'}, {t: T('f07'), e: 'sad'}, {t: T('f08'), e: 'happy'}]} sweat={s > T('f06') && s < T('f07')} /></g>}
      </svg>
      <Hook text={<>WHERE DOES ALL<br /><span style={{color: GOLD}}>YOUR MONEY</span> GO? 🚀</>} t2={T2('f01') + 0.15} y={420} size={108} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE FUEL GAUGE ⛽" color={CY} size={108} />
      <Big y={110} t={T('f03')} t2={T('t01')} text="SHIP 1: NEVER LOOKS" color={RED} size={96} />
      <Big y={110} t={T('t01')} t2={T('f04')} text="SHIP 2: CHECKS TOO LATE" color="#ffa87a" size={88} />
      <Big y={110} t={T('f04')} t2={T('f06')} text="SHIP 3: LOGS EVERYTHING" color={G} size={88} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE LEAK 💧" color={RED} size={124} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="YOUR MOVE 📓" color={GOLD} size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r019" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"LEAK"</span><br />IF YOU START YOUR LOG 📓</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #2a3a8a 0%, #0e1440 55%, #02020a 100%)" glow="#5af0ff" />
    <Audio src={staticFile('insta-r019/mix.wav')} />
  </AbsoluteFill>;
};
