// fin11 thumbnails v2 – new title "Why AI Could Be the Next Dot-Com Bubble". PaperBillions formula (top text, one red word/box, one giant
// detailed caricature, ONE metaphor, dark glow) but NO Nvidia and NO one-day-crash/red-arrow imagery (fin08/fin10 own those).
// Generic tech boss (NOT a real person). FINNOMICS badge bottom-left, Finn reacting.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook, CHand} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a';
const BOSS: CaricLook = {hair: '#6a4a3a', hairHi: '#9a7a6a', skin: ['#ffe2c6', '#f0bf94', '#c98a5e'], jacket: '#121218', jacketHi: '#4a4a5a', shirt: '#121218', glasses: true, style: 'bald'};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#e8742a', jacketHi: '#ffab6a', shirt: '#2fd0c0', glasses: false, style: 'spiky', age: 0};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Smoke: React.FC<{c: string; seed: string}> = ({c, seed}) => <>{Array.from({length: 16}, (_, i) => <circle key={i} cx={random(seed + i) * 1920} cy={480 + random(seed + 'y' + i) * 700} r={150 + random(seed + 'r' + i) * 240} fill={c} opacity={0.18} style={{filter: 'blur(55px)'}} />)}</>;
const FinnC: React.FC<{e: 'shock' | 'panic' | 'grin'; rim?: string; id: string}> = ({e, rim = '#47d7ff', id}) => <g transform="translate(300 860)" style={{filter: `drop-shadow(0 0 22px ${rim})`}}><Caricature id={id} R={130} L={FINN} e={e} rim={rim} sweat={e === 'grin' ? 0 : 1} /></g>;
/** old CRT monitor (year-2000 look) */
const CRT: React.FC<{x: number; y: number; s?: number; r?: number; text?: string; crack?: boolean}> = ({x, y, s = 1, r = 0, text = '.com', crack}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={10}>
  <path d="M-180,-150 L180,-150 L200,140 L-200,140Z" fill="#d8d2c2" /><rect x={-150} y={-120} width={300} height={210} rx={20} fill="#2a4a8a" style={{filter: 'drop-shadow(0 0 30px #7ae8ff)'}} />
  <text y={20} textAnchor="middle" fontFamily="Courier New" fontWeight={900} fontSize={70} fill="#9fe8ff" stroke="none">{text}</text><path d="M-80,140 L-110,200 L110,200 L80,140" fill="#b8b2a2" />
  {crack && <path d="M40,-120 L-10,-40 L40,10 L-20,90" stroke="#fff" strokeWidth={10} fill="none" />}
</g>;

// 1. "DOT-COM 2.0?" – boss panicking, hugging a glowing "AI" monitor while an old ".com" monitor cracks behind him (retro blue grid, year 2000)
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, #10306a 0%, #061028 70%, #020610 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 22}, (_, i) => <path key={i} d={`M${i * 100 - 100},1080 L960,560`} stroke="#3fd0ff" strokeWidth={2} opacity={0.25} />)}{Array.from({length: 7}, (_, i) => <path key={'h' + i} d={`M0,${640 + i * i * 12} H1920`} stroke="#3fd0ff" strokeWidth={2} opacity={0.25} />)}
    <Smoke c="#3fd0ff" seed="d1" />
    <CRT x={1620} y={460} s={1.1} r={10} crack />
    <g transform="translate(1660 700)"><rect x={-120} y={-36} width={240} height={72} rx={10} fill="#fffdf4" stroke={INK} strokeWidth={6} /><text y={18} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill={INK}>2000</text></g>
    <g transform="translate(1060 480)"><Caricature id="d1" R={270} L={BOSS} e="panic" rim="#7ae8ff" sweat={2} /></g>
    <CRT x={1060} y={900} s={1.05} text="AI" />
    <CHand x={800} y={880} s={1.3} r={-40} skin="#f0bf94" /><CHand x={1320} y={880} s={1.3} r={40} skin="#f0bf94" />
    <FinnC e="shock" id="df1" />
  </svg>
  <TopText parts={[['DOT-COM', 'w'], ['2.0?', 'box']]} size={170} />
  <Badge />
</AbsoluteFill>;

// 2. "$2 BILLION A DAY" – boss grinning, shoveling money into the glowing furnace of a data center (orange/teal)
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 60%, #5a2a06 0%, #1a0a02 70%, #060201 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#ff8a2a" seed="d2" />
    <g transform="translate(1480 620)" stroke={INK} strokeWidth={12}><rect x={-330} y={-330} width={660} height={660} rx={30} fill="#1b2233" />{Array.from({length: 5}, (_, i) => <rect key={i} x={-300 + i * 120} y={-300} width={90} height={150} rx={8} fill="#3fd0ff" strokeWidth={4} style={{filter: 'drop-shadow(0 0 12px #3fd0ff)'}} />)}
      <rect x={-200} y={-60} width={400} height={300} rx={30} fill="#ff6a10" style={{filter: 'drop-shadow(0 0 60px #ff8a2a)'}} />{[0, 1, 2].map((i) => <path key={i} d={`M${-120 + i * 120},240 q-40,-120 0,-220 q40,100 0,220Z`} fill={i === 1 ? GOLD : '#ff3a10'} strokeWidth={0} />)}
      <text y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={50} fill="#fff" stroke="none">DATA CENTER</text></g>
    {Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${1100 + i * 30} ${470 - Math.sin(i / 3) * 90 + (i % 2) * 20}) rotate(${i * 25})`} stroke={INK} strokeWidth={4}><rect x={-46} y={-24} width={92} height={48} rx={6} fill="#7fd46a" /><circle r={14} fill="#5ab44a" /></g>)}
    <g transform="translate(760 470)"><Caricature id="d2" R={260} L={BOSS} e="grin" rim="#ff8a2a" /></g>
    <g transform="translate(980 830) rotate(-75)" stroke={INK} strokeWidth={10}><rect x={-14} y={-260} width={28} height={300} fill="#8a5a2a" /><path d="M-70,40 L70,40 L60,150 Q0,190 -60,150Z" fill="#9aa0aa" /></g>
    <CHand x={830} y={880} s={1.2} r={-60} skin="#f0bf94" /><CHand x={1000} y={830} s={1.2} r={-60} skin="#f0bf94" />
    <FinnC e="shock" rim={GOLD} id="df2" />
  </svg>
  <TopText parts={[['$2 BILLION', 'r'], ['A DAY', 'w']]} size={150} />
  <Badge />
</AbsoluteFill>;

// 3. "WHO PAYS?" – boss sweating in the middle of a spinning loop of gold coins and IOUs, trying to catch them (teal/green)
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, #0a4a44 0%, #021412 70%, #010605 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#2fd0c0" seed="d3" />
    <ellipse cx={1150} cy={560} rx={560} ry={330} fill="none" stroke={GOLD} strokeWidth={18} strokeDasharray="60 40" style={{filter: `drop-shadow(0 0 20px ${GOLD})`}} />
    {Array.from({length: 10}, (_, i) => { const a = i / 10 * 6.283; return <g key={i} transform={`translate(${1150 + Math.cos(a) * 560} ${560 + Math.sin(a) * 330}) rotate(${a * 57})`} stroke={INK} strokeWidth={6}>{i % 3 === 0 ? <g><rect x={-70} y={-44} width={140} height={88} rx={8} fill="#f4e2b8" /><text y={14} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={40} fill={INK} stroke="none">IOU</text></g> : <g><circle r={44} fill={GOLD} /><text y={16} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#8a5a10" stroke="none">$</text></g>}</g>; })}
    {[[1690, 470, 0], [600, 650, 180]].map(([x, y, r], i) => <path key={i} d="M0,-30 L60,0 L0,30Z" fill={GOLD} stroke={INK} strokeWidth={6} transform={`translate(${x} ${y}) rotate(${r + 90})`} />)}
    <g transform="translate(1150 500)"><Caricature id="d3" R={250} L={BOSS} e="panic" rim="#2fd0c0" sweat={2} /></g>
    <CHand x={850} y={420} s={1.2} r={-150} skin="#f0bf94" /><CHand x={1450} y={420} s={1.2} r={150} skin="#f0bf94" />
    <FinnC e="shock" rim="#2fd0c0" id="df3" />
  </svg>
  <TopText parts={[['WHO', 'w'], ['PAYS?', 'box']]} size={180} />
  <Badge />
</AbsoluteFill>;

// ---------- AI-art version (owner-supplied image, 2026-12-02): owner's AI background + our title, badge and Finn drawn in code ----------
import {Img, staticFile} from 'remotion';
export const ThumbAI3: React.FC = () => <AbsoluteFill style={{background: '#000'}}>
  <Img src={staticFile('fin11-ai-bubble/ai_thumb3.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
  <AbsoluteFill style={{background: 'linear-gradient(rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 26%)'}} />
  <svg width={1920} height={1080} style={{position: 'absolute'}}><FinnC e="shock" rim={GOLD} id="dfa3" /></svg>
  <TopText parts={[['WHO', 'w'], ['PAYS?', 'box']]} size={180} />
  <Badge />
</AbsoluteFill>;
