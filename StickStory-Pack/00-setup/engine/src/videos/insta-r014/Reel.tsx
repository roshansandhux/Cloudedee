// Instagram Reel r014 – PARABLE "Why does being broke cost more? One water bucket explains it." Finn narrates; Tyler (cheap buckets), Ruth (aha).
// Set: village well at midday – stone well, dusty path, green hills, blue sky. Graphics: cheap vs good bucket price cards, pile of 24 broken
// buckets (48 coins), golden bucket (100), one good bucket (20), price-per-use card, shoes comparison, savings-cushion card.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Badge, FINN, G, GOLD, INK, mkT, RED, RUTH, TYLER, Who} from '../fin10-nvidia-history/kit';
import {Big, EndCard, Hook, mkTrack, usePop} from '../insta-kit/kit';
import LJ from './lines.json';
import EJ from './env.json';

export const TR = mkTrack(LJ, EJ);
export const R014_DUR = TR.duration + 0.3;
const CARD = '#fffaf0';
const FINN_B = {...FINN, hoodie: ['#d8602a', '#8a3a0a', '#ff9a6a'] as [string, string, string]};
const TYLER_B = {...TYLER, hoodie: ['#5a5ad8', '#2a2a9a', '#9a9aff'] as [string, string, string]};
const RUTH_B = {...RUTH, hoodie: ['#d84a7a', '#8a1a4a', '#ff8ab0'] as [string, string, string]};

const Pop: React.FC<{t: number; t2: number; top?: number; rot?: number; children: React.ReactNode}> = ({t, t2, top = 380, rot = -2, children}) => { const p = usePop(t, t2); if (!p) return null;
  return <div style={{position: 'absolute', left: 80, right: 80, top, transform: `rotate(${rot}deg) scale(${p})`}}>{children}</div>; };
const box = (bg = CARD): React.CSSProperties => ({padding: '26px 28px', background: bg, border: `9px solid ${INK}`, borderRadius: 32, textAlign: 'center', fontFamily: S.bold, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)'});
const Bucket: React.FC<{x: number; y: number; s?: number; c?: string; broken?: boolean; r?: number}> = ({x, y, s = 1, c = '#8a9aa8', broken, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <path d="M-40,-40 L40,-40 L30,40 L-30,40Z" fill={c} stroke={INK} strokeWidth={6} /><path d="M-40,-40 Q0,-90 40,-40" fill="none" stroke={INK} strokeWidth={5} />
  {broken && <path d="M-10,-40 L0,-10 L-12,10 L4,40" stroke={RED} strokeWidth={6} fill="none" />}</g>;

export const Reel014: React.FC = () => {
  const {s} = useSec(); const {T, T2} = mkT(TR.lines); const cta = T('cta');
  const tIn = T('t01') - 0.35, rIn = T('r01') - 0.35;
  const ty = interpolate(prog(s, tIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]), ry = interpolate(prog(s, rIn, 0.35, Easing.out(Easing.back(1.3))), [0, 1], [700, 0]);
  const fx = interpolate(prog(s, tIn, 0.45, Easing.inOut(Easing.cubic)), [0, 1], [540, 200]);
  const pile = Math.round(interpolate(s, [T('f05'), T('f05') + 2.5], [1, 24], clamp));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(180deg, #6ac8ff 0%, #c8ecff 50%, #f4e8c0 80%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d="M-50,1180 Q300,1040 600,1140 T1130,1100 L1130,1420 L-50,1420Z" fill="#7ac06a" stroke={INK} strokeWidth={5} />
        <g transform="translate(930 1260)"><ellipse cx={0} cy={0} rx={110} ry={30} fill="#5a5a6a" stroke={INK} strokeWidth={6} /><rect x={-110} y={0} width={220} height={120} fill="#9a9aa8" stroke={INK} strokeWidth={6} />
          <rect x={-100} y={-170} width={14} height={170} fill="#6a4a2a" /><rect x={86} y={-170} width={14} height={170} fill="#6a4a2a" /><path d="M-120,-170 L0,-230 L120,-170Z" fill="#8a4a2a" stroke={INK} strokeWidth={6} /></g>
      </svg>
      <Pop t={T('f02') - 0.05} t2={T('f03') - 0.05}><div style={{...box()}}><div style={{fontSize: 130}}>🏡💧</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>WATER EVERY DAY</div><div style={{fontWeight: 900, fontSize: 36}}>everyone needs a bucket 🪣</div></div></Pop>
      <Pop t={T('f03') - 0.05} t2={T('t01') + 0.8} rot={0}><div style={{display: 'flex', gap: 20}}>
        <div style={{...box('#ffe0de'), flex: 1}}><svg width={200} height={150}><Bucket x={100} y={90} s={1.2} broken /></svg><div style={{fontFamily: 'Anton, Impact', fontSize: 70, color: RED}}>2 🪙</div><div style={{fontWeight: 900, fontSize: 28}}>leaks · breaks every month</div></div>
        {s > T('f04') - 0.05 && <div style={{...box('#d8f5e2'), flex: 1}}><svg width={200} height={150}><Bucket x={100} y={90} s={1.2} c="#5a8ad8" /></svg><div style={{fontFamily: 'Anton, Impact', fontSize: 70, color: '#1f9a4a'}}>20 🪙</div><div style={{fontWeight: 900, fontSize: 28}}>lasts 2 years</div></div>}</div></Pop>
      <Pop t={T('f05') - 0.05} t2={T('f06') - 0.05} rot={0}><div style={{...box('#ffe0de')}}><div style={{fontWeight: 900, fontSize: 40}}>2 YEARS OF CHEAP BUCKETS</div>
        <svg width={760} height={300}>{Array.from({length: pile}, (_, i) => <Bucket key={i} x={70 + (i % 8) * 88} y={250 - Math.floor(i / 8) * 85} s={0.8} broken r={(i * 37) % 30 - 15} />)}</svg>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 90, color: RED}}>{pile} × 2 = {pile * 2} 🪙</div><div style={{fontWeight: 900, fontSize: 32}}>…and half the water spilled 💦</div></div></Pop>
      <Pop t={T('f06') - 0.05} t2={T('f07') - 0.05}><div style={{...box('#fff0c0')}}><svg width={300} height={200}><Bucket x={150} y={120} s={1.8} c="#e8b820" /></svg><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>GOLDEN BUCKET: 100 🪙</div><div style={{fontWeight: 900, fontSize: 34}}>just to look rich ✨</div></div></Pop>
      <Pop t={T('f07') - 0.05} t2={T('r01') - 0.05}><div style={{...box('#d8f5e2')}}><svg width={300} height={200}><Bucket x={150} y={120} s={1.8} c="#5a8ad8" /></svg><div style={{fontFamily: 'Anton, Impact', fontSize: 90, color: '#1f9a4a'}}>ONE GOOD BUCKET: 20 🪙</div><div style={{fontWeight: 900, fontSize: 36}}>done ✅</div></div></Pop>
      <Pop t={T('r01') - 0.05} t2={T('f08') - 0.05} rot={2}><div style={{...box('#fff0c0')}}><div style={{fontFamily: 'Anton, Impact', fontSize: 96, lineHeight: 1.05}}>CHEAP ≠ TAG PRICE</div><div style={{fontFamily: 'Anton, Impact', fontSize: 110, color: '#1f9a4a'}}>PRICE PER USE</div></div></Pop>
      <Pop t={T('f08') - 0.05} t2={T('f09') - 0.05} rot={0}><div style={{display: 'flex', gap: 20}}>
        <div style={{...box('#ffe0de'), flex: 1}}><div style={{fontSize: 100}}>👟</div><div style={{fontWeight: 900, fontSize: 34}}>$30 · lasts 6 months</div><div style={{fontFamily: 'Anton, Impact', fontSize: 76, color: RED}}>$60/YEAR</div></div>
        <div style={{...box('#d8f5e2'), flex: 1}}><div style={{fontSize: 100}}>🥾</div><div style={{fontWeight: 900, fontSize: 34}}>$90 · lasts 3 years</div><div style={{fontFamily: 'Anton, Impact', fontSize: 76, color: '#1f9a4a'}}>$30/YEAR</div></div></div></Pop>
      <Pop t={T('f09') - 0.05} t2={cta}><div style={{...box()}}><div style={{fontSize: 120}}>🫙🪙</div><div style={{fontFamily: 'Anton, Impact', fontSize: 84}}>A SMALL SAVINGS CUSHION</div><div style={{fontWeight: 900, fontSize: 38}}>lets you buy the good bucket</div></div></Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={0} y={1420} width={1080} height={500} fill="#c8a870" stroke={INK} strokeWidth={8} />
        {Array.from({length: 10}, (_, i) => <ellipse key={i} cx={60 + i * 110} cy={1560 + (i % 2) * 140} rx={30} ry={10} fill="#a8885a" />)}
        <Who id="r14f" who="finn" tr={TR} x={fx} y={1460} R={115} L={FINN_B} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f02'), p: 'present'}, {t: T('f05'), p: 'headGrab'}, {t: T('f07'), p: 'armsUp'}, {t: T('f08'), p: 'present'}, {t: T('f09'), p: 'point'}]}
          exprs={[{t: 0, e: 'focused'}, {t: T('f02'), e: 'happy'}, {t: T('f05'), e: 'shock'}, {t: T('f07'), e: 'laugh'}, {t: T('f08'), e: 'focused'}, {t: T('f09'), e: 'happy'}]} />
        {s > tIn && <g transform={`translate(0 ${ty})`}><Who id="r14t" who="tyler" tr={TR} x={540} y={1470} R={108} L={TYLER_B} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'armsUp'}, {t: T('f05'), p: 'headGrab'}, {t: T('f06'), p: 'slump'}, {t: T('f08'), p: 'think'}, {t: T('f09'), p: 'holdCup'}]}
          exprs={[{t: 0, e: 'laugh'}, {t: T('f05'), e: 'shock'}, {t: T('f06'), e: 'sad'}, {t: T('f08'), e: 'focused'}, {t: T('f09'), e: 'happy'}]} sweat={s > T('f05') && s < T('f07')} /></g>}
        {s > rIn && <g transform={`translate(0 ${ry})`}><Who id="r14r" who="ruth" tr={TR} x={880} y={1475} R={105} L={RUTH_B} clipY={1920} rim={GOLD}
          poses={[{t: 0, p: 'point'}, {t: T('f08'), p: 'holdCup'}, {t: T('f09'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f08'), e: 'focused'}, {t: T('f09'), e: 'happy'}]} /></g>}
      </svg>
      <Hook text={<>WHY BEING BROKE<br /><span style={{color: RED}}>COSTS MORE</span> 🪣</>} t2={T2('f01') + 0.15} y={420} size={122} />
      <Big y={110} t={T('f02')} t2={T('f03')} text="ONE VILLAGE WELL" color="#fff" size={116} />
      <Big y={110} t={T('f03')} t2={T('f05')} text="CHEAP vs GOOD 🪣" color={GOLD} size={116} />
      <Big y={110} t={T('f05')} t2={T('f06')} text="2 YEARS LATER… 😬" color={RED} size={112} />
      <Big y={110} t={T('f06')} t2={T('f07')} text="THE SHOW-OFF ✨" color={GOLD} size={116} />
      <Big y={110} t={T('f07')} t2={T('r01')} text="THE SMART ONE ✅" color={G} size={116} />
      <Big y={110} t={T('r01')} t2={T('f08')} text="THE REAL PRICE" color="#fff" size={120} />
      <Big y={110} t={T('f08')} t2={T('f09')} text="REAL LIFE 👟" color="#fff" size={124} />
      <Big y={110} t={T('f09')} t2={cta} text="THE CATCH 👇" color={G} size={124} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <EndCard t={cta - 0.1} tr={TR} seed="r014" top={<>COMMENT <span style={{color: '#ffcf3a'}}>"BUCKET"</span><br />IF YOU'VE BOUGHT CHEAP TWICE 🪣</>} button="+ FOLLOW" bg="radial-gradient(ellipse at 50% 38%, #5a8ad8 0%, #1a3a6a 55%, #040c18 100%)" glow="#d8602a" />
    <Audio src={staticFile('insta-r014/mix.wav')} />
  </AbsoluteFill>;
};
