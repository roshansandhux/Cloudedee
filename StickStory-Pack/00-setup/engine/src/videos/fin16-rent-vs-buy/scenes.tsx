// fin16 scenes – "Renting vs Buying a House: Which Is Smarter?" – each chapter a new painted location + its own animated graphic.
// Built on Chapter.tsx (auto speaker slot keeps every speaker on screen). Example numbers are labelled examples. Fictional characters only.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {clamp, Depth, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Tag} from '../../styles/stickstory/fx';
import {LineDraw} from '../ai-trillion-day/kit';
import {Block, Card, G, GOLD, Homer, House, INK, Moth, RED, Sign, T, useTalk, W} from './kit';
import {Chapter, Paint} from './Chapter';

const BLUE = '#47d7ff';
const Big: React.FC<{x: number; y: number; t: number; t2?: number; text: string; c?: string; size?: number; sub?: string}> = ({x, y, t, t2 = 1e9, text, c = GOLD, size = 120, sub}) => { const {s} = useSec(); if (s < t || s > t2) return null; const p = prog(s, t, 0.35, Easing.out(Easing.back(1.6)));
  return <g transform={`translate(${x} ${y}) scale(${p})`}><text textAnchor="middle" fontFamily="Anton, Impact" fontSize={size} fill={c} stroke={INK} strokeWidth={size * 0.07} paintOrder="stroke">{text}</text>{sub && <text y={size * 0.5} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{sub}</text>}</g>; };
const Panel: React.FC<{x: number; y: number; w: number; h: number; c?: string; title?: string; children?: React.ReactNode}> = ({x, y, w, h, c = GOLD, title, children}) => <g transform={`translate(${x} ${y})`}>
  <rect width={w} height={h} rx={18} fill="rgba(8,10,16,0.9)" stroke={c} strokeWidth={5} />{title && <text x={28} y={46} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{title}</text>}{children}</g>;
const Street: React.FC<{sky: string; tint?: string}> = ({sky, tint = '#e8c8a0'}) => <><Paint bg={sky} /><Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{[-150, 250, 650, 1050, 1450, 1850, 2250].map((x, i) => <House key={x} x={x} y={640} s={0.9} c={[tint, '#c9d8e8', '#d8e8c4', '#f0d8c8'][i % 4]} roof={['#a8543a', '#5a6a8a', '#6a8a4a'][i % 3]} />)}</svg></Depth></>;

// ================= OPEN =================
export const OpenScene: React.FC = () => { const {s} = useSec(); const ht = useTalk('homer');
  return <Chapter from="f701" to="f704" bg={<Street sky="linear-gradient(#8ac8ff 0%, #e8f6ff 70%)" />} floor={['#6aa85a', '#8ac87a']} slotX={1760}
    vis={<g><Homer x={1120} y={560} s={0.62} talk={s < T('h701') - 0.4 ? 0 : ht} sale />{s > T('h701') - 0.4 ? null : null}
      <Sign x={760} y={420} text="OPEN HOUSE" w={300} size={40} c="#fffdf4" t={0.3} r={-6} />
      {s > W('t701', 'three thousand') - 0.4 && s < T('f702') && <Big x={1120} y={170} t={W('t701', 'three thousand') - 0.2} text="≈ $3,040 / MONTH" c={RED} size={110} />}
      {s > T('f702') && s < T('f703') && <Big x={1120} y={170} t={T('f702')} text="HOME SALES: RECORD LOW" c={GOLD} size={84} />}</g>}
    over={s > T('f703') && s < T('h701') && <div style={{position: 'absolute', left: 0, right: 0, top: 28, textAlign: 'center'}}><span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill'}}>RENT </span><span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', background: RED, padding: '0 20px', borderRadius: 10, border: '6px solid #000'}}>OR BUY?</span></div>}
    ov={{h701: {fp: 'idle', fe: 'laugh'}}} />; };

// ================= INTRO =================
export const Intro: React.FC = () => { const {s} = useSec(); const agenda = s >= T('f705');
  const board = <>
    <Paint bg="radial-gradient(ellipse at 40% 40%, #3a4a1a 0%, #0c1008 75%)" />
    <div style={{position: 'absolute', left: 560, top: 60, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: '0 0 20px #e8a42a, 0 0 50px #e8a42a'}}>FINNOMICS</div>
    <div style={{position: 'absolute', left: 900, top: 190, width: 880, height: 560, borderRadius: 20, background: '#0c1008', border: `10px solid ${GOLD}`}}>
      {!agenda && <svg width={860} height={540} style={{position: 'absolute'}}><rect x={300} y={290} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={430} y={220} s={2.2} /><text x={430} y={500} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={GOLD}>my room's rent: dishes</text></svg>}
      {agenda && <div style={{padding: '14px 44px', fontFamily: S.hand, fontWeight: 700, fontSize: 36, color: '#fff', lineHeight: 1.32}}>{['🥶 why nobody is BUYING', '🔒 the golden HANDCUFFS', '🏠 what a house REALLY costs', '🏦 where your payment GOES', '💸 money you need UP FRONT', '🔑 what renting costs', '🗑️ "throwing money away"?', '📏 the 5% RULE', '🏁 the 10-year RACE', '✅ your CHECKLIST'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f705') + 0.3 + i * 0.6, 0.3)}}>{x}</div>)}</div>}
    </div></>;
  return <Chapter from="f704" to="f707" bg={board} floor={['#2a3010', '#4a5420']} ov={{f704: {fp: 'present', fe: 'happy'}, f706: {fp: 'armsUp', fe: 'happy'}}}
    over={s > W('f704', 'not financial') && s < T('f705') && <Tag x={70} y={300} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f704', 'not financial') + 0.1} cps={24} color={RED} size={40} />} />; };

// ================= CH1 – why nobody is buying =================
export const Ch1: React.FC = () => { const {s} = useSec(); const age = s >= T('f712'); const rate = s >= T('f709') && !age;
  return <Chapter from="f707" to="f713" n={1} year="2026" title="WHY IS NOBODY BUYING?" color={BLUE} bg={<Street sky="linear-gradient(#5a7aa8 0%, #c8d8e8 70%)" tint="#d8d0c0" />} floor={['#5a6a5a', '#7a8a7a']}
    vis={<g>
      {s < T('f709') && <Panel x={640} y={150} w={880} h={480} c={RED} title="SIGNED CONTRACTS TO BUY (INDEX)"><LineDraw pts={[[60, 120], [200, 150], [340, 200], [480, 210], [620, 290], [760, 380], [840, 420]]} t={T('f707') + 2.5} d={2.5} color={RED} w={10} />
        {s > W('f707', 'record low') && <text x={840} y={400} textAnchor="end" fontFamily="Anton, Impact" fontSize={60} fill="#fff">63.0 · RECORD LOW</text>}{s > T('f708') && <text x={460} y={460} textAnchor="middle" fontFamily="Anton, Impact" fontSize={52} fill={GOLD}>−17% vs a year ago</text>}</Panel>}
      {rate && <g><Panel x={640} y={150} w={880} h={420} c={GOLD} title="30-YEAR MORTGAGE RATE"><text x={220} y={270} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill="#9fb4d8">6.3%</text><text x={220} y={330} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#cfd8e8">a year ago</text>
        <text x={440} y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill="#fff">→</text><text x={660} y={270} textAnchor="middle" fontFamily="Anton, Impact" fontSize={120} fill={RED}>7.3%</text><text x={660} y={330} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#cfd8e8">Nov 2026</text></Panel>
        {s > T('f710') && <Sign x={1080} y={660} text="TYPICAL HOME: $416,700" w={560} size={40} c="#fffdf4" t={T('f710')} />}</g>}
      {age && <Big x={1080} y={430} t={T('f712')} text="AGE 40" c={GOLD} size={220} sub="typical first-time buyer · a record" />}
    </g>} ov={{t702: {p: 'shrug', e: 'confused'}, t703: {p: 'headGrab', e: 'shock'}}} />; };

// ================= CH2 – golden handcuffs =================
export const Ch2: React.FC = () => { const {s} = useSec();
  return <Chapter from="f713" to="f717" n={2} year="🔒" title="THE GOLDEN HANDCUFFS" color={GOLD} bg={<Paint bg="linear-gradient(#3a2a4a 0%, #1a1224 100%)" />} floor={['#2a1e34', '#4a3a5a']} homerC="#d8c8e8"
    vis={<g>
      {s < T('f715') && <g transform="translate(1080 420)"><House x={0} y={150} s={1.4} c="#d8c8e8" /><g stroke={GOLD} strokeWidth={18} fill="none" style={{filter: `drop-shadow(0 0 16px ${GOLD})`}}><circle cx={-90} cy={-120} r={50} /><circle cx={90} cy={-120} r={50} /><path d="M-40,-120 L40,-120" /></g>
        <text y={-210} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">3% MORTGAGE</text></g>}
      {s >= T('f715') && <g>{[['3%', '$1,349', G, 0], ['7.2%', '$2,172', RED, 1]].map(([r, v, c, i]) => <g key={r as string} transform={`translate(${780 + (i as number) * 520} 400) scale(${prog(s, T('f715') + (i as number) * 1.5, 0.35, Easing.out(Easing.back(1.6)))})`}><rect x={-220} y={-170} width={440} height={340} rx={24} fill="rgba(8,10,16,0.9)" stroke={c as string} strokeWidth={6} /><text y={-80} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={c as string}>{r}</text><text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={100} fill="#fff">{v}</text><text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#cfd8e8">/ month · $320,000 loan</text></g>)}
        {s > W('f715', 'over eight') && <Big x={1040} y={720} t={W('f715', 'over eight')} text="+$820 / MONTH" c={RED} size={80} />}</g>}
    </g>} ov={{t704: {p: 'facepalm', e: 'laugh'}}} />; };

// ================= CH3 – what buying really costs =================
export const Ch3: React.FC = () => { const {s} = useSec(); const x0 = 700, w = 760;
  return <Chapter from="f717" to="f725" n={3} year="🏠" title="WHAT BUYING REALLY COSTS" color={GOLD} bg={<Paint bg="linear-gradient(#f4e6c8 0%, #d8c49c 100%)" />} floor={['#a88a5a', '#c8a87a']}
    vis={<g>
      {s < T('f719') && <g><House x={1080} y={560} s={1.4} /><Big x={1080} y={200} t={T('f717') + 2.3} text="$400,000" c={GOLD} size={110} sub="example house" />{s > T('f718') && <Sign x={1080} y={690} text="20% DOWN = $80,000 · LOAN $320,000 @ 7.2%" w={860} size={30} c="#fffdf4" t={T('f718')} />}</g>}
      {s >= T('f719') && <g><Block x={x0} y={560} w={w} h={110} c="#3f6ad8" label="MORTGAGE" v="$2,172" t={T('f719')} /><Block x={x0} y={440} w={w} h={110} c="#9b6bff" label="PROPERTY TAX" v="$333" t={T('f720')} />
        <Block x={x0} y={320} w={w} h={110} c="#2fa89a" label="INSURANCE" v="$200" t={W('f721', 'insurance')} /><Block x={x0} y={200} w={w} h={110} c="#e8742a" label="REPAIRS (~1%)" v="$333" t={T('f722')} />
        {s > T('f723') && <Big x={x0 + w / 2} y={140} t={T('f723')} text="≈ $3,040 / MONTH" c={RED} size={90} />}</g>}
    </g>} ov={{t705: {p: 'shrug', e: 'confused'}}} />; };

// ================= CH4 – where your payment goes =================
export const Ch4: React.FC = () => { const {s} = useSec(); const yr1 = s >= T('f727') && s < T('f729');
  return <Chapter from="f725" to="f731" n={4} year="🏦" title="WHERE YOUR PAYMENT GOES" color={BLUE} bg={<Paint bg="linear-gradient(#1a2a4a 0%, #0a1222 100%)" />} floor={['#1a2232', '#2a3a52']}
    vis={<g>
      {s < T('f727') && <g transform="translate(1080 400)">{s > T('f726') && <g><circle r={210} fill={RED} stroke={INK} strokeWidth={8} /><path d="M0,0 L0,-210 A210,210 0 0 1 120,-172 Z" fill={G} stroke={INK} strokeWidth={8} /><text x={-40} y={20} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff">INTEREST</text><text x={170} y={-230} fontFamily="Anton, Impact" fontSize={44} fill={G}>PRINCIPAL</text></g>}</g>}
      {yr1 && <Panel x={640} y={170} w={880} h={420} c={RED} title="YEAR 1 OF THE EXAMPLE LOAN">{[['INTEREST', 22900, RED], ['PRINCIPAL', 3100, G]].map(([l, v, c], i) => { const ww = 780 * (v as number) / 22900 * prog(s, T('f727') + 0.5 + i * 1.4, 0.8); return <g key={l as string} transform={`translate(40 ${110 + i * 150})`}><rect width={ww} height={90} rx={12} fill={c as string} stroke={INK} strokeWidth={5} /><text x={12} y={-12} fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#fff">{l}</text><text x={Math.max(ww, 200) + 16} y={62} fontFamily="Anton, Impact" fontSize={56} fill="#fff">${(v as number).toLocaleString('en-US')}</text></g>; })}</Panel>}
      {s >= T('f729') && <Panel x={640} y={170} w={880} h={420} c={GOLD} title="OVER 30 YEARS">{[['HOUSE PRICE', 400000, '#9fb4d8'], ['TOTAL INTEREST', 462000, RED]].map(([l, v, c], i) => { const hh = 280 * (v as number) / 462000 * prog(s, T('f729') + 0.5 + i * 1.2, 0.8); return <g key={l as string} transform={`translate(${220 + i * 420} 380)`}><rect x={-110} y={-hh} width={220} height={hh} rx={12} fill={c as string} stroke={INK} strokeWidth={5} /><text y={-hh - 14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={48} fill="#fff">${Math.round((v as number) / 1000)}K</text><text y={32} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#cfd8e8">{l}</text></g>; })}</Panel>}
    </g>} ov={{t706: {p: 'headGrab', e: 'shock'}, r705: {p: 'point', e: 'smirk'}}} />; };

// ================= CH5 – upfront money =================
export const Ch5: React.FC = () => { const {s} = useSec();
  return <Chapter from="f731" to="f736" n={5} year="💸" title="MONEY YOU NEED UP FRONT" color={G} bg={<Paint bg="linear-gradient(#e8f4e8 0%, #b8d8b8 100%)" />} floor={['#6a9a6a', '#8aba8a']}
    vis={<g>
      <Block x={700} y={560} w={760} h={110} c="#3f6ad8" label="DOWN PAYMENT" v="$80,000" t={T('f732')} /><Block x={700} y={440} w={760} h={110} c="#9b6bff" label="CLOSING COSTS (~3%)" v="$12,000" t={T('f733')} />
      {s > T('f734') && <g transform="translate(1080 300)"><rect x={-100} y={-120} width={200} height={170} rx={30} fill="rgba(200,240,255,0.5)" stroke={INK} strokeWidth={6} /><rect x={-80} y={-150} width={160} height={40} rx={10} fill="#a8743a" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={INK}>EMERGENCY</text><text y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={INK}>FUND</text></g>}
      {s > T('f735') && <Big x={1080} y={150} t={T('f735')} text="≈ $92,000 TO START" c={RED} size={84} />}
      {s > W('f732', 'nine percent') && s < T('f733') && <Sign x={1080} y={360} text="typical first-time buyer: ~9% down" w={640} size={32} c="#fffdf4" t={W('f732', 'nine percent')} />}
    </g>} ov={{t707: {p: 'armsUp', e: 'shock'}, h706: {}}} homerC="#f0d8c8" />; };

// ================= CH6 – what renting costs =================
export const Ch6: React.FC = () => { const {s} = useSec();
  return <Chapter from="f736" to="f740" n={6} year="🔑" title="WHAT RENTING REALLY COSTS" color="#ff7ad9" bg={<Paint bg="linear-gradient(#3a2a5a 0%, #1a1230 100%)" />} floor={['#2a2040', '#4a3a6a']}
    vis={<g>
      <Depth d={1}><g /></Depth>
      {s < T('f738') && <g><Big x={1080} y={300} t={T('f737')} text="$2,300 / MONTH" c="#ff7ad9" size={110} sub="example rent · similar house" />{s > T('t708') && <Sign x={1080} y={460} text="+ renters insurance ≈ $15–20" w={560} size={34} c="#fffdf4" t={T('t708') + 1} />}</g>}
      {s >= T('f738') && s < T('f739') && <Panel x={680} y={170} w={800} h={400} c={RED} title="RENT USUALLY RISES (example +3%/yr)">{[2300, 2369, 2440, 2513, 2589].map((v, i) => { const h = (40 + (v - 2300) * 0.8) * prog(s, T('f738') + 0.4 + i * 0.3, 0.4); return <g key={i} transform={`translate(${90 + i * 150} 370)`}><rect x={-50} y={-h} width={100} height={h} rx={8} fill="#ff7ad9" stroke={INK} strokeWidth={4} /><text y={-h - 10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff">${v.toLocaleString('en-US')}</text></g>; })}</Panel>}
      {s >= T('f739') && <g>{['✅ small deposit, not $92,000', '✅ move for a new job', '✅ landlord fixes the roof', '❌ no ownership at the end'].map((x, i) => <Sign key={x} x={1080} y={230 + i * 100} text={x} w={680} size={36} c={i === 3 ? '#ffe2dc' : '#eef8ee'} t={T('f739') + 0.5 + i * 0.8} />)}</g>}
    </g>} ov={{t708: {p: 'present', e: 'happy'}, r707: {p: 'shrug', e: 'laugh'}}} />; };

// ================= CH7 – throwing money away? =================
const Bucket: React.FC<{x: number; y: number; label: string; c: string; t: number; leak?: boolean}> = ({x, y, label, c, t, leak = true}) => { const {s} = useSec(); if (s < t) return null; const p = prog(s, t, 0.3, Easing.out(Easing.back(1.6)));
  return <g transform={`translate(${x} ${y}) scale(${p})`} stroke={INK} strokeWidth={6}><path d="M-90,-80 L90,-80 L70,80 L-70,80Z" fill={c} /><text y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff" stroke="none">{label}</text>
    {leak && [0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 30} cy={100 + ((s * 120 + i * 40) % 90)} r={8} fill="#7fd46a" stroke="none" />)}</g>; };
export const Ch7: React.FC = () => { const {s} = useSec();
  return <Chapter from="f740" to="f745" n={7} year="🗑️" title={'"THROWING MONEY AWAY"?'} color={RED} bg={<Paint bg="linear-gradient(#e8e0d0 0%, #c8bca4 100%)" />} floor={['#8a7a5a', '#a89a7a']}
    vis={<g>
      <Bucket x={760} y={300} label="RENT" c="#ff7ad9" t={T('f740') + 2.4} />
      <Bucket x={1010} y={300} label="INTEREST" c={RED} t={W('f742', 'mortgage interest')} /><Bucket x={1260} y={300} label="TAX" c="#9b6bff" t={W('f742', 'property tax')} />
      <Bucket x={1010} y={560} label="INSURANCE" c="#2fa89a" t={W('f742', 'insurance')} /><Bucket x={1260} y={560} label="REPAIRS" c="#e8742a" t={W('f742', 'repairs')} />
      {s > T('f743') && <g transform="translate(760 580)"><Bucket x={0} y={0} label="PRINCIPAL" c={G} t={T('f743')} leak={false} /><text y={130} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#1a4a2a">+ home value growth</text></g>}
      {s > T('f744') && <Big x={1010} y={150} t={T('f744')} text="WHAT DO YOU DO WITH THE DIFFERENCE?" c={GOLD} size={64} />}
    </g>} ov={{t709: {p: 'shrug', e: 'laugh'}, r708: {p: 'present', e: 'focused'}}} />; };

// ================= CH8 – the 5% rule =================
export const Ch8: React.FC = () => { const {s} = useSec();
  const rows: [string, string, string][] = [['f746', '$400,000 × 5%', ''], ['f747', '= $20,000 / year', ''], [W('f747', 'divide') as unknown as string, '÷ 12 = $1,667 / month', '']];
  return <Chapter from="f745" to="f750" n={8} year="5%" title="THE 5% RULE" color={GOLD} bg={<Paint bg="linear-gradient(#0e2a2a 0%, #041414 100%)" />} floor={['#0e2424', '#1e4444']}
    vis={<g>
      <Panel x={660} y={140} w={860} h={500} c={GOLD} title="QUICK CHECK (rule of thumb)">
        {s > T('f746') && <text x={430} y={150} textAnchor="middle" fontFamily="Anton, Impact" fontSize={84} fill="#fff">$400,000 × 5%</text>}
        {s > W('f747', 'twenty thousand') && <text x={430} y={260} textAnchor="middle" fontFamily="Anton, Impact" fontSize={76} fill={GOLD}>= $20,000 / year</text>}
        {s > W('f747', 'divide') && <text x={430} y={370} textAnchor="middle" fontFamily="Anton, Impact" fontSize={76} fill={G}>≈ $1,667 / month</text>}
        {s > T('f748') && <text x={430} y={460} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#cfd8e8">rent below this? renting may be cheaper</text>}</Panel>
      {s > T('f749') && <Sign x={1090} y={720} text="AT 7%+ RATES, REAL COST IS HIGHER THAN 5%" w={880} size={32} c="#ffe2dc" t={T('f749')} />}
    </g>} ov={{t710: {p: 'armsUp', e: 'laugh'}}} />; void rows; };

// ================= CH9 – the 10-year race =================
export const Ch9: React.FC = () => { const {s} = useSec(); const go = T('f754') + 1.2; const end = T('f755');
  const p = 0.92 * prog(s, go, Math.max(1, end - go), Easing.inOut(Easing.cubic)); const showOwner = s > T('f755'); const showRent = s > T('f756');
  return <Chapter from="f750" to="f758" n={9} year="🏁" title="THE 10-YEAR RACE" color={G} bg={<Paint bg="linear-gradient(#6ab4f0 0%, #d8f0ff 60%)" />} floor={['#4a9a4a', '#6aba6a']} homerC="#f0d8c8"
    vis={<g>
      <g transform="translate(640 230)">{[0, 1].map((i) => <g key={i} transform={`translate(0 ${i * 190})`}><rect width={900} height={150} rx={20} fill={i ? '#ffe2f4' : '#e8f0ff'} stroke={INK} strokeWidth={6} />{Array.from({length: 10}, (_, k) => <line key={k} x1={80 + k * 82} y1={10} x2={80 + k * 82} y2={140} stroke="#c8c8d8" strokeWidth={3} />)}
        <text x={20} y={-14} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK}>{i ? 'RENTER (invests the difference)' : 'BUYER ($400K house)'}</text>
        <g transform={`translate(${60 + p * 760} 75)`}>{i ? <g stroke={INK} strokeWidth={5}><circle r={42} fill="#ff7ad9" /><text y={14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={40} fill="#fff" stroke="none">R</text></g> : <House x={0} y={40} s={0.32} />}</g>
        <text x={860} y={50} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#5a5a6a">YEAR {Math.round(p * 10)}</text></g>)}
        {showOwner && <text x={420} y={110} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill="#1a3a8a">≈ $229K</text>}{showRent && <text x={420} y={300} textAnchor="middle" fontFamily="Anton, Impact" fontSize={60} fill="#a8106a">≈ $283K</text>}</g>
      {s > T('f753') && s < T('f755') && <Sign x={1090} y={680} text="EXAMPLE: home +3%/yr · investments +7%/yr · rent +3%/yr · selling fees 6%" w={980} size={26} c="#fffdf4" t={T('f753')} />}
      {s > T('t712') && <g transform="translate(1090 700)"><path d="M-60,-80 L60,-80 L40,0 Q0,30 -40,0Z" fill={GOLD} stroke={INK} strokeWidth={6} /><rect x={-50} y={20} width={100} height={30} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill={INK}>RENTED</text></g>}
    </g>} ov={{t711: {p: 'present', e: 'happy'}, t712: {p: 'armsUp', e: 'laugh'}, r710: {p: 'point', e: 'smirk'}}} />; };

// ================= CH10 – the twist =================
export const Ch10: React.FC = () => { const {s} = useSec();
  const cards: [string, string, string, string, string][] = [['f759', 'RENTER SPENDS THE DIFFERENCE', 'BUYER ≈ $229K', 'RENTER ≈ $0 extra', 'BUYER WINS'], ['f761', 'RENT IS $2,800', 'BUYER ≈ $229K', 'RENTER ≈ $185K', 'BUYER WINS'], ['f762', 'HOMES +4% · STOCKS +6%', '10 YRS: $281K vs $266K', '20 YRS: $638K vs $510K', 'BUYER WINS']];
  const idx = s < T('f761') ? 0 : s < T('f762') ? 1 : 2;
  return <Chapter from="f758" to="f764" n={10} year="🔄" title="THE TWIST" color="#ff9a3c" bg={<Paint bg="linear-gradient(#4a1a0a 0%, #1a0804 100%)" />} floor={['#3a1a0a', '#5a2a14']}
    vis={<g>
      {s > T('f759') && s < T('f763') && (() => { const [id, a, b, c, w] = cards[idx]; return <g key={id} transform={`translate(1080 400) scale(${prog(s, T(id), 0.35, Easing.out(Easing.back(1.6)))})`}><rect x={-420} y={-220} width={840} height={440} rx={24} fill="rgba(10,6,4,0.92)" stroke="#ff9a3c" strokeWidth={6} />
        <text y={-140} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#ff9a3c">TWIST {idx + 1}: {a}</text><text y={-40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill="#9fb4ff">{b}</text><text y={50} textAnchor="middle" fontFamily="Anton, Impact" fontSize={64} fill="#ff9ad8">{c}</text><text y={160} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={G}>{w}</text></g>; })()}
      {s > T('f763') && <Big x={1080} y={400} t={T('f763')} text="IT DEPENDS" c={GOLD} size={170} sub="price vs rent · how long you stay · rates · do you invest?" />}
    </g>} ov={{t713: {p: 'shrug', e: 'laugh'}, r711: {p: 'point', e: 'smirk'}}} />; };

// ================= CH11 – the time rule =================
export const Ch11: React.FC = () => { const {s} = useSec();
  return <Chapter from="f764" to="f768" n={11} year="⏳" title="THE TIME RULE" color={BLUE} bg={<Paint bg="linear-gradient(#c8e0f0 0%, #8ab0d0 100%)" />} floor={['#5a7a9a', '#7a9aba']} homerC="#e8d8c8"
    vis={<g>
      {s < T('f766') && <g><Big x={1080} y={300} t={T('f765')} text="BUY + SELL ≈ 8–10%" c={RED} size={100} sub="closing costs + agent fees" /></g>}
      {s >= T('f766') && s < T('f767') && <Panel x={680} y={170} w={800} h={420} c={RED} title="SELL AFTER 2 YEARS (example)">{[['BUYER', 85, '#3f6ad8'], ['RENTER', 124, '#ff7ad9']].map(([l, v, c], i) => { const h = 260 * (v as number) / 124 * prog(s, T('f766') + 1 + i * 1.5, 0.8); return <g key={l as string} transform={`translate(${230 + i * 340} 380)`}><rect x={-100} y={-h} width={200} height={h} rx={12} fill={c as string} stroke={INK} strokeWidth={5} /><text y={-h - 14} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff">${v}K</text><text y={32} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#cfd8e8">{l}</text></g>; })}</Panel>}
      {s >= T('f767') && <Big x={1080} y={380} t={T('f767')} text="STAY 5+ YEARS?" c={G} size={140} sub="if not, renting is usually safer" />}
    </g>} ov={{t714: {p: 'headGrab', e: 'shock'}, r712: {p: 'present', e: 'happy'}}} />; };

// ================= CH12 – not just money =================
export const Ch12: React.FC = () => { const {s} = useSec();
  return <Chapter from="f768" to="f771" n={12} year="❤️" title="IT'S NOT JUST ABOUT MONEY" color="#ff7ad9" bg={<Paint bg="linear-gradient(90deg, #f4e0c8 0%, #f4e0c8 50%, #c8e4f4 50%, #c8e4f4 100%)" />} floor={['#a89a7a', '#c8ba9a']}
    vis={<g>
      <text x={820} y={170} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill="#8a4a1a">BUYING</text><text x={1340} y={170} textAnchor="middle" fontFamily="Anton, Impact" fontSize={80} fill="#1a4a8a">RENTING</text>
      {['🏡 stability', '🎨 paint any wall', '🐕 sofa-size dog'].map((x, i) => <Sign key={x} x={820} y={290 + i * 110} text={x} w={420} size={36} c="#fffdf4" t={T('f769') + 0.5 + i * 0.8} />)}
      {['✈️ freedom to move', '🔧 no midnight repairs', '💵 less cash up front'].map((x, i) => <Sign key={x} x={1340} y={290 + i * 110} text={x} w={440} size={36} c="#fffdf4" t={T('f770') + 0.5 + i * 0.8} />)}
    </g>} ov={{t715: {p: 'headGrab', e: 'worried'}, r713: {p: 'present', e: 'happy'}, s702: {}, r714: {p: 'point', e: 'smirk'}}} />; };

// ================= CH13 – checklist =================
const CHECK: [string, string][] = [['f772', '1 · Will I stay 5+ years?'], ['f773', '2 · Can I afford the WHOLE monthly cost?'], ['r715', '3 · Down payment + closing + emergency fund?'], ['f774', '4 · Rent vs owning cost (5% rule → real math)'], ['t716', '5 · Will I really invest the difference?'], ['f775', '6 · Freedom or roots?']];
export const Ch13: React.FC = () => { const {s} = useSec();
  return <Chapter from="f771" to="t717" n={13} year="✅" title="YOUR RENT-OR-BUY CHECKLIST" color={G} bg={<Paint bg="linear-gradient(#fff4dc 0%, #f4dcae 100%)" />} floor={['#b8925a', '#d8b27a']}
    vis={<g transform="translate(1080 120)">{CHECK.map(([id, l], i) => s > T(id) - 0.1 && <g key={id} transform={`translate(0 ${i * 88}) scale(${prog(s, T(id) - 0.1, 0.3, Easing.out(Easing.back(1.6)))})`}><rect x={-420} y={0} width={840} height={74} rx={14} fill="rgba(20,14,8,0.9)" stroke={GOLD} strokeWidth={5} /><text y={50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#fff">{l}</text></g>)}
      {s > T('f776') && <text y={640} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#1a4a2a" stroke="#fff" strokeWidth={5} paintOrder="stroke">RENTING ISN'T FAILING. IT CAN BE SMART.</text>}</g>}
    ov={{t716: {p: 'present', e: 'laugh'}, r715: {p: 'point', e: 'focused'}}} />; };

// ================= OUTRO =================
export const Outro: React.FC = () => { const {s} = useSec();
  return <Chapter from="t717" bg={<Street sky="linear-gradient(#ff9a5a 0%, #ffd09a 45%, #fff0d0 70%)" tint="#f0d8b8" />} floor={['#8a6a4a', '#b08a5a']} homerC="#f0d8b8"
    vis={<g>
      {s > T('f777') && s < T('f778') && <Big x={1080} y={300} t={T('f777')} text="FITS YOUR NUMBERS + YOUR LIFE" c={GOLD} size={72} />}
      {s > T('f778') && <g><rect x={980} y={460} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={1110} y={420} s={1.8} /><Sign x={1110} y={680} text="RENT: $0 · PAID IN VIBES" w={460} size={32} c="#fffdf4" t={T('f778') + 1} /></g>}
      {s > T('f779') + 1.2 && <g transform={`translate(1080 200) scale(${prog(s, T('f779') + 1.2, 0.4, Easing.out(Easing.back(1.6)))})`}><rect x={-330} y={-60} width={660} height={110} rx={18} fill="#ff0033" stroke="#fff" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#fff">LIKE & SUBSCRIBE ▶</text></g>}
    </g>} ov={{t717: {p: 'armsUp', e: 'happy'}, r716: {p: 'present', e: 'happy'}}} />; };
export {Particles, interpolate, clamp, Card};
