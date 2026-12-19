// Instagram image posts for 2026-12-19 (4:5, 1080×1350). New layouts:
// p036 = red-and-white candy-stripe wrapping paper with a big kraft gift tag "MY GIFT BUDGET": total $300 first, then per person
//        Mom 60 + Dad 60 + sister 40 + 3 friends × 25 + teacher 15 + buffer 50 = $300 (EXAMPLE, python-checked).
// p037 = wall calendar (month grid) with the due date circled red, autopay chip on the due date, reminder bells 7 and 2 days before. No fee amounts claimed.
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

export const Post036: React.FC = () => {
  const rows: [string, string][] = [['👩 Mom', '$60'], ['👨 Dad', '$60'], ['👧 Sister', '$40'], ['🧑‍🤝‍🧑 3 friends × $25', '$75'], ['🍎 Teacher', '$15'], ['🛟 Buffer (wrap, extras)', '$50']];
  return <AbsoluteFill style={{background: 'repeating-linear-gradient(135deg, #d8282e 0 60px, #f4f0ea 60px 120px)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 86, height: 200, background: 'rgba(10,6,8,0.55)', borderRadius: 26}} />
    <Title size={84}>PICK ONE NUMBER<br />BEFORE YOU SHOP 🎁</Title>
    <div style={{position: 'absolute', left: 110, right: 110, top: 315, height: 830, background: '#d8b88a', border: `8px solid ${INK}`, borderRadius: '30px 30px 30px 30px', clipPath: 'polygon(14% 0, 86% 0, 100% 9%, 100% 100%, 0 100%, 0 9%)', boxShadow: '0 20px 0 rgba(0,0,0,0.3)'}} />
    <div style={{position: 'absolute', left: 515, top: 335, width: 50, height: 50, borderRadius: '50%', background: '#f4f0ea', border: `6px solid ${INK}`}} />
    <div style={{position: 'absolute', left: 150, right: 150, top: 395, fontFamily: S.bold, color: INK}}>
      <div style={{textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 50}}>MY GIFT BUDGET</div>
      <div style={{textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 96, color: '#1f7a3a', lineHeight: 1}}>$300 <span style={{fontSize: 44}}>TOTAL</span></div>
      <div style={{textAlign: 'center', fontWeight: 900, fontSize: 24, color: '#5a3a1a'}}>step 1: the total · step 2: split it</div>
      {rows.map(([a, b]) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', marginTop: 4, padding: '2px 6px', borderBottom: '3px dashed #8a6a3a', fontFamily: S.hand, fontWeight: 700, fontSize: 34}}><span>{a}</span><span>{b}</span></div>)}
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 6, fontFamily: 'Anton, Impact', fontSize: 46}}><span>TOTAL</span><span style={{color: '#1f7a3a'}}>$300 ✅</span></div></div>
    <div style={{position: 'absolute', left: 40, width: 760, top: 1160, padding: '10px 18px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 20, fontFamily: S.bold, fontWeight: 800, fontSize: 25, color: INK, lineHeight: 1.3}}>
      💵 Pay with cash or debit. Money gone = list done. <span style={{color: '#888', fontSize: 21}}>(example numbers)</span></div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p36f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'happy', at: -1}} talk={0} clipY={1262} /></svg>
    <div style={{position: 'absolute', left: 30, right: 30, top: 1262, height: 70, background: 'rgba(10,6,8,0.6)', borderRadius: 16}} />
    <Footer color="#fff" />
  </AbsoluteFill>;
};

export const Post037: React.FC = () => {
  const due = 20, r7 = 13, r2 = 18;
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #fdf6e8 0%, #f0e4c8 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <Title size={84}>NEVER PAY A<br /><span style={{color: RED}}>LATE FEE</span> AGAIN ⏰</Title>
    <div style={{position: 'absolute', left: 60, right: 60, top: 305, height: 715, background: '#fff', border: `8px solid ${INK}`, borderRadius: 18, boxShadow: '0 16px 0 rgba(0,0,0,0.2)', overflow: 'hidden', fontFamily: S.bold, color: INK}}>
      <div style={{height: 80, background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Anton, Impact', fontSize: 50, color: '#fff'}}>MY BILL MONTH</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', padding: '10px 14px', gap: 6}}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} style={{textAlign: 'center', fontWeight: 900, fontSize: 24, color: '#888'}}>{d}</div>)}
        {Array.from({length: 35}, (_, i) => { const d = i - 1; const ok = d >= 1 && d <= 31;
          const isDue = d === due, rem = d === r7 || d === r2;
          return <div key={i} style={{position: 'relative', height: 104, border: `3px solid ${ok ? '#ddd' : 'transparent'}`, borderRadius: 10, background: isDue ? '#ffe0de' : rem ? '#fff6c8' : ok ? '#fafafa' : 'transparent'}}>
            {ok && <div style={{position: 'absolute', left: 8, top: 4, fontWeight: 900, fontSize: 26}}>{d}</div>}
            {isDue && <><div style={{position: 'absolute', left: -10, right: -10, top: -10, bottom: -10, border: `6px solid ${RED}`, borderRadius: '50%'}} /><div style={{position: 'absolute', left: 4, right: 4, bottom: 6, fontSize: 18, fontWeight: 900, color: RED, textAlign: 'center'}}>DUE</div></>}
            {rem && <div style={{position: 'absolute', left: 0, right: 0, bottom: 4, textAlign: 'center', fontSize: 40}}>🔔</div>}</div>; })}
      </div></div>
    {[['🔔', '7 days before: reminder #1', 700], ['🔔', '2 days before: reminder #2 – check balance', 780], ['🔁', 'AUTOPAY at least the minimum, on the due date', 860]].map(([e, t, y], i) => null)}
    <div style={{position: 'absolute', left: 40, width: 770, top: 1035, display: 'flex', flexDirection: 'column', gap: 6}}>
      {[['🔔', 'reminders 7 days + 2 days before'], ['🔁', 'autopay at least the minimum'], ['✅', 'pay the full balance yourself if you can']].map(([e, t], i) =>
        <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '4px 14px', background: i === 1 ? '#d8f5e2' : '#fff', border: `5px solid ${INK}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 24, color: INK}}><span style={{fontSize: 30}}>{e}</span>{t}</div>)}</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p37f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer />
  </AbsoluteFill>;
};
