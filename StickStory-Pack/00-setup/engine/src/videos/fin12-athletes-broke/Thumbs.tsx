// fin12 thumbnails (code-drawn backup; owner may supply AI art – then composite like fin11 ThumbAI3). PaperBillions formula, new scenes:
// 1 "RICH → BROKE" (Ray clutching an empty wallet, his cars & chains sucked into a money vortex, stadium green), 2 "1 IN 6" (six players,
// one falling through a trapdoor, blue), 3 "$885K → ?" (giant paycheck with tax-bites, orange). Ray Rocket is FICTIONAL.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Caricature, CaricLook, CHand} from '../../styles/stickstory/caricature';
import {TopText} from '../fin10-nvidia-history/Thumbs';

const RED = '#e8262e', INK = '#1a1216', GOLD = '#ffcf3a', G = '#76ff3a';
const RAYC: CaricLook = {hair: '#1a1210', hairHi: '#4a3a30', skin: ['#d8a07a', '#a8693e', '#6a3e1e'], jacket: '#f0b52a', jacketHi: '#ffd86a', shirt: '#1a1a22', glasses: false, style: 'bald', age: 0};
const FINN: CaricLook = {hair: '#3a2416', hairHi: '#8a5a32', skin: ['#ffe6c8', '#f2c08f', '#c98558'], jacket: '#2f6ad8', jacketHi: '#7aa2ff', shirt: GOLD, glasses: false, style: 'spiky', age: 0};
const Badge: React.FC = () => <div style={{position: 'absolute', left: 28, bottom: 24, padding: '6px 18px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: 'Montserrat', fontWeight: 900, fontSize: 30, color: '#17110d', zIndex: 5}}>FINNOMICS</div>;
const Smoke: React.FC<{c: string; seed: string}> = ({c, seed}) => <>{Array.from({length: 16}, (_, i) => <circle key={i} cx={random(seed + i) * 1920} cy={480 + random(seed + 'y' + i) * 700} r={150 + random(seed + 'r' + i) * 240} fill={c} opacity={0.18} style={{filter: 'blur(55px)'}} />)}</>;
const FinnC: React.FC<{rim?: string; id: string}> = ({rim = '#47d7ff', id}) => <g transform="translate(300 860)" style={{filter: `drop-shadow(0 0 22px ${rim})`}}><Caricature id={id} R={130} L={FINN} e="shock" rim={rim} sweat={1} /></g>;
const Num: React.FC<{x: number; y: number}> = ({x, y}) => <text x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={110} fill="#1a1a22" stroke="#fff" strokeWidth={6} paintOrder="stroke">00</text>;
const Car: React.FC<{c: string}> = ({c}) => <g stroke={INK} strokeWidth={8}><path d="M-110,0 L-90,-40 L-40,-70 L50,-70 L90,-40 L120,-30 L120,10 L-110,10Z" fill={c} /><circle cx={-60} cy={12} r={22} fill="#222" /><circle cx={70} cy={12} r={22} fill="#222" /><path d="M-30,-62 L40,-62 L70,-38 L-60,-38Z" fill="#9fe8ff" /></g>;

export const Thumb1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 50%, #0f4a1c 0%, #031206 70%, #010402 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c={G} seed="a1" />
    <ellipse cx={1500} cy={430} rx={330} ry={150} fill="none" stroke={G} strokeWidth={16} strokeDasharray="50 30" style={{filter: `drop-shadow(0 0 20px ${G})`}} />
    {[[1260, 360, RED, 20], [1720, 330, '#3f8cff', -25], [1500, 560, GOLD, 10]].map(([x, y, c, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(0.9)`}><Car c={c as string} /></g>)}
    {[[1380, 250], [1650, 520]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} fill="none" stroke={GOLD} strokeWidth={14} style={{filter: `drop-shadow(0 0 12px ${GOLD})`}}><ellipse rx={60} ry={42} /></g>)}
    <g transform="translate(900 470)"><Caricature id="a1" R={270} L={RAYC} e="panic" rim={G} sweat={2} /><Num x={0} y={430} /></g>
    <g transform="translate(900 880) rotate(-8)" stroke={INK} strokeWidth={9}><rect x={-160} y={-80} width={320} height={160} rx={18} fill="#6a3a1a" /><rect x={-150} y={-70} width={300} height={60} rx={12} fill="#8a4a22" /><text y={58} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={70} fill={GOLD} stroke="none">$0</text></g>
    <CHand x={720} y={880} s={1.3} r={-40} skin="#a8693e" /><CHand x={1080} y={870} s={1.3} r={40} skin="#a8693e" />
    <FinnC id="af1" />
  </svg>
  <TopText parts={[['RICH →', 'w'], ['BROKE', 'box']]} size={170} />
  <Badge />
</AbsoluteFill>;

export const Thumb2: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, #10306a 0%, #040a20 70%, #01030a 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#3f8cff" seed="a2" />
    <rect x={560} y={820} width={1400} height={40} fill="#c9a26a" stroke={INK} strokeWidth={8} />
    <ellipse cx={1180} cy={900} rx={300} ry={70} fill="#000" stroke={INK} strokeWidth={8} />
    {Array.from({length: 5}, (_, i) => { const x = [640, 760, 1600, 1720, 1840][i]; return <g key={i} transform={`translate(${x} 820)`} stroke={INK} strokeWidth={6}><circle cy={-190} r={46} fill="#c98a5e" /><rect x={-44} y={-144} width={88} height={140} rx={26} fill="#f0b52a" /><text y={-60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#1a1a22" stroke="none">{[12, 27, 44, 58, 81][i]}</text></g>; })}
    <g transform="translate(1180 560) rotate(-12)"><Caricature id="a2" R={250} L={RAYC} e="panic" rim="#3f8cff" sweat={2} /><Num x={0} y={400} /></g>
    <FinnC rim={GOLD} id="af2" />
  </svg>
  <TopText parts={[['1 IN 6', 'r'], ['GO BROKE?', 'w']]} size={150} />
  <Badge />
</AbsoluteFill>;

export const Thumb3: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 55%, #5a2a06 0%, #1a0a02 70%, #060201 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <Smoke c="#ff8a2a" seed="a3" />
    <g transform="translate(1420 600) rotate(-6)" stroke={INK} strokeWidth={12}><rect x={-380} y={-200} width={760} height={400} rx={18} fill="#e8f4e0" />{[[380, -200], [250, 200], [-380, -60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={110} fill="#1a0a02" strokeWidth={0} />)}
      <text x={-330} y={-110} fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#2a5a2a" stroke="none">PAY TO: ROOKIE</text><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={150} fill="#1a4a1a" stroke="none">$885,000</text></g>
    {[['TAX', 1750, 360], ['AGENT', 1640, 860], ['TAX', 1020, 520]].map(([t, x, y], i) => <g key={i} transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6}><circle r={70} fill={RED} /><path d="M-40,10 L-20,40 L0,10 L20,40 L40,10" fill="#fff" /><circle cx={-24} cy={-20} r={10} fill="#fff" /><circle cx={24} cy={-20} r={10} fill="#fff" /><text y={-86} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke="none">{t}</text></g>)}
    <g transform="translate(720 480)"><Caricature id="a3" R={250} L={RAYC} e="shock" rim="#ff8a2a" sweat={2} /><Num x={0} y={400} /></g>
    <FinnC rim="#47d7ff" id="af3" />
  </svg>
  <TopText parts={[['$885K', 'w'], ['→ ?', 'box']]} size={170} />
  <Badge />
</AbsoluteFill>;

// ---------- Thumb4 (owner reference video ZJhPjeZxL_I, 2026-12-02): "text-behind-the-star" poster look ----------
// giant condensed white words across the top with the caricature's head IN FRONT of them, a second line at the bottom,
// floating bankruptcy/foreclosure papers (one red-circled), faint $ signs, dark navy with a warm glow behind the head.
const Paper: React.FC<{x: number; y: number; r: number; s?: number; title: string; circle?: boolean; blur?: number}> = ({x, y, r, s = 1, title, circle, blur = 0}) =>
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} style={{filter: `blur(${blur}px) drop-shadow(0 18px 24px rgba(0,0,0,.55))`}}>
    <path d="M-150,-200 L150,-200 L150,170 L120,200 L-150,200Z" fill="#f4f1ea" />
    {title.split('\n').map((t, i) => <text key={i} y={-150 + i * 40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#1a1a22">{t}</text>)}
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-120} y={-60 + i * 26} width={i % 3 === 2 ? 150 : 240} height={8} rx={4} fill="#b9b4aa" />)}
    <path d="M40,170 q20,-30 40,0 t40,-10" stroke="#3a3a5a" strokeWidth={4} fill="none" />
    {circle && <ellipse cx={-30} cy={-20} rx={140} ry={58} fill="none" stroke={RED} strokeWidth={9} transform="rotate(-6)" />}
  </g>;
const Wide: React.FC<{y: number; w: number; size: number; children: string; x?: number; fill?: string}> = ({y, w, size, children, x = 960, fill = 'url(#silver)'}) =>
  <text x={x} y={y} textAnchor="middle" textLength={w} lengthAdjust="spacingAndGlyphs" fontFamily="Montserrat" fontWeight={900} fontSize={size}
    fill={fill} style={{filter: 'drop-shadow(0 10px 18px rgba(0,0,0,.7))'}}>{children}</text>;
export const Thumb4: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #3a2a1a 0%, #12182a 38%, #070a14 75%, #03050a 100%)'}}>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f1efe9" /><stop offset="1" stopColor="#bdb8ae" /></linearGradient></defs>
    {/* stadium light bokeh */}
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={random('b' + i) * 1920} cy={random('bb' + i) * 600} r={20 + random('br' + i) * 40} fill="#ffd9a0" opacity={0.1} style={{filter: 'blur(8px)'}} />)}
    <circle cx={960} cy={360} r={330} fill="#ffb060" opacity={0.35} style={{filter: 'blur(90px)'}} />
    {[[230, 470, -12, 150], [1700, 600, 14, 170], [1500, 950, -8, 110]].map(([x, y, r, s], i) => <text key={i} x={x} y={y} transform={`rotate(${r} ${x} ${y})`} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={s} fill="#9fb0d0" opacity={0.22} style={{filter: 'blur(3px)'}}>$</text>)}
    <Wide y={370} w={1840} size={360}>BROKE ROOKIE</Wide>
    {/* papers behind the star */}
    <Paper x={1600} y={430} r={12} s={0.85} title={'BANKRUPTCY\nNOTICE'} blur={1.5} />
    <Paper x={150} y={900} r={-18} s={0.85} title={'FINAL\nNOTICE'} blur={3} />
    <g transform="translate(960 540)"><Caricature id="r4" R={260} L={RAYC} e="panic" rim="#ffb060" sweat={2} /></g>
    <Paper x={430} y={640} r={-14} s={1} title={'FORECLOSURE\nNOTICE'} circle />
    <Wide y={1010} w={820} size={170} x={700}>$2 MILLION</Wide>
    <path d="M1135,950 H1235 M1205,915 L1250,950 L1205,985" stroke={RED} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" style={{filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.7))'}} />
    <Wide y={1010} w={210} size={170} x={1380} fill={RED}>$0</Wide>
    <g transform="translate(1745 700) scale(0.75)" style={{filter: 'drop-shadow(0 0 18px #47d7ff)'}}><Caricature id="f4" R={130} L={FINN} e="shock" rim="#47d7ff" sweat={1} /></g>
  </svg>
  <Badge />
</AbsoluteFill>;
