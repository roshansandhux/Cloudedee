// fin27 "FREE." thumbnails – 3 new layouts: hot-pink checkout poster, comic halftone door knock, yellow big-number price-tag poster.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, FontFace, HAND, INK, InkDefs, Four, Checkout, Sneaker, Calendar, TAGC, PINK} from './kit';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number; font?: string; bg?: string}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0, font = "Montserrat, 'Arial Black', sans-serif", bg}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: font, fontWeight: 900, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: bg ? undefined : `${size / 22}px #000`, paintOrder: 'stroke', background: bg, padding: bg ? '10px 26px' : undefined, borderRadius: bg ? 14 : undefined, textShadow: bg ? undefined : '0 8px 0 rgba(0,0,0,0.55), 0 0 40px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>{txt}</div>;
const Badge: React.FC<{top?: boolean}> = ({top}) => <div style={{position: 'absolute', left: 40, ...(top ? {top: 36} : {bottom: 36}), padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;

/** 1 – hot-pink studio poster: giant checkout phone "PAY IN 4", Fours swarming out, hero grinning with sneakers, "NOT FREE." */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 62% 50%, #ff9cc8 0%, #e2457f 45%, #5a0f2e 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 18}, (_, i) => <path key={i} d={`M1180,560 L${1180 + Math.cos(i / 18 * Math.PI * 2) * 1400},${560 + Math.sin(i / 18 * Math.PI * 2) * 1400} L${1180 + Math.cos((i + 0.5) / 18 * Math.PI * 2) * 1400},${560 + Math.sin((i + 0.5) / 18 * Math.PI * 2) * 1400} Z`} fill="#fff" opacity={0.07} />)}
    <Checkout x={1180} y={600} s={1.45} r={-6} price="$200.00" pressed={0.4} />
    {[[1580, 380, 1.3, -14], [1720, 720, 1.15, 10], [1500, 960, 1.05, -4], [880, 980, 0.95, 8]].map(([x, y, s, r], i) => <Four key={i} x={x} y={y} s={s} r={r} mood={i % 2 ? 'sly' : 'cheer'} amt="$50" col={TAGC[i]} i={i} />)}
    <g transform="translate(430,1230)"><Egg x={7} y={0} s={2.5} mood="shock" sweat lookX={1} lookY={-0.3} pose="up" /></g>
  </Svg>
  <Word txt="IT'S NOT" x={60} y={40} size={130} />
  <Word txt="FREE." x={680} y={40} size={130} color="#fff" bg="#e8262b" rot={-3} />
  <Badge /></AbsoluteFill>;

/** 2 – comic halftone: four tags knocking on a door at night, hero pressed against the door sweating, calendar Friday circled */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: '#1d2a6a'}}><FontFace /><InkDefs />
  <Svg>
    <defs><pattern id="ht" width={26} height={26} patternUnits="userSpaceOnUse"><circle cx={13} cy={13} r={6} fill="#3a4ab0" /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#ht)" />
    <path d="M0,1080 L760,300 L1920,600 L1920,1080 Z" fill="#ffd34d" opacity={0.18} />
    <g transform="translate(1000,1080)"><rect x={-230} y={-820} width={460} height={820} fill="#6a3e2a" stroke={INK} strokeWidth={10} /><rect x={-190} y={-780} width={380} height={300} fill="#5a3020" stroke={INK} strokeWidth={6} /><circle cx={-170} cy={-420} r={20} fill="#ffd34d" stroke={INK} strokeWidth={4} /></g>
    {[[1340, 860, -12], [1500, 760, 8], [1640, 880, -6], [1790, 780, 10]].map(([x, y, r], i) => <Four key={i} x={x} y={y} s={1.2} r={r} mood="cheer" talk={0.8} amt="$205" col={TAGC[i]} i={i} />)}
    {[[1260, 470, -18], [1440, 380, 6]].map(([x, y, r], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r})`}><path d="M-120,-50 L-60,-80 L-20,-120 L20,-80 L110,-90 L70,-30 L130,20 L50,30 L40,100 L-10,50 L-90,80 L-70,20 L-140,0 Z" fill="#fff" stroke={INK} strokeWidth={6} /><text x={-4} y={16} textAnchor="middle" fontFamily={HAND} fontSize={56} fill="#e8262b">KNOCK!</text></g>)}
    <g transform="translate(560,1200)"><Egg x={7} y={0} s={2.4} mood="shock" sweat lookX={1} lookY={-0.2} pose="guard" /></g>
  </Svg>
  <Word txt="FRIDAY." x={60} y={40} size={150} color="#ffd34d" />
  <Badge /></AbsoluteFill>;

/** 3 – sunny yellow poster: a giant $200 price tag cut into four pieces flying apart, hero confused below, "4 × $50 = ?" */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(160deg, #fff3a8 0%, #ffd34d 55%, #f0a52a 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={200 + i * 180} cy={i % 2 ? 960 : 1010} r={40} fill="#fff" opacity={0.3} />)}
    {[0, 1, 2, 3].map((i) => { const x0 = -340 + i * 178; return <g key={i} transform={`translate(${1230 + (i - 1.5) * 44},${560 + (i % 2 ? 26 : -26)}) rotate(${(i - 1.5) * 4})`}>
      <clipPath id={`q${i}`}><rect x={x0} y={-200} width={178} height={400} /></clipPath>
      <g clipPath={`url(#q${i})`}><path d="M-340,-180 L260,-180 L370,0 L260,180 L-340,180 Z" fill="#f6f3ea" stroke={INK} strokeWidth={10} /><circle cx={260} cy={0} r={22} fill={PINK} stroke={INK} strokeWidth={6} />
        <text x={-30} y={75} textAnchor="middle" fontFamily="Montserrat, 'Arial Black', sans-serif" fontWeight={900} fontSize={220} fill={INK}>$200</text></g>
      <rect x={x0 + 40} y={-250} width={98} height={56} rx={10} fill={TAGC[i]} stroke={INK} strokeWidth={5} /><text x={x0 + 89} y={-210} textAnchor="middle" fontFamily={HAND} fontSize={38} fill={INK}>$50</text></g>; })}
    {[[960, 360], [1600, 340], [960, 800], [1620, 790]].map(([x, y], i) => <path key={i} d={`M${x - 40},${y} l-50,-10 M${x - 30},${y + 26} l-46,14`} stroke={INK} strokeWidth={7} strokeLinecap="round" />)}
    <g transform="translate(1700,1000)"><Calendar x={0} y={-180} s={0.38} hi={1} due="$205" /></g>
    <g transform="translate(430,1240)"><Egg x={7} y={0} s={2.5} mood="worried" lookX={1} lookY={-0.4} pose="chin" /></g>
    
  </Svg>
  <Word txt="4 × $50 = ?" x={60} y={40} size={140} color="#fff" />
  <Badge /></AbsoluteFill>;
