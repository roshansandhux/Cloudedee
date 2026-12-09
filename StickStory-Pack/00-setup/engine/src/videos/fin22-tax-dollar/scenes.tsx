// fin22 scenes – Where does your $1 of taxes go? (Finnomics, StickStory documentary format). Hook first, no logo.
// Built on Chapter.tsx (auto speaker slot keeps every speaker on screen). Facts: 02-videos/fin22-tax-dollar/script.py SOURCES.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, Depth, prog, S, useSec} from '../../styles/stickstory/core';
import {Tag} from '../../styles/stickstory/fx';
import {G, GOLD, INK, Moth, RED, Sign, T, W} from './kit';
import {Chapter, Paint} from './Chapter';

const BLUE = '#47d7ff', PINK = '#ff7ad9', PURPLE = '#9b6bff', TEAL = '#2fd0b0', ORANGE = '#ff9a3a', RUST = '#c8543a';
const pop = (s: number, t: number) => prog(s, t, 0.35, Easing.out(Easing.back(1.6)));

const Big: React.FC<{x: number; y: number; t: number; t2?: number; text: string; c?: string; size?: number; sub?: string}> = ({x, y, t, t2 = 1e9, text, c = GOLD, size = 120, sub}) => { const {s} = useSec(); if (s < t || s > t2) return null; const p = pop(s, t);
  return <g transform={`translate(${x} ${y}) scale(${p})`}><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={size} fill={c} stroke={INK} strokeWidth={size * 0.07} paintOrder="stroke">{text}</text>{sub && <text y={size * 0.55} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{sub}</text>}</g>; };
const Panel: React.FC<{x: number; y: number; w: number; h: number; c?: string; title?: string; children?: React.ReactNode}> = ({x, y, w, h, c = GOLD, title, children}) => <g transform={`translate(${x} ${y})`}>
  <rect width={w} height={h} rx={18} fill="rgba(8,10,16,0.9)" stroke={c} strokeWidth={5} />{title && <text x={28} y={46} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{title}</text>}{children}</g>;
/** quote / fact card: who + lines (SVG, centered at x) */
const Quote: React.FC<{x: number; y: number; t: number; w?: number; who: string; lines: string[]; c?: string; size?: number; r?: number; paper?: boolean}> = ({x, y, t, w = 760, who, lines, c = GOLD, size = 40, r = 0, paper}) => { const {s} = useSec(); if (s < t) return null; const p = pop(s, t); const h = 90 + lines.length * size * 1.3;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`}><rect x={-w / 2} y={0} width={w} height={h} rx={18} fill={paper ? '#fffdf4' : 'rgba(8,10,16,0.92)'} stroke={paper ? INK : c} strokeWidth={6} />
    <text y={52} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={paper ? RED : c} letterSpacing={2}>{who}</text>
    {lines.map((l, i) => <text key={i} y={60 + (i + 1) * size * 1.3} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={size} fill={paper ? INK : '#fff'}>{l}</text>)}</g>; };
const Stamp: React.FC<{x: number; y: number; t: number; text: string; c?: string; r?: number; size?: number}> = ({x, y, t, text, c = RED, r = -10, size = 54}) => { const {s} = useSec(); if (s < t) return null; const p = interpolate(s, [t, t + 0.18], [2.2, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const w = text.length * size * 0.56 + 60; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`} opacity={Math.min(1, (s - t) * 6)}><rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={10} fill="rgba(255,255,255,0.85)" stroke={c} strokeWidth={8} /><text y={size * 0.3} textAnchor="middle" fontFamily="Anton, Impact" fontSize={size} fill={c}>{text}</text></g>; };
const Tile: React.FC<{x: number; y: number; t: number; icon: string; label: string; c?: string; w?: number}> = ({x, y, t, icon, label, c = BLUE, w = 240}) => { const {s} = useSec(); if (s < t) return null;
  return <g transform={`translate(${x} ${y}) scale(${pop(s, t)})`}><rect x={-w / 2} y={-110} width={w} height={220} rx={22} fill="rgba(8,10,16,0.9)" stroke={c} strokeWidth={6} /><text y={-10} textAnchor="middle" fontSize={80}>{icon}</text><text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={label.length > 12 ? 22 : 28} fill="#fff">{label}</text></g>; };
const Counter: React.FC<{x: number; y: number; t: number; d: number; a: number; b: number; size?: number; c?: string; fmt: (v: number) => string; sub?: string}> = ({x, y, t, d, a, b, size = 110, c = GOLD, fmt, sub}) => { const {s} = useSec(); if (s < t) return null; const v = interpolate(s, [t, t + d], [a, b], {...clamp, easing: Easing.out(Easing.cubic)});
  return <g transform={`translate(${x} ${y}) scale(${pop(s, t)})`}><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={size} fill={c} stroke={INK} strokeWidth={size * 0.07} paintOrder="stroke">{fmt(v)}</text>{sub && <text y={size * 0.5} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{sub}</text>}</g>; };
const svg = (c: React.ReactNode) => <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{c}</svg>;

/** progressively drawn line chart (pts: [0..1 x, value]) on a transparent panel */
const LineC: React.FC<{x: number; y: number; w: number; h: number; pts: [number, number][]; min: number; max: number; t: number; d: number; c: string; w2?: number; dot?: boolean}> = ({x, y, w, h, pts, min, max, t, d, c, w2 = 9, dot = true}) => { const {s} = useSec(); if (s < t) return null;
  const p = prog(s, t, d, Easing.inOut(Easing.cubic)); const P = pts.map(([u, v]) => [u * w, h - (v - min) / (max - min) * h]);
  const n = Math.max(1, Math.ceil(p * (P.length - 1))); const fr = p * (P.length - 1) - (n - 1); const a = P[n - 1], b = P[Math.min(n, P.length - 1)]; const tip = [a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr];
  return <g transform={`translate(${x} ${y})`}><path d={`M${[...P.slice(0, n), tip].map((q) => q.join(',')).join(' L')}`} fill="none" stroke={c} strokeWidth={w2} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${c})`}} />
    {dot && <circle cx={tip[0]} cy={tip[1]} r={12} fill="#fff" stroke={c} strokeWidth={5} />}</g>; };
/** pie (pizza) with slices [value%, colour, label] */
const Pizza: React.FC<{x: number; y: number; r: number; t: number; slices: [number, string, string][]; hi?: number; crust?: boolean; size?: number}> = ({x, y, r, t, slices, hi = -1, crust = true, size = 30}) => { const {s} = useSec(); if (s < t) return null; let a0 = -Math.PI / 2;
  return <g transform={`translate(${x} ${y}) scale(${pop(s, t)})`}>{crust && <circle r={r + 18} fill="#e8a64a" stroke={INK} strokeWidth={7} />}
    {slices.map(([v, c, l], i) => { const a1 = a0 + v / 100 * Math.PI * 2; const m = (a0 + a1) / 2; const off = i === hi ? 26 : 0; const d = `M0,0 L${Math.cos(a0) * r},${Math.sin(a0) * r} A${r},${r} 0 ${v > 50 ? 1 : 0} 1 ${Math.cos(a1) * r},${Math.sin(a1) * r} Z`; a0 = a1;
      return <g key={i} transform={`translate(${Math.cos(m) * off} ${Math.sin(m) * off})`}><path d={d} fill={c} stroke={INK} strokeWidth={6} />{l && <text x={Math.cos(m) * r * 0.62} y={Math.sin(m) * r * 0.62 + size * 0.35} textAnchor="middle" fontFamily="Anton, Impact" fontSize={size} fill="#fff" stroke={INK} strokeWidth={size * 0.12} paintOrder="stroke">{l}</text>}</g>; })}</g>; };
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; t: number; c?: string}> = ({x1, y1, x2, y2, t, c = '#fff'}) => { const {s} = useSec(); if (s < t) return null; const p = prog(s, t, 0.4); const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p; const a = Math.atan2(y2 - y1, x2 - x1);
  return <g stroke={INK} strokeWidth={4}><line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={10} strokeLinecap="round" /><path d={`M${ex},${ey} L${ex - Math.cos(a - 0.5) * 30},${ey - Math.sin(a - 0.5) * 30} L${ex - Math.cos(a + 0.5) * 30},${ey - Math.sin(a + 0.5) * 30}Z`} fill={c} /></g>; };
const Crown: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 16px ${GOLD})`}}>
  <path d="M-70,30 L-80,-40 L-40,-5 L0,-60 L40,-5 L80,-40 L70,30Z" fill={GOLD} /><rect x={-72} y={24} width={144} height={22} rx={6} fill="#e0a020" />{[-40, 0, 40].map((u) => <circle key={u} cx={u} cy={35} r={7} fill={RED} strokeWidth={3} />)}</g>;
const ph = (s: number, ids: string[]) => Math.max(0, ids.filter((id) => s >= T(id) - 0.05).length - 1);
const money = (v: number) => '$' + Math.round(v).toLocaleString('en-US');
/** US-capitol-ish columns backdrop (generic) */
const Columns: React.FC<{tone?: number; c?: string}> = ({tone = 0.5, c = '#e8e4d8'}) => <Depth d={1.15}>{svg(<g opacity={tone}><path d="M500,260 L960,90 L1420,260Z" fill={c} stroke={INK} strokeWidth={6} /><rect x={500} y={260} width={920} height={34} fill={c} stroke={INK} strokeWidth={6} />
  {Array.from({length: 8}, (_, i) => <rect key={i} x={540 + i * 116} y={294} width={52} height={420} fill={c} stroke={INK} strokeWidth={5} />)}<rect x={470} y={714} width={980} height={40} fill={c} stroke={INK} strokeWidth={6} /></g>)}</Depth>;
const OLIVE = '#8aa04a';
/** the federal dollar as slices: SS 23, health 24 (Medicare 14 + Medicaid 10), interest 14, defense 13, everything else 26 */
const SLICES: [number, string, string][] = [[23, GOLD, '23¢'], [14, BLUE, '14¢'], [10, TEAL, '10¢'], [14, RED, '14¢'], [13, OLIVE, '13¢'], [26, PURPLE, '26¢']];
const NAMES = ['SOCIAL SECURITY', 'MEDICARE', 'MEDICAID', 'INTEREST', 'DEFENSE', 'EVERYTHING ELSE'];
/** dollar pizza that reveals slices up to `upto` (others greyed), optional highlight */
const DollarPie: React.FC<{x: number; y: number; r: number; t: number; upto?: number; hi?: number; size?: number}> = ({x, y, r, t, upto = 6, hi = -1, size = 34}) =>
  <Pizza x={x} y={y} r={r} t={t} hi={hi} size={size} slices={SLICES.map(([v, c, l], i) => [v, i < upto ? c : '#3a3a48', i < upto ? l : ''] as [number, string, string])} />;
/** a federal pay stub ($60,000 single) */
const PayStub: React.FC<{x: number; y: number; t: number; s?: number; hl?: number}> = ({x, y, t, s: sc = 1, hl = -1}) => { const {s} = useSec(); if (s < t) return null;
  const rows: [string, string][] = [['Gross pay (year)', '$60,000'], ['Federal income tax', '−$5,020'], ['Social Security 6.2%', '−$3,720'], ['Medicare 1.45%', '−$870']];
  return <g transform={`translate(${x} ${y}) scale(${sc * pop(s, t)})`} stroke={INK} strokeWidth={5}><rect x={-280} y={-190} width={560} height={380} rx={10} fill="#fffdf4" /><rect x={-280} y={-190} width={560} height={60} rx={10} fill="#3f6a3a" />
    <text x={-255} y={-148} fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff" stroke="none">PAY STUB · SINGLE · 2026</text>
    {rows.map(([a, b], i) => <g key={a} stroke="none">{i === hl && <rect x={-268} y={-108 + i * 66} width={536} height={56} rx={8} fill="#fff3a0" />}<text x={-250} y={-70 + i * 66} fontFamily={S.hand} fontWeight={700} fontSize={30} fill={INK}>{a}</text><text x={250} y={-70 + i * 66} textAnchor="end" fontFamily="Anton, Impact" fontSize={34} fill={i ? RED : INK}>{b}</text></g>)}
    <line x1={-250} y1={168} x2={250} y2={168} strokeWidth={3} /></g>; };
/** stack of coins labelled with a share */
const Coins: React.FC<{x: number; y: number; t: number; n: number; c?: string; label: string; sub?: string}> = ({x, y, t, n, c = GOLD, label, sub}) => { const {s} = useSec(); if (s < t) return null;
  const k = Math.round(interpolate(s, [t, t + 0.8], [0, n], clamp));
  return <g transform={`translate(${x} ${y})`}>{Array.from({length: k}, (_, i) => <ellipse key={i} cx={0} cy={-i * 14} rx={60} ry={18} fill={c} stroke={INK} strokeWidth={4} />)}
    <text y={-k * 14 - 40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={c} stroke={INK} strokeWidth={5} paintOrder="stroke">{label}</text>
    {sub && <text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{sub}</text>}</g>; };
/** spinning clock face counting dollars per second */
const Meter: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => { const {s} = useSec(); if (s < t) return null; const v = (s - t) * 234500;
  return <g transform={`translate(${x} ${y}) scale(${pop(s, t)})`}><rect x={-360} y={-90} width={720} height={180} rx={22} fill="#0a0f0a" stroke={G} strokeWidth={6} />
    <text y={36} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={G} style={{filter: `drop-shadow(0 0 12px ${G})`}}>{money(v)}</text>
    <text y={130} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">SPENT SINCE THIS SENTENCE STARTED</text></g>; };
const House: React.FC<{x: number; y: number; t: number; gone?: number}> = ({x, y, t, gone = 0}) => { const {s} = useSec(); if (s < t) return null;
  return <g transform={`translate(${x} ${y}) scale(${pop(s, t) * (1 - gone)})`} opacity={1 - gone} stroke={INK} strokeWidth={6}><rect x={-120} y={-80} width={240} height={160} fill="#f4e2c0" /><path d="M-150,-80 L0,-200 L150,-80Z" fill="#c8543a" /><rect x={-30} y={10} width={60} height={70} fill="#7a4a2a" /><rect x={-95} y={-50} width={50} height={45} fill="#9ad8ff" /><rect x={45} y={-50} width={50} height={45} fill="#9ad8ff" /></g>; };
const Bar2: React.FC<{x: number; y: number; t: number; w: number; label: string; v: string; c: string; maxw?: number}> = ({x, y, t, w, label, v, c, maxw = 700}) => { const {s} = useSec(); if (s < t) return null; const p = prog(s, t, 0.7, Easing.out(Easing.cubic));
  return <g transform={`translate(${x} ${y})`}><text x={0} y={-14} fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{label}</text><rect x={0} y={0} width={maxw} height={56} rx={12} fill="rgba(0,0,0,0.35)" /><rect x={0} y={0} width={w * maxw * p} height={56} rx={12} fill={c} stroke={INK} strokeWidth={5} />
    <text x={w * maxw * p + 16} y={42} fontFamily="Anton, Impact" fontSize={42} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{v}</text></g>; };
const Buzzer: React.FC<{x: number; y: number; c: string; on: boolean; label: string}> = ({x, y, c, on, label}) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6}><rect x={-80} y={0} width={160} height={70} rx={12} fill="#3a3a48" /><ellipse cy={on ? 4 : -6} rx={64} ry={28} fill={c} style={on ? {filter: `drop-shadow(0 0 20px ${c})`} : undefined} /><text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff" stroke="none">{label}</text></g>;

// ================= OPEN (hook first – no logo, no intro) =================
export const OpenScene: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f401', 'f402', 'f403', 'f404', 't401']);
  const night = <><Paint bg="radial-gradient(ellipse at 55% 30%, #1a3a2a 0%, #050c08 75%)" />{svg(<g opacity={0.45}>{Array.from({length: 34}, (_, i) => <circle key={i} cx={(i * 211) % 1900} cy={(i * 97) % 440} r={2} fill="#fff" />)}</g>)}</>;
  return <Chapter from="f401" to="f405" bg={night} floor={['#0e1a12', '#1e3424']}
    vis={<g>
      {p === 0 && <g><Meter x={1060} y={330} t={T('f401') + 0.5} />{s > W('f401', 'two hundred') && <Big x={1060} y={640} t={W('f401', 'two hundred')} text="≈ $234,000 / SECOND" c={GOLD} size={80} />}</g>}
      {p === 1 && <g><Meter x={1060} y={250} t={T('f401') + 0.5} />{([['Not every day', 'DAY ✕'], ['Not every hour', 'HOUR ✕'], ['Every second', 'SECOND ✓']] as [string, string][]).map(([w, l], i) => <Stamp key={l} x={780 + i * 280} y={470} t={W('f402', w)} text={l} c={i === 2 ? G : RED} r={i === 2 ? 6 : -8} size={46} />)}
        <House x={1060} y={720} t={W('f402', 'brand new house')} gone={interpolate(s, [W('f402', 'gone'), W('f402', 'gone') + 0.6], [0, 1], clamp)} /></g>}
      {p === 2 && <g><Bar2 x={700} y={260} t={W('f403', 'spent')} w={1} label="SPENT" v="$7.4T" c={RED} maxw={640} /><Bar2 x={700} y={420} t={W('f403', 'collected')} w={5.4 / 7.4} label="COLLECTED" v="$5.4T" c={G} maxw={640} />
        {s > W('f403', 'five point four') + 1 && <g><rect x={700 + 640 * 5.4 / 7.4} y={420} width={640 * 2 / 7.4} height={56} rx={10} fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="14 10" /><Big x={1240} y={600} t={W('f403', 'five point four') + 1} text="−$2 TRILLION" c={GOLD} size={84} /></g>}</g>}
      {p === 3 && <g>{s < W('f404', 'And who') ? <g><text x={1060} y={420} textAnchor="middle" fontSize={200}>💵</text><Big x={1060} y={640} t={T('f404') + 0.3} text="WHERE DOES IT GO?" c="#fff" size={80} /></g>
        : <g><text x={1060} y={320} textAnchor="middle" fontFamily="Anton, Impact" fontSize={200} fill={GOLD} stroke={INK} strokeWidth={10} paintOrder="stroke">$2,000,000,000,000</text><Big x={1060} y={560} t={W('f404', 'And who')} text="WHO PAYS FOR THIS?" c={RED} size={80} />{s > W('f404', 'Probably you') && <Big x={1060} y={720} t={W('f404', 'Probably you')} text="👉 YOU" c={G} size={90} />}</g>}</g>}
      {p === 4 && <g transform={`translate(1000 380) scale(${pop(s, T('t401') + 0.2)})`}><text textAnchor="middle" fontSize={200}>👟</text><Sign x={0} y={140} text="STILL PAYING THESE OFF" w={480} size={34} t={T('t401') + 0.5} /></g>}
    </g>} ov={{t401: {p: 'shrug', e: 'worried', fp: 'shrug', fe: 'laugh'}, f404: {fp: 'point', fe: 'focused'}}} />; };

// ================= INTRO (studio, after the hook) =================
export const Intro: React.FC = () => { const {s} = useSec(); const agenda = s >= T('f406');
  const board = <>
    <Paint bg="radial-gradient(ellipse at 40% 40%, #24402a 0%, #070e08 75%)" />
    <div style={{position: 'absolute', left: 560, top: 50, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: `0 0 20px ${G}, 0 0 50px ${GOLD}`}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 880, top: 180, width: 900, height: 600, borderRadius: 20, background: '#0a160c', border: `10px solid ${GOLD}`}}>
      {!agenda && <svg width={880} height={580} style={{position: 'absolute'}}><text x={440} y={240} textAnchor="middle" fontSize={190}>💵🍕</text><text x={440} y={380} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill={GOLD}>TODAY: FOLLOW ONE DOLLAR</text><text x={440} y={450} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill="#fff">taxes I pay: $0 · moth: under investigation</text></svg>}
      {agenda && <div style={{padding: '22px 40px', fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: '#fff', lineHeight: 1.5}}>{['💰 where the money COMES from', '🧾 your $60,000 paycheck', '🍕 the 6 slices of one dollar', '😱 the slice that surprises everyone', '🎮 Myth or Money', '👛 what it means for YOU'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f406') + 0.6 + i * 1.3, 0.3)}}>{x}</div>)}</div>}
    </div></>;
  return <Chapter from="f405" to="f407" bg={board} floor={['#0a160c', '#1e3424']} ov={{f405: {fp: 'present', fe: 'happy'}, f406: {fp: 'point', fe: 'happy'}}}
    over={s > W('f405', 'Not financial') && s < T('f406') && <Tag x={70} y={300} text="NOT FINANCIAL ADVICE" sub="(I'M 14 · $0 TAXES · 1 SUSPICIOUS MOTH)" t={W('f405', 'Not financial') + 0.1} cps={24} color={RED} size={40} />} />; };

// ================= CH1 – where the money comes from =================
export const Ch1: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f407', 'f408', 'f409', 't402', 'f410', 't403', 'f411', 'r401', 'f412']);
  const mint = <><Paint bg="linear-gradient(#2a4a3a 0%, #12261c 100%)" />{svg(<g opacity={0.3}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${120 + i * 240} 220)`}><circle r={70} fill="none" stroke="#7ab06a" strokeWidth={10} /><text y={26} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill="#7ab06a">$</text></g>)}</g>)}</>;
  const IN: [number, string, string][] = [[53, GOLD, '53¢'], [34, BLUE, '34¢'], [7, PINK, '7¢'], [3, ORANGE, ''], [3, '#8a8aa0', '']];
  const upto = s < W('f408', 'Fifty') ? 0 : s < W('f409', 'Thirty') ? 1 : s < W('f411', 'seven cents') ? 2 : 5;
  return <Chapter from="f407" to="f413" n={1} year="💰" title="WHERE THE MONEY COMES FROM" color={G} bg={mint} floor={['#12261c', '#2a4a3a']}
    vis={<g>
      {(p <= 2 || p >= 6) && p !== 7 && <g><Pizza x={1000} y={400} r={230} t={T('f407') + 0.4} size={40} hi={p === 1 ? 0 : p === 2 ? 1 : -1} slices={IN.map(([v, c, l], i) => [v, i < upto ? c : '#3a3a48', i < upto ? l : ''] as [number, string, string])} />
        {p === 0 && <Big x={1000} y={760} t={T('f407') + 0.6} text="$5.4 TRILLION = $1" c="#fff" size={60} />}
        {p === 1 && <Sign x={1000} y={760} text="INCOME TAX: paycheck · side hustle · investments" w={820} size={30} t={W('f408', 'paycheck')} />}
        {p === 2 && <Sign x={1000} y={760} text="PAYROLL TAX: Social Security + Medicare" w={720} size={32} t={W('f409', 'taken out')} />}
        {p >= 6 && <g>{([['7¢ CORPORATE', PINK], ['3¢ TARIFFS', ORANGE], ['3¢ OTHER', '#8a8aa0']] as [string, string][]).map(([l, c], i) => <Sign key={l} x={1380} y={250 + i * 90} text={l} w={300} size={32} c={c} fg="#fff" t={W('f411', ['corporate', 'tariffs', 'everything'][i])} />)}</g>}
        {p === 8 && <Big x={1000} y={760} t={W('f412', 'nine out')} text="≈ 9 OF 10 TAX $ = PAYCHECKS" c={GOLD} size={64} />}</g>}
      {(p === 3 || p === 4 || p === 5) && <g><PayStub x={1040} y={380} t={T('t402')} s={0.95} hl={p === 4 ? 2 : -1} />
        {p === 3 && <Big x={1040} y={680} t={W('t402', 'Who is')} text="WHO IS “FICA”??" c={GOLD} size={70} />}
        {p === 4 && <g><Stamp x={1040} y={660} t={W('f410', 'payroll tax law')} text="A LAW, NOT A GUY" c={BLUE} size={46} /><Sign x={1040} y={770} text="6.2% Social Security · 1.45% Medicare" w={700} size={32} t={W('f410', 'Six point')} /></g>}
        {p === 5 && <g transform={`translate(1360 650) rotate(8) scale(${pop(s, W('t403', 'letter'))})`} stroke={INK} strokeWidth={5}><rect x={-170} y={-100} width={340} height={200} rx={8} fill="#fff" /><text x={-145} y={-45} fontFamily={S.hand} fontWeight={700} fontSize={30} fill={INK} stroke="none">Dear FICA,</text><text x={-145} y={5} fontFamily={S.hand} fontWeight={700} fontSize={28} fill={INK} stroke="none">give me my</text><text x={-145} y={50} fontFamily={S.hand} fontWeight={700} fontSize={28} fill={INK} stroke="none">money back. –T</text></g>}</g>}
      {p === 7 && <g transform={`translate(1000 420) scale(${pop(s, T('r401') + 0.2)})`} stroke={INK} strokeWidth={7}><ellipse rx={360} ry={90} fill="#f4f4f8" /><ellipse cx={-90} cy={-40} rx={170} ry={80} fill="#a8542a" /><text x={-90} y={-130} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">REGULAR PEOPLE</text>
        <ellipse cx={200} cy={-20} rx={60} ry={30} fill="#6ac84a" /><text x={210} y={-70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">CORPORATIONS</text></g>}
    </g>} ov={{t402: {p: 'shrug', e: 'worried'}, t403: {p: 'headGrab', e: 'shock'}, r401: {p: 'present', e: 'smirk'}}} />; };

// ================= CH2 – meet your dollar (Greenie) =================
export const Ch2: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f413', 'f414', 'f415', 't404', 'f416', 'g401', 'g402', 'f417', 'f417b', 'g403']);
  const desk = <><Paint bg="linear-gradient(#5a4a3a 0%, #2a2018 100%)" />{svg(<g opacity={0.35}>{Array.from({length: 5}, (_, i) => <rect key={i} x={160 + i * 340} y={150} width={240} height={160} rx={8} fill="#8a7a5a" />)}</g>)}</>;
  return <Chapter from="f413" to="f418" n={2} year="🧾" title="MEET YOUR DOLLAR" color={GOLD} bg={desk} floor={['#2a2018', '#5a4a3a']}
    vis={<g>
      {p <= 2 && <g><PayStub x={1040} y={370} t={T('f413') + 0.3} hl={p === 1 ? (s < W('f414', 'plus about') ? 1 : 2) : -1} />
        {p === 2 && <Counter x={1040} y={720} t={T('f415') + 0.2} d={1.2} a={0} b={9610} c={GOLD} fmt={(v) => money(v) + ' / YEAR'} size={90} sub="≈ $800 A MONTH → WASHINGTON" />}</g>}
      {p === 3 && <g><text x={1000} y={380} textAnchor="middle" fontSize={150}>🌮🌮🌮</text><Big x={1000} y={580} t={T('t404') + 0.3} text="$800 ≈ 200 TACOS" c={GOLD} size={80} /></g>}
      {p === 4 && <g><Sign x={1000} y={200} text="FOLLOW ONE DOLLAR →" w={560} size={44} t={T('f416') + 0.2} c={GOLD} /><text x={1000} y={480} textAnchor="middle" fontSize={180}>🔍</text></g>}
      {(p === 5 || p === 6) && <g>{([['👛', '11 WALLETS'], ['🌀', '2 WASHING MACHINES'], ['🥤', '1 SCARY VENDING MACHINE']] as [string, string][]).map(([ic, l], i) => <Tile key={l} x={720 + i * 270} y={300} t={W('g401', ['eleven', 'two washing', 'vending'][i])} icon={ic} label={l} c={G} w={240} />)}
        {p === 6 && <g transform={`translate(1000 580) scale(${pop(s, W('g402', 'suitcase'))})`} stroke={INK} strokeWidth={6}><rect x={-90} y={-60} width={180} height={120} rx={14} fill="#c8543a" /><rect x={-35} y={-85} width={70} height={30} rx={8} fill="none" /><text y={15} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff" stroke="none">D.C. or bust</text></g>}</g>}
      {p >= 7 && <g><DollarPie x={1000} y={400} r={220} t={T('f417') + 0.3} upto={0} />{Array.from({length: 6}, (_, i) => { const a = -Math.PI / 2 + (SLICES.slice(0, i).reduce((q, x) => q + x[0], 0) / 100) * Math.PI * 2; return <line key={i} x1={1000} y1={400} x2={1000 + Math.cos(a) * 240} y2={400 + Math.sin(a) * 240} stroke="#fff" strokeWidth={4} strokeDasharray="12 8" opacity={prog(s, T('f417') + 1 + i * 0.25, 0.2)} />; })}
        <Big x={1000} y={730} t={W('f417', 'six slices')} text="6 SLICES" c="#fff" size={80} />
        {p === 8 && <Sign x={1000} y={120} text="the money it SPENDS (not just taxes)" w={720} size={34} t={T('f417b') + 0.2} />}</g>}
    </g>} ov={{t404: {p: 'headGrab', e: 'shock'}, f417: {fp: 'point'}, g403: {fe: 'shock', fp: 'shrug'}}} />; };

// ================= CH3 – Social Security =================
export const Ch3: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f418', 'f419', 'r402', 'f420', 'g404']);
  const porch = <><Paint bg="linear-gradient(#f6d48a 0%, #e8a85a 70%, #b8743a 100%)" />{svg(<g opacity={0.4}><rect x={120} y={260} width={1680} height={40} fill="#8a5a2a" />{Array.from({length: 12}, (_, i) => <rect key={i} x={150 + i * 140} y={300} width={22} height={420} fill="#a86a3a" />)}</g>)}</>;
  return <Chapter from="f418" to="f421" n={3} year="23¢" title="SOCIAL SECURITY" color={GOLD} bg={porch} floor={['#8a5a2a', '#b8743a']}
    vis={<g>
      {(p <= 1 || p === 4) && <g><DollarPie x={1000} y={380} r={200} t={T('f418') + 0.2} upto={1} hi={0} />
        {p === 0 && <Big x={1000} y={700} t={W('f418', 'Twenty three')} text="23¢ = BIGGEST SINGLE SLICE" c={GOLD} size={64} />}
        {p === 1 && <g><Counter x={1000} y={700} t={W('f419', 'one point six seven')} d={1.2} a={0} b={1.67} c={GOLD} fmt={(v) => '$' + v.toFixed(2) + ' TRILLION'} size={80} />{([['👵', 'RETIREES'], ['🦽', 'DISABLED'], ['👨‍👧', 'FAMILIES']] as [string, string][]).map(([ic, l], i) => <Tile key={l} x={1360} y={180 + i * 200} t={W('f419', ['retirees', 'disabled', 'families'][i])} icon={ic} label={l} c={GOLD} w={200} />)}</g>}
        {p === 4 && <Sign x={1000} y={700} text="🧶 bye, left corner!" w={460} size={40} t={W('g404', 'Bye')} />}</g>}
      {p === 2 && <Quote x={1000} y={200} t={T('r402') + 0.2} who="GRANDMA RUTH" lines={['“Thank you for', 'your contribution.”', '(very generous)']} w={720} paper />}
      {p === 3 && <g><g transform={`translate(1000 340) scale(${pop(s, T('f420') + 0.2)}) rotate(-4)`} stroke={INK} strokeWidth={6}><rect x={-260} y={-150} width={520} height={300} rx={14} fill="#1a1a2a" /><rect x={-240} y={-130} width={480} height={200} rx={8} fill="#2a3a5a" /><text y={-10} textAnchor="middle" fontSize={90} stroke="none">🫙</text><text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke="none">OUR SOCIAL SECURITY VIDEO</text></g>
        {s > W('f420', 'almost a quarter') && <Big x={1000} y={680} t={W('f420', 'almost a quarter')} text="≈ ¼ OF EVERY $ → CHECKS" c={GOLD} size={64} />}</g>}
    </g>} ov={{r402: {p: 'present', e: 'smirk'}, g404: {e: 'laugh'}}} />; };

// ================= CH4 – health care =================
export const Ch4: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f421', 'f422', 'f423', 'f424', 't405', 'f425', 'r403', 'g405']);
  const clinic = <><Paint bg="linear-gradient(#dff4f4 0%, #a8d8dc 100%)" />{svg(<g opacity={0.5}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${200 + i * 300} 220)`}><rect x={-50} y={-50} width={100} height={100} rx={10} fill="#fff" stroke="#7ab8c0" strokeWidth={6} /><path d="M-12,-32 h24 v20 h20 v24 h-20 v20 h-24 v-20 h-20 v-24 h20Z" fill="#ff6a6a" /></g>)}</g>)}</>;
  return <Chapter from="f421" to="f426" n={4} year="24¢" title="HEALTH CARE" color={BLUE} bg={clinic} floor={['#5a8a90', '#7ab8c0']}
    vis={<g>
      {p <= 3 && <g><DollarPie x={980} y={380} r={200} t={T('f421') + 0.2} upto={p === 0 ? 1 : p === 1 ? 2 : 3} hi={p === 1 ? 1 : p === 2 ? 2 : -1} />
        {p === 1 && <g><Big x={980} y={700} t={W('f422', 'Fourteen')} text="MEDICARE 14¢ · $1.07T" c={BLUE} size={64} /><Tile x={1380} y={330} t={W('f422', 'sixty five')} icon="👴" label="65 AND OLDER" c={BLUE} w={220} /></g>}
        {p === 2 && <g><Big x={980} y={700} t={W('f423', 'ten cents')} text="MEDICAID 10¢ · $723B" c={TEAL} size={64} />{([['👶', 'KIDS'], ['🏠', 'LOW INCOME'], ['🛏️', 'NURSING HOMES']] as [string, string][]).map(([ic, l], i) => <Tile key={l} x={1380} y={180 + i * 200} t={W('f423', ['kids', 'low incomes', 'nursing'][i])} icon={ic} label={l} c={TEAL} w={200} />)}</g>}
        {p === 3 && <g><Big x={980} y={700} t={W('f424', 'twenty four')} text="HEALTH = 24¢ > SOCIAL SECURITY 23¢" c={RED} size={56} /></g>}</g>}
      {(p === 4 || p === 5) && <g transform={`translate(1000 420) scale(${pop(s, T('t405') + 0.2)})`} stroke={INK} strokeWidth={6}><rect x={-240} y={-160} width={480} height={300} fill="#fff" /><path d="M-280,-160 L0,-280 L280,-160Z" fill="#e8e8ee" /><path d="M-30,-250 h60 v-40 M0,-290 v0" /><rect x={-40} y={-120} width={80} height={80} fill={RED} /><rect x={-14} y={-140} width={28} height={120} fill="#fff" stroke="none" /><rect x={-60} y={-94} width={120} height={28} fill="#fff" stroke="none" />
        <text y={80} textAnchor="middle" fontFamily="Anton, Impact" fontSize={50} fill={INK} stroke="none">U.S. HOSPITAL</text><g transform="translate(260 100)"><rect x={-70} y={-30} width={140} height={60} rx={10} fill={OLIVE} /><circle cx={-40} cy={36} r={16} fill="#333" /><circle cx={40} cy={36} r={16} fill="#333" /><rect x={30} y={-56} width={70} height={14} fill={OLIVE} /></g></g>}
      {p === 6 && <g><text x={980} y={380} textAnchor="middle" fontSize={160}>🦵⛵</text><Sign x={980} y={560} text="RUTH'S KNEE ≈ 1 SMALL BOAT" w={560} size={36} t={W('r403', 'boat')} /></g>}
      {p === 7 && <g><DollarPie x={980} y={380} r={200} t={T('f421') + 0.2} upto={3} /><Big x={980} y={700} t={T('g405') + 0.3} text="53¢ LEFT" c={G} size={80} /></g>}
    </g>} ov={{t405: {p: 'shrug', e: 'worried'}, r403: {p: 'point', e: 'smirk'}}} />; };

// ================= CH5 – interest =================
export const Ch5: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f426', 'f427', 'f428', 's401', 'f429', 'r404', 'g406', 't413']);
  const redroom = <><Paint bg="radial-gradient(ellipse at 50% 40%, #5a1418 0%, #1a0406 80%)" />{svg(<g opacity={0.3}>{Array.from({length: 10}, (_, i) => <text key={i} x={100 + i * 190} y={200 + (i % 3) * 120} fontFamily="Anton, Impact" fontSize={90} fill="#ff6a6a">%</text>)}</g>)}</>;
  return <Chapter from="f426" to="f430" n={5} year="14¢" title="THE SURPRISE SLICE: INTEREST" color={RED} bg={redroom} floor={['#1a0406', '#4a1014']}
    vis={<g>
      {p <= 2 && <g><DollarPie x={980} y={380} r={200} t={T('f426') + 0.2} upto={4} hi={3} />
        {p === 1 && <g>{([['🛣️', 'NOT ROADS'], ['🏫', 'NOT SCHOOLS']] as [string, string][]).map(([ic, l], i) => <g key={l}><Tile x={1380} y={240 + i * 230} t={W('f427', i ? 'Not to schools' : 'Not to roads')} icon={ic} label={l} c="#8a8aa0" w={220} /></g>)}<Big x={980} y={700} t={W('f427', 'one point oh five')} text="≈ $1.05 TRILLION" c={RED} size={84} /></g>}
        {p === 2 && <g><Counter x={980} y={700} t={W('f428', 'two point nine')} d={1.2} a={0} b={2.9} c={RED} fmt={(v) => '$' + v.toFixed(1) + 'B A DAY'} size={84} /><Stamp x={1380} y={250} t={W('f428', 'first time')} text="FIRST TIME > $1T" size={42} /></g>}</g>}
      {p === 3 && <g><text x={960} y={300} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={RED} stroke={INK} strokeWidth={6} paintOrder="stroke">INTEREST</text>{([['builds nothing', 'build anything'], ['fixes nothing', 'fix anything'], ['every month 🔁', 'every single']] as [string, string][]).map(([l, w], i) => <Sign key={l} x={960} y={420 + i * 100} text={l} w={420} size={36} t={W('s401', w)} />)}</g>}
      {p === 4 && <g><Bar2 x={640} y={300} t={W('f429', 'more on interest')} w={1} label="INTEREST" v="$1.05T" c={RED} maxw={620} /><Bar2 x={640} y={460} t={W('f429', 'military')} w={0.965 / 1.052} label="DEFENSE" v="$965B" c={OLIVE} maxw={620} /><Big x={980} y={700} t={W('f429', 'military') + 0.5} text="INTEREST > MILITARY" c={GOLD} size={70} /></g>}
      {p === 5 && <Quote x={980} y={200} t={T('r404') + 0.2} who="GRANDMA RUTH · 1982" lines={['“Don’t carry a balance.”', '— nobody listened'].map((x) => x)} w={720} paper />}
      {p === 6 && <g><DollarPie x={980} y={380} r={200} t={T('f426') + 0.2} upto={4} hi={3} /><Big x={980} y={700} t={W('g406', 'past')} text="PAYING FOR THE PAST" c="#fff" size={70} /></g>}
      {p === 7 && <g transform={`translate(980 400) scale(${pop(s, T('t413') + 0.2)})`}><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={200} fill={RED} stroke={INK} strokeWidth={10} paintOrder="stroke">%</text><path d="M-90,-190 L90,-190 L70,-150 L-70,-150Z" fill={OLIVE} stroke={INK} strokeWidth={6} /><rect x={-50} y={-215} width={100} height={30} rx={8} fill={OLIVE} stroke={INK} strokeWidth={6} /></g>}
    </g>} ov={{r404: {p: 'point', e: 'smirk'}, t413: {p: 'shrug', e: 'worried'}}} />; };

// ================= CH6 – defense =================
export const Ch6: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f430', 'f431', 't406', 'f432', 'g407']);
  const sea = <><Paint bg="linear-gradient(#8ac4e8 0%, #c8e4f4 55%, #3a7ab0 56%, #1a4a7a 100%)" />{svg(<g opacity={0.8}><path d="M1400,560 l260,0 l-30,50 l-200,0Z" fill="#7a8a9a" stroke={INK} strokeWidth={5} /><rect x={1480} y={520} width={70} height={40} fill="#7a8a9a" stroke={INK} strokeWidth={5} /></g>)}</>;
  return <Chapter from="f430" to="f433" n={6} year="13¢" title="NATIONAL DEFENSE" color={OLIVE} bg={sea} floor={['#1a3a5a', '#3a6a8a']}
    vis={<g>
      {p <= 1 && <g><DollarPie x={980} y={360} r={190} t={T('f430') + 0.2} upto={5} hi={4} />
        {p === 0 && <g>{([['🪖', 'SOLDIERS'], ['🚢', 'SHIPS'], ['✈️', 'PLANES']] as [string, string][]).map(([ic, l], i) => <Tile key={l} x={700 + i * 280} y={700} t={W('f430', ['Soldiers', 'ships', 'planes'][i])} icon={ic} label={l} c={OLIVE} w={220} />)}</g>}
        {p === 1 && <Big x={980} y={700} t={W('f431', 'nine hundred')} text="≈ $965 BILLION" c={OLIVE} size={90} />}</g>}
      {p === 2 && <g transform={`translate(980 380) scale(${pop(s, T('t406') + 0.2)})`}><g transform={`rotate(${Math.sin(s * 8) * 10})`} stroke={INK} strokeWidth={6}><rect x={-80} y={-20} width={160} height={40} rx={10} fill="#3a3a48" />{[-1, 1].map((d) => <g key={d}><line x1={d * 80} y1={0} x2={d * 140} y2={-30} /><ellipse cx={d * 140} cy={-34} rx={50} ry={10} fill="#8a8aa0" /></g>)}</g><text x={160} y={120} fontSize={120}>🌳</text><Stamp x={-40} y={180} t={W('t406', 'refund')} text="NO REFUND" size={40} /></g>}
      {p === 3 && <g><Bar2 x={640} y={300} t={W('f432', 'sixties')} w={0.5} label="1960s: DEFENSE SHARE" v="≈ 50¢" c={OLIVE} maxw={760} /><Bar2 x={640} y={460} t={W('f432', 'Now')} w={0.13} label="TODAY" v="13¢" c={OLIVE} maxw={760} /></g>}
      {p === 4 && <g><text x={980} y={420} textAnchor="middle" fontSize={180}>🚢🌊</text><Sign x={980} y={600} text="13¢ wants to see the ocean" w={540} size={36} t={T('g407') + 0.4} /></g>}
    </g>} ov={{t406: {p: 'headGrab', e: 'worried'}}} />; };

// ================= CH7 – everything else =================
export const Ch7: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f433', 'f434', 'f435', 'f436', 't407', 'g408', 'r405', 'f436b']);
  const park = <><Paint bg="linear-gradient(#a8dcff 0%, #e4f4ff 60%, #8ac46a 61%, #5a9a4a 100%)" />{svg(<g>{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${100 + i * 220} 640)`}><rect x={-8} y={0} width={16} height={60} fill="#7a4a2a" /><circle cy={-10} r={50} fill="#5aa84a" stroke={INK} strokeWidth={4} /></g>)}</g>)}</>;
  const ITEMS: [string, string, string][] = [['🛣️', 'HIGHWAYS', 'Highways'], ['✈️', 'AIRPORTS', 'airports'], ['🏞️', 'PARKS', 'national parks'], ['⚖️', 'COURTS', 'courts'], ['🔬', 'SCIENCE', 'scientists'], ['🛰️', 'WEATHER', 'weather'], ['🎓', 'STUDENT AID', 'student aid']];
  return <Chapter from="f433" to="f437" n={7} year="26¢" title="EVERYTHING ELSE" color={PURPLE} bg={park} floor={['#3a6a2a', '#5a9a4a']}
    vis={<g>
      {p === 0 && <g><DollarPie x={980} y={380} r={200} t={T('f433') + 0.2} upto={6} hi={5} /><Big x={980} y={700} t={W('f433', 'Twenty six')} text="26¢ · STILL BIG" c={PURPLE} size={80} /></g>}
      {p === 1 && <g><Coins x={760} y={560} t={W('f434', 'five cents')} n={5} c={OLIVE} label="≈ 5¢" sub="VETERANS" />{([['🍎', 'FOOD HELP', 'food help'], ['👨‍👩‍👧', 'TAX CREDITS', 'tax credits'], ['🏛️', 'FED PENSIONS', 'pensions']] as [string, string, string][]).map(([ic, l, w], i) => <Tile key={l} x={1060 + i * 230} y={380} t={W('f434', w)} icon={ic} label={l} c={PURPLE} w={210} />)}</g>}
      {p === 2 && <g>{ITEMS.map(([ic, l, w], i) => <Tile key={l} x={720 + (i % 4) * 230} y={240 + Math.floor(i / 4) * 250} t={W('f435', w)} icon={ic} label={l} c={PURPLE} w={210} />)}</g>}
      {(p === 3 || p === 4) && <g><text x={980} y={330} textAnchor="middle" fontSize={180}>🚀</text><Counter x={980} y={540} t={W('f436', 'twenty four')} d={1} a={0} b={24.4} c={BLUE} fmt={(v) => 'NASA $' + v.toFixed(1) + 'B'} size={80} />{s > W('f436', 'third of one cent') && <Big x={980} y={700} t={W('f436', 'third of one cent')} text="≈ ⅓ OF ONE CENT" c={GOLD} size={80} />}</g>}
      {(p === 5 || p === 6) && <g>{Array.from({length: 14}, (_, i) => { const q = prog(s, T('g408') + i * 0.15, 0.8); return <circle key={i} cx={980 + Math.cos(i * 2.4) * q * 380} cy={420 + Math.sin(i * 2.4) * q * 220} r={10} fill="#cfe6c0" stroke={INK} strokeWidth={3} />; })}
        {p === 5 && <g><Sign x={760} y={700} text="🌲 park ranger" w={300} size={32} t={W('g408', 'park ranger')} /><Sign x={1200} y={700} text="🎈 weather balloon" w={340} size={32} t={W('g408', 'weather balloon')} /></g>}
        {p === 6 && <g><text x={980} y={440} textAnchor="middle" fontSize={150}>🎄👛💨</text></g>}</g>}
      {p === 7 && <g><Bar2 x={640} y={260} t={W('f436b', 'roads')} w={0.26} label="ROADS · PARKS · SCIENCE · ALL THE REST" v="26¢" c={PURPLE} maxw={700} /><Bar2 x={640} y={420} t={W('f436b', 'checks')} w={0.74} label="CHECKS · HEALTH · INTEREST · DEFENSE" v="74¢" c={GOLD} maxw={700} /></g>}
    </g>} ov={{t407: {p: 'armsUp', e: 'shock'}, r405: {p: 'present', e: 'smirk'}}} />; };

// ================= CH8 – the missing 27 cents =================
export const Ch8: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f437', 'f438', 'f439', 's402', 'f440', 't408', 'f441', 'g409']);
  const ledger = <><Paint bg="linear-gradient(#2a2a3a 0%, #0e0e18 100%)" />{svg(<g opacity={0.25}>{Array.from({length: 14}, (_, i) => <line key={i} x1={0} y1={80 + i * 60} x2={1920} y2={80 + i * 60} stroke="#8a8aff" strokeWidth={2} />)}</g>)}</>;
  return <Chapter from="f437" to="f442" n={8} year="27¢" title="THE MISSING 27 CENTS" color={GOLD} bg={ledger} floor={['#0e0e18', '#2a2a3a']}
    vis={<g>
      {p === 0 && <g><DollarPie x={980} y={380} r={200} t={T('f437') + 0.2} upto={6} /><Big x={980} y={700} t={W('f437', 'one whole')} text="= $1.00 … BUT" c="#fff" size={80} /></g>}
      {p === 1 && <g><Pizza x={980} y={380} r={200} t={T('f438') + 0.2} size={44} hi={1} slices={[[73, G, '73¢ TAXES'], [27, RED, '27¢']]} /><Stamp x={1340} y={560} t={W('f438', 'Borrowed')} text="BORROWED" size={54} /></g>}
      {p === 2 && <g><Coins x={760} y={560} t={W('f439', 'one dollar and thirty')} n={9} c={RED} label="$1.37" sub="SPENT" /><Coins x={1140} y={560} t={W('f439', 'every dollar')} n={7} c={G} label="$1.00" sub="BROUGHT IN" /><Big x={960} y={150} t={W('f439', 'two trillion')} text="−$1.99 TRILLION · #3 EVER" c={GOLD} size={60} /></g>}
      {p === 3 && <g><text x={980} y={380} textAnchor="middle" fontSize={170}>💳😏</text><Sign x={980} y={560} text="MY BEST CUSTOMERS" w={480} size={40} t={W('s402', 'best customers')} c={GOLD} /></g>}
      {p === 4 && <g><Bar2 x={640} y={300} t={W('f440', 'twenty one')} w={1} label="SPENT PER PERSON" v="≈ $21,600" c={RED} maxw={440} /><Bar2 x={640} y={460} t={W('f440', 'fifteen')} w={15.8 / 21.6} label="COLLECTED PER PERSON" v="≈ $15,800" c={G} maxw={440} /></g>}
      {p === 5 && <g><text x={820} y={420} textAnchor="middle" fontSize={160}>🍜</text><Arrow x1={900} y1={380} x2={1060} y2={380} t={W('t408', 'steak')} /><text x={1160} y={420} textAnchor="middle" fontSize={160}>🥩</text><Sign x={980} y={600} text="RAMEN MONEY · STEAK LIFESTYLE" w={620} size={34} t={W('t408', 'Ramen')} /></g>}
      {p === 6 && <g><g transform={`translate(980 380) scale(${pop(s, T('f441') + 0.2)})`}><circle r={interpolate(s, [W('f441', 'bigger tomorrow'), W('f441', 'bigger tomorrow') + 2], [110, 230], clamp)} fill={RED} stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">%</text></g><Big x={980} y={700} t={W('f441', 'whole pizza')} text="SLICE → WHOLE PIZZA" c={RED} size={70} /></g>}
      {p === 7 && <g><g transform={`translate(980 400) scale(${pop(s, T('g409') + 0.2)})`} stroke={INK} strokeWidth={6}><rect x={-260} y={-120} width={520} height={240} rx={14} fill="#fffdf4" /><text y={-40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK} stroke="none">PAYMENT PLAN</text><text y={40} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill={RED} stroke="none">1 dollar · 27¢ borrowed</text></g></g>}
    </g>} ov={{s402: {}, t408: {p: 'shrug', e: 'laugh'}}} />; };

// ================= CH9 – Myth or Money (game show) =================
export const Ch9: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f442', 'f443', 't409', 'f444', 'r406', 'f445', 'r407', 'f446', 't410', 'f447']);
  const show = <><Paint bg="radial-gradient(ellipse at 50% 20%, #7a2aa0 0%, #1a0a2a 80%)" />{svg(<g>{Array.from({length: 16}, (_, i) => <circle key={i} cx={80 + i * 120} cy={70} r={14} fill={i % 2 === Math.floor(s * 4) % 2 ? GOLD : '#5a3a7a'} stroke={INK} strokeWidth={3} />)}</g>)}</>;
  return <Chapter from="f442" to="f448" n={9} year="🎮" title="MYTH OR MONEY" color={PINK} bg={show} floor={['#1a0a2a', '#4a2a6a']}
    vis={<g>
      <Buzzer x={760} y={720} c={RED} on={p === 2 || p === 8} label="TYLER" /><Buzzer x={1200} y={720} c={G} on={p === 4 || p === 6} label="GRANDMA" />
      {p === 0 && <Big x={980} y={380} t={T('f442') + 0.3} text="MYTH OR MONEY?" c={GOLD} size={120} />}
      {p >= 1 && p <= 4 && <g><Panel x={620} y={130} w={720} h={140} c={PINK} title="MYTH #1"><text x={28} y={110} fontFamily={S.hand} fontWeight={700} fontSize={38} fill="#fff">Foreign aid ≈ 26% of the budget?</text></Panel>
        {p >= 3 && <g><Stamp x={980} y={380} t={T('f444')} text="MYTH!" size={80} /><Bar2 x={640} y={480} t={W('f444', 'one percent')} w={0.01 * 10} label="REALITY: ≈ 1% OR LESS" v="≈ 1¢" c={G} maxw={620} /><Bar2 x={640} y={590} t={W('f444', 'one percent')} w={0.26 * 2.5} label="AVERAGE GUESS (SURVEY)" v="26¢" c={RED} maxw={620} /></g>}</g>}
      {p >= 5 && <g><Panel x={620} y={130} w={720} h={140} c={PINK} title="MYTH #2"><text x={28} y={110} fontFamily={S.hand} fontWeight={700} fontSize={34} fill="#fff">Congress votes on all $7.4T every year?</text></Panel>
        {p >= 6 && <Stamp x={980} y={360} t={T('r407') + 0.3} text="MYTH!" size={80} />}
        {p >= 7 && <Pizza x={980} y={500} r={120} t={W('f446', 'automatically')} size={26} slices={[[74, '#8a8aa0', 'AUTOPILOT'], [26, GOLD, 'VOTED']]} />}
        {p >= 8 && <text x={1280} y={560} fontSize={110} opacity={prog(s, W('t410', 'side salad'), 0.3)}>🥗</text>}</g>}
    </g>} ov={{t409: {p: 'armsUp', e: 'laugh'}, r406: {p: 'present', e: 'smirk'}, r407: {p: 'point', e: 'smirk'}, t410: {p: 'shrug', e: 'worried'}}} />; };

// ================= CH10 – 5 rules for your wallet =================
export const Ch10: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f448', 'f449', 'f450', 't411', 'f451', 'f452', 's403', 'r408', 'f453']);
  const cork = <><Paint bg="linear-gradient(#3a2a4a 0%, #1a1222 100%)" /></>;
  const NOTES: [string, string, string][] = [['READ YOUR PAY STUB', '2 minutes', '#fff59a'], ['REFUND ≠ FREE MONEY', 'adjust withholding', '#9af5c8'], ['USE TAX-SMART ACCOUNTS', '401(k) · IRA', '#ffb0d8'], ["DON'T SPEND $1.37 PER $1", "that's a cliff", '#9ad8ff'], ['ASK: WHICH SLICE?', 'know + vote', '#ffd09a']];
  const shown = [T('f449'), T('f450'), T('f451'), T('f452'), T('f453')];
  return <Chapter from="f448" to="f454" n={10} year="👛" title="5 RULES FOR YOUR WALLET" color={ORANGE} bg={cork} floor={['#1a1222', '#3a2a4a']}
    vis={<g>
      <rect x={620} y={120} width={880} height={560} rx={16} fill="#c8955a" stroke="#6a4a2a" strokeWidth={14} />
      {NOTES.map(([a, b, c], i) => s >= shown[i] && <g key={a} transform={`translate(${720 + (i % 3) * 280} ${190 + Math.floor(i / 3) * 250}) rotate(${(i % 2 ? 3 : -3)}) scale(${pop(s, shown[i])})`} stroke={INK} strokeWidth={4}><rect x={-10} y={0} width={240} height={200} fill={c} /><circle cx={110} cy={10} r={10} fill={RED} /><text x={110} y={60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={INK} stroke="none">{i + 1}</text>
        <text x={110} y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={a.length > 18 ? 15 : 18} fill={INK} stroke="none">{a}</text><text x={110} y={150} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={22} fill={INK} stroke="none">{b}</text></g>)}
      {p === 3 && <g transform={`translate(1340 640) scale(${pop(s, W('t411', 'cake'))})`} stroke={INK} strokeWidth={5}><rect x={-130} y={-60} width={260} height={110} rx={12} fill="#ffd0e0" /><rect x={-130} y={-80} width={260} height={30} rx={12} fill="#fff" /><text y={10} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={26} fill={INK} stroke="none">thank you, government</text></g>}
      {p >= 6 && p <= 7 && <Stamp x={1060} y={640} t={T('r408')} text="DECLINED ✂" size={46} />}
    </g>} ov={{t411: {p: 'headGrab', e: 'shock'}, r408: {p: 'point', e: 'smirk'}}} />; };

// ================= RECAP =================
export const Recap: React.FC = () => { const {s} = useSec(); const p = ph(s, ['f454', 'f455', 'f456', 'f457']);
  const chalk = <><Paint bg="linear-gradient(#2a3a4a 0%, #121a22 100%)" /></>;
  return <Chapter from="f454" to="t412" bg={chalk} floor={['#121a22', '#2a3a4a']}
    vis={<g><rect x={600} y={110} width={900} height={600} rx={14} fill="#1e4a32" stroke="#8a5a2a" strokeWidth={16} />
      {p === 0 && <g>{[['IN: 53¢ income tax', G], ['IN: 34¢ payroll tax', BLUE], ['IN: 13¢ corporate + tariffs + other', '#fff']].map(([l, c], i) => <text key={l} x={650} y={220 + i * 80} fontFamily={S.hand} fontWeight={700} fontSize={42} fill={c} opacity={prog(s, T('f454') + 0.4 + i * 1.6, 0.3)}>{l}</text>)}</g>}
      {p === 1 && <DollarPie x={1050} y={410} r={230} t={T('f455') + 0.2} upto={6} size={36} />}
      {p === 2 && <g><Pizza x={1050} y={400} r={200} t={T('f456') + 0.2} size={40} slices={[[73, G, '73¢'], [27, RED, '27¢']]} /><text x={1050} y={680} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#fff">borrowed → bigger interest slice</text></g>}
      {p === 3 && <g>{['🌍 foreign aid ≈ 1¢', '🤖 most spending = autopilot', '🧾 read your pay stub', '📋 build your own plan'].map((l, i) => <text key={l} x={650} y={220 + i * 110} fontFamily={S.hand} fontWeight={700} fontSize={48} fill="#fff" opacity={prog(s, T('f457') + 0.3 + i * 1.1, 0.3)}>{l}</text>)}</g>}
    </g>} ov={{}} />; };

// ================= OUTRO =================
export const Outro: React.FC = () => { const {s} = useSec(); const p = ph(s, ['t412', 'r409', 'g410', 'f458', 'f459']);
  const sunset = <><Paint bg="linear-gradient(#ff9a5a 0%, #ffd08a 55%, #7a5a8a 100%)" /><Columns tone={0.5} c="#f4e4c8" /></>;
  return <Chapter from="t412" bg={sunset} floor={['#5a3a5a', '#8a5a7a']}
    vis={<g>
      {p === 0 && <Sign x={980} y={140} text="✉️ Dear FICA, I'm sorry." w={520} size={36} t={W('t412', 'apology')} />}
      {p === 1 && <g><Pizza x={980} y={380} r={180} t={T('r409') + 0.2} size={30} slices={SLICES.map(([v, c, l], i) => [v, i === 3 ? '#5a3a3a' : '#e8a64a', i === 3 ? '🚫' : ''] as [number, string, string])} /><Sign x={980} y={640} text="ACTUAL PIE · 6 SLICES" w={460} size={34} t={W('r409', 'actual pie')} /></g>}
      {p === 2 && <g><text x={980} y={340} textAnchor="middle" fontSize={140}>✂️🚀</text></g>}
      {p === 3 && <g><g transform="translate(980 420)" stroke={INK} strokeWidth={6}><ellipse rx={150} ry={110} fill="#ff9ac0" /><circle cx={130} cy={-20} r={44} fill="#ff9ac0" /><rect x={-30} y={-120} width={60} height={12} rx={4} fill={INK} /></g><Moth x={980} y={250} s={1.2} /><Sign x={980} y={620} text="TAX OWED: 1 CRUMB · APPEALING" w={600} size={34} t={W('f458', 'appealing')} /></g>}
      {p === 4 && <g transform={`translate(980 380) scale(${pop(s, W('f459', 'subscribe'))})`} stroke={INK} strokeWidth={6}><rect x={-260} y={-70} width={520} height={140} rx={30} fill={RED} /><text y={22} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#fff" stroke="none">SUBSCRIBE</text></g>}
    </g>} ov={{t412: {p: 'present', e: 'laugh'}, r409: {p: 'present', e: 'smirk'}, f459: {fp: 'present', fe: 'happy'}}} />; };
