// Instagram image posts for 2026-12-06 (4:5, 1080×1350). New layouts:
// p010 = egg comparison "One bad egg can't break a carton" – one stock vs an index fund (S&P 500 ≈ 500 big companies, each is a small slice);
//        index funds can still fall in a bad year. No numbers on returns, no predictions.
// p011 = blueprint flow "How your bank makes money off YOUR savings" – banks lend deposits out at higher rates; the gap ("spread") is profit;
//        savings rates differ a lot between banks (online high-yield accounts often pay more). No specific rates.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../../styles/stickstory/core';
import {Character, Look2, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';

const INK = '#17110d', NAVY = '#14234a', GOLD = '#ffcf3a', RED = '#ff3b30', GREEN = '#3fd17a';
const FINN_GREEN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#3fd17a', '#1f8a4a', '#8af0b0'], outfit: 'tshirt', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
const Badge: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x, top: y, padding: '6px 18px', background: '#ffe600', border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>FINNOMICS</div>;
const Footer: React.FC<{color?: string}> = ({color = NAVY}) => <div style={{position: 'absolute', left: 30, right: 30, top: 1270, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: S.bold, fontWeight: 800, fontSize: 25, color}}>
  <span>@finnomics_yt · not financial advice (I'm 14) 😅</span><span style={{padding: '6px 14px', background: GOLD, border: `4px solid ${INK}`, borderRadius: 12, color: INK}}>🔗 more videos: link in bio</span></div>;

const Egg: React.FC<{x: number; y: number; r: number; cracked?: boolean}> = ({x, y, r, cracked}) => <g transform={`translate(${x} ${y})`}>
  <ellipse rx={r * 0.78} ry={r} fill={cracked ? '#f0e0c8' : '#fff8ec'} stroke={INK} strokeWidth={Math.max(3, r * 0.06)} />
  {cracked && <path d={`M${-r * 0.7},${-r * 0.1} l${r * 0.25},${r * 0.2} l${r * 0.2},${-r * 0.25} l${r * 0.25},${r * 0.25} l${r * 0.25},${-r * 0.2} l${r * 0.3},${r * 0.15}`} stroke={RED} strokeWidth={Math.max(3, r * 0.07)} fill="none" />}</g>;

export const Post010: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #fff3c4 0%, #ffe08a 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 96, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>
    ONE BAD EGG CAN'T<br /><span style={{color: GREEN}}>BREAK A CARTON</span> 🥚</div>
  <div style={{position: 'absolute', left: 50, width: 470, top: 330, height: 640, background: '#fff', border: `8px solid ${INK}`, borderRadius: 30, fontFamily: S.bold, color: INK, textAlign: 'center'}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 54, marginTop: 20}}>ALL IN 1 STOCK</div>
    <svg width={460} height={360}><Egg x={230} y={190} r={140} cracked /></svg>
    <div style={{fontWeight: 900, fontSize: 36, color: RED, padding: '0 20px'}}>1 company crashes → your whole egg cracks</div></div>
  <div style={{position: 'absolute', left: 560, width: 470, top: 330, height: 640, background: '#fff', border: `8px solid ${INK}`, borderRadius: 30, fontFamily: S.bold, color: INK, textAlign: 'center'}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 54, marginTop: 20}}>INDEX FUND 🧺</div>
    <svg width={460} height={360}><rect x={40} y={70} width={380} height={250} rx={24} fill="#c8a070" stroke={INK} strokeWidth={7} />
      {Array.from({length: 12}, (_, i) => <Egg key={i} x={90 + (i % 4) * 93} y={130 + Math.floor(i / 4) * 80} r={36} cracked={i === 5} />)}</svg>
    <div style={{fontWeight: 900, fontSize: 36, color: '#1f9a4a', padding: '0 20px'}}>1 company crashes → just 1 small slice</div></div>
  <div style={{position: 'absolute', left: 50, right: 50, top: 1000, padding: '18px 24px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 31, color: '#fff', lineHeight: 1.25, width: 640}}>
    An S&amp;P 500 index fund holds about <span style={{color: GOLD}}>500 big companies</span>. It can still fall in a bad year – but no single company can sink it.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p10f" x={900} y={1240} R={84} L={FINN_GREEN} pose={P2.present} expr={{e: 'happy', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;

export const Post011: React.FC = () => {
  const Node: React.FC<{x: number; y: number; e: string; t: string; sub: string; bg: string}> = ({x, y, e, t, sub, bg}) =>
    <div style={{position: 'absolute', left: x, top: y, width: 300, padding: '18px 10px', background: bg, border: `7px solid ${INK}`, borderRadius: 26, textAlign: 'center', fontFamily: S.bold, color: INK}}>
      <div style={{fontSize: 90}}>{e}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 54}}>{t}</div><div style={{fontWeight: 800, fontSize: 26}}>{sub}</div></div>;
  return <AbsoluteFill style={{background: '#0f3a5a', overflow: 'hidden'}}>
    <svg width={1080} height={1350} style={{position: 'absolute'}}>{Array.from({length: 28}, (_, i) => <g key={i}><line x1={i * 40} y1={0} x2={i * 40} y2={1350} stroke="rgba(255,255,255,0.08)" strokeWidth={2} /><line x1={0} y1={i * 50} x2={1080} y2={i * 50} stroke="rgba(255,255,255,0.08)" strokeWidth={2} /></g>)}</svg>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 92, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '7px #0a0608', paintOrder: 'stroke fill'}}>
      HOW YOUR BANK MAKES<br /><span style={{color: GOLD}}>MONEY OFF YOUR SAVINGS</span> 🏦</div>
    <Node x={40} y={350} e="🧍" t="YOU" sub="deposit savings" bg="#dcf2ff" />
    <Node x={390} y={350} e="🏦" t="BANK" sub="lends it out" bg="#fff3c4" />
    <Node x={740} y={350} e="🧑‍🔧" t="BORROWER" sub="car, home, card" bg="#ffe0de" />
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <path d="M345,470 L385,470" stroke={GOLD} strokeWidth={10} markerEnd="url(#ah)" /><path d="M695,470 L735,470" stroke={GOLD} strokeWidth={10} markerEnd="url(#ah)" />
      <defs><marker id="ah" markerWidth={6} markerHeight={6} refX={3} refY={3} orient="auto"><path d="M0,0 L6,3 L0,6Z" fill={GOLD} /></marker></defs>
      <path d="M890,690 Q890,780 700,780 L380,780 Q190,780 190,690" stroke="#7ad8ff" strokeWidth={8} fill="none" strokeDasharray="22 12" />
    </svg>
    <div style={{position: 'absolute', left: 60, right: 60, top: 680, display: 'flex', justifyContent: 'space-between', fontFamily: S.bold, fontWeight: 900, fontSize: 34}}>
      <span style={{color: '#ff8a80', marginTop: 120}}>pays YOU a little %</span><span style={{color: '#8aff9a', marginTop: 120}}>charges THEM a lot more %</span></div>
    <div style={{position: 'absolute', left: 190, right: 190, top: 880, padding: '18px 0', background: GOLD, border: `7px solid ${INK}`, borderRadius: 22, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 64, color: INK, transform: 'rotate(-2deg)'}}>THE GAP = "THE SPREAD" 💰</div>
    <div style={{position: 'absolute', left: 50, width: 680, top: 1040, padding: '16px 22px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: INK, lineHeight: 1.25}}>
      👉 Savings rates differ a LOT between banks. Online high-yield accounts often pay way more – check yours.</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <g transform="translate(1800 0) scale(-1 1)"><Character id="p11f" x={900} y={1240} R={84} L={FINN_GREEN} pose={P2.point} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></g></svg>
    <Footer color="#fff" />
  </AbsoluteFill>;
};
