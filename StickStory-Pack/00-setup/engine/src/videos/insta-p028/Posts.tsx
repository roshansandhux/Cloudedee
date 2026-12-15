// Instagram image posts for 2026-12-15 (4:5, 1080×1350). New layouts:
// p028 = fridge door with 3 sticky notes + magnets "Buy the protection plan? Ask 3 questions first" (maker warranty, card benefit, could I replace it from savings). No stats.
// p029 = two tall columns on graph paper "The 1% fee that eats $17,600": $10,000, 30 years, EXAMPLE 7%/yr – 1% fee → $57,435 (10000*1.06**30), 0.05% fee → $75,063
//        (10000*1.0695**30), fees + lost growth ≈ $17,628 (checked in python). Returns not guaranteed. "Find the expense ratio."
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
const Title: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 100}) => <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: size, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>{children}</div>;
const Sticky: React.FC<{x: number; y: number; rot: number; bg: string; n: string; q: string; a: string}> = ({x, y, rot, bg, n, q, a}) =>
  <div style={{position: 'absolute', left: x, top: y, width: 430, minHeight: 330, padding: '30px 26px 22px', background: bg, transform: `rotate(${rot}deg)`, boxShadow: '6px 12px 0 rgba(0,0,0,0.18)', fontFamily: S.hand, color: INK}}>
    <div style={{position: 'absolute', left: 185, top: -22, width: 56, height: 56, borderRadius: '50%', background: RED, border: `4px solid ${INK}`, boxShadow: 'inset -6px -6px 0 rgba(0,0,0,0.2)'}} />
    <div style={{fontFamily: 'Anton, Impact', fontSize: 58, lineHeight: 1}}>{n}</div><div style={{fontWeight: 700, fontSize: 40, lineHeight: 1.12, marginTop: 6}}>{q}</div>
    <div style={{fontFamily: S.bold, fontWeight: 800, fontSize: 25, marginTop: 12, color: '#444'}}>{a}</div></div>;

export const Post028: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(90deg, #d8dde4 0%, #f2f4f7 45%, #e2e6ec 100%)', overflow: 'hidden'}}>
  <div style={{position: 'absolute', right: 12, top: 300, width: 30, height: 520, borderRadius: 17, background: 'linear-gradient(90deg, #9aa2ac, #e8ecf0, #9aa2ac)', border: `4px solid #6a727c`}} />
  <Badge x={34} y={30} />
  <Title size={84}>BUY THE <span style={{color: '#2a7ad8'}}>PROTECTION</span><br />PLAN? ASK 3 THINGS 🛡️</Title>
  <Sticky x={60} y={330} rot={-3} bg="#fff27a" n="1." q="Does the maker's warranty already cover it?" a="Many products come with one – read the box." />
  <Sticky x={530} y={380} rot={3} bg="#ffb8d8" n="2." q="Does my credit card add warranty protection?" a="Some cards extend warranties – check your card's benefits." />
  <Sticky x={110} y={760} rot={2} bg="#9ae8c0" n="3." q="Could I replace it from my emergency fund?" a="Then you're already insured – keep the plan money." />
  <div style={{position: 'absolute', left: 590, width: 410, top: 800, padding: '18px 20px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 29, color: '#fff', lineHeight: 1.25, transform: 'rotate(-2deg)'}}>
    Plans are priced so the <span style={{color: GOLD}}>seller</span> profits. Big, pricey, fragile stuff? <span style={{color: GREEN}}>Read the terms</span> before you say yes.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p28f" x={900} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;

export const Post029: React.FC = () => {
  const H = 590, max = 75063, base = 1100;
  const col = (x: number, v: number, c: string, label: string, sub: string) => { const h = H * v / max;
    return <g><rect x={x} y={base - h} width={240} height={h} fill={c} stroke={INK} strokeWidth={7} rx={10} />
      <text x={x + 120} y={base - h - 24} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={INK}>{'$' + v.toLocaleString('en-US')}</text>
      <text x={x + 120} y={base + 52} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={INK}>{label}</text>
      <text x={x + 120} y={base + 90} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={800} fontSize={26} fill="#555">{sub}</text></g>; };
  return <AbsoluteFill style={{background: '#fbfbf6', backgroundImage: 'linear-gradient(#d8e4f0 2px, transparent 2px), linear-gradient(90deg, #d8e4f0 2px, transparent 2px)', backgroundSize: '40px 40px', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <Title size={92}>THE <span style={{color: RED}}>"TINY" 1% FEE</span><br />THAT EATS $17,600</Title>
    <div style={{position: 'absolute', left: 60, top: 320, padding: '8px 18px', background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: INK}}>💵 $10,000 · 30 years · example 7% a year</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <line x1={60} y1={1100} x2={1020} y2={1100} stroke={INK} strokeWidth={8} />
      {col(110, 57435, '#ff8a7a', '1% FEE', '')}
      {col(440, 75063, '#7adca0', '0.05% FEE', '')}
      <line x1={720} y1={1100 - 590} x2={720} y2={1100 - 590 * 57435 / 75063} stroke={RED} strokeWidth={8} strokeDasharray="14 10" />
      <text x={738} y={1100 - 590 * 0.885} fontFamily="Anton, Impact" fontSize={56} fill={RED}>−$17,628</text>
      <text x={738} y={1100 - 590 * 0.885 + 40} fontFamily="Montserrat, sans-serif" fontWeight={800} fontSize={24} fill={INK}>fees + the growth</text>
      <text x={738} y={1100 - 590 * 0.885 + 70} fontFamily="Montserrat, sans-serif" fontWeight={800} fontSize={24} fill={INK}>they never had</text>
      <Character id="p29f" x={905} y={1250} R={70} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'shock', at: -1}} talk={0} clipY={1262} /></svg>
    <div style={{position: 'absolute', left: 60, width: 720, top: 1205, fontFamily: S.bold, fontWeight: 800, fontSize: 23, color: '#555'}}>Example maths, not a prediction. Look for the fund's "expense ratio".</div>
    <Footer />
  </AbsoluteFill>;
};
