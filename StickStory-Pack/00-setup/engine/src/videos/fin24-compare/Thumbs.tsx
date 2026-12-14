// fin24 "COMPARE." thumbnails – film look, 3 different layouts: split screen (their post vs his statement), giant glowing Feed over a tiny hero, warm sunset "ENOUGH.".
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, FontFace, HAND, INK, InkDefs, Room, Bed, Feed, FeedDefs, Post, F1, F2, GREEN} from './kit';
import {Bench, Beanie} from './FilmA';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: HAND, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: `${size / 22}px #000`, paintOrder: 'stroke', textShadow: '0 8px 0 rgba(0,0,0,0.6), 0 0 40px rgba(0,0,0,0.6)'}}>{txt}</div>;
const Badge: React.FC = () => <div style={{position: 'absolute', left: 40, bottom: 36, padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;
const Ph = <rect x={-14} y={-24} width={28} height={50} rx={5} fill="#141418" />;

/** 1 – split screen: their glowing beach post (left) vs his 3 a.m. card statement (right) */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><FeedDefs />
  <Svg>
    <rect x={0} y={0} width={960} height={1080} fill="#3a1a3a" /><circle cx={480} cy={600} r={420} fill={F2} opacity={0.18} />
    <g transform="translate(480,640) rotate(-5)"><Post x={0} y={0} s={2.3} kind="beach" likes={4210} /></g>
    <rect x={960} y={0} width={960} height={1080} fill="#15151a" /><path d="M960,0 L960,1080" stroke="#fff" strokeWidth={10} />
    <g transform="translate(1440,640) rotate(4)"><rect x={-260} y={-150} width={520} height={300} rx={10} fill="#f4f1e8" stroke={INK} strokeWidth={8} /><text x={0} y={-50} textAnchor="middle" fontFamily={HAND} fontSize={60} fill={INK}>CARD BALANCE</text><text x={0} y={80} textAnchor="middle" fontFamily={HAND} fontSize={140} fill="#d22a2a">$9,600</text></g>
    <Egg x={1620} y={1400} s={2.2} mood="shock" sweat lookX={-0.8} pose="reach" />
  </Svg>
  <Word txt="THEM." x={70} y={50} size={190} color={F1} />
  <Word txt="YOU." x={1030} y={50} size={190} color="#ff4040" />
  <Badge /></AbsoluteFill>;

/** 2 – giant glowing Feed towering over a tiny hero who is paying with a card */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 62% 55%, #4a1440 0%, #0e0a12 70%)'}}><FontFace /><InkDefs /><FeedDefs />
  <Svg>
    <Feed x={1260} y={1180} s={1.75} talk={0.7} eyes={1} mood="hungry" likes={999999} reach={1} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} transform={`translate(${380 + i * 210},${200 + (i % 3) * 110}) scale(${1.4 + (i % 2) * 0.6})`} d="M0,8 C-14,-6 -24,8 0,26 C24,8 14,-6 0,8 Z" fill={F2} opacity={0.75} />)}
    <g transform="translate(520,1060)"><Egg x={0} y={0} s={1.7} mood="worried" sweat lookX={1} lookY={-0.6} pose="reach" prop={<g transform="rotate(-20)"><rect x={-40} y={-26} width={80} height={52} rx={8} fill="url(#feedG)" stroke={INK} strokeWidth={4} /></g>} /></g>
  </Svg>
  <Word txt="WORTH IT?" x={60} y={40} size={200} />
  <Badge /></AbsoluteFill>;

/** 3 – warm sunset bench: hero with green headband flips his phone, tiny Feed falls off the bench */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#e08a5a'}}><FontFace /><InkDefs /><FeedDefs />
  <Svg>
    <circle cx={1450} cy={560} r={260} fill="#ffd28a" /><rect x={0} y={620} width={1920} height={200} fill="#9a5a4a" opacity={0.6} /><rect x={0} y={820} width={1920} height={260} fill="#3a2a24" />
    <g transform="translate(1100,180) scale(1.6)"><Bench x={0} y={480} /></g>
    <Egg x={980} y={1200} s={2.4} mood="happy" band={GREEN} pose="phone" lookX={0.4} prop={Ph} />
    <g transform="translate(1480,1020) rotate(30)"><Feed x={0} y={0} s={0.45} mood="scared" eyes={1} /></g>
  </Svg>
  <Word txt="ENOUGH." x={70} y={60} size={240} color="#fff8ee" />
  <Badge /></AbsoluteFill>;
