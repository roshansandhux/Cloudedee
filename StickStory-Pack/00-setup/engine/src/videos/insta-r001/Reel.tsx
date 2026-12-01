// Instagram Reel r001 – "Subscription creep" (9:16, standalone daily tip). Finn (host, boy voice) + Grandma Ruth.
// Mouths follow the voice envelope (useTalkT). Ends with a FOLLOW card (no full-video thumbnail – standalone Reel).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Money} from '../ai-trillion-day/kit';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, Track, Who} from '../fin10-nvidia-history/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR: Track = {duration: LJ.duration, lines: LJ.lines, env: EJ.v};
export const R001_DUR = TR.duration + 0.3;
const TEAL = '#2fd3b8', NAVY = '#14234a';

const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 100, rot = -2}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.04, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};

const SUBS: [string, string, string][] = [
  ['StreamFlix', '$15.49', '#e8414a'], ['TuneBox', '$10.99', '#2fbf71'], ['FitPal Pro', '$19.99', '#ff8a2a'], ['MealKit', '$59.99', '#8a5cf6'],
  ['GameZone+', '$9.99', '#2a8cff'], ['CloudVault', '$2.99', '#41c9e8'], ['SnackBox', '$24.99', '#f2b705'],
];

/** big phone with the subscription list; rows pop in, later get CANCEL stamps */
const Phone: React.FC<{t: number; t2: number; rowsFrom: number; cancelFrom?: number; search?: number}> = ({t, t2, rowsFrom, cancelFrom = 1e9, search = 1e9}) => {
  const {s} = useSec(); if (s < t || s > t2) return null;
  const p = prog(s, t, 0.4, Easing.out(Easing.back(1.4))); const out = interpolate(s, [t2 - 0.3, t2], [0, 1], clamp);
  const typed = 'monthly'.slice(0, Math.floor(interpolate(s, [search, search + 0.7], [0, 7], clamp)));
  return <div style={{position: 'absolute', left: 215, top: 270, width: 650, height: 880, transform: `translateY(${(1 - p) * 900 + out * 900}px) rotate(${-2 + p * 2}deg)`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 70, background: '#121826', border: `10px solid ${INK}`, boxShadow: `0 0 0 8px #3a4a6a, 0 30px 80px rgba(0,0,0,0.55)`}} />
    <div style={{position: 'absolute', left: 36, right: 36, top: 40, bottom: 40, borderRadius: 44, background: '#f5f7fb', overflow: 'hidden'}}>
      <div style={{padding: '26px 30px 14px', fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: NAVY}}>My Bank 🏦</div>
      <div style={{margin: '0 24px 14px', padding: '12px 22px', borderRadius: 30, background: '#e3e8f2', fontFamily: S.bold, fontWeight: 700, fontSize: 32, color: '#56607a'}}>🔍 {s >= search ? <span style={{color: NAVY}}>{typed}<span style={{opacity: Math.sin(s * 12) > 0 ? 1 : 0}}>|</span></span> : 'Search transactions'}</div>
      {SUBS.map(([n, pr, col], i) => { const ti = rowsFrom + i * 0.32; if (s < ti) return null; const rp = prog(s, ti, 0.25, Easing.out(Easing.back(1.6)));
        const ct = cancelFrom + i * 0.18; const cut = s >= ct ? prog(s, ct, 0.2, Easing.out(Easing.back(2))) : 0;
        return <div key={n} style={{position: 'relative', display: 'flex', alignItems: 'center', margin: '0 22px 8px', padding: '7px 16px', borderRadius: 18, background: '#fff', boxShadow: '0 2px 0 #d5dbe8', transform: `scale(${rp})`, opacity: s >= ct ? 0.55 : 1}}>
          <div style={{width: 46, height: 46, borderRadius: 13, background: col, border: `3px solid ${INK}`, marginRight: 16}} />
          <div style={{flex: 1, fontFamily: S.bold, fontWeight: 800, fontSize: 32, color: NAVY}}>{n}<div style={{fontSize: 20, fontWeight: 700, color: '#8a93a8'}}>monthly</div></div>
          <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: RED}}>-{pr}</div>
          {cut > 0 && <div style={{position: 'absolute', right: 120, top: 6, padding: '2px 16px', border: `5px solid ${RED}`, borderRadius: 10, fontFamily: 'Anton, Impact, sans-serif', fontSize: 40, color: RED, background: 'rgba(255,255,255,0.85)', transform: `rotate(-10deg) scale(${2 - cut})`, opacity: cut}}>CANCEL</div>}
        </div>; })}
      {s > rowsFrom + SUBS.length * 0.32 && <div style={{textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 34, color: '#8a93a8'}}>+ 7 more… 😬</div>}
    </div>
  </div>;
};

/** free-trial → paid: price tag that keeps creeping up */
const Creep: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); if (s < t || s > t2) return null; const p = prog(s, t, 0.35, Easing.out(Easing.back(1.5)));
  const step = Math.min(3, Math.floor((s - t) / 1.1)); const price = ['FREE', '$9.99', '$12.99', '$15.99'][step];
  return <div style={{position: 'absolute', left: 240, top: 420, width: 600, height: 420, transform: `scale(${p}) rotate(${-4 + step * 2}deg)`}}>
    <div style={{position: 'absolute', inset: 0, background: step ? GOLD : G, border: `10px solid ${INK}`, borderRadius: '40px 40px 40px 120px', boxShadow: '0 20px 0 rgba(0,0,0,0.35)'}} />
    <div style={{position: 'absolute', left: 60, top: 70, width: 60, height: 60, borderRadius: 30, background: NAVY, border: `6px solid ${INK}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', fontFamily: 'Anton, Impact, sans-serif', fontSize: 170, color: INK}}>{price}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: INK}}>{step ? `month ${[0, 2, 8, 14][step]} ⬆` : '30-DAY TRIAL'}</div>
  </div>; };

/** calendar with a ringing reminder bell */
const Reminder: React.FC<{t: number; t2: number}> = ({t, t2}) => { const {s} = useSec(); if (s < t || s > t2) return null; const p = prog(s, t, 0.35, Easing.out(Easing.back(1.5))); const ring = Math.sin(s * 30) * 14 * Math.max(0, 1 - ((s - t) % 1.2) / 0.6);
  return <div style={{position: 'absolute', left: 220, top: 380, width: 640, height: 600, transform: `scale(${p})`}}>
    <div style={{position: 'absolute', inset: 0, background: '#fff', border: `10px solid ${INK}`, borderRadius: 40, overflow: 'hidden', boxShadow: '0 20px 0 rgba(0,0,0,0.35)'}}>
      <div style={{height: 120, background: RED, borderBottom: `8px solid ${INK}`, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: '#fff', lineHeight: '120px'}}>TRIAL ENDS</div>
      <div style={{textAlign: 'center', fontFamily: 'Anton, Impact, sans-serif', fontSize: 260, color: NAVY, lineHeight: 1.3}}>14</div>
      <div style={{textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: RED}}>⏰ remind me on the 13th!</div>
    </div>
    <div style={{position: 'absolute', right: -140, top: -150, fontSize: 150, transform: `rotate(${ring}deg)`, transformOrigin: '50% 10%'}}>🔔</div>
  </div>; };

const FollowCard: React.FC<{t: number}> = ({t}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 12;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 38%, #1f6f78 0%, ${NAVY} 55%, #070c1c 100%)`}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(255,207,58,0.45)" seed="r001" rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 230, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 92, lineHeight: 1.08, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>A NEW MONEY TIP<br /><span style={{color: GOLD}}>EVERY DAY 💸</span></div>
    <div style={{position: 'absolute', left: 290, top: 560 + bob, width: 500, height: 150, borderRadius: 75, background: TEAL, border: `9px solid ${INK}`, boxShadow: `0 12px 0 ${INK}, 0 0 50px ${TEAL}`, textAlign: 'center', lineHeight: '132px', fontFamily: S.bold, fontWeight: 900, fontSize: 76, color: '#fff', WebkitTextStroke: '5px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>+ FOLLOW</div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 780, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 58, color: '#fff', opacity: prog(s, t + 0.4, 0.3)}}>@finnomics_yt</div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 870, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 46, color: GOLD, opacity: prog(s, t + 0.9, 0.3)}}>full videos on YouTube · link in bio ⬆</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="r1cta" who="finn" tr={TR} x={540} y={1470} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };

export const Reel001: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const ruthIn = T('r01') - 0.35; const ry = interpolate(prog(s, ruthIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: `linear-gradient(170deg, #233a7a 0%, ${NAVY} 45%, #0e4a52 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2 + s * 0.05; return <path key={i} d={`M540,700 L${540 + Math.cos(a) * 1600},${700 + Math.sin(a) * 1600} L${540 + Math.cos(a + 0.12) * 1600},${700 + Math.sin(a + 0.12) * 1600}Z`} fill="rgba(255,255,255,0.035)" />; })}
      </svg>
      <Phone t={T('f01', 0.2)} t2={T2('f03') + 0.1} rowsFrom={T('f01', 0.5)} />
      <Creep t={T('r02') - 0.1} t2={T2('r02') + 0.15} />
      <Phone t={T('f04') - 0.1} t2={T2('f05') + 0.2} rowsFrom={T('f04', 0.6)} search={T('f04', 0.3)} cancelFrom={T('f05', 0.45)} />
      <Reminder t={T('r03') - 0.1} t2={cta} />
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#0b1630" stroke={INK} strokeWidth={8} />
        <rect x={0} y={1412} width={1080} height={18} fill={TEAL} stroke={INK} strokeWidth={5} />
        <Who id="r1f" who="finn" tr={TR} x={interpolate(prog(s, ruthIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 290])} y={1460} R={125} L={FINN} clipY={1920}
          poses={[{t: 0, p: 'phone'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'headGrab'}, {t: T('r02'), p: 'think'}, {t: T('f04'), p: 'phone'}, {t: T('f05'), p: 'point'}, {t: T('r03'), p: 'armsUp'}]}
          exprs={[{t: 0, e: 'happy'}, {t: T('f02'), e: 'smirk'}, {t: T('r01', 0.4), e: 'shock'}, {t: T('r02'), e: 'worried'}, {t: T('f04'), e: 'focused'}, {t: T('f05'), e: 'happy'}, {t: T('r03'), e: 'laugh'}]} sweat={s > T('f03') && s < T('f04')} />
        {s > ruthIn && <g transform={`translate(0 ${ry})`}><Who id="r1r" who="ruth" tr={TR} x={790} y={1470} R={118} L={RUTH} clipY={1920}
          poses={[{t: 0, p: 'point'}, {t: T('f03'), p: 'holdCup'}, {t: T('r02'), p: 'present'}, {t: T('f04'), p: 'holdCup'}, {t: T('r03'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f03'), e: 'smirk'}, {t: T('r02'), e: 'focused'}, {t: T('f05'), e: 'happy'}, {t: T('r03'), e: 'laugh'}]} /></g>}
      </svg>
      <Big y={110} t={0.1} t2={T('f02')} text="HOW MUCH DO YOU SPEND ON SUBSCRIPTIONS? 🤔" size={74} />
      <Big y={110} t={T('f02')} t2={T('r01', 0.35)} text={<>PEOPLE GUESS: <span style={{color: G}}>$86</span></>} size={100} />
      <Big y={110} t={T('r01', 0.35)} t2={T('f03', 0.35)} text={<>REALITY: <Money from={86} to={219} t={T('r01', 0.35)} d={1.1} />/MO 😱</>} color={RED} size={100} />
      <Big y={110} t={T('f03', 0.35)} t2={T('r02')} text="$2,628 A YEAR 💸" color={GOLD} size={120} />
      <Big y={110} t={T('r02')} t2={T('f04')} text="SUBSCRIPTION CREEP 🐛" color={GOLD} size={104} />
      <Big y={110} t={T('f04')} t2={T('f05')} text='SEARCH "MONTHLY" 🔍' color={TEAL} size={110} />
      <Big y={110} t={T('f05')} t2={T('r03')} text="DIDN'T USE IT? CANCEL ✂️" color={RED} size={96} />
      <Big y={110} t={T('r03')} t2={cta} text="REMINDER = 1 DAY BEFORE ⏰" color={G} size={92} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 1170, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: 'rgba(255,255,255,0.85)', opacity: s > T('r01', 0.35) && s < T('r02') ? 1 : 0}}>survey avg, C+R Research 2022</div>
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <FollowCard t={cta - 0.1} />
    <Audio src={staticFile('insta-r001/mix.wav')} />
  </AbsoluteFill>;
};
