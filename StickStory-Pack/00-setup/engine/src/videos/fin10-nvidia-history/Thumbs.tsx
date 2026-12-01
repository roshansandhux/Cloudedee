// fin10 thumbnails v3 – PaperBillions formula with a DETAILED big-head caricature (styles/stickstory/caricature.tsx):
// top text (2–3 heavy white caps words + ONE red word / red box), one giant caricature with an extreme emotion acting out ONE metaphor,
// dark cinematic background + strong colour glow, FINNOMICS badge bottom-left, Finn reacting. CEO = cartoon caricature (satire, no claims).
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook, CHand} from '../../styles/stickstory/caricature';

const RED = '#e8262e', G = '#76ff3a', INK = '#1a1216';
const CEO: CaricLook = {hair: '#8a8a94', hairHi: '#e6e6ee', skin: ['#ffe2c6', '#f0bf94', '#c98a5e'], jacket: '#0e0e12', jacketHi: '#4a4a56', shirt: '#151518', glasses: true, style: 'swept'};
const CEO_YOUNG: CaricLook = {...CEO, hair: '#141418', hairHi: '#4a4a5a', jacket: '#2a3a5a', jacketHi: '#5a7aa8', shirt: '#eef2f7', age: 0};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#1f3a7a', jacketHi: '#5a7ad8', shirt: '#2f9a5a', glasses: false, style: 'spiky', age: 0};

export const TopText: React.FC<{parts: [string, 'w' | 'r' | 'box'][]; size?: number}> = ({parts, size = 150}) => <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', whiteSpace: 'nowrap', zIndex: 4}}>
  {parts.map(([t, k], i) => <span key={i} style={{display: 'inline-block', margin: `0 ${size * 0.1}px`, padding: k === 'box' ? `0 ${size * 0.12}px` : 0, background: k === 'box' ? RED : undefined, borderRadius: 10, border: k === 'box' ? '6px solid #000' : undefined,
    fontFamily: 'Montserrat, Arial Black, sans-serif', fontWeight: 900, fontSize: size, lineHeight: 1.1, letterSpacing: -2, color: k === 'r' ? RED : '#fff',
    WebkitTextStroke: k === 'box' ? undefined : `${size * 0.06}px #000`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #000, 0 0 ${size * 0.2}px rgba(0,0,0,0.6)`}}>{t}</span>)}
</div>;
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Smoke: React.FC<{c: string; seed: string; n?: number}> = ({c, seed, n = 16}) => <>{Array.from({length: n}, (_, i) => <circle key={i} cx={random(seed + i) * 1920} cy={500 + random(seed + 'y' + i) * 700} r={150 + random(seed + 'r' + i) * 240} fill={c} opacity={0.18} style={{filter: 'blur(55px)'}} />)}</>;
const Sparks: React.FC<{c: string; cx: number; cy: number; seed: string; n?: number}> = ({c, cx, cy, seed, n = 40}) => <>{Array.from({length: n}, (_, i) => { const a = random(seed + i) * 6.28, d = 140 + random(seed + 'd' + i) * 520; return <circle key={i} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} r={2 + random(seed + 's' + i) * 5} fill={c} style={{filter: `drop-shadow(0 0 8px ${c})`}} />; })}</>;
const GPU: React.FC<{w?: number; crack?: boolean; glow?: string}> = ({w = 600, crack, glow = G}) => { const h = w * 0.62;
  return <g stroke={INK} strokeWidth={12}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#1b1d24" />
    {Array.from({length: 14}, (_, i) => <rect key={i} x={-w / 2 + 30 + i * (w - 60) / 14} y={h / 2 - 34} width={(w - 60) / 14 - 10} height={30} fill="#d6b54a" strokeWidth={4} />)}
    <rect x={-w * 0.36} y={-h * 0.36} width={w * 0.72} height={h * 0.58} rx={16} fill={glow} style={{filter: `drop-shadow(0 0 40px ${glow})`}} />
    {Array.from({length: 5}, (_, i) => <path key={i} d={`M${-w * 0.32},${-h * 0.26 + i * h * 0.11} H${w * 0.32}`} stroke="rgba(0,60,0,0.35)" strokeWidth={5} />)}
    {crack && <path d={`M${-w * 0.05},${-h / 2} L${w * 0.08},${-h * 0.15} L${-w * 0.06},${h * 0.05} L${w * 0.1},${h / 2}`} stroke="#fff" strokeWidth={14} fill="none" style={{filter: `drop-shadow(0 0 20px ${glow})`}} />}
  </g>; };
const FinnCorner: React.FC<{e: 'shock' | 'panic' | 'grin'}> = ({e}) => <g transform="translate(250 870)" style={{filter: 'drop-shadow(0 0 22px #47d7ff)'}}><Caricature id={`fn${e}`} R={120} L={FINN} e={e} rim="#47d7ff" sweat={e === 'grin' ? 0 : 1} /></g>;

// ---------- 1. "NVIDIA -$589B": CEO in panic, gritted teeth, clutching a giant GPU cracking in half, red crash glow ----------
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 60%, #4a0a0c 0%, #12030a 70%, #050104 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#ff2a2a" seed="r1" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${200 + i * 260},${180 + (i % 2) * 60} l60,90 l40,-30 l70,140`} stroke="#ff3b30" strokeWidth={10} fill="none" opacity={0.35} />)}
    <g transform="translate(1180 470)"><Caricature id="c1" R={300} L={CEO} e="panic" rim="#ff5a4a" sweat={2} /></g>
    <g transform="translate(1180 910) rotate(-6)"><GPU w={760} crack /></g>
    <CHand x={850} y={860} s={1.4} r={-30} skin="#f0bf94" /><CHand x={1520} y={840} s={1.4} r={30} skin="#f0bf94" />
    <Sparks c={G} cx={1180} cy={860} seed="s1" />
    <FinnCorner e="shock" />
  </svg>
  <TopText parts={[['NVIDIA', 'w'], ['-$589B', 'r']]} size={170} />
  <Badge />
</AbsoluteFill>;

// ---------- 2. "HE HAD 30 DAYS": young CEO sweating, holding an empty wallet with a moth flying out, calendar ripping, diner neon ----------
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #3a2a0a 0%, #120a04 70%, #060302 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#ff9a2a" seed="r2" />
    <g opacity={0.9}><rect x={1330} y={180} width={420} height={110} rx={55} fill="none" stroke="#ff4a6a" strokeWidth={14} style={{filter: 'drop-shadow(0 0 24px #ff4a6a)'}} /><text x={1540} y={256} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={68} fill="#ffd0da" style={{filter: 'drop-shadow(0 0 16px #ff4a6a)'}}>DINER · 1997</text></g>
    <g transform="translate(1560 640) rotate(8)" stroke={INK} strokeWidth={10}><rect x={-170} y={-190} width={340} height={360} rx={20} fill="#f7f3ea" /><rect x={-170} y={-190} width={340} height={100} rx={20} fill={RED} /><text y={-122} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#fff" stroke="none">PAYROLL</text><text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={190} fill={INK} stroke="none">30</text>
      <path d="M-170,-90 l40,30 l30,-25 l40,30 l35,-28 l40,30 l35,-26 l50,24" fill="none" stroke={INK} strokeWidth={6} /></g>
    <g transform="translate(900 440)"><Caricature id="c2" R={290} L={CEO_YOUNG} e="panic" rim="#ffb03a" sweat={2} /></g>
    <g transform="translate(900 930) rotate(-4)" stroke={INK} strokeWidth={10}><rect x={-230} y={-90} width={460} height={190} rx={24} fill="#6a3a1a" /><rect x={-230} y={-90} width={460} height={60} rx={24} fill="#8a4a22" /><text y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={80} fill="#ffcf3a" stroke="none">$0</text></g>
    <CHand x={680} y={900} s={1.3} r={-30} skin="#f0bf94" /><CHand x={1120} y={890} s={1.3} r={30} skin="#f0bf94" />
    <g transform="translate(1080 700)" stroke={INK} strokeWidth={5}><ellipse cx={-30} cy={-10} rx={44} ry={30} fill="#c9bfae" /><ellipse cx={30} cy={-10} rx={44} ry={30} fill="#ddd3c2" /><ellipse rx={16} ry={36} fill="#8d8273" /></g>
    <FinnCorner e="panic" />
  </svg>
  <TopText parts={[['HE HAD', 'w'], ['30 DAYS', 'box']]} size={160} />
  <Badge />
</AbsoluteFill>;

// ---------- 3. "$12 → $5 TRILLION": CEO smug grin, sitting on a throne of glowing GPUs, gold coins raining, green glow ----------
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, #0f4a16 0%, #031206 70%, #010402 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c={G} seed="r3" />
    {Array.from({length: 9}, (_, i) => <polygon key={i} points={`1150,380 ${600 + i * 140},-50 ${660 + i * 140},-50`} fill={G} opacity={0.06} />)}
    {Array.from({length: 18}, (_, i) => { const row = Math.floor(i / 6); return <g key={i} transform={`translate(${620 + (i % 6) * 190 + (row % 2) * 90} ${1080 - row * 120}) rotate(${(i % 3) * 5 - 5}) scale(0.32)`}><GPU w={600} /></g>; })}
    {Array.from({length: 22}, (_, i) => { const side = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${1150 + side * (430 + random('cx' + i) * 330)} ${180 + random('cy' + i) * 560}) rotate(${random('cr' + i) * 60 - 30})`}><ellipse rx={30} ry={23} fill="#ffcf3a" stroke={INK} strokeWidth={5} style={{filter: 'drop-shadow(0 0 10px #ffcf3a)'}} /><text y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#8a5a10">$</text></g>; })}
    <g transform="translate(1150 470)"><Caricature id="c3" R={290} L={CEO} e="grin" rim={G} /></g>
    <CHand x={860} y={770} s={1.3} r={-40} skin="#f0bf94" />
    <g transform="translate(1500 760) rotate(10)"><CHand x={0} y={0} s={1.3} r={20} skin="#f0bf94" /><g transform="translate(40 -110)" stroke={INK} strokeWidth={8}><rect x={-150} y={-70} width={300} height={140} rx={18} fill={G} style={{filter: `drop-shadow(0 0 30px ${G})`}} /><text y={34} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={100} fill="#06210a" stroke="none">$5T</text></g></g>
    <FinnCorner e="shock" />
  </svg>
  <TopText parts={[['$12 →', 'w'], ['$5 TRILLION', 'r']]} size={150} />
  <Badge />
</AbsoluteFill>;
