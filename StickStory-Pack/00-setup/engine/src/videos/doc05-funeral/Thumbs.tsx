// doc05 thumbnails – three different layouts (all drawn in code), FINN EXPLAINS badge bottom-left.
// 1 "DEATH PAYS." (recommended) · 2 "DYING ISN'T FREE." · 3 "THE FINAL BILL."
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {F, T} from '../../doc/lib';
import {FinnSuit} from '../../doc/FinnSuit';
import {Svg, Coin, INK} from '../../doc/ins';
import {Casket, Tag, Headstone, Candle, Lily} from '../../doc/fun';

const Badge: React.FC<{dark?: boolean}> = ({dark = true}) => (
  <div style={{position: 'absolute', left: 50, bottom: 46, padding: '14px 26px', borderRadius: 14, background: dark ? 'rgba(5,8,15,0.88)' : '#fff', border: `3px solid ${T.gold}`,
    fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 5, color: dark ? '#fff' : '#111'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
);
const stroke = (size: number): React.CSSProperties => ({color: '#fff', WebkitTextStroke: `${size / 24}px #000`, paintOrder: 'stroke fill', textShadow: '0 12px 40px rgba(0,0,0,0.9)'});

/** a paper bill (banknote) in svg */
const Bill: React.FC<{x: number; y: number; r: number; s?: number}> = ({x, y, r, s = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-42} width={180} height={84} rx={8} fill="#7fb37a" stroke={INK} strokeWidth={5} />
    <rect x={-76} y={-30} width={152} height={60} rx={6} fill="none" stroke="#3e6e3c" strokeWidth={3} />
    <circle cx={0} cy={0} r={22} fill="#a9d2a2" stroke="#3e6e3c" strokeWidth={3} />
    <text x={0} y={11} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#2e5a2c">$</text>
  </g>
);

/** 1 · dark cinematic: a black casket, lid open, gold light and money pouring out; Finn shocked */
export const Doc05Thumb1: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 62% 62%, #3a2a12 0%, #120c08 55%, #050404 100%)'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 30% 40% at 64% 58%, rgba(255,190,80,0.35), transparent 70%)'}} />
    <Svg>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1000 + i * 120} y={0} width={60} height={1080} fill="rgba(255,210,140,0.04)" transform={`skewX(${-12 + i * 5})`} />)}
      <Casket x={1230} y={900} s={1.35} c="#17171c" trim="#d8b25a" lid={0.9} lining="#7a1f26" glow={1.6} />
      {Array.from({length: 26}).map((_, i) => <Bill key={i} x={980 + random('bx' + i) * 560} y={420 + random('by' + i) * 420} r={-40 + random('br' + i) * 80} s={0.6 + random('bs' + i) * 0.4} />)}
      {Array.from({length: 18}).map((_, i) => <Coin key={i} x={900 + random('cx' + i) * 760} y={760 + random('cy' + i) * 220} r={26 + random('cr' + i) * 12} />)}
      <Candle x={1760} y={980} s={1.5} seed={3} />
      <Candle x={700} y={990} s={1.2} seed={7} />
    </Svg>
    <FinnSuit x={380} y={1440} s={1.25} pose="down" mouth="o" brow="raise" look={0.7} />
    <div style={{position: 'absolute', left: 60, top: 40, fontFamily: F.head, fontWeight: 900, fontSize: 190, lineHeight: 1, letterSpacing: 4, ...stroke(190)}}>
      DEATH <span style={{color: '#ffcc3a'}}>PAYS.</span>
    </div>
    <Badge />
  </AbsoluteFill>
);

/** 2 · pale foggy morning cemetery: one giant gravestone with a $ carved in it; white-on-red title box */
export const Doc05Thumb2: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #b9c6cf 0%, #dfe4e2 55%, #8ea086 56%, #5f7458 100%)'}}>
    <Svg>
      {Array.from({length: 9}).map((_, i) => <Headstone key={i} x={140 + i * 210} y={640 + (i % 2) * 20} s={0.38} c="#9aa0a4" o={0.7} />)}
      <rect x={0} y={560} width={1920} height={140} fill="rgba(240,244,244,0.55)" />
      <Headstone x={1180} y={1010} s={2.35} dollar c="#a7adb2" />
      <Lily x={900} y={1030} s={1.6} />
      <Lily x={1470} y={1035} s={1.4} />
    </Svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 60% 60%, transparent 55%, rgba(30,40,45,0.45) 100%)'}} />
    <FinnSuit x={1640} y={1520} s={1.2} pose="tap" mouth="o" brow="raise" look={-0.7} flip />
    <div style={{position: 'absolute', left: 60, top: 44, fontFamily: F.head, fontWeight: 900, fontSize: 150, lineHeight: 1.05, letterSpacing: 3, ...stroke(150)}}>
      DYING<br /><span style={{background: '#d8261b', padding: '0 26px', borderRadius: 12, WebkitTextStroke: '0px'}}>ISN'T FREE.</span>
    </div>
    <Badge />
  </AbsoluteFill>
);

/** 3 · bright yellow poster: a coffin with an oversized price tag, marker title */
export const Doc05Thumb3: React.FC = () => (
  <AbsoluteFill style={{background: '#ffd43b'}}>
    <AbsoluteFill style={{background: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0 30px, transparent 30px 60px)'}} />
    <Svg>
      <ellipse cx={1060} cy={900} rx={560} ry={60} fill="rgba(0,0,0,0.18)" />
      <Casket x={1000} y={880} s={1.5} c="#6b4a34" trim="#d8b25a" wood />
      <Tag x={560} y={500} text="$16,180" s={2.6} c="#fff" rot={-8} tc="#d8261b" />
    </Svg>
    <FinnSuit x={1680} y={1540} s={1.2} pose="cross" mouth="frown" brow="flat" look={-0.6} flip />
    <div style={{position: 'absolute', left: 60, top: 50, fontFamily: F.head, fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: 2, color: '#111', transform: 'rotate(-3deg)'}}>
      THE FINAL<br /><span style={{color: '#d8261b'}}>BILL.</span>
    </div>
    <Badge dark={false} />
  </AbsoluteFill>
);
