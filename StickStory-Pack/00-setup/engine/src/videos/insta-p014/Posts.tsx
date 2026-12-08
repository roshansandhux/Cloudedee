// Instagram image posts for 2026-12-08 (4:5, 1080×1350). New layouts:
// p014 = balance scale "The cheap one costs MORE" – cost per use: $30 shoes lasting 6 months = $60/yr vs $90 lasting 3 years = $30/yr (checked).
// p015 = store floor plan with 5 numbered pins "5 tricks stores use on you" – staples at the back, eye-level pricing, end-of-aisle displays,
//        .99 charm pricing, checkout impulse buys (widely reported retail design). Defence: list + budget.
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

export const Post014: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #e8f0ff 0%, #c8d8f8 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 104, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>
    THE "CHEAP" ONE<br />COSTS <span style={{color: RED}}>MORE</span> 👟</div>
  <svg width={1080} height={1350} style={{position: 'absolute'}}>
    <rect x={520} y={420} width={40} height={460} fill="#8a6a3a" stroke={INK} strokeWidth={7} /><path d="M440,900 L640,900 L600,860 L480,860Z" fill="#6a4a2a" stroke={INK} strokeWidth={7} />
    <g transform="rotate(10 540 420)"><rect x={150} y={410} width={780} height={22} rx={10} fill="#a8885a" stroke={INK} strokeWidth={7} />
      <line x1={250} y1={432} x2={200} y2={560} stroke={INK} strokeWidth={5} /><line x1={250} y1={432} x2={300} y2={560} stroke={INK} strokeWidth={5} />
      <line x1={830} y1={432} x2={780} y2={560} stroke={INK} strokeWidth={5} /><line x1={830} y1={432} x2={880} y2={560} stroke={INK} strokeWidth={5} /></g>
    <circle cx={540} cy={420} r={26} fill={GOLD} stroke={INK} strokeWidth={7} />
  </svg>
  {[[60, 520, '#ffe0de', '👟', '$30 shoes', 'last 6 months', '= $60/YEAR', RED], [690, 400, '#d8f5e2', '🥾', '$90 shoes', 'last 3 years', '= $30/YEAR', '#1f9a4a']].map(([x, y, bg, e, a, b, c, col]: any) =>
    <div key={a} style={{position: 'absolute', left: x, top: y, width: 330, padding: '16px 10px', background: bg, border: `8px solid ${INK}`, borderRadius: 26, textAlign: 'center', fontFamily: S.bold, color: INK}}>
      <div style={{fontSize: 90}}>{e}</div><div style={{fontWeight: 900, fontSize: 38}}>{a}</div><div style={{fontWeight: 800, fontSize: 28, color: '#5a6478'}}>{b}</div>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 58, color: col}}>{c}</div></div>)}
  <div style={{position: 'absolute', left: 50, width: 700, top: 960, padding: '18px 24px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 31, color: '#fff', lineHeight: 1.25}}>
    Before you buy, do the math: <span style={{color: GOLD}}>price ÷ how long it lasts</span>. That's the real price. (Only works if you can afford the good one – that's why a savings cushion matters.)</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <g transform="translate(1800 0) scale(-1 1)"><Character id="p14f" x={900} y={1240} R={84} L={FINN_GREEN} pose={P2.think} expr={{e: 'focused', at: -1}} talk={0} clipY={1262} /></g></svg>
  <Footer />
</AbsoluteFill>;

export const Post015: React.FC = () => {
  const pins: [number, number, string, string][] = [[760, 400, 'Milk & bread at the BACK', 'so you walk past everything'], [210, 520, 'Pricey brands at EYE LEVEL', 'deals hide down low'],
    [760, 640, 'END-OF-AISLE displays', 'look like deals – often aren\'t'], [320, 760, '$X.99 prices', '$3.99 feels like $3'], [600, 880, 'Candy at the CHECKOUT', 'last-second impulse buys']];
  return <AbsoluteFill style={{background: '#f6efe2', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>
      5 TRICKS STORES<br /><span style={{color: RED}}>USE ON YOU</span> 🛒</div>
    <svg width={1080} height={1350} style={{position: 'absolute'}}>
      <rect x={60} y={300} width={960} height={680} rx={24} fill="#fff" stroke={INK} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={140 + i * 220} y={420} width={110} height={380} rx={10} fill="#e8dcc4" stroke={INK} strokeWidth={5} />)}
      <rect x={380} y={312} width={320} height={60} rx={10} fill="#bfe6ff" stroke={INK} strokeWidth={5} /><text x={540} y={352} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK}>🥛 DAIRY & BREAD</text>
      <rect x={420} y={920} width={240} height={50} rx={10} fill="#ffd0d0" stroke={INK} strokeWidth={5} /><text x={540} y={955} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill={INK}>🧾 CHECKOUT</text>
      {pins.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0,0 C-30,-40 -30,-80 0,-80 C30,-80 30,-40 0,0Z" fill={RED} stroke={INK} strokeWidth={5} /><text x={0} y={-45} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill="#fff">{i + 1}</text></g>)}
    </svg>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1000, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 18px', fontFamily: S.bold, color: INK}}>
      {pins.map(([, , a, b], i) => <div key={a} style={{fontSize: 24, lineHeight: 1.15, gridColumn: i === 4 ? 'span 2' : undefined}}><b style={{color: RED}}>{i + 1}.</b> <b>{a}</b> – {b}</div>)}</div>
    <div style={{position: 'absolute', left: 60, top: 1205, padding: '6px 16px', background: GREEN, border: `5px solid ${INK}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>🛡️ Your shield: a list + a budget</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p15f" x={960} y={1300} R={64} L={FINN_GREEN} pose={P2.point} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer />
  </AbsoluteFill>;
};
