// Instagram image posts for 2026-12-12 (4:5, 1080×1350). New layouts:
// p022 = 12-month paycheck strip "Your tax refund is NOT a bonus": a little extra tax taken from each paycheck flows into one big "refund" at the end –
//        it's your own money returned without interest (a refund = overpaid tax). Options: adjust withholding (US Form W-4) or save it yourself. No numbers.
// p023 = store receipt "The real price of a payday loan": borrow $100, fee $15 per 2 weeks; 5 rollovers = $75 in fees, still owe $100 (checked);
//        APR ≈ 391% (15% × 365/14; CFPB: "almost 400%").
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
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export const Post022: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #e8f4ff 0%, #bcdcf6 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={96}>YOUR TAX REFUND<br />IS <span style={{color: RED}}>NOT</span> A BONUS 🧾</Title>
  <div style={{position: 'absolute', left: 50, right: 50, top: 330, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12}}>
    {MON.map((m) => <div key={m} style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 16, padding: '10px 6px', textAlign: 'center', fontFamily: S.bold, color: INK}}>
      <div style={{fontWeight: 900, fontSize: 24}}>{m}</div><div style={{fontSize: 40}}>💵</div><div style={{marginTop: 4, padding: '2px 0', background: '#ffe0de', border: `3px solid ${RED}`, borderRadius: 10, fontWeight: 900, fontSize: 20, color: RED}}>−extra</div></div>)}</div>
  <svg width={1080} height={1350} style={{position: 'absolute'}}><path d="M540,665 L540,715" stroke={INK} strokeWidth={10} /><path d="M505,705 L540,750 L575,705Z" fill={INK} /></svg>
  <div style={{position: 'absolute', left: 70, right: 70, top: 770, padding: '18px 22px', background: '#fff8d8', border: `8px solid ${INK}`, borderRadius: 26, textAlign: 'center', fontFamily: S.bold, color: INK}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 64}}>🎉 "REFUND!" = <span style={{color: RED}}>YOUR OWN MONEY</span></div><div style={{fontWeight: 900, fontSize: 32}}>returned a year later · interest paid to you: 0</div></div>
  <div style={{position: 'absolute', left: 50, width: 720, top: 1030, padding: '14px 20px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 29, color: '#fff', lineHeight: 1.25}}>
    Fix: <span style={{color: GOLD}}>adjust your withholding</span> (US: Form W-4) – or auto-save that extra yourself every payday.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p22f" x={930} y={1250} R={74} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;

export const Post023: React.FC = () => {
  const rows: [string, string, string?][] = [['Borrow (tonight)', '$100.00'], ['Fee – week 2', '$15.00', RED], ['Fee – week 4 (rollover)', '$15.00', RED], ['Fee – week 6 (rollover)', '$15.00', RED], ['Fee – week 8 (rollover)', '$15.00', RED], ['Fee – week 10 (rollover)', '$15.00', RED]];
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a1030 0%, #14081a 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <Title size={92}>THE <span style={{color: '#ff4ad8'}}>REAL</span> PRICE OF<br />A PAYDAY LOAN 🧾</Title>
    <div style={{position: 'absolute', left: 36, width: 590, top: 320, padding: '26px 26px 22px', background: '#fbf8f0', fontFamily: '"Courier New", monospace', color: INK, boxShadow: '0 16px 0 rgba(0,0,0,0.45)', transform: 'rotate(-2deg)', clipPath: 'polygon(0 0,100% 0,100% 100%,95% 98%,90% 100%,85% 98%,80% 100%,75% 98%,70% 100%,65% 98%,60% 100%,55% 98%,50% 100%,45% 98%,40% 100%,35% 98%,30% 100%,25% 98%,20% 100%,15% 98%,10% 100%,5% 98%,0 100%)'}}>
      <div style={{textAlign: 'center', fontWeight: 900, fontSize: 36}}>⚡ QUICK CASH CO. ⚡</div><div style={{textAlign: 'center', fontSize: 22, marginBottom: 12}}>$15 per $100 · every 2 weeks</div>
      {rows.map(([a, b, c]) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 24, padding: '5px 0', borderBottom: '2px dashed #bbb', color: c || INK}}><span>{a}</span><span>{b}</span></div>)}
      <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 31, marginTop: 12, color: RED}}><span>FEES PAID</span><span>$75.00</span></div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 31}}><span>STILL OWED</span><span>$100.00</span></div>
      <div style={{textAlign: 'center', marginTop: 14, fontSize: 22}}>*** thank you, come again (and again) ***</div></div>
    <div style={{position: 'absolute', left: 648, top: 430, width: 390, padding: '18px 14px', background: RED, border: `8px solid ${INK}`, borderRadius: 26, transform: 'rotate(6deg)', textAlign: 'center', fontFamily: S.bold, color: '#fff', boxShadow: '0 12px 0 rgba(0,0,0,0.4)'}}>
      <div style={{fontWeight: 900, fontSize: 30}}>THAT'S AN APR OF</div><div style={{fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1}}>≈391%</div><div style={{fontWeight: 800, fontSize: 22}}>15% × 365 ÷ 14<br />(CFPB: "almost 400%")</div></div>
    <div style={{position: 'absolute', left: 50, width: 720, top: 1050, padding: '14px 20px', background: GREEN, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 900, fontSize: 29, color: INK, lineHeight: 1.25}}>
      Try first: 🫙 a small rainy-day fund · 🏦 a credit union loan · 🤝 a payment plan</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p23f" x={930} y={1250} R={74} L={FINN_GREEN} pose={P2.point} expr={{e: 'shock', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer color="#fff" />
  </AbsoluteFill>;
};
