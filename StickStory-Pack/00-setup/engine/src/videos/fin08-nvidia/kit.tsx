// fin08-nvidia (StickStory documentary style for Finnomics): timing by line id, Finnomics cast as rig2 looks, Gigi / Mr. Swipe /
// Thermo drawn here, chunk captions, Finnomics badge. Voices reused from the Finnomics fin08 build (Finn = boy voice).
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Look2} from '../../styles/stickstory/rig2';
import L8 from './fin08_lines.json';
import L1 from './fin08s1_lines.json';
import L2 from './fin08s2_lines.json';

export type Line = {id: string; who: string; t: number; t2: number; text: string};
const MAIN = (L8 as {duration: number; lines: Line[]});
export const LINES = MAIN.lines;
const IDX: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
export const T = (id: string, frac = 0) => { const l = IDX[id]; if (!l) throw new Error('no line ' + id); return l.t + (l.t2 - l.t) * frac; };
export const T2 = (id: string) => IDX[id].t2;
export const W = (id: string, word: string) => { const l = IDX[id]; const k = l.text.toLowerCase().indexOf(word.toLowerCase()); return k < 0 ? l.t : l.t + (l.t2 - l.t) * (k / l.text.length); };
export const END = MAIN.duration + 0.6;
export const SHORT1 = L1 as {duration: number; lines: Line[]};
export const SHORT2 = L2 as {duration: number; lines: Line[]};
export const mkT = (lines: Line[]) => { const m = Object.fromEntries(lines.map((l) => [l.id, l])); return {T: (id: string, fr = 0) => m[id].t + (m[id].t2 - m[id].t) * fr, T2: (id: string) => m[id].t2}; };
/** is this character speaking right now? (talk amount for the rig mouth) */
export const useTalk = (lines: Line[], who: string) => { const {s, f} = useSec(); const on = lines.some((l) => l.who === who && s >= l.t && s <= l.t2); return on ? 0.35 + 0.65 * Math.abs(Math.sin(f * 0.9)) : 0; };

export const C = S.accent;
export const INK = S.ink;
export const G = '#76ff3a';

// ---------- Finnomics cast as rig2 looks (no real people) ----------
export const FINN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#2f9a5a', '#1b5e37', '#6fd394'], print: '#ffd84a', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
export const TYLER: Look2 = {hair: 'swoop', hairColor: '#6b4a2a', hairLight: '#a87a4a', hoodie: ['#3b6fd8', '#22448a', '#7aa2ff'], brow: '#6b4a2a', skin: ['#ffd9b0', '#efb888', '#c4804f']};
export const RUTH: Look2 = {hair: 'bob', hairColor: '#e8e8ee', hairLight: '#ffffff', glasses: 'round', hoodie: ['#d06a8a', '#8e3a58', '#f3a2bc'], outfit: 'tshirt', brow: '#b8b8c2', wrinkles: true, earrings: '#ffd84a', skin: ['#ffe2c8', '#f0c29c', '#c9906a']};

// ---------- non-rig characters ----------
export const Gigi: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'happy' | 'sad' | 'shock'}> = ({x, y, s = 1, talk = 0, mood = 'happy'}) => {
  const {f} = useSec(); const bob = Math.sin(f / 9) * 6; const blink = f % 89 < 4; const glow = 0.7 + 0.3 * Math.sin(f / 6);
  return <g transform={`translate(${x} ${y + bob}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={230} rx={140} ry={16} fill="rgba(0,0,0,0.3)" stroke="none" />
    <path d="M -50 150 L -60 220 M 50 150 L 60 220" strokeWidth={14} strokeLinecap="round" />
    <ellipse cx={-68} cy={224} rx={28} ry={12} fill={INK} /><ellipse cx={68} cy={224} rx={28} ry={12} fill={INK} />
    {Array.from({length: 7}, (_, i) => -120 + i * 40).map((p) => <g key={p}><rect x={p - 7} y={-170} width={14} height={24} rx={3} fill="#d8dbe4" /><rect x={-170} y={p - 7} width={24} height={14} rx={3} fill="#d8dbe4" /><rect x={146} y={p - 7} width={24} height={14} rx={3} fill="#d8dbe4" /></g>)}
    <rect x={-150} y={-150} width={300} height={300} rx={30} fill="#1b1d26" />
    <rect x={-110} y={-110} width={220} height={220} rx={20} fill={G} opacity={glow} style={{filter: `drop-shadow(0 0 22px ${G})`}} />
    {[-42, 42].map((ex) => <g key={ex}><ellipse cx={ex} cy={-20} rx={22} ry={blink ? 3 : mood === 'shock' ? 30 : 26} fill="#fff" />{!blink && <circle cx={ex + 4} cy={-16} r={11} fill={INK} />}{mood === 'sad' && <path d={`M ${ex - 24} -56 L ${ex + 20} ${ex < 0 ? -46 : -58}`} strokeWidth={6} />}</g>)}
    {mood === 'sad' ? <path d="M -36 60 Q 0 36 36 60" fill="none" strokeWidth={7} strokeLinecap="round" /> : <path d={`M -40 36 Q 0 ${54 + talk * 40} 40 36 Q 0 44 -40 36 Z`} fill="#123a12" />}
    <path d={`M -150 40 Q -220 ${10 + Math.sin(f / 7) * 20} -230 -50`} fill="none" strokeWidth={14} strokeLinecap="round" />
    <path d={`M 150 40 Q 220 ${20 - Math.cos(f / 8) * 20} 236 -40`} fill="none" strokeWidth={14} strokeLinecap="round" />
    <circle cx={-230} cy={-50} r={18} fill="#fff" /><circle cx={236} cy={-40} r={18} fill="#fff" />
    <text y={132} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#0b1a0b" stroke="none">GPU</text>
  </g>;
};
export const Swipe: React.FC<{x: number; y: number; s?: number; talk?: number; mood?: 'sly' | 'sad' | 'shock'; hat?: boolean}> = ({x, y, s = 1, talk = 0, mood = 'sly', hat = true}) => {
  const {f} = useSec(); const bob = Math.sin(f / 9) * 6; const blink = f % 97 < 4;
  return <g transform={`translate(${x} ${y + bob}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={250} rx={130} ry={14} fill="rgba(0,0,0,0.3)" stroke="none" />
    <path d="M -50 100 L -60 240 M 50 100 L 60 240" strokeWidth={12} strokeLinecap="round" />
    <rect x={-170} y={-110} width={340} height={220} rx={26} fill="#f3b73c" />
    <rect x={-170} y={-110} width={340} height={220} rx={26} fill="url(#swg)" stroke="none" />
    <defs><linearGradient id="swg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.45} /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
    <rect x={-140} y={-60} width={60} height={46} rx={8} fill="#d8a42a" />
    <text x={0} y={88} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#7a5a10" stroke="none">4000 1234 5678 9010</text>
    {[-36, 36].map((ex) => <g key={ex}><ellipse cx={ex} cy={-28} rx={20} ry={blink ? 3 : mood === 'shock' ? 26 : 20} fill="#fff" />{!blink && <circle cx={ex + 4} cy={-26} r={9} fill={INK} />}<path d={mood === 'sad' ? `M ${ex - 22} -58 L ${ex + 18} ${ex < 0 ? -50 : -62}` : `M ${ex - 22} ${ex < 0 ? -54 : -64} L ${ex + 18} ${ex < 0 ? -64 : -54}`} strokeWidth={6} /></g>)}
    <path d="M -60 14 Q -30 0 0 12 Q 30 0 60 14 Q 30 30 0 20 Q -30 30 -60 14 Z" fill="#5a3a1a" />
    {mood === 'sad' ? <path d="M -30 56 Q 0 38 30 56" fill="none" strokeWidth={6} /> : <path d={`M -32 38 Q 0 ${50 + talk * 30} 32 38 Z`} fill="#5a1e1a" />}
    <path d={`M -170 0 Q -230 ${-10 + Math.sin(f / 7) * 20} -240 -60`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={-240} cy={-60} r={22} fill="#fff" />
    <path d={`M 170 0 Q 230 ${-20 + Math.cos(f / 8) * 20} 240 -70`} fill="none" strokeWidth={12} strokeLinecap="round" /><circle cx={240} cy={-70} r={22} fill="#fff" />
    {hat && <g><rect x={-80} y={-130} width={160} height={20} rx={6} fill="#1b1a2a" /><rect x={-50} y={-210} width={100} height={84} rx={6} fill="#1b1a2a" /><rect x={-50} y={-150} width={100} height={14} fill="#c2283c" /></g>}
  </g>;
};
export const Thermo: React.FC<{x: number; y: number; s?: number; talk?: number; level?: number}> = ({x, y, s = 1, talk = 0, level = 0.8}) => {
  const {f} = useSec(); const bob = Math.sin(f / 11) * 5; const ang = -120 + 240 * level; const col = level > 0.66 ? C.red : C.cyan;
  return <g transform={`translate(${x} ${y + bob}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <path d="M -60 170 L -70 240 M 60 170 L 70 240" strokeWidth={14} strokeLinecap="round" />
    <circle r={190} fill="#f1ede4" /><circle r={150} fill="#1b1a2a" />
    {Array.from({length: 25}, (_, i) => { const a = (-120 + i * 10) * Math.PI / 180; return <line key={i} x1={Math.sin(a) * 128} y1={-Math.cos(a) * 128} x2={Math.sin(a) * 112} y2={-Math.cos(a) * 112} stroke={i > 16 ? C.red : i > 9 ? '#ff9a3c' : C.cyan} strokeWidth={4} />; })}
    <g transform={`rotate(${ang})`}><path d="M -7 0 L 0 -112 L 7 0 Z" fill={col} stroke="none" /></g>
    <rect x={-78} y={-20} width={156} height={110} rx={22} fill="#0e2230" />
    {[-34, 34].map((ex) => <ellipse key={ex} cx={ex} cy={18} rx={16} ry={18} fill="#7ef7ff" stroke="none" />)}
    <path d={`M -30 58 Q 0 ${66 + talk * 30} 30 58`} fill="none" stroke="#7ef7ff" strokeWidth={5} />
    <rect x={-46} y={-182} width={92} height={36} rx={8} fill={C.gold} /><text y={-156} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill={INK} stroke="none">THE FED</text>
  </g>;
};
export const JacketChair: React.FC<{x: number; y: number; s?: number; label?: string}> = ({x, y, s = 1, label}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-90} y={-300} width={180} height={260} rx={30} fill="#4a3a52" />
    <path d="M -86 -250 L -30 -276 L 0 -240 L 30 -276 L 86 -250 L 100 -60 L -100 -60 Z" fill="#141217" />
    <path d="M -30 -276 L 0 -190 L 30 -276" fill="#222027" strokeWidth={4} /><path d="M 4 -190 L 6 -60" stroke="#c9ccd6" strokeWidth={4} strokeDasharray="6 4" />
    <rect x={-110} y={-60} width={220} height={40} rx={10} fill="#4a3a52" /><path d="M -80 -20 L -90 60 M 80 -20 L 90 60" strokeWidth={10} />
    {label && <g transform="translate(0 -330)"><rect x={-150} y={-30} width={300} height={50} rx={8} fill="#f4e2b8" /><text y={4} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={INK} stroke="none">{label}</text></g>}
  </g>
);

// ---------- chunk captions (every spoken line visible, current word yellow) ----------
const WHO_COL: Record<string, string> = {finn: '#ffffff', tyler: '#9fc0ff', ruth: '#ffb3cf', gigi: '#b6ff8a', swipe: '#ffd84a', thermo: '#ffb36b'};
export const Captions: React.FC<{lines: Line[]; y?: number; size?: number; per?: number; w?: number}> = ({lines, y = 960, size = 54, per = 4, w = 1920}) => {
  const {s} = useSec(); const p = lines.find((q) => s >= q.t - 0.05 && s <= q.t2 + 0.1); if (!p) return null;
  const words = p.text.split(/\s+/).filter(Boolean); const lens = words.map((x) => x.length + 2); const tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0; const st = lens.map((l) => { const v = p.t + (p.t2 - p.t) * (acc / tot); acc += l; return v; });
  let cur = 0; for (let i = 0; i < words.length; i++) if (s >= st[i]) cur = i;
  const ch = Math.floor(cur / per); const ws = words.slice(ch * per, ch * per + per);
  return <div style={{position: 'absolute', left: 0, width: w, top: y, textAlign: 'center', transform: `scale(${interpolate(s, [st[ch * per], st[ch * per] + 0.1], [0.88, 1], clamp)})`}}>
    {ws.map((x, i) => <span key={i} style={{display: 'inline-block', margin: `0 ${size * 0.18}px`, fontFamily: S.bold, fontWeight: 900, fontSize: size, color: ch * per + i === cur ? C.gold : WHO_COL[p.who] ?? '#fff', WebkitTextStroke: `${size * 0.14}px #000`, paintOrder: 'stroke fill', textShadow: '0 5px 0 #000'}}>{x.toUpperCase()}</span>)}
  </div>;
};
export const Badge: React.FC<{x?: number; y?: number; t?: number}> = ({x = 40, y = 30, t = 0}) => { const {s} = useSec();
  return <div style={{position: 'absolute', left: x, top: y, padding: '6px 16px', background: '#ffe600', border: '4px solid #17110d', borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 24, color: '#17110d', opacity: prog(s, t, 0.3) * 0.92}}>FINNOMICS</div>; };
