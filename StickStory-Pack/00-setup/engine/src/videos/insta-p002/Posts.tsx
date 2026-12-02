// Instagram image posts for 2026-12-02 (4:5, 1080×1350). Different layouts from p001 (donut on sunburst):
// p002 = notebook paper + marker bars ("What makes your credit score") – FICO categories & weights from myFICO.com:
//        payment history 35%, amounts owed 30%, length of credit history 15%, new credit 10%, credit mix 10%.
// p003 = pay stub on dark navy ("Why is my first paycheck smaller?") – US employee FICA: Social Security 6.2% + Medicare 1.45%
//        = 7.65%; 20 h × $15 = $300 → −$18.60 −$4.35 = $277.05 before any income tax (checked in python).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../../styles/stickstory/core';
import {Character, Look2, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';

const INK = '#17110d', NAVY = '#14234a', TEAL = '#2fd3b8', GOLD = '#ffcf3a', RED = '#ff3b30', GREEN = '#3fd17a';
const FINN_GREEN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#3fd17a', '#1f8a4a', '#8af0b0'], outfit: 'tshirt', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
const Badge: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x, top: y, padding: '6px 18px', background: '#ffe600', border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>FINNOMICS</div>;
const Foot: React.FC<{color: string; y?: number}> = ({color, y = 1292}) => <div style={{position: 'absolute', left: 40, top: y, fontFamily: S.bold, fontWeight: 800, fontSize: 26, color}}>@finnomics_yt · not financial advice (I'm 14) 😅</div>;

export const Post002: React.FC = () => {
  const rows: [number, string, string, string][] = [[35, 'Payment history', 'pay on time, every time', '#ff5a5a'], [30, 'Amounts owed', 'keep card balances low', '#ff9a2a'],
    [15, 'Length of history', 'older accounts help', '#2fb8e8'], [10, 'New credit', "don't open lots at once", '#a66bff'], [10, 'Credit mix', 'different types of credit', '#2fbf71']];
  return <AbsoluteFill style={{background: '#fdf8ea', overflow: 'hidden'}}>
    <svg width={1080} height={1350} style={{position: 'absolute'}}>
      {Array.from({length: 26}, (_, i) => <line key={i} x1={0} y1={120 + i * 50} x2={1080} y2={120 + i * 50} stroke="#b8d4f0" strokeWidth={3} />)}
      <line x1={110} y1={0} x2={110} y2={1350} stroke="#f2a0a0" strokeWidth={4} />
      {[200, 600, 1000].map((y) => <circle key={y} cx={50} cy={y} r={20} fill="#e8e0cc" stroke="#c8bea8" strokeWidth={3} />)}
    </svg>
    <Badge x={140} y={36} />
    <div style={{position: 'absolute', right: 40, top: 40, fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: NAVY, transform: 'rotate(4deg)'}}>📌 save for later</div>
    <div style={{position: 'absolute', left: 140, right: 40, top: 110, fontFamily: S.hand, fontWeight: 700, fontSize: 92, lineHeight: 1.05, color: NAVY}}>
      What makes your<br /><span style={{background: 'linear-gradient(transparent 55%, #ffe27a 55%)', padding: '0 10px'}}>credit score?</span> 🤔</div>
    {rows.map(([pct, name, tip, col], i) => <div key={name} style={{position: 'absolute', left: 140, top: 370 + i * 146, width: 880}}>
      <div style={{display: 'flex', alignItems: 'baseline', fontFamily: S.bold, color: NAVY}}><span style={{fontWeight: 900, fontSize: 44, marginRight: 16}}>{name}</span><span style={{fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: '#5a6478'}}>{tip}</span></div>
      <svg width={880} height={80} style={{overflow: 'visible'}}>
        <path d={`M4,${20 + (i % 2) * 3} Q${pct * 8.5},${12 - (i % 2) * 4} ${pct * 17},${22 + (i % 3)} L${pct * 17 - 6},${68 - (i % 2) * 3} Q${pct * 8.5},${74} 8,${66 + (i % 3)} Z`} fill={col} stroke={INK} strokeWidth={6} strokeLinejoin="round" opacity={0.92} />
        <text x={pct * 17 + 22} y={64} fontFamily="Anton, Impact" fontSize={62} fill={INK}>{pct}%</text></svg>
    </div>)}
    <div style={{position: 'absolute', left: 140, top: 1112, width: 600, padding: '12px 22px', background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, transform: 'rotate(-1.5deg)', fontFamily: S.hand, fontWeight: 700, fontSize: 31, color: NAVY, lineHeight: 1.2}}>
      👉 #1 move: <b>never miss a payment</b>. Autopay at least the minimum!</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}><g transform="translate(1760 0) scale(-1 1)">
      <Character id="p2f" x={880} y={1235} R={100} L={FINN_GREEN} pose={P2.think} expr={{e: 'focused', at: -1}} talk={0} clipY={1350} /></g></svg>
    <div style={{position: 'absolute', left: 140, top: 1258, fontFamily: S.bold, fontWeight: 700, fontSize: 22, color: '#6a7488'}}>Source: myFICO.com (FICO® Score categories)</div>
    <Foot color={NAVY} y={1300} />
  </AbsoluteFill>;
};

export const Post003: React.FC = () => <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 60%, #1d4f7a 0%, ${NAVY} 60%, #0a1228 100%)`, overflow: 'hidden'}}>
  <svg width={1080} height={1350} style={{position: 'absolute'}}>{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 151) % 1350} r={3 + (i % 3)} fill="rgba(47,211,184,0.35)" />)}</svg>
  <Badge x={36} y={32} />
  <div style={{position: 'absolute', left: 30, right: 30, top: 100, textAlign: 'center', fontFamily: 'Anton, Impact, sans-serif', fontSize: 110, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '9px #0a0608', paintOrder: 'stroke fill', textShadow: '0 8px 0 #0a0608'}}>
    WHY IS MY PAYCHECK<br /><span style={{color: GOLD}}>SMALLER?!</span> 😩</div>
  {/* pay stub */}
  <div style={{position: 'absolute', left: 60, top: 360, width: 640, padding: '26px 34px 22px', background: '#fffdf6', border: `7px solid ${INK}`, borderRadius: 10, transform: 'rotate(-2.5deg)', boxShadow: '0 18px 0 rgba(0,0,0,0.4)', fontFamily: S.bold, color: INK}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 36}}><span>🧾 PAY STUB</span><span style={{color: '#7a7a86', fontSize: 26}}>US · first job</span></div>
    <div style={{borderTop: '4px dashed #bbb', margin: '14px 0'}} />
    {([['Gross pay', '20 h × $15', '$300.00', INK], ['Social Security', '6.2%', '−$18.60', RED], ['Medicare', '1.45%', '−$4.35', RED], ['Income tax', 'depends on you', '−$ ?', RED]] as const).map(([a, b, c, col]) =>
      <div key={a} style={{display: 'flex', alignItems: 'baseline', marginBottom: 10}}><span style={{fontWeight: 900, fontSize: 36, flex: 1}}>{a} <span style={{fontWeight: 700, fontSize: 24, color: '#7a7a86'}}>{b}</span></span><span style={{fontFamily: 'Anton, Impact', fontSize: 48, color: col}}>{c}</span></div>)}
    <div style={{borderTop: `5px solid ${INK}`, marginTop: 8, paddingTop: 12, display: 'flex', alignItems: 'baseline'}}><span style={{fontWeight: 900, fontSize: 40, flex: 1}}>Take-home</span><span style={{fontFamily: 'Anton, Impact', fontSize: 64, color: '#1f9a4a'}}>≤ $277.05</span></div>
  </div>
  {/* explainer stickies */}
  <div style={{position: 'absolute', left: 60, top: 1015, width: 600, padding: '16px 24px', background: TEAL, border: `6px solid ${INK}`, borderRadius: 20, transform: 'rotate(1.5deg)', fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: INK, lineHeight: 1.22}}>
    <b>Gross</b> = what you earned.<br /><b>Net</b> = what actually hits your bank. 🏦</div>
  <div style={{position: 'absolute', left: 60, top: 1170, width: 600, padding: '12px 24px', background: '#fff', border: `5px solid ${INK}`, borderRadius: 20, transform: 'rotate(-1deg)', fontFamily: S.hand, fontWeight: 700, fontSize: 31, color: NAVY, lineHeight: 1.2}}>
    🇨🇦 In Canada it's CPP + EI + income tax instead.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p3f" x={880} y={1200} R={112} L={FINN_GREEN} pose={P2.headGrab} expr={{e: 'shock', at: -1}} talk={0} sweat clipY={1350} /></svg>
  <div style={{position: 'absolute', left: 730, top: 420, width: 320, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: GOLD, transform: 'rotate(5deg)'}}>"Where did my<br />$22.95 go?!" 👀</div>
  <Foot color="rgba(255,255,255,0.85)" />
</AbsoluteFill>;
