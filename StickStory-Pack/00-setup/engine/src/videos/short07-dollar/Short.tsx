// short07 – "Why Billionaires Sometimes Pay Themselves $1" (9:16, ~74 s, Hope). Timed from words.json.
// Facts: $1 salary minus 7.65% FICA ≈ $0.92 net (vs a single convenience-store banana ≈ $1.29 – illustrative price);
// example maths: 50% of $100M = $50M; value doubles to $200M → 50% = $100M → +$50M with no paycheck.
// Billionaires fund spending by selling shares, dividends, or securities-backed loans; $1-salary CEOs often get stock awards/bonuses
// (SEC proxy "Summary Compensation Table" reports salary, stock awards, bonus, other comp).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Person} from '../../doc/Person';
import type {PersonLook} from '../../doc/Person';
import {W, sec, Wd, SP, VSvg, Fade} from '../doc02-squid/short1/vkit';
import {makeCaptions, Glow, Motes, Head, Tag, shake, Progress, VignetteV, INK2} from '../shortkit/sk';
import WORDS from './words.json';

export const SHORT07_DUR = Math.round(74.0 * 30);
const WD = WORDS as Wd[];
const BAN = '#ffd84a', GRN = '#3fcf6a', DGR = '#1f6a3a', RED = '#ff4d3d', CREAM = '#fff6dc', SKY = '#58c4ff', PUR = '#9a6aff';
const Captions = makeCaptions(WD, {
  hi: ['billion', 'salary', 'banana', 'dollar', 'billionaire', 'shares', 'doubles', 'wealth', 'paycheck', 'founders', 'reward', 'owning', 'question', 'houses', 'cars', 'jets', 'sell', 'dividends', 'borrow', 'catch', 'one-dollar', 'free', 'stock', 'awards', 'bonuses', 'compensation', 'billionaires', 'business', 'successful', 'percent', 'million'],
  red: ['catch', 'free'],
  brk: ['dollars', 'banana', 'dollar', 'that', 'company', 'it', 'successful', 'happened', 'paycheck', 'salary', 'shares', 'question', 'jets', 'dividends', 'investments', 'catch', 'free', 'awards', 'bonuses', 'compensation', 'paycheck'],
  merge: [[['ten', 'billion', 'dollars'], '$10 billion'], [['one', 'hundred', 'million', 'dollars'], '$100 million'], [['fifty', 'million', 'dollars'], '$50 million'], [['two', 'hundred', 'million', 'dollars'], '$200 million'], [['one', 'dollar'], '$1'], [['fifty', 'percent'], '50%']],
});
const BOSS: PersonLook = {hair: 'side', hairColor: '#cfc6b8', outfit: 'suit', top: '#23324f', bottom: '#1c2438', accent: BAN, skin: '#eab48e', glasses: true};
const YOU: PersonLook = {hair: 'curly', hairColor: '#3a2416', outfit: 'shirt', top: '#ffd84a', bottom: '#2f4a3a', skin: '#c98e6a', accent: GRN};

// ---------- props ----------
const Banana: React.FC<{s?: number; rot?: number}> = ({s = 1, rot = 0}) => (
  <g transform={`rotate(${rot}) scale(${s})`}><path d="M -110 -40 Q -60 90 100 60 Q 130 50 120 30 Q -20 50 -80 -60 Z" fill={BAN} stroke={INK2} strokeWidth={7} /><path d="M -80 -60 L -96 -80" stroke="#6a4a20" strokeWidth={10} strokeLinecap="round" /><path d="M -70 -20 Q -20 40 80 44" fill="none" stroke="#e8b830" strokeWidth={5} /></g>
);
const Stub: React.FC<{x: number; y: number; s?: number; rot?: number; k?: number}> = ({x, y, s = 1, rot = 0, k = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * k})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={-250} y={-170} width={500} height={340} rx={14} fill={CREAM} stroke={INK2} strokeWidth={8} />
    <rect x={-250} y={-170} width={500} height={70} rx={14} fill={DGR} /><text x={-220} y={-122} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#fff">PAY STUB · YEARLY</text>
    {[['ANNUAL SALARY', '$1.00'], ['TAX (7.65%)', '−$0.08']].map(([a, b], i) => <g key={i}><text x={-220} y={-40 + i * 60} fontFamily={F.head} fontWeight={800} fontSize={32} fill={INK2}>{a}</text><text x={220} y={-40 + i * 60} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={34} fill={i ? RED : INK2}>{b}</text></g>)}
    <line x1={-220} x2={220} y1={60} y2={60} stroke={INK2} strokeWidth={4} strokeDasharray="10 8" />
    <text x={-220} y={120} fontFamily={F.head} fontWeight={900} fontSize={40} fill={INK2}>NET PAY</text><text x={220} y={120} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={54} fill={DGR}>$0.92</text>
  </g>
);
const PriceTag: React.FC<{x: number; y: number; t: string; c?: string; k?: number; rot?: number}> = ({x, y, t, c = RED, k = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}><path d="M -110 -50 L 70 -50 L 120 0 L 70 50 L -110 50 Z" fill={c} stroke={INK2} strokeWidth={7} /><circle cx={80} cy={0} r={10} fill={CREAM} stroke={INK2} strokeWidth={4} /><text x={-25} y={18} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={52} fill="#fff">{t}</text></g>
);
/** banana company HQ */
const HQ: React.FC<{x: number; y: number; s?: number; lit?: number}> = ({x, y, s = 1, lit = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-180} y={-620} width={360} height={620} rx={10} fill="#2e4a6a" stroke={INK2} strokeWidth={8} />
    {Array.from({length: 18}).map((_, i) => <rect key={i} x={-140 + (i % 3) * 100} y={-560 + Math.floor(i / 3) * 90} width={70} height={60} rx={4} fill={random('hq' + i) < 0.75 * lit ? '#ffe7a0' : '#476a8e'} />)}
    <rect x={-220} y={-700} width={440} height={90} rx={14} fill={BAN} stroke={INK2} strokeWidth={8} /><text y={-640} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={INK2}>BANANA CO.</text>
  </g>
);
const Cert: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-140} y={-90} width={280} height={180} rx={10} fill="#eaf6e0" stroke={DGR} strokeWidth={8} /><rect x={-122} y={-72} width={244} height={144} rx={6} fill="none" stroke={GRN} strokeWidth={4} /><text y={-20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={DGR}>SHARES</text><g transform="translate(0 34)"><Banana s={0.3} /></g></g>
);
const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 30}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#ffcf3a" stroke={INK2} strokeWidth={5} /><text y={r * 0.38} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={r * 1.1} fill="#a06a10">$</text></g>;
const House: React.FC = () => <g><path d="M -120 -10 L 0 -110 L 120 -10 Z" fill={RED} stroke={INK2} strokeWidth={7} /><rect x={-95} y={-10} width={190} height={120} fill={CREAM} stroke={INK2} strokeWidth={7} /><rect x={-25} y={40} width={50} height={70} fill="#8a4a2a" stroke={INK2} strokeWidth={5} /></g>;
const Car: React.FC = () => <g><path d="M -140 30 L -120 -20 L -60 -60 L 60 -60 L 110 -20 L 150 0 L 150 40 L -140 40 Z" fill={SKY} stroke={INK2} strokeWidth={7} /><rect x={-50} y={-50} width={90} height={34} rx={6} fill="#cdeeff" stroke={INK2} strokeWidth={5} /><circle cx={-80} cy={44} r={28} fill={INK2} /><circle cx={90} cy={44} r={28} fill={INK2} /></g>;
const Jet: React.FC = () => <g><path d="M -170 0 Q -170 -30 -120 -30 L 120 -30 Q 170 -30 180 0 Q 170 30 120 30 L -120 30 Q -170 30 -170 0 Z" fill="#f2f4f8" stroke={INK2} strokeWidth={7} /><path d="M -20 -26 L 40 -110 L 70 -110 L 40 -26 Z M -20 26 L 40 110 L 70 110 L 40 26 Z" fill="#c8cede" stroke={INK2} strokeWidth={6} /><path d="M -150 -26 L -170 -80 L -140 -80 L -110 -28 Z" fill={BAN} stroke={INK2} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-60 + i * 40} cy={-4} r={9} fill={SKY} />)}</g>;
const Bg: React.FC<{a: string; b: string}> = ({a, b}) => <AbsoluteFill style={{background: `linear-gradient(180deg, ${a}, ${b})`}} />;
const Money: React.FC<{y: number; v: number; c?: string; size?: number}> = ({y, v, c = GRN, size = 120}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: size, color: c, WebkitTextStroke: '4px #000', paintOrder: 'stroke fill', textShadow: `0 6px 0 #000, 0 0 40px ${c}88`}}>${Math.round(v).toLocaleString('en-US')}</div>
);

// ---------- scenes ----------
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const nw = 1e10 * ramp(f, r(0.6), r(2.4), easeOut);
  return (
    <Fade d={d} inF={0} outF={4}>
      <Bg a="#2a2410" b="#0a0804" />
      <Glow x={540} y={1100} r={700} c="rgba(255,216,74,0.25)" />
      <Motes seed="h7" c="255,220,120" />
      <VSvg>{Array.from({length: 18}).map((_, i) => <Coin key={i} x={540 + Math.sin(i * 2.4) * 360} y={1420 - (i % 6) * 40} r={34} />)}</VSvg>
      <Person x={540} y={1400} s={0.82} look={BOSS} pose="hips" mouth="grin" brow="raise" seed={1} />
      <Head at={-10} y={250} size={130} color={BAN} glow="rgba(255,216,74,0.7)">$1 ANNUAL<br />SALARY</Head>
      {f > r(0.9) && <Money y={470} v={nw} size={76} />}
      <Tag at={r(1.2)} x={540} y={600} c={GRN}>net worth</Tag>
    </Fade>
  );
};
const StubScene: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(3.4), r(4.0), easeOutBack); const b = ramp(f, r(5.6), r(6.1), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#e8f2e0" b="#a8c89a" />
      <VSvg><Stub x={540} y={620} k={k} rot={-3} /><g transform={`translate(360 1110) scale(${b})`}><Banana s={1.4} rot={-10} /></g><PriceTag x={790} y={1110} t="$1.29" k={b} rot={8} /></VSvg>
      {b > 0.5 && <Head at={r(5.9)} y={1300} size={70} color={RED}>CAN'T AFFORD IT</Head>}
    </Fade>
  );
};
const Just: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(7.2), r(7.8), easeOutBack); const spin = Math.sin(f / 5);
  return (
    <Fade d={d} inF={2} outF={3}>
      <Bg a="#1f3a22" b="#081208" />
      <Glow x={540} y={820} r={560} c="rgba(63,207,106,0.3)" />
      <VSvg><g transform={`translate(540 820) scale(${k * spin} ${k})`}><circle r={260} fill="#ffcf3a" stroke={INK2} strokeWidth={14} /><circle r={210} fill="none" stroke="#d9a020" strokeWidth={8} /><text y={90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={260} fill="#a06a10">1</text></g></VSvg>
      <Head at={r(6.9)} y={260} size={120}>JUST <span style={{color: BAN}}>$1</span></Head>
      <Tag at={r(7.6)} x={540} y={1180} c={BAN}>per YEAR</Tag>
    </Fade>
  );
};
const Why: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a1a3a" b="#0a0610" />
      <VSvg>{Array.from({length: 12}).map((_, i) => { const x = 80 + random('w' + i) * 920; const y = ((random('wy' + i) * 1800 + f * 7) % 2000) - 80; return <text key={i} x={x} y={y} fontFamily={F.head} fontWeight={900} fontSize={90} fill={i % 2 ? BAN : PUR} opacity={0.45}>?</text>; })}</VSvg>
      <Person x={540} y={1850} s={1.25} look={BOSS} pose="down" mouth="flat" brow="raise" seed={2} />
      <Head at={r(8.6)} y={300} size={170} color={BAN} glow="rgba(255,216,74,0.6)">WHY?!</Head>
    </Fade>
  );
};
const Start: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(11.6), r(12.3), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#7ad0ff" b="#e8f8ff" />
      <VSvg>
        <rect x={0} y={1180} width={W} height={760} fill="#8fd07a" />
        <g transform={`translate(600 1180) scale(${k})`}><rect x={-260} y={-300} width={520} height={300} fill="#c98a4a" stroke={INK2} strokeWidth={8} /><rect x={-300} y={-420} width={600} height={120} rx={14} fill={BAN} stroke={INK2} strokeWidth={8} /><text y={-344} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={62} fill={INK2}>BANANA CO.</text>
          {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-200 + i * 100} -40)`}><Banana s={0.35} rot={-20 + i * 10} /></g>)}</g>
      </VSvg>
      <Person x={230} y={1500} s={0.62} look={YOU} pose="wave" mouth="grin" brow="raise" seed={3} />
      <Head at={r(11.0)} y={260} size={100}>YOU START<br /><span style={{color: '#e09a10'}}>A BANANA CO.</span></Head>
    </Fade>
  );
};
const Worth: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const pie = ramp(f, r(13.3), r(14.0), easeOutBack); const v = 1e8 * ramp(f, r(16.1), r(17.4), easeOut);
  const a = Math.PI; const R = 210;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#13283a" b="#060c14" />
      <VSvg>
        <HQ x={760} y={1340} s={0.9} />
        <g transform={`translate(290 900) scale(${pie})`}><circle r={R} fill="#4a5a7a" stroke={INK2} strokeWidth={8} /><path d={`M 0 0 L 0 ${-R} A ${R} ${R} 0 0 1 ${Math.sin(a) * R} ${-Math.cos(a) * R} Z`} fill={BAN} stroke={INK2} strokeWidth={8} /><text x={-100} y={20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">50%</text><text x={100} y={20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={INK2}>YOU</text></g>
      </VSvg>
      {f > r(16.0) && <Money y={300} v={v} c={BAN} size={104} />}
      <Tag at={r(15.0)} x={540} y={470} c={SKY}>company value</Tag>
    </Fade>
  );
};
const Shares50: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const v = 5e7 * ramp(f, r(19.3), r(20.3), easeOut);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#183a22" b="#06120a" />
      <Glow x={540} y={1000} r={600} c="rgba(63,207,106,0.25)" />
      <VSvg>{Array.from({length: 7}).map((_, i) => { const k = ramp(f, r(18.5) + i * 3, r(18.5) + i * 3 + 8, easeOutBack); return <Cert key={i} x={540 + Math.sin(i * 1.9) * 30} y={1260 - i * 70} s={1.3 * k} rot={Math.sin(i * 2.7) * 8} />; })}</VSvg>
      <Head at={r(18.4)} y={240} size={96}>YOUR SHARES</Head>
      {f > r(19.2) && <Money y={400} v={v} />}
    </Fade>
  );
};
const Boom: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const up = ramp(f, r(22.6), r(24.4), easeOut);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#ff9a3a" b="#3a1a40" />
      <Motes seed="b7" c="255,240,180" up={2} />
      <VSvg>
        <rect x={0} y={1300} width={W} height={640} fill="#2a1a30" />
        {Array.from({length: 4}).map((_, i) => { const x = ((f * 9 + i * 300) % 1500) - 250; return <g key={i} transform={`translate(${x} ${1260 - (i % 2) * 60})`}><rect x={-110} y={-90} width={170} height={90} fill={BAN} stroke={INK2} strokeWidth={6} /><rect x={60} y={-70} width={70} height={70} rx={8} fill={GRN} stroke={INK2} strokeWidth={6} /><circle cx={-70} cy={6} r={20} fill={INK2} /><circle cx={90} cy={6} r={20} fill={INK2} /><text x={-25} y={-32} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={INK2}>BANANA CO.</text></g>; })}
        <polyline points={Array.from({length: 30}).map((_, i) => `${100 + i * 30},${1100 - Math.pow(i / 29, 2) * 600 * up - Math.sin(i) * 14}`).join(' ')} fill="none" stroke={GRN} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 14px ${GRN})`}} />
      </VSvg>
      <Head at={r(21.2)} y={260} size={100}>INCREDIBLY<br /><span style={{color: GRN}}>SUCCESSFUL</span></Head>
    </Fade>
  );
};
const Double: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const g = ramp(f, r(25.4), r(26.8), easeOutBack); const st = ramp(f, r(25.4), r(25.9), easeOutBack);
  const bar = (x: number, h: number, c: string, label: string) => <g><rect x={x - 130} y={1300 - h} width={260} height={h} rx={16} fill={c} stroke={INK2} strokeWidth={8} /><text x={x} y={1360} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill="#fff">{label}</text></g>;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#13283a" b="#060c14" />
      <VSvg>{bar(320, 300, '#5a7aa8', 'BEFORE')}{bar(760, 300 + 300 * g, BAN, 'NOW')}<text x={320} y={980} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill="#fff">$100M</text><text x={760} y={980 - 300 * g} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={BAN} opacity={g}>$200M</text></VSvg>
      {st > 0 && <div style={{position: 'absolute', left: 560, top: 420, transform: `rotate(-10deg) scale(${st})`, border: `10px solid ${RED}`, borderRadius: 24, padding: '4px 28px', fontFamily: F.head, fontWeight: 900, fontSize: 120, color: RED, background: 'rgba(0,0,0,0.4)'}}>×2</div>}
      <Head at={r(24.8)} y={260} size={100}>VALUE <span style={{color: BAN}}>DOUBLES</span></Head>
    </Fade>
  );
};
const Shares100: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const v = 5e7 + 5e7 * ramp(f, r(29.4), r(30.9), easeOut); const p = ramp(f, r(29.4), r(30.9));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#183a22" b="#06120a" />
      <Glow x={540} y={1000} r={700} c={`rgba(63,207,106,${0.2 + 0.25 * p})`} />
      <VSvg>{Array.from({length: 14}).map((_, i) => { const k = i < 7 ? 1 : ramp(f, r(29.4) + (i - 7) * 4, r(29.4) + (i - 7) * 4 + 8, easeOutBack); return <Cert key={i} x={(i < 7 ? 380 : 700) + Math.sin(i * 1.9) * 24} y={1300 - (i % 7) * 70} s={1.05 * k} rot={Math.sin(i * 2.7) * 8} />; })}</VSvg>
      <Head at={r(28.0)} y={240} size={86}>YOUR SHARES<br /><span style={{color: GRN}}>SUDDENLY</span></Head>
      <Money y={480} v={v} size={110} />
    </Fade>
  );
};
const Notice: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(31.9), r(32.5), easeOutBack);
  return (
    <Fade d={d} inF={2} outF={3}>
      <Bg a="#2a1a3a" b="#0a0610" />
      <VSvg><g transform={`translate(${540 + Math.sin(f / 6) * 40} 860) scale(${k})`}><circle r={220} fill="rgba(160,220,255,0.18)" stroke={INK2} strokeWidth={26} /><circle r={220} fill="none" stroke="#c8d0e0" strokeWidth={14} /><rect x={150} y={150} width={60} height={240} rx={26} fill="#6a4a2a" stroke={INK2} strokeWidth={8} transform="rotate(-45 180 270)" /><g transform="scale(1.1)"><Banana s={1} /></g></g></VSvg>
      <Head at={r(31.8)} y={300} size={110}>NOTICE<br /><span style={{color: BAN}}>SOMETHING?</span></Head>
    </Fade>
  );
};
const Ledger: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const w = ramp(f, r(34.1), r(35.6), easeOut); const pc = ramp(f, r(37.6), r(38.1), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#f4ecd8" b="#d8c8a8" />
      <VSvg>
        <rect x={80} y={440} width={920} height={860} rx={20} fill="#fffaf0" stroke={INK2} strokeWidth={8} />
        {Array.from({length: 12}).map((_, i) => <line key={i} x1={100} x2={980} y1={540 + i * 64} y2={540 + i * 64} stroke="#c8d8e8" strokeWidth={3} />)}
        <line x1={540} x2={540} y1={460} y2={1280} stroke={RED} strokeWidth={4} />
        <text x={310} y={520} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={INK2}>WEALTH</text><text x={770} y={520} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={INK2}>PAYCHECKS</text>
        <text x={310} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill={DGR} opacity={w}>+${Math.round(50 * w)}M</text>
        <rect x={150} y={820} width={320} height={380 * w} transform={`translate(0 ${380 * (1 - w)})`} rx={10} fill={GRN} stroke={INK2} strokeWidth={6} />
        <g transform={`translate(770 860) scale(${pc})`}><text textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill={RED}>$0</text><text y={80} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={36} fill={INK2}>(zero paychecks)</text></g>
      </VSvg>
      <Head at={r(33.6)} y={250} size={86} color="#fff">+$50 MILLION<br /><span style={{color: GRN}}>NO PAYCHECK</span></Head>
    </Fade>
  );
};
const Reward: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const tilt = ramp(f, r(43.3), r(44.4), easeOutBack);
  const ang = -16 * tilt;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1a2440" b="#080c18" />
      <VSvg>
        <g transform="translate(540 1000)"><path d="M -40 260 L 0 0 L 40 260 Z" fill="#8a94a8" stroke={INK2} strokeWidth={8} />
          <g transform={`rotate(${ang})`}><rect x={-420} y={-14} width={840} height={28} rx={12} fill="#c8cede" stroke={INK2} strokeWidth={6} />
            <g transform="translate(-330 -14)"><path d="M -110 0 L 110 0 L 80 -40 L -80 -40 Z" fill="#8a94a8" stroke={INK2} strokeWidth={6} /><g transform="translate(0 -70)"><Coin x={0} y={0} r={30} /></g><text y={80} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#d8dcea">SALARY</text></g>
            <g transform="translate(330 -14)"><path d="M -110 0 L 110 0 L 80 -40 L -80 -40 Z" fill="#8a94a8" stroke={INK2} strokeWidth={6} />{Array.from({length: 6}).map((_, i) => <Cert key={i} x={Math.sin(i) * 20} y={-100 - i * 46} s={0.62} rot={Math.sin(i * 2) * 8} />)}<text y={80} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={GRN}>SHARES</text></g>
          </g>
        </g>
      </VSvg>
      <Head at={r(38.7)} y={250} size={84}>THE REAL REWARD<br /><span style={{color: GRN}}>= OWNING SHARES</span></Head>
    </Fade>
  );
};
const Spend: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const ks = [r(48.4), r(49.2), r(50.3)].map((a) => ramp(f, a, a + 9, easeOutBack));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#3aa0e8" b="#d8f0ff" />
      <VSvg>
        <g transform={`translate(270 820) scale(${ks[0] * 1.3})`}><House /></g>
        <g transform={`translate(780 860) scale(${ks[1] * 1.2})`}><Car /></g>
        <g transform={`translate(${540 + (1 - ks[2]) * 600} 1180) scale(${ks[2] * 1.4}) rotate(-6)`}><Jet /></g>
      </VSvg>
      <Head at={r(45.8)} y={260} size={96} color="#fff">SO HOW DO<br /><span style={{color: BAN}}>THEY PAY?</span></Head>
    </Fade>
  );
};
const Ways: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const at = [r(51.5), r(52.5), r(54.0)];
  const items: [string, string, string][] = [['SELL SHARES', 'cash out a slice', GRN], ['DIVIDENDS', 'company pays owners', SKY], ['BORROW', 'loan backed by shares', PUR]];
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#14203a" b="#060a14" />
      <Motes seed="v7" c="180,220,255" />
      {items.map(([t, s, c], i) => { const k = ramp(f, at[i], at[i] + 9, easeOutBack); return k <= 0 ? null : (
        <div key={i} style={{position: 'absolute', left: 110, width: 860, top: 470 + i * 270, transform: `translateX(${(1 - k) * -200}px) scale(${0.8 + 0.2 * k})`, opacity: Math.min(1, k * 1.4), borderRadius: 28, border: `6px solid ${c}`, background: 'rgba(10,14,30,0.85)', boxShadow: `0 0 30px ${c}66`, padding: '22px 36px', fontFamily: F.head}}>
          <div style={{fontWeight: 900, fontSize: 70, color: c}}>{i + 1}. {t}</div><div style={{fontWeight: 800, fontSize: 38, color: '#d8dcea'}}>{s}</div>
        </div>); })}
      <Head at={r(51.2)} y={260} size={90}>3 WAYS TO<br /><span style={{color: BAN}}>GET CASH</span></Head>
    </Fade>
  );
};
const Catch: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const fl = ramp(f, r(60.1), r(60.8), easeOut); const hit = r(57.6);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#3a1418" b="#0c0406" />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake(f, hit, 16, 12)}px)`}}>
        <VSvg><g transform={`translate(540 880) scale(${Math.cos(fl * Math.PI) >= 0 ? 1 : -1} 1) scale(${Math.abs(Math.cos(fl * Math.PI)) * 0.9 + 0.1} 1)`}>
          {fl < 0.5 ? <PriceTag x={0} y={0} t="$1/yr" c={GRN} k={2.4} /> : <g transform="scale(-1 1)"><rect x={-300} y={-160} width={600} height={320} rx={20} fill={CREAM} stroke={INK2} strokeWidth={8} /><text y={-50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={INK2}>THE FINE PRINT</text><text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={70} fill={RED}>+ MUCH MORE</text></g>}
        </g></VSvg>
      </div>
      <Head at={r(56.3)} y={260} size={110} color={RED} glow="rgba(255,77,61,0.6)">THE CATCH</Head>
      <Head at={r(61.0)} y={1240} size={74}>NOT WORKING<br /><span style={{color: RED}}>FOR FREE</span></Head>
    </Fade>
  );
};
const Extras: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const at = [r(63.1), r(64.1), r(65.3)];
  const L: [string, string][] = [['STOCK AWARDS', GRN], ['BONUSES', BAN], ['OTHER PAY', SKY]];
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1f2a1a" b="#080c06" />
      <VSvg><g transform="translate(540 1220)"><rect x={-300} y={-60} width={600} height={120} rx={20} fill="#2a2a2a" stroke={GRN} strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={GRN}>SALARY $1</text></g>
        {L.map(([t, c], i) => { const k = ramp(f, at[i], at[i] + 9, easeOutBack); const y = 1080 - i * 170 - (1 - k) * 500; return k <= 0 ? null : <g key={i} transform={`translate(540 ${y}) rotate(${(i - 1) * 3}) scale(${k})`}><rect x={-360} y={-70} width={720} height={140} rx={24} fill="#141a12" stroke={c} strokeWidth={8} style={{filter: `drop-shadow(0 0 18px ${c})`}} /><text y={24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={68} fill={c}>+ {t}</text></g>; })}
      </VSvg>
      <Head at={r(62.5)} y={250} size={90}>WHAT THEY<br /><span style={{color: GRN}}>MAY ALSO GET</span></Head>
    </Fade>
  );
};
const Ending: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const pr = ramp(f, r(71.0), r(71.6), easeOutBack); const zoom = 1 + ramp(f, r(70.1), r(72.5)) * 0.08;
  return (
    <Fade d={d} inF={3} outF={0}>
      <Bg a="#2a2410" b="#080604" />
      <Glow x={540} y={1100} r={700} c="rgba(255,216,74,0.3)" />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 70%'}}>
        <VSvg>
          <HQ x={540} y={1360} s={1.05} />
          {Array.from({length: 8}).map((_, i) => { const t = ((f - r(67.0)) / 30 - i * 0.45); if (t < 0) return null; const p = t % 3.6; return <g key={i} transform={`translate(${720 + p * 120} ${900 + p * p * 60}) rotate(${p * 40})`} opacity={1 - p / 3.6}><rect x={-60} y={-32} width={120} height={64} rx={6} fill={CREAM} stroke={INK2} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={DGR}>PAY</text></g>; })}
        </VSvg>
      </div>
      <Head at={r(66.7)} y={250} size={80}>NOT THE PAYCHECK…</Head>
      {pr > 0 && <Head at={r(71.0)} y={400} size={82} color={BAN} glow="rgba(255,216,74,0.7)">OWN THE BUSINESS</Head>}
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 3.3, Hook], [3.3, 6.9, StubScene], [6.9, 8.6, Just], [8.6, 11.0, Why], [11.0, 13.2, Start], [13.2, 18.4, Worth], [18.4, 21.2, Shares50], [21.2, 24.8, Boom],
  [24.8, 28.0, Double], [28.0, 31.8, Shares100], [31.8, 33.6, Notice], [33.6, 38.7, Ledger], [38.7, 45.8, Reward], [45.8, 51.2, Spend], [51.2, 56.3, Ways],
  [56.3, 62.5, Catch], [62.5, 66.7, Extras], [66.7, 74.0, Ending],
];

export const Short07Dollar: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <VignetteV />
    <Progress dur={SHORT07_DUR} c={BAN} />
    {withAudio && <Audio src={staticFile('short07/full_mix.wav')} />}
  </AbsoluteFill>
);
