// fin17 scenes – "Who Really Owns the US National Debt? (It's Not China)" – each chapter a new painted location + its own animated graphic.
// Built on Chapter.tsx (auto speaker slot keeps every speaker on screen). Numbers ≈ late-2026 official data (see script.py SOURCES). Fictional characters only.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {clamp, Depth, prog, S, useSec} from '../../styles/stickstory/core';
import {Tag} from '../../styles/stickstory/fx';
import {LineDraw} from '../ai-trillion-day/kit';
import {Block, G, GOLD, House, INK, IOU, Moth, RED, Sign, T, W} from './kit';
import {Chapter, Paint} from './Chapter';

const BLUE = '#47d7ff', PINK = '#ff7ad9', PURPLE = '#9b6bff';
const Big: React.FC<{x: number; y: number; t: number; t2?: number; text: string; c?: string; size?: number; sub?: string}> = ({x, y, t, t2 = 1e9, text, c = GOLD, size = 120, sub}) => { const {s} = useSec(); if (s < t || s > t2) return null; const p = prog(s, t, 0.35, Easing.out(Easing.back(1.6)));
  return <g transform={`translate(${x} ${y}) scale(${p})`}><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={size} fill={c} stroke={INK} strokeWidth={size * 0.07} paintOrder="stroke">{text}</text>{sub && <text y={size * 0.5} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{sub}</text>}</g>; };
const Panel: React.FC<{x: number; y: number; w: number; h: number; c?: string; title?: string; children?: React.ReactNode}> = ({x, y, w, h, c = GOLD, title, children}) => <g transform={`translate(${x} ${y})`}>
  <rect width={w} height={h} rx={18} fill="rgba(8,10,16,0.9)" stroke={c} strokeWidth={5} />{title && <text x={28} y={46} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{title}</text>}{children}</g>;
const pop = (s: number, t: number) => prog(s, t, 0.35, Easing.out(Easing.back(1.6)));
const money = (v: number) => '$' + Math.round(v).toLocaleString('en-US');

/** the debt pie (≈ $40.85T): trust funds 7.82, Fed 4.5, foreign 9.3, other US holders ≈ 19.2 */
const SL: [string, number, string][] = [['TRUST FUNDS', 7.82, PURPLE], ['THE FED', 4.5, BLUE], ['FOREIGN', 9.3, RED], ['OTHER US HOLDERS', 19.2, G]];
const Pie: React.FC<{x: number; y: number; r?: number; t: number; hi?: number; labels?: boolean}> = ({x, y, r = 230, t, hi = -1, labels = true}) => { const {s} = useSec(); const tot = SL.reduce((a, b) => a + b[1], 0); const grow = prog(s, t, 1.4, Easing.inOut(Easing.cubic)); if (grow <= 0) return null;
  let a0 = -Math.PI / 2; return <g transform={`translate(${x} ${y})`}>{SL.map(([l, v, c], i) => { const a1 = a0 + (v / tot) * Math.PI * 2 * grow; const mid = (a0 + a1) / 2; const off = i === hi ? 30 : 0; const big = a1 - a0 > Math.PI ? 1 : 0;
    const d = `M0,0 L${Math.cos(a0) * r},${Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${Math.cos(a1) * r},${Math.sin(a1) * r}Z`; const out = <g key={l} transform={`translate(${Math.cos(mid) * off} ${Math.sin(mid) * off})`} opacity={hi < 0 || i === hi ? 1 : 0.35}>
      <path d={d} fill={c} stroke={INK} strokeWidth={6} />{labels && grow > 0.98 && <text x={Math.cos(mid) * r * 0.62} y={Math.sin(mid) * r * 0.62 + 12} textAnchor="middle" fontFamily="Anton, Impact" fontSize={r * 0.17} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">${v}T</text>}
      {labels && grow > 0.98 && <text x={Math.cos(mid) * (r + 60)} y={Math.sin(mid) * (r + 40) + 10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={Math.max(26, r * 0.12)} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{l}</text>}</g>; a0 = a1; return out; })}</g>; };

/** live counter (counts from a → b between t and t+d) */
const Counter: React.FC<{x: number; y: number; t: number; d: number; a: number; b: number; size?: number; c?: string; fmt?: (v: number) => string; sub?: string}> = ({x, y, t, d, a, b, size = 110, c = GOLD, fmt = money, sub}) => { const {s} = useSec(); if (s < t) return null; const v = interpolate(s, [t, t + d], [a, b], {...clamp, easing: Easing.out(Easing.cubic)});
  return <g transform={`translate(${x} ${y}) scale(${pop(s, t)})`}><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={size} fill={c} stroke={INK} strokeWidth={size * 0.07} paintOrder="stroke">{fmt(v)}</text>{sub && <text y={size * 0.48} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{sub}</text>}</g>; };

const Columns: React.FC<{x: number; y: number; s?: number; label?: string; c?: string}> = ({x, y, s = 1, label, c = '#e8e4d8'}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
  <path d="M-260,-200 L0,-320 L260,-200Z" fill={c} /><rect x={-270} y={-200} width={540} height={36} fill={c} />{[-200, -100, 0, 100, 200].map((cx) => <rect key={cx} x={cx - 24} y={-164} width={48} height={200} fill={c} />)}<rect x={-290} y={36} width={580} height={40} fill={c} />
  {label && <text y={-226} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK} stroke="none">{label}</text>}</g>;

// ================= OPEN =================
export const OpenScene: React.FC = () => { const {s} = useSec();
  return <Chapter from="f801" to="f804" bg={<Paint bg="linear-gradient(#3a2a4a 0%, #6a4a5a 60%, #8a6a5a 100%)" />} floor={['#5a3a2a', '#7a5a3a']}
    vis={<g>
      {s < T('f802') && <g><rect x={720} y={150} width={720} height={460} rx={16} fill="#c89a62" stroke={INK} strokeWidth={8} />
        <IOU x={860} y={290} r={-8} amt="$20 · MOM" s={1.3} /><IOU x={1250} y={280} r={6} amt="$50 · BRO" s={1.3} /><IOU x={1060} y={480} r={-3} amt="$10 · PIGGY" s={1.3} c="#ffe2ec" />
        {[[860, 230], [1250, 220], [1060, 420]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={10} fill={RED} stroke={INK} strokeWidth={3} />)}</g>}
      {s >= T('f802') && s < T('r801') && <Counter x={1060} y={340} t={T('f802') + 0.3} d={3} a={0} b={40.85} size={150} fmt={(v) => '$' + v.toFixed(2) + ' TRILLION'} sub="US national debt · Dec 1, 2026" />}
      {s >= T('r801') && s < T('f803') && <Big x={1060} y={380} t={T('r801') + 1.5} text="“CHINA!”" c={RED} size={200} />}
      {s >= T('f803') && <g><Big x={1060} y={300} t={T('f803')} text="CHINA: < 2¢ OF EVERY $1" c={GOLD} size={96} />{s > W('f803', 'who really') && <Big x={1060} y={470} t={W('f803', 'who really')} text="SO WHO OWNS IT?" c="#fff" size={110} />}</g>}
    </g>} ov={{t801: {p: 'shrug', e: 'laugh'}, b801: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= INTRO =================
export const Intro: React.FC = () => { const {s} = useSec(); const agenda = s >= T('f805');
  const board = <>
    <Paint bg="radial-gradient(ellipse at 40% 40%, #4a1a26 0%, #120608 75%)" />
    <div style={{position: 'absolute', left: 560, top: 60, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: '0 0 20px #c85a70, 0 0 50px #c85a70'}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 900, top: 190, width: 880, height: 560, borderRadius: 20, background: '#120608', border: `10px solid ${GOLD}`}}>
      {!agenda && <svg width={860} height={540} style={{position: 'absolute'}}><IOU x={430} y={250} s={2.2} r={-4} amt="$2 · SISTER" /><text x={430} y={470} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill={GOLD}>interest: paid in chores</text></svg>}
      {agenda && <div style={{padding: '18px 44px', fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: '#fff', lineHeight: 1.36}}>{['📏 how big is $40 TRILLION?', '🏛️ how a country BORROWS', '🔄 America owes ITSELF', '🏦 the Federal RESERVE', '🌍 the FOREIGN countries', '🇺🇸 the real WINNERS', '💸 the INTEREST bill', '👛 what it means for YOU'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f805') + 0.4 + i * 0.9, 0.3)}}>{x}</div>)}</div>}
    </div></>;
  return <Chapter from="f804" to="f807" bg={board} floor={['#2a1016', '#4a2030']} ov={{f804: {fp: 'present', fe: 'happy'}, f806: {fp: 'armsUp', fe: 'happy'}}}
    over={s > W('f804', 'not financial') && s < T('f805') && <Tag x={70} y={300} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f804', 'not financial') + 0.1} cps={24} color={RED} size={40} />} />; };

// ================= CH1 – how big =================
const Stars: React.FC = () => <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 211) % 2400 - 240} cy={(i * 137) % 1100 - 200} r={1 + (i % 3)} fill="#fff" opacity={0.3 + (i % 5) * 0.12} />)}</svg>;
export const Ch1: React.FC = () => { const {s} = useSec(); const ph = s < T('f808') ? 0 : s < T('f809') ? 1 : s < T('f810') ? 2 : s < T('r802') ? 3 : 4;
  return <Chapter from="f807" to="f811" n={1} year="$40.85T" title="HOW BIG IS 40 TRILLION?" color={GOLD} bg={<><Paint bg="linear-gradient(#060a1e 0%, #141a3a 100%)" /><Stars /></>} floor={['#141a2e', '#2a3250']}
    vis={<g>
      {ph === 0 && <Counter x={1060} y={380} t={T('f807') + 2.4} d={3.5} a={0} b={40849591170710} size={96} sub="official debt · Dec 1, 2026" />}
      {ph === 1 && <g>{Array.from({length: 24}, (_, i) => <g key={i} transform={`translate(${720 + (i % 8) * 92} ${200 + Math.floor(i / 8) * 120}) scale(${pop(s, T('f808') + 0.3 + i * 0.08)})`} stroke={INK} strokeWidth={4}><circle cy={-30} r={22} fill="#f2c08f" /><rect x={-24} y={-6} width={48} height={56} rx={16} fill={[RED, BLUE, G, GOLD][i % 4]} /></g>)}
        {s > W('f808', 'one hundred nineteen') && <Big x={1060} y={640} t={W('f808', 'one hundred nineteen')} text="≈ $119,000 EACH" c={RED} size={110} sub="÷ ≈ 343 million people" />}</g>}
      {ph === 2 && <g><House x={1060} y={520} s={1.3} c="#e8d8c0" /><Big x={1060} y={640} t={T('f809')} text="≈ $309,000 / HOUSEHOLD" c={GOLD} size={90} /></g>}
      {ph === 3 && <g transform="translate(1060 420)"><circle r={190} fill="#2a7ab8" stroke={INK} strokeWidth={8} /><path d="M-120,-90 Q-50,-150 0,-90 Q40,-30 -40,10 Q-100,40 -130,-20Z M40,40 Q120,-20 160,50 Q120,130 60,110Z" fill="#4ab45a" stroke={INK} strokeWidth={5} />
        <circle r={250} fill="none" stroke="#7fd46a" strokeWidth={26} strokeDasharray={`${1571 * prog(s, T('f810') + 1.5, 3)} 2000`} transform="rotate(-90)" style={{filter: 'drop-shadow(0 0 12px #7fd46a)'}} />
        <text y={-290} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">$100 BILLS ≈ 44,500 KM</text><text y={330} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#7fd46a">longer than the way around the Earth</text></g>}
      {ph === 4 && <g><g transform="translate(1060 330)"><circle r={150} fill="#fffdf4" stroke={INK} strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-120} stroke={INK} strokeWidth={8} transform={`rotate(${s * 360})`} /><line x1={0} y1={0} x2={80} y2={0} stroke={INK} strokeWidth={10} transform={`rotate(${s * 6})`} /></g>
        <Big x={1060} y={600} t={T('r802') + 1.5} text="$1 / SECOND = 1.3 MILLION YEARS" c={GOLD} size={72} /></g>}
    </g>} ov={{t802: {p: 'headGrab', e: 'shock'}, r802: {p: 'point', e: 'smirk'}, t803: {p: 'shrug', e: 'laugh'}}} />; };

// ================= CH2 – how a country borrows =================
const KINDS: [string, string, string][] = [['BILLS', '≤ 1 year', BLUE], ['NOTES', '2–10 years', G], ['BONDS', '20–30 years', GOLD]];
export const Ch2: React.FC = () => { const {s} = useSec(); const ph = s < T('f812') ? 0 : s < T('b802') ? 1 : s < T('f813') ? 2 : s < T('f814') ? 3 : s < T('f815') ? 4 : 5;
  return <Chapter from="f811" to="f816" n={2} year="🏛️" title="HOW A COUNTRY BORROWS" color={BLUE} bg={<><Paint bg="linear-gradient(#dfe6ee 0%, #b8c4d4 100%)" /><Depth d={1.2}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Columns x={1060} y={700} s={1.25} c="#f0ece0" label="US TREASURY" /></svg></Depth></>} floor={['#8a94a4', '#aab4c4']}
    vis={<g>
      {ph === 0 && <Panel x={660} y={130} w={820} h={480} c={RED} title="2026 (≈)">{[['TAXES IN', 300, G], ['SPENDING OUT', 420, RED]].map(([l, h, c], i) => { const hh = (h as number) * prog(s, T('f811') + 3 + i * 0.8, 0.6); return <g key={l as string} transform={`translate(${230 + i * 340} 440)`}><rect x={-100} y={-hh} width={200} height={hh} rx={10} fill={c as string} stroke={INK} strokeWidth={5} /><text y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">{l}</text></g>; })}
        {s > W('f811', 'deficit') && <text x={410} y={110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill={GOLD}>GAP = DEFICIT ≈ $2T</text>}</Panel>}
      {ph === 1 && <g><Counter x={1060} y={250} t={T('f812')} d={2} a={0} b={5.5} size={120} c={RED} fmt={(v) => '$' + v.toFixed(1) + ' BILLION'} sub="borrowed every single day" />{s > W('f812', 'sells') && [0, 1, 2, 3, 4].map((i) => <IOU key={i} x={760 + i * 150} y={560 - Math.sin(s * 3 + i) * 20} r={-10 + i * 5} s={0.8} amt="+ interest" />)}</g>}
      {ph === 2 && <g><Big x={800} y={330} t={T('b802')} text="$ TODAY" c={G} size={90} /><Big x={1060} y={330} t={T('b802') + 0.8} text="→" c="#fff" size={110} /><Big x={1320} y={330} t={T('b802') + 1.6} text="$ + INTEREST LATER" c={GOLD} size={64} /></g>}
      {(ph === 3 || ph === 4) && KINDS.map(([n, d, c], i) => <g key={n} transform={`translate(${780 + i * 280} 360) scale(${pop(s, T('f813') + 1 + i * 1.6)})`}><rect x={-120} y={-150} width={240} height={300} rx={20} fill="rgba(8,10,16,0.9)" stroke={c} strokeWidth={6} /><text y={-40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={c}>{n}</text><text y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{d}</text></g>)}
      {ph === 4 && <Sign x={1060} y={620} text="SOLD AT AUCTIONS · ALL YEAR LONG 🔨" w={720} size={36} c="#fffdf4" t={T('f814')} />}
      {ph === 5 && <g><Big x={1060} y={200} t={T('f815')} text="WHO HOLDS THE IOUs?" c={GOLD} size={84} /><Pie x={1060} y={470} r={190} t={T('f815') + 1} labels={false} /></g>}
    </g>} ov={{b803: {fp: 'present', fe: 'laugh'}, t804: {p: 'shrug', e: 'confused'}}} />; };

// ================= CH3 – America owes itself =================
export const Ch3: React.FC = () => { const {s} = useSec(); const ph = s < T('f817') ? 0 : s < T('f818') ? 1 : s < T('f819') ? 2 : 3;
  return <Chapter from="f816" to="f820" n={3} year="🔄" title="AMERICA OWES ITSELF" color={PURPLE} bg={<Paint bg="linear-gradient(#2a1a4a 0%, #120a24 100%)" />} floor={['#24163a', '#3e2a5e']}
    vis={<g>
      {ph === 0 && <g><Pie x={1060} y={400} r={220} t={T('f816') + 2.2} hi={0} /><Big x={1060} y={720} t={W('f816', 'seven point')} text="≈ $7.8T OWED TO ITSELF" c={PURPLE} size={70} /></g>}
      {ph === 1 && <g><g transform="translate(820 400)" stroke={INK} strokeWidth={6}><rect x={-140} y={-110} width={280} height={220} rx={90} fill="#ff9ec0" /><text y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill={INK} stroke="none">SOCIAL</text><text y={44} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill={INK} stroke="none">SECURITY</text></g>
        <Columns x={1320} y={470} s={0.6} c="#e8e4d8" label="TREASURY" />
        {s > T('f817') + 2.5 && <g transform={`translate(${interpolate((s - T('f817') - 2.5) % 2.4, [0, 2.4], [960, 1180])} 300)`}><text fontFamily="Anton, Impact" fontSize={60} fill={G} stroke={INK} strokeWidth={4} paintOrder="stroke">$ →</text></g>}
        {s > T('f817') + 4 && <g transform={`translate(${interpolate((s - T('f817') - 4) % 2.4, [0, 2.4], [1180, 960])} 520)`}><IOU x={0} y={0} s={0.6} amt="IOU" /></g>}</g>}
      {ph === 2 && <Panel x={660} y={150} w={860} h={440} c={PURPLE} title="TRUST FUNDS (≈, 2026)">{[['SOCIAL SECURITY', 2.6, PINK], ['ALL OTHER TRUST FUNDS', 5.2, PURPLE]].map(([l, v, c], i) => { const w = 560 * (v as number) / 5.2 * prog(s, T('f818') + 0.6 + i * 1.6, 0.8); return <g key={l as string} transform={`translate(40 ${130 + i * 150})`}><rect width={w} height={86} rx={12} fill={c as string} stroke={INK} strokeWidth={5} /><text y={-12} fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff">{l}</text><text x={w + 16} y={60} fontFamily="Anton, Impact" fontSize={54} fill="#fff">≈ ${v}T</text></g>; })}
        <text x={40} y={420} fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#cfd8e8">military + federal worker retirement funds, Medicare & more</text></Panel>}
      {ph === 3 && <g><g transform="translate(1060 380)"><circle r={200} fill={BLUE} stroke={INK} strokeWidth={8} /><path d={`M0,0 L0,-200 A200,200 0 0 1 ${Math.sin(0.19 * 2 * Math.PI) * 200},${-Math.cos(0.19 * 2 * Math.PI) * 200} Z`} fill={PURPLE} stroke={INK} strokeWidth={8} /><text x={70} y={-90} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill="#fff">19%</text><text y={80} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">81%</text></g>
        <Big x={1060} y={690} t={W('f819', 'thirty three')} text="HELD BY THE PUBLIC ≈ $33T" c={BLUE} size={70} /></g>}
    </g>} ov={{t805: {p: 'shrug', e: 'confused'}, r803: {p: 'present', e: 'smirk'}}} />; };

// ================= CH4 – the Fed =================
export const Ch4: React.FC = () => { const {s} = useSec(); const ph = s < T('f821') ? 0 : s < T('f822') ? 1 : 2;
  const pts: [number, number][] = [[60, 330], [150, 320], [240, 300], [330, 170], [420, 70], [510, 120], [600, 160], [690, 175]];
  return <Chapter from="f820" to="f823" n={4} year="🏦" title="THE FEDERAL RESERVE" color={BLUE} bg={<Paint bg="linear-gradient(#0e2238 0%, #05101c 100%)" />} floor={['#0e1c2c', '#1e3450']}
    vis={<g>
      {ph === 0 && <g><Columns x={1060} y={520} s={1} c="#d8dde8" label="FEDERAL RESERVE" /><Big x={1060} y={150} t={W('f820', 'four and a half')} text="≈ $4.5 TRILLION" c={BLUE} size={100} sub="of Treasuries" /></g>}
      {ph >= 1 && <Panel x={660} y={140} w={820} h={460} c={BLUE} title="FED'S TREASURY PILE ($T, ≈)"><g transform="translate(20 40)"><LineDraw pts={pts} t={T('f821') + 0.5} d={3} color={BLUE} w={10} />
        {['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'].map((y, i) => <text key={y} x={pts[i][0]} y={400} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={20} fill="#9fb4d8">{y}</text>)}
        {s > W('f821', 'peak') && <text x={420} y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={48} fill={GOLD}>PEAK ≈ 5.8</text>}{ph === 2 && <text x={690} y={150} textAnchor="middle" fontFamily="Anton, Impact" fontSize={44} fill="#fff">≈ 4.5 ↓</text>}</g></Panel>}
    </g>} ov={{b804: {fp: 'shrug', fe: 'laugh'}, t806: {p: 'headGrab', e: 'shock'}, r804: {p: 'shrug', e: 'laugh'}}} />; };

// ================= CH5 – foreign countries =================
const POD: [string, string, string, number][] = [['JAPAN', '$1.06T', '#ff6a8a', 1], ['UK', '$0.99T', BLUE, 2], ['CHINA', '$0.56T', GOLD, 3]];
export const Ch5: React.FC = () => { const {s} = useSec(); const ph = s < T('f824') ? 0 : s < T('f825') ? 1 : s < T('f826') ? 2 : s < T('f827') ? 3 : s < T('f828') ? 4 : 5;
  return <Chapter from="f823" to="f829" n={5} year="🌍" title="THE FOREIGN COUNTRIES" color={RED} bg={<Paint bg="linear-gradient(#123a4a 0%, #0a1e28 100%)" />} floor={['#0e2a34', '#1e4a5a']}
    vis={<g>
      {ph === 0 && <g><Pie x={1060} y={400} r={220} t={T('f823') + 2.2} hi={2} /><Big x={1060} y={720} t={W('f823', 'nine point')} text="≈ $9.3T · LESS THAN 1/3 OF THE PUBLIC PART" c={RED} size={52} /></g>}
      {(ph === 1 || ph === 2) && <g>{[[1, 1100, 300], [2, 800, 380], [3, 1320, 440]].map(([rk, x, top]) => { const d = POD[rk - 1]; const t0 = rk === 1 ? T('f824') + 1.5 : rk === 2 ? W('f824', 'number two') : T('f826'); if (rk === 3) return null;
          return <g key={rk} transform={`translate(${x} 0)`}><rect x={-130} y={top} width={260} height={640 - top} fill="#2a4a5a" stroke={INK} strokeWidth={6} /><text y={top + 90} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill="#fff">#{rk}</text>
            {s > t0 && <g transform={`translate(0 ${top - 20}) scale(${pop(s, t0)})`}><text y={-70} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill={d[2]} stroke={INK} strokeWidth={4} paintOrder="stroke">{d[0]}</text><text y={-10} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{d[1]}</text></g>}</g>; })}
        {ph === 2 && <Sign x={1060} y={120} text="counts WHERE it's stored · not WHO owns it" w={1000} size={34} c="#fffdf4" t={T('f825') + 0.5} />}</g>}
      {ph === 3 && <Panel x={660} y={150} w={840} h={440} c={GOLD} title="CHINA'S PILE ($B, ≈)">{[['2013', 1300], ['2016', 1060], ['2019', 1070], ['2022', 870], ['2026', 564]].map(([y, v], i) => { const h = (v as number) / 1300 * 260 * prog(s, T('f826') + 1.5 + i * 0.4, 0.5); return <g key={y as string} transform={`translate(${110 + i * 155} 380)`}><rect x={-50} y={-h} width={100} height={h} rx={8} fill={i === 4 ? RED : GOLD} stroke={INK} strokeWidth={4} /><text y={34} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff">{y}</text><text y={-h - 10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff">{v}</text></g>; })}
        {s > W('f826', 'lowest') && <text x={420} y={100} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill={RED}>LOWEST SINCE 2008</text>}</Panel>}
      {ph === 4 && <g>{Array.from({length: 100}, (_, i) => { const c = i < 3 ? '#ff6a8a' : i < 4 ? GOLD : '#3a5a6a'; return <rect key={i} x={760 + (i % 20) * 30} y={170 + Math.floor(i / 20) * 30} width={24} height={24} rx={12} fill={c} stroke={INK} strokeWidth={2} opacity={prog(s, T('f827') + i * 0.015, 0.2)} />; })}
        <Sign x={1060} y={400} text="each dot = 1¢ of every $1 of debt" w={640} size={30} c="#fffdf4" t={T('f827') + 0.5} />
        {s > W('f827', 'Japan owns') && <Big x={850} y={560} t={W('f827', 'Japan owns')} text="JAPAN ≈ 2.6¢" c="#ff6a8a" size={70} />}{s > W('f827', 'China owns') && <Big x={1280} y={560} t={W('f827', 'China owns')} text="CHINA ≈ 1.4¢" c={GOLD} size={70} />}</g>}
      {ph === 5 && <Panel x={660} y={150} w={840} h={440} c={RED} title="FOREIGN SHARE OF PUBLIC DEBT (≈)">{[['≈ 2008', 0.5], ['2026', 0.28]].map(([y, v], i) => { const h = 300 * (v as number) * 1.6 * prog(s, T('f828') + 1 + i * 1.5, 0.6); return <g key={y as string} transform={`translate(${250 + i * 340} 400)`}><rect x={-90} y={-h} width={180} height={h} rx={10} fill={i ? RED : '#9fb4d8'} stroke={INK} strokeWidth={5} /><text y={-h - 14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={52} fill="#fff">{i ? '< 1/3' : '≈ 1/2'}</text><text y={34} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">{y}</text></g>; })}</Panel>}
    </g>} ov={{t807: {p: 'shrug', e: 'confused'}, r805: {p: 'point', e: 'smirk'}, b805: {fp: 'present', fe: 'happy'}}} />; };

// ================= CH6 – everyone else =================
const DOM: [string, number, string, string][] = [['f830', 5.1, BLUE, 'MUTUAL & MONEY MARKET FUNDS'], ['f830', 2.2, G, 'BANKS'], ['f830', 1.6, PURPLE, 'STATE & LOCAL GOVTS'], ['f831', 1.2, '#e8742a', 'PENSION FUNDS'], ['f831', 0.6, '#2fa89a', 'INSURANCE'], ['f831', 8, PINK, 'EVERYONE ELSE (≈)']];
export const Ch6: React.FC = () => { const {s} = useSec(); const ph = s < T('f830') ? 0 : s < T('t808') ? 1 : s < T('r806') ? 2 : s < T('f833') ? 3 : 4;
  const tw = [W('f830', 'mutual'), W('f830', 'banks'), W('f830', 'state and'), W('f831', 'pension'), W('f831', 'insurance'), W('f831', 'everyone else')];
  return <Chapter from="f829" to="f834" n={6} year="🇺🇸" title="SO WHO OWNS THE REST?" color={G} bg={<Paint bg="linear-gradient(#f0f6e8 0%, #c8dcb8 100%)" />} floor={['#6a8a5a', '#8aaa7a']}
    vis={<g>
      {ph === 0 && <Big x={1060} y={400} t={T('f829') + 2.3} text="MOSTLY… AMERICANS" c={G} size={120} />}
      {ph === 1 && DOM.map(([, v, c, l], i) => <Block key={l} x={640} y={130 + i * 92} w={560 + v * 45} h={80} c={c} label={l} v={`$${v}T`} t={tw[i]} />)}
      {ph === 2 && <g>{['🧓 retirement account', '💵 money market fund', '🏦 money in a bank'].map((x, i) => <Sign key={x} x={1060} y={240 + i * 120} text={x} w={600} size={40} c="#fffdf4" t={T('f832') + 2 + i * 0.9} />)}<Big x={1060} y={640} t={W('f832', 'tiny piece')} text="YOU MAY OWN A TINY PIECE" c={RED} size={64} /></g>}
      {ph === 3 && <g transform="translate(1060 380)"><g transform={`rotate(-6) scale(${pop(s, T('r806') + 0.3)})`} stroke={INK} strokeWidth={7}><rect x={-300} y={-150} width={600} height={300} rx={14} fill="#eef4e0" /><rect x={-280} y={-130} width={560} height={260} rx={8} fill="none" stroke="#3a7a4a" strokeWidth={8} strokeDasharray="16 8" />
        <text y={-40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={42} fill="#2a5a36" stroke="none">US SAVINGS BOND</text><text y={40} textAnchor="middle" fontFamily="Kalam, cursive" fontWeight={700} fontSize={44} fill={INK} stroke="none">Happy Birthday, Tyler!</text>
        <path d="M200,-150 L260,-220 M200,-150 L140,-220" stroke={RED} strokeWidth={14} /><circle cx={200} cy={-150} r={24} fill={RED} /></g>
        {s > T('t809') && <text y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={RED} stroke="#fff" strokeWidth={6} paintOrder="stroke">≠ BOOKMARK 🔖</text>}</g>}
      {ph === 4 && <g><g transform="translate(1060 380)"><circle r={210} fill={RED} stroke={INK} strokeWidth={8} /><path d={`M0,0 L0,-210 A210,210 0 1 1 ${-Math.sin(0.23 * 2 * Math.PI) * 210},${-Math.cos(0.23 * 2 * Math.PI) * 210} Z`} fill={G} stroke={INK} strokeWidth={8} /><text x={50} y={60} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">≈ 77%</text><text x={-120} y={-110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill="#fff">23%</text></g>
        <Big x={1060} y={700} t={W('f833', 'three quarters')} text="AMERICANS OWN ≈ 3/4" c={G} size={80} /></g>}
    </g>} ov={{t808: {p: 'shrug', e: 'focused'}, r806: {p: 'present', e: 'happy'}, t809: {p: 'facepalm', e: 'shock'}, r807: {p: 'point', e: 'smirk'}, b806: {fp: 'armsUp', fe: 'laugh'}}} />; };

// ================= CH7 – how we got here =================
const HIST: [string, string, number, string][] = [['1790', '$75M', 0.0001, 'f835'], ['1981', '$1T', 1, 'f835'], ['2008', '$10T', 10, 'f836'], ['2017', '$20T', 20, 'f836'], ['2022', '$30T', 30, 'f836'], ['2026', '$40T', 40, 'f836']];
export const Ch7: React.FC = () => { const {s} = useSec(); const th = [W('f835', 'seventeen'), W('f835', 'nineteen eighty'), W('f836', 'ten trillion'), W('f836', 'twenty trillion'), W('f836', 'thirty trillion'), W('f836', 'forty trillion')];
  return <Chapter from="f834" to="f838" n={7} year="1790→2026" title="HOW DID WE GET HERE?" color={GOLD} bg={<Paint bg="linear-gradient(#e8d8b8 0%, #b89a6a 100%)" />} floor={['#7a5a3a', '#9a7a5a']}
    vis={<g>
      {s < T('f837') && <g transform="translate(660 640)">{HIST.map(([y, l, v, ], i) => { if (s < th[i]) return null; const h = Math.max(8, v * 11) * prog(s, th[i], 0.6, Easing.out(Easing.back(1.3)));
        return <g key={y} transform={`translate(${70 + i * 145} 0)`}><rect x={-52} y={-h} width={104} height={h} rx={8} fill={i === 5 ? RED : GOLD} stroke={INK} strokeWidth={5} /><text y={-h - 14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill={INK}>{l}</text><text y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{y}</text></g>; })}</g>}
      {s >= T('f837') && <g>{['⚔️ WARS', '✂️ TAX CUTS', '📉 RECESSIONS', '🦠 PANDEMIC', '🏥 HEALTH CARE + RETIREMENT'].map((x, i) => <Sign key={x} x={i % 2 ? 1250 : 870} y={200 + i * 95} text={x} w={i === 4 ? 620 : 360} size={36} c="#fffdf4" t={T('f837') + 0.3 + i * 0.7} r={i % 2 ? 3 : -3} />)}
        {s > W('f837', 'Both parties') && <Big x={1060} y={720} t={W('f837', 'Both parties')} text="BOTH PARTIES ADDED TO IT" c={RED} size={64} />}</g>}
    </g>} ov={{t810: {p: 'shrug', e: 'laugh'}, r808: {p: 'present', e: 'smirk'}}} />; };

// ================= CH8 – the interest bill =================
export const Ch8: React.FC = () => { const {s} = useSec(); const ph = s < T('f839') ? 0 : s < T('f840') ? 1 : s < T('f841') ? 2 : 3;
  const bars: [string, number, string][] = [['INTEREST', 1.143, RED], ['MEDICARE', 1.07, BLUE], ['DEFENSE', 0.918, G]];
  return <Chapter from="f838" to="f842" n={8} year="💸" title="THE INTEREST BILL" color={RED} bg={<Paint bg="linear-gradient(#3a0a10 0%, #14040a 100%)" />} floor={['#2a0a10', '#4a1a22']}
    vis={<g>
      {ph === 0 && <Counter x={1060} y={380} t={W('f838', 'one point one four')} d={2.5} a={0} b={1.14} size={140} c={RED} fmt={(v) => '$' + v.toFixed(2) + ' TRILLION'} sub="net interest · fiscal 2026 (CBO)" />}
      {ph === 1 && <g><Big x={1060} y={240} t={T('f839')} text="≈ $3.1 BILLION / DAY" c={GOLD} size={90} /><Counter x={1060} y={470} t={W('f839', 'thirty six')} d={8} a={0} b={36244 * 8} size={120} c={RED} fmt={money} sub="interest since you started listening (≈ $36,000/s)" /></g>}
      {ph === 2 && <Panel x={660} y={140} w={860} h={470} c={RED} title="FY2026 ($ TRILLION, ≈)">{bars.map(([l, v, c], i) => { const w = 560 * v / 1.143 * prog(s, T('f840') + 0.5 + i * 0.7, 0.7); return <g key={l} transform={`translate(40 ${110 + i * 115})`}><rect width={w} height={80} rx={12} fill={c} stroke={INK} strokeWidth={5} /><text x={14} y={52} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{l}</text><text x={w + 14} y={56} fontFamily="Anton, Impact" fontSize={46} fill="#fff">{v.toFixed(2)}</text></g>; })}
        <text x={40} y={450} fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#cfd8e8">only Social Security costs more</text></Panel>}
      {ph === 3 && <g><IOU x={830} y={380} s={1.8} r={-6} amt="LOW %" c="#e8e8e8" /><Big x={1060} y={400} t={T('f841') + 2} text="→" c="#fff" size={120} /><IOU x={1300} y={380} s={1.8} r={6} amt="HIGHER %" c="#ffe2dc" />
        {s > W('f841', 'Same debt') && <Big x={1060} y={640} t={W('f841', 'Same debt')} text="SAME DEBT, BIGGER BILL" c={RED} size={76} />}</g>}
    </g>} ov={{t811: {p: 'headGrab', e: 'shock'}, r809: {p: 'point', e: 'focused'}, b807: {fp: 'shrug', fe: 'laugh'}}} />; };

// ================= CH9 – like a credit card? =================
export const Ch9: React.FC = () => { const {s} = useSec(); const ph = s < T('f843') ? 0 : s < T('f844') ? 1 : s < T('f845') ? 2 : s < T('f846') ? 3 : 4;
  return <Chapter from="f842" to="f847" n={9} year="💳" title="IS IT LIKE A CREDIT CARD?" color={PINK} bg={<Paint bg="linear-gradient(#2a1a3a 0%, #3a2a5a 100%)" />} floor={['#22163a', '#3a2a5a']}
    vis={<g>
      {ph <= 1 && <g><text x={830} y={180} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={PINK}>YOUR CARD</text><text x={1300} y={180} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={BLUE}>THE USA</text>
        {ph === 1 && [['borrows in its OWN money', W('f843', 'Difference one')], ['never "dies"', W('f843', 'Difference two')], ['rolls old IOUs into new ones', W('f843', 'rolling')]].map(([x, t], i) => <g key={x as string}><Sign x={830} y={300 + i * 120} text="❌" w={120} size={48} c="#ffe2dc" t={t as number} /><Sign x={1300} y={300 + i * 120} text={'✅ ' + x} w={520} size={30} c="#eef8ee" t={t as number} /></g>)}</g>}
      {ph === 2 && <Panel x={660} y={150} w={840} h={440} c={RED} title="THE DANGER ZONE"><g transform="translate(40 60)"><LineDraw pts={[[20, 320], [200, 280], [400, 220], [600, 140], [760, 50]]} t={T('f844') + 0.5} d={2.5} color={RED} w={10} /><LineDraw pts={[[20, 320], [200, 295], [400, 265], [600, 235], [760, 200]]} t={T('f844') + 1} d={2.5} color={G} w={10} />
        <text x={760} y={40} textAnchor="end" fontFamily="Anton, Impact" fontSize={40} fill={RED}>DEBT</text><text x={760} y={250} textAnchor="end" fontFamily="Anton, Impact" fontSize={40} fill={G}>ECONOMY</text></g></Panel>}
      {ph === 3 && <g><Big x={1060} y={230} t={T('f845')} text="DEBT ≈ 1 YEAR OF THE WHOLE ECONOMY" c="#fff" size={56} />
        <g transform="translate(1060 440)"><rect x={-240} y={-110} width={480} height={220} rx={20} fill="#fffdf4" stroke={INK} strokeWidth={8} /><text x={-110} y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill="#9fb4d8">AAA</text><text x={40} y={30} fontFamily="Anton, Impact" fontSize={70} fill={INK}>→</text><text x={170} y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={100} fill={RED}>Aa1</text></g>
        {s > W('f845', 'Moody') && <g transform={`translate(1240 600) rotate(-10) scale(${pop(s, W('f845', 'Moody'))})`}><rect x={-190} y={-40} width={380} height={80} rx={10} fill="none" stroke={RED} strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily="Anton, Impact" fontSize={46} fill={RED}>MOODY'S · MAY 2025</text></g>}</g>}
      {ph === 4 && <g transform="translate(1060 0)"><rect x={-300} y={180} width={600} height={30} fill={RED} stroke={INK} strokeWidth={5} /><text y={160} textAnchor="middle" fontFamily="Anton, Impact" fontSize={54} fill={RED}>DEBT CEILING $41.1T</text>
        <rect x={-160} y={210 + 30 * (1 - prog(s, T('f846') + 2, 2))} width={320} height={460 - 30 * (1 - prog(s, T('f846') + 2, 2))} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={480} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill={INK}>$40.85T</text>
        {s > W('f846', 'two hundred fifty') && <Big x={0} y={780} t={W('f846', 'two hundred fifty')} text="ONLY ≈ $250B LEFT" c="#fff" size={64} />}</g>}
    </g>} ov={{t812: {p: 'shrug', e: 'worried'}, r810: {p: 'present', e: 'smirk'}, r811: {p: 'point', e: 'focused'}}} />; };

// ================= CH10 – what it means for you =================
const YOU: [string, string, string, string][] = [['f848', '1', 'RATES CAN RISE', '🚗 car · 🏠 mortgage · 💳 card'], ['f849', '2', 'TAXES & SPENDING', 'less for schools · less for roads'], ['f850', '3', 'A SAFE TOOL', 'T-bills · money market · savings bonds']];
export const Ch10: React.FC = () => { const {s} = useSec();
  return <Chapter from="f847" to="f851" n={10} year="👛" title="WHAT IT MEANS FOR YOU" color={GOLD} bg={<Paint bg="linear-gradient(#0e2a24 0%, #06140f 100%)" />} floor={['#0e241e', '#1e443a']}
    vis={<g>{YOU.map(([id, n, h, sub], i) => s > T(id) && <g key={id} transform={`translate(${740 + i * 320} 380) scale(${pop(s, T(id))})`}><rect x={-145} y={-210} width={290} height={420} rx={24} fill="rgba(8,10,16,0.92)" stroke={[RED, PURPLE, G][i]} strokeWidth={7} />
      <text y={-90} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={[RED, PURPLE, G][i]}>{n}</text><text y={10} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill="#fff">{h}</text>
      {sub.split(' · ').map((x, k) => <text key={x} y={70 + k * 42} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={25} fill="#cfd8e8">{x}</text>)}</g>)}</g>}
    ov={{r812: {p: 'present', e: 'happy'}, t813: {p: 'point', e: 'smirk'}}} />; };

// ================= RECAP =================
const RULES: [string, string][] = [['f851', '1 · Debt = millions of IOUs (Treasuries) ≈ $40.85T'], ['f852', '2 · ≈ 1/5 owed to its own trust funds'], [W('f852', 'Rule three') as unknown as string, '3 · The Fed holds ≈ $4.5T'], ['f853', '4 · Foreign < 1/3 · Japan #1 · China #3 (≈ 1.4%)'], ['f854', '5 · Americans own ≈ 3/4'], [W('f854', 'rule six') as unknown as string, '6 · Real danger: the interest bill (> $1T/yr)']];
export const Recap: React.FC = () => { const {s} = useSec(); const tt = (k: string) => typeof k === 'number' ? k as number : T(k);
  return <Chapter from="f851" to="t814" year="✅" title="QUICK RECAP" n={11} color={G} bg={<Paint bg="linear-gradient(#fff4dc 0%, #f4dcae 100%)" />} floor={['#b8925a', '#d8b27a']}
    vis={<g transform="translate(1080 130)">{RULES.map(([id, l], i) => { const t = tt(id); return s > t - 0.1 && <g key={l} transform={`translate(0 ${i * 92}) scale(${pop(s, t - 0.1)})`}><rect x={-440} y={0} width={880} height={76} rx={14} fill="rgba(20,14,8,0.9)" stroke={GOLD} strokeWidth={5} /><text y={51} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{l}</text></g>; })}</g>} />; };

// ================= OUTRO =================
export const Outro: React.FC = () => { const {s} = useSec();
  return <Chapter from="t814" bg={<><Paint bg="linear-gradient(#ff9a5a 0%, #ffd09a 45%, #fff0d0 70%)" /><Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{[-150, 250, 650, 1050, 1450, 1850, 2250].map((x, i) => <House key={x} x={x} y={640} s={0.9} c={['#f0d8b8', '#c9d8e8', '#d8e8c4', '#f0d8c8'][i % 4]} roof={['#a8543a', '#5a6a8a', '#6a8a4a'][i % 3]} />)}</svg></Depth></>} floor={['#8a6a4a', '#b08a5a']}
    vis={<g>
      {s < T('r813') && <g>{['MOM ✅', 'BRO ✅', 'PIGGY ✅'].map((x, i) => <g key={x} transform={`translate(${820 + i * 250} 330)`}><IOU x={0} y={0} s={1.1} r={-6 + i * 6} amt={x} /><g transform={`scale(${pop(s, T('t814') + 0.8 + i * 1.2)})`}><text y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={G} stroke={INK} strokeWidth={5} paintOrder="stroke" transform="rotate(-14)">PAID</text></g></g>)}</g>}
      {s >= T('r813') && s < T('f855') && <g transform="translate(1060 360)"><rect x={-180} y={-60} width={360} height={190} rx={10} fill="#3a6aa8" stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">MATH 📐</text><rect x={-140} y={-110} width={110} height={70} fill="#eef4e0" stroke={INK} strokeWidth={4} transform="rotate(-8)" /></g>}
      {s >= T('f855') && s < T('f856') && <Pie x={1060} y={400} r={200} t={T('f855') - 0.6} />}
      {s >= T('f856') && s < T('f857') && <g><rect x={980} y={460} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={1110} y={380} s={1.8} /><IOU x={1110} y={250} s={0.9} r={-5} amt="1 CRUMB" /><Sign x={1110} y={690} text="MY BIGGEST LENDER: THE MOTH" w={560} size={32} c="#fffdf4" t={T('f856') + 3} /></g>}
      {s > T('f857') + 1.2 && <g transform={`translate(1080 260) scale(${pop(s, T('f857') + 1.2)})`}><rect x={-330} y={-60} width={660} height={110} rx={18} fill="#ff0033" stroke="#fff" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#fff">LIKE & SUBSCRIBE ▶</text></g>}
    </g>} ov={{t814: {p: 'armsUp', e: 'happy'}, r813: {p: 'present', e: 'smirk'}, b808: {fp: 'shrug', fe: 'laugh'}}} />; };
