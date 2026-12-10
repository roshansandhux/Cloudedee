// Instagram image posts for 2026-12-10 (4:5, 1080×1350). New layouts:
// p018 = phone with a fake scam text + 4 numbered red flags (FTC "4 signs that it's a scam": pretends to be from an organization you know,
//        says there's a problem or a prize, pressures you to act immediately, tells you to pay in a specific way – gift card, wire, crypto).
// p019 = year calendar poster: 365 dots = "$6 a day" → $180/month (6×30) → $2,190/year (6×365) (checked). Fix: log every purchase for 30 days.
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
const Num: React.FC<{n: number; x: number; y: number}> = ({n, x, y}) => <div style={{position: 'absolute', left: x, top: y, width: 56, height: 56, borderRadius: 28, background: RED, border: `5px solid ${INK}`, color: '#fff', fontFamily: 'Anton, Impact', fontSize: 34, textAlign: 'center', lineHeight: '46px'}}>{n}</div>;

export const Post018: React.FC = () => {
  const flags: [string, string][] = [['Pretends to be someone you know', 'a bank, the government, a big company'], ['Says there\'s a PROBLEM (or a prize)', '"account locked", "you won!"'],
    ['Pushes you to act NOW', 'fake deadlines, threats'], ['Wants a WEIRD way to pay', 'gift cards, wire transfer, crypto']];
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffe8e4 0%, #ffc8c0 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <Title size={104}>4 SIGNS IT'S A <span style={{color: RED}}>SCAM</span> 🚩</Title>
    {/* phone */}
    <div style={{position: 'absolute', left: 60, top: 250, width: 430, height: 820, background: '#1a1a24', border: `8px solid ${INK}`, borderRadius: 56, padding: 18, boxSizing: 'border-box'}}>
      <div style={{width: '100%', height: '100%', background: '#f2f2f7', borderRadius: 40, padding: '24px 18px', boxSizing: 'border-box', fontFamily: S.bold, color: INK}}>
        <div style={{textAlign: 'center', fontWeight: 900, fontSize: 24, color: '#5a5a6a'}}>"Nat1onal Bank" ✓?</div>
        <div style={{textAlign: 'center', fontWeight: 700, fontSize: 18, color: '#8a8a9a', marginBottom: 18}}>Text Message · 2:14 AM</div>
        <div style={{position: 'relative', background: '#e2e2ea', borderRadius: 26, padding: '18px 18px', fontWeight: 700, fontSize: 27, lineHeight: 1.3}}>
          This is <b>your bank</b>. ⚠️ Your account is <b>LOCKED</b>. Pay a <b>$200 fee in gift cards</b> within <b>1 HOUR</b> or lose all your money. Do not call the branch.</div>
      </div></div>
    <Num n={1} x={40} y={420} /><Num n={2} x={440} y={470} /><Num n={3} x={440} y={570} /><Num n={4} x={40} y={540} />
    <div style={{position: 'absolute', left: 520, right: 40, top: 270, display: 'flex', flexDirection: 'column', gap: 16}}>
      {flags.map(([a, b], i) => <div key={a} style={{padding: '12px 16px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 20, fontFamily: S.bold, color: INK, boxShadow: '0 8px 0 rgba(0,0,0,0.2)'}}>
        <div style={{fontWeight: 900, fontSize: 30, lineHeight: 1.1}}><span style={{color: RED}}>🚩 {i + 1}.</span> {a}</div><div style={{fontWeight: 700, fontSize: 23, color: '#6a5a60', marginTop: 4}}>{b}</div></div>)}</div>
    <div style={{position: 'absolute', left: 50, width: 640, top: 1100, padding: '14px 20px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: '#fff', lineHeight: 1.25}}>
      🛡️ Don't reply or click. <span style={{color: GOLD}}>Call the official number yourself.</span></div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p18f" x={910} y={1250} R={76} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'worried', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer />
  </AbsoluteFill>;
};

export const Post019: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #102a24 0%, #0a1a18 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={112}><span style={{color: GOLD}}>$6</span> A DAY = <span style={{color: RED}}>$2,190</span></Title>
  <div style={{position: 'absolute', left: 30, right: 30, top: 222, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: '#bfe8d8'}}>one snack or coffee a day for a year ☕ (🔴 = every 30 days)</div>
  <svg width={1080} height={1350} style={{position: 'absolute'}}>
    <rect x={60} y={290} width={960} height={560} rx={26} fill="#f6f2e4" stroke={INK} strokeWidth={8} />
    {Array.from({length: 365}, (_, i) => { const c = i % 25, r = Math.floor(i / 25); return <circle key={i} cx={110 + c * 36.5} cy={335 + r * 34} r={13} fill={i % 30 === 29 ? RED : GOLD} stroke={INK} strokeWidth={2.5} />; })}
  </svg>
  <div style={{position: 'absolute', left: 60, right: 60, top: 870, display: 'flex', gap: 16}}>
    {[['$6', 'a day', GOLD], ['$180', 'a month (×30)', '#ffa87a'], ['$2,190', 'a year (×365)', RED]].map(([a, b, c]) => <div key={a} style={{flex: 1, padding: '12px 8px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 20, textAlign: 'center', fontFamily: S.bold, color: INK}}>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 66, color: c === GOLD ? '#c8900a' : c}}>{a}</div><div style={{fontWeight: 800, fontSize: 25}}>{b}</div></div>)}</div>
  <div style={{position: 'absolute', left: 50, width: 660, top: 1060, padding: '16px 22px', background: GREEN, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 900, fontSize: 31, color: INK, lineHeight: 1.25}}>
    📓 Try it: write down every purchase for 30 days. You can't plug a leak you can't see.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p19f" x={910} y={1250} R={76} L={FINN_GREEN} pose={P2.point} expr={{e: 'shock', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer color="#fff" />
</AbsoluteFill>;
