// Instagram image posts for 2026-12-05 (4:5, 1080×1350) – owner topics: gold rise + Fed hike.
// p008 = gold bar in the centre with 4 driver arrows "What actually moves gold?" – drivers commonly cited (World Gold Council): uncertainty /
//        safety demand, central-bank buying, inflation worries, weaker US dollar; higher interest rates can be a headwind because gold
//        pays no interest. Record ≈ $5,589/oz on Jan 28, 2026 (CBS News). No predictions.
// p009 = TV weather-report board "Fed hike forecast" – FOMC Dec 8–9, 2026, most economists expect +0.25% (Reuters poll). Variable rates
//        (most credit cards, tied to prime) rise; high-yield savings usually pay more; new car/personal loans cost more; fixed-rate loans you
//        already have don't change.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../../styles/stickstory/core';
import {Character, Look2, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';

const INK = '#17110d', NAVY = '#14234a', GOLD = '#ffcf3a', RED = '#ff3b30', GREEN = '#3fd17a';
const FINN_GREEN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#3fd17a', '#1f8a4a', '#8af0b0'], outfit: 'tshirt', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
const Badge: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x, top: y, padding: '6px 18px', background: '#ffe600', border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>FINNOMICS</div>;
const Footer: React.FC<{color?: string}> = ({color = '#fff'}) => <div style={{position: 'absolute', left: 30, right: 30, top: 1270, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: S.bold, fontWeight: 800, fontSize: 25, color}}>
  <span>@finnomics_yt · not financial advice (I'm 14) 😅</span><span style={{padding: '6px 14px', background: GOLD, border: `4px solid ${INK}`, borderRadius: 12, color: INK}}>🔗 more videos: link in bio</span></div>;

export const Post008: React.FC = () => {
  const drv: [string, string, string, number, number, string][] = [
    ['🛟', 'Fear & uncertainty', 'people want safety', 60, 400, GREEN], ['🏦', 'Central banks buying', 'big buyers lately', 600, 400, GREEN],
    ['🎈', 'Inflation worries', 'paper money buys less', 60, 880, GREEN], ['💵', 'Weaker dollar', 'cheaper for other countries', 600, 880, GREEN]];
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #4a3a10 0%, #1e1606 60%, #0a0702 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 96, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 104, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: `0 0 40px ${GOLD}88`}}>
      WHAT ACTUALLY<br />MOVES <span style={{color: GOLD}}>GOLD</span>? 🪙</div>
    <svg width={1080} height={1350} style={{position: 'absolute'}}>
      <defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe68a" /><stop offset="0.5" stopColor="#f0b820" /><stop offset="1" stopColor="#b8860b" /></linearGradient></defs>
      <ellipse cx={540} cy={790} rx={260} ry={60} fill={GOLD} opacity={0.18} />
      <path d="M380,800 L430,640 L650,640 L700,800Z" fill="url(#gb)" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M430,640 L650,640 L630,610 L450,610Z" fill="#fff0b0" stroke={INK} strokeWidth={7} />
      <text x={540} y={745} textAnchor="middle" fontFamily="Anton, Impact" fontSize={58} fill="#7a5a0a">GOLD</text>
      {[[300, 560, 420, 640], [780, 560, 660, 640], [300, 880, 420, 790], [780, 880, 660, 790]].map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GREEN} strokeWidth={10} strokeDasharray="20 10" />)}
    </svg>
    {drv.map(([e, h, sub, x, y, col]) => <div key={h} style={{position: 'absolute', left: x, top: y, width: 420, padding: '16px 18px', background: '#fffaf0', border: `7px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, color: INK}}>
      <div style={{fontWeight: 900, fontSize: 38}}>{e} {h} <span style={{color: '#1f9a4a'}}>⬆</span></div><div style={{fontWeight: 700, fontSize: 28, color: '#5a5a66'}}>{sub}</div></div>)}
    <div style={{position: 'absolute', left: 300, right: 300, top: 808, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: GOLD}}>record ≈ $5,589/oz<br /><span style={{fontSize: 22, color: '#d8c88a'}}>Jan 28, 2026 · CBS News</span></div>
    <div style={{position: 'absolute', left: 60, width: 690, top: 1100, padding: '14px 22px', background: '#ffe3e1', border: `6px solid ${INK}`, borderRadius: 20, fontFamily: S.bold, fontWeight: 800, fontSize: 29, color: INK, lineHeight: 1.2}}>
      ⬇ <b>Higher interest rates</b> can pull gold down – it pays no interest. Gold can fall too!</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <g transform="translate(1780 0) scale(-1 1)"><Character id="p8f" x={920} y={1240} R={78} L={FINN_GREEN} pose={P2.think} expr={{e: 'focused', at: -1}} talk={0} clipY={1262} /></g></svg>
    <Footer />
  </AbsoluteFill>;
};

export const Post009: React.FC = () => {
  const rows: [string, string, string, string][] = [['💳', 'Credit card interest', '⬆', RED], ['🏦', 'High-yield savings', '⬆', '#1f9a4a'], ['🚗', 'New car & personal loans', '⬆', RED], ['🏠', 'Fixed-rate loans you already have', '➖', '#5a6478']];
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #1b4fa8 0%, #2f78d8 60%, #5aa0f0 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <div style={{position: 'absolute', right: 34, top: 30, padding: '6px 16px', background: RED, border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: '#fff'}}>● LIVE FORECAST</div>
    <div style={{position: 'absolute', left: 30, right: 30, top: 96, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 100, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>
      FED HIKE FORECAST ⛈️<br /><span style={{color: GOLD}}>WHAT CHANGES FOR YOU</span></div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 335, padding: '16px 24px', background: '#0d2a5a', border: `7px solid ${INK}`, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: S.bold, color: '#fff'}}>
      <div style={{fontWeight: 900, fontSize: 34, whiteSpace: 'nowrap'}}>📅 Fed meeting: Dec 8–9</div><div style={{fontFamily: 'Anton, Impact', fontSize: 46, color: GOLD, whiteSpace: 'nowrap'}}>+0.25% expected</div></div>
    {rows.map(([e, n, a, c], i) => <div key={n} style={{position: 'absolute', left: 60, right: 60, top: 470 + i * 150, height: 128, display: 'flex', alignItems: 'center', padding: '0 26px', background: '#fffaf0', border: `7px solid ${INK}`, borderRadius: 24, fontFamily: S.bold, color: INK}}>
      <div style={{fontSize: 70, marginRight: 20}}>{e}</div><div style={{flex: 1, fontWeight: 900, fontSize: 40}}>{n}</div><div style={{fontFamily: 'Anton, Impact', fontSize: 90, color: c}}>{a}</div></div>)}
    <div style={{position: 'absolute', left: 60, width: 660, top: 1080, padding: '14px 22px', background: GOLD, border: `6px solid ${INK}`, borderRadius: 20, fontFamily: S.bold, fontWeight: 900, fontSize: 31, color: INK, lineHeight: 1.2, transform: 'rotate(-1deg)'}}>
      👉 Best move: pay down card debt first.</div>
    <div style={{position: 'absolute', left: 60, width: 660, top: 1222, fontFamily: S.bold, fontWeight: 700, fontSize: 22, color: '#e8f0ff'}}>Reuters poll of economists – not a done deal.</div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p9f" x={890} y={1235} R={86} L={FINN_GREEN} pose={P2.present} expr={{e: 'happy', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer />
  </AbsoluteFill>;
};
