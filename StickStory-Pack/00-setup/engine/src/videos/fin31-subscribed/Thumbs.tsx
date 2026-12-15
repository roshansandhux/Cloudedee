// fin31 "SUBSCRIBED." thumbnails – 3 new layouts: dark magenta neon aquarium with a giant octopus strangling a wallet with 11 subscription arms,
// marker-on-paper bank statement (repeating charges circled, sticky note), pastel phone close-up of a "dark pattern" cancel dialog (huge KEEP, tiny cancel).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, FontFace, HAND, INK, InkDefs, Otto, Wallet, OTTO, DEBT, PAY} from './kit';

const Word: React.FC<{txt: string; x: number; y: number; size: number; color?: string; rot?: number; bg?: string; stroke?: string}> = ({txt, x, y, size, color = '#f6f2ea', rot = 0, bg, stroke = '#000'}) =>
  <div style={{position: 'absolute', left: x, top: y, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: size, color, lineHeight: 1, transform: `rotate(${rot}deg)`, WebkitTextStroke: bg ? undefined : `${size / 22}px ${stroke}`, paintOrder: 'stroke', background: bg, padding: bg ? '10px 26px' : undefined, borderRadius: bg ? 14 : undefined, textShadow: bg ? undefined : '0 8px 0 rgba(0,0,0,0.45), 0 0 40px rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>{txt}</div>;
const Badge: React.FC<{top?: boolean}> = ({top}) => <div style={{position: 'absolute', left: 40, ...(top ? {top: 36} : {bottom: 36}), padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 26, color: '#17110d'}}>FINNOMICS</div>;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} style={{position: 'absolute'}}>{children}</svg>;
const T = (x: number, y: number, t: string, sz: number, c: string, a: 'middle' | 'start' | 'end' = 'middle') => <text x={x} y={y} textAnchor={a} fontFamily={HAND} fontSize={sz} fill={c}>{t}</text>;

/** 1 – dark magenta neon: a giant smug octopus with 11 arms, each holding a subscription card, squeezing a wallet; sweating hero bottom-left. "11 ARMS." + "$219/MO" */
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 62% 55%, #7a2a8a 0%, #2a0e36 55%, #0a040e 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 16}, (_, i) => <circle key={i} cx={(i * 337) % 1920} cy={150 + ((i * 191) % 850)} r={10 + (i % 4) * 6} fill="none" stroke="#ff9ae8" strokeWidth={4} opacity={0.35} />)}
    <g transform="translate(1260,1080)"><Otto x={0} y={0} s={2.3} mood="smug" arms={11} cards puff={0.6} lookX={-1} bob={0} /></g>
    <g transform="translate(980,960) rotate(-14)"><Wallet x={0} y={0} s={1.7} open={0.5} /></g>
    <g transform="translate(320,1330)"><Egg x={0} y={0} s={2.5} mood="shock" sweat lookX={1} lookY={-0.3} pose="shrug" /></g>
  </Svg>
  <Word txt="11 ARMS." x={60} y={46} size={160} color="#fff" />
  <Word txt="$219/MO" x={110} y={240} size={110} color="#fff" bg="#e8262b" rot={-4} />
  <Badge />
</AbsoluteFill>;

/** 2 – marker on paper: a bank statement on a desk, every repeating charge circled in red marker, a yellow sticky note "CANCEL?!", hero peeking. "FORGOT THESE?" */
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #e8e2d6 0%, #d4ccbc 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 40}, (_, i) => <path key={i} d={`M0,${i * 28} L1920,${i * 28}`} stroke="#c8d4e8" strokeWidth={2} opacity={0.5} />)}
    <g transform="translate(1180,600) rotate(3)"><rect x={-420} y={-470} width={840} height={980} fill="#fffdf6" stroke={INK} strokeWidth={6} />
      {T(-370, -400, 'STATEMENT · NOV', 48, INK, 'start')}<path d="M-380,-380 L380,-380" stroke={INK} strokeWidth={3} />
      {[['COFFEE', '4.50', false], ['SHOWS', '17.99', true], ['GROCERY', '62.10', false], ['MUSIC', '11.99', true], ['GYM', '39.99', true], ['GAS', '41.00', false], ['MEAL KIT', '59.99', true], ['APP STORE', '9.99', true], ['APP STORE', '11.99', true], ['NEWS', '12.99', true]].map(([n, p, rep], i) =>
        <g key={i}>{T(-370, -310 + i * 78, n as string, 44, INK, 'start')}{T(370, -310 + i * 78, `$${p}`, 44, INK, 'end')}
          {rep && <ellipse cx={0} cy={-324 + i * 78} rx={400} ry={36} fill="none" stroke={DEBT} strokeWidth={7} transform={`rotate(${(i % 3 - 1) * 1.5} 0 ${-324 + i * 78})`} />}</g>)}</g>
    <g transform="translate(1660,240) rotate(8)"><rect x={-150} y={-120} width={300} height={240} fill="#ffe94a" stroke={INK} strokeWidth={4} />{T(0, -20, 'CANCEL', 62, DEBT)}{T(0, 60, '?!', 90, DEBT)}</g>
    <g transform="translate(360,1320)"><Egg x={0} y={0} s={2.5} mood="shock" sweat lookX={1} lookY={-0.3} pose="chin" /></g>
  </Svg>
  <Word txt="FORGOT" x={50} y={60} size={150} color="#fff" />
  <Word txt="THESE?" x={90} y={240} size={130} color="#fff" bg="#e8262b" rot={-3} />
  <Badge />
</AbsoluteFill>;

/** 3 – pastel phone close-up: a "dark pattern" cancel dialog: a giant green KEEP button and a tiny grey cancel link, a finger hunting for it, Otto peeking. "FIND CANCEL." */
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(135deg, #ffd6e8 0%, #d8c8ff 100%)'}}><FontFace /><InkDefs />
  <Svg>
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={(i * 263) % 1920} cy={(i * 173) % 1080} r={60 + (i % 3) * 30} fill="#fff" opacity={0.25} />)}
    <g transform="translate(1180,560) rotate(-6)"><rect x={-330} y={-560} width={660} height={1180} rx={70} fill="#16161a" stroke={INK} strokeWidth={8} /><rect x={-300} y={-520} width={600} height={1100} rx={40} fill="#f6f3ea" />
      {T(0, -380, 'Are you sure?', 58, INK)}{T(0, -310, "you'll lose everything", 36, '#7a7486')}
      <rect x={-250} y={-220} width={500} height={220} rx={40} fill={PAY} stroke={INK} strokeWidth={6} />{T(0, -82, 'KEEP', 110, '#fff')}
      <rect x={-250} y={40} width={500} height={110} rx={30} fill={OTTO} stroke={INK} strokeWidth={5} />{T(0, 112, '50% OFF!', 70, '#fff')}
      {T(0, 300, 'cancel', 22, '#b8b4c0')}<ellipse cx={0} cy={293} rx={70} ry={32} fill="none" stroke={DEBT} strokeWidth={6} /></g>
    <path d="M1560,960 Q1440,900 1290,880" stroke={DEBT} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M1290,880 l40,-44 M1290,880 l58,10" stroke={DEBT} strokeWidth={14} strokeLinecap="round" />
    <g transform="translate(1700,560)"><Otto x={0} y={0} s={0.8} mood="smug" arms={5} lookX={-1} bob={0} /></g>
    <g transform="translate(330,1330)"><Egg x={0} y={0} s={2.5} mood="angry" sweat lookX={1} lookY={-0.2} pose="point" /></g>
  </Svg>
  <Word txt="FIND" x={60} y={60} size={160} color="#fff" />
  <Word txt="CANCEL." x={80} y={250} size={130} color="#fff" bg="#e8262b" rot={-4} />
  <Badge />
</AbsoluteFill>;
