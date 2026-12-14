// Instagram image posts for 2026-12-14 (4:5, 1080×1350). New layouts:
// p026 = phone with banking-app notifications "A $4 coffee can cost $39": balance $3.00, coffee $4.00 → −$1.00, overdraft fee $35 → −$36 (4+35 = 39).
//        Facts: CFPB research – overdraft fees were typically about $35 at large banks; many banks have since cut or dropped them (check yours).
//        US Regulation E: ATM + one-time debit-card overdraft fees only if you opted in → you can opt out (declined, no fee). Fixes: opt out, low-balance alert, small buffer.
// p027 = café chalkboard menu "Every YES is a NO to something else" – opportunity cost trade-off pairs, no stats.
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
const Note: React.FC<{icon: string; title: string; body: string; time: string; red?: boolean}> = ({icon, title, body, time, red}) =>
  <div style={{display: 'flex', gap: 14, alignItems: 'center', margin: '12px 14px 0', padding: '14px 16px', background: red ? '#fff0ee' : '#ffffff', border: `4px solid ${red ? RED : '#c8ccd8'}`, borderRadius: 22, fontFamily: S.bold, color: INK}}>
    <div style={{width: 64, height: 64, borderRadius: 16, background: red ? RED : '#2a6ad8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36}}>{icon}</div>
    <div style={{flex: 1, textAlign: 'left'}}><div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 25}}><span>{title}</span><span style={{fontWeight: 700, fontSize: 21, color: '#888'}}>{time}</span></div>
      <div style={{fontWeight: 800, fontSize: 27, color: red ? RED : '#333'}}>{body}</div></div></div>;

export const Post026: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(160deg, #1a2a5a 0%, #0a1230 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={94}>A <span style={{color: GOLD}}>$4 COFFEE</span> CAN<br />COST <span style={{color: RED}}>$39</span> ☕</Title>
  <div style={{position: 'absolute', left: 60, top: 320, width: 600, height: 860, background: '#e8ecf4', border: `14px solid #0a0a10`, borderRadius: 60, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
    <div style={{height: 36, display: 'flex', justifyContent: 'center', alignItems: 'center'}}><div style={{width: 160, height: 22, background: '#0a0a10', borderRadius: 12}} /></div>
    <div style={{textAlign: 'center', fontFamily: S.bold, fontWeight: 800, fontSize: 64, color: INK}}>7:42</div>
    <Note icon="🏦" title="MyBank" body="Balance: $3.00" time="7:30" />
    <Note icon="☕" title="Card purchase" body="Coffee  −$4.00" time="7:41" />
    <Note icon="⚠️" title="Overdraft" body="Balance: −$1.00" time="7:41" red />
    <Note icon="💸" title="Overdraft fee" body="Fee  −$35.00  · balance −$36.00" time="7:42" red />
    <div style={{margin: '18px 14px 0', padding: '12px', background: '#fff8c8', border: `5px solid ${INK}`, borderRadius: 18, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 48, color: INK}}>COFFEE TOTAL: <span style={{color: RED}}>$39</span> 😵</div>
  </div>
  <div style={{position: 'absolute', left: 690, right: 34, top: 330, fontFamily: S.bold, color: '#fff'}}>
    <div style={{fontFamily: 'Anton, Impact', fontSize: 52, color: GOLD}}>3 FIXES</div>
    {[['🚫', 'US: opt OUT of overdraft for debit & ATM → just declined, no fee'], ['🔔', 'turn on a low-balance alert'], ['🪙', 'keep a small buffer you never touch']].map(([e, t]) =>
      <div key={t} style={{marginTop: 14, padding: '12px 14px', background: 'rgba(255,255,255,0.1)', border: '4px solid #fff', borderRadius: 18}}><div style={{fontSize: 44}}>{e}</div><div style={{fontWeight: 800, fontSize: 26, lineHeight: 1.2}}>{t}</div></div>)}
  </div>
  <div style={{position: 'absolute', left: 60, width: 640, top: 1188, fontFamily: S.bold, fontWeight: 800, fontSize: 21, lineHeight: 1.25, color: '#a8b8e0'}}>Example. ≈$35 was typical (CFPB); many banks have<br />cut or dropped overdraft fees – check yours.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p26f" x={900} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'worried', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer color="#fff" />
</AbsoluteFill>;

export const Post027: React.FC = () => {
  const rows: [string, string][] = [['☕ fancy coffee daily', '🎧 new headphones'], ['📱 new phone every year', '✈️ a trip with friends'], ['🍔 delivery every night', '🛟 an emergency fund'], ['🛍️ "just this once" ×100', '📈 starting to invest'], ['🎮 the newest console', '🚲 a bike you\'d really use']];
  return <AbsoluteFill style={{background: '#5a3a22', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 36, right: 36, top: 36, bottom: 110, background: 'radial-gradient(ellipse at 50% 40%, #3a4a40 0%, #1e2a24 100%)', border: '22px solid #8a5a32', borderRadius: 18, boxShadow: 'inset 0 0 40px rgba(0,0,0,0.6)'}} />
    <Badge x={70} y={74} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 150, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, color: '#f4f0e0'}}>
      <div style={{fontSize: 86, lineHeight: 1}}>Every <span style={{color: '#ffe066'}}>YES</span> is a <span style={{color: '#ff8a7a'}}>NO</span></div>
      <div style={{fontSize: 54}}>to something else ✨</div></div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 340, display: 'flex', justifyContent: 'space-between', fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: '#ffe066', borderBottom: '3px dashed #f4f0e0', paddingBottom: 8}}><span>you say YES to…</span><span style={{color: '#ff8a7a'}}>…you say NO to</span></div>
    {rows.map(([a, b], i) => <div key={a} style={{position: 'absolute', left: 90, right: 90, top: 420 + i * 120, display: 'flex', alignItems: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: '#f4f0e0'}}>
      <span style={{flex: 1}}>{a}</span><span style={{fontSize: 40, color: '#ffe066', padding: '0 14px'}}>→</span><span style={{flex: 1, textAlign: 'right'}}>{b}</span></div>)}
    <div style={{position: 'absolute', left: 90, width: 680, top: 1040, padding: '14px 20px', border: '4px solid #f4f0e0', borderRadius: 16, fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: '#f4f0e0', lineHeight: 1.2}}>
      Today's special: before you buy, ask <span style={{color: '#ffe066'}}>"what else could this money do?"</span></div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p27f" x={900} y={1250} R={72} L={FINN_GREEN} pose={P2.present} expr={{e: 'happy', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer color="#fff" />
  </AbsoluteFill>;
};
