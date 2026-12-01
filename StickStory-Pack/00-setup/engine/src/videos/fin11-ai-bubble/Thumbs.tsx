// fin11 thumbnails – PaperBillions formula (top text, one red word/box, one giant detailed caricature acting out ONE metaphor, dark glow),
// new scenes + colours vs fin10. Generic tech boss (NOT a real person). FINNOMICS badge bottom-left, Finn reacting.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook, CHand} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a';
const BOSS: CaricLook = {hair: '#6a4a3a', hairHi: '#9a7a6a', skin: ['#ffe2c6', '#f0bf94', '#c98a5e'], jacket: '#121218', jacketHi: '#4a4a5a', shirt: '#121218', glasses: true, style: 'bald'};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#e8742a', jacketHi: '#ffab6a', shirt: '#2fd0c0', glasses: false, style: 'spiky', age: 0};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Smoke: React.FC<{c: string; seed: string}> = ({c, seed}) => <>{Array.from({length: 16}, (_, i) => <circle key={i} cx={random(seed + i) * 1920} cy={480 + random(seed + 'y' + i) * 700} r={150 + random(seed + 'r' + i) * 240} fill={c} opacity={0.18} style={{filter: 'blur(55px)'}} />)}</>;
const BigBubble: React.FC<{x: number; y: number; r: number; crack?: boolean}> = ({x, y, r, crack}) => <g transform={`translate(${x} ${y})`}>
  <defs><radialGradient id="bbg" cx="35%" cy="30%" r="80%"><stop offset="0%" stopColor="#fff" stopOpacity={0.9} /><stop offset="35%" stopColor="#7ae8ff" stopOpacity={0.6} /><stop offset="70%" stopColor="#b88aff" stopOpacity={0.55} /><stop offset="100%" stopColor="#ff7ad0" stopOpacity={0.75} /></radialGradient></defs>
  <circle r={r} fill="url(#bbg)" stroke={INK} strokeWidth={10} style={{filter: 'drop-shadow(0 0 50px #7ae8ff)'}} />
  <path d={`M${-r * 0.6},${-r * 0.55} A${r * 0.85},${r * 0.85} 0 0 1 ${r * 0.1},${-r * 0.85}`} stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" />
  <text y={r * 0.25} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={r * 0.75} fill="#14245a" opacity={0.85}>AI</text>
  {crack && <path d={`M${r * 0.55},${-r * 0.6} l-60,90 l50,30 l-70,110 l40,40`} stroke="#fff" strokeWidth={12} fill="none" style={{filter: 'drop-shadow(0 0 12px #fff)'}} />}
</g>;

// 1. "AI BUBBLE?" – tech boss hugging a giant cracking AI bubble in panic while tiny Finn walks up with a pin (purple/cyan)
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 55%, #2a1458 0%, #0c0620 70%, #040210 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#7ae8ff" seed="u1" />
    <BigBubble x={1180} y={560} r={400} crack />
    <g transform="translate(1520 640)"><Caricature id="u1" R={230} L={BOSS} e="panic" rim="#7ae8ff" sweat={2} /></g>
    <CHand x={1270} y={760} s={1.2} r={-50} skin="#f0bf94" /><CHand x={1260} y={500} s={1.1} r={-70} skin="#f0bf94" />
    <g transform="translate(300 860)" style={{filter: 'drop-shadow(0 0 22px #ffcf3a)'}}><Caricature id="uf1" R={130} L={FINN} e="grin" rim={GOLD} /><g transform="translate(150 -40) rotate(-35)"><path d="M0,0 L190,0" stroke="#c9ccd6" strokeWidth={10} /><circle cx={200} cy={0} r={16} fill={RED} stroke={INK} strokeWidth={5} /></g></g>
  </svg>
  <TopText parts={[['AI', 'w'], ['BUBBLE?', 'box']]} size={170} />
  <Badge />
</AbsoluteFill>;

// 2. "-$2.5 TRILLION" – boss panicking as a giant red down-arrow smashes through a glowing data center (blue night + red)
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #0a1a4a 0%, #040818 70%, #010208 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#ff2a2a" seed="u2" />
    <g transform="translate(1250 900)" stroke={INK} strokeWidth={10}><rect x={-420} y={-260} width={840} height={260} rx={16} fill="#1b2233" />{Array.from({length: 8}, (_, i) => Array.from({length: 3}, (_, j) => <rect key={i * 9 + j} x={-390 + i * 100} y={-220 + j * 70} width={80} height={44} rx={6} fill={(i + j) % 3 ? '#3fd0ff' : '#0b0e16'} strokeWidth={3} style={(i + j) % 3 ? {filter: 'drop-shadow(0 0 10px #3fd0ff)'} : undefined} />))}</g>
    <g transform="translate(1380 520) rotate(18)" style={{filter: 'drop-shadow(0 0 40px #ff2a2a)'}}><path d="M-90,-420 L90,-420 L90,60 L200,60 L0,300 L-200,60 L-90,60Z" fill={RED} stroke={INK} strokeWidth={14} /></g>
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M${1300 + Math.cos(i) * 260},${720 + Math.sin(i * 1.7) * 90} l${Math.cos(i) * 60},${-40 - (i % 3) * 20}`} stroke="#fff" strokeWidth={8} />)}
    <g transform="translate(860 520)"><Caricature id="u2" R={260} L={BOSS} e="shock" rim="#ff5a4a" sweat={2} /></g>
    <CHand x={600} y={560} s={1.2} r={-160} skin="#f0bf94" /><CHand x={1110} y={560} s={1.2} r={160} skin="#f0bf94" />
    <g transform="translate(300 860)" style={{filter: 'drop-shadow(0 0 22px #47d7ff)'}}><Caricature id="uf2" R={130} L={FINN} e="panic" rim="#47d7ff" sweat={1} /></g>
  </svg>
  <TopText parts={[['-$2.5 TRILLION', 'r'], ['IN 1 DAY', 'w']]} size={130} />
  <Badge />
</AbsoluteFill>;

// 3. "THE $1T IOU" – smug boss holding up a giant IOU note for $1,000,000,000,000, gold glow, Mr. Swipe-style card peeking from pocket
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, #4a3206 0%, #140c02 70%, #060301 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c={GOLD} seed="u3" />
    {Array.from({length: 10}, (_, i) => <polygon key={i} points={`1100,420 ${500 + i * 140},-60 ${560 + i * 140},-60`} fill={GOLD} opacity={0.06} />)}
    <g transform="translate(1000 460)"><Caricature id="u3" R={270} L={BOSS} e="smug" rim={GOLD} /></g>
    <g transform="translate(1460 640) rotate(8)" stroke={INK} strokeWidth={10} style={{filter: `drop-shadow(0 0 30px ${GOLD})`}}><rect x={-300} y={-220} width={600} height={400} rx={14} fill="#f4e2b8" /><text y={-90} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={130} fill={INK} stroke="none">I.O.U.</text>
      <text y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill={RED} stroke="none">$1,000,000,000,000</text><path d="M-220,120 q60,-40 120,0 t120,0 t120,0" fill="none" stroke="#3f6ad8" strokeWidth={8} /></g>
    <CHand x={1180} y={720} s={1.3} r={30} skin="#f0bf94" />
    <g transform="translate(840 860) rotate(-12)" stroke={INK} strokeWidth={6}><rect x={-90} y={-56} width={180} height={112} rx={12} fill="#f3b73c" /><rect x={-70} y={-30} width={36} height={28} rx={4} fill="#d8a42a" /></g>
    <g transform="translate(300 860)" style={{filter: 'drop-shadow(0 0 22px #47d7ff)'}}><Caricature id="uf3" R={130} L={FINN} e="shock" rim="#47d7ff" sweat={1} /></g>
  </svg>
  <TopText parts={[['THE', 'w'], ['$1T', 'box'], ['IOU', 'w']]} size={160} />
  <Badge />
</AbsoluteFill>;
