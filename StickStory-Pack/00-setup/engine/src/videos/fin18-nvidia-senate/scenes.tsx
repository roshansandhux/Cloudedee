// fin18 scenes – "What Nvidia's CEO Just Told the Senate (And Why It Matters)" – each chapter a new painted location + its own animated graphic.
// Built on Chapter.tsx (auto speaker slot keeps every speaker on screen). Facts from live coverage Dec 3–4 2026 (see script.py SOURCES).
// The CEO is a neutral, NON-speaking caricature; claims are labelled ("he says", "under investigation"). Fictional characters carry the jokes.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, Depth, prog, S, useSec} from '../../styles/stickstory/core';
import {Tag} from '../../styles/stickstory/fx';
import {LineDraw} from '../ai-trillion-day/kit';
import {CEO} from '../fin10-nvidia-history/kit';
import {Dais, G, GOLD, INK, Moth, RED, SEN, Server, Sign, T, W, Who, Witness} from './kit';
import {Chapter, Paint} from './Chapter';

const BLUE = '#47d7ff', PINK = '#ff7ad9', PURPLE = '#9b6bff', TEAL = '#2fd0b0', ORANGE = '#ff9a3a';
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

/** the seated CEO caricature at the witness table (non-speaking) */
const CeoAtTable: React.FC<{x: number; y: number; R?: number; poses: {t: number; p: string}[]; exprs: {t: number; e: any}[]; w?: number}> = ({x, y, R = 80, poses, exprs, w = 520}) => <g>
  <Who id={`ceo-${x}-${y}`} x={x} y={y - 75} R={R} L={CEO} poses={poses} exprs={exprs} clipY={y + 10} /><Witness x={x} y={y} w={w} /></g>;
/** row of background senators behind the dais */
const Senators: React.FC<{y: number; n?: number; x0?: number; dx?: number; R?: number}> = ({y, n = 9, x0 = -80, dx = 260, R = 46}) => <g>{Array.from({length: n}, (_, i) =>
  <Who key={i} id={`sen${i}-${y}`} x={x0 + i * dx} y={y} R={R} L={SEN(i)} poses={[{t: 0, p: i % 3 ? 'deskRest' : 'idle'}]} exprs={[{t: 0, e: (['focused', 'worried', 'neutral', 'smirk'] as any)[i % 4]}]} />)}</g>;
const HearingRoom: React.FC<{warm?: boolean}> = ({warm}) => <>
  <Paint bg={warm ? 'linear-gradient(#7a5a3e 0%, #4a3020 100%)' : 'linear-gradient(#5a6478 0%, #2e3444 100%)'} />
  <Depth d={1.25}>{svg(<g>
    {[-200, 200, 600, 1000, 1400, 1800, 2200].map((x) => <rect key={x} x={x} y={-200} width={70} height={800} fill={warm ? '#8a6a4a' : '#6a7488'} stroke={INK} strokeWidth={5} opacity={0.7} />)}
    <g transform="translate(1060 230)" stroke={INK} strokeWidth={6}><circle r={120} fill="#2a3a6a" /><circle r={96} fill="none" stroke={GOLD} strokeWidth={6} /><text y={-30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill={GOLD} stroke="none">UNITED STATES</text><text y={8} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill="#fff" stroke="none">SENATE</text><text y={50} textAnchor="middle" fontSize={40} stroke="none">🦅</text></g>
    {[700, 1420].map((x) => <g key={x}><line x1={x} y1={120} x2={x} y2={540} stroke="#c8b88a" strokeWidth={8} /><path d={`M${x},130 L${x + 110},150 L${x + 100},260 L${x},240Z`} fill="#3a4a8a" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <line key={k} x1={x} y1={190 + k * 18} x2={x + 104} y2={210 + k * 18} stroke="#e8e8f0" strokeWidth={6} />)}</g>)}
    <Senators y={520} />
    <Dais y={560} />
  </g>)}</Depth></>;

// ================= OPEN =================
export const OpenScene: React.FC = () => { const {s} = useSec();
  return <Chapter from="f101" to="f104" bg={<HearingRoom />} floor={['#3a2a2a', '#5a3a34']}
    vis={<g>
      <CeoAtTable x={1050} y={700} poses={[{t: 0, p: 'sitDesk'}, {t: W('f101', 'raised'), p: 'oath'}, {t: T('f102'), p: 'sitDesk'}]} exprs={[{t: 0, e: 'neutral'}, {t: T('f102'), e: 'focused'}]} />
      {s > T('f102') && s < T('t101') && <g><Big x={1050} y={170} t={T('f102') + 0.3} text="≈ 3 HOURS" c={GOLD} size={110} />{s > W('f102', 'How did') && <Big x={1050} y={300} t={W('f102', 'How did')} text="HOW DID AI CHIPS GET TO CHINA?" c="#fff" size={62} />}</g>}
      {s >= T('t101') && s < T('f103') && <g><Big x={880} y={230} t={T('t101') + 0.2} text="🧀 NACHO CHIPS" c={GOLD} size={64} /><Big x={1250} y={230} t={T('t101') + 0.9} text="≠ 💻 AI CHIPS" c={BLUE} size={64} /></g>}
      {s >= T('f103') && <g>{[['🎙️', 'WHAT HE SAID', W('f103', 'what he said')], ['🧠', 'WHAT IT MEANS', W('f103', 'what it means')], ['👛', 'YOUR WALLET', W('f103', 'wallet')]].map(([ic, l, t], i) => <Tile key={l as string} x={760 + i * 290} y={250} t={t as number} icon={ic as string} label={l as string} c={[GOLD, BLUE, G][i]} />)}</g>}
    </g>} ov={{t101: {p: 'shrug', e: 'laugh'}, v101: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= INTRO =================
export const Intro: React.FC = () => { const {s} = useSec(); const agenda = s >= T('f105');
  const board = <>
    <Paint bg="radial-gradient(ellipse at 40% 40%, #0e3a3a 0%, #031010 75%)" />
    <div style={{position: 'absolute', left: 560, top: 50, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: `0 0 20px ${TEAL}, 0 0 50px ${TEAL}`}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 880, top: 180, width: 900, height: 600, borderRadius: 20, background: '#041414', border: `10px solid ${GOLD}`}}>
      {!agenda && <svg width={880} height={580} style={{position: 'absolute'}}><text x={440} y={220} textAnchor="middle" fontSize={180}>🍪</text><text x={440} y={360} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill={GOLD}>WITNESS: THE DOG 🐶</text><text x={440} y={430} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill="#fff">verdict: probably guilty</text></svg>}
      {agenda && <div style={{padding: '16px 40px', fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: '#fff', lineHeight: 1.4}}>{['🏛️ what is a Senate HEARING?', '💻 why AI chips are SECRETS', '❓ the BIG question', '📦 how chips SNEAK across borders', '🔥 the TOUGHEST moments', '📉 what WALL STREET did', '⚓ hidden risks: one PERSON…', '🌍 …and POLITICS', '🔮 what happens NEXT', '👛 what it means for YOU'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f105') + 0.4 + i * 1.0, 0.3)}}>{x}</div>)}</div>}
    </div></>;
  return <Chapter from="f104" to="f107" bg={board} floor={['#062424', '#0e3e3e']} ov={{f104: {fp: 'present', fe: 'happy'}, f106: {fp: 'point', fe: 'happy'}}}
    over={s > W('f104', 'not financial') && s < T('f105') && <Tag x={70} y={300} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f104', 'not financial') + 0.1} cps={24} color={RED} size={40} />} />; };

// ================= CH1 – what is a hearing =================
const Capitol: React.FC = () => <Depth d={1.2}>{svg(<g transform="translate(1060 760)" stroke={INK} strokeWidth={6} opacity={0.55}>
  <rect x={-520} y={-170} width={1040} height={170} fill="#e8e4d8" /><rect x={-200} y={-300} width={400} height={130} fill="#efebe0" /><path d="M-170,-300 Q-170,-520 0,-540 Q170,-520 170,-300Z" fill="#f4f0e6" /><rect x={-14} y={-600} width={28} height={64} fill="#f4f0e6" />
  {Array.from({length: 13}, (_, i) => <rect key={i} x={-500 + i * 80} y={-160} width={22} height={150} fill="#f8f6ee" strokeWidth={3} />)}</g>)}</Depth>;
export const Ch1: React.FC = () => { const {s} = useSec(); const ph = s < T('f108') ? 0 : s < T('r101') ? 1 : s < T('f109') ? 2 : s < T('f110') ? 3 : s < T('f111') ? 4 : 5;
  return <Chapter from="f107" to="f112" n={1} year="🏛️" title="WHAT IS A SENATE HEARING?" color={BLUE} bg={<><Paint bg="linear-gradient(#8ac8f0 0%, #d8ecf8 70%, #f4efe0 100%)" /><Capitol /></>} floor={['#8a8a7a', '#aaa89a']}
    vis={<g>
      {ph === 0 && <g><Sign x={1060} y={170} text="CONGRESS = writes the laws" w={640} size={40} c="#fffdf4" t={T('f107') + 2} />
        <Sign x={880} y={320} text="SENATE · 100" w={320} size={40} c="#dfeaff" t={W('f107', 'Congress') + 0.3} /><Sign x={1250} y={320} text="HOUSE · 435" w={320} size={40} c="#ffe8dc" t={W('f107', 'Congress') + 0.8} />
        <Big x={1060} y={500} t={W('f107', 'committees')} text="COMMITTEES → PUBLIC QUESTIONS" c={BLUE} size={56} /></g>}
      {ph === 1 && <g><g transform={`translate(1060 230) scale(${pop(s, T('f108') + 0.3)})`} stroke={INK} strokeWidth={6}><rect x={-380} y={-60} width={760} height={120} rx={12} fill="#7a4a24" /><rect x={-360} y={-44} width={720} height={88} rx={8} fill="#f4ecd8" /><text y={16} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill={INK} stroke="none">SENATE BANKING COMMITTEE</text></g>
        {[['💵', 'MONEY', W('f108', 'money')], ['🏦', 'BANKS', W('f108', 'banks')], ['🚢', 'EXPORT RULES', W('f108', 'rules')]].map(([ic, l, t], i) => <Tile key={l as string} x={780 + i * 280} y={470} t={t as number} icon={ic as string} label={l as string} c={[G, BLUE, GOLD][i]} />)}</g>}
      {ph === 2 && <g><Big x={1060} y={260} t={T('r101') + 0.3} text="✋ UNDER OATH" c="#fff" size={110} /><Stamp x={1060} y={440} t={W('r101', 'crime')} text="LYING CAN BE A CRIME" /></g>}
      {(ph === 3) && <g transform={`translate(1060 360) scale(${pop(s, T('f109') + 0.3)})`} stroke={INK} strokeWidth={7}><rect x={-200} y={-200} width={400} height={400} rx={24} fill="#fffdf4" /><rect x={-200} y={-200} width={400} height={100} rx={24} fill={RED} /><text y={-128} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill="#fff" stroke="none">DECEMBER</text>
        <text y={60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={190} fill={INK} stroke="none">3</text><text y={160} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill={INK} stroke="none">THURSDAY · 2026</text></g>}
      {ph === 4 && <Panel x={640} y={140} w={880} h={440} c={GOLD} title="NOVEMBER 2026"><g transform="translate(0 60)">
        <line x1={120} y1={180} x2={120 + 640 * prog(s, T('f110') + 1, 2.5)} y2={180} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        {s > W('f110', 'stepped down') && <g transform={`translate(160 180) scale(${pop(s, W('f110', 'stepped down'))})`}><circle r={22} fill={RED} stroke={INK} strokeWidth={5} /><text y={-50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={48} fill={RED}>NOV 12</text><text y={80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff">STEPPED DOWN</text></g>}
        {s > W('f110', 'Eleven') && <g transform={`translate(720 180) scale(${pop(s, W('f110', 'Eleven'))})`}><circle r={22} fill={G} stroke={INK} strokeWidth={5} /><text y={-50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={48} fill={G}>NOV 23</text><text y={80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">BOARD: HE'S BACK</text></g>}
        {s > W('f110', 'Eleven') + 0.6 && <text x={440} y={290} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill={GOLD}>11 DAYS</text>}</g></Panel>}
      {ph === 5 && <g><Quote x={850} y={170} t={T('f111') + 1} w={380} who="DEC 1 · HOUSE" lines={['closed doors 🚪']} c={PURPLE} /><Big x={1060} y={260} t={T('f111') + 1.6} text="→" c="#fff" size={90} /><Quote x={1280} y={170} t={T('f111') + 2.1} w={380} who="DEC 3 · SENATE" lines={['public, on TV 📺']} c={BLUE} />
        <Big x={1060} y={500} t={W('f111', 'House')} text="2 VISITS IN 1 WEEK" c={GOLD} size={80} /></g>}
    </g>} ov={{r101: {p: 'point', e: 'focused'}, t102: {p: 'headGrab', e: 'shock'}, v102: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH2 – why chips are secrets =================
const Racks: React.FC<{c?: string}> = ({c = '#1a2a44'}) => <Depth d={1.25}>{svg(<g>{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${-260 + i * 300} 120)`} stroke={INK} strokeWidth={5}><rect width={220} height={720} rx={8} fill={c} />
  {Array.from({length: 14}, (_, k) => <g key={k}><rect x={14} y={14 + k * 50} width={192} height={40} rx={4} fill="#0e1828" /><circle cx={36} cy={34 + k * 50} r={5} fill={(i + k) % 3 ? G : BLUE} stroke="none" opacity={0.8} /></g>)}</g>)}</g>)}</Depth>;
export const Ch2: React.FC = () => { const {s} = useSec(); const ph = s < T('f113') ? 0 : s < T('r102') ? 1 : s < T('f114') ? 2 : s < T('f115') ? 3 : s < T('f116') ? 4 : 5;
  return <Chapter from="f112" to="f117" n={2} year="💻" title="WHY AI CHIPS ARE SECRETS" color={G} bg={<><Paint bg="linear-gradient(#0a1426 0%, #050a14 100%)" /><Racks /></>} floor={['#0e1626', '#1e2e4a']}
    vis={<g>
      {ph === 0 && <g><g transform={`translate(1060 230) scale(${pop(s, T('f112') + 1)})`} stroke={INK} strokeWidth={6}><rect x={-90} y={-90} width={180} height={180} rx={20} fill="#1b1d26" /><rect x={-64} y={-64} width={128} height={128} rx={12} fill={G} style={{filter: `drop-shadow(0 0 20px ${G})`}} /><text y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK} stroke="none">AI</text></g>
        {[['🤖', 'CHATBOTS', W('f112', 'Chatbots')], ['🚗', 'SELF-DRIVING', W('f112', 'self driving')], ['🛡️', 'MILITARY', W('f112', 'military')]].map(([ic, l, t], i) => <g key={l as string}><line x1={1060} y1={320} x2={780 + i * 280} y2={400} stroke={G} strokeWidth={6} strokeDasharray="12 8" opacity={s > (t as number) ? 1 : 0} /><Tile x={780 + i * 280} y={500} t={t as number} icon={ic as string} label={l as string} c={G} /></g>)}</g>}
      {ph === 1 && <g><Tile x={760} y={330} t={T('f113') + 0.5} icon="🇺🇸" label="USA" c={BLUE} w={220} /><Tile x={1370} y={330} t={T('f113') + 1} icon="🇨🇳" label="CHINA" c={RED} w={220} />
        {s > W('f113', 'export controls') && <g transform={`translate(1065 330) scale(1 ${prog(s, W('f113', 'export controls'), 0.4)})`}><rect x={-40} y={-200} width={80} height={400} fill={RED} stroke={INK} strokeWidth={6} />{[-150, -50, 50, 150].map((y) => <line key={y} x1={-40} y1={y} x2={40} y2={y} stroke={INK} strokeWidth={4} />)}</g>}
        {s > W('f113', 'export controls') && <Big x={1065} y={600} t={W('f113', 'export controls') + 0.3} text="EXPORT CONTROLS" c={RED} size={70} sub="top chips: no sale without permission" />}
        {s > T('f113') + 1.5 && <g transform={`translate(${interpolate((s - T('f113') - 1.5) % 2.2, [0, 1.1, 2.2], [860, 1000, 860])} 300)`}><rect x={-30} y={-30} width={60} height={60} rx={8} fill={G} stroke={INK} strokeWidth={5} /></g>}</g>}
      {ph === 2 && <g><Big x={880} y={320} t={T('r102') + 0.3} text="🥧 SLICE ✅" c={G} size={90} /><Big x={1260} y={320} t={W('r102', 'Nobody')} text="📜 RECIPE ❌" c={RED} size={90} /></g>}
      {ph === 3 && <g><Quote x={1000} y={140} t={T('f114') + 0.5} w={700} who="DECEMBER 2025" lines={['H200 chip → approved buyers in China', 'IF the US government gets a cut']} c={GOLD} size={38} />
        {s > W('f114', 'twenty five') && <g transform={`translate(1000 500) scale(${pop(s, W('f114', 'twenty five'))})`}><circle r={110} fill="#2a3a5a" stroke={INK} strokeWidth={6} /><path d={`M0,0 L0,-110 A110,110 0 0 1 110,0 Z`} fill={GOLD} stroke={INK} strokeWidth={6} /><text x={50} y={-34} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill={INK}>25%</text><text x={250} y={14} fontFamily="Anton, Impact" fontSize={46} fill={GOLD} stroke={INK} strokeWidth={4} paintOrder="stroke">→ US GOV</text></g>}</g>}
      {ph === 4 && <g><g transform={`translate(1000 330) scale(${pop(s, T('f115') + 0.3)})`} stroke={INK} strokeWidth={7}><rect x={-200} y={-140} width={400} height={280} rx={10} fill="#c89a62" /><path d="M-200,-60 L200,-60 M-200,60 L200,60" strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={INK} stroke="none">H200</text></g>
        <Stamp x={1000} y={170} t={W('f115', 'very few')} text="VERY FEW SHIPPED" c={ORANGE} r={-6} size={46} /><Stamp x={1050} y={520} t={W('f115', 'reportedly')} text="CHINA: DON'T BUY" r={5} size={46} /><Stamp x={940} y={640} t={W('f115', 'stopped')} text="NVIDIA: STOPPED" c={PURPLE} r={-4} size={46} /></g>}
      {ph === 5 && <g transform="translate(1060 380)"><rect x={-180} y={-260} width={360} height={520} rx={8} fill="#2a1a14" stroke={INK} strokeWidth={8} /><g transform={`scale(${interpolate(prog(s, T('f116') + 0.5, 1.4), [0, 1], [0.15, 1])} 1)`}><rect x={-170} y={-250} width={340} height={500} rx={6} fill={RED} stroke={INK} strokeWidth={6} /><text y={10} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill="#fff">CHINA</text><circle cx={120} cy={30} r={14} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
        <Big x={0} y={330} t={T('f116') + 1.8} text="MOSTLY CLOSED" c="#fff" size={70} /></g>}
    </g>} ov={{r102: {p: 'present', e: 'smirk'}, t103: {p: 'shrug', e: 'laugh'}, g101: {fp: 'present', fe: 'happy'}, g102: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH3 – the big question =================
export const Ch3: React.FC = () => { const {s} = useSec(); const ph = s < T('f118') ? 0 : s < T('f120') ? 1 : s < T('f121') ? 2 : s < T('f122') ? 3 : 4;
  const spot = <svg width={1920} height={1080} style={{position: 'absolute'}}><defs><radialGradient id="spot18" cx="0.55" cy="0.3" r="0.6"><stop offset="0" stopColor="#fff8d0" stopOpacity={0.35} /><stop offset="1" stopColor="#fff8d0" stopOpacity={0} /></radialGradient></defs><path d="M960,-100 L400,1100 L1700,1100Z" fill="url(#spot18)" /></svg>;
  return <Chapter from="f117" to="f123" n={3} year="❓" title="THE BIG QUESTION" color={GOLD} bg={<><Paint bg="linear-gradient(#141a2e 0%, #070a14 100%)" />{spot}</>} floor={['#141a2a', '#2a3248']}
    vis={<g>
      {ph === 0 && <g><Tile x={760} y={300} t={T('f117') + 1} icon="🇺🇸" label="NVIDIA CHIPS" c={G} w={240} /><Tile x={1370} y={300} t={T('f117') + 1.6} icon="🇨🇳" label="CHINA" c={RED} w={220} />
        <path d="M890,300 Q1065,120 1250,300" fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray={`${700 * prog(s, T('f117') + 2, 1.5)} 900`} /><Big x={1065} y={250} t={T('f117') + 3} text="?" c={GOLD} size={180} />
        {s > W('f117', 'reports') && <Sign x={1065} y={560} text="📰 reports of chips there for years" w={700} size={36} c="#fffdf4" t={W('f117', 'reports')} />}</g>}
      {ph === 1 && <g><Quote x={s < T('f119') ? 1060 : 860} y={150} t={T('f118') + 0.5} w={s < T('f119') ? 760 : 420} who="MAY 2025" lines={s < T('f119') ? ['“no evidence of', 'any chip diversion”'] : ['“no evidence', 'of diversion”']} c={BLUE} size={s < T('f119') ? 52 : 38} />
        {s < T('f119') && s > W('f118', 'Diversion means') && <Sign x={1060} y={520} text="diversion = chips sent where they shouldn't go" w={860} size={32} c="#fffdf4" t={W('f118', 'Diversion means')} />}
        {s >= T('f119') && <Quote x={1290} y={150} t={T('f119') + 0.4} w={440} who="DEC 3, 2026" lines={['believes computers', 'with Nvidia chips', 'ARE smuggled in']} c={RED} size={38} />}
        {s >= T('t104') && <Big x={1075} y={560} t={T('t104') + 0.2} text="THEN ➜ NOW" c={GOLD} size={80} />}</g>}
      {ph === 2 && <g><Quote x={1060} y={130} t={T('f120') + 0.4} w={820} who="HE SAYS ①" lines={['leaks did NOT come from Nvidia’s', 'own shipments being sent on']} c={G} size={38} />
        <Quote x={1060} y={370} t={W('f120', 'And he said')} w={820} who="HE SAYS ②" lines={['Nvidia did not KNOWINGLY sell', 'restricted chips to “passers”']} c={G} size={38} />
        {s > T('r103') && <text x={1060} y={680} textAnchor="middle" fontSize={90}>🍪❓🫙</text>}</g>}
      {ph === 3 && <g><Quote x={1060} y={150} t={T('f121') + 0.5} w={800} who="SERVER FIRM “MEGASPEED”?" lines={['he: doesn’t believe it sent chips to China', 'Nvidia: investigating → will share', 'findings with US officials']} c={PURPLE} size={34} /></g>}
      {ph === 4 && <g><Stamp x={1060} y={260} t={T('f122') + 1} text="NOT PROVEN IN COURT" c={RED} r={-6} size={70} /><Stamp x={1060} y={470} t={W('f122', 'investigations')} text="INVESTIGATIONS ONGOING" c={ORANGE} r={4} size={56} /></g>}
    </g>} ov={{t104: {p: 'shrug', e: 'laugh'}, r103: {p: 'point', e: 'smirk'}}} />; };

// ================= CH4 – how smuggling works =================
const NODES: [string, string, string][] = [['🏭', 'FACTORY', 'f124'], ['🌏', 'OK COUNTRY', 'Step one'], ['🏷️', 'MIDDLEMAN', 'Step two'], ['🇨🇳', 'CHINA', 'Step three']];
const Port: React.FC = () => <Depth d={1.2}>{svg(<g>{Array.from({length: 10}, (_, i) => <rect key={i} x={-300 + i * 260} y={520 - (i % 3) * 90} width={240} height={110 + (i % 3) * 90} fill={['#8a3a3a', '#3a5a8a', '#4a7a4a', '#8a6a2a'][i % 4]} stroke={INK} strokeWidth={5} opacity={0.55} />)}
  <circle cx={1620} cy={150} r={60} fill="#f4f0d0" opacity={0.8} /></g>)}</Depth>;
export const Ch4: React.FC = () => { const {s} = useSec(); const ph = s < T('f124') ? 0 : s < T('f125') ? 1 : s < T('f126') ? 2 : s < T('f127') ? 3 : 4;
  const tN = (i: number) => i === 0 ? T('f124') + 0.6 : W('f124', NODES[i][2]);
  const reached = NODES.filter((_, i) => s > tN(i)).length; const bx = 700 + Math.max(0, reached - 1) * 240;
  return <Chapter from="f123" to="f128" n={4} year="📦" title="HOW CHIPS SNEAK ACROSS BORDERS" color={PURPLE} bg={<><Paint bg="linear-gradient(#1a1030 0%, #3a2050 70%, #4a2a40 100%)" /><Port /></>} floor={['#1e1428', '#3a2a48']}
    vis={<g>
      {ph === 0 && <g><Server x={1060} y={320} s={1.4} label="AI SERVER" /><Big x={1060} y={600} t={W('f123', 'hundreds of thousands')} text="$100,000s PER BOX" c={GOLD} size={70} /></g>}
      {ph === 1 && <g>{NODES.map(([ic, l], i) => <g key={l}>{i > 0 && s > tN(i) && <line x1={700 + (i - 1) * 240 + 90} y1={330} x2={700 + i * 240 - 90} y2={330} stroke={GOLD} strokeWidth={6} strokeDasharray="12 8" />}<Tile x={700 + i * 240} y={330} t={tN(i)} icon={ic} label={l} c={i === 3 ? RED : i === 2 ? ORANGE : BLUE} w={200} /></g>)}
        {reached > 0 && <g transform={`translate(${bx + Math.sin(s * 3) * 4} 520)`}><Server x={0} y={0} s={0.5} label={reached >= 3 ? '“TOASTERS”' : 'SERVERS'} r={Math.sin(s * 2) * 4} /></g>}
        {s > W('f124', 'quietly') && <Big x={1060} y={680} t={W('f124', 'quietly')} text="🤫 QUIETLY ONWARD" c={RED} size={56} />}</g>}
      {ph === 2 && <g><Big x={1060} y={200} t={T('t105') + 0.3} text="🍕 THE PIZZA ROUTE" c={GOLD} size={80} /><text x={1060} y={420} textAnchor="middle" fontSize={110}>🏠 ➜ 🏠 ➜ 😋</text></g>}
      {ph === 3 && <g>{[0, 1, 2, 3, 4].map((i) => <text key={i} x={700 + i * 180} y={430} textAnchor="middle" fontSize={100} opacity={0.9}>🏠</text>)}
        <g transform={`translate(${700 + 180 * ((s - T('f125')) * 0.9 % 5)} ${330 - Math.abs(Math.sin((s - T('f125')) * 2.8)) * 80})`}><text textAnchor="middle" fontSize={80}>🍕</text></g>
        <Big x={1060} y={620} t={W('f125', 'Imagine')} text="WHERE DID IT END UP?" c="#fff" size={64} /></g>}
      {ph === 4 && <g>{s < T('f127') ? <g><Quote x={1060} y={130} t={T('f126') + 0.3} w={820} who="⚖️ PAST CASES" lines={['US prosecutors have charged people', 'for trying to sneak AI chips to China']} c={BLUE} size={36} />
          <Quote x={1060} y={400} t={W('f126', 'And some senators')} w={820} who="⏸️ SOME SENATORS WANT" lines={['a pause on some export licenses']} c={ORANGE} size={38} /></g>
        : [['😬', 'BLAMED'], ['💸', 'FINED'], ['🚫', 'NO PERMISSION']].map(([ic, l], i) => <Tile key={l} x={780 + i * 280} y={350} t={W('f127', ['blamed', 'fined', 'lose'][i])} icon={ic} label={l} c={[ORANGE, RED, PURPLE][i]} />)}</g>}
    </g>} ov={{g103: {fp: 'present', fe: 'laugh'}, t105: {p: 'shrug', e: 'smirk'}, v103: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH5 – toughest moments =================
export const Ch5: React.FC = () => { const {s} = useSec(); const ph = s < T('f129') ? 0 : s < T('f130') ? 1 : s < T('f131') ? 2 : 3;
  return <Chapter from="f128" to="f132" n={5} year="🔥" title="THE TOUGHEST MOMENTS" color={RED} bg={<HearingRoom warm />} floor={['#4a2a1a', '#6a4028']}
    vis={<g>
      <CeoAtTable x={1050} y={760} R={70} poses={[{t: 0, p: 'sitDesk'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f129'), e: 'neutral'}, {t: T('f131'), e: 'focused'}]} w={440} />
      {ph === 0 && <Quote x={1050} y={140} t={T('f128') + 2.5} w={820} who="CHAIR TIM SCOTT (R)" lines={['“the clean-up crew…', '…or the cover-up crew?”']} c={GOLD} size={50} />}
      {ph === 1 && <g><Quote x={1050} y={120} t={T('f129') + 0.4} w={760} who="SEN. ELIZABETH WARREN (D)" lines={['was it a lie?']} c={BLUE} size={48} />{s > W('f129', 'His answer') && <Quote x={1110} y={340} t={W('f129', 'His answer')} w={560} who="HIS ANSWER" lines={['“It was not a lie.”']} c="#fff" size={48} paper />}</g>}
      {ph === 2 && <g><Quote x={1050} y={130} t={T('f130') + 0.5} w={820} who="PERSONAL TIES QUESTIONED" lines={['he says: no secret or confidential', 'information was shared', '→ still being investigated']} c={PURPLE} size={36} />{s > W('f130', 'gossip') && <Stamp x={1050} y={520} t={W('f130', 'gossip')} text="🚫 NO GOSSIP HERE" c={RED} size={52} />}</g>}
      {ph === 3 && <g><Quote x={850} y={140} t={T('f131') + 0.4} w={420} who="NVIDIA" lines={['we follow export', 'laws + adding', 'new safety checks']} c={G} size={34} /><Quote x={1270} y={140} t={W('f131', 'Some senators')} w={420} who="SOME SENATORS" lines={['we still', 'don’t believe', 'him']} c={RED} size={34} />
        {s > W('f131', 'very different') && <Big x={1060} y={560} t={W('f131', 'very different')} text="TWO STORIES" c="#fff" size={70} />}</g>}
    </g>} ov={{v104: {fp: 'shrug', fe: 'laugh'}, r104: {p: 'point', e: 'smirk'}, t106: {p: 'present', e: 'focused'}, g104: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH6 – what Wall Street did =================
const Ticker: React.FC = () => { const {s} = useSec(); return svg(<g><rect x={-300} y={40} width={2520} height={60} fill="#04120a" stroke={INK} strokeWidth={4} /><text x={1920 - ((s * 160) % 3000)} y={84} fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={G}>NVDA ▼ ≈1% · HEARING DAY · AI CHIPS · EXPORT RULES · NVDA ▼ ≈1% · MARKETS SHRUG ·</text></g>); };
export const Ch6: React.FC = () => { const {s} = useSec(); const ph = s < T('f133') ? 0 : s < T('f134') ? 1 : s < T('r105') ? 2 : s < T('f135') ? 3 : 4;
  return <Chapter from="f132" to="f136" n={6} year="📉" title="WHAT WALL STREET DID" color={G} bg={<><Paint bg="linear-gradient(#08201a 0%, #020a08 100%)" /><Depth d={1.2}>{svg(<g opacity={0.25}>{Array.from({length: 30}, (_, i) => <rect key={i} x={-200 + i * 80} y={700 - ((i * 37) % 260)} width={50} height={(i * 37) % 260 + 40} fill={i % 4 ? G : RED} />)}</g>)}</Depth><Ticker /></>} floor={['#06180e', '#0e3020']}
    vis={<g>
      {ph === 0 && <Panel x={650} y={150} w={860} h={430} c={G} title="NVIDIA · HEARING DAY (≈)"><g transform="translate(40 60)"><LineDraw pts={[[20, 160], [120, 150], [220, 165], [320, 150], [420, 158], [520, 175], [620, 172], [740, 178]]} t={T('f132') + 2} d={3} color={G} w={9} />
        {s > W('f132', 'one percent') && <text x={740} y={130} textAnchor="end" fontFamily="Anton, Impact" fontSize={84} fill={RED}>≈ −1%</text>}<text x={20} y={330} fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#9fd8b8">tiny dip, not a crash</text></g></Panel>}
      {ph === 1 && <Panel x={650} y={130} w={860} h={480} c={GOLD} title="SIZE OF THE STOCK MOVES (≈)">{[['NOV: CEO OUT / BACK', 250, RED, 'DOUBLE-DIGIT %'], ['DEC 3: HEARING', 24, G, '≈ 1%']].map(([l, h, c, v], i) => { const hh = (h as number) * prog(s, T('f133') + 0.5 + i * 1.5, 0.7);
        return <g key={l as string} transform={`translate(${240 + i * 400} 430)`}><rect x={-110} y={-hh} width={220} height={hh} rx={10} fill={c as string} stroke={INK} strokeWidth={5} /><text y={-hh - 16} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill="#fff">{v}</text><text y={36} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#fff">{l}</text></g>; })}</Panel>}
      {ph === 2 && <g><Sign x={1060} y={200} text="📰 already in the news" w={600} size={42} c="#fffdf4" t={W('f134', 'Most of')} /><Big x={1060} y={340} t={W('f134', 'Most of') + 0.6} text="↓" c="#fff" size={90} /><Sign x={1060} y={440} text="💲 already in the price" w={600} size={42} c="#eaffea" t={W('f134', 'Prices')} /><Stamp x={1060} y={620} t={W('f134', 'without')} text="PRICED IN" c={G} size={64} /></g>}
      {ph === 3 && <g><g transform={`translate(1060 340) scale(${pop(s, T('r105') + 0.3)})`} stroke={INK} strokeWidth={7}><rect x={-170} y={-100} width={340} height={230} rx={10} fill={PINK} /><rect x={-24} y={-100} width={48} height={230} fill={GOLD} /><path d="M0,-100 Q-90,-190 -60,-110 M0,-100 Q90,-190 60,-110" fill="none" stroke={GOLD} strokeWidth={14} /></g><Big x={1060} y={620} t={W('r105', 'sweater')} text="🧶 NO SURPRISE" c="#fff" size={64} /></g>}
      {ph === 4 && <g><Counter x={1060} y={260} t={T('f135') + 1.5} d={2} a={0} b={4} size={130} fmt={(v) => '$' + v.toFixed(1) + ' TRILLION'} sub="Nvidia's value · late Nov 2026 (≈)" />{s > W('f135', 'one percent') && <Big x={1060} y={560} t={W('f135', 'one percent')} text="1% ≈ $40 BILLION" c={RED} size={100} />}</g>}
    </g>} ov={{t107: {p: 'shrug', e: 'confused'}, r105: {p: 'present', e: 'smirk'}, t108: {p: 'headGrab', e: 'shock'}}} />; };

// ================= CH7 – key person risk =================
const Sea: React.FC = () => { const {s} = useSec(); return <>{svg(<g><circle cx={1500} cy={330} r={120} fill="#ffd27a" /><rect x={-300} y={520} width={2520} height={600} fill="#2a6a9a" />{[0, 1, 2, 3].map((k) => <path key={k} d={Array.from({length: 30}, (_, i) => `${i ? 'L' : 'M'}${-300 + i * 90},${560 + k * 70 + Math.sin(i + s * 2 + k) * 10}`).join(' ')} fill="none" stroke="#8ac8f0" strokeWidth={5} opacity={0.6} />)}</g>)}</>; };
export const Ch7: React.FC = () => { const {s} = useSec(); const ph = s < T('f137') ? 0 : s < T('f138') ? 1 : s < T('f139') ? 2 : 3; const rock = Math.sin(s * 1.6) * (ph === 1 ? 5 : 2);
  return <Chapter from="f136" to="f140" n={7} year="⚓" title="HIDDEN RISK #1: ONE PERSON" color={ORANGE} bg={<><Paint bg="linear-gradient(#ff9a6a 0%, #ffc89a 50%, #ffe8c8 100%)" /><Sea /></>} floor={['#6a4a2a', '#8a6a3a']}
    vis={<g>
      {ph === 0 && <g><Big x={1060} y={260} t={T('f136') + 2} text="KEY PERSON RISK" c={ORANGE} size={110} /><Sign x={1060} y={440} text="1 person in trouble → whole company shakes" w={820} size={36} c="#fffdf4" t={W('f136', "That's when")} /></g>}
      {ph >= 1 && ph <= 2 && <g transform={`translate(1060 470) rotate(${rock})`} stroke={INK} strokeWidth={7}><path d="M-360,0 L360,0 L280,140 L-280,140Z" fill="#3a2a2a" /><rect x={-200} y={-140} width={400} height={140} fill="#f4ecd8" /><rect x={-80} y={-230} width={160} height={90} fill="#e8dcc0" />{[-140, -60, 20, 100].map((x) => <circle key={x} cx={x + 20} cy={-70} r={22} fill="#9ad8ff" strokeWidth={5} />)}
        <g transform="translate(0 -270)"><circle r={30} fill="#f2c08f" /><path d="M-40,-20 L40,-20 L30,-50 L-30,-50Z" fill="#1a2a4a" /><rect x={-14} y={-48} width={28} height={10} fill={GOLD} stroke="none" /></g>
        <text y={100} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill="#fff" stroke="none">S.S. BIG COMPANY</text>
        {ph === 1 && s > W('f137', 'nervous') && [-140, -60, 20, 100].map((x, i) => <text key={x} x={x + 20} y={-110} textAnchor="middle" fontSize={34} stroke="none" opacity={0.5 + 0.5 * Math.sin(s * 6 + i)}>💦</text>)}</g>}
      {ph === 1 && s > W('f137', 'engine') && <Sign x={1060} y={160} text="⚙️ ENGINE: FINE · 😰 PASSENGERS: NERVOUS" w={900} size={34} c="#fffdf4" t={W('f137', 'engine')} />}
      {ph === 2 && <Quote x={1060} y={140} t={T('f138') + 1.5} w={720} who="IF THE BOSS LEFT TOMORROW…" lines={['✅ strong team behind them?', '❌ or a one-person show?']} c={ORANGE} size={40} />}
      {ph === 3 && <g><Big x={1060} y={180} t={W('f139', 'governance')} text="GOVERNANCE" c={ORANGE} size={100} />{[['👑', "WHO'S IN CHARGE?", 'in charge'], ['🔍', 'WHO CHECKS THE BOSS?', 'checks'], ['🗣️', 'TELLS THE TRUTH?', 'truth']].map(([ic, l, w], i) => <Tile key={l} x={780 + i * 280} y={450} t={W('f139', w)} icon={ic} label={l} c={[GOLD, BLUE, G][i]} w={260} />)}</g>}
    </g>} ov={{s101: {fp: 'shrug', fe: 'laugh'}, r106: {p: 'point', e: 'laugh'}}} />; };

// ================= CH8 – political risk =================
const MapRoom: React.FC = () => <>{svg(<g opacity={0.5} stroke="#8a7a5a" strokeWidth={4} fill="#d8c8a0">
  <path d="M200,260 Q300,180 480,220 Q560,300 520,380 Q420,430 330,400 Q230,360 200,260Z" /><path d="M420,460 Q480,450 500,560 Q470,680 430,640 Q400,560 420,460Z" /><path d="M900,200 Q1100,150 1400,220 Q1520,300 1450,400 Q1300,430 1150,380 Q980,340 900,200Z" /><path d="M1000,420 Q1080,420 1100,520 Q1060,600 1000,560Z" /><path d="M1500,560 Q1600,540 1650,600 Q1600,660 1520,640Z" /></g>)}</>;
const STEPS: [string, string, string][] = [['🛒', 'BIG MARKET', 'giant market'], ['📜', 'NEW RULES', 'new rules'], ['✂️', '25% DEAL', 'twenty five'], ['🚫', 'CHINA: NO', "don't buy"]];
export const Ch8: React.FC = () => { const {s} = useSec(); const ph = s < T('f141') ? 0 : s < T('f142') ? 1 : s < T('f143') ? 2 : s < T('r107') ? 3 : 4;
  return <Chapter from="f140" to="f144" n={8} year="🌍" title="HIDDEN RISK #2: POLITICS" color={GOLD} bg={<><Paint bg="linear-gradient(#f4e8c8 0%, #e0cc9a 100%)" /><MapRoom /></>} floor={['#8a6a3a', '#aa8a5a']}
    vis={<g>
      {ph === 0 && <g><Big x={1060} y={280} t={T('f140') + 2} text="POLITICAL RISK" c={RED} size={120} /><Sign x={1060} y={460} text="🏛️ one government decision → 💰 overnight" w={820} size={38} c="#fffdf4" t={W('f140', "That's when")} /></g>}
      {(ph === 1 || ph === 2) && <g>{STEPS.map(([ic, l, w], i) => { const t = W('f141', w); return <g key={l}><Tile x={760 + i * 215} y={640 - i * 95} t={t} icon={ic} label={l} c={[G, ORANGE, GOLD, RED][i]} w={205} /></g>; })}
        {s > W('f141', 'kept changing') && <Big x={1080} y={150} t={W('f141', 'kept changing')} text="THE RULES KEPT CHANGING" c={INK} size={56} />}</g>}
      {ph === 3 && <g><Quote x={850} y={160} t={T('f142') + 0.4} w={420} who="⏸️ LICENSE PAUSE?" lines={['some senators', 'want one']} c={ORANGE} size={38} /><Quote x={1280} y={160} t={W('f142', 'board')} w={420} who="📜 BOARD CALLED IN?" lines={['one senator', 'wants that']} c={PURPLE} size={38} />
        <Big x={1060} y={600} t={W('f142', 'Any of that')} text="→ WHERE IT CAN SELL" c={INK} size={60} /></g>}
      {ph === 4 && <g>{svg(null)}<line x1={700} y1={380} x2={1420} y2={380} stroke="#8a5a2a" strokeWidth={14} /><g transform={`translate(${1060 + Math.sin(s * 3) * 30} 380)`}><rect x={-60} y={-60} width={120} height={120} rx={14} fill={G} stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK}>CHIP</text></g>
        <Tile x={680} y={380} t={T('f143') + 0.4} icon="🇺🇸" label="WASHINGTON" c={BLUE} w={220} /><Tile x={1440} y={380} t={T('f143') + 0.9} icon="🇨🇳" label="BEIJING" c={RED} w={220} />
        {s > W('f143', "can't fix") && <Big x={1060} y={650} t={W('f143', "can't fix")} text="BETTER CHIPS WON'T FIX THIS" c={INK} size={56} />}
        {s > T('r107') && <Big x={1060} y={200} t={T('r107') + 0.2} text="🧺🥚🥚🥚 ≠ 1 BASKET" c={GOLD} size={70} />}</g>}
    </g>} ov={{g105: {fp: 'present', fe: 'laugh'}, t109: {p: 'armsUp', e: 'laugh'}, r107: {p: 'point', e: 'smirk'}}} />; };

// ================= CH9 – what happens next =================
const Door: React.FC<{x: number; t: number; n: string; icon: string; l1: string; l2: string; c: string}> = ({x, t, n, icon, l1, l2, c}) => { const {s} = useSec(); const open = prog(s, t, 0.6);
  return <g transform={`translate(${x} 400)`} stroke={INK} strokeWidth={6}><rect x={-120} y={-230} width={240} height={420} rx={6} fill="#1a1410" /><g transform={`scale(${1 - 0.75 * open} 1) translate(${-120 * 0} 0)`}><rect x={-115} y={-225} width={230} height={410} rx={4} fill="#7a4a24" /><circle cx={80} cy={0} r={12} fill={GOLD} /></g>
    {s > t && <g transform={`scale(${pop(s, t + 0.2)})`} stroke="none"><text y={-110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={c}>{n}</text><text y={-10} textAnchor="middle" fontSize={84}>{icon}</text><text y={80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff">{l1}</text><text y={114} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#cfd8e8">{l2}</text></g>}</g>; };
export const Ch9: React.FC = () => { const {s} = useSec(); const ph = s < T('f146') ? 0 : s < T('f147') ? 1 : 2;
  return <Chapter from="f144" to="f148" n={9} year="🔮" title="WHAT HAPPENS NEXT" color={PURPLE} bg={<><Paint bg="linear-gradient(#2a2040 0%, #120c1e 100%)" />{svg(<g>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-100 + i * 380} y={140} width={300} height={560} fill="#2e2448" stroke={INK} strokeWidth={4} opacity={0.6} />)}</g>)}</>} floor={['#1e1630', '#3a2a5a']}
    vis={<g>
      {ph === 0 && <g><Door x={780} t={T('f144') + 2} n="1" icon="🔒" l1="CLASSIFIED HEARING" l2="House · no cameras" c={BLUE} /><Door x={1060} t={W('f145', 'subpoenas')} n="2" icon="📜" l1="SUBPOENAS?" l2="for board members" c={ORANGE} /><Door x={1340} t={W('f145', 'Third')} n="3" icon="🔍" l1="NVIDIA'S OWN" l2="investigation" c={G} /></g>}
      {ph === 1 && <g><Quote x={1060} y={140} t={T('f146') + 0.3} w={820} who="⏸️ LICENSE PAUSE?" lines={['AI chips → China + parts of Southeast Asia']} c={ORANGE} size={38} /><Stamp x={1060} y={430} t={W('f146', 'Nothing is decided')} text="NOT DECIDED YET" c={PURPLE} size={60} />
        {s > W('f146', 'still moving') && <Sign x={1060} y={600} text="⚠️ facts may change after this video" w={720} size={36} c="#fff4c8" t={W('f146', 'still moving')} />}</g>}
      {ph === 2 && <Panel x={650} y={140} w={860} h={460} c={PURPLE} title="👀 WATCH LIST">{[['📜 new Commerce Department rules', 'new rules'], ["🔍 results of Nvidia's investigation", 'results'], ['🏛️ any new hearings', 'new hearings']].map(([l, w], i) => <g key={l} opacity={prog(s, W('f147', w), 0.3)} transform={`translate(40 ${130 + i * 100})`}><rect width={780} height={76} rx={12} fill="rgba(255,255,255,0.08)" /><text x={24} y={50} fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#fff">{l}</text></g>)}</Panel>}
    </g>} ov={{v105: {fp: 'shrug', fe: 'laugh'}, t110: {p: 'shrug', e: 'worried'}}} />; };

// ================= CH10 – what it means for you =================
const NOTES: [string, string, string, string][] = [['f150', '1', "DON'T PANIC-SELL", 'on a scary headline'], ['f151', '2', 'DIVERSIFY', 'many companies, not one'], ['f152', '3', 'CHECK THE RISKS', 'one person? one government?']];
export const Ch10: React.FC = () => { const {s} = useSec(); const ph = s < T('f149') ? 0 : s < T('f150') ? 1 : 2;
  const cork = <>{svg(<g><rect x={560} y={80} width={1060} height={640} rx={16} fill="#c8955a" stroke="#6a4a2a" strokeWidth={14} />{Array.from({length: 60}, (_, i) => <circle key={i} cx={600 + (i * 97) % 1000} cy={120 + (i * 53) % 580} r={3} fill="#8a6a3a" opacity={0.5} />)}</g>)}</>;
  return <Chapter from="f148" to="f154" n={10} year="👛" title="WHAT IT MEANS FOR YOU" color={G} bg={<><Paint bg="linear-gradient(#3a4a6a 0%, #1e2840 100%)" />{cork}</>} floor={['#4a3a2a', '#6a5a40']}
    vis={<g>
      {ph === 0 && <Big x={1090} y={400} t={T('f148') + 2} text="YOU MIGHT ALREADY OWN SOME" c="#fff" size={70} />}
      {ph === 1 && <g><g transform={`translate(1000 380) scale(${pop(s, W('f149', 'tiny pieces'))})`} stroke={INK} strokeWidth={7}><circle r={200} fill="#d8d8e0" /><circle r={176} fill="none" strokeWidth={4} /><text y={30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#8a8a96" stroke="none">$1</text>
          {s > W('f149', 'about seven') && <path d={`M0,0 L0,-200 A200,200 0 0 1 ${Math.sin(0.075 * 2 * Math.PI) * 200},${-Math.cos(0.075 * 2 * Math.PI) * 200} Z`} fill={G} transform={`translate(${12} ${-12})`} />}</g>
        <Sign x={1000} y={130} text="S&P 500 = 500 big US companies" w={640} size={34} c="#fffdf4" t={W('f149', 'S and P')} />
        {s > W('f149', 'about seven') && <Big x={1340} y={330} t={W('f149', 'about seven')} text="≈ 7–8¢" c={G} size={90} sub="NVIDIA · 2025" />}</g>}
      {ph === 2 && NOTES.map(([id, n, h, sub], i) => s > T(id) && <g key={id} transform={`translate(${700 + i * 270} 380) rotate(${[-4, 3, -2][i]}) scale(${0.9 * pop(s, T(id))})`} stroke={INK} strokeWidth={5}><rect x={-130} y={-150} width={260} height={290} fill={['#fff27a', '#9affc8', '#ffb8d8'][i]} /><circle cy={-140} r={14} fill={RED} />
        <text y={-50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={INK} stroke="none">{n}</text><text y={30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={h.length > 12 ? 30 : 38} fill={INK} stroke="none">{h}</text><text y={80} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={24} fill={INK} stroke="none">{sub}</text></g>)}
    </g>} ov={{t111: {p: 'armsUp', e: 'laugh'}, r108: {p: 'present', e: 'happy'}, s102: {fp: 'shrug', fe: 'smirk'}, f153: {fp: 'point', fe: 'smirk'}, s103: {fp: 'present', fe: 'laugh'}}} />; };

// ================= RECAP =================
const RULES: [() => number, string][] = [[() => T('f154'), '1 · Dec 3: Nvidia’s CEO testified under oath'], [() => T('f155'), '2 · He now believes chips are smuggled in computers'], [() => W('f155', 'but not'), '   …but says not via Nvidia’s own shipments'], [() => T('f156'), '3 · Stock barely moved: ≈ −1% (already known)'], [() => T('f157'), '4 · Watch key-person + political risk'], [() => W('f157', 'And five'), '5 · Boring wins: diversify, think long term']];
export const Recap: React.FC = () => { const {s} = useSec();
  return <Chapter from="f154" to="t112" year="✅" title="QUICK RECAP" n={11} color={G} bg={<><Paint bg="linear-gradient(#5a3a22 0%, #3a2414 100%)" />{svg(<rect x={600} y={90} width={1000} height={640} rx={10} fill="#1e3a2a" stroke="#8a5a2a" strokeWidth={18} />)}</>} floor={['#3a2414', '#5a3a22']}
    vis={<g transform="translate(650 190)">{RULES.map(([tf, l], i) => { const t = tf(); return s > t - 0.1 && <text key={l} x={0} y={i * 92} opacity={prog(s, t - 0.1, 0.4)} fontFamily={S.hand} fontWeight={700} fontSize={38} fill={i === 2 ? '#cfe8d0' : '#fff'}>{l}</text>; })}</g>} />; };

// ================= OUTRO =================
export const Outro: React.FC = () => { const {s} = useSec();
  const lobby = <><Paint bg="linear-gradient(#6a0a1a 0%, #3a0610 100%)" />{svg(<g><rect x={560} y={60} width={1060} height={120} rx={14} fill="#1a0408" stroke={GOLD} strokeWidth={8} />{Array.from({length: 22}, (_, i) => <circle key={i} cx={590 + i * 48} cy={70} r={9} fill={(i + Math.floor(s * 4)) % 2 ? '#fff4b0' : '#aa8a3a'} />)}<text x={1090} y={150} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={GOLD}>NOW SHOWING: THE HEARING</text></g>)}</>;
  return <Chapter from="t112" bg={lobby} floor={['#4a0a14', '#7a1a24']}
    vis={<g>
      {s < T('g106') && <g><g transform="translate(1060 520) scale(0.8)" stroke={INK} strokeWidth={7}><path d="M-150,-40 L150,-40 L120,180 L-120,180Z" fill="#fff" />{[-100, -50, 0, 50, 100].map((x) => <rect key={x} x={x - 12} y={-40} width={24} height={220} fill={RED} stroke="none" opacity={0.85} />)}<text y={-60} textAnchor="middle" fontSize={90} stroke="none">🧀🔺🔺</text></g>
        <Counter x={1060} y={320} t={W('t112', 'Forty seven')} d={0.6} a={0} b={s >= W('r109', 'Forty eight') ? 48 : 47} size={110} c={GOLD} fmt={(v) => Math.round(v) + ' × NACHOS'} />
        {s > T('r109') && <Sign x={1060} y={680} text="+1 (Grandma drove)" w={420} size={36} c="#fffdf4" t={W('r109', 'I drove')} />}</g>}
      {s >= T('g106') && s < T('v106') && <Server x={1060} y={380} s={1.4} label="HOME SWEET RACK" />}
      {s >= T('v106') && s < T('f158') && <Big x={1060} y={380} t={T('v106') + 0.3} text="ADJOURNED 🔨" c={GOLD} size={120} />}
      {s >= T('f158') && s < W('f158', 'If this') && <g><rect x={980} y={460} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={1110} y={380} s={1.8} /><Sign x={1110} y={690} text="PIGGY BANK: $0.00 (under oath)" w={600} size={32} c="#fffdf4" t={T('f158') + 1} /></g>}
      {s > W('f158', 'If this') && <g transform={`translate(1080 330) scale(${pop(s, W('f158', 'If this'))})`}><rect x={-330} y={-60} width={660} height={110} rx={18} fill="#ff0033" stroke="#fff" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#fff">LIKE & SUBSCRIBE ▶</text></g>}
    </g>} ov={{t112: {p: 'armsUp', e: 'laugh'}, r109: {p: 'point', e: 'smirk'}, g106: {fp: 'shrug', fe: 'laugh'}, v106: {fp: 'present', fe: 'happy'}}} />; };
