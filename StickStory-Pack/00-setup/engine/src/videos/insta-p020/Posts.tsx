// Instagram image posts for 2026-12-11 (4:5, 1080×1350). New layouts:
// p020 = "odds ticket" poster: American roulette red = 18/38 ≈ 47.4% (not 50%), house keeps 2/38 ≈ 5.26%;
//        Powerball jackpot odds 1 in 292,201,338 (powerball.com). All checked with python.
// p021 = split screen "LOOKS rich vs IS rich" – left: new car payment, designer bag, new phone every year, card debt;
//        right: old car paid off, emergency fund, investing monthly, no card debt. Net worth = what you own – what you owe.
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
const Ticket: React.FC<{top: number; icon: string; head: string; big: string; sub: string; col: string}> = ({top, icon, head, big, sub, col}) =>
  <div style={{position: 'absolute', left: 60, width: 700, top, display: 'flex', background: '#fff8e8', border: `7px solid ${INK}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 12px 0 rgba(0,0,0,0.35)'}}>
    <div style={{width: 170, background: col, borderRight: `6px dashed ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100}}>{icon}</div>
    <div style={{flex: 1, padding: '18px 24px', fontFamily: S.bold, color: INK}}><div style={{fontWeight: 900, fontSize: 30}}>{head}</div>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 54, lineHeight: 1.1, color: col === GOLD ? '#b8800a' : col}}>{big}</div><div style={{fontWeight: 800, fontSize: 24, color: '#6a5a60'}}>{sub}</div></div></div>;

export const Post020: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #2a6a3a 0%, #0e3a1e 60%, #06200e 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={104}>THE HOUSE <span style={{color: GOLD}}>ALWAYS</span> WINS</Title>
  <div style={{position: 'absolute', left: 30, right: 30, top: 225, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 32, color: '#c8f0d0'}}>the odds they don't put on the poster</div>
  <Ticket top={290} icon="🔴" head="Bet on RED at roulette" big="47.4% – NOT 50%" sub="18 red of 38 slots · 2 green = the house's" col={RED} />
  <Ticket top={530} icon="🟢" head="The house keeps, on average" big="≈ $5.26 PER $100" sub="2 ÷ 38 = 5.26% – every bet, forever" col="#1f9a4a" />
  <Ticket top={770} icon="🎟️" head="Powerball jackpot odds" big="1 IN 292 MILLION" sub="1 in 292,201,338 (powerball.com)" col={GOLD} />
  <div style={{position: 'absolute', left: 50, width: 700, top: 1040, padding: '16px 22px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: '#fff', lineHeight: 1.25}}>
    If you play: <span style={{color: GOLD}}>fun money you can afford to lose</span>. Never savings, never borrowed. 🚫💳</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p20f" x={920} y={1250} R={80} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'shock', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer color="#fff" />
</AbsoluteFill>;

export const Post021: React.FC = () => {
  const L = [['🚗', 'New car on a payment'], ['👜', 'Designer bag on a card'], ['📱', 'New phone every year'], ['💳', 'Card balance never paid']];
  const Rr = [['🚙', 'Old car, paid off'], ['🛟', 'Emergency fund'], ['📈', 'Investing every month'], ['✅', 'Card paid in full']];
  const col = (items: string[][], bg: string, x: number, head: string, hc: string, foot: string) => <div style={{position: 'absolute', left: x, top: 260, width: 470, height: 740, background: bg, border: `8px solid ${INK}`, borderRadius: 28, padding: '20px 22px', boxSizing: 'border-box', fontFamily: S.bold, color: INK}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 66, color: hc, textAlign: 'center'}}>{head}</div>
    {items.map(([e, t]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '10px 14px', marginTop: 20}}><span style={{fontSize: 60}}>{e}</span><span style={{fontWeight: 900, fontSize: 31, lineHeight: 1.1}}>{t}</span></div>)}
    <div style={{marginTop: 22, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 46, color: hc}}>{foot}</div></div>;
  return <AbsoluteFill style={{background: 'linear-gradient(90deg, #ffd9d4 0 50%, #d4f5df 50% 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <Title size={98}>LOOKS RICH <span style={{color: GOLD}}>vs</span> IS RICH</Title>
    {col(L, '#ffeeea', 50, '😎 LOOKS RICH', RED, 'OWES A LOT 📉')}
    {col(Rr, '#eafff0', 560, '🙂 IS RICH', '#1f9a4a', 'OWNS A LOT 📈')}
    <div style={{position: 'absolute', left: 50, width: 700, top: 1040, padding: '14px 20px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: '#fff', lineHeight: 1.25}}>
      Rich = <span style={{color: GREEN}}>what you own</span> – <span style={{color: '#ff8a80'}}>what you owe</span>. Not what you wear.</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p21f" x={930} y={1250} R={74} L={FINN_GREEN} pose={P2.point} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer />
  </AbsoluteFill>;
};
