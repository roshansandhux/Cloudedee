// doc16 thumbnails – three layouts, black/blue/white with ONE red highlight (owner brief). All drawn in code.
// 1 tiny diver above a huge shape "DON'T LOOK DOWN" (recommended) · 2 depth ruler "11 KM DOWN" · 3 porthole with an eye "TOO DEEP"
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {F, T} from '../../doc/lib';
import {Person} from '../../doc/Person';
import {BigEye} from '../../doc/sea';
import {NELL} from '../../doc/deep';
import {Svg} from './common';

const RED = '#ff2d2d';
const Badge: React.FC<{top?: boolean}> = ({top}) => (
  <div style={{position: 'absolute', left: 46, ...(top ? {top: 40} : {bottom: 44}), padding: '14px 26px', borderRadius: 14, background: 'rgba(5,8,15,0.88)', border: `3px solid ${T.gold}`, fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 5, color: '#fff'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
);
const Big: React.FC<{x: number; y: number; s: number; t: string; c?: string; a?: 'start' | 'middle' | 'end'}> = ({x, y, s, t, c = '#fff', a = 'middle'}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F.head} fontWeight={900} fontSize={s} fill={c} stroke="#000" strokeWidth={s / 9} strokeLinejoin="round" paintOrder="stroke">{t}</text>
);
const Dust: React.FC<{n?: number; seed: string}> = ({n = 90, seed}) => <>{Array.from({length: n}).map((_, i) => <circle key={i} cx={random(seed + i) * 1920} cy={random(seed + 'y' + i) * 1080} r={1.5 + random(seed + 'r' + i) * 4} fill="#bfe6ff" opacity={0.12 + random(seed + 'o' + i) * 0.35} />)}</>;
const DiverT: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s},${-s})`} stroke="#02060c" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -62 -6 L -140 -34 L -132 -4 Z M -62 10 L -138 36 L -118 50 Z" fill="#ffcf3a" />
    <path d="M -64 0 Q 0 -22 62 -8 L 62 16 Q 0 26 -64 10 Z" fill="#e8eef4" /><rect x={-34} y={-42} width={76} height={24} rx={12} fill="#8fa3b4" /><circle cx={84} cy={0} r={25} fill="#e8eef4" /><rect x={88} y={-13} width={22} height={24} rx={8} fill="#39b8ff" /><path d="M 40 14 L 78 42 L 112 40" fill="none" stroke="#e8eef4" strokeWidth={14} />
  </g>
);

export const Doc16Thumb1: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#1c8fd6 0%,#0a4c86 26%,#042039 52%,#01060d 100%)'}}>
    <Svg>
      <defs>
        <radialGradient id="t1a" cx="50%" cy="0%" r="75%"><stop offset="0" stopColor="#dff6ff" stopOpacity={0.85} /><stop offset="1" stopColor="#dff6ff" stopOpacity={0} /></radialGradient>
        <linearGradient id="t1b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4fbff" stopOpacity={0.8} /><stop offset="1" stopColor="#8fd8ff" stopOpacity={0.05} /></linearGradient>
        <linearGradient id="t1c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d3a5e" /><stop offset="0.5" stopColor="#051a2c" /><stop offset="1" stopColor="#01050a" /></linearGradient>
      </defs>
      <rect width={1920} height={600} fill="url(#t1a)" />
      <path d="M -60 1100 C -20 820 330 690 760 680 C 1230 668 1640 740 1980 900 V 1100 Z" fill="url(#t1c)" stroke="#2f86bd" strokeOpacity={0.75} strokeWidth={7} />
      <path d="M 760 690 C 830 610 900 590 960 600 C 950 640 960 670 990 684 Z" fill="#08263d" stroke="#2f86bd" strokeOpacity={0.6} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${1240 + i * 95} ${780 + i * 14} q 34 90 6 190`} stroke="#2f86bd" strokeOpacity={0.4} strokeWidth={9} fill="none" strokeLinecap="round" />)}
      <g transform="translate(560,868)"><circle r={118} fill="#010409" /><circle r={92} fill="#d9f1ff" /><circle r={92} fill="none" stroke="#5fc0f2" strokeWidth={16} /><ellipse rx={30} ry={72} fill="#01060d" cx={24} cy={-10} /><circle cx={-32} cy={-40} r={16} fill="#fff" /><path d="M -140 -70 Q -10 -150 140 -50 L 126 -30 Q 0 -96 -134 -40 Z" fill="#04121f" /></g>
      <path d="M 1086 470 L 520 1000 L 880 1010 Z" fill="url(#t1b)" opacity={0.75} />
      <DiverT x={1130} y={440} s={1.2} rot={158} />
      <Dust seed="t1" />
      <Big x={960} y={205} s={184} t="DON’T LOOK" /><Big x={420} y={440} s={210} t="DOWN" c={RED} />
    </Svg><Badge />
  </AbsoluteFill>
);

export const Doc16Thumb2: React.FC = () => { const Y = (km: number) => 120 + km * 82; return (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#7fd4ff 0%,#2f9ada 9%,#0b5590 20%,#05294a 38%,#020d1a 64%,#000 100%)'}}>
    <Svg>
      <path d="M 0 118 q 60 -26 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0" stroke="#fff" strokeWidth={12} fill="none" />
      <path d="M 0 1080 V 640 L 150 700 L 260 820 L 360 1060 L 470 1080 Z M 1920 1080 V 560 L 1790 640 L 1660 780 L 1560 1040 L 1380 1080 Z" fill="#0a1c2c" stroke="#2f86bd" strokeOpacity={0.5} strokeWidth={7} />
      <path d={`M 700 ${Y(0)} V ${Y(11)}`} stroke="#fff" strokeWidth={14} />
      {([[1, '1 km'], [3, '3 km'], [6, '6 km'], [11, '11 km']] as const).map(([k, t]) => <g key={k}><path d={`M 640 ${Y(k)} H 760`} stroke={k === 11 ? RED : '#fff'} strokeWidth={16} strokeLinecap="round" /><Big x={600} y={Y(k) + 26} s={k === 11 ? 96 : 72} t={t} a="end" c={k === 11 ? RED : '#fff'} /></g>)}
      <path d={`M 850 0 V ${Y(10.0)}`} stroke="#c9d8e4" strokeWidth={7} />
      <circle cx={850} cy={Y(10.5)} r={250} fill="#ffe9a8" opacity={0.1} /><circle cx={850} cy={Y(10.5)} r={130} fill="#ffe9a8" opacity={0.2} />
      <g transform={`translate(850,${Y(10.45)})`}><rect x={-44} y={-58} width={88} height={112} rx={12} fill="#26313c" stroke="#fff" strokeWidth={8} /><rect x={-26} y={-38} width={52} height={74} fill="#ffe08a" /><circle cx={0} cy={-8} r={12} fill="#02060c" /><path d="M -15 36 V 16 Q 0 0 15 16 V 36 Z" fill="#02060c" /></g>
      <Dust seed="t2" n={60} />
      <Big x={1420} y={480} s={330} t="11 KM" /><Big x={1420} y={740} s={250} t="DOWN" />
    </Svg><Badge top />
  </AbsoluteFill>
); };

export const Doc16Thumb3: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(115deg,#26465e 0%,#122a3c 55%,#06121c 100%)'}}>
    <Svg>
      {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${i * 240} 0 V 1080`} stroke="#0a1c28" strokeWidth={9} opacity={0.7} />)}
      <circle cx={1290} cy={600} r={468} fill="#0b1720" /><circle cx={1290} cy={600} r={448} fill="#8fa6b6" stroke="#02060c" strokeWidth={14} /><circle cx={1290} cy={600} r={372} fill="#010509" stroke="#02060c" strokeWidth={16} />
      {Array.from({length: 14}).map((_, i) => { const a = i * 0.4488; return <circle key={i} cx={1290 + Math.cos(a) * 410} cy={600 + Math.sin(a) * 410} r={18} fill="#dfe9f0" stroke="#02060c" strokeWidth={7} />; })}
      <clipPath id="t3"><circle cx={1290} cy={600} r={364} /></clipPath>
      <g clipPath="url(#t3)"><rect x={900} y={220} width={800} height={780} fill="#03141f" /><BigEye x={1300} y={610} r={270} pupil={0.62} look={[-0.6, 0.1]} /></g>
      <path d="M 1040 330 Q 1150 250 1290 240" stroke="#fff" strokeOpacity={0.55} strokeWidth={26} strokeLinecap="round" fill="none" />
    </Svg>
    <Person x={400} y={1700} s={1.35} look={NELL} pose="down" mouth="o" brow="raise" gaze={1} seed={2} />
    <Svg><Big x={940} y={200} s={200} t="TOO" /><Big x={1510} y={200} s={200} t="DEEP" c={RED} /></Svg><Badge top />
  </AbsoluteFill>
);
