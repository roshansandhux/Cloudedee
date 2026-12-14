// fin23 version A – "LATER." as a ~3-minute WORDLESS animated short (no voice: white story text, the shadow's words in magenta
// handwriting, a money counter top-left, piano + SFX). Own story/text; format modelled on minimalist self-improvement shorts.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, prog, useSec} from '../../styles/stickstory/core';
import {Badge, Bed, Blanket, Clock, lieX, COLD, Egg, FontFace, Grain, HAND, INK, InkDefs, Later, LED, MAG, Phone, Room, Vig, WARM} from './kit';

import VO from './filmA_vo.json';
export const A_DUR = 179;
const ENVV: number[] = (VO as {v: number[]}).v;
const HITS: [number, number][] = [[55.5, 22], [77.45, 34], [82.4, 14], [110.9, 18], [131.6, 10], [135.4, 26], [159.4, 12]];
const BEATS = [...Array.from({length: 9}, (_, i) => 41.3 + i), ...Array.from({length: 12}, (_, i) => 50.2 + i * 0.8)];
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** dust motes, rain, shadow particles, heartbeat vignette, whisper glitch */
const Atmos: React.FC<{st: number}> = ({st}) => { const {s, f} = useSec();
  let hb = 0; for (const b of BEATS) if (s >= b && s < b + 0.5) hb = Math.max(hb, 1 - (s - b) / 0.5);
  const hbOn = s > 41 && s < 62; const motes = s > 60 && s < 75; const rain = s > 92 && s < 102;
  const burst = s > 135.4 && s < 138.5 ? (s - 135.4) / 3.1 : 0;
  return <AbsoluteFill style={{pointerEvents: 'none'}}><svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><radialGradient id="hbv" cx="50%" cy="50%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#3a0010" stopOpacity={1} /></radialGradient></defs>
    {hbOn && <rect width={1920} height={1080} fill="url(#hbv)" opacity={(0.35 + hb * 0.5) * fade(s, 41, 62, 0.8)} />}
    {motes && Array.from({length: 40}, (_, i) => { const x = 760 + rnd(i) * 400 + Math.sin(s * 0.4 + i) * 30; const y = ((rnd(i + 50) * 900 - s * (8 + rnd(i + 9) * 14)) % 900 + 900) % 900 + 60;
      return <circle key={i} cx={x} cy={y} r={1.5 + rnd(i + 3) * 2.5} fill="#fff" opacity={(0.15 + rnd(i + 7) * 0.35) * fade(s, 60, 75, 1)} />; })}
    {rain && Array.from({length: 120}, (_, i) => { const x = (rnd(i) * 2200 + f * 4) % 2100 - 90; const y = ((rnd(i + 200) * 1200 + f * (38 + rnd(i) * 14)) % 1200) - 100;
      return <path key={i} d={`M${x},${y} l-10,42`} stroke="#9fb0d0" strokeWidth={2} opacity={0.28 * fade(s, 92, 102, 0.6)} />; })}
    {burst > 0 && Array.from({length: 46}, (_, i) => { const a = rnd(i) * Math.PI * 2, d = burst * (160 + rnd(i + 4) * 420);
      return <circle key={i} cx={1290 + Math.cos(a) * d} cy={420 + Math.sin(a) * d - burst * 120} r={(1 - burst) * (4 + rnd(i + 8) * 7)} fill={MAG} opacity={1 - burst} />; })}
    {st > 0.08 && rnd(Math.floor(f / 2)) > 0.6 && <rect x={0} y={rnd(f) * 1000} width={1920} height={4 + rnd(f + 1) * 16} fill={MAG} opacity={0.12 + st * 0.15} />}
  </svg>{st > 0.02 && <AbsoluteFill style={{background: MAG, mixBlendMode: 'screen', opacity: st * 0.07}} />}</AbsoluteFill>; };
const G = '#3fbf6a'; // Finnomics green headband
const fade = (s: number, a: number, b: number, d = 0.35) => interpolate(s, [a, a + d, b - d, b], [0, 1, 1, 0], clamp);
const smooth = (u: number) => u * u * (3 - 2 * u);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode; cam?: [number, number, number, number, number, number]}> = ({a, b, children, cam}) => {
  const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null; const o = fade(s, a, b);
  const p = smooth(Math.min(1, Math.max(0, (s - a) / (b - a)))); const [x0, y0, z0, x1, y1, z1] = cam ?? [960, 540, 1, 960, 540, 1.04];
  const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p, z = z0 + (z1 - z0) * p;
  return <AbsoluteFill style={{opacity: o}}><svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(960,540) scale(${z}) translate(${-x},${-y})`}>{children}</g></svg></AbsoluteFill>; };
/** white story line (typewriter), top centre */
const Say: React.FC<{t: number; t2: number; txt: string; y?: number; size?: number; color?: string; bold?: boolean}> = ({t, t2, txt, y = 150, size = 56, color = '#f2efe8', bold}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const n = Math.ceil(txt.length * Math.min(1, (s - t) / Math.max(0.5, txt.length * 0.035)));
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: HAND, fontSize: size, color, opacity: fade(s, t, t2, 0.3), fontWeight: bold ? 700 : 400, textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>{txt.slice(0, n)}</div>; };
/** the shadow's whisper: magenta handwriting near it */
const Red: React.FC<{t: number; t2: number; txt: string; x: number; y: number; size?: number; rot?: number}> = ({t, t2, txt, x, y, size = 64, rot = -4}) => {
  const {s, f} = useSec(); if (s < t || s > t2) return null; const j = Math.sin(f * 1.7) * 1.5;
  return <div style={{position: 'absolute', left: x - 600, width: 1200, top: y + j, textAlign: 'center', fontFamily: HAND, fontSize: size * interpolate(s, [t, t + 0.25], [0.7, 1], clamp), color: MAG, opacity: fade(s, t, t2, 0.25), transform: `rotate(${rot}deg)`, textShadow: `0 0 18px ${MAG}88, 0 0 2px #000`}}>{txt}</div>; };
/** money counter, top-left */
const COUNTER: [number, string][] = [[4, 'AGE 20 · INVESTED $0'], [15, 'AGE 21 · INVESTED $0'], [24, 'AGE 23 · INVESTED $0'], [32, 'AGE 26 · INVESTED $0'], [41, 'AGE 30 · INVESTED $0'], [80, 'AGE 30 · MONTH 1'],
  [92, 'AGE 31 · $1,867'], [112, 'AGE 32 · $3,890'], [116, 'AGE 35 · $11,022'], [120, 'AGE 40 · $27,442'], [124, 'AGE 50 · $88,353'], [138, 'AGE 65 · $344,082'], [152, '']];
const Counter: React.FC = () => { const {s} = useSec(); let cur = ''; let t0 = 0; for (const [t, v] of COUNTER) if (s >= t) { cur = v; t0 = t; }
  if (!cur || s > 152) return null; const pop = interpolate(s, [t0, t0 + 0.2, t0 + 0.5], [1.25, 1.25, 1], clamp);
  return <div style={{position: 'absolute', left: 54, top: 40, fontFamily: HAND, fontSize: 40, color: cur.includes('$0') ? '#9a96a0' : '#9fe8b4', transform: `scale(${pop})`, transformOrigin: 'left center', letterSpacing: 1}}>{cur}</div>; };

const Couch: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}>
  <rect x={-260} y={-170} width={520} height={120} rx={30} fill="#33323a" stroke={INK} strokeWidth={4} /><rect x={-280} y={-70} width={560} height={70} rx={20} fill="#2b2a31" stroke={INK} strokeWidth={4} />
  <rect x={-300} y={-120} width={50} height={120} rx={20} fill="#3a3942" stroke={INK} strokeWidth={4} /><rect x={250} y={-120} width={50} height={120} rx={20} fill="#3a3942" stroke={INK} strokeWidth={4} /></g>;
const Desk: React.FC<{x: number; y: number; lamp?: boolean}> = ({x, y, lamp = true}) => <g transform={`translate(${x},${y})`}>
  {lamp && <path d="M180,-210 L420,0 L-120,0 Z" fill={WARM} opacity={0.08} />}
  <rect x={-260} y={-140} width={560} height={16} fill="#3a3530" stroke={INK} strokeWidth={4} /><path d="M-240,-124 L-240,0 M280,-124 L280,0" stroke="#3a3530" strokeWidth={10} />
  {lamp && <><path d="M220,-140 L220,-230 L170,-260" stroke="#6a6a72" strokeWidth={6} fill="none" /><path d="M140,-275 L200,-250 L185,-230 L130,-255 Z" fill="#6a6a72" stroke={INK} strokeWidth={3} /></>}
  <rect x={-30} y={-200} width={150} height={60} rx={4} fill="#222228" stroke={INK} strokeWidth={4} /></g>;
const Bag: React.FC<{x: number; y: number; c: string; o: number}> = ({x, y, c, o}) => <g transform={`translate(${x},${y - (1 - o) * 30})`} opacity={o}><rect x={-34} y={-70} width={68} height={70} rx={4} fill={c} stroke={INK} strokeWidth={4} /><path d="M-16,-70 Q0,-96 16,-70" stroke={INK} strokeWidth={4} fill="none" /></g>;
const Pop: React.FC<{x: number; y: number; txt: string; t: number; dark?: boolean}> = ({x, y, txt, t, dark}) => { const {s} = useSec(); const p = prog(s, t, 0.3); if (p <= 0) return null; const w = txt.length * 18 + 50;
  return <g transform={`translate(${x},${y + Math.sin(s + x) * 4}) scale(${0.7 + 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-30} width={w} height={60} rx={14} fill={dark ? '#2b2a31' : '#eef2ff'} stroke={INK} strokeWidth={4} /><text x={0} y={11} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={dark ? '#eee' : INK}>{txt}</text></g>; };
const BigPhone: React.FC<{x: number; y: number; s?: number; children: React.ReactNode; shake?: number}> = ({x, y, s = 1, children, shake = 0}) => { const {f} = useSec();
  return <g transform={`translate(${x + Math.sin(f * 2.3) * shake},${y}) scale(${s})`}><ellipse rx={260} ry={330} fill={COLD} opacity={0.08} /><rect x={-150} y={-280} width={300} height={560} rx={40} fill="#141418" stroke={INK} strokeWidth={8} /><rect x={-130} y={-250} width={260} height={500} rx={20} fill="#dfe7f5" />{children}</g>; };
const Mirror: React.FC<{x: number; crack: number; inner: React.ReactNode}> = ({x, crack, inner}) => <g transform={`translate(${x},860)`}>
  <defs><clipPath id="mclip"><ellipse cx={0} cy={-330} rx={150} ry={230} /></clipPath></defs>
  <ellipse cx={0} cy={-330} rx={150} ry={230} fill="#101013" /><g clipPath="url(#mclip)">{inner}</g>
  <ellipse cx={0} cy={-330} rx={158} ry={238} fill="none" stroke="#9a9aa2" strokeWidth={10} />
  {crack > 0 && <path d="M-10,-420 L20,-350 L-30,-300 L10,-230 M20,-350 L90,-380 M-30,-300 L-110,-320 M10,-230 L60,-170" stroke="#e8e8f0" strokeWidth={4} fill="none" opacity={crack} />}
  <rect x={-90} y={-100} width={180} height={30} rx={8} fill="#3a3a42" stroke={INK} strokeWidth={4} /><rect x={-120} y={-70} width={240} height={70} rx={10} fill="#2e2e34" stroke={INK} strokeWidth={4} /></g>;
const Spot: React.FC<{x: number}> = ({x}) => <g><path d={`M${x - 70},-200 L${x + 70},-200 L${x + 300},860 L${x - 300},860 Z`} fill="#fff" opacity={0.06} /><ellipse cx={x} cy={860} rx={300} ry={34} fill="#fff" opacity={0.07} /></g>;
const Plain: React.FC = () => <g><rect x={-600} y={-400} width={3120} height={1260} fill="#1a1a1d" /><rect x={-600} y={860} width={3120} height={600} fill="#121214" /><path d="M-600,860 L2520,860" stroke="#3a3a42" strokeWidth={3} /></g>;

export const FilmA: React.FC = () => { const {s, f} = useSec(); const st = ENVV[f] ?? 0;
  let sh = 0; for (const [h, a] of HITS) if (s >= h && s < h + 0.6) sh += a * (1 - (s - h) / 0.6);
  const shx = sh ? Math.sin(f * 2.9) * sh : 0, shy = sh ? Math.cos(f * 3.7) * sh * 0.7 : 0;
  const sitUp = prog(s, 7.5, 0.6), slap = prog(s, 77.4, 0.25), up30 = prog(s, 80.3, 0.5);
  const walkX = interpolate(s, [92, 102], [300, 1500]), push = prog(s, 102, 9, (u) => u);
  const climb = interpolate(s, [124, 137], [0, 1], clamp);
  const flash = interpolate(s, [110.9, 111, 111.6], [0, 1, 0], clamp) + interpolate(s, [135.4, 135.5, 136.1], [0, 0.8, 0], clamp);
  return <AbsoluteFill style={{background: '#000'}}><FontFace /><InkDefs /><AbsoluteFill style={{transform: `translate(${shx}px,${shy}px)`}}>
    {/* 0 – opening line */}
    <Say t={0.6} t2={3.9} txt="Every month started the same." y={480} />
    {/* 1 – payday in bed */}
    <Seg a={4} b={15} cam={[960, 560, 1, 900, 540, 1.12]}><Room tone="night" /><Later talk={st} x={1050} y={800} s={1} eyes={prog(s, 12.2, 0.5)} mood="sly" /><Bed x={860} y={860} w={820} />
      {sitUp < 0.5 ? <><Egg x={lieX(860, 820)} y={776} tilt={-90} body={false} mood="tired" /><Blanket x={860} y={860} w={820} /></> : <Egg x={560} y={800} sit mood={s > 12.8 ? 'worried' : 'smile'} pose="phone" lookX={s > 12.8 ? 1 : 0.3} prop={<Phone s={0.22} x={4} y={-24} />} glow={COLD} />}
      <g transform="translate(330,800)"><rect x={-60} y={-80} width={120} height={140} rx={8} fill="#232329" stroke={INK} strokeWidth={4} />{sitUp < 0.5 && <g transform="translate(0,-92)"><rect x={-30} y={-12} width={60} height={20} rx={4} fill={s > 5.5 ? '#cfe2ff' : '#222'} />{s > 5.5 && <ellipse rx={80} ry={50} fill={COLD} opacity={0.12 + 0.06 * Math.sin(f)} />}</g>}</g>
      {s > 5.6 && s < 9.5 && <Pop x={330} y={600} txt="PAYDAY  +$2,000" t={5.6} />}
    </Seg>
    <Say t={9.8} t2={12.6} txt="Maybe I should save $5 a day..." y={210} size={46} color="#cfcbd6" />
    <Red t={12.8} t2={14.8} txt="later." x={1180} y={220} size={86} />
    {/* 2 – couch scroll */}
    <Seg a={15} b={24} cam={[960, 560, 1, 1000, 560, 1.08]}><Room tone="blue" window={false} /><Couch x={860} y={860} /><Later talk={st} x={1330} y={800} s={0.95} eyes={1} mood="smug" />
      <Egg x={820} y={830} sit pose="phone" mood="smile" lookX={0.5} lookY={-0.3} prop={<Phone s={0.22} x={4} y={-24} />} glow={COLD} />
      {[20, 21, 22].map((t, i) => <Pop key={t} x={560} y={420 - i * 80} txt="ADDED TO CART ✓" t={t} />)}</Seg>
    <Red t={16.4} t2={19} txt="you deserve it." x={1330} y={250} />
    <Red t={19.2} t2={23.6} txt="buy it." x={1350} y={330} size={80} />
    {/* 3 – the invest button */}
    <Seg a={24} b={32} cam={[960, 560, 1.05, 900, 580, 1.2]}><Room tone="warm" window={false} lamp={1} /><Desk x={900} y={860} /><Later talk={st} x={560} y={800} s={1.05} eyes={1} mood="sly" arm={prog(s, 27, 0.6)} />
      <Egg x={760} y={860} pose={s > 26 && s < 29 ? 'reach' : 'down'} mood={s > 29 ? 'sad' : 'neutral'} lookX={1} />
      <g transform="translate(945,690)"><rect x={-62} y={-24} width={124} height={48} rx={6} fill={s > 26 && s < 29 ? '#4fbf6a' : '#3a6a4a'} /><text x={0} y={9} textAnchor="middle" fontFamily={HAND} fontSize={22} fill="#fff">START INVESTING?</text></g></Seg>
    <Red t={27.3} t2={31.6} txt="next month." x={560} y={240} size={78} />
    {/* 4 – bags pile up */}
    <Seg a={32} b={41} cam={[960, 540, 1, 960, 560, 1.06]}><Room tone="blue" /><Couch x={800} y={860} /><Later talk={st} x={1350} y={800} s={1.22} eyes={1} mood="smug" />
      <Egg x={780} y={830} sit pose="phone" mood="tired" lookX={0.4} prop={<Phone s={0.22} x={4} y={-24} />} glow={COLD} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Bag key={i} x={360 + (i % 4) * 60} y={860 - Math.floor(i / 4) * 70} c={['#c84a4a', '#4a7ac8', '#c8a24a', '#8a4ac8'][i % 4]} o={prog(s, 32.5 + i * 0.9, 0.3)} />)}
      <Pop x={600} y={330} txt="SALE -40%" t={33} /><Pop x={420} y={440} txt="FREE SHIPPING" t={34.2} /><Pop x={640} y={530} txt="BUY NOW, PAY LATER" t={35.4} /></Seg>
    <Red t={36} t2={38.4} txt="you earn more now." x={1350} y={180} />
    <Red t={38.6} t2={40.6} txt="treat yourself." x={1330} y={260} />
    {/* 5 – 5:00, $0.00 */}
    <Seg a={41} b={50} cam={[700, 640, 1.3, 760, 600, 1.15]}><Room tone="night" /><Bed x={860} y={860} w={820} /><Egg x={lieX(860, 820)} y={776} tilt={-90} body={false} mood="tired" lookY={-1} lookX={1} /><Blanket x={860} y={860} w={820} /><Clock x={330} y={770} s={0.55} txt="5:00" /></Seg>
    {s > 44.5 && s < 50 && <AbsoluteFill style={{opacity: fade(s, 44.5, 50)}}><svg width={1920} height={1080}><BigPhone x={1250} y={540} s={0.85}><text x={0} y={-60} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={INK}>INVESTED</text><text x={0} y={20} textAnchor="middle" fontFamily={HAND} fontSize={78} fill={LED}>$0.00</text><text x={0} y={90} textAnchor="middle" fontFamily={HAND} fontSize={30} fill="#7a7a86">10 years</text></BigPhone></svg></AbsoluteFill>}
    {/* 6 – mirror */}
    <Seg a={50} b={60} cam={[960, 560, 1, 1000, 520, 1.12]}><Plain /><Egg x={760} y={860} mood={s > 54.5 ? 'sad' : 'worried'} lookX={1} sweat={s > 55.5} />
      <Mirror x={1180} crack={prog(s, 55.5, 0.15)} inner={<Later talk={st} x={0} y={-160} s={0.62} eyes={1} mood="mad" />} /></Seg>
    <Red t={52.3} t2={59.6} txt="too late." x={1180} y={140} size={72} />
    <Red t={54.4} t2={59.6} txt="you're just bad with money." x={1180} y={230} size={84} rot={-2} />
    <Red t={57} t2={59.6} txt="you'll never catch up." x={1180} y={930} size={48} rot={0} />
    {/* 7 – spotlight, curled */}
    <Seg a={60} b={75} cam={[960, 640, 1.1, 960, 640, 1.2]}><rect x={-600} y={-400} width={3120} height={1860} fill="#0c0c0e" /><Spot x={960} /><Egg x={960} y={860} sit pose="hug" mood="sad" lookY={1} /></Seg>
    <Say t={61} t2={64.2} txt="He believed it." y={190} />
    <Say t={64.5} t2={67.6} txt="Month after month." y={190} />
    <Say t={68} t2={74.6} txt="But broke isn't who you are." y={170} />
    <Say t={70.5} t2={74.6} txt="It's what you keep putting off." y={250} bold />
    {/* 8 – the slap */}
    {s > 75 && s < 80.2 && <AbsoluteFill style={{background: '#0c0c0e', opacity: fade(s, 75, 80.2, 0.2)}}><svg width={1920} height={1080}>
      <g transform={`translate(${960 - slap * 900},${540 + slap * 260}) rotate(${slap * -60})`} opacity={1 - slap * 0.4}><BigPhone x={0} y={0} s={0.8} shake={slap > 0 ? 0 : 6}><rect x={-120} y={-140} width={240} height={110} rx={14} fill="#fff" stroke={INK} strokeWidth={4} /><text x={0} y={-74} textAnchor="middle" fontFamily={HAND} fontSize={46} fill={LED}>BUY NOW?</text></BigPhone></g>
      <path d={`M${2300 - prog(s, 77, 0.4) * 1250},${250 + prog(s, 77, 0.4) * 180} L2400,700`} stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d={`M${2300 - prog(s, 77, 0.4) * 1250},${250 + prog(s, 77, 0.4) * 180} L2400,700`} stroke="#ece6d8" strokeWidth={58} strokeLinecap="round" />
      {slap > 0 && slap < 1 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${980 + i * 18},${380 + i * 30} l${-80 - i * 30},${10 + i * 8}`} stroke="#fff" strokeWidth={5} opacity={1 - slap} />)}</svg></AbsoluteFill>}
    {/* 9 – MONTH 1. */}
    <Seg a={80.2} b={86} cam={[900, 560, 1.15, 900, 540, 1.2]}><Room tone="dawn" /><Bed x={1000} y={860} w={760} /><Egg x={620} y={860} pose={s < 81.6 ? 'up' : 'down'} mood="determined" band={s > 81.5 ? G : undefined} s={0.9 + up30 * 0.1} /><Clock x={420} y={780} s={0.5} txt="5:00" /></Seg>
    <Say t={82.4} t2={85.8} txt="MONTH 1." y={170} size={130} bold />
    {/* 10 – auto-invest switch */}
    {s > 86 && s < 92 && <AbsoluteFill style={{background: '#0c0c0e', opacity: fade(s, 86, 92)}}><svg width={1920} height={1080}><BigPhone x={960} y={560} s={0.9}>
      <text x={0} y={-150} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={INK}>AUTO-INVEST</text><text x={0} y={-80} textAnchor="middle" fontFamily={HAND} fontSize={60} fill="#2e6b3f">$5 / day</text>
      <rect x={-70} y={-20} width={140} height={70} rx={35} fill={s > 88 ? '#4fbf6a' : '#9a9aa6'} /><circle cx={s > 88 ? 35 : -35} cy={15} r={28} fill="#fff" />
      {s > 89.5 && <text x={0} y={140} textAnchor="middle" fontFamily={HAND} fontSize={50} fill="#2e6b3f">✓ done. 4 minutes.</text>}</BigPhone></svg></AbsoluteFill>}
    {/* 11 – night walk past the shops */}
    <Seg a={92} b={102} cam={[walkX, 560, 1.05, walkX, 560, 1.05]}><Plain />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${i * 360},860)`}><rect x={-140} y={-420} width={280} height={300} fill="#2a2830" stroke={INK} strokeWidth={4} /><rect x={-120} y={-400} width={240} height={200} fill="#3a3448" /><text x={0} y={-290} textAnchor="middle" fontFamily={HAND} fontSize={48} fill={i % 2 ? LED : WARM}>{['SALE', 'NEW!', '-50%', 'SALE', 'LIMITED', 'BUY'][i]}</text>
        {i === 2 && <Later talk={st} x={0} y={-300} s={0.3} eyes={prog(s, 95.5, 0.4)} mood="sly" />}<path d="M170,0 L170,-380" stroke="#4a4a52" strokeWidth={6} /><circle cx={170} cy={-390} r={14} fill={WARM} /><ellipse cx={170} cy={-10} rx={80} ry={10} fill={WARM} opacity={0.15} /></g>)}
      <Egg x={walkX} y={860} walk={s * 9} arms={{l: [Math.sin(s * 9) * 30, 10], r: [-Math.sin(s * 9) * 30, 10]}} mood="determined" band={G} lookX={1} />
      {[...Array(40)].map((_, i) => <path key={i} d={`M${(i * 97 + f * 14) % 2400 - 200},${(i * 53 + f * 38) % 1100 - 100} l-6,24`} stroke="#9ab" strokeWidth={2} opacity={0.4} />)}</Seg>
    <Red t={95.8} t2={99.4} txt="just this once." x={1000} y={200} />
    {/* 12 – pushing the tiny snowball up the hill */}
    <Seg a={102} b={112} cam={[1000, 520, 1, 1050, 500, 1.08]}><rect x={-600} y={-400} width={3120} height={1860} fill="#16181e" /><path d="M-600,1000 L300,880 L1700,280 L2600,280 L2600,1500 L-600,1500 Z" fill="#cfd6e0" stroke={INK} strokeWidth={5} />
      {(() => { const x = 360 + push * 900, y = 860 - push * 385; return <><circle cx={x + 70} cy={y - 34} r={30 + push * 10} fill="#fff" stroke={INK} strokeWidth={5} /><Egg x={x} y={y} tilt={-22} pose="reach" mood="angry" band={G} walk={s * 5} /></>; })()}
      <Later talk={st} x={1560} y={360} s={0.55} eyes={1} mood="smug" /></Seg>
    <Red t={103.6} t2={106} txt="it's too small." x={1400} y={110} />
    <Red t={106.3} t2={108.8} txt="$5 is nothing." x={1440} y={200} size={74} />
    <Red t={109} t2={111} txt="it's not working." x={1400} y={290} />
    {/* 13 – montage: calendar, jar, mirror */}
    {s > 112 && s < 124 && <AbsoluteFill style={{background: '#121214', opacity: fade(s, 112, 124, 0.2)}}><svg width={1920} height={1080}>
      {s < 116 && <g transform="translate(960,560)"><rect x={-330} y={-250} width={660} height={500} rx={12} fill="#f3eee2" stroke={INK} strokeWidth={6} /><rect x={-330} y={-250} width={660} height={80} rx={12} fill="#3fbf6a" />
        {[...Array(28)].map((_, i) => { const on = s > 112.2 + i * 0.12; return <text key={i} x={-280 + (i % 7) * 93} y={-100 + Math.floor(i / 7) * 95} fontFamily={HAND} fontSize={60} fill={on ? '#2e8a4a' : '#d8d0c0'}>{on ? '✓' : '·'}</text>; })}</g>}
      {s >= 116 && s < 120 && <g transform="translate(960,620)"><rect x={-150} y={-240} width={300} height={360} rx={40} fill="rgba(220,240,255,0.12)" stroke="#e8e4da" strokeWidth={6} /><rect x={-165} y={-270} width={330} height={44} rx={10} fill="#6a5a4a" />
        <rect x={-132} y={100 - 320 * prog(s, 116, 3.5)} width={264} height={320 * prog(s, 116, 3.5)} rx={24} fill="#f2c14e" /></g>}
      {s >= 120 && <g><Mirror x={1160} crack={0} inner={<Egg x={0} y={-110} s={0.9} band={G} mood="determined" flip />} /><Egg x={760} y={860} band={G} mood="determined" lookX={1} /></g>}
    </svg></AbsoluteFill>}
    {/* 14 – the stairs */}
    <Seg a={124} b={138} cam={[960 + climb * 300, 560 - climb * 180, 1, 960 + climb * 300, 560 - climb * 180, 1]}><rect x={-600} y={-800} width={3120} height={2260} fill="#18181c" />
      <path d={`M-300,1000 ${[...Array(16)].map((_, i) => `L${-300 + i * 140},${1000 - i * 90} L${-160 + i * 140},${1000 - i * 90}`).join(' ')} L2400,-500 L2400,1400 L-300,1400 Z`} fill="#26262c" stroke="#4a4a52" strokeWidth={3} />
      {(() => { const i = climb * 9; const x = -230 + 300 + i * 140, y = 1000 - i * 90 - 90 + 90; const stop = s > 131 && s < 135.4; return <Egg x={x} y={y - 90} walk={stop ? 0 : s * 8} arms={{l: [Math.sin(s * 8) * 25, 10], r: [-Math.sin(s * 8) * 25, 10]}} mood="determined" band={G} lookX={1} />; })()}
      {s > 131 && s < 136 && <g opacity={1 - prog(s, 135.4, 0.6)}><Later talk={st} x={-230 + 300 + 6 * 140 + 260} y={1000 - 6 * 90 - 40} s={1.05} eyes={1} mood="mad" arm={1} /></g>}</Seg>
    <Say t={125} t2={128.6} txt="Willpower gets you started." y={130} />
    <Say t={128.9} t2={131} txt="Automatic keeps you going." y={130} bold />
    <Red t={131.6} t2={135.3} txt="you'll never be rich." x={1300} y={200} size={88} />
    {/* 15 – sunrise hill, snowball */}
    <Seg a={138} b={152} cam={[960, 540, 1.08, 960, 520, 1]}><rect x={-600} y={-400} width={3120} height={1860} fill="#2a1a22" /><rect x={-600} y={-400} width={3120} height={900} fill="#5a2e2e" /><circle cx={1300} cy={560} r={200} fill="#ffb26a" opacity={0.85} />
      <path d="M-600,700 Q200,600 700,640 Q1300,560 2600,680 L2600,1500 L-600,1500 Z" fill="#3a1e26" /><path d="M200,1500 Q500,720 760,560 Q1000,720 1400,1500 Z" fill="#120c10" stroke="#ff8a5a" strokeWidth={3} />
      <Egg x={760} y={570} s={0.7} band={G} mood="smile" lookX={0.6} /><circle cx={1480} cy={880} r={160 * prog(s, 138.5, 3)} fill="#f4f6fa" stroke={INK} strokeWidth={5} /></Seg>
    <Say t={140} t2={143.2} txt="Nobody else will invest for you." y={150} />
    <Say t={143.5} t2={147} txt="So he did it himself." y={150} bold />
    <Say t={147.3} t2={151.8} txt="Even starting at 30, he ended up with $344,000." y={150} size={52} />
    {/* 16 – the cost of later */}
    <Say t={152.4} t2={161.8} txt="But the same $5 a day, started at 20 instead of 30..." y={360} size={52} />
    <Say t={155.8} t2={161.8} txt="would have grown to $791,000." y={450} size={64} bold />
    <Say t={159.2} t2={161.8} txt="LATER cost him $447,000." y={580} size={88} color={MAG} bold />
    {/* 17 – the shadow, small now */}
    <Seg a={162} b={168.2} cam={[960, 560, 1.05, 1000, 560, 1.05]}><Room tone="dawn" /><Bed x={860} y={860} w={820} /><Later talk={st} x={300} y={800} s={0.3} eyes={1} mood="small" />
      <rect x={1600} y={420} width={190} height={440} fill={WARM} opacity={0.9} /><Egg x={interpolate(s, [163.5, 167.8], [1000, 1640], clamp)} y={860} walk={s > 163.5 ? s * 8 : 0} arms={{l: [Math.sin(s * 8) * 20, 10], r: [-Math.sin(s * 8) * 20, 10]}} band={G} mood="smile" lookX={1} /></Seg>
    <Red t={163.4} t2={167.8} txt="later..." x={300} y={480} size={42} rot={0} />
    {/* 18 – end card */}
    {s > 168.2 && <AbsoluteFill style={{background: '#121214', opacity: fade(s, 168.2, A_DUR + 1, 0.5), alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center'}}><div style={{fontFamily: HAND, fontSize: 200, color: '#f2efe8', lineHeight: 1}}>LATER.</div>
        <svg width={560} height={30}><path d="M10,18 Q140,6 280,16 T550,12" stroke={MAG} strokeWidth={7} fill="none" strokeLinecap="round" /></svg>
        <div style={{fontFamily: HAND, fontSize: 52, color: '#cfcbd6', opacity: prog(s, 170.4, 0.5)}}>Today, or someday.</div>
        <div style={{fontFamily: HAND, fontSize: 56, color: MAG, opacity: prog(s, 172.4, 0.5)}}>Your call.</div>
        <div style={{fontFamily: HAND, fontSize: 26, color: '#6a6672', marginTop: 40, opacity: prog(s, 174, 0.5)}}>$5 a day · 8% a year average · not guaranteed · not financial advice</div></div></AbsoluteFill>}
    <Say t={44.6} t2={49.6} txt="Ten years. Zero dollars." y={110} size={50} color="#cfcbd6" />
    <Say t={89.6} t2={91.8} txt="Four minutes. That's all it took." y={70} size={46} color="#cfcbd6" />
    </AbsoluteFill><Atmos st={st} />
    <Counter />
    {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
    <Grain /><Vig o={0.55} /><Badge />
    <Audio src={staticFile('fin23-later/filmA_mix.wav')} />
  </AbsoluteFill>; };
