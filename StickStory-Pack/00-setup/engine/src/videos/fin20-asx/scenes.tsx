// fin20 scenes – ASX stocks (Finnomics, StickStory documentary format). Opens straight on the hook (owner rule 2026-12-05: no logo/intro first).
// Built on Chapter.tsx (auto speaker slot keeps every speaker on screen). Facts: see 02-videos/fin20-asx/script.py SOURCES. Fictional characters carry the jokes.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, Depth, prog, S, useSec} from '../../styles/stickstory/core';
import {Tag} from '../../styles/stickstory/fx';
import {G, GOLD, INK, Moth, RED, Ship, Sign, T, W} from './kit';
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
/** Sydney-ish harbour skyline (generic sail shells + arch bridge), parallax */
const Harbour: React.FC<{sky?: string; tone?: number}> = ({tone = 0.55}) => <Depth d={1.2}>{svg(<g opacity={tone}>
  <path d="M-300,640 Q380,300 1100,640" fill="none" stroke="#3a4a5a" strokeWidth={26} />{Array.from({length: 14}, (_, i) => <line key={i} x1={-260 + i * 100} y1={640} x2={-260 + i * 100} y2={640 - Math.max(0, 330 - Math.abs(i - 6.6) * 52)} stroke="#3a4a5a" strokeWidth={6} />)}
  <rect x={-300} y={630} width={1500} height={22} fill="#2a3a4a" />
  <g transform="translate(1450 640)" stroke="#2a3040" strokeWidth={5}>{[[-180, 160, -30], [-60, 220, -20], [60, 180, -10], [170, 140, 0]].map(([x0, h, r], i) => <path key={i} d={`M${x0},0 Q${x0 + 40},${-h} ${x0 + 120},${-h * 0.2} L${x0 + 120},0Z`} fill="#f4f0e6" transform={`rotate(${r} ${x0} 0)`} />)}<rect x={-220} y={0} width={460} height={40} fill="#c8a878" /></g>
  <rect x={-400} y={680} width={2800} height={200} fill="#2a6a9a" opacity={0.7} /></g>)}</Depth>;

// ================= OPEN (hook first – no logo, no intro) =================
export const OpenScene: React.FC = () => { const {s} = useSec(); const ph = s < T('f202') ? 0 : s < T('f203') ? 1 : s < T('t201') ? 2 : s < T('f204') ? 3 : 4;
  const night = <><Paint bg="radial-gradient(ellipse at 60% 30%, #3a0a14 0%, #0a0306 75%)" />{svg(<g opacity={0.35}>{Array.from({length: 40}, (_, i) => <rect key={i} x={(i * 53) % 1900} y={560 + (i % 5) * 30} width={40} height={6} fill={i % 3 ? RED : '#ff8a8a'} />)}</g>)}</>;
  return <Chapter from="f201" to="f205" bg={night} floor={['#2a0a10', '#4a1420']}
    vis={<g>
      {ph === 0 && <g><Counter x={1060} y={250} t={T('f201') + 0.2} d={2.2} a={0} b={-12.7} size={170} c={RED} fmt={(v) => v.toFixed(1) + '%'} sub="AUSTRALIA'S BIGGEST MINERS · 1 WEEK" />
        {s > W('f201', 'most valuable') && <g><Tile x={850} y={540} t={W('f201', 'most valuable')} icon="⛏️" label="BHP" c={ORANGE} w={220} /><Tile x={1270} y={540} t={W('f201', 'most valuable') + 0.3} icon="🏦" label="COMMONWEALTH BANK" c={GOLD} w={260} />
          <Crown x={interpolate(prog(s, W('f201', 'crown'), 0.9, Easing.inOut(Easing.cubic)), [0, 1], [850, 1270])} y={400 - Math.sin(prog(s, W('f201', 'crown'), 0.9) * Math.PI) * 120} s={0.9} r={interpolate(prog(s, W('f201', 'crown'), 0.9), [0, 1], [0, 360])} /></g>}</g>}
      {ph === 1 && <g>{([['1 YEAR?', 'Not in a year'], ['1 MONTH?', 'Not in a month'], ['5 DAYS ✓', 'five trading']] as [string, string][]).map(([l, w], i) => <g key={l} transform={`translate(${780 + i * 300} 260) scale(${pop(s, W('f202', w))})`}><rect x={-130} y={-80} width={260} height={160} rx={18} fill={i === 2 ? RED : 'rgba(255,255,255,0.12)'} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{l}</text>{i < 2 && s > W('f202', w) + 0.5 && <line x1={-110} y1={-60} x2={110} y2={60} stroke={RED} strokeWidth={14} />}</g>)}
        <Stamp x={1080} y={520} t={W('f202', 'worst week')} text="WORST WEEK SINCE 2022" size={60} r={-5} /></g>}
      {ph === 2 && <g><Tile x={800} y={300} t={T('f203') + 0.3} icon="🇦🇺" label="AUSTRALIA" c={GOLD} w={240} />{[0, 1, 2].map((i) => s > W('f203', ['Nothing', 'No mine', 'caved'][i]) && <text key={i} x={760 + i * 40} y={480 + i * 10} fontSize={60}>✅</text>)}
        {s > W('f203', 'The trigger') && <g><Tile x={1320} y={300} t={W('f203', 'The trigger')} icon="🇺🇸" label="AMERICA" c={BLUE} w={240} /><text x={1320} y={500} textAnchor="middle" fontSize={90}>😰🤖</text></g>}
        {s > W('f203', 'artificial') && <Big x={1060} y={640} t={W('f203', 'artificial')} text="NERVOUS ABOUT A.I." c={BLUE} size={70} />}</g>}
      {ph === 3 && <g><text x={820} y={360} textAnchor="middle" fontSize={140}>🤖</text><Arrow x1={900} y1={320} x2={1130} y2={320} t={T('t201') + 0.3} /><text x={1260} y={370} textAnchor="middle" fontSize={140}>🪨</text><Big x={1060} y={560} t={T('t201') + 0.8} text="?!" c={GOLD} size={150} /></g>}
      {ph === 4 && <g>{([['🤖', 'A.I. SCARE', BLUE], ['🟠', 'COPPER ↓', ORANGE], ['⛏️', 'MINERS ↓', RED], ['📉', 'ASX ↓', RED]] as [string, string, string][]).map(([ic, l, c], i) => <g key={l}><Tile x={720 + i * 240} y={330} t={T('f204') + 0.4 + i * 0.5} icon={ic} label={l} c={c} w={200} />{i < 3 && <Arrow x1={820 + i * 240} y1={330} x2={862 + i * 240} y2={330} t={T('f204') + 0.7 + i * 0.5} />}</g>)}
        <Big x={1060} y={580} t={W('f204', 'everything')} text="THE A.S.X. CHAIN" c={GOLD} size={80} /></g>}
    </g>} ov={{t201: {p: 'shrug', e: 'confused', fp: 'shrug', fe: 'laugh'}}} />; };

// ================= INTRO (studio, after the hook) =================
export const Intro: React.FC = () => { const {s} = useSec(); const agenda = s >= T('f206');
  const board = <>
    <Paint bg="radial-gradient(ellipse at 40% 40%, #0e3a22 0%, #03100a 75%)" />
    <div style={{position: 'absolute', left: 560, top: 50, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: `0 0 20px ${GOLD}, 0 0 50px ${G}`}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 880, top: 180, width: 900, height: 600, borderRadius: 20, background: '#041a0e', border: `10px solid ${GOLD}`}}>
      {!agenda && <svg width={880} height={580} style={{position: 'absolute'}}><text x={440} y={240} textAnchor="middle" fontSize={190}>🦘</text><text x={440} y={380} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={50} fill={GOLD}>TODAY: THE A.S.X.</text><text x={440} y={450} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill="#fff">piggy bank status: moth hotel 🦋</text></svg>}
      {agenda && <div style={{padding: '16px 40px', fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: '#fff', lineHeight: 1.4}}>{['🏛️ what the ASX actually IS', '🍕 why it’s mostly BANKS & ROCKS', '🪨 meet ROCKY (+ the A.I. chain)', '👑 the CROWN swap', '⏳ the 12-YEAR wait', '💸 the DIVIDEND secret', '🧾 FRANKING credits', '🦘 SUPER: $4.7 trillion', '🌏 the WORLD pizza', '👛 what it means for YOU'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f206') + 0.3 + i * 0.9, 0.3)}}>{x}</div>)}</div>}
    </div></>;
  return <Chapter from="f205" to="f207" bg={board} floor={['#062414', '#0e3e22']} ov={{f205: {fp: 'present', fe: 'happy'}, f206: {fp: 'point', fe: 'happy'}}}
    over={s > W('f205', 'Not financial') && s < T('f206') && <Tag x={70} y={300} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f205', 'Not financial') + 0.1} cps={24} color={RED} size={40} />} />; };

// ================= CH1 – what is the ASX =================
export const Ch1: React.FC = () => { const {s} = useSec(); const ph = s < T('t202') ? 0 : s < T('f208') ? 1 : s < T('f209') ? 2 : s < T('r201') ? 3 : s < T('f210') ? 4 : s < T('t203') ? 5 : 6;
  return <Chapter from="f207" to="f212" n={1} year="🏛️" title="WHAT IS THE A.S.X.?" color={BLUE} bg={<><Paint bg="linear-gradient(#7ac0ea 0%, #cfe8f6 65%, #f4efe0 100%)" /><Harbour /></>} floor={['#8a8a7a', '#aaa89a']}
    vis={<g>
      {ph === 0 && <g><Sign x={1060} y={150} text="ASX = Australian Securities Exchange · Sydney" w={860} size={34} t={T('f207') + 0.6} />
        {s > W('f207', 'tiny pieces') && <g transform={`translate(1060 430) scale(${pop(s, W('f207', 'tiny pieces'))})`} stroke={INK} strokeWidth={6}>{Array.from({length: 6}, (_, i) => { const p = prog(s, W('f207', 'shares'), 0.6); return <g key={i} transform={`translate(${(i % 3 - 1) * (130 + 40 * p)} ${(Math.floor(i / 3) - 0.5) * (130 + 40 * p)})`}><rect x={-60} y={-60} width={120} height={120} rx={10} fill={['#ffcf3a', '#47d7ff', '#ff7ad9', '#2fd07a', '#ff9a3a', '#9b6bff'][i]} /><text y={16} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill={INK} stroke="none">1</text></g>; })}</g>}
        {s > W('f207', 'shares') && <Big x={1060} y={720} t={W('f207', 'shares')} text="1 PIECE = 1 SHARE" c={GOLD} size={60} />}</g>}
      {ph === 1 && <g>{['🥕', '🍎', '🏦', '⛏️', '🥬'].map((ic, i) => <g key={i} transform={`translate(${760 + i * 150} 380) scale(${pop(s, T('t202') + 0.3 + i * 0.2)})`}><path d="M-70,-90 L70,-90 L60,-130 L-60,-130Z" fill={['#e85a5a', '#fff', '#e85a5a', '#fff', '#e85a5a'][i]} stroke={INK} strokeWidth={5} /><rect x={-65} y={-90} width={130} height={150} rx={8} fill="#c89a62" stroke={INK} strokeWidth={5} /><text y={10} textAnchor="middle" fontSize={70}>{ic}</text></g>)}</g>}
      {ph === 2 && <g><g transform={`translate(1060 330) scale(${pop(s, T('f208') + 0.3)})`}><rect x={-380} y={-200} width={760} height={400} rx={20} fill="#0a1a10" stroke={INK} strokeWidth={8} /><text y={-120} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={GOLD}>A.S.X. 200</text>
        {Array.from({length: 200}, (_, i) => <circle key={i} cx={-340 + (i % 25) * 28} cy={-60 + Math.floor(i / 25) * 30} r={10} fill={i < Math.floor(200 * prog(s, W('f208', 'two hundred biggest'), 1.4)) ? G : '#1e3a26'} />)}</g>
        <Big x={1060} y={640} t={W('f208', 'two hundred biggest')} text="THE 200 BIGGEST COMPANIES" c="#fff" size={56} /></g>}
      {ph === 3 && <g><Counter x={1060} y={300} t={T('f209') + 0.6} d={1.6} a={0} b={9162} size={180} c={G} fmt={(v) => Math.round(v).toLocaleString('en-US')} sub="ASX 200 · FRI DEC 4, 2026" />
        {s > W('f209', 'one and a half') && <Sign x={1060} y={560} text="≈ 1.5% below its 1-year high (9,297)" w={720} size={36} c="#eaffea" t={W('f209', 'one and a half')} />}</g>}
      {ph === 4 && <g transform={`translate(1060 360) scale(${pop(s, T('r201') + 0.2)})`} stroke={INK} strokeWidth={8}><rect x={-330} y={-200} width={660} height={400} rx={10} fill="#1e3a2a" /><rect x={-330} y={-200} width={660} height={400} rx={10} fill="none" stroke="#8a5a2a" strokeWidth={16} />
        <text y={-60} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={64} fill="#fff" stroke="none">BHP ↑ 2¢</text><text y={40} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={64} fill="#fff" stroke="none">CBA ↓ 1¢</text><text y={130} textAnchor="middle" fontSize={60} stroke="none">✍️</text></g>}
      {ph === 5 && <g><text x={1060} y={160} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">AFTER THE SCARY WEEK…</text>
        {Array.from({length: 7}, (_, i) => { const h = 80 + i * 26; return <g key={i} transform={`translate(${740 + i * 92} 600)`} opacity={prog(s, W('f210', 'Seven') + i * 0.25, 0.25)}><rect x={-32} y={-h} width={64} height={h} rx={8} fill={G} stroke={INK} strokeWidth={5} /><text y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={INK}>D{i + 1}</text></g>; })}
        {s > W('f210', 'Seven') && <Big x={1060} y={260} t={W('f210', 'Seven') + 1.8} text="7 GREEN DAYS IN A ROW" c={G} size={64} />}</g>}
      {ph === 6 && <g><g transform="translate(1060 380)" stroke={INK} strokeWidth={8}><rect x={-130} y={-220} width={260} height={400} rx={8} fill="#5a3a22" /><rect x={-110} y={-200} width={220} height={380} fill="#2a1a10" /><text y={-240} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill={RED} stroke="none">EXIT 🏃</text></g>
        <Stamp x={1060} y={640} t={T('f211') + 0.6} text="SOLD AT THE BOTTOM" size={56} /></g>}
    </g>} ov={{t202: {p: 'present', e: 'happy'}, r201: {p: 'point', e: 'smirk'}, t203: {p: 'headGrab', e: 'worried'}}} />; };

// ================= CH2 – banks & rocks pizza =================
const ASX_PIE: [number, string, string][] = [[33, GOLD, 'BANKS & MONEY 33%'], [25, RUST, 'MINING 25%'], [42, '#6a7a8a', 'EVERYTHING ELSE']];
export const Ch2: React.FC = () => { const {s} = useSec(); const ph = s < T('f213') ? 0 : s < T('f214') ? 1 : s < T('r202') ? 2 : s < T('f215') ? 3 : s < T('f216') ? 4 : 5;
  const pizzeria = <><Paint bg="linear-gradient(#5a2a1a 0%, #2a120a 100%)" />{svg(<g opacity={0.5}>{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 170 - 60} y={0} width={85} height={520} fill={i % 2 ? '#c83a3a' : '#f4efe0'} />)}<rect x={-100} y={500} width={2200} height={40} fill="#3a1a0a" /></g>)}</>;
  return <Chapter from="f212" to="f217" n={2} year="🍕" title="MOSTLY BANKS & ROCKS" color={GOLD} bg={pizzeria} floor={['#3a1a0a', '#5a2a14']}
    vis={<g>
      {ph === 0 && <Pizza x={1060} y={400} r={240} t={T('f212') + 1} slices={[[100, '#f2c25a', '']]} />}
      {ph === 1 && <g><Pizza x={1060} y={400} r={250} t={T('f213') + 0.3} slices={ASX_PIE} hi={s > T('t204') ? -1 : (s > W('f213', 'materials') ? 1 : 0)} size={34} />{s > T('t204') && <Big x={1060} y={730} t={T('t204') + 0.3} text="≈ 58% BANKS + ROCKS" c={GOLD} size={70} />}</g>}
      {(ph === 2 || ph === 3) && <g><Pizza x={1060} y={400} r={250} t={T('f214')} slices={[[10, '#ff3b30', 'CBA ≈10%'], [23, GOLD, 'OTHER MONEY'], [25, RUST, 'MINING'], [42, '#6a7a8a', '']]} hi={0} size={30} />
        {ph === 3 && <g transform={`translate(0 ${-30 + 30 * pop(s, T('r202') + 0.4)})`}><path d="M1060,40 Q900,40 880,150 L1240,150 Q1220,40 1060,40Z" fill={GOLD} stroke={INK} strokeWidth={6} /><rect x={840} y={140} width={440} height={30} rx={12} fill="#e0a020" stroke={INK} strokeWidth={6} /></g>}</g>}
      {ph === 4 && <g><Pizza x={820} y={400} r={180} t={T('f215') + 0.2} slices={ASX_PIE.map(([v, c]) => [v, c, ''] as [number, string, string])} size={26} /><text x={820} y={680} textAnchor="middle" fontFamily="Anton, Impact" fontSize={50} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">🇦🇺 BANKS + MINES</text>
        <Pizza x={1320} y={400} r={180} t={W('f215', 'America')} slices={[[33, BLUE, 'TECH'], [13, PINK, ''], [11, G, ''], [43, '#6a7a8a', '']]} size={34} /><text x={1320} y={680} textAnchor="middle" fontFamily="Anton, Impact" fontSize={50} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">🇺🇸 TECH 💻</text></g>}
      {ph === 5 && <g>{([['🏦', 'INTEREST RATES', 'drive the BANKS', GOLD], ['🇨🇳', 'CHINA', 'drives the MINERS', RUST]] as [string, string, string, string][]).map(([ic, l, sub, c], i) => <g key={l} transform={`translate(${830 + i * 470} 380) scale(${pop(s, W('f216', i ? 'China' : 'Interest'))})`}><circle r={150} fill="rgba(8,10,16,0.9)" stroke={c} strokeWidth={8} /><text y={-20} textAnchor="middle" fontSize={110}>{ic}</text><text y={210} textAnchor="middle" fontFamily="Anton, Impact" fontSize={52} fill={c} stroke={INK} strokeWidth={5} paintOrder="stroke">{l}</text><text y={260} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{sub}</text></g>)}</g>}
    </g>} ov={{t204: {p: 'headGrab', e: 'shock'}, r202: {p: 'present', e: 'smirk'}}} />; };

// ================= CH3 – Rocky & the chain =================
const Sea: React.FC = () => <>{svg(<g><rect x={-300} y={520} width={2600} height={400} fill="#1e6a9a" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M${-200 + i * 140},${560 + (i % 3) * 40} q35,-14 70,0`} fill="none" stroke="#8ad0f0" strokeWidth={4} opacity={0.6} />)}</g>)}</>;
export const Ch3: React.FC = () => { const {s} = useSec(); const ph = s < T('f218') ? 0 : s < T('f219') ? 1 : s < T('f220') ? 2 : s < T('f221') ? 3 : 4;
  return <Chapter from="f217" to="f223" n={3} year="🪨" title="MEET ROCKY (+ THE A.I. CHAIN)" color={RUST} bg={<><Paint bg="linear-gradient(#f0a060 0%, #f8d8a0 60%, #e8c890 100%)" /><Sea /></>} floor={['#8a5a3a', '#aa7a5a']}
    vis={<g>
      {ph === 0 && <g><Sign x={1060} y={200} text="IRON ORE → STEEL 🏗️" w={520} size={44} c="#fffdf4" t={T('k201') + 0.5} />{s > W('k201', 'Western Australia') && <Sign x={1060} y={320} text="dug up in Western Australia" w={560} size={34} c="#ffe8d8" t={W('k201', 'Western Australia')} />}
        {s > W('k201', 'skyscraper') && <g transform={`translate(1060 560) scale(${pop(s, W('k201', 'skyscraper'))})`} stroke={INK} strokeWidth={6}><rect x={-60} y={-260} width={120} height={260} fill="#8a9aaa" />{Array.from({length: 8}, (_, i) => <rect key={i} x={-40 + (i % 2) * 46} y={-240 + Math.floor(i / 2) * 60} width={34} height={36} fill="#cfe8f6" strokeWidth={3} />)}</g>}</g>}
      {ph === 1 && <g><g transform="translate(700 470)"><path d="M-120,0 Q-100,-80 0,-90 Q110,-80 130,0Z" fill="#d8843a" stroke={INK} strokeWidth={6} /><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={36} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">W. AUSTRALIA ⛏️</text></g>
        <g transform="translate(1440 470)"><path d="M-120,0 Q-100,-80 0,-90 Q110,-80 130,0Z" fill="#c84a4a" stroke={INK} strokeWidth={6} /><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={36} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">CHINA 🏗️</text></g>
        <Ship x={interpolate(prog(s, T('f218') + 0.5, 5, Easing.inOut(Easing.sin)), [0, 1], [820, 1300])} y={520} s={0.42} label="ORE" />
        {s > W('f218', 'make a lot') && <Big x={1060} y={260} t={W('f218', 'make a lot')} text="CHINA BUILDS → MINERS EARN" c={GOLD} size={58} />}</g>}
      {ph === 2 && <g><Ship x={1060} y={520 + Math.sin(s * 1.5) * 6} s={0.5} label="ORE" /><Big x={1060} y={250} t={T('f219') + 0.4} text="NOVEMBER: DIFFERENT" c={RED} size={70} />{s > W('f219', 'copper') && <Big x={1060} y={380} t={W('f219', 'copper')} text="🟠 COPPER" c={ORANGE} size={80} />}</g>}
      {ph === 3 && <g><Panel x={620} y={120} w={880} h={420} c={ORANGE} title="COPPER = AN 'A.I. METAL'"><g transform="translate(40 80)">{([['🏢', 'DATA CENTERS', 'data centers'], ['⚡', 'POWER LINES', 'power lines'], ['🔌', 'WIRING', 'wiring']] as [string, string, string][]).map(([ic, l, w], i) => <g key={l} opacity={prog(s, W('f220', w), 0.3)} transform={`translate(${120 + i * 270} 70)`}><text textAnchor="middle" fontSize={80}>{ic}</text><text y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">{l}</text></g>)}
          <LineC x={60} y={170} w={680} h={130} pts={[[0, 100], [0.3, 98], [0.55, 96], [0.75, 92], [1, 90]]} min={88} max={101} t={W('f220', 'wobbled')} d={1.8} c={RED} />{s > W('f220', 'ten percent') && <text x={760} y={300} textAnchor="end" fontFamily="Anton, Impact" fontSize={56} fill={RED} stroke={INK} strokeWidth={5} paintOrder="stroke">≈ −10%</text>}</g></Panel>
        {s > W('f220', 'seven month') && <Sign x={1060} y={620} text="lowest in 7 months" w={440} size={36} c="#fffdf4" t={W('f220', 'seven month')} />}</g>}
      {ph === 4 && <g>{([['🤖😰', 'A.I. NERVES 🇺🇸', BLUE, 'Nervous'], ['🟠↓', 'COPPER DROPS', ORANGE, 'Copper drops'], ['⛏️↓', 'MINERS DROP', RUST, 'Mining stocks'], ['📉', 'WORST WEEK 🇦🇺', RED, 'worst week']] as [string, string, string, string][]).map(([ic, l, c, w], i) => <g key={l}><Tile x={720 + i * 240} y={300} t={W('f221', w)} icon={ic} label={l} c={c} w={210} />{i < 3 && <Arrow x1={825 + i * 240} y1={300} x2={858 + i * 240} y2={300} t={W('f221', w) + 0.3} />}</g>)}
        {s > T('t205') && <text x={1060} y={560} textAnchor="middle" fontSize={110}>🐈💨 → 📱🪫</text>}
        {s > T('f222') && <Big x={1060} y={680} t={T('f222') + 1} text="CONNECTED TO THE WHOLE PLANET 🌏" c={GOLD} size={50} />}</g>}
    </g>} ov={{t205: {p: 'shrug', e: 'laugh'}, f217: {fp: 'present', fe: 'happy'}, k202: {fp: 'shrug', fe: 'laugh'}, k203: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH4 – the crown swap =================
export const Ch4: React.FC = () => { const {s} = useSec(); const ph = s < T('f224') ? 0 : s < T('f225') ? 1 : s < T('f226') ? 2 : s < T('f227') ? 3 : 4;
  const swap = prog(s, W('f225', 'walked'), 1, Easing.inOut(Easing.cubic)); const bhpH = ph === 0 ? 300 : interpolate(prog(s, T('f224') + 0.5, 1.2), [0, 1], [300, 262]) + (ph >= 3 ? 14 * prog(s, T('f226') + 0.3, 1) : 0);
  const throne = <><Paint bg="linear-gradient(#3a1a5a 0%, #12081e 100%)" />{svg(<g>{Array.from({length: 7}, (_, i) => <path key={i} d={`M${240 + i * 260},0 L${200 + i * 260},620 L${280 + i * 260},620Z`} fill="#fff6c8" opacity={0.06} />)}<rect x={0} y={600} width={1920} height={30} fill="#8a1a3a" opacity={0.5} /></g>)}</>;
  return <Chapter from="f223" to="f228" n={4} year="👑" title="THE CROWN SWAP" color={PURPLE} bg={throne} floor={['#2a1a3a', '#4a2a5a']}
    vis={<g>
      {[['BHP', 860, bhpH, RUST, '⛏️'], ['CBA', 1260, ph < 2 ? 280 : 287 / 266 * 262, GOLD, '🏦']].map(([l, x, h, c, ic]) => <g key={l as string} transform={`translate(${x} 700)`}><rect x={-120} y={-(h as number)} width={240} height={h as number} rx={12} fill={c as string} stroke={INK} strokeWidth={7} /><text y={-(h as number) + 80} textAnchor="middle" fontSize={70}>{ic}</text><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{l}</text></g>)}
      <Crown x={interpolate(swap, [0, 1], [860, 1260])} y={700 - interpolate(swap, [0, 1], [300, 287 / 266 * 262]) - 70 - Math.sin(swap * Math.PI) * 140} s={1.1} r={swap * 360} />
      {ph === 1 && <g><Counter x={600} y={300} t={T('f224') + 0.3} d={1.4} a={0} b={-12.7} size={100} c={RED} fmt={(v) => v.toFixed(1) + '%'} sub="BHP · 1 WEEK" /><Sign x={600} y={460} text="$51.40 · 7-month low" w={420} size={34} c="#fffdf4" t={W('f224', 'fifty one')} /></g>}
      {ph === 2 && <g><Big x={860} y={240} t={W('f225', 'two hundred sixty six')} text="≈ $266B" c={RUST} size={66} /><Big x={1260} y={220} t={W('f225', 'two hundred eighty')} text="≈ $287B" c={GOLD} size={66} /></g>}
      {ph === 3 && <g><Big x={600} y={300} t={T('f226') + 0.8} text="$53.99" c={G} size={110} sub="≈ +5% from the bottom" /></g>}
      {ph === 4 && <g transform={`translate(600 320) scale(${pop(s, T('f227') + 0.5)})`} stroke={INK} strokeWidth={7}><rect x={-200} y={-140} width={400} height={300} rx={16} fill="#fffdf4" /><text y={-60} textAnchor="middle" fontSize={90} stroke="none">📸</text><text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill={INK} stroke="none">RANKING =</text><text y={100} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill={RED} stroke="none">A SNAPSHOT</text></g>}
    </g>} ov={{r203: {p: 'point', e: 'smirk'}, t206: {p: 'headGrab', e: 'worried'}}} />; };

// ================= CH5 – the 12-year wait =================
const PRICE: [number, number][] = [[0, 6850], [0.11, 3150], [0.2, 4600], [0.3, 4100], [0.45, 5300], [0.55, 5600], [0.65, 5000], [0.82, 6100], [0.9, 5700], [1, 6850]];
export const Ch5: React.FC = () => { const {s} = useSec(); const ph = s < T('f229') ? 0 : s < T('f230') ? 1 : s < T('t207') ? 2 : s < T('f231') ? 3 : s < T('t208') ? 4 : s < T('f232') ? 5 : 6;
  const sepia = <><Paint bg="linear-gradient(#6a5a3a 0%, #2a2214 100%)" />{svg(<g opacity={0.25}>{Array.from({length: 30}, (_, i) => <line key={i} x1={(i * 71) % 1920} y1={0} x2={(i * 71) % 1920 + 20} y2={1080} stroke="#fff" strokeWidth={2} />)}</g>)}</>;
  const chart = ph >= 1 && <g><rect x={600} y={110} width={940} height={520} rx={18} fill="rgba(10,8,4,0.85)" stroke={GOLD} strokeWidth={5} /><text x={630} y={160} fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff">ASX 200 · PRICE ONLY</text>
    <line x1={640} y1={220} x2={1500} y2={220} stroke={GOLD} strokeWidth={3} strokeDasharray="12 10" opacity={0.7} />
    <LineC x={640} y={220} w={860} h={360} pts={ph >= 4 ? PRICE : ph >= 2 ? PRICE.slice(0, 2) : PRICE.slice(0, 1).concat([[0.02, 6850]])} min={3000} max={6850} t={ph >= 4 ? T('f231') : ph >= 2 ? T('f230') + 0.6 : T('f229') + 0.6} d={ph >= 4 ? 3 : 1.2} c={GOLD} />
    <text x={640} y={610} fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">NOV 2007</text>{ph >= 4 && <text x={1500} y={610} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">JUL 2019</text>}</g>;
  return <Chapter from="f228" to="f233" n={5} year="⏳" title="THE 12-YEAR WAIT" color={ORANGE} bg={sepia} floor={['#3a2a1a', '#5a4428']}
    vis={<g>{chart}
      {ph === 0 && <text x={1060} y={420} textAnchor="middle" fontSize={200}>🍿</text>}
      {ph === 1 && <Big x={1070} y={330} t={W('f229', 'six thousand')} text="≈ 6,850 🎉" c={GOLD} size={100} sub="RECORD · NOV 2007" />}
      {(ph === 2 || ph === 3) && <g><Big x={760} y={560} t={W('f230', 'fifty four')} text="−54%" c={RED} size={110} sub="by FEB 2009" /></g>}
      {ph >= 4 && <Counter x={1070} y={420} t={T('f231') + 2.5} d={1.2} a={0} b={11.7} size={130} c={ORANGE} fmt={(v) => '≈ ' + v.toFixed(1) + ' YEARS'} />}
      {ph === 5 && <Big x={1070} y={560} t={T('t208') + 0.6} text="TYLER: 26 + MORTGAGE + BACK PAIN" c="#fff" size={44} />}
      {ph === 6 && <Stamp x={1070} y={560} t={W('f232', 'not the whole')} text="NOT THE WHOLE STORY" c={G} size={52} />}
    </g>} ov={{t207: {p: 'shrug', e: 'focused'}, t208: {p: 'headGrab', e: 'shock'}, r204: {p: 'present', e: 'smirk'}, k204: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH6 – dividends =================
const TOTAL: [number, number][] = [[0, 6850], [0.11, 3500], [0.2, 5600], [0.3, 5900], [0.45, 7400], [0.55, 8400], [0.65, 8300], [0.82, 10600], [0.9, 10800], [1, 12400]];
export const Ch6: React.FC = () => { const {s} = useSec(); const ph = s < T('f234') ? 0 : s < T('f235') ? 1 : s < T('t209') ? 2 : s < T('r205') ? 3 : s < T('f237') ? 4 : 5;
  const garden = <><Paint bg="linear-gradient(#a8e0b0 0%, #e8f6d8 70%, #f6efd8 100%)" />{svg(<g opacity={0.5}>{Array.from({length: 14}, (_, i) => <g key={i} transform={`translate(${i * 150 - 40} 640)`}><rect x={-6} y={-90} width={12} height={90} fill="#5a8a3a" /><circle cy={-100} r={30} fill="#7ac85a" /></g>)}</g>)}</>;
  const coins = (t: number) => Array.from({length: 14}, (_, i) => { const tt = s - t - i * 0.18; if (tt < 0) return null; const y = Math.min(560, 80 + tt * 600); return <g key={i} transform={`translate(${700 + (i * 137) % 760} ${y})`}><circle r={24} fill={GOLD} stroke={INK} strokeWidth={4} /><text y={9} textAnchor="middle" fontFamily="Anton, Impact" fontSize={26} fill={INK}>$</text></g>; });
  return <Chapter from="f233" to="f238" n={6} year="💸" title="THE DIVIDEND SECRET" color={G} bg={garden} floor={['#6a8a4a', '#8aaa5a']}
    vis={<g>
      {ph === 0 && <g>{coins(T('f233') + 1.2)}<Big x={1060} y={250} t={W('f233', 'slice of the profit')} text="PROFIT → YOUR POCKET" c={G} size={70} />{s > W('f233', 'twice') && <Sign x={1060} y={680} text="usually twice a year" w={420} size={36} t={W('f233', 'twice')} />}</g>}
      {ph === 1 && <g><Counter x={1060} y={320} t={W('f234', 'Over four')} d={1} a={0} b={4} size={170} c={G} fmt={(v) => v.toFixed(1) + '%+'} sub="DIVIDEND YIELD / YEAR (common)" /><Sign x={1060} y={560} text="🏦 banks + ⛏️ miners = famous payers" w={700} size={36} t={W('f234', 'Banks')} /></g>}
      {ph >= 2 && ph <= 3 && <g><rect x={600} y={110} width={940} height={520} rx={18} fill="rgba(10,14,8,0.88)" stroke={G} strokeWidth={5} /><line x1={640} y1={230} x2={1500} y2={230} stroke="#fff" strokeWidth={3} strokeDasharray="12 10" opacity={0.6} /><text x={1500} y={220} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff">2007 HIGH</text>
        <LineC x={640} y={160} w={860} h={420} pts={PRICE} min={3000} max={12400} t={T('f235') + 0.2} d={0.01} c={GOLD} w2={6} dot={false} /><LineC x={640} y={160} w={860} h={420} pts={TOTAL} min={3000} max={12400} t={T('f235') + 0.6} d={3} c={G} />
        <text x={640} y={610} fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={GOLD}>— PRICE ONLY (2019)</text><text x={1000} y={610} fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={G}>— WITH DIVIDENDS (≈ 2013)</text>
        {s > W('f235', 'About six') && <Big x={940} y={330} t={W('f235', 'About six')} text="≈ 6 YEARS" c={G} size={80} />}{ph === 3 && <Stamp x={1300} y={420} t={T('f236') + 0.5} text="WAY LESS SAD" c={G} size={44} />}</g>}
      {s >= T('r205') && s < T('f237') && <g>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const gen = i === 0 ? 0 : i < 3 ? 1 : 2; return <g key={i} transform={`translate(${gen === 0 ? 1060 : gen === 1 ? 860 + (i - 1) * 400 : 760 + (i - 3) * 200} ${200 + gen * 160}) scale(${pop(s, T('r205') + 0.6 + i * 0.35) * (1 - gen * 0.2)})`}><circle r={48} fill={GOLD} stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill={INK}>$</text></g>; })}{s > T('t210') && <Big x={1060} y={720} t={T('t210')} text="GRANDMA'S SHARE FARM 🚜" c={GOLD} size={56} />}</g>}
      {ph === 5 && <Big x={1060} y={360} t={T('f237') + 1.5} text="DID YOU COUNT THE DIVIDENDS?" c={G} size={62} />}
    </g>} ov={{t209: {p: 'shrug', e: 'focused'}, r205: {p: 'present', e: 'happy'}, t210: {p: 'armsUp', e: 'laugh'}}} />; };

// ================= CH7 – franking credits =================
export const Ch7: React.FC = () => { const {s} = useSec(); const ph = s < T('t211') ? 0 : s < T('f239') ? 1 : s < T('f240') ? 2 : s < T('f241') ? 3 : s < T('r206') ? 4 : s < T('f242') ? 5 : s < T('f243') ? 6 : 7;
  const office = <><Paint bg="linear-gradient(#e8e2d0 0%, #cfc6ae 100%)" />{svg(<g opacity={0.45}>{Array.from({length: 6}, (_, i) => <rect key={i} x={150 + i * 300} y={120} width={200} height={300} rx={6} fill="#b8ae94" stroke="#8a8068" strokeWidth={5} />)}</g>)}</>;
  const split = ph >= 3 ? prog(s, T('f240') + 0.6, 0.8) : 0;
  return <Chapter from="f238" to="f244" n={7} year="🧾" title="FRANKING CREDITS" color={TEAL} bg={office} floor={['#8a7a5a', '#aa9a7a']}
    vis={<g>
      {ph === 0 && <Big x={1060} y={380} t={T('f238') + 0.4} text="🇦🇺 SECRET WEAPON" c={TEAL} size={100} />}
      {ph === 1 && <g><text x={1060} y={420} textAnchor="middle" fontSize={200}>🧔‍♂️❓</text><Sign x={1060} y={560} text="(not a guy named Frank)" w={460} size={36} t={T('t211') + 1} /></g>}
      {ph >= 2 && ph <= 5 && <g><g transform={`translate(1060 260) scale(${pop(s, T('f239') + 0.4)})`}><rect x={-300 - split * 40} y={-60} width={180 * (1 + 0) + 120} height={120} rx={14} fill={RED} stroke={INK} strokeWidth={6} transform={`translate(${-split * 60} 0)`} /><rect x={0 + split * 40} y={-60} width={300} height={120} rx={14} fill={G} stroke={INK} strokeWidth={6} />
          <text x={-150 - split * 100} y={18} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{ph >= 3 ? '$30 TAX' : '$100'}</text><text x={150 + split * 40} y={18} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{ph >= 3 ? '$70 → YOU' : 'PROFIT'}</text></g>
        {ph === 2 && <Sign x={1060} y={480} text="company tax: usually 30%" w={540} size={38} t={W('f239', 'thirty')} />}
        {ph >= 3 && <g><text x={760} y={460} textAnchor="middle" fontSize={90}>🏛️</text><text x={760} y={530} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill={INK}>TAX OFFICE</text></g>}
        {ph >= 4 && <g transform={`translate(1290 500) rotate(${-6 + Math.sin(s * 2) * 2}) scale(${pop(s, W('f241', 'little note'))})`} stroke={INK} strokeWidth={6}><rect x={-200} y={-90} width={400} height={180} fill="#fff6a8" /><circle cx={0} cy={-90} r={12} fill={RED} /><text y={-20} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={34} fill={INK} stroke="none">tax already paid ✓</text><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={TEAL} stroke="none">FRANKING CREDIT $30</text></g>}
        {ph === 5 && <Stamp x={1060} y={720} t={T('r206') + 0.4} text="NO DOUBLE TAX" c={TEAL} size={50} />}</g>}
      {ph === 6 && <g transform={`translate(1060 360) scale(${pop(s, T('f242') + 0.3)})`} stroke={INK} strokeWidth={6}><rect x={-260} y={-230} width={520} height={460} rx={10} fill="#fff" /><text y={-170} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={INK} stroke="none">TAX RETURN</text>
        {['dividend: $70', 'franking credit: $30', 'tax already paid ✓'].map((l, i) => <text key={l} x={-220} y={-90 + i * 70} fontFamily={S.hand} fontWeight={700} fontSize={34} fill={INK} stroke="none" opacity={prog(s, T('f242') + 1 + i * 0.6, 0.3)}>{l}</text>)}
        {s > W('f242', 'refund') && <text y={170} textAnchor="middle" fontFamily="Anton, Impact" fontSize={50} fill={G} stroke="none">low tax rate → REFUND 💵</text>}</g>}
      {ph === 7 && <g><Counter x={1060} y={320} t={W('f243', 'two percent')} d={0.8} a={0} b={2} size={170} c={TEAL} fmt={(v) => '+≈' + v.toFixed(0) + '% / YR'} sub="some analysts' estimate" />{s > T('k205') && <Big x={1060} y={580} t={T('k205') + 1} text="🪨❓🧾" c="#fff" size={90} />}</g>}
    </g>} ov={{t211: {p: 'shrug', e: 'confused'}, r206: {p: 'point', e: 'smirk'}, k205: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH8 – super =================
export const Ch8: React.FC = () => { const {s} = useSec(); const ph = s < T('f245') ? 0 : s < T('t212') ? 1 : s < T('f246') ? 2 : s < T('f247') ? 3 : s < T('t213') ? 4 : s < T('s201') ? 5 : 6;
  const beach = <><Paint bg="linear-gradient(#5ac0f0 0%, #bfe8f8 55%, #f6e0a8 56%, #f0d090 100%)" />{svg(<g><circle cx={1640} cy={140} r={70} fill="#fff6b0" opacity={0.9} />{[300, 1500].map((x) => <g key={x} transform={`translate(${x} 600)`}><rect x={-6} y={-200} width={12} height={200} fill="#8a5a3a" /><path d="M0,-200 Q-120,-180 -150,-120 M0,-200 Q120,-190 160,-130 M0,-200 Q-40,-270 -100,-260 M0,-200 Q60,-270 110,-250" stroke="#3a8a3a" strokeWidth={16} fill="none" /></g>)}</g>)}</>;
  return <Chapter from="f244" to="f249" n={8} year="🦘" title="SUPER: $4.7 TRILLION" color={BLUE} bg={beach} floor={['#d8b070', '#e8c890']}
    vis={<g>
      {ph === 0 && <Big x={1060} y={380} t={T('f244') + 0.8} text="SUPERANNUATION = 'SUPER'" c={BLUE} size={70} sub="Australia's retirement savings" />}
      {ph === 1 && <g><g transform={`translate(800 330) scale(${pop(s, W('f245', 'seventy'))})`} stroke={INK} strokeWidth={6}><rect x={-190} y={-90} width={380} height={180} rx={12} fill="#eaffea" /><text y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK} stroke="none">PAYCHECK / YEAR</text><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={INK} stroke="none">$70,000</text></g>
        <Arrow x1={1000} y1={330} x2={1160} y2={330} t={W('f245', 'eight thousand')} c={GOLD} /><text x={1080} y={300} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={GOLD} stroke={INK} strokeWidth={4} paintOrder="stroke" opacity={prog(s, W('f245', 'twelve'), 0.3)}>12%</text>
        {s > W('f245', 'eight thousand') && <g transform={`translate(1320 360) scale(${pop(s, W('f245', 'eight thousand'))})`} stroke={INK} strokeWidth={6}><rect x={-120} y={-130} width={240} height={250} rx={30} fill="rgba(200,240,255,0.7)" /><rect x={-130} y={-160} width={260} height={40} rx={10} fill={BLUE} /><text y={30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill={INK} stroke="none">$8,400</text><text y={90} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={INK} stroke="none">SUPER JAR</text></g>}
        {s > W('f245', 'Automatically') && <Sign x={1060} y={620} text="automatically · every year" w={480} size={34} t={W('f245', 'Automatically')} />}</g>}
      {ph === 2 && <g><text x={1060} y={400} textAnchor="middle" fontSize={180}>🔒👵</text></g>}
      {ph === 3 && <g><Counter x={1060} y={300} t={W('f246', 'four point seven')} d={1.4} a={0} b={4.7} size={180} c={BLUE} fmt={(v) => '$' + v.toFixed(1) + ' TRILLION'} sub="Australia's super funds · Sept 2026" />{s > W('f246', 'one hundred seventy') && <Sign x={1060} y={560} text="≈ $170,000 for every person in Australia" w={760} size={36} t={W('f246', 'one hundred seventy')} />}</g>}
      {ph === 4 && <g><g transform={`translate(1060 260) scale(${pop(s, T('f247') + 0.3)})`}><circle r={120} fill={BLUE} stroke={INK} strokeWidth={7} /><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">SUPER</text></g>
        <Arrow x1={980} y1={360} x2={830} y2={500} t={W('f247', 'Commonwealth')} c={GOLD} /><Arrow x1={1140} y1={360} x2={1290} y2={500} t={W('f247', 'B H P')} c={RUST} /><Tile x={800} y={580} t={W('f247', 'Commonwealth')} icon="🏦" label="CBA" c={GOLD} w={200} /><Tile x={1320} y={580} t={W('f247', 'B H P')} icon="⛏️" label="BHP" c={RUST} w={200} />
        {s > W('f247', "don't even") && <Big x={1060} y={130} t={W('f247', "don't even")} text="YOU MIGHT OWN THEM ALREADY" c="#fff" size={52} />}</g>}
      {ph === 5 && <g><text x={1060} y={380} textAnchor="middle" fontSize={160}>🤧</text><Big x={1060} y={560} t={W('f248', 'fifty year')} text="SUPER = A 50-YEAR GAME" c={BLUE} size={64} /></g>}
      {ph === 6 && <g>{s > T('r208') && <Stamp x={1000} y={260} t={T('r208') + 0.2} text="MINING ON CREDIT: NO" size={56} />}</g>}
    </g>} ov={{t212: {p: 'armsUp', e: 'laugh'}, r207: {p: 'present', e: 'happy'}, t213: {p: 'headGrab', e: 'worried'}, r208: {p: 'point', e: 'angry'}, s201: {fp: 'shrug', fe: 'shock'}}} />; };

// ================= CH9 – home bias / world pizza =================
export const Ch9: React.FC = () => { const {s} = useSec(); const ph = s < T('f250') ? 0 : s < T('f251') ? 1 : s < T('t214') ? 2 : s < T('f252') ? 3 : s < T('r209') ? 4 : 5;
  const space = <><Paint bg="radial-gradient(ellipse at 60% 40%, #1a2a5a 0%, #050818 75%)" />{svg(<g>{Array.from({length: 80}, (_, i) => <circle key={i} cx={(i * 197) % 1920} cy={(i * 89) % 640} r={(i % 3) + 1} fill="#fff" opacity={0.6} />)}</g>)}</>;
  return <Chapter from="f249" to="f253" n={9} year="🌏" title="THE WORLD PIZZA" color={TEAL} bg={space} floor={['#1a2240', '#2a3460']}
    vis={<g>
      {ph === 0 && <g><g transform={`translate(1060 380) scale(${pop(s, T('f249') + 0.4)})`}><path d="M-210,-40 Q-200,-160 -60,-170 Q40,-210 140,-140 Q230,-80 210,40 Q170,150 40,150 Q-60,190 -150,120 Q-230,60 -210,-40Z" fill="#e8a64a" stroke={INK} strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">BIG COUNTRY 🦘</text></g>{s > W('f249', 'small') && <Big x={1060} y={680} t={W('f249', 'small')} text="SMALL SHARE MARKET" c={TEAL} size={66} />}</g>}
      {ph >= 1 && ph <= 3 && <g><Pizza x={1060} y={380} r={250} t={T('f250') + 0.3} slices={[[2, GOLD, ''], [98, '#4a5a7a', 'THE WORLD']]} hi={0} size={44} />{s > W('f250', 'one and a half') && <g><Arrow x1={1240} y1={110} x2={1080} y2={130} t={W('f250', 'one and a half')} c={GOLD} /><Big x={1400} y={110} t={W('f250', 'one and a half')} text="🇦🇺 ≈ 1.5–2%" c={GOLD} size={56} /></g>}</g>}
      {(ph === 2 || ph === 3) && <g transform="translate(0 0)"><rect x={600} y={660} width={940} height={0} />{([['OWN AUSSIE SHARES', 58, GOLD], ['OWN INTERNATIONAL', 16, BLUE]] as [string, number, string][]).map(([l, v, c], i) => { const w = 560 * v / 58 * prog(s, T('f251') + 0.8 + i * 0.6, 0.8); return <g key={l} transform={`translate(640 ${680 + i * 90})`}><rect width={Math.max(4, w)} height={70} rx={10} fill={c} stroke={INK} strokeWidth={5} /><text x={12} y={48} fontFamily="Montserrat" fontWeight={900} fontSize={28} fill={INK}>{l}</text><text x={Math.max(4, w) + 14} y={50} fontFamily="Anton, Impact" fontSize={48} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{v}%</text></g>; })}</g>}
      {ph === 3 && <text x={1500} y={300} textAnchor="middle" fontSize={120}>🍽️🔁</text>}
      {ph === 4 && <g>{([['💻', 'BIG TECH', BLUE], ['🩺', 'HEALTH', PINK], ['👟', 'GLOBAL BRANDS', G]] as [string, string, string][]).map(([ic, l, c], i) => <Tile key={l} x={780 + i * 280} y={330} t={T('f252') + 1.5 + i * 0.5} icon={ic} label={l} c={c} />)}<Stamp x={1060} y={560} t={W('f252', 'You miss')} text="MISSING OUT" size={56} /></g>}
      {ph === 5 && <g>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${760 + i * 150} ${400 + (i % 2) * 40}) scale(${pop(s, T('r209') + 1 + i * 0.3)})`} stroke={INK} strokeWidth={5}><ellipse cy={-30} rx={26} ry={34} fill={[GOLD, '#fff6e6', BLUE, G, PINK][i]} /><path d="M-70,-10 L70,-10 L52,60 L-52,60Z" fill="#c8964a" /></g>)}<Big x={1060} y={620} t={W('r209', 'Eggs')} text="EGGS, MEET MORE BASKETS" c={GOLD} size={60} /></g>}
    </g>} ov={{t214: {p: 'shrug', e: 'focused'}, r209: {p: 'present', e: 'happy'}, k206: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH10 – five rules =================
const R5: [string, string, string, string][] = [['f254', '1', 'KNOW WHAT YOU OWN', 'banks + mining'], ['f255', '2', 'COUNT DIVIDENDS', 'reinvest them'], ['f256', '3', 'FRANKING = REAL $', 'understand it'], ['f257', '4', 'THINK GLOBAL', 'low-cost world fund'], ['f258', '5', "DON'T PANIC", 'patience = superpower']];
export const Ch10: React.FC = () => { const {s} = useSec();
  const cork = <>{svg(<g><rect x={560} y={70} width={1080} height={660} rx={16} fill="#c8955a" stroke="#6a4a2a" strokeWidth={14} />{Array.from({length: 60}, (_, i) => <circle key={i} cx={600 + (i * 97) % 1020} cy={110 + (i * 53) % 600} r={3} fill="#8a6a3a" opacity={0.5} />)}</g>)}</>;
  return <Chapter from="f253" to="f260" n={10} year="👛" title="5 RULES FOR YOUR WALLET" color={G} bg={<><Paint bg="linear-gradient(#2a4a3a 0%, #142a1e 100%)" />{cork}</>} floor={['#4a3a2a', '#6a5a40']}
    vis={<g>
      {s < T('f254') && <Big x={1100} y={400} t={T('f253') + 0.5} text="5 SIMPLE RULES" c="#fff" size={110} />}
      {R5.map(([id, n, h, sub], i) => s > T(id) && <g key={id} transform={`translate(${700 + (i % 3) * 300 + (i >= 3 ? 150 : 0)} ${i < 3 ? 250 : 560}) rotate(${[-4, 3, -2, 4, -3][i]}) scale(${0.82 * pop(s, T(id))})`} stroke={INK} strokeWidth={5}><rect x={-140} y={-150} width={280} height={290} fill={['#fff27a', '#9affc8', '#ffb8d8', '#b8e0ff', '#ffd8a8'][i]} /><circle cy={-140} r={14} fill={RED} />
        <text y={-50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={INK} stroke="none">{n}</text><text y={30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={h.length > 14 ? 30 : 36} fill={INK} stroke="none">{h}</text><text y={80} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={26} fill={INK} stroke="none">{sub}</text></g>)}
      {s > T('t215') && <Stamp x={1600} y={420} t={T('t215') + 0.3} text="6: NO ROCKS ON CREDIT" size={40} r={8} />}
      {s > T('f259') && <Stamp x={1600} y={520} t={T('f259') + 0.2} text="APPROVED ✓" c={G} size={44} r={-6} />}
    </g>} ov={{t215: {p: 'point', e: 'laugh'}, f259: {fp: 'present', fe: 'happy'}}} />; };

// ================= RECAP =================
const RC: [() => number, string][] = [[() => T('f260'), '1 · ASX = mostly banks + miners'], [() => T('f261'), '2 · Nov: A.I. scare → copper ↓ → miners ↓'], [() => W('f261', 'Commonwealth'), '   …and CBA took BHP’s crown'], [() => T('f262'), '3 · 2007 high: ≈12 yrs (price) · ≈6 (dividends)'], [() => T('f263'), '4 · Franking: no double tax'], [() => W('f263', 'super'), '5 · Super: 12% of pay → the market']];
export const Recap: React.FC = () => { const {s} = useSec();
  return <Chapter from="f260" to="t216" year="✅" title="QUICK RECAP" n={11} color={G} bg={<><Paint bg="linear-gradient(#5a3a22 0%, #3a2414 100%)" />{svg(<rect x={600} y={90} width={1000} height={640} rx={10} fill="#1e3a2a" stroke="#8a5a2a" strokeWidth={18} />)}</>} floor={['#3a2414', '#5a3a22']}
    vis={<g transform="translate(650 190)">{RC.map(([tf, l], i) => { const t = tf(); return s > t - 0.1 && <text key={l} x={0} y={i * 92} opacity={prog(s, t - 0.1, 0.4)} fontFamily={S.hand} fontWeight={700} fontSize={38} fill={i === 2 ? '#cfe8d0' : '#fff'}>{l}</text>; })}</g>} />; };

// ================= OUTRO =================
export const Outro: React.FC = () => { const {s} = useSec();
  const sunset = <><Paint bg="linear-gradient(#ff8a4a 0%, #ffc070 45%, #8a4a6a 100%)" /><Harbour tone={0.75} /></>;
  return <Chapter from="t216" bg={sunset} floor={['#5a3a3a', '#7a4a4a']}
    vis={<g>
      {s < T('r210') && <g>{(['☑ check my super', '☑ reinvest dividends', '☑ learn "franking"'] as string[]).map((l, i) => <text key={l} x={760} y={200 + i * 90} fontFamily={S.hand} fontWeight={700} fontSize={48} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={prog(s, T('t216') + 1 + i * 1.3, 0.3)}>{l}</text>)}</g>}
      {s >= T('r210') && s < T('k207') && <g transform={`translate(1060 360) scale(${pop(s, T('r210') + 0.3)})`} stroke={INK} strokeWidth={6}><rect x={-220} y={-160} width={440} height={320} rx={10} fill="#fff" />{Array.from({length: 5}, (_, i) => <line key={i} x1={-220} y1={-100 + i * 60} x2={220} y2={-100 + i * 60} strokeWidth={3} />)}<line x1={-60} y1={-160} x2={-60} y2={160} strokeWidth={3} /><text y={-180} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={INK} stroke="none">TYLER'S SPREADSHEET</text></g>}
      {s >= T('k207') && s < T('f264') && <Ship x={interpolate(s, [T('k207'), T('f264')], [1000, 1500])} y={560} s={0.5} label="HOOROO!" />}
      {s >= T('f264') && s < W('f264', 'Fully') + 1.5 && <g><rect x={980} y={460} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={1110} y={380} s={1.8} /><Sign x={1110} y={690} text="1 share · dividend: 1 crumb (fully franked)" w={720} size={30} t={W('f264', 'one share')} /></g>}
      {s > W('f265', 'If this') && <g transform={`translate(1080 330) scale(${pop(s, W('f265', 'If this'))})`}><rect x={-330} y={-60} width={660} height={110} rx={18} fill="#ff0033" stroke="#fff" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#fff">LIKE & SUBSCRIBE ▶</text></g>}
    </g>} ov={{t216: {p: 'armsUp', e: 'laugh'}, r210: {p: 'point', e: 'smirk'}, k207: {fp: 'present', fe: 'happy'}}} />; };
