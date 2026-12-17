// Clean, premium vector icons for documentary diagrams (SVG <g> elements, centred at 0,0, ~200 units).
import React from 'react';
import {T, F} from './lib';

const glass = (id: string, a: string, b: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
);

/** payment terminal / card reader */
export const TerminalIcon: React.FC<{screen?: React.ReactNode; glow?: number}> = ({screen, glow = 0}) => (
  <g>
    <defs>{glass('tiBody', '#2a3346', '#121826')}</defs>
    <rect x={-70} y={-110} width={140} height={220} rx={22} fill="url(#tiBody)" stroke="#55627a" strokeWidth={3} />
    <rect x={-54} y={-92} width={108} height={80} rx={8} fill="#0b1a12" stroke={T.teal} strokeOpacity={0.4 + glow * 0.6} strokeWidth={2} />
    {screen}
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={-46 + (i % 3) * 34} y={8 + Math.floor(i / 3) * 28} width={24} height={18} rx={4} fill="#39445a" />)}
  </g>
);

/** classical bank building */
export const BankIcon: React.FC<{color?: string}> = ({color = T.text}) => (
  <g fill="none" stroke={color} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -96 -40 L 0 -100 L 96 -40 Z" fill="rgba(255,255,255,0.06)" />
    <line x1={-90} y1={-26} x2={90} y2={-26} />
    {[-66, -22, 22, 66].map((x) => <line key={x} x1={x} y1={-10} x2={x} y2={58} />)}
    <rect x={-100} y={66} width={200} height={16} rx={3} fill="rgba(255,255,255,0.06)" />
  </g>
);

/** card network hub (globe with orbit ring) */
export const HubIcon: React.FC<{color?: string; rot?: number}> = ({color = T.cyan, rot = 0}) => (
  <g fill="none" stroke={color} strokeWidth={5}>
    <circle r={62} fill="rgba(111,214,255,0.06)" />
    <ellipse rx={28} ry={62} />
    <line x1={-62} y1={0} x2={62} y2={0} />
    <path d="M -54 -30 Q 0 -18 54 -30 M -54 30 Q 0 18 54 30" />
    <g transform={`rotate(${rot})`}><ellipse rx={98} ry={30} strokeOpacity={0.6} transform="rotate(-20)" /><circle cx={92} cy={-34} r={7} fill={color} stroke="none" /></g>
  </g>
);

/** café storefront icon */
export const CafeIcon: React.FC<{color?: string}> = ({color = T.gold}) => (
  <g fill="none" stroke={color} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -90 -30 L -76 -84 L 76 -84 L 90 -30 Z" fill="rgba(242,184,75,0.08)" />
    {[-60, -20, 20, 60].map((x) => <path key={x} d={`M ${x - 20} -30 Q ${x} 0 ${x + 20} -30`} />)}
    <rect x={-80} y={-30} width={160} height={110} rx={4} />
    <rect x={-60} y={6} width={50} height={74} rx={3} />
    <path d="M 18 20 L 58 20 L 54 56 L 22 56 Z" /><path d="M 58 28 Q 72 32 58 46" />
  </g>
);

/** paper banknote (generic, not a real currency design) */
export const Banknote: React.FC<{w?: number; h?: number; label?: string; color?: string}> = ({w = 300, h = 140, label = '$5', color = T.cash}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#cfe3c4" stroke="#4c6b46" strokeWidth={4} />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={6} fill="none" stroke={color} strokeWidth={3} strokeDasharray="2 5" />
    <ellipse cx={0} cy={0} rx={h * 0.32} ry={h * 0.34} fill="#b4d1a6" stroke="#4c6b46" strokeWidth={3} />
    <text x={-w / 2 + 26} y={-h / 2 + 46} fill="#3d5a37" fontFamily={F.head} fontWeight={900} fontSize={h * 0.26}>{label}</text>
    <text x={w / 2 - 26} y={h / 2 - 22} textAnchor="end" fill="#3d5a37" fontFamily={F.head} fontWeight={900} fontSize={h * 0.26}>{label}</text>
  </g>
);

/** payment card (generic) */
export const CardIcon: React.FC<{w?: number}> = ({w = 300}) => {
  const h = w * 0.63;
  return (
    <g>
      <defs><linearGradient id="ciCard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#24365c" /><stop offset="1" stopColor="#0d1629" /></linearGradient></defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.06} fill="url(#ciCard)" stroke="#5a6d94" strokeWidth={3} />
      <rect x={-w / 2 + w * 0.1} y={-h * 0.18} width={w * 0.16} height={h * 0.22} rx={5} fill="#d9b25a" />
      <text x={-w / 2 + w * 0.1} y={h * 0.32} fill="#c9d3e6" fontFamily={F.mono} fontSize={w * 0.07} letterSpacing={3}>•••• •••• •••• 4021</text>
      <g transform={`translate(${w * 0.34},${-h * 0.26})`} fill="none" stroke="#c9d3e6" strokeWidth={3} strokeLinecap="round">
        <path d="M 0 -10 Q 6 0 0 10" /><path d="M 8 -16 Q 18 0 8 16" /><path d="M 16 -22 Q 30 0 16 22" />
      </g>
    </g>
  );
};

/** takeaway coffee cup */
export const CoffeeCup: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -46 -70 L 46 -70 L 36 70 L -36 70 Z" fill="#f1ebe1" stroke="#2b2320" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -42 -20 L 42 -20 L 39 20 L -39 20 Z" fill="#8a5634" />
    <rect x={-54} y={-88} width={108} height={22} rx={8} fill="#3b2a22" stroke="#2b2320" strokeWidth={5} />
  </g>
);
