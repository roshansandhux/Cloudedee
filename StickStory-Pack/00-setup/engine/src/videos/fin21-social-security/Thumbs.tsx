// fin21 thumbnails – 3 DIFFERENT layouts (variety rule), metaphors never used before:
// 1 PaperBillions dark teal: top text "22% GONE", giant scissors cutting a Social Security check in half, Grandma Ruth caricature panicking (right), Finn shocked (left).
// 2 Photo-studio backdrop (pastel peach seamless + softbox light): the TRUST FUND jar almost empty under a spotlight, "EMPTY BY 2032?" in a bold sans, Finn worried (right).
// 3 Wooden desk flat-lay: a real-looking benefit statement "$2,000 → $1,560" with a red marker circle + coffee ring + calculator, "YOUR CHECK?" sticky note, Finn pointing (left).
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';
import {Trusty} from './kit';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a';
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#3a5a8a', jacketHi: '#7a9ac8', shirt: '#ff7a5a', glasses: false, style: 'spiky', age: 0};
const RUTH: CaricLook = {hair: '#e8e8ee', hairHi: '#ffffff', skin: ['#ffe2c8', '#f0c29c', '#c9946a'], jacket: '#e07a9a', jacketHi: '#ffb0c8', shirt: '#fff4f8', glasses: true, style: 'neat', age: 1};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Bun: React.FC<{x: number; y: number; R: number}> = ({x, y, R}) => <g transform={`translate(${x} ${y})`}><circle cy={-R * 1.02} r={R * 0.34} fill="#f0f0f4" stroke={INK} strokeWidth={R * 0.035} /><path d={`M${-R * 0.18},${-R * 1.05} q${R * 0.18},${-R * 0.12} ${R * 0.36},0`} stroke="#c8c8d0" strokeWidth={R * 0.03} fill="none" /></g>;
const Check: React.FC<{x: number; y: number; s?: number; r?: number; half?: 0 | 1 | 2}> = ({x, y, s = 1, r = 0, half = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={7}>
  <defs><clipPath id={`ch${half}`}>{half === 1 ? <rect x={-400} y={-200} width={400} height={400} /> : half === 2 ? <rect x={0} y={-200} width={400} height={400} /> : <rect x={-400} y={-200} width={800} height={400} />}</clipPath></defs>
  <g clipPath={`url(#ch${half})`}><rect x={-380} y={-170} width={760} height={340} rx={14} fill="#eaf4e6" /><rect x={-380} y={-170} width={760} height={70} rx={14} fill="#3a7a4a" />
    <text x={-350} y={-122} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke="none">SOCIAL SECURITY · MONTHLY</text><text x={330} y={70} textAnchor="end" fontFamily="Anton, Impact" fontSize={130} fill={INK} stroke="none">$2,000</text>
    <line x1={-340} y1={130} x2={100} y2={130} strokeWidth={4} /></g></g>;

// 1 – dark teal, scissors cut the check
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, #0e5a5a 0%, #062424 55%, #020a0a 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={random('s' + i) * 1920} cy={300 + random('t' + i) * 800} r={160 + random('u' + i) * 220} fill="#2affd0" opacity={0.07} style={{filter: 'blur(60px)'}} />)}
    <Check x={900} y={600} s={0.95} r={-8} half={1} /><Check x={1000} y={640} s={0.95} r={10} half={2} />
    <g transform="translate(950 470) rotate(25)" stroke={INK} strokeWidth={10} style={{filter: 'drop-shadow(0 0 26px #ff4a4a)'}}>
      <path d="M0,0 L-40,-360 Q-20,-380 10,-360 L30,-20Z" fill="#d8dce4" /><path d="M0,0 L80,-350 Q100,-360 110,-330 L30,10Z" fill="#c4c8d2" />
      <ellipse cx={-50} cy={90} rx={70} ry={50} fill="none" stroke={RED} strokeWidth={26} /><ellipse cx={70} cy={100} rx={70} ry={50} fill="none" stroke={RED} strokeWidth={26} /><circle r={16} fill="#888" strokeWidth={6} /></g>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${940 + (i - 1.5) * 40},${640} l${(i - 1.5) * 20},${70 + i * 10}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
    <g transform="translate(1560 700)" style={{filter: 'drop-shadow(0 0 30px #2affd0)'}}><Caricature id="t21r" R={250} L={RUTH} e="panic" rim="#7affe0" sweat={3} /><Bun x={0} y={0} R={250} /></g>
    <g transform="translate(330 900)" style={{filter: 'drop-shadow(0 0 22px #ffb04a)'}}><Caricature id="t21f" R={190} L={FINN} e="shock" rim="#ffb04a" sweat={2} /></g>
  </svg>
  <TopText parts={[['22%', 'w'], ['GONE', 'box']]} size={180} />
  <Badge />
</AbsoluteFill>;

// 2 – photo-studio backdrop, empty jar under a spotlight
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(#ffd8c0 0%, #ffc2a8 60%, #f4a88a 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <ellipse cx={760} cy={900} rx={700} ry={90} fill="rgba(120,40,20,0.18)" />
    <defs><radialGradient id="spot2" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#fff" stopOpacity={0.75} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={760} cy={480} rx={560} ry={460} fill="url(#spot2)" />
    <g transform="translate(250 120)" stroke={INK} strokeWidth={6}><rect x={-90} y={-60} width={180} height={120} rx={10} fill="#2a2a30" /><rect x={-70} y={-44} width={140} height={88} rx={8} fill="#fffbe8" /><line x1={0} y1={60} x2={0} y2={300} strokeWidth={10} /></g>
    <g transform="translate(760 420)"><Trusty x={0} y={0} s={1.25} level={0.05} mood="shock" /></g>
    {[0, 1, 2].map((i) => <ellipse key={i} cx={640 + i * 110} cy={850 + (i % 2) * 10} rx={34} ry={11} fill="#e8a81a" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(1580 760)" style={{filter: 'drop-shadow(0 0 0 #fff) drop-shadow(0 0 14px #fff)'}}><Caricature id="t21g" R={230} L={FINN} e="panic" rim="#ffffff" sweat={2} /></g>
  </svg>
  <div style={{position: 'absolute', right: 70, top: 60, width: 760, textAlign: 'right', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 132, lineHeight: 0.95, color: '#1a1216', letterSpacing: -4}}>EMPTY<br />BY <span style={{color: RED}}>2032?</span></div>
  <Badge />
</AbsoluteFill>;

// 3 – wooden desk flat-lay, benefit statement circled in red marker
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#8a5a32'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 18}, (_, i) => <path key={i} d={`M0,${i * 64 + 20} Q960,${i * 64 + (i % 2 ? 40 : 0)} 1920,${i * 64 + 20}`} stroke="#6a4224" strokeWidth={4} fill="none" opacity={0.5} />)}
    <g transform="translate(1180 520) rotate(-5)" stroke={INK} strokeWidth={5}>
      <rect x={-460} y={-420} width={920} height={860} fill="#fdfcf6" style={{filter: 'drop-shadow(12px 16px 0 rgba(0,0,0,0.25))'}} />
      <text x={-410} y={-340} fontFamily="Georgia, serif" fontWeight={900} fontSize={46} fill={INK} stroke="none">Your Benefit Statement</text>
      <line x1={-410} y1={-310} x2={410} y2={-310} strokeWidth={4} />
      {Array.from({length: 4}, (_, i) => <rect key={i} x={-410} y={-270 + i * 40} width={i % 2 ? 560 : 760} height={14} fill="#c8c4b8" stroke="none" />)}
      <text x={-410} y={-40} fontFamily="Georgia, serif" fontSize={40} fill={INK} stroke="none">Monthly benefit today:</text><text x={410} y={-40} textAnchor="end" fontFamily="Anton, Impact" fontSize={80} fill={INK} stroke="none">$2,000</text>
      <text x={-410} y={110} fontFamily="Georgia, serif" fontSize={40} fill={INK} stroke="none">If the fund runs dry (≈78%):</text><text x={410} y={130} textAnchor="end" fontFamily="Anton, Impact" fontSize={110} fill={RED} stroke="none">$1,560</text>
      <ellipse cx={270} cy={95} rx={220} ry={95} fill="none" stroke={RED} strokeWidth={12} transform="rotate(-6 270 95)" />
      {Array.from({length: 4}, (_, i) => <rect key={i} x={-410} y={230 + i * 40} width={i % 2 ? 480 : 700} height={14} fill="#c8c4b8" stroke="none" />)}</g>
    <circle cx={1600} cy={880} r={110} fill="none" stroke="#6a3a1a" strokeWidth={16} opacity={0.35} />
    <g transform="translate(1760 230) rotate(12) scale(0.8)" stroke={INK} strokeWidth={6}><rect x={-120} y={-170} width={240} height={340} rx={20} fill="#3a3a44" /><rect x={-95} y={-145} width={190} height={70} rx={8} fill="#b8d8a8" /><text x={80} y={-95} textAnchor="end" fontFamily="Anton, Impact" fontSize={44} fill={INK} stroke="none">−440</text>{Array.from({length: 12}, (_, i) => <rect key={i} x={-95 + (i % 3) * 66} y={-50 + Math.floor(i / 3) * 52} width={56} height={40} rx={6} fill="#5a5a66" strokeWidth={3} />)}</g>
    <g transform="translate(560 170) rotate(-8)" stroke={INK} strokeWidth={5}><rect x={-300} y={-110} width={600} height={220} fill="#ffe94a" style={{filter: 'drop-shadow(6px 8px 0 rgba(0,0,0,0.25))'}} /><text y={36} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={78} fill={INK} stroke="none">YOUR CHECK?</text></g>
    <g transform="translate(360 860)" style={{filter: 'drop-shadow(0 0 0 #fff) drop-shadow(0 0 16px #ffe9a0)'}}><Caricature id="t21h" R={220} L={FINN} e="shock" rim="#ffe9a0" sweat={1} /></g>
  </svg>
  <Badge />
</AbsoluteFill>;
