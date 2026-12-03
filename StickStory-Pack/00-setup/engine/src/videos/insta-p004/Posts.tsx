// Instagram image posts for 2026-12-03 (4:5, 1080×1350). New layouts (variety rule):
// p004 = 3-panel comic "Pay yourself FIRST" – $1,500 paycheck → 10% = $150 auto-saved; 26 bi-weekly paychecks = $3,900 a year (checked).
// p005 = myth vs fact split rows "3 investing myths keeping you broke" – fractional shares let many brokers/apps start from $1–$5;
//        an S&P 500 index fund spreads money over ~500 large US companies; in the US a parent can open a custodial account (UTMA/UGMA) for a teen.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../../styles/stickstory/core';
import {Character, Look2, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';

const INK = '#17110d', NAVY = '#14234a', GOLD = '#ffcf3a', RED = '#ff3b30', GREEN = '#3fd17a';
const FINN_GREEN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#3fd17a', '#1f8a4a', '#8af0b0'], outfit: 'tshirt', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
const Badge: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x, top: y, padding: '6px 18px', background: '#ffe600', border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>FINNOMICS</div>;
const Footer: React.FC<{dark?: boolean}> = ({dark}) => <div style={{position: 'absolute', left: 30, right: 30, top: 1270, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: S.bold, fontWeight: 800, fontSize: 25, color: dark ? '#fff' : NAVY}}>
  <span>@finnomics_yt · not financial advice (I'm 14) 😅</span><span style={{padding: '6px 14px', background: GOLD, border: `4px solid ${INK}`, borderRadius: 12, color: INK}}>🔗 more videos: link in bio</span></div>;

const Panel: React.FC<{x: number; y: number; w: number; h: number; n: number; bg: string; title: string; children: React.ReactNode}> = ({x, y, w, h, n, bg, title, children}) =>
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: bg, border: `8px solid ${INK}`, borderRadius: 18, overflow: 'hidden', boxShadow: `8px 8px 0 ${INK}`}}>
    <div style={{position: 'absolute', left: 14, top: 12, width: 56, height: 56, borderRadius: 28, background: GOLD, border: `5px solid ${INK}`, textAlign: 'center', lineHeight: '46px', fontFamily: 'Anton, Impact', fontSize: 40, color: INK}}>{n}</div>
    <div style={{position: 'absolute', left: 84, top: 18, right: 14, fontFamily: 'Anton, Impact', fontSize: 44, color: INK, lineHeight: 1}}>{title}</div>
    {children}</div>;

export const Post004: React.FC = () => <AbsoluteFill style={{background: '#fff3d6', overflow: 'hidden'}}>
  <svg width={1080} height={1350} style={{position: 'absolute'}}>{Array.from({length: 300}, (_, i) => <circle key={i} cx={(i % 20) * 56 + ((i / 20) | 0) % 2 * 28} cy={((i / 20) | 0) * 92} r={6} fill="#ffd98a" />)}</svg>
  <Badge x={34} y={30} />
  <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 104, lineHeight: 1, color: '#fff', WebkitTextStroke: '9px #0a0608', paintOrder: 'stroke fill', textShadow: '0 8px 0 #0a0608', transform: 'rotate(-1.5deg)'}}>
    PAY YOURSELF <span style={{color: GREEN}}>FIRST</span>,<br />NOT LAST 💸</div>
  <Panel x={40} y={340} w={480} h={420} n={1} bg="#bfe6ff" title="PAYDAY!">
    <div style={{position: 'absolute', left: 30, right: 30, top: 110, padding: '18px 20px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 14, fontFamily: S.bold, color: INK}}>
      <div style={{fontWeight: 800, fontSize: 30}}>🏦 Paycheck</div><div style={{fontFamily: 'Anton, Impact', fontSize: 92, color: '#1f9a4a'}}>+$1,500</div></div>
    <div style={{position: 'absolute', left: 30, bottom: 26, fontFamily: S.hand, fontWeight: 700, fontSize: 34, color: NAVY}}>💭 "Ooh, new shoes…"</div></Panel>
  <Panel x={560} y={340} w={480} h={420} n={2} bg="#c9f5d6" title="AUTO-SAVE 10%">
    <div style={{position: 'absolute', left: 30, right: 30, top: 120, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'Anton, Impact', color: INK}}>
      <div style={{fontSize: 64}}>$150</div><div style={{fontSize: 70}}>➡️</div><div style={{padding: '10px 14px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 30}}>🔒 Savings</div></div>
    <div style={{position: 'absolute', left: 30, right: 30, bottom: 26, fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: NAVY}}>automatic, the same day – before you can spend it</div></Panel>
  <Panel x={40} y={800} w={1000} h={340} n={3} bg="#ffe0ec" title="SPEND THE REST, GUILT-FREE">
    <div style={{position: 'absolute', left: 30, top: 100, width: 560, fontFamily: S.bold, color: INK}}>
      <div style={{fontWeight: 800, fontSize: 34}}>Paid every 2 weeks?</div>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 70, lineHeight: 1.1}}>$150 × 26 = <span style={{color: '#1f9a4a'}}>$3,900</span></div>
      <div style={{fontWeight: 800, fontSize: 34}}>saved in one year 🎉</div></div></Panel>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p4f" x={850} y={1150} R={92} L={FINN_GREEN} pose={P2.armsUp} expr={{e: 'laugh', at: -1}} talk={0} clipY={1132} /></svg>
  <div style={{position: 'absolute', left: 50, width: 640, top: 1170, textAlign: 'left', fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: NAVY}}>📌 Save this for your next payday!</div>
  <Footer />
</AbsoluteFill>;

export const Post005: React.FC = () => {
  const rows: [string, string][] = [
    ["You need lots of money to start investing", 'Many apps let you buy a slice of a stock (fractional shares) from $1–$5'],
    ['Investing is just gambling', 'An S&P 500 index fund spreads your money across ~500 big companies'],
    ["You're too young to invest", 'In the US a parent can open a custodial account for you'],
  ];
  return <AbsoluteFill style={{background: `linear-gradient(160deg, ${NAVY} 0%, #1d3a6a 100%)`, overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 96, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 96, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>
      3 INVESTING MYTHS<br /><span style={{color: RED}}>KEEPING YOU BROKE</span> 🚫</div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 330, display: 'flex', fontFamily: 'Anton, Impact', fontSize: 46, textAlign: 'center'}}>
      <div style={{flex: 1, color: RED}}>❌ MYTH</div><div style={{flex: 1.15, color: GREEN}}>✅ FACT</div></div>
    {rows.map(([m, f], i) => <div key={m} style={{position: 'absolute', left: 40, right: 40, top: 400 + i * 255, height: 230, display: 'flex', gap: 18}}>
      <div style={{flex: 1, padding: '20px 22px', background: '#ffe3e1', border: `7px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 34, color: INK, position: 'relative', lineHeight: 1.2}}>
        <s style={{textDecorationColor: RED, textDecorationThickness: 5}}>{m}</s></div>
      <div style={{flex: 1.15, padding: '20px 22px', background: '#dcf8e4', border: `7px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 33, color: INK, lineHeight: 1.2}}>{f}</div></div>)}
    <div style={{position: 'absolute', left: 40, top: 1175, width: 760, fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: GOLD, lineHeight: 1.2}}>Investing can still lose money – start small, learn first, never with money you need soon.</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <g transform="translate(1810 0) scale(-1 1)"><Character id="p5f" x={905} y={1240} R={82} L={FINN_GREEN} pose={P2.point} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></g></svg>
    <Footer dark />
  </AbsoluteFill>;
};
