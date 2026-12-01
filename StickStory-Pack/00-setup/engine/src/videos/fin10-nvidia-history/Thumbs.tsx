// fin10 thumbnails – 3 NEW styles (thumbnail-variety rule): 1 comic-book panel, 2 movie poster, 3 roller-coaster chart.
// Cartoon caricature of the Nvidia CEO with a sly "mastermind" grin (satire, no claims), Finn half body, ≤3 words, FINNOMICS badge,
// nothing important bottom-right.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Character, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';
import {Chip} from '../ai-trillion-day/kit';
import {CEO, FINN, G, GOLD, INK, RED} from './kit';

const Badge: React.FC<{dark?: boolean}> = ({dark}) => <div style={{position: 'absolute', left: 36, top: 30, padding: '8px 22px', background: dark ? '#17110d' : '#ffe600', border: `6px solid ${dark ? '#ffe600' : '#17110d'}`, borderRadius: 14, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 40, color: dark ? '#ffe600' : '#17110d', transform: 'rotate(-3deg)', zIndex: 5}}>FINNOMICS</div>;
/** mastermind add-ons drawn over the caricature's face (head space: neck at 0,0; head centre at 0,-0.86R) */
const Mastermind: React.FC<{R: number}> = ({R}) => <g transform={`translate(0 ${-R * 0.86})`} stroke={INK} strokeLinecap="round">
  {[-1, 1].map((sd) => <path key={sd} d={`M${sd * R * 0.62},${-R * 0.42} L${sd * R * 0.12},${-R * 0.26}`} strokeWidth={R * 0.09} />)}
  <path d={`M${-R * 0.42},${R * 0.36} Q0,${R * 0.62} ${R * 0.48},${R * 0.26}`} fill="none" strokeWidth={R * 0.07} />
  <path d={`M${-R * 0.36},${R * 0.38} Q0,${R * 0.55} ${R * 0.42},${R * 0.3} L${R * 0.38},${R * 0.36} Q0,${R * 0.5} ${-R * 0.32},${R * 0.42}Z`} fill="#fff" strokeWidth={R * 0.03} />
  {[-1, 1].map((sd) => <rect key={sd} x={sd * R * 0.36 - R * 0.3} y={-R * 0.22} width={R * 0.6} height={R * 0.2} fill="rgba(255,60,40,0.35)" stroke="none" />)}
</g>;
const Ceo: React.FC<{R: number; pose: any}> = ({R, pose}) => <g><Character id={`ceo${R}`} x={0} y={0} R={R} L={CEO} pose={{...pose, dx: 0, dy: 0}} expr={{e: 'smirk', at: -9}} rim="#ff3b30" /><Mastermind R={R} /></g>;

// ---------- 1. COMIC BOOK PANEL ----------
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: '#fff'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="6" fill="#ffcf3a" /></pattern><pattern id="dots2" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="4" fill="#4fb0ff" /></pattern></defs>
    <path d="M20,20 L1060,20 L900,1060 L20,1060Z" fill="#ffe680" stroke="#111" strokeWidth={14} /><path d="M20,20 L1060,20 L900,1060 L20,1060Z" fill="url(#dots)" opacity={0.6} />
    <path d="M1090,20 L1900,20 L1900,1060 L930,1060Z" fill="#cfe8ff" stroke="#111" strokeWidth={14} /><path d="M1090,20 L1900,20 L1900,1060 L930,1060Z" fill="url(#dots2)" opacity={0.5} />
    {Array.from({length: 18}, (_, i) => <path key={i} d={`M1450,520 L${1450 + Math.cos(i * 0.35) * 900},${520 + Math.sin(i * 0.35) * 900}`} stroke="#fff" strokeWidth={18} opacity={0.5} />)}
    <g transform="translate(1460 760)"><Ceo R={210} pose={P2.think} /></g>
    <g transform="translate(470 780)"><Character id="k1" x={0} y={0} R={190} L={FINN} pose={{...P2.recoil, dx: 0, dy: 0}} expr={{e: 'shock', at: -9}} sweat /></g>
    <g transform="translate(860 300) rotate(-8)"><path d="M-200,0 L-120,-60 L-90,-150 L-10,-80 L90,-160 L110,-60 L220,-40 L130,20 L190,120 L60,80 L-20,170 L-60,70 L-190,90 L-110,20Z" fill={RED} stroke="#111" strokeWidth={10} /><text y={28} textAnchor="middle" fontFamily="Anton, Impact" fontSize={96} fill="#fff" stroke="#111" strokeWidth={5} paintOrder="stroke">$5T!</text></g>
  </svg>
  <div style={{position: 'absolute', left: 1120, top: 60, padding: '14px 30px', background: '#fff', border: '8px solid #111', borderRadius: 30, fontFamily: 'Anton, Impact, sans-serif', fontSize: 92, color: '#111', transform: 'rotate(3deg)'}}>FROM A DINER?!</div>
  <Badge />
</AbsoluteFill>;

// ---------- 2. MOVIE POSTER ----------
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 40%, #3a0606 0%, #0a0202 70%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 60}, (_, i) => <rect key={i} x={random('x' + i) * 1920} y={random('y' + i) * 1080} width={2} height={20 + random('h' + i) * 60} fill="#ff6a4a" opacity={0.15} />)}
    <g opacity={0.35}>{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${1100 + i * 120} ${900 - i * 40})`}><rect x={-40} y={-260 + i * 10} width={80} height={260 - i * 10} fill={G} /></g>)}</g>
    <g transform="translate(1320 1000)" style={{filter: 'drop-shadow(0 0 40px #ff3b30)'}}><Ceo R={250} pose={P2.think} /></g>
    <g transform="translate(380 820)" style={{filter: 'drop-shadow(0 0 24px #76ff3a)'}}><Character id="k2" x={0} y={0} R={160} L={FINN} pose={{...P2.point, dx: 0, dy: 0}} expr={{e: 'worried', at: -9}} sweat /></g>
    <g transform="translate(800 480) rotate(-12)" style={{filter: `drop-shadow(0 0 20px ${G})`}}><Chip w={130} color={G} label="GPU" /></g>
  </svg>
  <div style={{position: 'absolute', left: 70, top: 300, fontFamily: 'Anton, Impact, sans-serif', fontSize: 56, letterSpacing: 18, color: '#ffd0c0', textShadow: '0 0 20px #ff3b30'}}>1993 — 2026</div>
  <div style={{position: 'absolute', left: 50, top: 110, fontFamily: 'Anton, Impact, sans-serif', fontSize: 190, lineHeight: 0.9, color: '#fff', textShadow: '0 0 30px #ff3b30, 0 8px 0 #000'}}>RISE <span style={{color: RED}}>&amp;</span> FALL</div>
  <Badge dark />
</AbsoluteFill>;

// ---------- 3. ROLLER-COASTER CHART ----------
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(#ffcf3a 0%, #ff9a3c 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M0,${i * 80} H1920`} stroke="#fff" strokeWidth={3} opacity={0.25} />)}
    <path d="M-20,980 C200,960 260,700 380,760 S560,980 700,700 S860,250 1000,330 S1140,760 1260,600 S1440,300 1600,320 S1780,640 1960,600" fill="none" stroke="#111" strokeWidth={34} strokeLinecap="round" />
    <path d="M-20,980 C200,960 260,700 380,760 S560,980 700,700 S860,250 1000,330 S1140,760 1260,600 S1440,300 1600,320 S1780,640 1960,600" fill="none" stroke={G} strokeWidth={18} strokeLinecap="round" />
    {Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 82},1080 L${i * 82},${980 - Math.sin(i * 0.5) * 200}`} stroke="#6a3a10" strokeWidth={8} opacity={0.35} />)}
    <g transform="translate(1600 310) rotate(4)" stroke="#111" strokeWidth={8}><rect x={-150} y={-70} width={300} height={90} rx={16} fill={RED} /><circle cx={-90} cy={30} r={26} fill="#333" /><circle cx={90} cy={30} r={26} fill="#333" /></g>
    <g transform="translate(1600 262)"><Ceo R={74} pose={P2.armsUp} /></g>
    {[['$12', 1000, 290], ['$5T', 1360, 200]].map(([t, x, y]) => <text key={t} x={x as number} y={y as number} textAnchor="middle" fontFamily="Anton, Impact" fontSize={84} fill="#fff" stroke="#111" strokeWidth={8} paintOrder="stroke">{t}</text>)}
    <g transform="translate(520 840)"><Character id="k3" x={0} y={0} R={200} L={FINN} pose={{...P2.headGrab, dx: 0, dy: 0}} expr={{e: 'shock', at: -9}} sweat /></g>
  </svg>
  <div style={{position: 'absolute', left: 860, top: 640, fontFamily: 'Anton, Impact, sans-serif', fontSize: 170, lineHeight: 0.95, color: '#fff', WebkitTextStroke: '10px #111', paintOrder: 'stroke fill', transform: 'rotate(-5deg)'}}>WILD RIDE</div>
  <Badge />
</AbsoluteFill>;
