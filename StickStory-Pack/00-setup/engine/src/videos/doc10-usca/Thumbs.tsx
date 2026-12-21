// doc10 thumbnails – three different layouts (all drawn in code), FINN EXPLAINS badge bottom-left.
// 1 "WHO ENDS UP RICHER?" dark split, Alex vs Chris + coin piles (recommended) · 2 notebook paystubs "SAME JOB." · 3 daylight twin houses "SAME HOUSE?!"
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F, T} from '../../doc/lib';
import {Person} from '../../doc/Person';
import {ALEX_WORK, CHRIS_WORK, ALEX, CHRIS, US, CA, Flag, CoinStack, Home, Leaf} from '../../doc/usca';
import {Svg} from './common';

const Badge: React.FC = () => (
  <div style={{position: 'absolute', left: 50, bottom: 46, padding: '14px 26px', borderRadius: 14, background: 'rgba(5,8,15,0.88)', border: `3px solid ${T.gold}`,
    fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 5, color: '#fff'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
);
const stroke = (size: number): React.CSSProperties => ({color: '#fff', WebkitTextStroke: `${size / 24}px #000`, paintOrder: 'stroke fill', textShadow: '0 12px 40px rgba(0,0,0,0.9)'});

/** 1 · dark cinematic split: blue America / red Canada, the two men half-body, coin piles between, big question on top */
export const Doc10Thumb1: React.FC = () => (
  <AbsoluteFill style={{background: '#060a12'}}>
    <AbsoluteFill style={{background: `radial-gradient(800px 700px at 20% 70%, ${US}88, transparent 70%), radial-gradient(800px 700px at 80% 70%, ${CA}88, transparent 70%)`}} />
    <Svg>
      <Flag x={300} y={330} w={260} kind="us" o={0.35} wave={0} />
      <Flag x={1620} y={330} w={260} kind="ca" o={0.35} wave={0} />
      <line x1={960} y1={250} x2={960} y2={1080} stroke="#fff" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="18 14" />
      <CoinStack x={800} y={1010} n={16} r={50} />
      <CoinStack x={1120} y={1010} n={11} r={50} c="#d9a43a" />
      <text x={960} y={640} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">?</text>
    </Svg>
    <Person x={420} y={1560} s={1.0} look={ALEX_WORK} pose="hips" mouth="grin" gaze={1} seed={1} />
    <Person x={1500} y={1560} s={1.0} look={CHRIS_WORK} pose="hips" mouth="o" brow="raise" gaze={-1} seed={2} flip />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, transparent 32%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 28, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 150, lineHeight: 1, letterSpacing: 3, ...stroke(150)}}>
      WHO ENDS UP <span style={{background: '#d8261b', padding: '0 24px', borderRadius: 14, WebkitTextStroke: '0px'}}>RICHER?</span>
    </div>
    <Badge />
  </AbsoluteFill>
);

const Stub: React.FC<{x: number; rot: number; who: string; c: string; pay: string; net: string; cur: string}> = ({x, rot, who, c, pay, net, cur}) => (
  <div style={{position: 'absolute', left: x, top: 300, width: 560, padding: '30px 36px', background: '#fffdf6', borderRadius: 10, transform: `rotate(${rot}deg)`,
    boxShadow: '0 24px 50px rgba(60,40,10,0.35)', fontFamily: F.head, color: '#1c1c1c', borderTop: `18px solid ${c}`}}>
    <div style={{fontSize: 34, fontWeight: 900, letterSpacing: 4, color: c}}>{who}</div>
    <div style={{fontSize: 26, opacity: 0.6, marginTop: 6}}>MECHANICAL ENGINEER · AGE 35</div>
    <div style={{fontSize: 30, marginTop: 26, display: 'flex', justifyContent: 'space-between'}}><span>Gross pay</span><b>{pay}</b></div>
    <div style={{borderTop: '3px dashed #bbb', margin: '20px 0'}} />
    <div style={{fontSize: 30, display: 'flex', justifyContent: 'space-between'}}><span>Currency</span><b>{cur}</b></div>
    <div style={{fontSize: 46, fontWeight: 900, marginTop: 24, display: 'flex', justifyContent: 'space-between'}}><span>In USD</span><span style={{color: c}}>{net}</span></div>
  </div>
);
/** 2 · bright notebook desk: two pay stubs side by side, hand-marker title, red circle on the gap */
export const Doc10Thumb2: React.FC = () => (
  <AbsoluteFill style={{background: '#f3ead2'}}>
    <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 58px, rgba(70,110,190,0.25) 58px 61px)'}} />
    <div style={{position: 'absolute', left: 150, top: 0, bottom: 0, width: 4, background: 'rgba(220,60,60,0.5)'}} />
    <Stub x={230} rot={-4} who="ALEX · MICHIGAN" c={US} pay="$102,000" net="$102,000" cur="USD" />
    <Stub x={1050} rot={3} who="CHRIS · ONTARIO" c={CA} pay="CA$96,500" net="$67,000" cur="CAD" />
    <Svg>
      <ellipse cx={1465} cy={632} rx={150} ry={62} fill="none" stroke="#d8261b" strokeWidth={10} transform="rotate(2 1465 632)" />
      <Leaf x={1700} y={250} s={0.9} o={0.9} />
    </Svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 170, lineHeight: 1, color: '#151515', letterSpacing: 2}}>
      SAME JOB<span style={{color: '#d8261b'}}>.</span>
    </div>
    <div style={{position: 'absolute', left: 720, top: 760, fontFamily: F.head, fontWeight: 900, fontSize: 120, color: '#d8261b', transform: 'rotate(-3deg)'}}>−34%?!</div>
    <Badge />
  </AbsoluteFill>
);

/** 3 · bright daylight street: the same house twice, two huge price tags */
export const Doc10Thumb3: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #7ec4f2 0%, #cdeaff 60%, #9fd37a 60%, #7fb85a 100%)'}}>
    <Svg>
      <circle cx={960} cy={220} r={90} fill="#fff3b0" />
      <Home x={480} y={900} s={2.0} c="#e9e1d0" roof="#3d5a8a" lit={0.2} />
      <Home x={1440} y={900} s={2.0} c="#e9e1d0" roof="#8a3d3d" lit={0.2} />
      <Flag x={190} y={420} w={150} kind="us" />
      <Flag x={1730} y={420} w={150} kind="ca" />
    </Svg>
    <div style={{position: 'absolute', left: 300, top: 300, padding: '10px 30px', background: US, borderRadius: 16, fontFamily: F.head, fontWeight: 900, fontSize: 110, ...stroke(110), transform: 'rotate(-5deg)'}}>$300K</div>
    <div style={{position: 'absolute', left: 1130, top: 300, padding: '10px 30px', background: CA, borderRadius: 16, fontFamily: F.head, fontWeight: 900, fontSize: 110, ...stroke(110), transform: 'rotate(5deg)'}}>CA$800K</div>
    <Person x={960} y={1420} s={0.78} look={ALEX} pose="point" mouth="o" brow="raise" gaze={1} seed={3} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 160, lineHeight: 1, letterSpacing: 3, ...stroke(160)}}>
      SAME <span style={{color: '#ffd23a'}}>HOUSE?!</span>
    </div>
    <Badge />
  </AbsoluteFill>
);
export {CHRIS};
