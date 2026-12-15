// fin29 "FEES." thumbnails – 3 new layouts: sunny meadow macro (bokeh) with a giant sipping mosquito, blueprint/graph-paper straw diagram,
// honey-label poster with a draining jar.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Older} from '../fin26-minimum/kit';
import {Egg, FontFace, HAND, INK, InkDefs, Sip, FundJar, DEBT, PAY, STRAW, HONEY} from './kit';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number; bg?: string; stroke?: string}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0, bg, stroke = '#000'}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: bg ? undefined : `${size / 22}px ${stroke}`, paintOrder: 'stroke', background: bg, padding: bg ? '10px 26px' : undefined, borderRadius: bg ? 14 : undefined, textShadow: bg ? undefined : '0 8px 0 rgba(0,0,0,0.45), 0 0 40px rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>{txt}</div>;
const Badge: React.FC<{top?: boolean}> = ({top}) => <div style={{position: 'absolute', left: 40, ...(top ? {top: 36} : {bottom: 36}), padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;
const T = (x: number, y: number, t: string, sz: number, c: string, a: 'middle' | 'start' = 'middle') => <text x={x} y={y} textAnchor={a} fontFamily={HAND} fontSize={sz} fill={c}>{t}</text>;

/** 1 – sunny meadow macro: bokeh light, a giant smug mosquito drinking from a gold-coin jar with a striped straw, shocked hero. "1% FEE?" */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #a8dcf0 0%, #d8f0c0 55%, #7fb062 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 18}, (_, i) => <circle key={i} cx={(i * 263) % 1920} cy={120 + ((i * 157) % 700)} r={40 + (i % 5) * 26} fill={['#fff7c0', '#ffffff', '#ffd6ea', '#c8f0a0'][i % 4]} opacity={0.35} />)}
    <ellipse cx={960} cy={1060} rx={1200} ry={120} fill="#5f9a52" />
    <g transform="translate(1180,1080)"><FundJar x={0} y={0} s={2.1} lvl={0.75} label="YOUR $" /></g>
    <g transform="translate(1560,360)"><Sip x={0} y={0} s={2.6} mood="smug" fat={0.8} straw={300} strawW={22} strawAng={34} sip={1} chain /></g>
    <g transform="translate(330,1320)"><Egg x={0} y={0} s={2.5} mood="shock" sweat lookX={1} lookY={-0.3} pose="guard" /></g>
  </Svg>
  <Word txt="1% FEE?" x={60} y={46} size={160} color="#fff" />
  <Word txt="−$316K" x={130} y={240} size={110} color="#fff" bg="#e8262b" rot={-4} />
  <Badge />
</AbsoluteFill>;

/** 2 – blueprint: white technical drawing on blue graph paper, two straws with measurement callouts, hero half body pointing. "20× BIGGER." */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: '#1d4f8a'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 49}, (_, i) => <path key={`v${i}`} d={`M${i * 40},0 L${i * 40},1080`} stroke="#fff" strokeWidth={i % 5 ? 1 : 2.5} opacity={i % 5 ? 0.12 : 0.22} />)}
    {Array.from({length: 28}, (_, i) => <path key={`h${i}`} d={`M0,${i * 40} L1920,${i * 40}`} stroke="#fff" strokeWidth={i % 5 ? 1 : 2.5} opacity={i % 5 ? 0.12 : 0.22} />)}
    <g stroke="#fff" fill="none" strokeWidth={6}>
      <rect x={760} y={330} width={150} height={680} rx={12} /><path d="M760,330 Q835,250 910,330" />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M760,${400 + i * 80} L910,${440 + i * 80}`} strokeWidth={3} opacity={0.6} />)}
      <rect x={1240} y={330} width={10} height={680} />
      <path d="M720,1040 L950,1040 M720,1025 L720,1055 M950,1025 L950,1055" strokeWidth={4} /><path d="M1200,1040 L1290,1040" strokeWidth={4} />
    </g>
    <rect x={760} y={330} width={150} height={680} rx={12} fill={STRAW} opacity={0.55} /><rect x={1240} y={330} width={10} height={680} fill={PAY} />
    {T(835, 300, '1.00%', 80, '#fff')}{T(1245, 300, '0.05%', 80, '#9fe8b4')}
    <g transform="translate(1520,620) rotate(-6)"><rect x={-170} y={-60} width={340} height={120} rx={12} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="14 10" />{T(0, 20, 'same jar', 54, '#fff')}</g>
    <g transform="translate(330,1330)"><Egg x={0} y={0} s={2.5} mood="angry" lookX={1} pose="point" band="#3fbf6a" /></g>
  </Svg>
  <Word txt="20×" x={1300} y={60} size={190} color="#fff" />
  <Word txt="BIGGER." x={1180} y={800} size={120} color="#fff" bg="#e8262b" rot={-3} />
  <Badge />
</AbsoluteFill>;

/** 3 – honey-label poster: amber background, ornate cream label, jar draining up a straw into a fat mosquito, hero holding an empty spoon. "SIP. SIP. SIP." */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 40% 45%, #ffcf5a 0%, #e89a1a 55%, #8a4a08 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 160 - 40},0 l90,52 l0,104 l-90,52 l-90,-52 l0,-104 Z`} transform={`translate(0,${(i % 2) * 156 + 760})`} fill="none" stroke="#7a4208" strokeWidth={5} opacity={0.35} />)}
    <g transform="translate(1000,560) rotate(-3)"><rect x={-380} y={-330} width={760} height={620} rx={40} fill="#fff4d6" stroke={INK} strokeWidth={8} /><rect x={-350} y={-300} width={700} height={560} rx={28} fill="none" stroke={HONEY} strokeWidth={6} strokeDasharray="4 12" />
      {T(0, -230, '~ PURE FEES ~', 56, '#8a4a08')}{T(0, 230, 'sipped slowly for 40 years', 36, '#8a4a08')}</g>
    <g transform="translate(980,860)"><FundJar x={0} y={0} s={1.5} lvl={0.18} label="RETIREMENT" /></g>
    <g transform="translate(1540,300)"><Sip x={0} y={0} s={2.2} mood="tipsy" fat={1} chain straw={420} strawW={20} strawAng={44} sip={1} /></g>
    <g transform="translate(330,1330)"><Egg x={0} y={0} s={2.5} mood="sad" lookX={1} lookY={-0.2} pose="hold" /><Older x={0} y={0} s={2.5} /></g>
  </Svg>
  <Word txt="SIP. SIP." x={60} y={48} size={150} color="#fff" />
  <Word txt="SIP." x={1000} y={48} size={150} color="#fff" bg={DEBT} rot={4} />
  <Badge />
</AbsoluteFill>;
