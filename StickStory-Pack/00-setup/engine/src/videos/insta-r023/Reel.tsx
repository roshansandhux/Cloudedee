// Instagram Reel r023 – PARABLE "Why do payday loans keep people broke? One village quick-coin lender explains it." Finn narrates; Tyler (rolls over), Ruth (rainy-day jar).
// Set: rainy village alley at night, lender booth "QUICK COINS". Graphics: 100 now → 115 in 2 weeks, payday clash (rent due), rollover calendar with fee
// counter 15→75 while debt stays 100 (checked), Ruth's rainy-day jar, twist card ≈391%/yr (15% × 365/14, CFPB "almost 400%"), real-life alternatives card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R023_DUR = TR.duration + 0.3;
const NEON = '#ff4ad8';
const FINN_L = {...FINN, hoodie: ['#e8c82a', '#a8880a', '#fff08a'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#6a6ae8', '#2a2aa8', '#b0b0ff'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#e86a2a', '#a83a0a', '#ffb08a'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.4)'});

export const Reel023: React.FC = () => {
  const {s, f} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('f06') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const rolls = Math.min(5, Math.floor(interpolate(s, [T('f05', 0.05), T('f05', 0.65)], [0, 5.99], clamp)));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #0a0e1e 0%, #1a2238 60%, #2a3048 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <rect x={0} y={300} width={260} height={1120} fill="#20283a" stroke={INK} strokeWidth={6} /><rect x={820} y={260} width={260} height={1160} fill="#1c2434" stroke={INK} strokeWidth={6} />
        {[[60, 420], [150, 640], [880, 380], [960, 700], [900, 980]].map(([x, y], i) => <rect key={i} x={x} y={y} width={70} height={90} fill="#ffd88a" opacity={0.55 + 0.2 * Math.sin(f / 13 + i)} stroke={INK} strokeWidth={4} />)}
        <g transform="translate(360 960)"><rect x={0} y={60} width={360} height={340} fill="#3a2a2a" stroke={INK} strokeWidth={7} /><rect x={-20} y={0} width={400} height={80} rx={12} fill="#1a1a1a" stroke={NEON} strokeWidth={6} />
          <text x={180} y={54} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill={NEON} opacity={Math.floor(f / 8) % 7 ? 1 : 0.3}>QUICK COINS 🪙</text><rect x={60} y={140} width={240} height={120} fill="#ffd88a" opacity={0.8} stroke={INK} strokeWidth={5} /></g>
        {Array.from({length: 70}, (_, i) => { const x = (i * 157) % 1080, y = ((i * 263) + s * 900) % 1500; return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 40} stroke="#9ab0d8" strokeWidth={3} opacity={0.5} />; })}
      </svg>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05}><div style={{...box('#1a1a2a'), color: '#fff', border: `9px solid ${NEON}`}}><div style={{fontWeight: 900, fontSize: 40, color: NEON}}>📜 THE DEAL</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 10}}><div><div style={{fontFamily: 'Anton, Impact', fontSize: 110, color: G}}>100</div><div style={{fontWeight: 900, fontSize: 30}}>tonight</div></div>
          <div style={{fontSize: 80}}>➡️</div><div><div style={{fontFamily: 'Anton, Impact', fontSize: 110, color: RED}}>115</div><div style={{fontWeight: 900, fontSize: 30}}>in 2 weeks</div></div></div>
        {s > T('t01') && <div style={{marginTop: 10, fontFamily: 'Anton, Impact', fontSize: 56, color: GOLD}}>"EASY." 😎</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 76}}>PAYDAY ARRIVES…</div>
        <div style={{display: 'flex', gap: 12, marginTop: 12}}><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 34}}>🏠 rent due</div><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 34}}>🪙 115 due</div></div>
        {s > T('f04', 0.45) && <div style={{marginTop: 14, fontFamily: 'Anton, Impact', fontSize: 64, color: RED}}>"JUST PAY 15 & ROLL IT OVER" 😏</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05}><div style={{...box()}}><div style={{fontFamily: 'Anton, Impact', fontSize: 70}}>THE ROLLOVER LOOP 🔁</div>
        <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: 12}}>{Array.from({length: 5}, (_, i) => <div key={i} style={{width: 140, padding: '10px 0', background: i < rolls ? '#ffe0de' : '#f0f0f4', border: `5px solid ${INK}`, borderRadius: 14, fontWeight: 900, fontSize: 26}}>wk {(i + 1) * 2}<div style={{fontFamily: 'Anton, Impact', fontSize: 44, color: i < rolls ? RED : '#c0c0c8'}}>−15</div></div>)}</div>
        <div style={{display: 'flex', gap: 12, marginTop: 16}}><div style={{flex: 1, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>fees paid</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84, color: RED}}>{rolls * 15}</div></div>
          <div style={{flex: 1, padding: 12, background: '#f6f6fa', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{fontWeight: 900, fontSize: 30}}>still owes</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>100</div></div></div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#d8f5e2')}}><div style={{fontSize: 140}}>🫙☔</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84, color: '#1f9a4a', lineHeight: 1.05}}>THE RAINY-DAY JAR</div>
        {s > T('r01', 0.4) && <div style={{fontWeight: 900, fontSize: 36, marginTop: 8}}>fee to use your own money: <span style={{fontFamily: 'Anton, Impact', fontSize: 52, color: '#1f9a4a'}}>0</span></div>}</div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('f08') - 0.05}><div style={{...box('#1a1a2a'), color: '#fff', border: `9px solid ${NEON}`}}><div style={{fontWeight: 900, fontSize: 40}}>15 EVERY 2 WEEKS =</div>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 170, color: RED, lineHeight: 1}}>{Math.round(interpolate(s, [T('f07', 0.3), T('f07', 0.8)], [15, 391], clamp))}%</div><div style={{fontFamily: 'Anton, Impact', fontSize: 64, color: GOLD}}>A YEAR (APR) 😱</div>
        <div style={{fontWeight: 800, fontSize: 26, color: '#aab6d6', marginTop: 6}}>15% × 365 ÷ 14 ≈ 391% · CFPB: "almost 400%"</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 44}}>📰 REAL LIFE · TRY FIRST</div>
        {[['🫙', 'a rainy-day fund (even a small one)'], ['🏦', 'a credit union small loan'], ['🤝', 'asking for a payment plan']].map(([e, t], i) => s > T('f08', 0.4 + i * 0.12) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, padding: '10px 14px', background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 56}}>{e}</span><span style={{fontWeight: 900, fontSize: 34}}>{t}</span></div>)}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#1a1e2a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 8}, (_, i) => <ellipse key={i} cx={(i * 173 + 60) % 1080} cy={1500 + ((i * 97) % 360)} rx={90} ry={16} fill="#3a4a6a" opacity={0.6} />)}
        <Who id="r23f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim={NEON}
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'shrug'}, {t: T('f04'), p: 'point'}, {t: T('f05'), p: 'facepalm'}, {t: T('f06'), p: 'present'}, {t: T('f07'), p: 'shrug'}, {t: T('f08'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f03'), e: 'smirk'}, {t: T('f04'), e: 'worried'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'shock'}, {t: T('f08'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r23t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim={NEON}
          poses={[{t: 0, p: 'shrug'}, {t: T('f04'), p: 'think'}, {t: T('f05'), p: 'headGrab'}, {t: T('f06'), p: 'slump'}, {t: T('f08'), p: 'think'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f04'), e: 'worried'}, {t: T('f05'), e: 'shock'}, {t: T('f06'), e: 'sad'}, {t: T('f08'), e: 'focused'}]} sweat={s > T('f05') && s < T('f07')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r23r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim={NEON}
          poses={[{t: 0, p: 'holdCup'}, {t: T('r01'), p: 'present'}, {t: T('f07'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r01'), e: 'smirk'}, {t: T('f07'), e: 'shock'}, {t: T('f08'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY DO <span style={{color: NEON}}>PAYDAY LOANS</span><br />KEEP PEOPLE <span style={{color: RED}}>BROKE?</span></>} t2={T2('f01') + 0.15} y={420} size={100} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="QUICK COINS? 🌧️" color={NEON} size={112} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="100 NOW → 115 LATER" color="#fff" size={96} />
      <Big y={110} t={T('f04')} t2={T('f05')} text="THE TRAP 🪤" color={RED} size={124} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="10 WEEKS LATER…" color={RED} size={108} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="VILLAGER 3: THE JAR 🫙" color={G} size={92} />
      <Big y={110} t={T('f07')} t2={T('f08')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f08')} t2={cta} text="REAL LIFE 📰" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r023" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"JAR"</span><br />IF YOU'RE STARTING YOURS 🫙</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #5a2a6a 0%, #1a1030 55%, #06040c 100%)" glow="#ff4ad8" />
    <Audio src={staticFile('insta-r023/mix.wav')} />
  </AbsoluteFill>;
};
