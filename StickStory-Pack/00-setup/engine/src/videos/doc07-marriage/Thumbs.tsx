// doc07 thumbnails – three different layouts (all drawn in code), FINN EXPLAINS badge bottom-left.
// 1 "BEFORE MARRIAGE." campfire couple (recommended) · 2 "LOVE 30,000 YEARS AGO" close-up + settlement · 3 "WHO INVENTED LOVE?" golden ring
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {F, T} from '../../doc/lib';
import {Person} from '../../doc/Person';
import {Steppe, PAL, Fire, Hut} from '../../doc/ice';
import {Ring} from '../../doc/div';
import {TALI18, KAEL, Heart} from '../../doc/mar';
import {Svg} from './common';

const Badge: React.FC = () => (
  <div style={{position: 'absolute', left: 50, bottom: 46, padding: '14px 26px', borderRadius: 14, background: 'rgba(5,8,15,0.88)', border: `3px solid ${T.gold}`,
    fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 5, color: '#fff'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
);
const stroke = (size: number): React.CSSProperties => ({color: '#fff', WebkitTextStroke: `${size / 24}px #000`, paintOrder: 'stroke fill', textShadow: '0 12px 40px rgba(0,0,0,0.9)'});
const Embers: React.FC<{n: number; cx: number; cy: number; w: number; h: number; seed: string}> = ({n, cx, cy, w, h, seed}) => (
  <Svg>{Array.from({length: n}).map((_, i) => <circle key={i} cx={cx - w / 2 + random(seed + 'x' + i) * w} cy={cy - random(seed + 'y' + i) * h} r={2 + random(seed + 'r' + i) * 5} fill={random(seed + 'c' + i) < 0.5 ? '#ffb347' : '#ffe08a'} opacity={0.4 + random(seed + 'o' + i) * 0.6} />)}</Svg>
);

/** 1 · night, warm orange: Tali and Kael side by side at the campfire, big title on top */
export const Doc07Thumb1: React.FC = () => (
  <AbsoluteFill style={{background: '#05070d'}}>
    <AbsoluteFill><Steppe pal={PAL.night} seed="t1" moon={[1700, 160, 40]} stars={1} milky={1} clouds={0} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 55% 60% at 50% 78%, rgba(255,140,40,0.75), rgba(120,40,10,0.35) 45%, transparent 75%)'}} />
    <Svg><Fire x={960} y={1060} s={1.25} k={1} /></Svg>
    <div style={{filter: 'brightness(1.08) sepia(0.45) saturate(1.35)'}}>
      <Person x={560} y={1500} s={0.95} look={TALI18} pose="down" mouth="smile" gaze={1} seed={1} />
      <Person x={1370} y={1510} s={0.98} look={KAEL} pose="down" mouth="smile" gaze={-1} seed={2} flip />
    </div>
    <Svg><Heart x={960} y={520} s={0.75} /></Svg>
    <Embers n={60} cx={960} cy={1000} w={900} h={700} seed="e1" />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 60%, transparent 55%, rgba(0,0,0,0.6) 100%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 34, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 168, lineHeight: 1, letterSpacing: 4, ...stroke(168)}}>
      BEFORE <span style={{color: '#ffb347'}}>MARRIAGE.</span>
    </div>
    <Badge />
  </AbsoluteFill>
);

/** 2 · golden daylight: extreme close-up of two prehistoric faces, the Ice Age settlement behind */
export const Doc07Thumb2: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill><Steppe pal={PAL.golden} seed="t2" sun={[960, 470, 70]} clouds={0.5}>
      {[180, 420, 700, 1240, 1500, 1760].map((x, i) => <Hut key={x} x={x} y={770} s={0.5 + (i % 2) * 0.08} seed={i} />)}
      <Fire x={960} y={800} s={0.4} k={0.8} />
    </Steppe></AbsoluteFill>
    <AbsoluteFill style={{backdropFilter: 'blur(3px)', background: 'rgba(255,170,90,0.12)'}} />
    <Person x={600} y={2300} s={2.05} look={TALI18} pose="down" mouth="smile" gaze={1} seed={1} />
    <Person x={1340} y={2330} s={2.1} look={KAEL} pose="down" mouth="grin" gaze={-1} seed={2} flip />
    <Svg>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${900 + i * 60},${330 - i * 70}) scale(${0.25 + i * 0.08})`}><Heart x={0} y={0} /></g>)}</Svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(40,10,0,0.55) 0%, transparent 30%)'}} />
    <div style={{position: 'absolute', left: 60, top: 30, fontFamily: F.head, fontWeight: 900, fontSize: 132, lineHeight: 1.02, letterSpacing: 3, ...stroke(132)}}>
      LOVE <span style={{background: '#d8261b', padding: '0 22px', borderRadius: 12, WebkitTextStroke: '0px'}}>30,000</span><br />YEARS AGO
    </div>
    <Badge />
  </AbsoluteFill>
);

/** 3 · dark torch-lit cave: a prehistoric woman stares at a glowing golden ring she has found */
export const Doc07Thumb3: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 62% 55%, #3a2a5a 0%, #160d24 55%, #05030a 100%)'}}>
    <Svg>{Array.from({length: 16}).map((_, i) => <path key={i} d={`M ${random('cv' + i) * 1920} 0 q ${-40 + random('cw' + i) * 80} ${120 + random('ch' + i) * 160} 0 ${260 + random('cl' + i) * 200}`} stroke="rgba(120,90,160,0.18)" strokeWidth={18 + random('cs' + i) * 30} fill="none" strokeLinecap="round" />)}</Svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 30% 36% at 70% 52%, rgba(255,210,110,0.6), transparent 70%)'}} />
    <div style={{filter: 'brightness(1.1) saturate(1.15)'}}><Person x={560} y={1900} s={1.6} look={TALI18} pose="down" mouth="o" brow="raise" gaze={1} seed={1} /></div>
    <Svg><Ring x={1360} y={600} s={2.6} rot={-16} glow={0.7} /></Svg>
    {Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <div key={i} style={{position: 'absolute', left: 1340 + Math.cos(a) * 300 - 12, top: 580 + Math.sin(a) * 240 - 12, width: 24, height: 24, background: '#ffe9a8', clipPath: 'polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)', opacity: 0.85}} />; })}
    <div style={{position: 'absolute', left: 0, right: 0, top: 34, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 124, lineHeight: 1, letterSpacing: 3, ...stroke(124)}}>
      WHO INVENTED <span style={{color: '#ffcf4a'}}>LOVE?</span>
    </div>
    <Badge />
  </AbsoluteFill>
);
