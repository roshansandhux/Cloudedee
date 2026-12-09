// fin22 thumbnails – 3 DIFFERENT layouts (variety rule), metaphors never used before (no pizza – fin20 used it):
// 1 PaperBillions dark emerald glow: top text "WHO TOOK IT?", a giant dollar bill stretched and torn by 5 grabbing hands (SS, HEALTH, INTEREST, DEFENSE, ALL ELSE), Tyler caricature panicking (right), Finn shocked (left).
// 2 Bright yellow backdrop: a long shop receipt "YOUR $1.00" itemised by where it went, INTEREST .14 circled in red marker, "YOUR $1 RECEIPT" in black condensed type, Finn pointing (right).
// 3 Comic-book halftone panel: a dollar going into a paper shredder labelled INTEREST, shreds flying, "POW"-style burst "14¢ FOR NOTHING?", Grandma Ruth smug + Finn shocked.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a', GREEN = '#3e7a4a';
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#3f6a3a', jacketHi: '#7ab06a', shirt: '#f4f1e6', glasses: false, style: 'spiky', age: 0};
const TYLER: CaricLook = {hair: '#6b4a2a', hairHi: '#a87a4a', skin: ['#ffd9b0', '#efb888', '#c4804f'], jacket: '#c8542a', jacketHi: '#ff9a6a', shirt: '#ffe8d8', glasses: false, style: 'swept', age: 0};
const RUTH: CaricLook = {hair: '#e8e8ee', hairHi: '#ffffff', skin: ['#ffe2c8', '#f0c29c', '#c9946a'], jacket: '#7a86d8', jacketHi: '#b0b8ff', shirt: '#f4f4ff', glasses: true, style: 'neat', age: 1};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Bun: React.FC<{x: number; y: number; R: number}> = ({x, y, R}) => <g transform={`translate(${x} ${y})`}><circle cy={-R * 1.02} r={R * 0.34} fill="#f0f0f4" stroke={INK} strokeWidth={R * 0.035} /></g>;
/** a plain one-dollar bill (no portrait – fictional art) */
const Bill: React.FC<{x: number; y: number; s?: number; r?: number; w?: number}> = ({x, y, s = 1, r = 0, w = 640}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={7}>
  <rect x={-w / 2} y={-140} width={w} height={280} rx={12} fill="#cfe6c0" /><rect x={-w / 2 + 18} y={-122} width={w - 36} height={244} rx={8} fill="none" stroke={GREEN} strokeWidth={7} />
  {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <text key={a + '' + b} x={a * (w / 2 - 56)} y={b * 84 + 22} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={GREEN} stroke="none">1</text>)}
  <ellipse rx={130} ry={96} fill="#e4f2da" stroke={GREEN} strokeWidth={6} /><text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={GREEN} stroke="none">$1</text></g>;
const Hand: React.FC<{x: number; y: number; r: number; label: string; c: string}> = ({x, y, r, label, c}) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
  <rect x={-60} y={40} width={120} height={300} rx={20} fill={c} /><path d="M-62,60 Q-80,-20 -50,-60 L-40,-90 Q-30,-110 -18,-90 L-14,-60 L-6,-110 Q4,-130 16,-110 L18,-60 L30,-100 Q42,-118 52,-96 L50,-40 Q78,-50 76,-20 Q70,30 62,60Z" fill="#f2c08f" />
  <text x={0} y={210} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={label.length > 7 ? 26 : 32} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke" transform={`rotate(${r < 0 ? 90 : -90} 0 190)`}>{label}</text></g>;

// 1 – dark emerald, five hands tearing one dollar
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 58%, #1a6a3a 0%, #072414 55%, #020a05 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={random('g' + i) * 1920} cy={300 + random('h' + i) * 800} r={160 + random('k' + i) * 220} fill="#5aff8a" opacity={0.07} style={{filter: 'blur(60px)'}} />)}
    <Bill x={960} y={540} s={1.05} r={-4} />
    {([[640, 560, 90, 'SOCIAL SEC', GOLD], [720, 740, 45, 'HEALTH', '#47d7ff'], [960, 760, 0, 'INTEREST', RED], [1200, 740, -45, 'DEFENSE', '#8aa04a'], [1290, 520, -90, 'ALL ELSE', '#9b6bff']] as [number, number, number, string, string][]).map(([x, y, r, l, c]) => <g key={l} transform={`translate(${x} ${y}) scale(0.8)`}><Hand x={0} y={0} r={r} label={l} c={c} /></g>)}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${720 + i * 120},${440 + (i % 2) * 20} l${(i % 2 ? 1 : -1) * 18},40 l${(i % 2 ? -1 : 1) * 18},40 l${(i % 2 ? 1 : -1) * 14},40`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.85} />)}
    <g transform="translate(1660 780)" style={{filter: 'drop-shadow(0 0 30px #5aff8a)'}}><Caricature id="t22t" R={240} L={TYLER} e="panic" rim="#9affb8" sweat={3} /></g>
    <g transform="translate(330 930)" style={{filter: 'drop-shadow(0 0 22px #ffb04a)'}}><Caricature id="t22f" R={190} L={FINN} e="shock" rim="#ffb04a" sweat={2} /></g>
  </svg>
  <TopText parts={[['WHO', 'w'], ['TOOK', 'w'], ['IT?', 'box']]} size={170} />
  <Badge />
</AbsoluteFill>;

// 2 – bright yellow backdrop, itemised receipt for one dollar
const ITEMS: [string, string][] = [['SOCIAL SECURITY', '.23'], ['MEDICARE', '.14'], ['MEDICAID', '.10'], ['INTEREST', '.14'], ['DEFENSE', '.13'], ['EVERYTHING ELSE', '.26']];
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 45%, #fff27a 0%, #ffd21a 60%, #f0a800 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <g transform="translate(700 560) rotate(-6)">
      <path d={`M-300,-520 L300,-520 L300,500 ${Array.from({length: 12}, (_, i) => `L${300 - (i + 0.5) * 50},${i % 2 ? 500 : 530} L${300 - (i + 1) * 50},500`).join(' ')} Z`} fill="#fffef8" stroke={INK} strokeWidth={6} style={{filter: 'drop-shadow(16px 20px 0 rgba(120,70,0,0.35))'}} />
      <text y={-440} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={900} fontSize={54} fill={INK}>U.S. GOV · RECEIPT</text>
      <text y={-385} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={700} fontSize={32} fill={INK}>YOUR $1.00 · FY2026</text>
      <line x1={-260} y1={-350} x2={260} y2={-350} stroke={INK} strokeWidth={4} strokeDasharray="14 10" />
      {ITEMS.map(([a, b], i) => <g key={a}><text x={-260} y={-280 + i * 82} fontFamily="Courier New, monospace" fontWeight={900} fontSize={40} fill={INK}>{a}</text><text x={260} y={-280 + i * 82} textAnchor="end" fontFamily="Courier New, monospace" fontWeight={900} fontSize={44} fill={i === 3 ? RED : INK}>{b}</text></g>)}
      <ellipse cx={0} cy={-46} rx={300} ry={58} fill="none" stroke={RED} strokeWidth={11} transform="rotate(-3 0 -46)" />
      <line x1={-260} y1={230} x2={260} y2={230} stroke={INK} strokeWidth={4} strokeDasharray="14 10" />
      <text x={-260} y={300} fontFamily="Courier New, monospace" fontWeight={900} fontSize={46} fill={INK}>TOTAL</text><text x={260} y={300} textAnchor="end" fontFamily="Courier New, monospace" fontWeight={900} fontSize={50} fill={INK}>$1.00</text>
      <text x={-260} y={370} fontFamily="Courier New, monospace" fontWeight={900} fontSize={38} fill={RED}>BORROWED</text><text x={260} y={370} textAnchor="end" fontFamily="Courier New, monospace" fontWeight={900} fontSize={42} fill={RED}>.27</text></g>
    <g transform="translate(1240 500) rotate(-4)"><path d="M-170,0 L120,0" stroke={RED} strokeWidth={22} strokeLinecap="round" /><path d="M-190,0 L-130,-40 L-130,40Z" fill={RED} /></g>
    <g transform="translate(1600 800)" style={{filter: 'drop-shadow(0 0 0 #fff) drop-shadow(0 0 14px #fff)'}}><Caricature id="t22g" R={240} L={FINN} e="shock" rim="#ffffff" sweat={2} /></g>
  </svg>
  <div style={{position: 'absolute', right: 60, top: 50, width: 820, textAlign: 'right', fontFamily: 'Anton, Impact, sans-serif', fontSize: 170, lineHeight: 0.92, color: INK, letterSpacing: 1}}>YOUR $1<br /><span style={{color: RED}}>RECEIPT</span></div>
  <Badge />
</AbsoluteFill>;

// 3 – comic-book halftone panel, a dollar fed into the INTEREST shredder
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#1fb8e8'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><pattern id="dots22" width={28} height={28} patternUnits="userSpaceOnUse"><circle cx={14} cy={14} r={6} fill="#0a7aa8" /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#dots22)" opacity={0.55} />
    {Array.from({length: 18}, (_, i) => { const a = i / 18 * Math.PI * 2; return <path key={i} d={`M960,560 L${960 + Math.cos(a) * 1400},${560 + Math.sin(a) * 1400} L${960 + Math.cos(a + 0.12) * 1400},${560 + Math.sin(a + 0.12) * 1400}Z`} fill="#fff" opacity={0.18} />; })}
    <rect x={14} y={14} width={1892} height={1052} fill="none" stroke={INK} strokeWidth={18} />
    <g transform="translate(960 560)" stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <rect x={-300} y={-40} width={600} height={360} rx={26} fill="#3a3a48" /><rect x={-330} y={-90} width={660} height={90} rx={20} fill="#5a5a6a" /><rect x={-230} y={-60} width={460} height={26} rx={8} fill={INK} />
      <rect x={-200} y={60} width={400} height={110} rx={14} fill={RED} /><text y={142} textAnchor="middle" fontFamily="Anton, Impact" fontSize={92} fill="#fff" stroke="none">INTEREST</text>
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-200 + i * 46} y={320} width={26} height={120 + (i % 3) * 50} fill="#cfe6c0" strokeWidth={5} transform={`rotate(${(i - 4) * 4} ${-187 + i * 46} 320)`} />)}</g>
    <Bill x={960} y={330} s={0.72} r={-6} w={600} />
    {[[700, 860], [1240, 880], [640, 760], [1300, 760]].map(([x, y], i) => <rect key={i} x={x} y={y} width={22} height={90} fill="#cfe6c0" stroke={INK} strokeWidth={5} transform={`rotate(${i * 37 - 50} ${x} ${y})`} />)}
    <g transform="translate(1590 790)" style={{filter: 'drop-shadow(0 0 0 #fff) drop-shadow(0 0 12px #fff)'}}><Caricature id="t22r" R={230} L={RUTH} e="smug" rim="#ffffff" /><Bun x={0} y={0} R={230} /></g>
    <g transform="translate(420 900)" style={{filter: 'drop-shadow(0 0 0 #fff) drop-shadow(0 0 12px #fff)'}}><Caricature id="t22s" R={200} L={FINN} e="panic" rim="#ffffff" sweat={3} /></g>
    <g transform="translate(960 120) rotate(-3)"><path d={Array.from({length: 24}, (_, i) => { const a = i / 24 * Math.PI * 2; const r = i % 2 ? 190 : 250; return `${i ? 'L' : 'M'}${Math.cos(a) * r * 2.6},${Math.sin(a) * r * 0.42}`; }).join(' ') + 'Z'} fill={GOLD} stroke={INK} strokeWidth={10} />
      <text y={34} textAnchor="middle" fontFamily="Anton, Impact" fontSize={104} fill={INK}>14¢ FOR <tspan fill={RED}>NOTHING?</tspan></text></g>
  </svg>
  <Badge />
</AbsoluteFill>;
