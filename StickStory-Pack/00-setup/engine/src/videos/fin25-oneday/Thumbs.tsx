// fin25 "ONE DAY." thumbnails – 3 new layouts: giant storm cloud over a tiny hero, notebook sketch, diagonal sunny/storm split.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, FontFace, HAND, INK, InkDefs, Murph, Umbrella, Jar, Bill, Car, UMB} from './kit';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number; font?: string}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0, font = HAND}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: font, fontWeight: 900, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: `${size / 22}px #000`, paintOrder: 'stroke', textShadow: '0 8px 0 rgba(0,0,0,0.55), 0 0 40px rgba(0,0,0,0.5)'}}>{txt}</div>;
const Badge: React.FC = () => <div style={{position: 'absolute', left: 40, bottom: 36, padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;
const drops = (n: number, x0: number, x1: number, y0: number, y1: number, col = '#9cc8f0') => Array.from({length: n}, (_, i) => { const x = x0 + ((i * 137) % 1000) / 1000 * (x1 - x0), y = y0 + ((i * 251) % 1000) / 1000 * (y1 - y0); return <path key={i} d={`M${x},${y} l-10,34`} stroke={col} strokeWidth={4} opacity={0.6} />; });

/** 1 – giant storm cloud (Murph) raining bills on a tiny hero with an empty wallet */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 55% 30%, #3a4660 0%, #0c0e16 70%)'}}><FontFace /><InkDefs />
  <Svg>
    {drops(120, 0, 1920, 300, 1080)}
    <Murph x={1180} y={420} s={2.6} talk={0.8} mood="happy" bolt={0.8} />
    {[[700, 640, -20], [960, 760, 14], [1320, 700, -8], [1560, 820, 18], [1100, 900, -14]].map(([x, y, r], i) => <Bill key={i} x={x} y={y} r={r} t={['REPAIR', 'RENT', 'LATE FEE', 'DENTIST', 'OVERDRAFT'][i]} amt={['$1,200', 'LATE', '$75', '$400', '$35'][i]} s={0.9} />)}
    <rect x={0} y={960} width={1920} height={120} fill="#0a0b10" />
    <g transform="translate(553,1000)"><Egg x={7} y={0} s={1.5} mood="shock" sweat lookX={1} lookY={-0.8} pose="up" /></g>
  </Svg>
  <Word txt="ONE DAY." x={60} y={40} size={210} />
  <Badge /></AbsoluteFill>;

/** 2 – notebook paper sketch: "$400?" circled in red, jar vs cloud doodles */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: '#f6f1e2'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 22}, (_, i) => <path key={i} d={`M0,${80 + i * 48} L1920,${80 + i * 48}`} stroke="#9cc0e0" strokeWidth={2} />)}<path d="M160,0 L160,1080" stroke="#e07a7a" strokeWidth={3} />
    <ellipse cx={1340} cy={300} rx={440} ry={190} fill="none" stroke="#d22a2a" strokeWidth={12} transform="rotate(-6,1340,300)" />
    <text x={1340} y={380} textAnchor="middle" fontFamily={HAND} fontSize={260} fill="#1a1a2a" transform="rotate(-4,1340,380)">$400?</text>
    <path d="M840,520 Q760,640 820,760" stroke="#d22a2a" strokeWidth={12} fill="none" /><path d="M790,730 L822,770 L858,738" stroke="#d22a2a" strokeWidth={12} fill="none" />
    <g transform="translate(1520,900)"><Jar x={0} y={0} s={0.9} lvl={0.05} amt="$0" /></g>
    <g transform="translate(860,1080)"><Egg x={0} y={0} s={2.1} mood="worried" sweat lookX={1} lookY={-0.4} pose="chin" /></g>
    <Murph x={420} y={560} s={0.75} mood="smug" />
  </Svg>
  <Word txt="37% CAN'T." x={210} y={60} size={130} color="#d22a2a" rot={-3} />
  <Badge /></AbsoluteFill>;

/** 3 – diagonal split: sunny left (jar full) vs storm right; hero under a big green umbrella in the middle */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs />
  <Svg>
    <defs><clipPath id="L"><path d="M0,0 L1150,0 L770,1080 L0,1080 Z" /></clipPath><clipPath id="R"><path d="M1150,0 L1920,0 L1920,1080 L770,1080 Z" /></clipPath></defs>
    <g clipPath="url(#L)"><rect width={1920} height={1080} fill="#8fd0f2" /><circle cx={330} cy={260} r={130} fill="#ffd84a" />{Array.from({length: 12}, (_, i) => <path key={i} d="M0,-170 L0,-220" stroke="#ffd84a" strokeWidth={12} transform={`translate(330,260) rotate(${i * 30})`} />)}<rect y={900} width={1920} height={180} fill="#6aa86a" /></g>
    <g clipPath="url(#R)"><rect width={1920} height={1080} fill="#1c2232" />{drops(90, 800, 1920, 200, 1080)}<rect y={900} width={1920} height={180} fill="#1a1e28" />
      <Murph x={1640} y={600} s={1.25} mood="happy" bolt={0.9} /><path d="M1640,700 L1590,790 L1640,790 L1600,870" stroke="#ffe066" strokeWidth={16} fill="none" /><g transform="translate(1620,940)"><Car x={0} y={0} s={0.8} /></g></g>
    <path d="M1150,0 L770,1080" stroke="#fff" strokeWidth={14} />
    <g transform="translate(980,1000)"><Egg x={0} y={0} s={1.6} mood="smile" band={UMB} lookX={1} lookY={-0.4} pose="reach" /></g>
    <Umbrella x={1120} y={760} s={2.0} open={1} tilt={14} />
  </Svg>
  <Word txt="BE READY." x={60} y={40} size={190} color="#fff" />
  <Badge /></AbsoluteFill>;
