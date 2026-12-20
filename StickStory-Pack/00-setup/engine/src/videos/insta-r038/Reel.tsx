// Instagram Reel r038 – PARABLE "Zero percent interest can turn into ALL the interest. One blacksmith explains it." Finn narrates; Tyler (1 coin left), Ruth (÷11 moons).
// Set: village forge at warm evening, glowing anvil, flying sparks. Graphics: plough 24 coins + "NO INTEREST 12 MOONS*" sign with fine print, Tyler's moon tracker ending "1 coin left",
// interest for all 12 moons slammed on, villager 2 digging by hand, Ruth 24 ÷ 11 plan finishes at moon 11, twist, real life: months − 1 + autopay.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R038_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#5a5ae8', '#2a2aa8', '#c0c0ff'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#e8c83a', '#a8880a', '#fff0a0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#d84a8a', '#8a1a5a', '#ffb0d8'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};

export const Reel038: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const moon = Math.min(12, Math.max(1, Math.round(interpolate(s, [T('f03'), T('f03', 0.6)], [1, 12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a1030 0%, #6a2a2a 55%, #c86a3a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(560 1230)"><rect x={0} y={-330} width={460} height={330} fill="#4a3a3a" stroke={INK} strokeWidth={6} /><path d="M-30,-330 L230,-440 L490,-330Z" fill="#2a1a1a" stroke={INK} strokeWidth={6} />
          <rect x={60} y={-230} width={160} height={190} rx={70} fill="#ff8a2a" stroke={INK} strokeWidth={6} opacity={0.85 + 0.15 * Math.sin(s * 8)} />
          <rect x={120} y={-310} width={220} height={50} fill="#fbf3dc" stroke={INK} strokeWidth={5} /><text x={230} y={-273} textAnchor="middle" fontFamily="Anton, Impact" fontSize={36} fill={INK}>THE FORGE</text></g>
        <g transform="translate(830 1170)"><path d="M-80,-40 L80,-40 L60,-10 L20,-10 L30,40 L-30,40 L-20,-10 L-60,-10Z" fill="#3a3a4a" stroke={INK} strokeWidth={6} /></g>
        {Array.from({length: 12}, (_, i) => { const ph = (s * 1.5 + i / 12) % 1; return <circle key={i} cx={830 + Math.sin(i * 7) * 120 * ph} cy={1120 - ph * 260} r={5} fill="#ffd84a" opacity={1 - ph} />; })}
        <path d="M-20,1230 Q400,1200 1100,1230 L1100,1440 L-20,1440Z" fill="#5a3a2a" stroke={INK} strokeWidth={6} />
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fbf3dc')}}><div style={{...A, fontSize: 66}}>⚒️ NEW PLOUGH · 🪙 24</div>
        <div style={{marginTop: 10, padding: 14, background: '#ffe14a', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{...A, fontSize: 84, lineHeight: 1.05}}>NO INTEREST<br />FOR 12 MOONS!*</div></div>
        {s > T('f02', 0.75) && <div style={{marginTop: 8, fontWeight: 900, fontSize: 30, color: RED}}>*if paid in FULL 🔍</div>}
        {s > T('t01') && <div style={{marginTop: 8, ...A, fontSize: 50, color: '#a8880a'}}>"NO RUSH. I'LL PAY WHENEVER." 😎</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f05') - 0.05} rot={2}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER'S PLOUGH 🌙</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8, marginTop: 10}}>{Array.from({length: 12}, (_, i) => <div key={i} style={{padding: '6px 0', background: i < moon ? '#fff6c8' : '#f4f4f4', border: `4px solid ${INK}`, borderRadius: 12, opacity: i < moon ? 1 : 0.3, fontWeight: 900, fontSize: 26}}>🌙{i + 1}</div>)}</div>
        {s > T('f03', 0.6) && <div style={{marginTop: 12, ...A, fontSize: 64}}>STILL OWES: <span style={{color: RED}}>1 COIN</span></div>}
        {s > T('f04') && <div style={{marginTop: 10, padding: 12, background: '#ffe0de', border: `6px solid ${RED}`, borderRadius: 16, transform: 'rotate(-3deg)'}}><div style={{...A, fontSize: 60, color: RED, lineHeight: 1.05}}>+ INTEREST FOR ALL 12 MOONS<br />ON THE WHOLE 24 💥</div></div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#f0e8dc')}}><div style={{fontSize: 120}}>🙌🟫🌱</div><div style={{...A, fontSize: 64}}>VILLAGER 2: DIGS BY HAND</div><div style={{fontWeight: 900, fontSize: 38, color: RED}}>it's a very small field 😅</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f06') - 0.05}><div style={{...box('#d8f5e2')}}><div style={{fontWeight: 900, fontSize: 40}}>👵 RUTH'S PLAN</div>
        <div style={{...A, fontSize: 96, lineHeight: 1.05}}>24 ÷ <span style={{color: '#1f9a4a'}}>11</span> MOONS</div><div style={{fontWeight: 900, fontSize: 34}}>(not 12!) ≈ a bit over 2 coins a moon</div>
        {s > T('r01', 0.6) && <div style={{marginTop: 10, ...A, fontSize: 64, color: '#1f9a4a'}}>DONE AT MOON 11 · INTEREST 0 ✅</div>}</div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 88, lineHeight: 1.08}}>THE DEAL WAS<br /><span style={{color: RED}}>NEVER FREE.</span><br />IT WAS FREE <span style={{color: '#1f9a4a'}}>ONLY IF</span><br />YOU FINISHED.</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 40}}>💳 REAL LIFE: "0% IF PAID IN FULL"</div>
        <div style={{marginTop: 12, padding: 12, background: '#f0f6ff', border: `6px solid ${INK}`, borderRadius: 18, ...A, fontSize: 58}}>PRICE ÷ (MONTHS − 1)</div>
        {s > T('f07', 0.5) && <div style={{marginTop: 12, padding: 10, background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 16, fontWeight: 900, fontSize: 36}}>🔁 set up autopay for that amount</div>}
        {s > T('f07', 0.75) && <div style={{marginTop: 10, ...A, fontSize: 52, color: '#1f9a4a'}}>THEN IT REALLY IS 0% ✅</div>}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#6a4a3a" stroke={INK} strokeWidth={8} />
        {Array.from({length: 16}, (_, i) => <circle key={i} cx={(i * 139) % 1080} cy={1490 + (i * 73) % 380} r={5 + (i % 3) * 3} fill="#4a3a2a" />)}
        <Who id="r38f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffb06a"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'shrug'}, {t: T('f04'), p: 'facepalm'}, {t: T('f05'), p: 'shrug'}, {t: T('f06'), p: 'armsUp'}, {t: T('f07'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'smirk'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'laugh'}, {t: T('f06'), e: 'happy'}, {t: T('f07'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r38t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffb06a"
          poses={[{t: 0, p: 'shrug'}, {t: T('f03'), p: 'holdCup'}, {t: T('f04'), p: 'headGrab'}, {t: T('f05'), p: 'slump'}, {t: T('f06'), p: 'think'}]}
          exprs={[{t: 0, e: 'smirk'}, {t: T('f03'), e: 'happy'}, {t: T('f04'), e: 'shock'}, {t: T('f05'), e: 'sad'}, {t: T('f06'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r38r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffb06a"
          poses={[{t: 0, p: 'think'}, {t: T('r01', 0.6), p: 'armsUp'}, {t: T('f06'), p: 'holdCup'}]} exprs={[{t: 0, e: 'focused'}, {t: T('r01', 0.6), e: 'happy'}, {t: T('f06'), e: 'smirk'}]} /></g>}
      </svg>
      <Hook text={<><span style={{color: GOLD}}>0% INTEREST</span><br />CAN TURN INTO<br /><span style={{color: RED}}>ALL THE INTEREST</span></>} t2={T2('f01') + 0.15} y={400} size={96} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE BLACKSMITH ⚒️" color={GOLD} size={104} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="THE 1-COIN TRAP 💥" color={RED} size={100} />
      <Big y={110} t={T('f05')} t2={T('r01')} text="THE OVERREACTION 🙌" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f06')} text="RUTH'S MATHS ➗" color={G} size={110} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f07')} t2={cta} text="REAL LIFE 💳" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r038" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"ZERO"</span><br />IF YOU'VE SEEN ONE 👀</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #c84a2a 0%, #3a0a0a 55%, #0e0202 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r038/mix.wav')} />
  </AbsoluteFill>;
};
