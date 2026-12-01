// Instagram image post p001 – "The 50/30/20 rule" (4:5, 1080×1350). Brand look = profile picture: navy→teal sunburst, gold coins,
// Finn in his green shirt. Facts: 50/30/20 budget popularised by Elizabeth Warren & Amelia Warren Tyagi, "All Your Worth" (2005).
// Example: $2,000 take-home → $1,000 needs / $600 wants / $400 savings (checked: 0.5/0.3/0.2 × 2000).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../../styles/stickstory/core';
import {Character, Look2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';
import {P2} from '../../styles/stickstory/rig2';

const NAVY = '#14234a', TEAL = '#2fd3b8', GOLD = '#ffcf3a', GREEN = '#3fd17a', INK = '#17110d';
const FINN_GREEN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#3fd17a', '#1f8a4a', '#8af0b0'], outfit: 'tshirt', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};

const Coin: React.FC<{x: number; y: number; r: number; rot?: number}> = ({x, y, r, rot = 0}) => <g transform={`translate(${x} ${y}) rotate(${rot})`}>
  <circle r={r} fill="#c9971a" stroke={INK} strokeWidth={r * 0.09} transform={`translate(${r * 0.12} ${r * 0.1})`} />
  <circle r={r} fill={GOLD} stroke={INK} strokeWidth={r * 0.09} /><circle r={r * 0.72} fill="none" stroke="#e0aa1a" strokeWidth={r * 0.08} />
  <text y={r * 0.36} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={r * 1.05} fill="#c9871a">$</text>
  <path d={`M${-r * 0.55},${-r * 0.35} L${-r * 0.2},${-r * 0.62}`} stroke="#fff" strokeWidth={r * 0.14} strokeLinecap="round" /></g>;

/** donut slice from a0 to a1 (fractions of a turn, 0 = top) */
const arc = (a0: number, a1: number, R: number, r: number) => { const p = (a: number, rr: number) => [Math.sin(a * 2 * Math.PI) * rr, -Math.cos(a * 2 * Math.PI) * rr];
  const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R), [x2, y2] = p(a1, r), [x3, y3] = p(a0, r); const big = a1 - a0 > 0.5 ? 1 : 0;
  return `M${x0},${y0} A${R},${R} 0 ${big} 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 ${big} 0 ${x3},${y3}Z`; };

const SEG: [number, number, string, string, string, string][] = [ // from, to, colour, %, label, example
  [0, 0.5, TEAL, '50%', 'NEEDS', '$1,000'], [0.5, 0.8, GOLD, '30%', 'WANTS', '$600'], [0.8, 1, GREEN, '20%', 'SAVE', '$400']];

export const Post001: React.FC = () => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, #1f7f86 0%, #1d4f7a 40%, ${NAVY} 75%, #0b1430 100%)`, overflow: 'hidden'}}>
  <svg width={1080} height={1350} style={{position: 'absolute'}}>
    {Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2; return <path key={i} d={`M540,760 L${540 + Math.cos(a) * 1500},${760 + Math.sin(a) * 1500} L${540 + Math.cos(a + 0.13) * 1500},${760 + Math.sin(a + 0.13) * 1500}Z`} fill="rgba(255,255,255,0.045)" />; })}
    <Coin x={120} y={330} r={46} rot={-12} /><Coin x={975} y={300} r={60} rot={14} /><Coin x={70} y={880} r={34} rot={8} />
  </svg>
  {/* header */}
  <div style={{position: 'absolute', left: 36, top: 32, padding: '6px 18px', background: '#ffe600', border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>FINNOMICS</div>
  <div style={{position: 'absolute', right: 36, top: 36, fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: 'rgba(255,255,255,0.9)'}}>📌 save this</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: 'Anton, Impact, sans-serif', fontSize: 132, lineHeight: 1, color: '#fff', WebkitTextStroke: '10px #0a0608', paintOrder: 'stroke fill', textShadow: '0 8px 0 #0a0608', transform: 'rotate(-2deg)'}}>
    THE <span style={{color: GOLD}}>50/30/20</span> RULE</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 52, color: TEAL}}>the easiest budget ever 💸</div>
  {/* donut */}
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <g transform="translate(395 640)">
      <circle r={262} fill="rgba(0,0,0,0.3)" transform="translate(10 14)" />
      {SEG.map(([a, b, c]) => <path key={c} d={arc(a + 0.004, b - 0.004, 250, 118)} fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />)}
      <circle r={112} fill={NAVY} stroke={INK} strokeWidth={9} />
      <text y={-8} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">YOUR</text>
      <text y={38} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={GOLD}>PAY</text>
      {SEG.map(([a, b, , pct]) => { const m = ((a + b) / 2) * 2 * Math.PI; return <text key={pct} x={Math.sin(m) * 178} y={-Math.cos(m) * 178 + 19} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill={INK}>{pct}</text>; })}
    </g>
  </svg>
  {/* legend */}
  <div style={{position: 'absolute', left: 690, top: 420, width: 360}}>
    {SEG.map(([, , c, pct, label, ex], i) => <div key={label} style={{marginBottom: 22, padding: '14px 20px', background: 'rgba(8,14,32,0.82)', border: `5px solid ${c}`, borderRadius: 20, transform: `rotate(${[-1.5, 1, -1][i]}deg)`}}>
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: c}}>{pct} {label}</div>
      <div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 30, color: '#fff', lineHeight: 1.2}}>{['rent, food, bills', 'fun, eating out, games', 'savings + debt payoff'][i]}</div>
    </div>)}
  </div>
  {/* example card */}
  <div style={{position: 'absolute', left: 40, top: 945, width: 620, padding: '20px 28px', background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, boxShadow: `0 12px 0 ${INK}`, transform: 'rotate(-1deg)'}}>
    <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 36, color: NAVY}}>IF YOU TAKE HOME $2,000:</div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: 'Anton, Impact', fontSize: 58}}>
      <span style={{color: '#14a08a'}}>$1,000</span><span style={{color: '#d89a00'}}>$600</span><span style={{color: '#1f9a4a'}}>$400</span></div>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: S.bold, fontWeight: 800, fontSize: 24, color: '#56607a'}}><span>needs</span><span>wants</span><span>save</span></div>
  </div>
  {/* Finn */}
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <g transform="translate(1780 0) scale(-1 1)"><Character id="p1f" x={890} y={1215} R={104} L={FINN_GREEN} pose={P2.point} expr={{e: 'happy', at: -1}} talk={0} clipY={1350} /></g>
  </svg>
  <div style={{position: 'absolute', left: 40, top: 1290, fontFamily: S.bold, fontWeight: 800, fontSize: 26, color: 'rgba(255,255,255,0.8)'}}>@finnomics_yt · not financial advice (I'm 14) 😅</div>
</AbsoluteFill>;
