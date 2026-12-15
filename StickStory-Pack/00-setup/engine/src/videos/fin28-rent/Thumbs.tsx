// fin28 "RENT." thumbnails – 3 new layouts: velvet-lounge spotlight landlord, bank-teller two-window split, sunrise doorstep eviction stamp.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, FontFace, HAND, INK, InkDefs, Percy, Pearl, Wallet, DEBT} from './kit';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number; bg?: string}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0, bg}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: bg ? undefined : `${size / 22}px #000`, paintOrder: 'stroke', background: bg, padding: bg ? '10px 26px' : undefined, borderRadius: bg ? 14 : undefined, textShadow: bg ? undefined : '0 8px 0 rgba(0,0,0,0.55), 0 0 40px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>{txt}</div>;
const Badge: React.FC<{top?: boolean; right?: boolean}> = ({top}) => <div style={{position: 'absolute', left: 40, ...(top ? {top: 36} : {bottom: 36}), padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;
const T = (x: number, y: number, t: string, sz: number, c: string) => <text x={x} y={y} textAnchor="middle" fontFamily={HAND} fontSize={sz} fill={c}>{t}</text>;

/** 1 – velvet lounge: spotlight on a giant smug Percy sitting in an open wallet, rent notice, shocked hero. "RENT DUE." */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 62% 55%, #8a5ad6 0%, #3a1f6a 45%, #0e0718 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 60},0 Q${i * 240 + 60},540 ${i * 240 - 60},1080`} stroke="#000" strokeWidth={60} opacity={0.12} fill="none" />)}
    <path d="M1000,-50 L1400,-50 L1700,1080 L700,1080 Z" fill="#fff" opacity={0.08} />
    <Wallet x={1220} y={1040} s={1.6} bed={false} />
    <g transform="translate(1260,1000)"><Percy x={0} y={0} s={2.3} mood="smug" tip={1} /></g>
    <g transform="translate(1690,560) rotate(8)"><rect x={-150} y={-110} width={300} height={220} fill="#f6efd8" stroke={INK} strokeWidth={6} />{T(0, -40, 'RENT DUE', 50, DEBT)}{T(0, 30, '$55 / month', 44, INK)}{T(0, 80, 'every month', 28, '#6a6458')}</g>
    <g transform="translate(400,1260)"><Egg x={7} y={0} s={2.4} mood="shock" sweat lookX={1} lookY={-0.2} pose="up" /></g>
  </Svg>
  <Word txt="RENT" x={60} y={50} size={150} />
  <Word txt="DUE." x={560} y={50} size={150} color="#fff" bg="#e8262b" rot={-3} />
  <Badge />
</AbsoluteFill>;

/** 2 – bank teller split: two windows, green 0.39% vs red 22%, hero squished in the middle with a puzzled face. "SAME BANK?!" */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: '#d8d0bc'}}><FontFace /><InkDefs />
  <Svg>
    <rect x={0} y={0} width={960} height={1080} fill="#1f4a34" /><rect x={960} y={0} width={960} height={1080} fill="#5a1a1e" />
    {[0, 960].map((x, i) => <g key={i}><rect x={x + 90} y={260} width={780} height={600} rx={24} fill={i ? '#3a1416' : '#123222'} stroke={INK} strokeWidth={10} />
      <path d={`M${x + 90},560 L${x + 870},560`} stroke="#ffffff22" strokeWidth={6} />{T(x + 480, 370, i ? 'LOANS · WE CHARGE' : 'SAVINGS · WE PAY', 56, i ? '#ffb0a6' : '#b4f0c8')}
      {T(x + 480, 610, i ? '22%' : '0.39%', i ? 300 : 220, i ? '#ff6a5a' : '#5fd08a')}</g>)}
    <rect x={0} y={860} width={1920} height={220} fill="#2b2333" /><rect x={0} y={850} width={1920} height={20} fill="#c4bca8" />
    <g transform="translate(960,1180)"><Egg x={7} y={0} s={2.2} mood="worried" sweat lookX={0.6} lookY={-0.3} pose="shrug" /></g>
    <g transform="translate(1790,860)"><Percy x={0} y={0} s={1.0} mood="happy" tip={1} /></g>
  </Svg>
  <Word txt="SAME" x={420} y={40} size={150} color="#fff" />
  <Word txt="BANK?!" x={980} y={40} size={150} color="#fff" bg="#e8262b" rot={2} />
  <Badge top />
</AbsoluteFill>;

/** 3 – sunrise doorstep: Percy dragged out the door with his suitcase, EVICTED stamp, hero with headband and Pearl cheering. "EVICT HIM." */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffd27a 0%, #ff9a62 55%, #c8584a 100%)'}}><FontFace /><InkDefs />
  <Svg>
    <circle cx={1500} cy={420} r={220} fill="#fff3c4" opacity={0.7} />
    <rect x={1060} y={180} width={520} height={760} fill="#c8794e" stroke={INK} strokeWidth={8} /><rect x={1180} y={420} width={280} height={520} fill="#141218" stroke={INK} strokeWidth={8} />
    <rect x={1180} y={420} width={110} height={520} fill="#3a5a8a" stroke={INK} strokeWidth={6} transform="skewY(-8)" />
    <rect x={0} y={940} width={1920} height={140} fill="#5a4a46" /><rect x={1110} y={930} width={420} height={40} rx={8} fill="#8a6a3a" stroke={INK} strokeWidth={5} />
    <g transform="translate(860,930) rotate(-12)"><Percy x={0} y={0} s={1.6} mood="shock" suitcase keys={false} /></g>
    <g transform="translate(1000,420) rotate(-14)"><rect x={-260} y={-80} width={520} height={160} rx={18} fill="none" stroke="#c8202a" strokeWidth={14} /><text x={0} y={40} textAnchor="middle" fontFamily="Montserrat, 'Arial Black', sans-serif" fontWeight={900} fontSize={110} fill="#c8202a">EVICTED</text></g>
    <g transform="translate(380,1250)"><Egg x={7} y={0} s={2.3} mood="determined" band="#3fbf6a" lookX={1} pose="point" /></g>
    <g transform="translate(1340,935)"><Pearl x={0} y={0} s={0.95} mood="happy" pose="up" lookX={-1} /></g>
  </Svg>
  <Word txt="EVICT" x={60} y={40} size={150} />
  <Word txt="HIM." x={640} y={40} size={150} color="#fff" bg="#e8262b" rot={-3} />
  <Badge />
</AbsoluteFill>;
