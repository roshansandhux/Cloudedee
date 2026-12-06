// fin20 thumbnails – 3 DIFFERENT layouts (variety rule), metaphors never used before:
// 1 PaperBillions dark ochre: top text "NEW KING", a bank building wearing the crown while a sad iron-ore rock tumbles off a throne; Finn shocked (left).
// 2 Retro outback sunburst poster: giant "12 YEARS" number, cracked hourglass full of red dirt, Finn panicking (right).
// 3 Top-down pizza on a checkered tablecloth: slices labelled BANKS / ROCKS / REST, "BANKS + ROCKS" sticker, Finn grinning (left).
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';
import {Rocky} from './kit';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a';
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#2f8a4a', jacketHi: '#5fc27a', shirt: '#f4c83a', glasses: false, style: 'spiky', age: 0};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Crown: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 30px ${GOLD})`}}>
  <path d="M-150,60 L-170,-90 L-80,-10 L0,-130 L80,-10 L170,-90 L150,60Z" fill={GOLD} /><rect x={-150} y={50} width={300} height={44} rx={8} fill="#e8a81a" />
  {[-90, 0, 90].map((u) => <circle key={u} cx={u} cy={72} r={13} fill={u ? '#47d7ff' : RED} strokeWidth={5} />)}</g>;
const Bank: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={10} strokeLinejoin="round">
  <path d="M-330,-150 L0,-330 L330,-150Z" fill="#f2efe6" /><rect x={-330} y={-150} width={660} height={40} fill="#e2ddd0" />
  {[-260, -130, 0, 130, 260].map((u) => <rect key={u} x={u - 32} y={-110} width={64} height={330} fill="#fbf8f0" />)}
  <rect x={-370} y={220} width={740} height={50} fill="#d8d2c4" /><text y={-185} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill={INK} stroke="none">BANK</text>
  <g strokeWidth={8}><circle cx={-110} cy={-230} r={20} fill="#fff" /><circle cx={110} cy={-230} r={20} fill="#fff" /><circle cx={-104} cy={-226} r={9} fill={INK} /><circle cx={104} cy={-226} r={9} fill={INK} /></g></g>;

// 1 – dark ochre throne swap
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 55%, #7a3a12 0%, #2a1206 55%, #0a0402 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={random('k' + i) * 1920} cy={300 + random('l' + i) * 800} r={160 + random('m' + i) * 220} fill="#ff8a2a" opacity={0.09} style={{filter: 'blur(60px)'}} />)}
    <g transform="translate(1240 700)" stroke={INK} strokeWidth={10}><rect x={-260} y={-260} width={520} height={520} rx={30} fill="#6a1a2a" /><rect x={-300} y={140} width={600} height={260} rx={20} fill="#8a2a3a" /><rect x={-330} y={380} width={660} height={60} fill="#e8a81a" /></g>
    <Bank x={1240} y={720} s={0.9} />
    <Crown x={1240} y={360} s={0.9} r={6} />
    <g transform="translate(1660 520) rotate(28)"><Rocky x={0} y={0} s={0.75} mood="shock" /></g>
    {[0, 1, 2].map((i) => <path key={i} d={`M${1560 + i * 50},${420 - i * 20} q40,-60 90,-40`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />)}
    <g transform="translate(360 880)" style={{filter: 'drop-shadow(0 0 24px #ffb04a)'}}><Caricature id="t20a" R={210} L={FINN} e="shock" rim="#ffb04a" sweat={2} /></g>
  </svg>
  <TopText parts={[['NEW', 'w'], ['KING', 'box']]} size={180} />
  <Badge />
</AbsoluteFill>;

// 2 – retro outback poster, giant number
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: '#f6a23a'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 20}, (_, i) => { const a = (i / 20) * Math.PI * 2; return <path key={i} d={`M700,1080 L${700 + Math.cos(a) * 2400},${1080 + Math.sin(a) * 2400} L${700 + Math.cos(a + 0.16) * 2400},${1080 + Math.sin(a + 0.16) * 2400}Z`} fill="#ffd36a" opacity={0.55} />; })}
    <circle cx={700} cy={1080} r={300} fill="#ff6a2a" /><path d="M0,900 Q300,860 600,890 T1200,880 T1920,900 L1920,1080 L0,1080Z" fill="#b2421a" />
    <text x={80} y={430} fontFamily="Anton, Impact" fontSize={420} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke" letterSpacing={-6}>12</text>
    <text x={90} y={640} fontFamily="Anton, Impact" fontSize={230} fill={RED} stroke={INK} strokeWidth={12} paintOrder="stroke">YEARS</text>
    <g transform="translate(980 520) rotate(-8)" stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <rect x={-170} y={-290} width={340} height={40} rx={10} fill="#8a5a2a" /><rect x={-170} y={250} width={340} height={40} rx={10} fill="#8a5a2a" />
      <path d="M-130,-250 Q-130,-40 -18,0 Q-130,40 -130,250 L130,250 Q130,40 18,0 Q130,-40 130,-250Z" fill="rgba(220,240,255,0.55)" />
      <path d="M-80,-120 Q0,-60 80,-120 Q60,-30 0,-8 Q-60,-30 -80,-120Z M-118,240 Q0,110 118,240Z" fill="#c8501e" />
      <path d="M40,-200 L70,-150 L50,-120 L90,-80" fill="none" stroke="#fff" strokeWidth={8} /></g>
    <g transform="translate(1530 760)" style={{filter: 'drop-shadow(0 0 20px #fff4c0)'}}><Caricature id="t20b" R={240} L={FINN} e="panic" rim="#fff4c0" sweat={3} /></g>
    <rect x={12} y={12} width={1896} height={1056} fill="none" stroke={INK} strokeWidth={16} />
  </svg>
  <Badge />
</AbsoluteFill>;

// 3 – top-down pizza on a checkered tablecloth
export const Thumb3: React.FC = () => {
  const cx = 1250, cy = 600, R = 400;
  const sl = (a0: number, a1: number) => `M${cx},${cy} L${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R},${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}Z`;
  const A = (p: number) => -Math.PI / 2 + p * Math.PI * 2;
  const lab = (p: number, t: string, c: string) => <text x={cx + Math.cos(A(p)) * R * 0.55} y={cy + Math.sin(A(p)) * R * 0.55 + 24} textAnchor="middle" fontFamily="Anton, Impact" fontSize={78} fill={c} stroke={INK} strokeWidth={8} paintOrder="stroke">{t}</text>;
  return <AbsoluteFill style={{background: '#fff'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: 13 * 8}, (_, i) => ((i % 13) + Math.floor(i / 13)) % 2 ? null : <rect key={i} x={(i % 13) * 150} y={Math.floor(i / 13) * 150} width={150} height={150} fill="#d8353a" />)}
      <circle cx={cx + 16} cy={cy + 22} r={R + 40} fill="rgba(0,0,0,0.3)" /><circle cx={cx} cy={cy} r={R + 40} fill="#e8b866" stroke={INK} strokeWidth={10} />
      <path d={sl(A(0), A(0.33))} fill="#3a7ad8" stroke={INK} strokeWidth={10} />
      <path d={sl(A(0.33), A(0.58))} fill="#9a6a3a" stroke={INK} strokeWidth={10} />
      <path d={sl(A(0.58), A(1))} fill="#f4d06a" stroke={INK} strokeWidth={10} />
      {Array.from({length: 14}, (_, i) => <circle key={i} cx={cx + Math.cos(i * 2.4) * (120 + (i % 3) * 90)} cy={cy + Math.sin(i * 2.4) * (120 + (i % 3) * 90)} r={22} fill="#c8302a" stroke={INK} strokeWidth={4} opacity={0.55} />)}
      {lab(0.165, 'BANKS', '#fff')}{lab(0.455, 'ROCKS', '#ffd36a')}{lab(0.79, 'REST', '#fff')}
      <g transform="translate(1330 160) rotate(6)"><rect x={-330} y={-80} width={660} height={150} rx={18} fill={RED} stroke={INK} strokeWidth={10} /><text y={36} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#fff">60% OF IT?!</text></g>
      <g transform="translate(400 860)" style={{filter: 'drop-shadow(0 0 0 #fff) drop-shadow(0 0 14px #fff)'}}><Caricature id="t20c" R={230} L={FINN} e="grin" rim="#ffffff" sweat={0} /></g>
    </svg>
    <Badge />
  </AbsoluteFill>;
};
