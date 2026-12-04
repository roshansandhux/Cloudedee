// fin18 thumbnails – 3 DIFFERENT layouts (variety rule), new metaphors never used before (witness spotlight + giant microphone,
// comic-panel smuggling box, newspaper front page). The CEO is a cartoon caricature (public figure), shown under questioning – no claims of guilt.
// 1 PaperBillions dark: top text "UNDER OATH", sweating CEO caricature in a spotlight behind a giant microphone, Finn shocked (left).
// 2 Comic panel: halftone yellow, a box labelled "TOASTERS" with AI chips peeking out, tiptoeing over a border line, "SMUGGLED?!" burst, Finn pointing (right).
// 3 Newspaper front page: "THE DAILY CHIP", headline "GRILLED 3 HOURS", grey hearing photo, "−1% ONLY?" stamp, Finn grinning (left).
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a', G = '#2fd07a';
const CEO: CaricLook = {hair: '#8a8a94', hairHi: '#e6e6ee', skin: ['#ffe2c6', '#f0bf94', '#c98a5e'], jacket: '#0e0e12', jacketHi: '#4a4a56', shirt: '#151518', glasses: true, style: 'swept'};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#1f6a6a', jacketHi: '#4aa8a8', shirt: '#f4c83a', glasses: false, style: 'spiky', age: 0};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Chip: React.FC<{x: number; y: number; s?: number; r?: number; face?: boolean}> = ({x, y, s = 1, r = 0, face}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={8}>
  {Array.from({length: 5}, (_, i) => -64 + i * 32).map((p) => <g key={p}><rect x={p - 6} y={-112} width={12} height={20} fill="#d8dbe4" strokeWidth={4} /><rect x={p - 6} y={92} width={12} height={20} fill="#d8dbe4" strokeWidth={4} /></g>)}
  <rect x={-95} y={-95} width={190} height={190} rx={18} fill="#1b1d26" /><rect x={-66} y={-66} width={132} height={132} rx={12} fill={G} style={{filter: `drop-shadow(0 0 18px ${G})`}} />
  {face ? <g><circle cx={-26} cy={-10} r={14} fill="#fff" strokeWidth={5} /><circle cx={26} cy={-10} r={14} fill="#fff" strokeWidth={5} /><circle cx={-22} cy={-8} r={6} fill={INK} stroke="none" /><circle cx={30} cy={-8} r={6} fill={INK} stroke="none" /><path d="M-30,30 Q0,10 30,30" fill="none" strokeWidth={6} /></g> : <text y={16} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={INK} stroke="none">AI</text>}</g>;

// 1 – dark spotlight / giant microphone
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 62% 45%, #3a1a5a 0%, #12081e 60%, #05020a 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><radialGradient id="sp1" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#fff6c8" stopOpacity={0.5} /><stop offset="1" stopColor="#fff6c8" stopOpacity={0} /></radialGradient></defs>
    <path d="M1180,-40 L700,1080 L1700,1080Z" fill="url(#sp1)" />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={random('a' + i) * 1920} cy={300 + random('b' + i) * 800} r={160 + random('c' + i) * 200} fill="#b04aff" opacity={0.08} style={{filter: 'blur(60px)'}} />)}
    <g transform="translate(1200 560)" style={{filter: 'drop-shadow(0 0 40px #c86aff)'}}><Caricature id="t18a" R={290} L={CEO} e="shock" rim="#d08aff" sweat={3} /></g>
    <g transform="translate(1000 1130) rotate(-14)" stroke={INK} strokeWidth={12}><rect x={-26} y={-60} width={52} height={200} fill="#2a2a30" /><rect x={-80} y={-260} width={160} height={230} rx={80} fill="#3a3a44" />{Array.from({length: 6}, (_, i) => <line key={i} x1={-64} y1={-220 + i * 34} x2={64} y2={-220 + i * 34} stroke="#6a6a78" strokeWidth={8} />)}</g>
    <g transform="translate(1210 1040)"><rect x={-420} y={-10} width={840} height={80} rx={8} fill="#6a3e1e" stroke={INK} strokeWidth={8} /></g>
    <g transform="translate(330 900)" style={{filter: 'drop-shadow(0 0 22px #47d7ff)'}}><Caricature id="t18af" R={190} L={FINN} e="shock" rim="#47d7ff" sweat={1} /></g>
  </svg>
  <TopText parts={[['UNDER', 'w'], ['OATH', 'box']]} size={180} />
  <Badge />
</AbsoluteFill>;

// 2 – comic panel smuggling box
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: '#ffd83a'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 26 * 15}, (_, i) => <circle key={i} cx={(i % 26) * 76 + ((Math.floor(i / 26) % 2) * 38)} cy={Math.floor(i / 26) * 76} r={9} fill="#ff9a2a" opacity={0.45} />)}
    {Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2; return <path key={i} d={`M960,600 L${960 + Math.cos(a) * 1600},${600 + Math.sin(a) * 1600} L${960 + Math.cos(a + 0.12) * 1600},${600 + Math.sin(a + 0.12) * 1600}Z`} fill="#fff" opacity={0.22} />; })}
    <line x1={1180} y1={260} x2={1120} y2={1080} stroke={INK} strokeWidth={10} strokeDasharray="40 26" />
    <g transform="translate(1180 190) rotate(8)"><rect x={-130} y={-50} width={260} height={100} rx={10} fill="#fff" stroke={INK} strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill={RED}>BORDER</text><rect x={-10} y={50} width={20} height={150} fill="#8a5a2a" stroke={INK} strokeWidth={6} /></g>
    <g transform="translate(900 700) rotate(-6)" stroke={INK} strokeWidth={12} strokeLinejoin="round">
      <path d="M-120,250 L-150,380 M120,250 L170,370" strokeWidth={22} strokeLinecap="round" fill="none" /><ellipse cx={-160} cy={385} rx={50} ry={22} fill={INK} /><ellipse cx={185} cy={375} rx={50} ry={22} fill={INK} />
      <rect x={-300} y={-220} width={600} height={470} rx={10} fill="#c89a62" /><path d="M-300,-220 L-200,-320 L400,-320 L300,-220Z" fill="#d8aa72" /><path d="M300,-220 L400,-320 L400,150 L300,250Z" fill="#a87a42" />
      <text x={0} y={-40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={INK} stroke="none">TOASTERS</text><text x={0} y={60} textAnchor="middle" fontSize={80} stroke="none">🍞🍞🍞</text>
      <path d="M-160,90 Q-60,40 40,110 Q120,160 200,100 L200,220 L-160,220Z" fill="#1a1210" />
    </g>
    <Chip x={830} y={860} s={0.85} r={-14} face /><Chip x={1020} y={850} s={0.7} r={12} />
    <g transform="translate(560 260) rotate(-10)">{Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; const r = i % 2 ? 170 : 250; return null; })}
      <path d={Array.from({length: 28}, (_, i) => { const a = (i / 28) * Math.PI * 2; const r = i % 2 ? 175 : 260; return `${i ? 'L' : 'M'}${Math.cos(a) * r * 1.5},${Math.sin(a) * r}`; }).join(' ') + 'Z'} fill="#fff" stroke={INK} strokeWidth={12} />
      <text y={45} textAnchor="middle" fontFamily="Anton, Impact" fontSize={118} fill={RED} stroke={INK} strokeWidth={6} paintOrder="stroke">SMUGGLED?!</text></g>
    <g transform="translate(1570 720)"><Caricature id="t18bf" R={230} L={FINN} e="shock" rim="#ffffff" sweat={2} /></g>
    <rect x={10} y={10} width={1900} height={1060} fill="none" stroke={INK} strokeWidth={20} />
  </svg>
  <Badge />
</AbsoluteFill>;

// 3 – newspaper front page
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#4a4a52'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <g transform="rotate(-3 960 540)">
      <rect x={520} y={-40} width={1460} height={1200} fill="#f4efe2" stroke={INK} strokeWidth={8} />
      <text x={1250} y={110} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={110} fill={INK}>The Daily Chip</text>
      <line x1={560} y1={140} x2={1940} y2={140} stroke={INK} strokeWidth={6} /><text x={580} y={176} fontFamily="Georgia, serif" fontSize={30} fill={INK}>DECEMBER 3 · SENATE EDITION</text>
      <text x={1250} y={365} textAnchor="middle" fontFamily="Anton, Impact" fontSize={170} fill={INK}>GRILLED 3 HOURS</text>
      <g transform="translate(560 380)"><rect width={900} height={600} fill="#9a9aa2" stroke={INK} strokeWidth={8} />
        <rect y={330} width={900} height={270} fill="#6a6a72" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={60 + i * 130} cy={120} r={44} fill="#b8b8c0" stroke={INK} strokeWidth={5} />)}<rect y={170} width={900} height={60} fill="#5a5a62" stroke={INK} strokeWidth={5} />
        <g transform="translate(520 360)" style={{filter: 'grayscale(1) contrast(1.1)'}}><Caricature id="t18c" R={190} L={CEO} e="shock" rim="#ffffff" sweat={2} /></g>
        <rect x={250} y={500} width={560} height={100} fill="#4a4a52" stroke={INK} strokeWidth={6} /></g>
      {Array.from({length: 13}, (_, i) => <rect key={i} x={1500} y={400 + i * 44} width={i % 4 === 3 ? 260 : 400} height={16} fill="#8a8478" />)}
      <g transform="translate(1610 560) rotate(12) scale(0.85)"><rect x={-260} y={-90} width={520} height={180} rx={14} fill="rgba(255,255,255,0.7)" stroke={RED} strokeWidth={12} /><text y={45} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={RED}>−1% ONLY?</text></g>
    </g>
    <g transform="translate(320 920)" style={{filter: 'drop-shadow(0 0 24px #ffd27a)'}}><Caricature id="t18cf" R={210} L={FINN} e="grin" rim="#ffd27a" sweat={0} /></g>
  </svg>
  <Badge />
</AbsoluteFill>;
