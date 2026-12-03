// fin17 thumbnails – 3 DIFFERENT layouts (variety rule), new metaphors (never used before: debt pie with a tiny circled slice, notebook pie, IOU mountain + Bondie).
// 1 PaperBillions top text "THE REAL OWNER" – shocked Tyler caricature, giant glowing debt pie, the tiny China slice circled in red, dark teal glow.
// 2 Notebook / marker-on-paper: hand-drawn pie "77% US", big marker words "WE OWE… US?", Finn smirking half-body (right side).
// 3 Bright daylight big-number poster: "$40.85 TRILLION" banner, mountain of IOUs, Bondie (the Treasury bond) grinning, Finn pointing (left).
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';
import {Bondie, IOU} from './kit';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a', G = '#2fd07a';
const TY: CaricLook = {hair: '#6b4a2a', hairHi: '#a87a4a', skin: ['#ffd9b0', '#efb888', '#c4804f'], jacket: '#2a5ad8', jacketHi: '#6a92ff', shirt: '#f4ead0', glasses: false, style: 'neat', age: 0};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#8a2a3e', jacketHi: '#c85a70', shirt: '#f4e6c8', glasses: false, style: 'spiky', age: 0};
const Badge: React.FC<{dark?: boolean}> = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;

const slice = (r: number, a0: number, a1: number) => `M0,0 L${Math.cos(a0) * r},${Math.sin(a0) * r} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${Math.cos(a1) * r},${Math.sin(a1) * r}Z`;

// 1 – PaperBillions top text
export const Thumb1: React.FC = () => { const r = 300; const P = Math.PI * 2; const a = -Math.PI / 2;
  const parts: [number, string][] = [[0.771, '#2f9a6a'], [0.026, '#ff6a8a'], [0.024, '#47d7ff'], [0.014, GOLD], [0.165, '#4a5a6a']];
  let acc = a; const segs = parts.map(([v, c]) => { const s0 = acc; acc += v * P; return [s0, acc, c] as [number, number, string]; });
  const china = segs[3]; const mid = (china[0] + china[1]) / 2;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 62% 58%, #0e4a4a 0%, #041818 62%, #010808 100%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={random('t' + i) * 1920} cy={420 + random('ty' + i) * 700} r={140 + random('tr' + i) * 220} fill="#2fd0b0" opacity={0.08} style={{filter: 'blur(55px)'}} />)}
      <g transform="translate(1330 720)" style={{filter: "drop-shadow(0 0 40px #2fd0b0)"}}>{segs.map(([s0, s1, c], i) => <path key={i} d={slice(r, s0, s1)} fill={c} stroke={INK} strokeWidth={10} transform={i === 3 ? `translate(${Math.cos(mid) * 40} ${Math.sin(mid) * 40})` : undefined} />)}
        <text x={-60} y={90} textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">USA</text>
        <circle cx={Math.cos(mid) * (r + 40)} cy={Math.sin(mid) * (r + 40)} r={90} fill="none" stroke={RED} strokeWidth={16} />
        <path d={`M${Math.cos(mid) * (r + 40) - 60},${Math.sin(mid) * (r + 40) - 190} L${Math.cos(mid) * (r + 40) - 20},${Math.sin(mid) * (r + 40) - 100}`} stroke={RED} strokeWidth={20} strokeLinecap="round" />
        <text x={Math.cos(mid) * (r + 40) - 90} y={Math.sin(mid) * (r + 40) - 210} textAnchor="middle" fontFamily="Anton, Impact" fontSize={76} fill={GOLD} stroke={INK} strokeWidth={8} paintOrder="stroke">CHINA 1.4%</text></g>
      <g transform="translate(470 640)" style={{filter: 'drop-shadow(0 0 26px #ff4a4a)'}}><Caricature id="ty17" R={250} L={TY} e="shock" rim="#ff6a6a" sweat={3} /></g>
    </svg>
    <TopText parts={[['THE', 'w'], ['REAL', 'box'], ['OWNER', 'w']]} size={170} />
    <Badge />
  </AbsoluteFill>; };

// 2 – notebook marker-on-paper
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: '#fbf7ea'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 22}, (_, i) => <line key={i} x1={0} y1={90 + i * 46} x2={1920} y2={90 + i * 46} stroke="#9cc4e8" strokeWidth={3} />)}<line x1={170} y1={0} x2={170} y2={1080} stroke="#f08a8a" strokeWidth={5} />
    {[260, 520, 780].map((y) => <circle key={y} cx={70} cy={y} r={26} fill="#e8e2d0" stroke="#c8c0aa" strokeWidth={3} />)}
    <g transform="translate(700 560) rotate(-4)"><circle r={300} fill="none" stroke="#1a3a8a" strokeWidth={14} /><path d={slice(300, -Math.PI / 2, -Math.PI / 2 + 0.77 * Math.PI * 2)} fill="#2fd07a" opacity={0.55} stroke="#1a3a8a" strokeWidth={12} />
      <text x={-30} y={70} textAnchor="middle" fontFamily="Kalam, cursive" fontWeight={700} fontSize={150} fill="#1a3a8a">77%</text><text x={-30} y={150} textAnchor="middle" fontFamily="Kalam, cursive" fontWeight={700} fontSize={64} fill="#1a3a8a">US</text>
      <text x={180} y={-200} fontFamily="Kalam, cursive" fontWeight={700} fontSize={56} fill={RED}>China</text><path d="M210,-190 Q190,-140 130,-150" fill="none" stroke={RED} strokeWidth={8} />
      <ellipse cx={-30} cy={40} rx={210} ry={150} fill="none" stroke={RED} strokeWidth={10} transform="rotate(-8)" /></g>
    <text x={1060} y={200} fontFamily="Kalam, cursive" fontWeight={700} fontSize={150} fill={INK} transform="rotate(-3 1060 200)">WE OWE…</text>
    <text x={1160} y={400} fontFamily="Kalam, cursive" fontWeight={700} fontSize={210} fill={RED} transform="rotate(-3 1160 400)">US?</text>
    <path d="M1180,430 Q1350,470 1560,420" fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" />
    <g transform="translate(1440 900)" style={{filter: 'drop-shadow(0 0 18px #ff9a3a)'}}><Caricature id="f17b" R={210} L={FINN} e="smug" rim="#ffb06a" sweat={0} /></g>
  </svg>
  <Badge />
</AbsoluteFill>;

// 3 – bright daylight big-number poster
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(#5ab4ff 0%, #bfe6ff 60%, #f6f0d8 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <circle cx={1700} cy={180} r={120} fill="#fff4a0" style={{filter: 'blur(4px)'}} />
    {Array.from({length: 40}, (_, i) => { const row = Math.floor(i / 8); const x = 1060 + (i % 8 - 3.5) * (170 - row * 22) + random('ix' + i) * 30; const y = 1020 - row * 90 - random('iy' + i) * 20;
      return <IOU key={i} x={x} y={y} s={1 - row * 0.1} r={-20 + random('ir' + i) * 40} amt={['$1B', '$10B', '$1T', '$5B'][i % 4]} c={['#fffdf4', '#eef4e0', '#ffe8d8'][i % 3]} />; })}
    <g transform="translate(1120 540) scale(1.0)"><Bondie x={0} y={0} talk={0.55} mood="proud" /></g>
    <g transform="translate(420 900)" style={{filter: 'drop-shadow(0 0 16px #fff)'}}><Caricature id="f17c" R={200} L={FINN} e="grin" rim="#ffffff" sweat={0} /></g>
  </svg>
  <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center'}}><span style={{display: 'inline-block', padding: '4px 40px 12px', background: INK, borderRadius: 16, fontFamily: 'Anton, Impact', fontSize: 170, lineHeight: 1.05, color: GOLD, border: '8px solid #fff'}}>$40.85 TRILLION</span></div>
  <div style={{position: 'absolute', left: 1360, top: 330, padding: '6px 26px', background: '#fff', border: `7px solid ${INK}`, borderRadius: 18, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 64, color: INK, transform: 'rotate(6deg)'}}>WHO OWNS <span style={{color: RED}}>ME?</span></div>
  <Badge />
</AbsoluteFill>;
