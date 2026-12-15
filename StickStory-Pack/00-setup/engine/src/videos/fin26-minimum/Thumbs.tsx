// fin26 "MINIMUM." thumbnails – 3 new layouts: statement close-up on a wooden desk, pastel giant button + ball & chain, purple gym treadmill poster.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, FontFace, HAND, INK, InkDefs, Min, Statement, BallChain, Treadmill, Older, MINT, DEBT} from './kit';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number; font?: string; bg?: string}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0, font = "Montserrat, 'Arial Black', sans-serif", bg}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: font, fontWeight: 900, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: bg ? undefined : `${size / 22}px #000`, paintOrder: 'stroke', background: bg, padding: bg ? '10px 26px' : undefined, borderRadius: bg ? 14 : undefined, textShadow: bg ? undefined : '0 8px 0 rgba(0,0,0,0.55), 0 0 40px rgba(0,0,0,0.5)'}}>{txt}</div>;
const Badge: React.FC<{top?: boolean}> = ({top}) => <div style={{position: 'absolute', left: 40, ...(top ? {top: 36} : {bottom: 36}), padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;

/** 1 – top-down wooden desk: statement close-up, red marker ring on "19 years", shocked hero half-body left, smug Min on the paper */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(135deg, #8a5a36 0%, #5a3820 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M0,${i * 84 + 20} Q960,${i * 84 + (i % 2 ? 50 : -10)} 1920,${i * 84 + 30}`} stroke="#4a2e18" strokeWidth={3} opacity={0.35} fill="none" />)}
    <ellipse cx={1250} cy={620} rx={700} ry={500} fill="#ffd28a" opacity={0.12} />
    <Statement x={1240} y={640} s={1.25} r={-5} hi={1} />
    <ellipse cx={1306} cy={812} rx={140} ry={60} fill="none" stroke="#e8262b" strokeWidth={12} transform="rotate(-6,1306,812)" />
    <g transform="translate(1690,330)"><Min x={7} y={0} s={1.05} mood="smug" /></g>
    <g transform="translate(470,1250)"><Egg x={7} y={0} s={2.6} mood="shock" sweat lookX={1} lookY={-0.2} pose="up" /></g>
  </Svg>
  <Word txt="19 YEARS?" x={60} y={40} size={150} color="#fff" />
  <Badge /></AbsoluteFill>;

/** 2 – pastel candy backdrop: giant cute Min button glowing, hero chained to a $13,257 ball */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 65% 45%, #c9f4e6 0%, #7fd6c0 45%, #2f7d6c 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 16}, (_, i) => <circle key={i} cx={(i * 241) % 1920} cy={(i * 397) % 1080} r={10 + (i % 4) * 6} fill="#fff" opacity={0.25} />)}
    <circle cx={1300} cy={560} r={430} fill="#fff" opacity={0.25} />
    <g transform="translate(1300,960)"><Min x={7} y={0} s={3.3} mood="sweet" amt="$143" /></g>
    <BallChain x1={560} y1={920} x2={860} y2={960} r={120} label="$13,257" />
    <g transform="translate(430,1220)"><Egg x={7} y={0} s={2.3} mood="worried" sweat lookX={1} lookY={-0.4} pose="chin" /><Older x={7} y={0} s={2.3} /></g>
  </Svg>
  <Word txt="SO CUTE." x={70} y={60} size={140} />
  <Word txt="SO COSTLY." x={70} y={210} size={110} color="#fff" bg="#e8262b" rot={-2} />
  <Badge top={false} /></AbsoluteFill>;

/** 3 – purple gym poster: hero sweating on a MINIMUM treadmill going nowhere, years ticker */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #3a1f5a 0%, #160c24 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 230 - 20} y={120} width={160} height={560} rx={12} fill="#2a1744" opacity={0.7} />)}
    <ellipse cx={960} cy={880} rx={900} ry={120} fill="#c06aff" opacity={0.18} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${560 - i * 60},${560 + i * 70} l-160,0`} stroke="#d9b8ff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
    <Treadmill x={900} y={980} s={1.9} label="MINIMUM" />
    <g transform="translate(830,960)"><Egg x={7} y={0} s={2.1} mood="tired" sweat walk={3} lookX={0.4} /></g>
    <g transform="translate(1600,760)"><Min x={7} y={0} s={1.1} mood="smug" amt="$143" /></g>
    <text x={1640} y={300} textAnchor="middle" fontFamily={HAND} fontSize={64} fill="#ffd6ea">YEAR 7... 12... 19</text>
  </Svg>
  <Word txt="GOING" x={60} y={40} size={130} />
  <Word txt="NOWHERE." x={60} y={180} size={130} color={DEBT} />
  <Badge /></AbsoluteFill>;
