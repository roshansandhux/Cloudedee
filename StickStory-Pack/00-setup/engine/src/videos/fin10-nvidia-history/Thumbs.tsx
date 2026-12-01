// fin10 thumbnails – "PaperBillions formula" (owner request, 2026-12-01): TOP text only, 2–3 heavy white caps words with ONE red word
// (red text or white on a red box), one giant caricature with an extreme emotion acting out a one-picture metaphor, dark cinematic
// background with a strong colour glow. Drawn in code (series rule), Finn always present (half body), FINNOMICS badge, nothing
// important bottom-right. CEO = cartoon caricature (satire, no claims).
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Character, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';
import {Chip} from '../ai-trillion-day/kit';
import {CEO, CEO_YOUNG, FINN, G, INK} from './kit';

const RED = '#e8262e';
/** top headline: parts = [text, 'w' | 'r' | 'box'] */
export const TopText: React.FC<{parts: [string, 'w' | 'r' | 'box'][]; size?: number}> = ({parts, size = 150}) => <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', whiteSpace: 'nowrap', zIndex: 4}}>
  {parts.map(([t, k], i) => <span key={i} style={{display: 'inline-block', margin: `0 ${size * 0.12}px`, padding: k === 'box' ? `0 ${size * 0.12}px` : 0, background: k === 'box' ? RED : undefined, borderRadius: 8,
    fontFamily: 'Montserrat, Arial Black, sans-serif', fontWeight: 900, fontSize: size, lineHeight: 1.12, letterSpacing: -1, color: k === 'r' ? RED : '#fff',
    WebkitTextStroke: k === 'box' ? undefined : `${size * 0.055}px #000`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.05}px ${size * 0.08}px rgba(0,0,0,0.7)`}}>{t}</span>)}
</div>;
const Badge: React.FC = () => <div style={{position: 'absolute', left: 30, bottom: 26, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 32, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Glow: React.FC<{c: string; x: number; y: number; r: number; o?: number}> = ({c, x, y, r, o = 0.5}) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} style={{filter: `blur(${r * 0.35}px)`}} />;
const Drops: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#bfe8ff" stroke={INK} strokeWidth={4}>{[[0, 0], [70, 50], [-40, 90]].map(([a, b], i) => <path key={i} d={`M${a},${b} q-16,30 0,40 q16,-10 0,-40Z`} />)}</g>;
const Smoke: React.FC<{c: string; seed: string}> = ({c, seed}) => <>{Array.from({length: 14}, (_, i) => <circle key={i} cx={random(seed + i) * 1920} cy={700 + random(seed + 'y' + i) * 500} r={160 + random(seed + 'r' + i) * 220} fill={c} opacity={0.16} style={{filter: 'blur(50px)'}} />)}</>;

// ---------- 1. "HE HAD 30 DAYS" – young CEO sweating, clutching the last glowing chip over a cracked, empty piggy bank ----------
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 60%, #3a0a0c 0%, #0c0203 75%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#ff3b30" seed="a" /><Glow c="#ff3b30" x={1000} y={640} r={420} o={0.35} />
    <g transform="translate(1560 900)" stroke={INK} strokeWidth={10}><ellipse rx={300} ry={210} fill="#ff9ec0" /><circle cx={270} cy={-50} r={90} fill="#ffb3cf" /><path d="M-60,-210 L-20,-60 L-80,40 L-20,200 M120,-190 L80,-40 L150,60" stroke="#5a0a1a" strokeWidth={12} fill="none" />
      <text x={-40} y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={110} fill="#5a0a1a" stroke="none">$0</text></g>
    <g transform="translate(1000 1010)"><Character id="h1" x={0} y={0} R={280} L={CEO_YOUNG} pose={{...P2.recoil, dx: 0, dy: 0, lean: -4}} expr={{e: 'shock', at: -9}} sweat rim="#ff6a4a" /></g>
    <Drops x={640} y={300} s={1.3} /><Drops x={1320} y={260} s={1.1} />
    <g transform="translate(1520 470) rotate(12)" style={{filter: `drop-shadow(0 0 40px ${G})`}}><Chip w={230} color={G} label="LAST CHIP" /></g>
    <g transform="translate(300 860)" style={{filter: 'drop-shadow(0 0 24px #47d7ff)'}}><Character id="h1f" x={0} y={0} R={150} L={FINN} pose={{...P2.headGrab, dx: 0, dy: 0}} expr={{e: 'shock', at: -9}} sweat /></g>
  </svg>
  <TopText parts={[['HE HAD', 'w'], ['30 DAYS', 'box']]} />
  <Badge />
</AbsoluteFill>;

// ---------- 2. "NVIDIA WON" – CEO caricature lounging smugly on a mountain of glowing GPUs, $5T sign ----------
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, #0f3a14 0%, #020803 75%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#76ff3a" seed="b" /><Glow c={G} x={1000} y={800} r={520} o={0.3} />
    {Array.from({length: 26}, (_, i) => { const row = Math.floor(i / 7); const x = 560 + (i % 7) * 140 + row * 70 - (row % 2) * 30; const y = 1060 - row * 110; return <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 3) * 6 - 6})`} stroke={INK} strokeWidth={6} style={{filter: `drop-shadow(0 0 12px ${G})`}}><rect x={-80} y={-50} width={160} height={100} rx={10} fill="#1a1d24" /><circle cx={-30} cy={0} r={30} fill="#2a2e38" /><circle cx={35} cy={0} r={30} fill="#2a2e38" /><rect x={-70} y={36} width={140} height={10} fill={G} strokeWidth={0} /></g>; })}
    <g transform="translate(1040 900)"><Character id="h2" x={0} y={0} R={270} L={CEO} pose={{...P2.sit, ls: 120, le: -60, rs: 40, re: -100, dx: 0, dy: 0, tilt: -6}} expr={{e: 'laugh', at: -9}} rim="#b6ff8a" /></g>
    <g transform="translate(1600 300) rotate(8)" stroke={INK} strokeWidth={8}><rect x={-170} y={-80} width={340} height={160} rx={18} fill={G} /><text y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={110} fill="#0a1a0a" stroke="none">$5T</text></g>
    <g transform="translate(300 880)" style={{filter: 'drop-shadow(0 0 24px #ffd84a)'}}><Character id="h2f" x={0} y={0} R={150} L={FINN} pose={{...P2.point, dx: 0, dy: 0}} expr={{e: 'shock', at: -9}} /></g>
  </svg>
  <TopText parts={[['FROM A', 'w'], ['DINER?', 'r']]} size={160} />
  <Badge />
</AbsoluteFill>;

// ---------- 3. "−$589 BILLION" – CEO caricature clinging to a GPU rocket that's cracking and falling into red lava ----------
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(#1a0606 0%, #3a0a06 55%, #8a1a06 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#ff6a1a" seed="c" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 100},1080 Q${i * 240 + 20},${880 + (i % 3) * 40} ${i * 240 + 140},1080Z`} fill={i % 2 ? '#ff5a10' : '#ffa030'} style={{filter: 'drop-shadow(0 0 30px #ff5a10)'}} />)}
    <Glow c="#ff5a10" x={960} y={1000} r={600} o={0.4} />
    <g transform="translate(1640 470) rotate(24) scale(0.8)" stroke={INK} strokeWidth={12} strokeLinejoin="round">
      <path d="M0,-380 Q170,-150 130,260 L-130,260 Q-170,-150 0,-380Z" fill="#eef2f7" /><circle cy={-90} r={72} fill="#1a1d24" /><text y={-70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill={G} stroke="none">NV</text>
      <path d="M-40,-300 L20,-160 L-30,-40 L40,120 L-10,260" stroke="#e8262e" strokeWidth={14} fill="none" />
      <path d="M-130,140 L-240,300 L-130,260Z M130,140 L240,300 L130,260Z" fill={G} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 60},270 l${-10 + i * 10},${140 + i * 30}`} stroke="#555" strokeWidth={30} strokeLinecap="round" opacity={0.6} />)}</g>
    <g transform="translate(1180 960)"><Character id="h3" x={0} y={0} R={240} L={CEO} pose={{...P2.headGrab, dx: 0, dy: 0, lean: 6}} expr={{e: 'shock', at: -9}} sweat rim="#ff8a4a" /></g>
    <Drops x={860} y={360} s={1.2} />
    <g transform="translate(320 880)" style={{filter: 'drop-shadow(0 0 24px #47d7ff)'}}><Character id="h3f" x={0} y={0} R={150} L={FINN} pose={{...P2.recoil, dx: 0, dy: 0}} expr={{e: 'shock', at: -9}} sweat /></g>
  </svg>
  <TopText parts={[['-$589 BILLION', 'r'], ['IN 1 DAY', 'w']]} size={130} />
  <Badge />
</AbsoluteFill>;
