// fin13 thumbnails – 3 DIFFERENT layouts (variety rule), fictional characters only:
// 1 owner's reference look (ZJhPjeZxL_I): giant words BEHIND a shocked shopper's head + bottom line + floating receipts (red-circled TARIFF), teal/amber.
// 2 PaperBillions top text "YOU PAY" + a giant tariff tag slapped on a sweating shopper at a night container port (orange glow).
// 3 split screen "THEM?" vs "YOU?" – factory side (green) vs checkout side (red), Finn in the middle pointing.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook, CHand} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a';
const SHOP: CaricLook = {hair: '#5a3a22', hairHi: '#9a6a42', skin: ['#ffe0c4', '#f0bf94', '#c98a5e'], jacket: '#2a7ad8', jacketHi: '#7ab4ff', shirt: '#f4ead0', glasses: false, style: 'neat', age: 0};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#d8452a', jacketHi: '#ff8a6a', shirt: '#f4ead0', glasses: false, style: 'spiky', age: 0};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Receipt: React.FC<{x: number; y: number; r: number; s?: number; blur?: number; circle?: boolean}> = ({x, y, r, s = 1, blur = 0, circle}) =>
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} style={{filter: `blur(${blur}px) drop-shadow(0 18px 24px rgba(0,0,0,.55))`}}>
    <path d="M-130,-230 L130,-230 L130,210 L110,230 L90,210 L70,230 L50,210 L30,230 L10,210 L-10,230 L-30,210 L-50,230 L-70,210 L-90,230 L-110,210 L-130,230Z" fill="#fbf8f0" />
    <text y={-180} textAnchor="middle" fontFamily="Courier New" fontWeight={700} fontSize={30} fill={INK}>RECEIPT</text>
    {['TOY ROBOT  12.00', 'HOODIE     34.00', 'LAMP       41.00', 'TARIFF ↑   +$$$'].map((l, i) => <text key={i} x={-110} y={-110 + i * 56} fontFamily="Courier New" fontWeight={700} fontSize={24} fill={i === 3 ? RED : INK}>{l}</text>)}
    <text x={-110} y={150} fontFamily="Courier New" fontWeight={900} fontSize={30} fill={INK}>TOTAL  ???</text>
    {circle && <ellipse cx={0} cy={58} rx={140} ry={40} fill="none" stroke={RED} strokeWidth={8} transform="rotate(-5)" />}
  </g>;
const Wide: React.FC<{y: number; w: number; size: number; x?: number; fill?: string; children: string}> = ({y, w, size, x = 960, fill = 'url(#silv)', children}) =>
  <text x={x} y={y} textAnchor="middle" textLength={w} lengthAdjust="spacingAndGlyphs" fontFamily="Anton, Impact, sans-serif" fontSize={size} fill={fill} style={{filter: 'drop-shadow(0 10px 18px rgba(0,0,0,.7))'}}>{children}</text>;
const Tagx: React.FC<{x: number; y: number; r: number; s: number; text: string}> = ({x, y, r, s, text}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={9}>
  <path d="M-170,-80 L-110,-140 L190,-140 L190,140 L-110,140 L-170,80Z" fill="#ffd86a" style={{filter: `drop-shadow(0 0 40px ${GOLD})`}} /><circle cx={-110} cy={0} r={20} fill={INK} />
  <path d="M-130,0 Q-260,-60 -300,-180" fill="none" stroke="#c9302c" strokeWidth={8} /><text x={40} y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={RED} stroke="none">{text}</text></g>;

// 1 – reference look: words behind the head
export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #4a3212 0%, #0c2426 40%, #04100f 75%, #020807 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><linearGradient id="silv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f1efe9" /><stop offset="1" stopColor="#bdb8ae" /></linearGradient></defs>
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={random('q' + i) * 1920} cy={random('qq' + i) * 620} r={20 + random('qr' + i) * 40} fill="#ffd9a0" opacity={0.1} style={{filter: 'blur(8px)'}} />)}
    <circle cx={960} cy={360} r={330} fill="#ffb060" opacity={0.35} style={{filter: 'blur(90px)'}} />
    <Wide y={380} w={1820} size={400}>WHO PAYS?</Wide>
    <Receipt x={1590} y={470} r={12} s={0.9} blur={1.5} />
    <Receipt x={170} y={880} r={-16} s={0.8} blur={3} />
    <g transform="translate(960 560)"><Caricature id="u1" R={260} L={SHOP} e="shock" rim="#ffb060" sweat={2} /></g>
    <Receipt x={420} y={620} r={-12} s={1} circle />
    <Wide y={1010} w={760} size={170} x={720}>TARIFFS =</Wide>
    <Wide y={1010} w={330} size={170} x={1300} fill={RED}>YOU?</Wide>
    <g transform="translate(1745 720) scale(0.72)" style={{filter: 'drop-shadow(0 0 18px #47d7ff)'}}><Caricature id="f1" R={130} L={FINN} e="shock" rim="#47d7ff" sweat={1} /></g>
  </svg>
  <Badge />
</AbsoluteFill>;

// 2 – PaperBillions top text: giant tariff tag slapped on a sweating shopper at a night port
export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 60%, #6a2a06 0%, #1a0a02 70%, #060201 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {Array.from({length: 16}, (_, i) => <circle key={i} cx={random('p' + i) * 1920} cy={480 + random('py' + i) * 700} r={150 + random('pr' + i) * 240} fill="#ff8a2a" opacity={0.16} style={{filter: 'blur(55px)'}} />)}
    {Array.from({length: 10}, (_, i) => <rect key={i} x={1180 + (i % 5) * 150} y={560 - Math.floor(i / 5) * 80} width={140} height={74} fill={['#d84a2a', '#2a7ad8', '#2aa86a', '#e8a42a', '#8a4ad8'][i % 5]} stroke={INK} strokeWidth={6} opacity={0.85} />)}
    <g transform="translate(1600 260)" stroke={INK} strokeWidth={10} fill="#e8a42a"><rect x={-20} y={0} width={40} height={600} /><rect x={-260} y={-30} width={520} height={50} /></g>
    <g transform="translate(980 520)"><Caricature id="u2" R={270} L={SHOP} e="panic" rim="#ff8a2a" sweat={3} /></g>
    <Tagx x={1470} y={420} r={18} s={1.0} text="+20%" />
    <CHand x={700} y={880} s={1.3} r={-40} skin="#f0bf94" /><CHand x={1260} y={880} s={1.3} r={40} skin="#f0bf94" />
    <g transform="translate(300 860)" style={{filter: 'drop-shadow(0 0 22px #ffcf3a)'}}><Caricature id="f2" R={130} L={FINN} e="shock" rim={GOLD} sweat={1} /></g>
  </svg>
  <TopText parts={[['YOU', 'w'], ['PAY', 'box']]} size={190} />
  <Badge />
</AbsoluteFill>;

// 3 – split screen: THEM? (factory, green) vs YOU? (checkout, red)
export const Thumb3: React.FC = () => <AbsoluteFill style={{background: '#000'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={960} height={1080} fill="#0c3a1e" /><rect x={960} width={960} height={1080} fill="#4a0a0e" />
    <circle cx={480} cy={520} r={380} fill="#2fd07a" opacity={0.25} style={{filter: 'blur(80px)'}} /><circle cx={1440} cy={520} r={380} fill={RED} opacity={0.3} style={{filter: 'blur(80px)'}} />
    <g transform="translate(480 700)" stroke={INK} strokeWidth={10}><rect x={-260} y={-220} width={520} height={260} fill="#8a8a94" /><path d="M-260,-220 L-180,-300 L-100,-220 L-20,-300 L60,-220 L140,-300 L220,-220" fill="#6a6a74" /><rect x={140} y={-460} width={60} height={200} fill="#6a6a74" />
      <text y={-60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill="#c9ffd8" stroke="none">FACTORY</text></g>
    <g transform="translate(1440 700)" stroke={INK} strokeWidth={10}><rect x={-260} y={-120} width={520} height={160} fill="#3a4a5a" /><rect x={60} y={-300} width={180} height={170} rx={12} fill="#2a3440" /><rect x={80} y={-280} width={140} height={70} fill="#7ef7c8" />
      <g transform="translate(-120 -230) rotate(-8)"><path d="M-100,-150 L100,-150 L100,150 L-100,150Z" fill="#fbf8f0" /><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={RED} stroke="none">+$$$</text></g></g>
    <rect x={952} y={0} width={16} height={1080} fill="#fff" />
    <text x={480} y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={210} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">THEM?</text>
    <text x={1440} y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={210} fill={GOLD} stroke={INK} strokeWidth={14} paintOrder="stroke">YOU?</text>
    <g transform="translate(960 640)" style={{filter: 'drop-shadow(0 0 26px #fff)'}}><Caricature id="f3" R={210} L={FINN} e="shock" rim="#ffffff" sweat={2} /></g>
  </svg>
  <Badge />
</AbsoluteFill>;
