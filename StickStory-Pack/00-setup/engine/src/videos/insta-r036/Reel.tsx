// Instagram Reel r036 – PARABLE "Why do some people start January broke? One winter festival explains it." Finn narrates; Tyler (no list, tab), Ruth (one total, split per person).
// Set: snowy village square at night, string lights, falling snow, gift stall. Graphics: festival in 6 days + 20 coins each, Tyler's basket + tab, "January Tyler" IOU,
// villager 2 alone with cold soup, Ruth's gift list (20 total: 5 daughter, 4 grandson, …), twist, real life: total → split → write → cash/debit.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R036_DUR = TR.duration + 0.3;
const FINN_L = {...FINN, hoodie: ['#d83a3a', '#8a1a1a', '#ffb0b0'] as [string, string, string]};
const TYLER_L = {...TYLER, hoodie: ['#2a9a5a', '#0a5a2a', '#a0f0c0'] as [string, string, string]};
const RUTH_L = {...RUTH, hoodie: ['#5a6ae8', '#2a3aa8', '#c0c8ff'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = '#fff'): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.3)'});
const A: React.CSSProperties = {fontFamily: 'Anton, Impact'};

export const Reel036: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const gifts: [string, number][] = [['👩 daughter', 5], ['👦 grandson', 4], ['👨 son', 4], ['👧 niece', 3], ['🧶 + 4 knitted', 4]];
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #0a1030 0%, #1a2a5a 60%, #3a4a7a 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d="M0,700 Q270,760 540,700 T1080,700" fill="none" stroke="#2a2a2a" strokeWidth={3} />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={40 + i * 75} cy={700 + 30 * Math.sin((i / 13) * Math.PI * 2) * 0 + (i % 2 ? 22 : 12)} r={12} fill={['#ff5a5a', '#ffd84a', '#5aff8a', '#5ab0ff'][i % 4]} opacity={0.6 + 0.4 * Math.abs(Math.sin(s * 3 + i))} />)}
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(((i * 137) % 900) + s * 60 * (1 + (i % 3) * 0.3)) % 900 + 640} r={3 + (i % 3) * 2} fill="#fff" opacity={0.8} />)}
        <g transform="translate(600 1240)"><rect x={0} y={-260} width={400} height={260} fill="#a8683a" stroke={INK} strokeWidth={6} />
          <path d="M-30,-260 L430,-260 L400,-320 L0,-320Z" fill="#fff" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 80} y={-320} width={40} height={60} fill="#d83a3a" />)}
          {[[60, '#d83a3a'], [170, '#2a9a5a'], [280, '#ffd84a']].map(([x, c]) => <g key={String(x)} transform={`translate(${x} -60)`}><rect x={-40} y={-80} width={80} height={80} fill={String(c)} stroke={INK} strokeWidth={5} /><rect x={-8} y={-80} width={16} height={80} fill="#fff" /><path d="M0,-80 l-22,-20 M0,-80 l22,-20" stroke="#fff" strokeWidth={8} /></g>)}</g>
        <path d="M-20,1260 Q400,1220 1100,1260 L1100,1440 L-20,1440Z" fill="#e8f0ff" stroke={INK} strokeWidth={6} />
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box('#fbf3dc')}}><div style={{...A, fontSize: 70}}>🎁 FESTIVAL IN 6 DAYS</div>
        <div style={{...A, fontSize: 110, color: '#1f9a4a', lineHeight: 1.05}}>🪙 20 COINS EACH</div>
        {s > T('t01') && <div style={{marginTop: 8, ...A, fontSize: 52, color: '#0a5a2a'}}>"NO LIST, NO LIMIT!" 😎</div>}</div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('f04') - 0.05} rot={2}><div style={{...box()}}><div style={{...A, fontSize: 66}}>TYLER'S BASKET 🧺</div><div style={{fontSize: 90}}>🎁🎁🎁🎁🎁🎁</div>
        {s > T('f03', 0.3) && <div style={{marginTop: 6, padding: 12, background: '#ffe0de', border: `6px solid ${INK}`, borderRadius: 16}}><div style={{...A, fontSize: 64, color: RED}}>"PUT THE REST ON MY TAB"</div></div>}
        {s > T('f03', 0.65) && <div style={{marginTop: 8, ...A, fontSize: 56}}>JANUARY TYLER: 😭</div>}</div></Pop>
      <Pop t={T('f04') - 0.05} t2={T('r01') - 0.05} rot={2}><div style={{...box('#e0e8f8')}}><div style={{fontSize: 120}}>🙅‍♂️🥣❄️</div><div style={{...A, fontSize: 66}}>VILLAGER 2: NO GIFTS AT ALL</div><div style={{fontWeight: 900, fontSize: 38, color: RED}}>festival alone · cold soup</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f05') - 0.05}><div style={{...box('#fffef4')}}><div style={{...A, fontSize: 60}}>👵 RUTH'S LIST: <span style={{color: '#1f9a4a'}}>20 TOTAL</span></div>
        {gifts.map(([n, c], i) => s > T('r01', 0.25 + i * 0.1) && <div key={n} style={{display: 'flex', justifyContent: 'space-between', padding: '4px 12px', borderBottom: '3px dashed #ccc', fontFamily: S.hand, fontWeight: 700, fontSize: 44}}><span>{n}</span><span>{c} 🪙</span></div>)}
        {s > T('r01', 0.8) && <div style={{marginTop: 8, ...A, fontSize: 52, color: '#1f9a4a'}}>= 20 ✅ · COINS GONE → KNIT 🧶</div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{...A, fontSize: 84, lineHeight: 1.08}}>NOBODY REMEMBERED<br /><span style={{color: RED}}>THE PRICE.</span><br />THEY REMEMBERED<br /><span style={{color: '#1f9a4a'}}>WHO THOUGHT OF THEM.</span></div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontWeight: 900, fontSize: 42}}>🎄 REAL LIFE: GIFT BUDGET</div>
        {[['1️⃣', 'pick your TOTAL first'], ['2️⃣', 'split it by person'], ['3️⃣', 'write it down'], ['💵', 'pay with cash or debit']].map(([e, t], i) => s > T('f06', 0.1 + i * 0.18) &&
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, padding: '8px 14px', background: i === 3 ? '#d8f5e2' : '#f0f6ff', border: `5px solid ${INK}`, borderRadius: 16, textAlign: 'left'}}><span style={{fontSize: 44}}>{e}</span><span style={{fontWeight: 900, fontSize: 34}}>{t}</span></div>)}</div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#dce6f8" stroke={INK} strokeWidth={8} />
        {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={(i * 151) % 1080} cy={1490 + (i * 71) % 380} rx={30} ry={8} fill="#c0cce8" />)}
        <Who id="r36f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_L} clipY={1920} rim="#ffe58a"
          poses={[{t: 0, p: 'think'}, {t: T('f02'), p: 'present'}, {t: T('f03'), p: 'facepalm'}, {t: T('f04'), p: 'shrug'}, {t: T('f05'), p: 'armsUp'}, {t: T('f06'), p: 'present'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f03'), e: 'worried'}, {t: T('f04'), e: 'laugh'}, {t: T('f05'), e: 'happy'}, {t: T('f06'), e: 'focused'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r36t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_L} clipY={1920} rim="#ffe58a"
          poses={[{t: 0, p: 'armsUp'}, {t: T('f03'), p: 'holdCup'}, {t: T('f03', 0.65), p: 'headGrab'}, {t: T('f04'), p: 'slump'}, {t: T('f05'), p: 'think'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f03'), e: 'happy'}, {t: T('f03', 0.65), e: 'shock'}, {t: T('f04'), e: 'sad'}, {t: T('f05'), e: 'focused'}]} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r36r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_L} clipY={1920} rim="#ffe58a"
          poses={[{t: 0, p: 'holdCup'}, {t: T('f05'), p: 'armsUp'}, {t: T('f06'), p: 'holdCup'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f05'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY DO SOME PEOPLE<br />START <span style={{color: GOLD}}>JANUARY</span><br /><span style={{color: RED}}>BROKE?</span></>} t2={T2('f01') + 0.15} y={400} size={96} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE WINTER FESTIVAL 🎁" color={GOLD} size={90} />
      <Big y={110} t={T('f03')} t2={T('f04')} text="NO LIST, NO LIMIT 🧺" color={RED} size={100} />
      <Big y={110} t={T('f04')} t2={T('r01')} text="THE OVERREACTION 🥣" color="#fff" size={100} />
      <Big y={110} t={T('r01')} t2={T('f05')} text="RUTH'S ONE NUMBER 📝" color={G} size={92} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="THE TWIST 🤯" color="#fff" size={124} />
      <Big y={110} t={T('f06')} t2={cta} text="REAL LIFE 🎄" color="#fff" size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r036" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"LIST"</span><br />IF YOU'RE IN 📝</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #b83a3a 0%, #3a0a0a 55%, #0e0202 100%)" glow="#ffcf3a" />
    <Audio src={staticFile('insta-r036/mix.wav')} />
  </AbsoluteFill>;
};
