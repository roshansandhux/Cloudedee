// fin09 thumbnails – 3 DIFFERENT layouts (owner rule: no copy-paste thumbnail style, avoid "repetitive content"):
// 1 "Split screen" bright Dec vs grey Jan, Finn on the seam, sticker labels.
// 2 "Marker on paper" cream notebook paper, giant receipt with a red marker circle, handwritten title.
// 3 "Daylight sky" bright blue sky + sun rays, money sleigh flying, chunky 3D yellow number bottom-left.
// All: Finn half body (head → stomach), ≤3 words, FINNOMICS badge top-left, nothing important bottom-right.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Character, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';
import {beanie, FINN, Gift, GOLD, GREEN, INK, RED, santaHat, SNOW, Swipe} from './kit';

const Badge: React.FC<{dark?: boolean}> = ({dark}) => <div style={{position: 'absolute', left: 36, top: 30, padding: '8px 22px', background: dark ? '#17110d' : '#ffe600', border: `6px solid ${dark ? '#ffe600' : '#17110d'}`, borderRadius: 14, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 40, color: dark ? '#ffe600' : '#17110d', transform: 'rotate(-3deg)', zIndex: 5}}>FINNOMICS</div>;
const sticker = {filter: 'drop-shadow(0 0 0 #fff) drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(0 16px 20px rgba(0,0,0,0.45))'};
const Bills: React.FC<{x: number; y: number; n?: number; s?: number}> = ({x, y, n = 9, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#000" strokeWidth={6}>{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${(i % 3) * 30 - 30} ${-i * 34}) rotate(${(i % 3) * 3 - 3})`}><rect x={-150} y={-36} width={300} height={70} rx={8} fill={i % 2 ? '#7fd46a' : '#9ae082'} /><circle r={22} fill="#5ab44a" /><text y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#1a4a1a" stroke="none">$</text></g>)}</g>;

// ---------- 1. SPLIT SCREEN: December vs January ----------
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: '#fff'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><linearGradient id="dec" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff5a5f" /><stop offset="1" stopColor="#b8122a" /></linearGradient>
      <linearGradient id="jan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa7b8" /><stop offset="1" stopColor="#4a5566" /></linearGradient></defs>
    <path d="M0,0 L1080,0 L840,1080 L0,1080Z" fill="url(#dec)" /><path d="M1080,0 L1920,0 L1920,1080 L840,1080Z" fill="url(#jan)" />
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={random('d' + i) * 950} cy={random('e' + i) * 1080} r={4 + random('f' + i) * 7} fill="#fff" opacity={0.7} />)}
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M${1100 + random('r' + i) * 820},${random('q' + i) * 1080} l-30,70`} stroke="#c9d4e2" strokeWidth={4} opacity={0.6} />)}
    <path d="M1080,0 L840,1080" stroke="#fff" strokeWidth={22} />
    <g style={sticker}><Gift x={250} y={1000} w={230} c={GREEN} /><Gift x={470} y={1030} w={170} c={GOLD} r={RED} /><Gift x={130} y={760} w={140} c="#3f8cff" /></g>
    <g style={sticker} transform="translate(1520 600) rotate(8)"><rect x={-260} y={-300} width={520} height={600} rx={14} fill="#fffdf4" stroke={INK} strokeWidth={10} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-210} y={-220 + i * 70} width={300 - (i % 2) * 90} height={26} rx={8} fill="#c9ccd6" />)}
      <text x={0} y={230} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={RED}>$1,223</text><text x={0} y={-250} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={36} fill={INK}>CARD BILL</text></g>
    <g transform="translate(960 720)" style={sticker}><Character id="y1" x={0} y={0} R={200} L={FINN} pose={{...P2.shrug, dx: 0, dy: 0}} expr={{e: 'shock', at: -9}} sweat hat={santaHat} /></g>
  </svg>
  {[['DEC 😍', 150, 170, -6, '#fff', RED], ['JAN 😱', 1390, 90, 5, '#111', '#ffe600']].map(([t, x, y, r, bg, c]) => <div key={t as string} style={{position: 'absolute', left: x as number, top: y as number, padding: '6px 34px', background: bg as string, border: '10px solid #111', borderRadius: 26, transform: `rotate(${r}deg)`, fontFamily: 'Anton, Impact, sans-serif', fontSize: 150, lineHeight: 1.05, color: c as string, boxShadow: '0 16px 0 #111'}}>{t}</div>)}
  <Badge />
</AbsoluteFill>;

// ---------- 2. MARKER ON PAPER: the giant receipt ----------
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: '#f6efdc'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 28}, (_, i) => <path key={i} d={`M0,${40 + i * 40} H1920`} stroke="#9cc3e6" strokeWidth={2} opacity={0.6} />)}<path d="M200,0 V1080" stroke="#f08a8a" strokeWidth={4} />
    <g transform="translate(1260 560) rotate(-7)">
      <path d="M-330,-620 L330,-620 L330,560 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26 l-30,26 l-30,-26Z" fill="#fff" stroke={INK} strokeWidth={8} style={{filter: 'drop-shadow(12px 20px 0 rgba(0,0,0,0.18))'}} />
      {[['GIFTS', '$$$'], ['FOOD', '$$'], ['TREE + LIGHTS', '$$'], ['RETURNS', '17%'], ['INTEREST 💳', '22%']].map(([a, b], i) => <g key={a}><text x={-280} y={-470 + i * 90} fontFamily="Courier New" fontWeight={900} fontSize={54} fill={i === 4 ? RED : INK}>{a}</text><text x={280} y={-470 + i * 90} textAnchor="end" fontFamily="Courier New" fontWeight={900} fontSize={54} fill={i === 4 ? RED : INK}>{b}</text></g>)}
      <path d="M-290,10 H290" stroke={INK} strokeWidth={5} strokeDasharray="14 10" />
      <text x={-280} y={110} fontFamily="Courier New" fontWeight={900} fontSize={60} fill={INK}>TOTAL</text>
      <text x={0} y={250} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={INK}>$1.013 TRILLION</text>
      <ellipse cx={0} cy={218} rx={320} ry={90} fill="none" stroke="#e3182d" strokeWidth={16} strokeLinecap="round" strokeDasharray="1900 200" transform="rotate(-4)" opacity={0.9} />
    </g>
    <path d="M760,330 Q880,360 930,620" fill="none" stroke="#e3182d" strokeWidth={16} strokeLinecap="round" /><path d="M930,620 l-12,-70 m12,70 l-64,-26" stroke="#e3182d" strokeWidth={16} strokeLinecap="round" />
    <g transform="translate(420 830)"><Character id="y2" x={0} y={0} R={200} L={FINN} pose={{...P2.point, dx: 0, dy: 0, lookX: 0.8}} expr={{e: 'worried', at: -9}} sweat hat={beanie(RED)} /></g>
  </svg>
  <div style={{position: 'absolute', left: 260, top: 100, fontFamily: 'Kalam, cursive', fontWeight: 700, fontSize: 110, color: '#e3182d', transform: 'rotate(-6deg)', lineHeight: 0.95, textShadow: '4px 4px 0 rgba(0,0,0,0.12)'}}>where'd<br />it go?!</div>
  <Badge dark />
</AbsoluteFill>;

// ---------- 3. DAYLIGHT SKY: money sleigh + chunky number ----------
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(#3aa0ff 0%, #8fd0ff 60%, #e8f6ff 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 12}, (_, i) => <polygon key={i} points={`1500,120 ${i * 180 - 200},1200 ${i * 180 - 110},1200`} fill="#fff" opacity={0.12} />)}
    <circle cx={1500} cy={120} r={110} fill="#fff6b0" style={{filter: 'drop-shadow(0 0 60px #fff6b0)'}} />
    {[[300, 220, 1], [900, 140, 0.8], [1700, 330, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff"><ellipse rx={160} ry={56} /><circle cx={-60} cy={-40} r={60} /><circle cx={40} cy={-60} r={76} /></g>)}
    <path d="M-50,1000 Q500,830 1100,950 T1980,900 L1980,1100 L-50,1100Z" fill={SNOW} stroke={INK} strokeWidth={8} />
    <g transform="translate(560 420) rotate(-8)" stroke={INK} strokeWidth={8} strokeLinejoin="round">
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-420 - i * 70},${20 + (i % 2) * 30} l-70,8`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}
      <Bills x={0} y={-60} n={6} s={0.8} />
      <path d="M-240,0 Q-260,-120 -170,-130 L170,-130 Q250,-130 250,-50 L250,40 L-240,40Z" fill={RED} /><path d="M-280,80 L290,80 Q350,80 350,30" fill="none" strokeWidth={14} stroke={GOLD} />
      <text x={0} y={-20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={GOLD} stroke="none">$$$</text></g>
    <g style={{filter: 'drop-shadow(0 18px 20px rgba(0,40,90,0.45))'}}><Swipe x={170} y={300} s={0.45} talk={0.6} /></g>
    <g transform="translate(1420 700)" style={{filter: 'drop-shadow(0 20px 24px rgba(0,40,90,0.5))'}}><Character id="y3" x={0} y={0} R={205} L={FINN} pose={{...P2.armsUp, dx: 0, dy: 0}} expr={{e: 'laugh', at: -9}} hat={santaHat} rim="#ffffff" /></g>
  </svg>
  <div style={{position: 'absolute', left: 50, top: 640, fontFamily: 'Anton, Impact, sans-serif', fontSize: 230, lineHeight: 0.9, color: '#ffe23a', WebkitTextStroke: '10px #0a3a7a', paintOrder: 'stroke fill', textShadow: Array.from({length: 16}, (_, i) => `${i + 1}px ${i + 1}px 0 #0a3a7a`).join(', '), transform: 'rotate(-4deg)'}}>$192K<span style={{fontSize: 120, color: '#fff'}}> /SEC</span></div>
  <Badge />
</AbsoluteFill>;
