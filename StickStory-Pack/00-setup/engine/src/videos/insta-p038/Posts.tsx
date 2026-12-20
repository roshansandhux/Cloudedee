// Instagram image posts for 2026-12-20 (4:5, 1080×1350). New layouts:
// p038 = navy "promo plan" board with two 12-month progress strips: $600 "0% if paid in full in 12 months" – Plan A $45/mo → $60 left at month 12 → interest from day one added;
//        Plan B $600 ÷ 11 ≈ $55/mo → paid off in month 11, $0 interest (EXAMPLE, python-checked; deferred-interest rule per CFPB guidance).
// p039 = drawn ATM machine screen: withdraw $20, ATM fee $3.00, your bank's fee $2.00 → $5 in fees = 25% of $20 (EXAMPLE fees) + 3 ways to avoid.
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

const Strip: React.FC<{title: string; sub: string; paid: number; color: string; end: string; endColor: string; bg: string}> = ({title, sub, paid, color, end, endColor, bg}) =>
  <div style={{marginTop: 22, padding: '18px 22px', background: bg, border: `7px solid ${INK}`, borderRadius: 24, fontFamily: S.bold, color: INK}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><div style={{fontFamily: 'Anton, Impact', fontSize: 50, color}}>{title}</div><div style={{fontWeight: 900, fontSize: 28}}>{sub}</div></div>
    <div style={{display: 'flex', gap: 6, marginTop: 10}}>{Array.from({length: 12}, (_, i) => <div key={i} style={{flex: 1, height: 62, borderRadius: 8, border: `4px solid ${INK}`, background: i < paid ? color : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 20, color: i < paid ? '#fff' : '#999'}}>{i + 1}</div>)}</div>
    <div style={{marginTop: 10, fontFamily: 'Anton, Impact', fontSize: 44, color: endColor}}>{end}</div></div>;

export const Post038: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #0e1a3a 0%, #1a2a5a 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={80}>"0% INTEREST" CAN COST<br />YOU <span style={{color: RED}}>ALL THE INTEREST</span></Title>
  <div style={{position: 'absolute', left: 50, right: 50, top: 300}}>
    <div style={{padding: '14px 20px', background: GOLD, border: `7px solid ${INK}`, borderRadius: 20, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 46, color: INK, transform: 'rotate(-1deg)'}}>$600 TV · 0% FOR 12 MONTHS*<div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 24}}>*if paid in FULL – if not, interest from day one gets added</div></div>
    <Strip title="❌ $45 A MONTH" sub="12 × $45 = $540" paid={12} color={RED} end="$60 LEFT AT MONTH 12 → 💥 ALL THE INTEREST" endColor={RED} bg="#ffe0de" />
    <Strip title="✅ $600 ÷ 11 ≈ $55" sub="months minus one" paid={11} color="#1f9a4a" end="PAID OFF IN MONTH 11 → $0 INTEREST" endColor="#1f9a4a" bg="#e0f8e8" />
  </div>
  <div style={{position: 'absolute', left: 50, width: 740, top: 1135, padding: '10px 18px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 20, fontFamily: S.bold, fontWeight: 800, fontSize: 25, color: INK, lineHeight: 1.3}}>
    🔁 Set autopay for the "÷ months − 1" amount. <span style={{color: '#888', fontSize: 21}}>(example numbers – read your terms)</span></div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p38f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'shock', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer color="#fff" />
</AbsoluteFill>;

export const Post039: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(160deg, #e8f0f8 0%, #c8d8e8 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={84}>A $5 FEE TO GET<br /><span style={{color: RED}}>YOUR OWN $20</span> 🏧</Title>
  <div style={{position: 'absolute', left: 110, right: 110, top: 300, height: 790, background: 'linear-gradient(180deg, #5a6a7a, #3a4a5a)', border: `8px solid ${INK}`, borderRadius: 30, boxShadow: '0 18px 0 rgba(0,0,0,0.25)'}}>
    <div style={{position: 'absolute', left: 40, right: 40, top: 30, height: 70, background: '#2a3a4a', border: `5px solid ${INK}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Anton, Impact', fontSize: 44, color: '#fff'}}>🏧 OTHER BANK ATM</div>
    <div style={{position: 'absolute', left: 50, right: 50, top: 130, height: 470, background: '#0a3a2a', border: `8px solid ${INK}`, borderRadius: 16, padding: '22px 30px', boxSizing: 'border-box', fontFamily: 'monospace', color: '#7affb0'}}>
      {[['WITHDRAW', '$20.00'], ['ATM FEE', '$3.00'], ['YOUR BANK FEE*', '$2.00']].map(([a, b], i) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontSize: 40, fontWeight: 700, marginTop: i ? 14 : 0, color: i ? '#ff8a80' : '#7affb0'}}><span>{a}</span><span>{b}</span></div>)}
      <div style={{borderTop: '4px dashed #7affb0', marginTop: 20, paddingTop: 14, display: 'flex', justifyContent: 'space-between', fontSize: 46, fontWeight: 900}}><span>FEES</span><span style={{color: '#ff5a5a'}}>$5.00</span></div>
      <div style={{marginTop: 18, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 84, color: '#ff5a5a'}}>= 25% OF $20 😳</div>
      <div style={{marginTop: 6, textAlign: 'center', fontSize: 22, color: '#9adfb8'}}>*some banks charge for out-of-network ATMs</div></div>
    <div style={{position: 'absolute', left: 150, right: 150, top: 640, height: 26, background: INK, borderRadius: 13}} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 690, display: 'flex', gap: 8}}>{['🏦 your bank\'s ATM', '💵 fewer, bigger trips', '🛒 cash back'].map((t) =>
      <div key={t} style={{flex: 1, padding: '10px 6px', background: '#d8f5e2', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 22, color: INK, textAlign: 'center'}}>{t}</div>)}</div></div>
  <div style={{position: 'absolute', left: 50, width: 740, top: 1140, padding: '10px 18px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 20, fontFamily: S.bold, fontWeight: 800, fontSize: 25, color: INK, lineHeight: 1.3}}>
    Fees differ by bank – check yours. <span style={{color: "#888", fontSize: 21}}>(example fees)</span></div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p39f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;
