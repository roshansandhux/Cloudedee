// doc18 thumbnails – three different layouts. All drawn in code (whole cracked apple, not the company logo).
// 1 dark/red: cracked apple + crashing arrow "IT'S OVER" (recommended) · 2 shocked face + dead phone "GAME OVER" · 3 bright shop: price tag "$0"
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {F, T} from '../../doc/lib';
import {Svg} from '../doc15-extinct/common';
import {Fruit, Fone, Pz, TESS, INK} from '../../doc/pom';

const RED = '#ff2626';
const Badge: React.FC<{light?: boolean}> = ({light}) => <div style={{position: 'absolute', left: 46, bottom: 44, padding: '14px 26px', borderRadius: 14, background: light ? '#141414' : 'rgba(5,8,15,0.9)', border: `3px solid ${T.gold}`, fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 5, color: '#fff'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>;
const Big: React.FC<{x: number; y: number; s: number; t: string; c?: string; st?: string; a?: 'start' | 'middle' | 'end'}> = ({x, y, s, t, c = '#fff', st = '#000', a = 'middle'}) => <text x={x} y={y} textAnchor={a} fontFamily={F.head} fontWeight={900} fontSize={s} fill={c} stroke={st} strokeWidth={s / 9} strokeLinejoin="round" paintOrder="stroke">{t}</text>;

export const Doc18Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 66% 48%, #a3121c 0%, #4a070e 38%, #0c0204 80%)'}}><Svg>
  {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 0 ${120 + i * 170} H 1920`} stroke="#ff6a6a" strokeOpacity={0.12} strokeWidth={4} />)}
  <circle cx={1290} cy={540} r={470} fill="#ff3a3a" opacity={0.18} />
  <Fruit x={1290} y={560} s={2.35} crack={1} shine={1} />
  {Array.from({length: 16}).map((_, i) => { const a = random('q' + i) * Math.PI * 2, r = 470 + random('w' + i) * 130; return <path key={i} d="M -20 -14 L 18 -20 L 24 14 L -8 22 Z" fill="#e8ecf2" stroke={INK} strokeWidth={6} transform={`translate(${1290 + Math.cos(a) * r},${560 + Math.sin(a) * r * 0.82}) rotate(${i * 47}) scale(${0.7 + random('e' + i)})`} />; })}
  <path d="M 60 330 L 300 250 L 480 400 L 660 300 L 860 520 L 1010 440 L 1330 800 L 1450 740 L 1640 930" fill="none" stroke="#000" strokeWidth={66} strokeLinejoin="round" strokeLinecap="round" />
  <path d="M 1770 1010 L 1540 980 L 1690 800 Z" fill={RED} stroke="#000" strokeWidth={22} strokeLinejoin="round" />
  <path d="M 60 330 L 300 250 L 480 400 L 660 300 L 860 520 L 1010 440 L 1330 800 L 1450 740 L 1640 930" fill="none" stroke={RED} strokeWidth={40} strokeLinejoin="round" strokeLinecap="round" />
  <Big x={60} y={660} s={215} t="IT'S" a="start" /><Big x={60} y={880} s={215} t="OVER" a="start" />
</Svg><Badge /></AbsoluteFill>;

export const Doc18Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 45%, #1f6fb0 0%, #0b2c52 45%, #030a16 100%)'}}><Svg>
  <g transform="translate(470,0)"><Pz x={0} y={2010} s={2.1} look={TESS} mouth="o" brow="worry" gaze={1} /></g>
  {[0, 1, 2].map((i) => <path key={i} d={`M ${[60, 700, 890][i]} ${[640, 500, 640][i]} q -28 44 0 66 q 28 -22 0 -66 Z`} fill="#8fd8ff" stroke={INK} strokeWidth={9} />)}
  <g transform="translate(1370,540) rotate(7) scale(1.62)"><Fone x={0} y={0} s={1} bg="#0a0b10" id="th2"><g opacity={0.95}><Fruit x={0} y={-150} s={0.42} crack={1} /></g></Fone></g>
  <g transform="rotate(-5 1370 640)"><rect x={960} y={520} width={830} height={350} rx={34} fill={RED} stroke="#000" strokeWidth={22} /><Big x={1375} y={675} s={158} t="GAME" /><Big x={1375} y={835} s={158} t="OVER" /></g>
</Svg><Badge /></AbsoluteFill>;

export const Doc18Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg,#ffd84a 0%,#ffb81f 62%,#e08a00 62.3%,#c97600 100%)'}}><Svg>
  <ellipse cx={600} cy={900} rx={430} ry={60} fill="#000" opacity={0.25} />
  <Fruit x={600} y={540} s={1.95} crack={0.7} />
  <path d="M 700 210 Q 960 90 1130 300" fill="none" stroke="#fff" strokeWidth={14} />
  <g transform="rotate(8 1360 520)"><path d="M 1010 520 L 1160 270 H 1760 Q 1800 270 1800 310 V 730 Q 1800 770 1760 770 H 1160 Z" fill="#fff" stroke={INK} strokeWidth={22} strokeLinejoin="round" /><circle cx={1140} cy={520} r={34} fill={INK} />
    <text x={1480} y={390} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={82} fill="#5a5a5a">$5 TRILLION</text><path d="M 1195 362 L 1765 362" stroke={RED} strokeWidth={20} strokeLinecap="round" />
    <text x={1480} y={710} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={340} fill={RED}>$0</text></g>
</Svg><Badge light /></AbsoluteFill>;
