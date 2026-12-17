// doc01 "How Money Travels Around the World" – 3 DIFFERENT thumbnail layouts (variety rule, new metaphors):
// 1 Dark navy cinematic: glowing Earth wrapped in gold payment arcs, a $5 note frozen mid-air with a red "X" path, "MONEY DOESN'T MOVE?" top text, Finn (suit) shocked.
// 2 Daylight paper map: Houston → Manila route drawn in marker, a $200 envelope shrinking at each hop (−fee tags), big "$13 GONE?" in black condensed type, Finn pointing.
// 3 Newspaper front page: "$1 BILLION HEIST" headline, a printed payment order with "FANDATION" circled in red, "ONE TYPO." top text, Finn smug.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#17110d', GOLD = '#ffc83a', CASH = '#9fd98a';
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#34507a', jacketHi: '#6f93c8', shirt: '#f6f7fb', glasses: false, style: 'spiky', age: 0};
const Badge: React.FC<{dark?: boolean}> = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;

const Note: React.FC<{x: number; y: number; r?: number; s?: number; label: string}> = ({x, y, r = 0, s = 1, label}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={7}>
  <rect x={-230} y={-110} width={460} height={220} rx={14} fill={CASH} /><rect x={-210} y={-90} width={420} height={180} rx={8} fill="none" stroke="#3e7a4a" strokeWidth={6} />
  <ellipse rx={90} ry={70} fill="#d7f0c8" stroke="#3e7a4a" strokeWidth={6} /><text y={34} textAnchor="middle" fontFamily="Anton, Impact" fontSize={96} fill="#2f6a3a" stroke="none">{label}</text></g>;

// 1 – glowing Earth + gold arcs, the money itself frozen
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 58% 62%, #1d4f9a 0%, #081a3c 50%, #02060f 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><radialGradient id="d1g" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#5ab0ff" /><stop offset="0.55" stopColor="#1b5fb4" /><stop offset="1" stopColor="#082a5c" /></radialGradient></defs>
    {Array.from({length: 90}, (_, i) => <circle key={i} cx={random('s' + i) * 1920} cy={random('t' + i) * 1080} r={1 + random('u' + i) * 2.4} fill="#fff" opacity={0.25 + random('v' + i) * 0.5} />)}
    <circle cx={1130} cy={700} r={470} fill="#4aa8ff" opacity={0.22} style={{filter: 'blur(60px)'}} />
    <circle cx={1130} cy={700} r={400} fill="url(#d1g)" stroke="#9fd2ff" strokeWidth={5} />
    {[[-120, 520, 130], [60, 300, 90], [180, 600, 160], [-260, 380, 70]].map(([dx, dy, r], i) => <ellipse key={i} cx={1130 + dx} cy={dy + 120} rx={r} ry={r * 0.6} fill="#2f8a5a" opacity={0.85} transform={`rotate(${i * 25} ${1130 + dx} ${dy + 120})`} />)}
    {[[760, 560, 1480, 520, -260], [800, 820, 1500, 760, -200], [900, 420, 1400, 920, -300], [700, 700, 1560, 640, -380]].map(([a, b, c, d, h], i) => <g key={i}>
      <path d={`M${a},${b} Q${(a + c) / 2},${(b + d) / 2 + h} ${c},${d}`} stroke={GOLD} strokeWidth={9} fill="none" opacity={0.95} style={{filter: 'drop-shadow(0 0 14px #ffc83a)'}} />
      <circle cx={c} cy={d} r={13} fill="#fff" style={{filter: 'drop-shadow(0 0 12px #ffc83a)'}} /></g>)}
    <Note x={1160} y={330} r={-8} s={0.9} label="$5" />
    <g transform="translate(1160 330)" stroke={RED} strokeWidth={26} strokeLinecap="round"><line x1={-150} y1={-120} x2={150} y2={120} /><line x1={150} y1={-120} x2={-150} y2={120} /></g>
    <g transform="translate(390 560)" style={{filter: 'drop-shadow(0 0 26px #6fb6ff)'}}><Caricature id="d01a" R={200} L={FINN} e="shock" rim="#9fd2ff" sweat={2} /></g>
  </svg>
  <TopText parts={[['MONEY', 'w'], ["DOESN'T", 'w'], ['MOVE?', 'box']]} size={126} />
  <Badge />
</AbsoluteFill>;

// 2 – bright paper map, the shrinking $200 trip Houston → Manila
const HOPS: [number, number, string][] = [[300, 620, 'HOUSTON'], [640, 470, 'NEW YORK'], [960, 600, 'HOP 2'], [1200, 470, 'HOP 3'], [1460, 640, 'MANILA']];
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #fbf3dc 0%, #efe0b6 70%, #d9c48e 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 22}, (_, i) => <line key={'h' + i} x1={0} y1={i * 52} x2={1920} y2={i * 52} stroke="#c9b27a" strokeWidth={1.5} opacity={0.5} />)}
    {[[420, 720, 300, 180], [1180, 760, 360, 160], [1560, 760, 180, 120], [820, 820, 200, 90]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#cbbf8a" opacity={0.55} />)}
    <path d={HOPS.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')} stroke={RED} strokeWidth={12} fill="none" strokeDasharray="34 20" strokeLinecap="round" />
    {HOPS.map(([x, y, l], i) => <g key={l}>
      <circle cx={x} cy={y} r={26} fill="#fff" stroke={INK} strokeWidth={7} />
      <text x={x} y={y + 74} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK}>{l}</text>
      {i > 0 && i < 4 && <g transform={`translate(${x} ${y - 90}) rotate(${i % 2 ? 6 : -6})`}><rect x={-78} y={-34} width={156} height={62} rx={10} fill={RED} stroke={INK} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily="Anton, Impact" fontSize={42} fill="#fff">FEE</text></g>}
    </g>)}
    <Note x={300} y={420} r={-6} s={0.62} label="$200" />
    <Note x={1440} y={410} r={5} s={0.44} label="$187" />
    <g transform="translate(1730 720)" style={{filter: 'drop-shadow(0 0 0 #fff) drop-shadow(0 0 12px #fff)'}}><Caricature id="d01b" R={150} L={FINN} e="panic" rim="#ffffff" sweat={3} /></g>
  </svg>
  <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Anton, Impact, sans-serif', fontSize: 190, lineHeight: 1, color: INK, letterSpacing: 2}}><span style={{color: RED}}>$13</span> GONE?</div>
  <Badge />
</AbsoluteFill>;

// 3 – newspaper front page, the heist stopped by a typo
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#2a2622'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <g transform="translate(980 600) rotate(-3)">
      <rect x={-760} y={-420} width={1520} height={900} fill="#f3efe4" stroke={INK} strokeWidth={6} style={{filter: 'drop-shadow(18px 22px 0 rgba(0,0,0,0.45))'}} />
      <text x={0} y={-330} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={70} fill={INK}>The Daily Ledger</text>
      <line x1={-720} y1={-300} x2={720} y2={-300} stroke={INK} strokeWidth={5} /><line x1={-720} y1={-290} x2={720} y2={-290} stroke={INK} strokeWidth={2} />
      <text x={-700} y={-190} fontFamily="Anton, Impact" fontSize={110} fill={INK}>$1 BILLION HEIST</text>
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-700} y={-120 + i * 34} width={i % 3 === 2 ? 300 : 420} height={14} fill="#bdb6a6" />)}
      <g transform="translate(240 40) rotate(4)">
        <rect x={-260} y={-140} width={520} height={330} fill="#fffef8" stroke={INK} strokeWidth={5} />
        <text x={-230} y={-90} fontFamily="Courier New, monospace" fontWeight={900} fontSize={30} fill={INK}>PAYMENT ORDER</text>
        <text x={-230} y={-40} fontFamily="Courier New, monospace" fontWeight={700} fontSize={28} fill={INK}>AMOUNT: $20,000,000</text>
        <text x={-230} y={10} fontFamily="Courier New, monospace" fontWeight={700} fontSize={28} fill={INK}>TO: SRI LANKA ACCT</text>
        <text x={-230} y={70} fontFamily="Courier New, monospace" fontWeight={900} fontSize={46} fill={INK}>FANDATION</text>
        <ellipse cx={-110} cy={56} rx={150} ry={46} fill="none" stroke={RED} strokeWidth={10} transform="rotate(-4 -110 56)" />
        <text x={-230} y={150} fontFamily="Courier New, monospace" fontWeight={700} fontSize={28} fill={INK}>STATUS: STOPPED</text></g>
    </g>
    <g transform="translate(1690 640)" style={{filter: 'drop-shadow(0 0 22px #ffb04a)'}}><Caricature id="d01c" R={165} L={FINN} e="smug" rim="#ffb04a" /></g>
  </svg>
  <TopText parts={[['ONE', 'w'], ['TYPO.', 'box']]} size={160} />
  <Badge />
</AbsoluteFill>;
