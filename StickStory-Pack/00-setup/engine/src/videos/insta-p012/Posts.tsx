// Instagram image posts for 2026-12-07 (4:5, 1080×1350). New layouts:
// p012 = two snowy mountain paths "Avalanche vs Snowball" – avalanche = pay the HIGHEST interest rate first (saves the most interest);
//        snowball = pay the SMALLEST balance first (quick wins, motivation). Both: minimums on everything else. Example debts (illustrative):
//        Credit card $3,000 @ 24%, store card $400 @ 15%, car loan $5,000 @ 7%.
// p013 = two-bin sorting chart "Insurance or emergency fund?" – big, rare disasters → insurance; small, likely costs → emergency fund. General.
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

const Step: React.FC<{n: number; t: string; sub: string; c: string}> = ({n, t, sub, c}) => <div style={{display: 'flex', alignItems: 'center', margin: '10px 0', padding: '10px 14px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 18}}>
  <div style={{width: 52, height: 52, borderRadius: 26, background: c, border: `5px solid ${INK}`, textAlign: 'center', lineHeight: '42px', fontFamily: 'Anton, Impact', fontSize: 34, color: '#fff', marginRight: 14}}>{n}</div>
  <div style={{textAlign: 'left'}}><div style={{fontWeight: 900, fontSize: 30}}>{t}</div><div style={{fontWeight: 700, fontSize: 24, color: '#5a6478'}}>{sub}</div></div></div>;

export const Post012: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #bfe4ff 0%, #eef8ff 60%, #ffffff 100%)', overflow: 'hidden'}}>
  <svg width={1080} height={1350} style={{position: 'absolute'}}>
    <path d="M-50,1000 L300,420 L620,1000Z" fill="#9ab4d0" stroke={INK} strokeWidth={6} /><path d="M300,420 L380,550 L330,530 L300,580 L260,540 L220,560Z" fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M460,1000 L800,460 L1130,1000Z" fill="#a8c0d8" stroke={INK} strokeWidth={6} /><path d="M800,460 L880,590 L830,570 L800,620 L760,580 L720,600Z" fill="#fff" stroke={INK} strokeWidth={5} />
    {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 131) % 1080} cy={(i * 77) % 1300} r={5} fill="#fff" stroke="#c8d8e8" strokeWidth={2} />)}
  </svg>
  <Badge x={34} y={30} />
  <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>
    2 WAYS TO KILL DEBT<br /><span style={{color: '#5ab4ff'}}>AVALANCHE</span> vs <span style={{color: GOLD}}>SNOWBALL</span></div>
  {[['🏔️ AVALANCHE', 'highest interest first', 'saves the MOST money', '#2a6ad8', [['Card $3,000', '24% – most expensive'], ['Store card $400', '15%'], ['Car loan $5,000', '7%']]],
    ['⛄ SNOWBALL', 'smallest balance first', 'quick wins = motivation', '#e0a010', [['Store card $400', 'gone fast! 🎉'], ['Card $3,000', 'next'], ['Car loan $5,000', 'last']]]].map(([h, rule, why, c, steps]: any, k) =>
    <div key={h} style={{position: 'absolute', left: 40 + k * 520, top: 340, width: 480, padding: '20px 20px 14px', background: 'rgba(255,255,255,0.92)', border: `8px solid ${INK}`, borderRadius: 28, fontFamily: S.bold, color: INK, textAlign: 'center'}}>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 58, color: c}}>{h}</div><div style={{fontWeight: 900, fontSize: 32}}>{rule}</div>
      {steps.map(([t, sub]: any, i: number) => <Step key={t} n={i + 1} t={t} sub={sub} c={c} />)}
      <div style={{marginTop: 8, padding: '8px 0', background: c, border: `5px solid ${INK}`, borderRadius: 14, fontWeight: 900, fontSize: 30, color: '#fff'}}>{why}</div></div>)}
  <div style={{position: 'absolute', left: 40, width: 700, top: 1040, padding: '16px 22px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: '#fff', lineHeight: 1.25}}>
    Both work: pay the <span style={{color: GOLD}}>minimum on everything</span>, throw every extra dollar at #1, then roll it into #2. <span style={{fontSize: 22, color: '#c8d8f0'}}>(example debts)</span></div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p12f" x={900} y={1240} R={84} L={FINN_GREEN} pose={P2.armsUp} expr={{e: 'laugh', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;

export const Post013: React.FC = () => {
  const ins: [string, string][] = [['🏠', 'House fire'], ['🚗', 'Big car crash'], ['🏥', 'Hospital stay'], ['🌊', 'Flood damage']];
  const ef: [string, string][] = [['📱', 'Cracked screen'], ['🛞', 'Flat tire'], ['🐶', 'Small vet bill'], ['🔧', 'New laptop charger']];
  const Bin: React.FC<{x: number; title: string; sub: string; c: string; items: [string, string][]}> = ({x, title, sub, c, items}) =>
    <div style={{position: 'absolute', left: x, top: 340, width: 470, fontFamily: S.bold, color: INK, textAlign: 'center'}}>
      {items.map(([e, t], i) => <div key={t} style={{margin: '0 auto 12px', width: 400, padding: '12px 14px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 18, fontWeight: 900, fontSize: 28, whiteSpace: 'nowrap', transform: `rotate(${[-2, 1.5, -1, 2][i]}deg)`}}>{e} {t}</div>)}
      <div style={{marginTop: 10, padding: '20px 10px', background: c, border: `8px solid ${INK}`, borderRadius: '20px 20px 40px 40px'}}>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 46, color: '#fff', WebkitTextStroke: '5px #000', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{title}</div><div style={{fontWeight: 900, fontSize: 28, color: INK}}>{sub}</div></div></div>;
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #fff0f6 0%, #ffe0ee 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>
      INSURANCE OR<br /><span style={{color: '#ff5ab4'}}>EMERGENCY FUND</span>? 🤔</div>
    <Bin x={40} title="🛡️ INSURANCE" sub="big · rare · could ruin you" c="#5ab4ff" items={ins} />
    <Bin x={570} title="🫙 EMERGENCY FUND" sub="small · likely · annoying" c={GREEN} items={ef} />
    <div style={{position: 'absolute', left: 40, width: 700, top: 940, padding: '16px 22px', background: NAVY, border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 31, color: '#fff', lineHeight: 1.25}}>
      Rule of thumb: <span style={{color: GOLD}}>insure what you can't afford to lose</span>, save for what you can.</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <g transform="translate(1800 0) scale(-1 1)"><Character id="p13f" x={900} y={1240} R={84} L={FINN_GREEN} pose={P2.think} expr={{e: 'focused', at: -1}} talk={0} clipY={1262} /></g></svg>
    <Footer />
  </AbsoluteFill>;
};
