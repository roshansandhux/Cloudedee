// short09 – "Why Companies Buy Their Own Shares" (9:16, ~73.5 s, Hope). Timed from words.json.
// Facts: 1 of 10 shares = 10%; after 2 shares are bought back and retired, 1 of 8 = 12.5%. Buybacks use company cash
// (return capital, reduce shares outstanding); overpaying destroys shareholder value; dividends are the other main way to return capital.
// S&P 500 buybacks 2024 ≈ $942.5B, a record (S&P Dow Jones Indices, Mar 2025).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOut, easeOutBack, easeIO} from '../../doc/lib';
import {Person} from '../../doc/Person';
import type {PersonLook} from '../../doc/Person';
import {W, sec, Wd, SP, VSvg, Fade} from '../doc02-squid/short1/vkit';
import {makeCaptions, Glow, Motes, Head, Tag, shake, Progress, VignetteV, YEL, INK2} from '../shortkit/sk';
import WORDS from './words.json';

export const SHORT09_DUR = Math.round(73.5 * 30);
const WD = WORDS as Wd[];
const RED = '#e8432e', CHE = '#ffcf5a', CRUST = '#d99a4a', GRN = '#3fcf6a', CREAM = '#fff3dc', BLUE = '#4a8ef0', GOLD = '#ffc93c';
const Captions = makeCaptions(WD, {
  hi: ['pizza', 'millions', 'itself', 'pointless', 'biggest', 'companies', 'shares', 'share', 'cash', 'buy', 'back', 'retire', 'eight', 'changed', 'ownership', 'buyback', 'buybacks', 'shareholders', 'catch', 'free', 'destroy', 'dividends', 'flexible', 'capital', 'slice', 'bigger', 'valuable', 'increased', 'percent', 'ten', 'one', 'two'],
  red: ['catch', 'destroy', 'pointless'],
  brk: ['itself', 'right', 'that', 'shares', 'share', 'company', 'cash', 'them', 'remain', 'changed', 'percent', 'anything', 'increased', 'buyback', 'shareholders', 'catch', 'money', 'shares', 'value', 'dividends', 'capital', 'bigger', 'valuable'],
  merge: [[['ten', 'percent'], '10%'], [['twelve', 'and', 'a', 'half', 'percent'], '12.5%']],
});
const YOU: PersonLook = {hair: 'short', hairColor: '#2a1a12', outfit: 'shirt', top: BLUE, bottom: '#2f3646', skin: '#e9b48c'};

// ---------- pizza: n slices with angles, `you` index gold-rimmed, `gone` = indices removed (with fly-away p) ----------
const wedge = (r: number, a0: number, a1: number) => { const p = (a: number) => `${Math.sin(a) * r} ${-Math.cos(a) * r}`; return `M 0 0 L ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)} Z`; };
const Slice: React.FC<{r: number; a0: number; a1: number; you?: boolean; seed: number; label?: string}> = ({r, a0, a1, you, seed, label}) => {
  const mid = (a0 + a1) / 2;
  return (
    <g>
      <path d={wedge(r, a0, a1)} fill={CRUST} stroke={INK2} strokeWidth={6} />
      <path d={wedge(r * 0.9, a0 + 0.02, a1 - 0.02)} fill={you ? '#ffd970' : CHE} />
      {Array.from({length: 3}).map((_, i) => { const rr = r * (0.35 + 0.18 * i + 0.1 * random('pp' + seed + i)); const aa = a0 + (a1 - a0) * (0.25 + 0.5 * random('pa' + seed + i)); return <circle key={i} cx={Math.sin(aa) * rr} cy={-Math.cos(aa) * rr} r={r * 0.07} fill={RED} stroke="#a02818" strokeWidth={3} />; })}
      {you && <path d={wedge(r, a0, a1)} fill="none" stroke={GOLD} strokeWidth={14} style={{filter: `drop-shadow(0 0 16px ${GOLD})`}} />}
      {label && <text x={Math.sin(mid) * r * 0.62} y={-Math.cos(mid) * r * 0.62 + 14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={r * 0.13} fill={INK2}>{label}</text>}
    </g>
  );
};
/** n slices; `remove` = slices that fly off (index list) with progress fly; spread 0..1 re-spreads the remaining ones */
const Pizza: React.FC<{x: number; y: number; r: number; n?: number; you?: number; remove?: number[]; fly?: number; spread?: number; labels?: boolean; k?: number}> = ({x, y, r, n = 10, you = -1, remove = [], fly = 0, spread = 0, labels, k = 1}) => {
  const keep = Array.from({length: n}).map((_, i) => i).filter((i) => !remove.includes(i)); const step0 = (Math.PI * 2) / n, step1 = (Math.PI * 2) / keep.length;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r={r + 14} fill="rgba(0,0,0,0.25)" cy={14} />
      {Array.from({length: n}).map((_, i) => {
        const rem = remove.includes(i);
        if (rem) { if (fly >= 1) return null; const mid = i * step0 + step0 / 2; const d = fly * 900; return <g key={i} transform={`translate(${Math.sin(mid) * d * 0.4 + fly * 300} ${-Math.cos(mid) * d * 0.3 - fly * 700}) rotate(${fly * 120})`} opacity={1 - fly * 0.3}><Slice r={r} a0={i * step0} a1={(i + 1) * step0} seed={i} /></g>; }
        const j = keep.indexOf(i); const a0 = (1 - spread) * i * step0 + spread * j * step1; const w = (1 - spread) * step0 + spread * step1;
        const gap = 0.012;
        return <Slice key={i} r={r} a0={a0 + gap} a1={a0 + w - gap} you={i === you} seed={i} label={labels ? (i === you ? 'YOU' : undefined) : undefined} />;
      })}
    </g>
  );
};
const Bill: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}><rect x={-80} y={-40} width={160} height={80} rx={8} fill="#7ed37a" stroke={INK2} strokeWidth={6} /><circle r={24} fill="#5ab85a" stroke={INK2} strokeWidth={4} /><text y={11} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={INK2}>$</text></g>
);
const Bg: React.FC<{a: string; b: string}> = ({a, b}) => <AbsoluteFill style={{background: `linear-gradient(180deg, ${a}, ${b})`}} />;
const Cloth: React.FC<{y?: number}> = ({y = 1180}) => <VSvg>{Array.from({length: 7 * 6}).map((_, i) => <rect key={i} x={(i % 7) * 160} y={y + Math.floor(i / 7) * 130} width={160} height={130} fill={(i + Math.floor(i / 7)) % 2 ? '#c8382a' : '#f4e8d8'} opacity={0.9} />)}</VSvg>;
const Pct: React.FC<{y: number; v: number; c?: string; size?: number}> = ({y, v, c = GOLD, size = 140}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: size, color: c, WebkitTextStroke: '5px #000', paintOrder: 'stroke fill', textShadow: `0 7px 0 #000, 0 0 40px ${c}88`}}>{v.toFixed(v % 1 ? 1 : 0)}%</div>
);

// ---------- scenes ----------
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const lift = ramp(f, r(3.8), r(5.0), easeOut);
  return (
    <Fade d={d} inF={0} outF={4}>
      <Bg a="#3a140e" b="#100605" />
      <Glow x={540} y={1000} r={650} c="rgba(255,150,60,0.3)" />
      <VSvg>
        <Pizza x={540} y={1020} r={330} remove={[2]} fly={0} k={1 + 0.02 * Math.sin(f / 8)} />
        <g transform={`translate(${540 + Math.sin(2.5 * 0.628) * 40 * lift} ${1020 - 200 * lift})`}><Slice r={330} a0={2 * 0.628 + 0.012} a1={3 * 0.628 - 0.012} seed={2} /></g>
        {Array.from({length: 10}).map((_, i) => { const p = ((f / 34) + i * 0.1) % 1; return <Bill key={i} x={540 + Math.sin(i * 2.2) * 420 * (1 - p)} y={420 + p * 560} s={0.9} rot={i * 40 + f * 3} o={1 - p} />; })}
      </VSvg>
      <Head at={-10} y={290} size={124} color={GOLD} glow="rgba(255,201,60,0.6)">BUYING<br />THEMSELVES?!</Head>
    </Fade>
  );
};
const Pointless: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a1a3a" b="#0a0610" />
      <VSvg>{Array.from({length: 10}).map((_, i) => { const x = 80 + random('pq' + i) * 920; const y = ((random('pqy' + i) * 1800 + f * 8) % 2000) - 80; return <text key={i} x={x} y={y} fontFamily={F.head} fontWeight={900} fontSize={90} fill={i % 2 ? GOLD : RED} opacity={0.45}>?</text>; })}</VSvg>
      <Person x={540} y={1850} s={1.25} look={YOU} pose="hips" mouth="flat" brow="raise" seed={2} />
      <Head at={r(5.6)} y={300} size={150} color={RED} glow="rgba(232,67,46,0.6)">POINTLESS?</Head>
    </Fade>
  );
};
const Giants: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const T = [[150, 520], [330, 760], [540, 880], [750, 700], [930, 560]] as const;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#13233a" b="#05090f" />
      <Motes seed="g9" c="160,200,255" />
      <VSvg>{T.map(([x, h], i) => { const k = ramp(f, r(8.3) + i * 3, r(8.3) + i * 3 + 10, easeOutBack); return <g key={i} transform={`translate(${x} 1360) scale(1 ${k})`}><rect x={-80} y={-h} width={160} height={h} fill="#2e4466" stroke={INK2} strokeWidth={7} />{Array.from({length: Math.floor(h / 90)}).map((_, j) => <rect key={j} x={-55} y={-h + 30 + j * 90} width={110} height={50} fill={random('t9' + i + j) > 0.4 ? '#ffe7a0' : '#3e5a86'} />)}
        <g transform={`translate(0 ${-h - 40})`}><rect x={-90} y={-30} width={180} height={60} rx={10} fill={GOLD} stroke={INK2} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={INK2}>BUYBACK</text></g></g>; })}</VSvg>
      <Head at={r(7.8)} y={250} size={92}>THE BIGGEST<br /><span style={{color: GOLD}}>COMPANIES DO IT</span></Head>
      <Tag at={r(9.4)} x={540} y={430} c={GRN}>S&amp;P 500 buybacks 2024 ≈ $942 billion</Tag>
    </Fade>
  );
};
const Ten: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(12.1), r(12.7), easeOutBack); const youOn = f > r(15.9); const pct = ramp(f, r(17.8), r(18.4));
  const cut = ramp(f, r(13.0), r(14.4));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a140e" b="#0c0605" />
      <Cloth y={1620} />
      <VSvg>
        <Pizza x={540} y={820} r={330} you={youOn ? 0 : -1} k={k} labels />
        {cut > 0 && cut < 1 && Array.from({length: 10}).map((_, i) => { const a = i * 0.628; return <line key={i} x1={0 + 540} y1={820} x2={540 + Math.sin(a) * 340 * cut} y2={820 - Math.cos(a) * 340 * cut} stroke="#fff" strokeWidth={6} opacity={0.8} />; })}
      </VSvg>
      <Head at={r(13.8)} y={250} size={96}><span style={{color: GOLD}}>10</span> EQUAL<br />SHARES</Head>
      {pct > 0 && <Pct y={1210} v={10} size={130} />}
    </Fade>
  );
};
const BuyBack: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const bag = ramp(f, r(20.8), r(21.4), easeOutBack); const fly = ramp(f, r(22.2), r(23.6), easeIO); const shred = ramp(f, r(23.1), r(23.6), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1e2a1a" b="#080c06" />
      <VSvg>
        <Pizza x={540} y={1000} r={300} you={0} remove={[5, 6]} fly={fly} />
        <g transform={`translate(220 560) scale(${bag})`}><path d="M -90 -40 Q -110 110 0 110 Q 110 110 90 -40 Z" fill="#c8a060" stroke={INK2} strokeWidth={7} /><path d="M -50 -50 L -30 -90 L 30 -90 L 50 -50 Z" fill="#b08850" stroke={INK2} strokeWidth={6} /><text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={72} fill="#5a3a10">$</text></g>
        <g transform={`translate(860 520) scale(${shred})`}><rect x={-120} y={-60} width={240} height={150} rx={14} fill="#3a3a44" stroke={INK2} strokeWidth={7} /><rect x={-100} y={-80} width={200} height={26} rx={6} fill="#1a1a22" /><text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={RED}>RETIRED</text></g>
      </VSvg>
      <Head at={r(19.6)} y={250} size={88}>COMPANY CASH<br /><span style={{color: GRN}}>BUYS BACK 2</span></Head>
    </Fade>
  );
};
const Eight: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sp = ramp(f, r(28.0), r(30.0), easeIO); const pct = 10 + 2.5 * ramp(f, r(32.6), r(34.0), easeOut); const glow = ramp(f, r(33.0), r(34.0));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a140e" b="#0c0605" />
      <Glow x={540} y={820} r={500} c={`rgba(255,201,60,${0.15 + 0.3 * glow})`} />
      <Cloth y={1620} />
      <VSvg><Pizza x={540} y={820} r={330} you={0} remove={[5, 6]} fly={1} spread={sp} labels /></VSvg>
      <Head at={r(24.2)} out={r(27.8)} y={250} size={96}>ONLY <span style={{color: GOLD}}>8</span> SHARES<br />REMAIN</Head>
      <Head at={r(27.9)} y={250} size={96}>SOMETHING<br /><span style={{color: GOLD}}>CHANGED</span></Head>
      {f > r(29.6) && <Pct y={1210} v={pct} size={130} />}
      {f > r(33.2) && <Tag at={r(33.2)} x={540} y={430} c="#fff">1 ÷ 8 = 12.5%</Tag>}
    </Fade>
  );
};
const NoBuy: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const up = ramp(f, r(36.4), r(37.8), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#16243a" b="#05080f" />
      <VSvg>
        <g transform="translate(300 1000)"><rect x={-150} y={-100} width={300} height={200} rx={24} fill="#6a4a2a" stroke={INK2} strokeWidth={8} /><rect x={60} y={-40} width={110} height={80} rx={18} fill="#8a6a3a" stroke={INK2} strokeWidth={6} /><circle cx={110} r={14} fill={GOLD} /><text y={170} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#fff">SPENT: $0</text></g>
        <g transform="translate(760 1150)"><rect x={-90} y={-500 * up} width={180} height={500 * up} rx={14} fill={GRN} stroke={INK2} strokeWidth={8} /><path d={`M -90 ${-500 * up - 10} L 0 ${-500 * up - 120} L 90 ${-500 * up - 10} Z`} fill={GRN} stroke={INK2} strokeWidth={8} opacity={up} /><text y={70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#fff">OWNERSHIP</text></g>
      </VSvg>
      <Head at={r(34.8)} y={250} size={92}>YOU DIDN'T<br /><span style={{color: GRN}}>BUY ANYTHING</span></Head>
    </Fade>
  );
};
const Named: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const t = ramp(f, r(39.4), r(40.2), easeOutBack); const a = ramp(f, r(42.5), r(43.2), easeOutBack); const b = ramp(f, r(44.4), r(45.1), easeOutBack);
  const cnt = Math.round(10 - 2 * ramp(f, r(45.2), r(46.2)));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a1a10" b="#0a0604" />
      <Motes seed="n9" c="255,220,160" />
      <div style={{position: 'absolute', left: 60, right: 60, top: 230, textAlign: 'center', transform: `scale(${0.6 + 0.4 * t}) rotate(${-3 * t}deg)`, opacity: t, border: `10px solid ${GOLD}`, borderRadius: 30, padding: '24px 0', fontFamily: F.head, fontWeight: 900, fontSize: 104, color: GOLD, background: 'rgba(0,0,0,0.45)', boxShadow: `0 0 40px ${GOLD}66`}}>STOCK BUYBACK</div>
      {a > 0 && <div style={{position: 'absolute', left: 90, width: 900, top: 560, transform: `scale(${0.8 + 0.2 * a})`, opacity: a, borderRadius: 26, border: `6px solid ${GRN}`, background: 'rgba(8,20,10,0.85)', padding: '26px 34px', fontFamily: F.head}}><div style={{fontWeight: 900, fontSize: 60, color: GRN}}>1. RETURN MONEY</div><div style={{fontWeight: 800, fontSize: 36, color: '#d8dcea'}}>to shareholders</div></div>}
      {b > 0 && <div style={{position: 'absolute', left: 90, width: 900, top: 830, transform: `scale(${0.8 + 0.2 * b})`, opacity: b, borderRadius: 26, border: `6px solid ${BLUE}`, background: 'rgba(8,12,24,0.85)', padding: '26px 34px', fontFamily: F.head}}><div style={{fontWeight: 900, fontSize: 60, color: BLUE}}>2. FEWER SHARES</div><div style={{fontWeight: 800, fontSize: 36, color: '#d8dcea'}}>shares outstanding: <span style={{color: GOLD, fontSize: 52}}>{cnt}</span></div></div>}
    </Fade>
  );
};
const Catch: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const drain = ramp(f, r(50.8), r(52.8), easeOut); const hit = r(47.4);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#3a1014" b="#0c0405" />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake(f, hit, 16, 12)}px)`}}>
        <VSvg>
          <g transform="translate(540 1000)"><rect x={-260} y={-300} width={520} height={560} rx={30} fill="#3a3a48" stroke={INK2} strokeWidth={10} /><circle r={110} fill="#2a2a34" stroke="#8a8aa0" strokeWidth={10} />{Array.from({length: 6}).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 1.05 + f / 20) * 100} y2={Math.sin(i * 1.05 + f / 20) * 100} stroke="#8a8aa0" strokeWidth={8} />)}
            <text y={-200} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#d8dcea">COMPANY CASH</text>
            <rect x={-200} y={150} width={400} height={60} rx={20} fill="#1a1a22" /><rect x={-196} y={154} width={392 * (1 - drain * 0.7)} height={52} rx={18} fill={drain > 0.5 ? RED : GRN} /></g>
          {drain > 0 && drain < 1 && Array.from({length: 8}).map((_, i) => { const p = ((f - r(50.8)) / 20 + i * 0.12) % 1; return <Bill key={i} x={540 + p * 420 * (i % 2 ? 1 : -1)} y={1000 - p * 400} s={0.8} rot={p * 200} o={1 - p} />; })}
        </VSvg>
      </div>
      <Head at={r(46.9)} y={250} size={110} color={RED} glow="rgba(232,67,46,0.6)">THE CATCH</Head>
      <Tag at={r(49.2)} x={540} y={420} c={RED}>NOT free money</Tag>
    </Fade>
  );
};
const Overpay: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const p = ramp(f, r(53.9), r(54.6), easeOutBack); const v = ramp(f, r(55.8), r(57.0), easeOut);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a1014" b="#0a0405" />
      <VSvg>
        <g transform="translate(320 820) scale(1.1)"><Slice r={260} a0={-0.32} a1={0.32} seed={9} /></g>
        <g transform={`translate(320 520) rotate(-8) scale(${p})`}><rect x={-150} y={-60} width={300} height={120} rx={16} fill={RED} stroke={INK2} strokeWidth={7} /><text y={-6} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#fff">PAID $15</text><text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill="#ffd0c8">worth $10</text></g>
        <g transform="translate(790 1220)"><rect x={-110} y={-640} width={220} height={640} rx={14} fill="#1a1a22" stroke="#555" strokeWidth={5} /><rect x={-100} y={-630 + 380 * v} width={200} height={620 - 380 * v} rx={10} fill={v > 0.5 ? RED : GRN} /><text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#fff">VALUE</text></g>
      </VSvg>
      <Head at={r(53.6)} y={230} size={84}>PAY TOO MUCH?<br /><span style={{color: RED}}>VALUE DESTROYED</span></Head>
    </Fade>
  );
};
const Dividends: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const a = ramp(f, r(59.3), r(59.9), easeOutBack); const fl = ramp(f, r(62.9), r(63.6), easeOutBack); const sw = Math.sin(f / 10);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#14243a" b="#05080f" />
      <VSvg>
        <g transform={`translate(290 900) scale(${a})`}><rect x={-200} y={-230} width={400} height={460} rx={30} fill="#0e1e14" stroke={GRN} strokeWidth={8} /><text y={-160} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={GRN}>DIVIDENDS</text>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-110 + i * 110} 0)`}><circle cy={-30} r={34} fill="#e9b48c" stroke={INK2} strokeWidth={5} /><rect x={-36} y={10} width={72} height={70} rx={20} fill="#4a6a8a" stroke={INK2} strokeWidth={5} /><Bill x={0} y={-110 + ((f + i * 10) % 40)} s={0.4} /></g>)}
          <text y={170} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={32} fill="#d8dcea">cash to everyone</text></g>
        <g transform={`translate(790 900) scale(${ramp(f, r(60.5), r(61.1), easeOutBack)})`}><rect x={-200} y={-230} width={400} height={460} rx={30} fill="#1e1a0e" stroke={GOLD} strokeWidth={8} style={{filter: fl > 0 ? `drop-shadow(0 0 ${24 * fl}px ${GOLD})` : undefined}} /><text y={-160} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={GOLD}>BUYBACKS</text>
          <rect x={-120} y={-40} width={240} height={80} rx={40} fill="#2a2a34" stroke={INK2} strokeWidth={5} /><circle cx={sw * 80} r={34} fill={GOLD} stroke={INK2} strokeWidth={5} />
          <text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#fff" opacity={fl}>FLEXIBLE</text><text y={170} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill="#d8dcea">start · pause · resize</text></g>
      </VSvg>
      <Head at={r(57.9)} y={250} size={96}>WHY NOT<br /><span style={{color: GRN}}>DIVIDENDS?</span></Head>
    </Fade>
  );
};
const Ending: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sp = ramp(f, r(66.6), r(67.8), easeIO); const ring = ramp(f, r(70.1), r(71.4));
  return (
    <Fade d={d} inF={3} outF={0}>
      <Bg a="#2a140e" b="#0a0404" />
      <Glow x={540} y={920} r={560} c="rgba(255,201,60,0.25)" />
      <Cloth y={1620} />
      <VSvg>
        <Pizza x={540} y={920} r={330} you={0} remove={[5, 6]} fly={1} spread={sp} />
        {ring > 0 && <circle cx={540} cy={920} r={360} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray={`${ring * 2262} 2262`} transform="rotate(-90 540 920)" />}
        {ring > 0.9 && <text x={540} y={1340} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">same pizza</text>}
      </VSvg>
      <Head at={r(65.3)} y={230} size={86}>BIGGER SLICE ≠<br /><span style={{color: GOLD}}>BIGGER PIZZA</span></Head>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 5.6, Hook], [5.6, 7.8, Pointless], [7.8, 11.6, Giants], [11.6, 19.6, Ten], [19.6, 24.2, BuyBack], [24.2, 34.8, Eight], [34.8, 38.7, NoBuy],
  [38.7, 46.9, Named], [46.9, 53.6, Catch], [53.6, 57.9, Overpay], [57.9, 65.3, Dividends], [65.3, 73.5, Ending],
];

export const Short09Buyback: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <VignetteV />
    <Progress dur={SHORT09_DUR} c={GOLD} />
    {withAudio && <Audio src={staticFile('short09/full_mix.wav')} />}
  </AbsoluteFill>
);
