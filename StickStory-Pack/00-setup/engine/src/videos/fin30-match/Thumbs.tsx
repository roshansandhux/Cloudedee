// fin30 "MATCH." thumbnails – 3 new layouts: dark cinematic break-room with a giant raccoon hugging a stack of gold envelopes (teal glow),
// pay-stub close-up poster ("EMPLOYER MATCH $0.00" circled), bright yellow split "YOU $1 | BOSS +50¢" coin equation.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, FontFace, HAND, INK, InkDefs, Lefty, Env, GOLD, DEBT, PAY} from './kit';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number; bg?: string; stroke?: string}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0, bg, stroke = '#000'}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: bg ? undefined : `${size / 22}px ${stroke}`, paintOrder: 'stroke', background: bg, padding: bg ? '10px 26px' : undefined, borderRadius: bg ? 14 : undefined, textShadow: bg ? undefined : '0 8px 0 rgba(0,0,0,0.45), 0 0 40px rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>{txt}</div>;
const Badge: React.FC<{top?: boolean; right?: boolean}> = ({top}) => <div style={{position: 'absolute', left: 40, ...(top ? {top: 36} : {bottom: 36}), padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;
const T = (x: number, y: number, t: string, sz: number, c: string, a: 'middle' | 'start' | 'end' = 'middle') => <text x={x} y={y} textAnchor={a} fontFamily={HAND} fontSize={sz} fill={c}>{t}</text>;
const Coin: React.FC<{x: number; y: number; r: number; txt: string}> = ({x, y, r, txt}) => <g><circle cx={x} cy={y + r * 0.1} r={r} fill="#b8902a" /><circle cx={x} cy={y} r={r} fill="#f2c14e" stroke={INK} strokeWidth={r / 12} />
  <circle cx={x} cy={y} r={r * 0.8} fill="none" stroke="#d8a83a" strokeWidth={r / 20} /><text x={x} y={y + r * 0.22} textAnchor="middle" fontFamily="Montserrat, 'Arial Black', sans-serif" fontWeight={900} fontSize={r * 0.62} fill="#6a4a0a">{txt}</text></g>;

/** 1 – dark cinematic: teal glow, a giant smug raccoon in a bandit mask hugging a pile of gold MATCH envelopes, sweating hero bottom-left. "FREE MONEY?" + "IGNORED." */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 64% 58%, #1f6a6a 0%, #0b1c22 55%, #05080a 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={(i * 337) % 1920} cy={200 + ((i * 191) % 800)} r={3 + (i % 3)} fill={GOLD} opacity={0.5} />)}
    <rect x={700} y={900} width={1220} height={40} rx={10} fill="#d8d2c4" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${1000 + (i % 4) * 190 - (i > 3 ? -95 : 0)},${840 - Math.floor(i / 4) * 110}) rotate(${(i % 3 - 1) * 8})`}><Env x={0} y={0} s={0.9} glow={0.3} /></g>)}
    <g transform="translate(1340,980)"><Lefty x={0} y={0} s={2.3} mood="smug" sack={1.2} grab={0.3} lookX={-1} /></g>
    <g transform="translate(330,1330)"><Egg x={0} y={0} s={2.5} mood="shock" sweat lookX={1} lookY={-0.3} pose="shrug" /></g>
  </Svg>
  <Word txt="FREE MONEY?" x={60} y={46} size={150} color="#fff" />
  <Word txt="IGNORED." x={120} y={230} size={110} color="#fff" bg="#e8262b" rot={-4} />
  <Badge />
</AbsoluteFill>;

/** 2 – pay-stub poster: a giant paper pay stub on a wooden desk, the EMPLOYER MATCH line $0.00 circled in red marker, the hero peeking. "$0.00?!" */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #7a4e2e 0%, #5a3820 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M0,${i * 96 + 20} Q960,${i * 96 + (i % 2 ? 40 : 0)} 1920,${i * 96 + 30}`} stroke="#4a2e18" strokeWidth={4} opacity={0.4} fill="none" />)}
    <g transform="translate(1160,560) rotate(-4)">
      <rect x={-560} y={-420} width={1120} height={880} fill="#000" opacity={0.25} transform="translate(16,20)" />
      <rect x={-560} y={-420} width={1120} height={880} fill="#fbf8f0" stroke={INK} strokeWidth={6} />
      <rect x={-560} y={-420} width={1120} height={110} fill="#2e5a8a" />{T(-520, -345, 'EARNINGS STATEMENT', 54, '#fff', 'start')}
      {[['GROSS PAY', '$4,166.67', INK], ['401(k) – YOU', '$0.00', INK], ['TAXES', '−$612.40', INK], ['NET PAY', '$3,554.27', INK]].map(([a, b, c], i) =>
        <g key={a}><path d={`M-520,${-230 + i * 100} L520,${-230 + i * 100}`} stroke="#d8d2c4" strokeWidth={3} />{T(-500, -250 + i * 100, a, 52, c, 'start')}{T(500, -250 + i * 100, b, 52, c, 'end')}</g>)}
      <rect x={-540} y={190} width={1080} height={120} fill="#fff27a" opacity={0.7} />
      {T(-500, 275, 'EMPLOYER MATCH', 70, INK, 'start')}{T(500, 275, '$0.00', 84, '#c83a2a', 'end')}
      <ellipse cx={370} cy={250} rx={210} ry={90} fill="none" stroke="#e8262b" strokeWidth={14} transform="rotate(-4 370 250)" />
      <path d="M140,330 Q60,400 -40,390" stroke="#e8262b" strokeWidth={10} fill="none" />{T(-60, 410, 'free $1,500/yr!', 54, '#e8262b', 'end')}
    </g>
    <g transform="translate(290,1300)"><Egg x={0} y={0} s={2.4} mood="worried" sweat lookX={1} lookY={-0.4} pose="chin" /></g>
  </Svg>
  <Word txt="$0.00?!" x={60} y={40} size={170} color="#fff" />
  <Badge />
</AbsoluteFill>;

/** 3 – bright yellow split equation: left "YOU $1" coin, right "BOSS +50¢" coin flying in, hero half body with a green headband grinning. "+50% FREE" */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#ffd23a'}}><FontFace /><InkDefs />
  <Svg>
    <path d="M1100,0 L1920,0 L1920,1080 L900,1080 Z" fill="#1fa35a" />
    {Array.from({length: 22}, (_, i) => <path key={i} d={`M${1450},${560} L${1450 + Math.cos(i / 22 * Math.PI * 2) * 1400},${560 + Math.sin(i / 22 * Math.PI * 2) * 1400}`} stroke="#fff" strokeWidth={30} opacity={0.08} />)}
    <Coin x={780} y={600} r={210} txt="$1" />{T(780, 900, 'YOU', 72, INK)}
    <text x={1060} y={660} textAnchor="middle" fontFamily="Montserrat, 'Arial Black', sans-serif" fontWeight={900} fontSize={200} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">+</text>
    <g transform="rotate(10 1470 560)"><Coin x={1470} y={560} r={170} txt="50¢" /></g>{T(1470, 840, 'YOUR JOB', 64, '#fff')}
    {[0, 1, 2].map((i) => <path key={i} d={`M${1700 + i * 30},${440 + i * 60} L${1820 + i * 30},${420 + i * 60}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />)}
    <g transform="translate(270,1330)"><Egg x={0} y={0} s={2.5} mood="happy" band="#3fbf6a" lookX={1} lookY={-0.2} pose="point" /></g>
  </Svg>
  <Word txt="+50%" x={70} y={120} size={190} color="#fff" />
  <Word txt="FREE." x={700} y={150} size={130} color="#fff" bg="#e8262b" rot={-4} />
  <Badge top />
</AbsoluteFill>;
