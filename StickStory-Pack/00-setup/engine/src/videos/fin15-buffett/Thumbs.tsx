// fin15 thumbnails – 3 DIFFERENT layouts (variety rule). RESPECTFUL: Buffett as a friendly, smiling cartoon (public figure; no mocking,
// no fake emotions about his death). Our fictional cast carries the drama (Tyler's shock).
// 1 PaperBillions top text "WHO GETS IT?" – friendly Buffett next to a glowing $160B vault, three keys, shocked Tyler, dark blue/gold glow.
// 2 Bright parchment poster: giant "LAST WILL" scroll stamped "99.5% → CHARITY", Finn pointing, warm daylight.
// 3 Big-number split poster: "$160,000,000,000" across the top, left "KIDS <1%" vs right "WORLD 99%" with a globe, navy/green.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a', G = '#2fd07a';
const WB: CaricLook = {hair: '#e6e6ee', hairHi: '#ffffff', skin: ['#ffe2cc', '#f0c09c', '#c98e6a'], jacket: '#24304a', jacketHi: '#5a6a8a', shirt: '#f4f4f8', glasses: true, style: 'swept', age: 1};
const TY: CaricLook = {hair: '#6b4a2a', hairHi: '#a87a4a', skin: ['#ffd9b0', '#efb888', '#c4804f'], jacket: '#2f7a4a', jacketHi: '#6ac88a', shirt: '#f4ead0', glasses: false, style: 'neat', age: 0};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#2a3a6a', jacketHi: '#5a72b8', shirt: '#f4f4f8', glasses: false, style: 'spiky', age: 0};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Vault: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={12}>
  <rect x={-280} y={-280} width={560} height={560} rx={36} fill="#3a4258" style={{filter: `drop-shadow(0 0 50px ${GOLD})`}} /><circle r={210} fill="#4a5470" /><circle r={165} fill="#20263a" />
  <text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={130} fill={GOLD} stroke="none" style={{filter: `drop-shadow(0 0 24px ${GOLD})`}}>$160B</text></g>;
const Key: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={7}><circle r={46} fill={GOLD} /><circle r={18} fill="#3a2a08" /><rect x={40} y={-14} width={150} height={28} fill={GOLD} /><rect x={150} y={14} width={22} height={34} fill={GOLD} /><rect x={110} y={14} width={22} height={24} fill={GOLD} /></g>;

// 1 – PaperBillions top text
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 55%, #1a3a6a 0%, #06101e 65%, #02060c 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={random('b' + i) * 1920} cy={420 + random('by' + i) * 700} r={150 + random('br' + i) * 220} fill="#ffcf3a" opacity={0.1} style={{filter: 'blur(55px)'}} />)}
    <Vault x={1380} y={600} s={0.95} />
    {[[1180, 920, -30], [1420, 960, 10], [1640, 900, 40]].map(([x, y, r], i) => <Key key={i} x={x} y={y} r={r} />)}
    <g transform="translate(720 560)"><Caricature id="wb1" R={250} L={WB} e="warm" rim="#ffe08a" sweat={0} /></g>
    <g transform="translate(270 880) scale(0.85)" style={{filter: 'drop-shadow(0 0 22px #47d7ff)'}}><Caricature id="ty1" R={150} L={TY} e="shock" rim="#47d7ff" sweat={2} /></g>
  </svg>
  <TopText parts={[['WHO GETS', 'w'], ['IT?', 'box']]} size={170} />
  <Badge />
</AbsoluteFill>;

// 2 – bright parchment poster: the will
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(#ffe8b8 0%, #fff6e0 55%, #f4dcae 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 16}, (_, i) => <path key={i} d={`M960,540 L${960 + Math.cos(i * 0.39) * 1400},${540 + Math.sin(i * 0.39) * 1400}`} stroke="#ffd27a" strokeWidth={60} opacity={0.25} />)}
    <g transform="translate(1150 540) rotate(-4)" stroke={INK} strokeWidth={12}><rect x={-330} y={-420} width={660} height={840} rx={14} fill="#f6e8c4" /><rect x={-370} y={-460} width={740} height={80} rx={40} fill="#e2cc98" /><rect x={-370} y={380} width={740} height={80} rx={40} fill="#e2cc98" />
      <text y={-290} textAnchor="middle" fontFamily="Kalam, cursive" fontWeight={700} fontSize={110} fill="#5a3a1a" stroke="none">Last Will</text>
      {Array.from({length: 6}, (_, i) => <line key={i} x1={-260} y1={-190 + i * 50} x2={i === 5 ? 60 : 260} y2={-190 + i * 50} stroke="#b89a6a" strokeWidth={10} />)}
      <g transform="translate(0 210) rotate(-10)"><rect x={-300} y={-90} width={600} height={180} rx={16} fill="none" stroke={RED} strokeWidth={16} /><text y={-10} textAnchor="middle" fontFamily="Anton, Impact" fontSize={96} fill={RED} stroke="none">99.5%</text><text y={66} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill={RED} stroke="none">→ CHARITY</text></g>
      <circle cx={240} cy={330} r={60} fill="#c0283a" /></g>
    <g transform="translate(360 820)" style={{filter: 'drop-shadow(0 0 20px #ff9a3a)'}}><Caricature id="f2" R={190} L={FINN} e="shock" rim="#ff9a3a" sweat={1} /></g>
    <text x={1690} y={160} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={INK} transform="rotate(8 1690 160)">$160B</text>
  </svg>
  <Badge />
</AbsoluteFill>;

// 3 – big-number split poster
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#000'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={960} height={1080} fill="#14182e" /><rect x={960} width={960} height={1080} fill="#0a3a24" />
    <circle cx={1440} cy={620} r={360} fill={G} opacity={0.22} style={{filter: 'blur(80px)'}} />
    <text x={960} y={190} textAnchor="middle" fontFamily="Anton, Impact" fontSize={170} fill={GOLD} stroke={INK} strokeWidth={14} paintOrder="stroke">$160,000,000,000</text>
    <g transform="translate(480 640)">{[-120, 0, 120].map((x, i) => <g key={i} transform={`translate(${x} 0)`} stroke={INK} strokeWidth={6}><circle cy={-60} r={50} fill="#c9b89a" /><rect x={-48} y={-10} width={96} height={140} rx={30} fill="#5a6a8a" /></g>)}
      <text y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">KIDS <tspan fill={RED}>{'<'}1%</tspan></text></g>
    <g transform="translate(1440 600)"><circle r={200} fill="#2a7ab8" stroke={INK} strokeWidth={10} /><path d="M-130,-100 Q-50,-160 0,-100 Q40,-40 -40,0 Q-110,30 -140,-30Z M40,30 Q130,-30 170,40 Q130,130 60,110Z" fill="#4ab45a" stroke={INK} strokeWidth={6} />
      <text y={300} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">WORLD <tspan fill={G}>99%</tspan></text></g>
    <rect x={952} y={240} width={16} height={840} fill="#fff" />
    <g transform="translate(960 860) scale(0.8)" style={{filter: 'drop-shadow(0 0 22px #fff)'}}><Caricature id="wb3" R={170} L={WB} e="warm" rim="#ffffff" sweat={0} /></g>
  </svg>
  <Badge />
</AbsoluteFill>;
