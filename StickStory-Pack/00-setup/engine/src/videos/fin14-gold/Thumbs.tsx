// fin14 thumbnails – 3 DIFFERENT layouts (variety rule), fictional characters only, NO crash arrows (used before):
// 1 PaperBillions top text "GOLD MELTDOWN": sweaty investor hugging a MELTING gold bar that drips through his fingers, dark amber glow.
// 2 Big-number poster, bright daylight: gold bar riding a roller-coaster cart over the top, screaming rider, "$5,600 → $3,500" at the bottom.
// 3 Notebook / marker-on-paper: gold bar wearing a life ring sinking like an anchor, marker "SAFE?!" + "−37%", Finn pointing.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook, CHand} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a';
const INV: CaricLook = {hair: '#6b4a2a', hairHi: '#a87a4a', skin: ['#ffd9b0', '#efb888', '#c4804f'], jacket: '#1fa59a', jacketHi: '#6fe0d4', shirt: '#f4ead0', glasses: false, style: 'neat', age: 0};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#22222c', jacketHi: '#5a5a6a', shirt: GOLD, glasses: false, style: 'spiky', age: 0};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Bar: React.FC<{x: number; y: number; s?: number; r?: number; melt?: boolean}> = ({x, y, s = 1, r = 0, melt}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={10} strokeLinejoin="round">
  <defs><linearGradient id="tgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0a0" /><stop offset="0.5" stopColor="#f2b92a" /><stop offset="1" stopColor="#a8700a" /></linearGradient></defs>
  <path d={melt ? 'M-260,120 Q-240,200 -200,150 Q-170,260 -130,160 Q-80,300 -30,170 Q20,240 60,160 Q110,280 150,150 Q200,220 260,120 L190,-130 L-190,-130Z' : 'M-260,130 L-190,-130 L190,-130 L260,130Z'} fill="url(#tgb)" style={{filter: `drop-shadow(0 0 40px ${GOLD})`}} />
  <path d="M-190,-130 L190,-130 L165,-90 L-165,-90Z" fill="#fff0a0" strokeWidth={6} /><path d="M-150,-110 L60,-110" stroke="#fff" strokeWidth={10} opacity={0.7} strokeLinecap="round" />
  <text y={50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#a8700a" stroke="none">999.9</text></g>;

// 1 – PaperBillions top text, melting gold bar
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 60%, #6a4406 0%, #1a0e02 65%, #060300 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 16}, (_, i) => <circle key={i} cx={random('m' + i) * 1920} cy={420 + random('my' + i) * 700} r={150 + random('mr' + i) * 240} fill="#ffb020" opacity={0.14} style={{filter: 'blur(55px)'}} />)}
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${880 + i * 70},${930 + (i % 2) * 20} q10,${60 + i * 8} 0,${110 + i * 10}`} stroke={GOLD} strokeWidth={22} strokeLinecap="round" fill="none" style={{filter: `drop-shadow(0 0 14px ${GOLD})`}} />)}
    <g transform="translate(1080 480)"><Caricature id="m1" R={250} L={INV} e="panic" rim={GOLD} sweat={3} /></g>
    <Bar x={1080} y={840} s={0.95} melt />
    <CHand x={820} y={830} s={1.3} r={-40} skin="#efb888" /><CHand x={1340} y={830} s={1.3} r={40} skin="#efb888" />
    <g transform="translate(1720 880) scale(0.75)" style={{filter: 'drop-shadow(0 0 22px #47d7ff)'}}><Caricature id="mf1" R={130} L={FINN} e="shock" rim="#47d7ff" sweat={1} /></g>
  </svg>
  <TopText parts={[['GOLD', 'w'], ['MELTDOWN', 'box']]} size={170} />
  <Badge />
</AbsoluteFill>;

// 2 – bright daylight roller coaster, big-number poster at the bottom
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(#5ab4ff 0%, #bfe6ff 60%, #e8f6ff 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {[[300, 160], [1500, 120], [900, 90]].map(([x, y], i) => <g key={i} opacity={0.9}><ellipse cx={x} cy={y} rx={140} ry={44} fill="#fff" /><ellipse cx={x + 70} cy={y - 26} rx={80} ry={40} fill="#fff" /></g>)}
    <path d="M-50,900 L250,700 L560,380 Q700,250 820,380 L1300,980" fill="none" stroke="#c9302c" strokeWidth={34} strokeLinejoin="round" />
    <path d="M-50,900 L250,700 L560,380 Q700,250 820,380 L1300,980" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="30 24" />
    {[150, 400, 640, 900, 1150].map((x) => <line key={x} x1={x} y1={x < 700 ? 900 - (x - 150) * 0.9 : 380 + (x - 820) * 1.25} x2={x} y2={1100} stroke="#8a2a20" strokeWidth={14} />)}
    <g transform="translate(860 420) rotate(38)"><rect x={-200} y={-40} width={400} height={130} rx={20} fill="#2a3a6a" stroke={INK} strokeWidth={9} /><Bar x={0} y={-60} s={0.6} /></g>
    <g transform="translate(1340 470)"><Caricature id="m2" R={230} L={INV} e="shock" rim="#ffffff" sweat={2} /></g>
    <g transform="translate(250 820)" style={{filter: 'drop-shadow(0 0 18px #ffffff)'}}><Caricature id="mf2" R={140} L={FINN} e="shock" rim="#ffffff" sweat={1} /></g>
    <text x={1000} y={1035} textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill={GOLD} stroke={INK} strokeWidth={14} paintOrder="stroke">$5,600 <tspan fill="#fff">→</tspan> <tspan fill={RED}>$3,500</tspan></text>
  </svg>
  <Badge />
</AbsoluteFill>;

// 3 – notebook / marker on paper: the "safe" gold bar sinking like an anchor
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#fbf7ea'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 20}, (_, i) => <line key={i} x1={0} y1={60 + i * 54} x2={1920} y2={60 + i * 54} stroke="#a8c8f0" strokeWidth={3} />)}
    <line x1={150} y1={0} x2={150} y2={1080} stroke="#f0a0a0" strokeWidth={4} />
    <path d="M700,560 Q1000,520 1300,580 L1300,1080 L700,1080Z" fill="#7ac8ff" opacity={0.55} />
    <path d="M700,560 Q800,540 900,560 T1100,560 T1300,570" fill="none" stroke="#2a6ab8" strokeWidth={8} />
    <Bar x={1000} y={720} s={0.95} r={-14} />
    <g transform="translate(1000 560)" stroke={INK} strokeWidth={8}><circle r={110} fill="none" stroke="#e8262e" strokeWidth={44} /><circle r={110} fill="none" stroke="#fff" strokeWidth={44} strokeDasharray="86 86" /></g>
    {[[880, 640], [1130, 610], [1040, 500]].map(([x, y], i) => <circle key={i} cx={x} cy={y - i * 30} r={16 + i * 4} fill="none" stroke="#2a6ab8" strokeWidth={5} />)}
    <text x={1060} y={300} textAnchor="middle" fontFamily="Kalam, cursive" fontWeight={700} fontSize={260} fill={RED} transform="rotate(-6 1060 300)">SAFE?!</text>
    <text x={1620} y={720} textAnchor="middle" fontFamily="Kalam, cursive" fontWeight={700} fontSize={150} fill="#1a3a8a" transform="rotate(8 1620 720)">−37%</text>
    <path d="M1500,780 Q1620,820 1740,760" fill="none" stroke="#1a3a8a" strokeWidth={10} strokeLinecap="round" />
    <g transform="translate(380 760)"><Caricature id="mf3" R={200} L={FINN} e="shock" rim="#ffcf3a" sweat={2} /></g>
  </svg>
  <Badge />
</AbsoluteFill>;
