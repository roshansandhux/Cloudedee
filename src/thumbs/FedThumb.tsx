// YouTube thumbnail: "The Fed Is RAISING Rates in December — Fed Rate Hike Explained"
// Render:  npm run stills -- FedThumb-1   (also -2, -3)   → out/stills/FedThumb-1/f00000.png
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from '../rig/Character';
import {lookOf} from '../cast';
import {FONT, INK} from '../lib/theme';
import {ensureFonts} from '../lib/fonts';

ensureFonts();

const W = 1280;
const H = 720;

type Variant = {bg: [string, string]; ray: string; top: string; big: string; tag: string; bigFill?: string};
export const FED_VARIANTS: Variant[] = [
  {bg: ['#1d4f9c', '#5ab4ec'], ray: 'rgba(255,255,255,0.07)', top: 'THE FED IS', big: 'RAISING RATES', tag: 'IN DECEMBER?!'},
  {bg: ['#5a0f1c', '#d8433a'], ray: 'rgba(255,220,180,0.08)', top: 'RATE HIKE', big: 'IN DECEMBER', tag: 'EXPLAINED', bigFill: '#ffd23f'},
  {bg: ['#13233f', '#2f5f8f'], ray: 'rgba(160,220,255,0.08)', top: 'YOUR LOANS', big: 'JUST GOT PRICIER', tag: 'FED HIKE EXPLAINED'},
];

// thick white "sticker" outline + ink outline around text
const Sticker: React.FC<{x: number; y: number; size: number; fill: string; children: string; rot?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, size, fill, children, rot = 0, anchor = 'start'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} fontFamily={FONT} fontWeight={700} fontSize={size} textAnchor={anchor}>
    <text y={size * 0.06} fill="rgba(0,0,0,0.35)" stroke="rgba(0,0,0,0.35)" strokeWidth={size * 0.32} strokeLinejoin="round">{children}</text>
    <text fill="#fff" stroke="#fff" strokeWidth={size * 0.26} strokeLinejoin="round">{children}</text>
    <text fill={fill} stroke={INK} strokeWidth={size * 0.06} strokeLinejoin="round" paintOrder="stroke">{children}</text>
  </g>
);

const Snow: React.FC = () => {
  const flakes = Array.from({length: 46}, (_, i) => {
    const r = Math.sin(i * 91.7) * 0.5 + 0.5;
    const q = Math.sin(i * 37.3 + 2) * 0.5 + 0.5;
    return {x: r * W, y: q * H, s: 2 + ((i * 7) % 5)};
  });
  return (
    <g fill="#fff" opacity={0.75}>
      {flakes.map((f, i) => (
        <circle key={i} cx={f.x} cy={f.y} r={f.s} />
      ))}
    </g>
  );
};

// rising chart arrow
const Arrow: React.FC = () => {
  const pts = '600,650 720,570 800,610 900,470 980,500 1200,330';
  return (
    <g>
      <polyline points={pts} fill="none" stroke="#fff" strokeWidth={62} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={pts} fill="none" stroke={INK} strokeWidth={44} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={pts} fill="none" stroke="#ff4a3d" strokeWidth={32} strokeLinejoin="round" strokeLinecap="round" />
      <g transform="translate(1200 330) rotate(52)">
        <path d="M-58,-10 L0,-92 L58,-10 Z" fill="#fff" stroke="#fff" strokeWidth={20} strokeLinejoin="round" />
        <path d="M-50,-14 L0,-84 L50,-14 Z" fill="#ff4a3d" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </g>
    </g>
  );
};

// "Percent" – a smug interest-rate blob in a Santa hat, flexing on the arrow
const Percent: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <defs>
      <radialGradient id="pBody" cx="0.38" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#ff8a6e" />
        <stop offset="0.55" stopColor="#e8382e" />
        <stop offset="1" stopColor="#a8201d" />
      </radialGradient>
    </defs>
    <ellipse cx={0} cy={168} rx={120} ry={18} fill="rgba(0,0,0,0.25)" />
    {/* legs */}
    {[-46, 46].map((lx) => (
      <g key={lx}>
        <path d={`M${lx},100 L${lx},150`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d={`M${lx},100 L${lx},150`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
        <ellipse cx={lx + (lx > 0 ? 10 : -10)} cy={158} rx={30} ry={15} fill="#2b2333" />
      </g>
    ))}
    {/* arms flexing */}
    <path d="M-140,10 Q-200,-10 -190,-80" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d="M-140,10 Q-200,-10 -190,-80" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" />
    <circle cx={-190} cy={-92} r={26} fill="#fff" stroke={INK} strokeWidth={6} />
    <path d="M140,10 Q200,-10 190,-80" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d="M140,10 Q200,-10 190,-80" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" />
    <circle cx={190} cy={-92} r={26} fill="#fff" stroke={INK} strokeWidth={6} />
    {/* body */}
    <circle cx={0} cy={0} r={150} fill="#fff" />
    <circle cx={0} cy={0} r={140} fill="url(#pBody)" stroke={INK} strokeWidth={7} />
    <ellipse cx={-55} cy={-70} rx={42} ry={22} fill="rgba(255,255,255,0.35)" transform="rotate(-30 -55 -70)" />
    {/* big % on the belly */}
    <g fill="#fff" stroke={INK} strokeWidth={5}>
      <circle cx={-30} cy={80} r={12} />
      <circle cx={30} cy={118} r={12} />
      <path d="M38,38 L-30,118" strokeWidth={0} />
    </g>
    <path d="M30,72 L-30,126" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M30,72 L-30,126" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    {/* face */}
    <path d="M-82,-52 L-22,-30" stroke={INK} strokeWidth={13} strokeLinecap="round" />
    <path d="M82,-52 L22,-30" stroke={INK} strokeWidth={13} strokeLinecap="round" />
    <circle cx={-48} cy={-6} r={25} fill="#fff" stroke={INK} strokeWidth={5} />
    <circle cx={48} cy={-6} r={25} fill="#fff" stroke={INK} strokeWidth={5} />
    <circle cx={-42} cy={-2} r={11} fill={INK} />
    <circle cx={42} cy={-2} r={11} fill={INK} />
    <path d="M-60,26 Q0,62 60,26 Q40,46 0,46 Q-40,46 -60,26 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* santa hat */}
    <g transform="rotate(14)">
      <path d="M-100,-118 Q-20,-260 120,-210 Q70,-170 92,-118 Z" fill="#e8382e" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={126} cy={-212} r={26} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={-116} y={-136} width={224} height={42} rx={21} fill="#fff" stroke={INK} strokeWidth={6} />
    </g>
  </g>
);

// rounded pill label
// x = right edge
const Pill: React.FC<{x: number; y: number; text: string; fill: string; color: string; size: number; rot?: number}> = ({x, y, text, fill, color, size, rot = 0}) => {
  const w = text.length * size * 0.62 + size * 1.1;
  const h = size * 1.55;
  return (
    <g transform={`translate(${x - w / 2} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 + 4} y={-h / 2 + 7} width={w} height={h} rx={h / 2} fill="rgba(0,0,0,0.3)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={INK} strokeWidth={6} />
      <text y={size * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={color}>
        {text}
      </text>
    </g>
  );
};

export const FedThumb: React.FC<{variant: number}> = ({variant}) => {
  const v = FED_VARIANTS[variant] ?? FED_VARIANTS[0];
  const dex = lookOf('dex');
  return (
    <AbsoluteFill>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.55" r="0.85">
            <stop offset="0" stopColor={v.bg[1]} />
            <stop offset="1" stopColor={v.bg[0]} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* sun rays */}
        <g transform="translate(860 470)">
          {Array.from({length: 18}, (_, i) => (
            <path key={i} d="M0,0 L1400,-120 L1400,120 Z" fill={v.ray} transform={`rotate(${i * 20})`} />
          ))}
        </g>
        <Snow />
        <Arrow />
        <Percent x={900} y={470} />
        {/* Dex, shocked, sticker outline, cropped at the waist */}
        <g transform="translate(300 1030) scale(1.55)">
          <g style={{filter: 'drop-shadow(0 0 0 #fff)'}}>
            <g transform="translate(0 0)" style={{filter: 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(6px 8px 0 rgba(0,0,0,0.3))'}}>
              <Character uid="fedDex" look={dex} frame={0} mood="scared" talk={0.9} facing={1} pose={['up', 'up']} />
            </g>
          </g>
        </g>
        {/* sweat drops */}
        <g fill="#bfe8ff" stroke={INK} strokeWidth={4}>
          <path d="M470,330 q14,22 0,30 q-14,-8 0,-30 Z" />
          <path d="M130,360 q12,20 0,27 q-12,-7 0,-27 Z" />
        </g>
        {/* headline */}
        <Sticker x={1250} y={104} size={64} fill="#fff" anchor="end" rot={-2}>{v.top}</Sticker>
        <Sticker x={1252} y={208} size={v.big.length > 13 ? 82 : 102} fill={v.bigFill ?? '#ff3b30'} anchor="end" rot={-2}>{v.big}</Sticker>
        <Pill x={1245} y={672} text={v.tag} fill="#ffd23f" color={INK} size={40} rot={-3} />
        {/* snowflake badge = December */}
        <g transform="translate(70 70)">
          <circle r={46} fill="#fff" stroke={INK} strokeWidth={6} />
          {[0, 60, 120].map((a) => (
            <path key={a} d="M0,-30 L0,30 M-9,-22 L0,-14 L9,-22 M-9,22 L0,14 L9,22" stroke="#3b7fd4" strokeWidth={6} strokeLinecap="round" fill="none" transform={`rotate(${a})`} />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
