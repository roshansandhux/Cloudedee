// fin23 "LATER." thumbnails – animated-short-film look (dark flat rooms, bean hero, glowing shadow, one hand-drawn word with a full stop).
// 3 different layouts: bedroom/night, big-number shock, sunrise "TODAY.". FINNOMICS badge bottom-left; nothing important bottom-right.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bed, Blanket, COLD, Egg, FontFace, HAND, INK, InkDefs, Later, lieX, MAG, Room, WARM} from './kit';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: HAND, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: `${size / 22}px #000`, paintOrder: 'stroke', textShadow: '0 8px 0 rgba(0,0,0,0.6), 0 0 40px rgba(0,0,0,0.6)'}}>{txt}</div>;
const Badge: React.FC = () => <div style={{position: 'absolute', left: 40, bottom: 36, padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;

/** 1 – night bedroom: the hero in bed, the shadow towering over him, phone says $0.00 */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: '#1b1b1e'}}><FontFace /><InkDefs />
  <Svg><g transform="translate(-180,40) scale(1.25)"><Room tone="night" /><Later x={1080} y={720} s={1.35} eyes={1} mood="smug" talk={0.6} arm={0.8} /><Bed x={860} y={860} w={900} />
    <Egg x={lieX(860, 900)} y={762} tilt={-90} body={false} mood="worried" lookX={0.6} lookY={-1} sweat /><Blanket x={860} y={860} w={900} /></g>
    <g transform="translate(1520,640) rotate(10)"><ellipse rx={220} ry={260} fill={COLD} opacity={0.1} /><rect x={-110} y={-200} width={220} height={400} rx={30} fill="#141418" stroke={INK} strokeWidth={8} /><rect x={-95} y={-180} width={190} height={360} rx={16} fill="#dfe7f5" />
      <text x={0} y={-40} textAnchor="middle" fontFamily={HAND} fontSize={38} fill={INK}>INVESTED</text><text x={0} y={40} textAnchor="middle" fontFamily={HAND} fontSize={74} fill="#ff3326">$0.00</text></g></Svg>
  <Word txt="LATER." x={70} y={40} size={260} />
  <Word txt="later..." x={1200} y={130} size={90} color={MAG} rot={-6} />
  <Badge /></AbsoluteFill>;

/** 2 – big number: the hero in shock holding one tiny coin, the shadow grinning behind with a money sack */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 70% 60%, #3a1030 0%, #120a12 70%)'}}><FontFace /><InkDefs />
  <Svg>
    <Later x={1380} y={600} s={1.55} eyes={1} mood="smug" talk={0.8} />
    <g transform="translate(1720,760)"><path d="M-130,120 Q-170,-40 -60,-90 L-30,-140 L30,-140 L60,-90 Q170,-40 130,120 Z" fill="#c9a24a" stroke={INK} strokeWidth={8} /><text x={0} y={50} textAnchor="middle" fontFamily={HAND} fontSize={110} fill="#5a3a10">$</text></g>
    <Egg x={560} y={1290} s={3.2} mood="shock" pose="reach" sweat lookX={0.8} prop={<g><circle r={13} fill="#f2c14e" stroke={INK} strokeWidth={3} /></g>} />
  </Svg>
  <Word txt="$447,000." x={60} y={40} size={230} color="#ff4f8a" />
  <Word txt="for one word" x={70} y={300} size={80} />
  <Badge /></AbsoluteFill>;

/** 3 – sunrise hill: the hero with a green headband, a giant snowball of money, the shadow tiny */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#2a1a22'}}><FontFace /><InkDefs />
  <Svg>
    <rect x={0} y={0} width={1920} height={640} fill="#6a2e30" /><circle cx={1460} cy={560} r={260} fill="#ffb26a" />
    <path d="M0,640 Q500,560 1000,620 Q1500,560 1920,640 L1920,1080 L0,1080 Z" fill="#3a1e26" />
    <circle cx={1460} cy={820} r={230} fill="#f4f6fa" stroke={INK} strokeWidth={8} /><text x={1460} y={870} textAnchor="middle" fontFamily={HAND} fontSize={150} fill="#2e8a4a">$</text>
    <Egg x={600} y={1340} s={3} mood="determined" band="#3fbf6a" pose="fist" lookX={1} />
    <Later x={1100} y={960} s={0.35} eyes={1} mood="small" />
  </Svg>
  <Word txt="TODAY." x={70} y={40} size={250} color="#ffe9c8" />
  <Word txt="not later." x={1180} y={70} size={100} color={MAG} rot={-5} />
  <Badge /></AbsoluteFill>;
void WARM;
