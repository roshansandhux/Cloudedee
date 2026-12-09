// Instagram image posts for 2026-12-09 (4:5, 1080×1350). New layouts:
// p016 = staircase "A raise can't make you take home less" – EXAMPLE rates (labelled): first $50,000 at 10%, every dollar above at 20%.
//        $50,000 → tax $5,000 → keep $45,000; $55,000 → tax 5,000 + 1,000 = 6,000 → keep $49,000 (checked). Marginal brackets only tax the dollars inside each step.
// p017 = video-game level map "How to start building credit" – 5 levels (authorized user, secured/student card, small buy + pay IN FULL on time,
//        keep usage low (under ~30%), don't open many at once). General, widely published credit-bureau guidance.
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

export const Post016: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #fff4dc 0%, #ffd9a8 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={96}>A RAISE <span style={{color: RED}}>CAN'T</span> MAKE<br />YOU TAKE HOME LESS 💸</Title>
  <svg width={1080} height={1350} style={{position: 'absolute'}}>
    {/* two steps */}
    <rect x={60} y={640} width={480} height={320} fill="#bfe6ff" stroke={INK} strokeWidth={8} />
    <rect x={540} y={480} width={480} height={480} fill="#ffc6c0" stroke={INK} strokeWidth={8} />
    <text x={300} y={700} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill={INK}>STEP 1 · 10%</text>
    <text x={300} y={745} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={28} fill="#2a4a6a">your first $50,000</text>
    <text x={780} y={545} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill={INK}>STEP 2 · 20%</text>
    <text x={780} y={590} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={28} fill="#7a2a24">only dollars ABOVE $50,000</text>
  </svg>
  <div style={{position: 'absolute', left: 90, top: 790, width: 420, fontFamily: S.bold, color: INK, textAlign: 'center'}}>
    <div style={{fontWeight: 800, fontSize: 30}}>Earn <b>$50,000</b></div><div style={{fontWeight: 700, fontSize: 26, color: '#2a4a6a'}}>tax $5,000</div>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 52, color: '#1f6aa8'}}>KEEP $45,000</div></div>
  <div style={{position: 'absolute', left: 570, top: 640, width: 420, fontFamily: S.bold, color: INK, textAlign: 'center'}}>
    <div style={{fontWeight: 800, fontSize: 30}}>Raise to <b>$55,000</b></div><div style={{fontWeight: 700, fontSize: 26, color: '#7a2a24'}}>tax $5,000 + $1,000</div>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 52, color: '#1f9a4a'}}>KEEP $49,000 ✅</div>
    <div style={{fontWeight: 800, fontSize: 24, color: '#7a2a24', marginTop: 6}}>(the 20% only hits the extra $5,000)</div></div>
  <div style={{position: 'absolute', left: 50, width: 700, top: 990, padding: '16px 22px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: '#fff', lineHeight: 1.25}}>
    Tax brackets are <span style={{color: GOLD}}>steps, not a cliff</span>. A higher rate only applies to the dollars on the higher step.
    <div style={{fontSize: 22, color: '#aab6d6', marginTop: 6}}>*Example rates – real brackets differ by country & year.</div></div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p16f" x={920} y={1240} R={80} L={FINN_GREEN} pose={P2.point} expr={{e: 'happy', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;

export const Post017: React.FC = () => {
  const lv: [number, number, string, string][] = [[160, 1000, 'Become an authorized user', 'on a parent\'s card (if they pay on time)'], [500, 900, 'Get a starter card', 'secured or student – small limit'],
    [200, 740, 'Buy something small', 'then PAY IN FULL, ON TIME 🔁'], [540, 600, 'Keep usage LOW', 'use under ~30% of your limit'], [240, 450, 'Don\'t open many at once', 'patience = the cheat code ⏳']];
  const path = lv.map(([x, y], i) => `${i ? 'L' : 'M'}${x + 40},${y + 40}`).join(' ');
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #1d1446 0%, #2c1f6a 60%, #3a2a80 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <Title size={92}>HOW TO START<br /><span style={{color: GOLD}}>BUILDING CREDIT</span> 🎮</Title>
    <svg width={1080} height={1350} style={{position: 'absolute'}}>
      {[...Array(40)].map((_, i) => <circle key={i} cx={(i * 263) % 1080} cy={300 + ((i * 137) % 900)} r={2 + (i % 3)} fill="#fff" opacity={0.35} />)}
      <path d={path} fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="22 18" strokeLinecap="round" opacity={0.75} />
      {lv.map(([x, y], i) => <g key={i}><circle cx={x + 40} cy={y + 40} r={44} fill={i === 4 ? GOLD : GREEN} stroke={INK} strokeWidth={7} />
        <text x={x + 40} y={y + 58} textAnchor="middle" fontFamily="Anton, Impact" fontSize={48} fill={INK}>{i + 1}</text></g>)}
      <text x={850} y={420} textAnchor="middle" fontSize={90}>🏆</text>
      <text x={850} y={470} textAnchor="middle" fontFamily="Anton, Impact" fontSize={34} fill={GOLD}>GOOD CREDIT</text>
    </svg>
    {lv.map(([x, y, a, b], i) => <div key={a} style={{position: 'absolute', left: x + 100, top: y - 6, width: 380, padding: '8px 14px', background: '#fff', border: `5px solid ${INK}`, borderRadius: 16, fontFamily: S.bold, color: INK}}>
      <div style={{fontWeight: 900, fontSize: 27, lineHeight: 1.1}}>LV{i + 1}: {a}</div><div style={{fontWeight: 700, fontSize: 21, color: '#5a5070'}}>{b}</div></div>)}
    <div style={{position: 'absolute', left: 50, top: 1130, padding: '8px 18px', background: RED, border: `5px solid ${INK}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: '#fff'}}>☠️ Boss to avoid: paying only the minimum</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p17f" x={960} y={1240} R={70} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'happy', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer color="#fff" />
  </AbsoluteFill>;
};
