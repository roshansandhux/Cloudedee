// short10 – "Why Governments Actually Want Some Inflation" (9:16, ~76.5 s, Hope). Timed from words.json.
// Facts: Fed (2% PCE, since 2012), ECB (2% symmetric, 2021) and Bank of England (2% CPI) target ~2%; deflation can delay spending
// and raise the real burden of fixed debts (Fisher debt-deflation); a positive target keeps a buffer vs deflation and gives room to cut
// rates (zero lower bound). Banana/car/house/loan numbers are illustrative.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOut, easeOutBack, easeIO} from '../../doc/lib';
import {Person} from '../../doc/Person';
import type {PersonLook} from '../../doc/Person';
import {W, sec, Wd, SP, VSvg, Fade} from '../doc02-squid/short1/vkit';
import {makeCaptions, Glow, Motes, Head, Tag, shake, Progress, VignetteV, YEL, INK2} from '../shortkit/sk';
import WORDS from './words.json';

export const SHORT10_DUR = Math.round(76.5 * 30);
const WD = WORDS as Wd[];
const HOT = '#ff5a3c', COLD = '#4aa8ff', GRN = '#3fcf6a', CREAM = '#fff4dc', BAN = '#ffd84a', VIO = '#a77bff';
const Captions = makeCaptions(WD, {
  hi: ['inflation', 'groceries', 'rent', 'money', 'central', 'banks', 'banana', 'today', 'cents', 'now', 'wait', 'car', 'house', 'falling', 'delay', 'jobs', 'borrowing', 'wages', 'debt', 'harder', 'zero', 'buffer', 'deflation', 'downturns', 'dangerous', 'low', 'stable', 'predictable', 'economy', 'upward', 'downward', 'expensive', 'percent'],
  red: ['hate', 'dangerous', 'cut', 'harder'],
  brk: ['inflation', 'expensive', 'increases', 'less', 'inflation', 'today', 'month', 'after', 'wait', 'anyway', 'car', 'house', 'falling', 'purchases', 'investment', 'jobs', 'problem', 'high', 'falling', 'shrinks', 'same', 'harder', 'inflation', 'deflation', 'downturns', 'too', 'inflation', 'expensive', 'functioning', 'downward'],
  merge: [[['two', 'percent'], '2%'], [['one', 'dollar'], '$1'], [['ninety', 'cents'], '90¢'], [['eighty', 'cents'], '80¢'], [['forty-thousand-dollar'], '$40,000'], [['five-hundred-thousand-dollar'], '$500,000'], [['one', 'hundred', 'thousand', 'dollars'], '$100,000']],
});
const YOU: PersonLook = {hair: 'long', hairColor: '#3a2416', outfit: 'shirt', top: VIO, bottom: '#2f3646', skin: '#e9b48c'};
const WORK: PersonLook = {hair: 'cap', hairColor: '#2a1a12', outfit: 'vest', top: '#ff9a3a', bottom: '#33405a', skin: '#b5795a'};

// ---------- props ----------
const Banana: React.FC<{s?: number; rot?: number}> = ({s = 1, rot = 0}) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M -110 -40 Q -60 90 100 60 Q 130 50 120 30 Q -20 50 -80 -60 Z" fill={BAN} stroke={INK2} strokeWidth={7} /><path d="M -80 -60 L -96 -80" stroke="#6a4a20" strokeWidth={10} strokeLinecap="round" /></g>;
const Tagp: React.FC<{x: number; y: number; t: string; c?: string; k?: number; rot?: number; s?: number}> = ({x, y, t, c = HOT, k = 1, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s})`}><path d="M -130 -52 L 80 -52 L 130 0 L 80 52 L -130 52 Z" fill={c} stroke={INK2} strokeWidth={7} /><circle cx={92} r={10} fill={CREAM} stroke={INK2} strokeWidth={4} /><text x={-25} y={19} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={52} fill="#fff">{t}</text></g>
);
/** thermometer-style gauge: v in -1..1 (cold..hot), target at 0.3 */
const Thermo: React.FC<{x: number; y: number; v: number; s?: number; target?: boolean}> = ({x, y, v, s = 1, target = true}) => {
  const h = 700; const lvl = (v + 1) / 2; const col = v > 0.55 ? HOT : v < -0.05 ? COLD : GRN;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-60} y={-h} width={120} height={h} rx={60} fill="#1a1c26" stroke={INK2} strokeWidth={8} /><circle cy={40} r={100} fill={col} stroke={INK2} strokeWidth={8} />
      <rect x={-34} y={-h + 30 + (h - 30) * (1 - lvl)} width={68} height={(h - 30) * lvl + 40} rx={34} fill={col} style={{filter: `drop-shadow(0 0 16px ${col})`}} />
      {target && <g transform={`translate(0 ${-30 - (h - 60) * 0.65})`}><line x1={-90} x2={90} y1={0} y2={0} stroke={GRN} strokeWidth={8} strokeDasharray="14 8" /><text x={110} y={14} fontFamily={F.head} fontWeight={900} fontSize={44} fill={GRN}>2%</text></g>}
      <g transform={`translate(0 ${-30 - (h - 60) * 0.5})`}><line x1={-90} x2={-60} y1={0} y2={0} stroke="#fff" strokeWidth={6} /><text x={-110} y={14} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#fff">0%</text></g>
    </g>
  );
};
const Bg: React.FC<{a: string; b: string}> = ({a, b}) => <AbsoluteFill style={{background: `linear-gradient(180deg, ${a}, ${b})`}} />;
const Car: React.FC = () => <g><path d="M -170 40 L -150 -20 L -70 -70 L 70 -70 L 130 -20 L 180 0 L 180 50 L -170 50 Z" fill={HOT} stroke={INK2} strokeWidth={8} /><rect x={-60} y={-60} width={110} height={40} rx={6} fill="#cdeeff" stroke={INK2} strokeWidth={5} /><circle cx={-100} cy={54} r={34} fill={INK2} /><circle cx={110} cy={54} r={34} fill={INK2} /></g>;
const House: React.FC = () => <g><path d="M -170 -20 L 0 -170 L 170 -20 Z" fill="#8a4a2a" stroke={INK2} strokeWidth={8} /><rect x={-140} y={-20} width={280} height={190} fill={CREAM} stroke={INK2} strokeWidth={8} /><rect x={-30} y={60} width={60} height={110} fill="#6a3a22" stroke={INK2} strokeWidth={6} /><rect x={-110} y={20} width={60} height={50} fill="#bfe4ff" stroke={INK2} strokeWidth={5} /><rect x={50} y={20} width={60} height={50} fill="#bfe4ff" stroke={INK2} strokeWidth={5} /></g>;
const Hourglass: React.FC<{s?: number; rot?: number}> = ({s = 1, rot = 0}) => <g transform={`rotate(${rot}) scale(${s})`}><rect x={-60} y={-90} width={120} height={14} rx={6} fill="#8a6a3a" /><rect x={-60} y={76} width={120} height={14} rx={6} fill="#8a6a3a" /><path d="M -46 -76 L 46 -76 L 6 0 L 46 76 L -46 76 L -6 0 Z" fill="rgba(200,230,255,0.35)" stroke={INK2} strokeWidth={5} /><path d="M -26 -50 L 26 -50 L 4 -6 L -4 -6 Z M -36 70 L 36 70 L 0 40 Z" fill={BAN} /></g>;

// ---------- scenes ----------
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const g = ramp(f, r(2.0), r(2.6), easeOutBack); const rt = ramp(f, r(3.7), r(4.3), easeOutBack); const shrink = ramp(f, r(5.0), r(6.2), easeOut);
  return (
    <Fade d={d} inF={0} outF={4}>
      <Bg a="#3a1410" b="#100605" />
      <Glow x={540} y={1000} r={700} c="rgba(255,90,60,0.28)" />
      <Motes seed="h10" c="255,170,140" up={1.4} />
      <VSvg>
        <g transform="translate(290 820)"><rect x={-150} y={-120} width={300} height={240} rx={20} fill="#f4e0c0" stroke={INK2} strokeWidth={8} /><text y={-50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={INK2}>GROCERIES</text><text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill={g > 0.5 ? HOT : INK2}>{g > 0.5 ? '$4.29' : '$3.49'}</text>{g > 0.5 && <path d="M 110 -90 L 140 -130 L 170 -90 Z" fill={HOT} />}</g>
        <g transform="translate(790 820)"><rect x={-150} y={-120} width={300} height={240} rx={20} fill="#e0e8f4" stroke={INK2} strokeWidth={8} /><text y={-50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={INK2}>RENT</text><text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill={rt > 0.5 ? HOT : INK2}>{rt > 0.5 ? '$1,890' : '$1,750'}</text></g>
        <g transform={`translate(540 1180) scale(${1 - shrink * 0.55})`}><rect x={-200} y={-90} width={400} height={180} rx={14} fill="#7ed37a" stroke={INK2} strokeWidth={8} /><circle r={56} fill="#5ab85a" stroke={INK2} strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill={INK2}>$</text></g>
      </VSvg>
      <Head at={-10} y={300} size={118} color={HOT} glow="rgba(255,90,60,0.7)">INFLATION<br />ON PURPOSE?!</Head>
    </Fade>
  );
};
const Target: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const v = -0.2 + 0.5 * ramp(f, r(9.1), r(10.4), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0e2418" b="#040c07" />
      <Glow x={540} y={760} r={480} c="rgba(63,207,106,0.25)" />
      <VSvg><Thermo x={540} y={1210} v={v} s={1} /></VSvg>
      <Head at={r(6.7)} y={230} size={90}>CENTRAL BANKS<br /><span style={{color: GRN}}>AIM FOR 2%</span></Head>
      <Tag at={r(8.0)} x={540} y={380} c="#9fd0b0">US Fed · ECB · Bank of England</Tag>
    </Fade>
  );
};
const Falling: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const ks = [r(13.5), r(15.9), r(17.4)].map((a) => ramp(f, a, a + 9, easeOutBack));
  const L: [string, string][] = [['TODAY', '$1.00'], ['NEXT MONTH', '90¢'], ['MONTH AFTER', '80¢']];
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0e2440" b="#040a14" />
      <VSvg>
        <g transform={`translate(540 ${640 + Math.sin(f / 12) * 10})`}><Banana s={1.5} rot={-8} /></g>
        {L.map(([a, b], i) => ks[i] > 0 && <g key={i} transform={`translate(${200 + i * 340} ${1000 + i * 70}) scale(${ks[i]})`}><rect x={-140} y={-130} width={280} height={260} rx={20} fill={CREAM} stroke={INK2} strokeWidth={8} /><rect x={-140} y={-130} width={280} height={70} rx={20} fill={COLD} /><text y={-82} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#fff">{a}</text><text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={84} fill={i ? COLD : INK2}>{b}</text>{i > 0 && <path d="M -20 80 L 0 110 L 20 80 Z" fill={COLD} />}</g>)}
      </VSvg>
      <Head at={r(11.8)} y={230} size={92}>WHAT IF PRICES<br /><span style={{color: COLD}}>KEEP FALLING?</span></Head>
    </Fade>
  );
};
const Choice: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const a = ramp(f, r(19.4), r(19.9), easeOutBack); const b = ramp(f, r(20.1), r(20.6), easeOutBack); const hx = 300 + Math.sin(f / 6) * 240;
  return (
    <Fade d={d} inF={2} outF={3}>
      <Bg a="#1a1430" b="#06050c" />
      {[['BUY NOW', GRN, 300, a], ['WAIT', COLD, 780, b]].map(([t, c, x, k], i) => (k as number) > 0 && <div key={i} style={{position: 'absolute', left: (x as number) - 220, top: 760, width: 440, height: 220, borderRadius: 40, border: `8px solid ${c}`, background: 'rgba(10,10,20,0.85)', transform: `scale(${(k as number) * (Math.abs(hx - (x as number)) < 120 ? 1.08 : 1)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 76, color: c as string, boxShadow: `0 0 40px ${c}66`}}>{t as string}</div>)}
      <VSvg><g transform={`translate(${hx} 1040)`}><path d="M 0 0 L 0 90 L 24 68 L 44 110 L 60 102 L 40 62 L 72 62 Z" fill="#fff" stroke={INK2} strokeWidth={6} /></g></VSvg>
      <Head at={r(19.2)} y={300} size={110}>NOW… OR <span style={{color: COLD}}>WAIT?</span></Head>
    </Fade>
  );
};
const Anyway: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={2} outF={3}>
      <Bg a="#2a2410" b="#0a0804" />
      <Person x={540} y={1400} s={0.85} look={YOU} pose="hold" mouth="grin" brow="raise" seed={3} prop={<Banana s={0.6} rot={-20} />} />
      <Head at={r(21.3)} y={280} size={100}>A BANANA?<br /><span style={{color: BAN}}>BUY IT ANYWAY</span></Head>
    </Fade>
  );
};
const BigBuys: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const c = ramp(f, r(24.4), r(25.0), easeOutBack); const h = ramp(f, r(26.4), r(27.0), easeOutBack); const drop = ramp(f, r(25.6), r(28.6));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0e1e36" b="#04070e" />
      <VSvg>
        <g transform={`translate(300 720) scale(${c * 1.1})`}><Car /></g><Tagp x={300} y={900} t={drop > 0.4 ? '$38,800' : '$40,000'} c={drop > 0.4 ? COLD : HOT} k={c} s={0.9} rot={-4} />
        <g transform={`translate(780 1000) scale(${h})`}><House /></g><Tagp x={780} y={1260} t="$500,000" c={HOT} k={h} s={0.9} rot={4} />
        <g transform={`translate(540 560) rotate(${f * 3})`} opacity={drop}><Hourglass s={1.1} /></g>
      </VSvg>
      <Head at={r(23.6)} y={230} size={90}>BUT A CAR?<br /><span style={{color: COLD}}>A HOUSE?</span></Head>
    </Fade>
  );
};
const Delay: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const dn = ramp(f, r(30.2), r(31.0));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0c2236" b="#03080e" />
      <VSvg>
        {Array.from({length: 5}).map((_, i) => <g key={i} transform={`translate(${130 + i * 205} 760)`}><rect x={-85} y={-110} width={170} height={170} rx={10} fill="#2e4a6a" stroke={INK2} strokeWidth={6} /><rect x={-95} y={-140} width={190} height={40} rx={8} fill={COLD} stroke={INK2} strokeWidth={5} /><path d={`M 0 ${-60 + dn * 50} l -30 -40 l 60 0 Z`} transform={`rotate(180 0 ${-60 + dn * 50 - 20})`} fill={COLD} opacity={dn} /></g>)}
        {Array.from({length: 7}).map((_, i) => { const k = ramp(f, r(31.3) + i * 3, r(31.3) + i * 3 + 9, easeOutBack); return <g key={i} transform={`translate(${110 + i * 143} 1170) scale(${k})`}><circle cy={-120} r={40} fill={['#e9b48c', '#b5795a', '#f0c49a'][i % 3]} stroke={INK2} strokeWidth={5} /><rect x={-46} y={-80} width={92} height={110} rx={26} fill={[VIO, '#4a8ef0', '#ff9a3a'][i % 3]} stroke={INK2} strokeWidth={5} /><g transform="translate(0 -210)"><Hourglass s={0.42} rot={Math.sin(f / 8 + i) * 10} /></g></g>; })}
      </VSvg>
      <Head at={r(28.7)} y={230} size={92}>EVERYONE<br /><span style={{color: COLD}}>WAITS</span></Head>
    </Fade>
  );
};
const Biz: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const st = ramp(f, r(34.2), r(35.4)); const jobs = ramp(f, r(36.1), r(36.8));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1a1e28" b="#06070a" />
      <VSvg>
        <g transform="translate(540 980)"><rect x={-300} y={-220} width={600} height={300} fill="#5a6070" stroke={INK2} strokeWidth={8} /><path d="M -300 -220 L -300 -320 L -150 -220 L -150 -320 L 0 -220 L 0 -320 L 150 -220" fill="#5a6070" stroke={INK2} strokeWidth={8} /><rect x={180} y={-460} width={70} height={240} fill="#4a5060" stroke={INK2} strokeWidth={7} />
          {Array.from({length: 4}).map((_, i) => { const p = ((f / 30) + i * 0.25) % 1; return <circle key={i} cx={215 + p * 40} cy={-480 - p * 200} r={30 + p * 30} fill="#c8ccd6" opacity={(1 - p) * (1 - st)} />; })}
          {[-200, -60, 80].map((x) => <rect key={x} x={x} y={-150} width={90} height={80} fill={st > 0.5 ? '#3a3e48' : '#ffe7a0'} stroke={INK2} strokeWidth={5} />)}
          <text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#fff">BUSINESS</text></g>
      </VSvg>
      {[0, 1, 2, 3].map((i) => <Person key={i} x={200 + i * 230} y={1390} s={0.34} look={WORK} pose="down" mouth={jobs > 0.5 ? 'frown' : 'smile'} brow={jobs > 0.5 ? 'worry' : 'flat'} seed={i} o={i % 2 ? 1 - jobs * 0.85 : 1} />)}
      <div style={{position: 'absolute', left: 90, top: 380, fontFamily: F.head, fontWeight: 900, fontSize: 58, lineHeight: 1.3, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 4px 0 #000'}}>
        {[['EARN LESS', r(34.2)], ['INVEST LESS', r(34.9)], ['CUT JOBS', r(36.1)]].map(([t, a], i) => { const k = ramp(f, a as number, (a as number) + 8, easeOutBack); return <div key={i} style={{opacity: k, transform: `scale(${0.7 + 0.3 * k})`, transformOrigin: 'left', color: i === 2 ? HOT : COLD}}>↓ {t as string}</div>; })}
      </div>
      <Head at={r(33.5)} y={210} size={80}>BUSINESSES</Head>
    </Fade>
  );
};
const Debt: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const fall = ramp(f, r(43.6), r(46.0), easeOut); const tilt = ramp(f, r(46.5), r(47.6), easeOutBack); const hard = r(49.2);
  const wage = 520 * (1 - 0.45 * fall);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a1420" b="#0a0408" />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake(f, hard, 14, 12)}px)`}}>
        <VSvg>
          <g transform="translate(540 1320)">
            <rect x={-330} y={-wage} width={240} height={wage} rx={16} fill={GRN} stroke={INK2} strokeWidth={8} /><text x={-210} y={50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={GRN}>INCOME</text>
            <text x={-210} y={-wage - 24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={46} fill="#fff">{fall > 0.05 ? `−${Math.round(fall * 45)}%` : 'HIGH'}</text>
            <rect x={90} y={-520} width={240} height={520} rx={16} fill={HOT} stroke={INK2} strokeWidth={8} /><text x={210} y={50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={HOT}>DEBT</text>
            <text x={210} y={-544} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={46} fill="#fff">$100,000</text>
          </g>
          {tilt > 0 && <text x={540} y={700} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={66 * tilt} fill={HOT} stroke="#000" strokeWidth={6} paintOrder="stroke">SAME DEBT. LESS PAY.</text>}
        </VSvg>
      </div>
      <Head at={r(37.4)} out={r(42.9)} y={230} size={90}>ANOTHER<br /><span style={{color: HOT}}>PROBLEM</span></Head>
      <Head at={r(43.2)} out={r(47.9)} y={230} size={90}>THEN WAGES<br /><span style={{color: COLD}}>FALL…</span></Head>
      <Head at={r(48.1)} y={230} size={90}>PAYING BACK<br /><span style={{color: HOT}}>GETS HARDER</span></Head>
      <Tag at={r(39.4)} out={r(42.9)} x={540} y={410} c={BAN}>you borrow $100,000</Tag>
    </Fade>
  );
};
const Zero: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(50.8), r(51.4), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#14182a" b="#05060c" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 360 * (0.5 + 0.5 * k), color: '#fff', opacity: k, WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', textShadow: '0 10px 0 #000, 0 0 60px rgba(160,200,255,0.5)'}}>0%</div>
      <Head at={r(50.2)} y={300} size={110}>WHY NOT<br /><span style={{color: COLD}}>ZERO?</span></Head>
    </Fade>
  );
};
const Buffer: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const draw = ramp(f, r(53.8), r(56.0), easeIO); const buf = ramp(f, r(55.8), r(56.5), easeOutBack); const room = ramp(f, r(58.2), r(59.3), easeOutBack); const dip = ramp(f, r(59.4), r(60.6));
  const X0 = 100, X1 = 980, Y0 = 1000, sc = 90; // y for 0%
  const pts = Array.from({length: 40}).map((_, i) => { const x = X0 + (X1 - X0) * (i / 39); const base = 2 + 0.35 * Math.sin(i * 0.7); const shock = i > 28 ? -1.4 * Math.sin(Math.min(1, (i - 28) / 6) * Math.PI / 2) * dip : 0; return [x, Y0 - (base + shock) * sc]; }).slice(0, Math.max(2, Math.round(40 * draw)));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0e1a2e" b="#04070e" />
      <VSvg>
        <rect x={X0} y={Y0} width={X1 - X0} height={300} fill="rgba(74,168,255,0.18)" /><text x={X1 - 10} y={Y0 + 70} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={44} fill={COLD}>DEFLATION ZONE</text>
        <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke="#fff" strokeWidth={5} /><text x={X0} y={Y0 - 14} fontFamily={F.head} fontWeight={900} fontSize={36} fill="#fff">0%</text>
        <line x1={X0} x2={X1} y1={Y0 - 2 * sc} y2={Y0 - 2 * sc} stroke={GRN} strokeWidth={5} strokeDasharray="14 10" /><text x={X0} y={Y0 - 2 * sc - 14} fontFamily={F.head} fontWeight={900} fontSize={36} fill={GRN}>2% target</text>
        {buf > 0 && <g opacity={buf}><rect x={X1 - 190} y={Y0 - 2 * sc} width={80} height={2 * sc} rx={10} fill="rgba(63,207,106,0.35)" stroke={GRN} strokeWidth={4} /><text x={X1 - 150} y={Y0 - sc + 14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#fff" transform={`rotate(-90 ${X1 - 150} ${Y0 - sc})`}>BUFFER</text></g>}
        <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={BAN} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${BAN})`}} />
      </VSvg>
      {room > 0 && <div style={{position: 'absolute', left: 90, width: 900, top: 1100, transform: `scale(${0.8 + 0.2 * room})`, opacity: room, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 54, color: GRN, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill'}}>+ ROOM TO CUT RATES</div>}
      <Head at={r(53.6)} y={230} size={88}>A SMALL<br /><span style={{color: GRN}}>SAFETY BUFFER</span></Head>
    </Fade>
  );
};
const TooHot: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const v = 0.3 + 0.75 * ramp(f, r(61.1), r(62.4), easeOut);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#3a1008" b="#100403" />
      <Glow x={540} y={800} r={560} c={`rgba(255,90,60,${0.2 + 0.3 * (v - 0.3)})`} />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake(f, r(62.2), 12, 14)}px)`}}><VSvg><Thermo x={540} y={1230} v={Math.min(1, v)} /></VSvg></div>
      <Head at={r(60.9)} y={230} size={96}>TOO MUCH?<br /><span style={{color: HOT}}>DANGEROUS</span></Head>
    </Fade>
  );
};
const Goal: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const at = [r(65.2), r(65.7), r(66.4)];
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0e2418" b="#040c07" />
      <Motes seed="g10" c="170,255,200" />
      {[0, 1, 2].map((i) => { const g = ramp(f, r(63.8) + i * 5, r(63.8) + i * 5 + 8, easeOutBack) * (1 - ramp(f, at[i], at[i] + 4)); return g <= 0 ? null : <div key={'g' + i} style={{position: 'absolute', left: 110, width: 860, top: 520 + i * 230, height: 158, boxSizing: 'border-box', opacity: g * 0.8, borderRadius: 30, border: '6px dashed rgba(170,255,200,0.45)', fontFamily: F.head, fontWeight: 900, fontSize: 80, color: 'rgba(170,255,200,0.5)', textAlign: 'center', lineHeight: '146px'}}>?</div>; })}
      {['LOW', 'STABLE', 'PREDICTABLE'].map((t, i) => { const k = ramp(f, at[i], at[i] + 8, easeOutBack); return k <= 0 ? null : <div key={i} style={{position: 'absolute', left: 110, width: 860, top: 520 + i * 230, transform: `scale(${0.8 + 0.2 * k})`, opacity: k, borderRadius: 30, border: `6px solid ${GRN}`, background: 'rgba(8,24,14,0.85)', padding: '30px 40px', fontFamily: F.head, fontWeight: 900, fontSize: 80, color: '#fff', boxShadow: `0 0 30px ${GRN}55`}}><span style={{color: GRN}}>✓</span> {t}</div>; })}
      <Head at={r(63.4)} y={250} size={86}>WHAT THEY<br /><span style={{color: GRN}}>ACTUALLY WANT</span></Head>
    </Fade>
  );
};
const Ending: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const up = ramp(f, r(73.4), r(74.0), easeOutBack); const dn = ramp(f, r(74.2), r(74.8), easeOutBack); const bob = Math.sin(f / 14) * 6;
  return (
    <Fade d={d} inF={3} outF={0}>
      <Bg a="#121a26" b="#040608" />
      <Glow x={540} y={900} r={460} c="rgba(63,207,106,0.22)" />
      <VSvg>
        {up > 0 && <g opacity={up}><path d={`M 540 700 ${Array.from({length: 30}).map((_, i) => { const a = i * 0.5 + f / 10; const rr = 40 + i * 9; return `L ${540 + Math.cos(a) * rr} ${700 - i * 14 + Math.sin(a) * 30}`; }).join(' ')}`} fill="none" stroke={HOT} strokeWidth={10} strokeLinecap="round" opacity={0.7} /><text x={540} y={330} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={42} fill={HOT}>TOO HOT</text></g>}
        {dn > 0 && <g opacity={dn}><path d={`M 540 1100 ${Array.from({length: 22}).map((_, i) => { const a = i * 0.5 - f / 10; const rr = 40 + i * 9; return `L ${540 + Math.cos(a) * rr} ${1100 + i * 10 + Math.sin(a) * 26}`; }).join(' ')}`} fill="none" stroke={COLD} strokeWidth={10} strokeLinecap="round" opacity={0.7} /><text x={540} y={1400} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={42} fill={COLD}>TOO COLD</text></g>}
        <rect x={160} y={900} width={760} height={20} rx={10} fill="#8a94a8" stroke={INK2} strokeWidth={5} />
        <g transform={`translate(${540 + Math.sin(f / 22) * 40} ${860 + bob})`}><circle r={44} fill={GRN} stroke={INK2} strokeWidth={6} style={{filter: `drop-shadow(0 0 16px ${GRN})`}} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill="#fff">2%</text></g>
      </VSvg>
      <Head at={r(68.1)} out={r(70.4)} y={230} size={84}>THE GOAL ISN'T<br /><span style={{color: HOT}}>EXPENSIVE</span></Head>
      <Head at={r(70.6)} y={230} size={84}>IT'S <span style={{color: GRN}}>BALANCE</span></Head>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 6.7, Hook], [6.7, 11.8, Target], [11.8, 19.2, Falling], [19.2, 21.3, Choice], [21.3, 23.6, Anyway], [23.6, 28.7, BigBuys], [28.7, 33.5, Delay],
  [33.5, 37.4, Biz], [37.4, 50.2, Debt], [50.2, 53.6, Zero], [53.6, 60.9, Buffer], [60.9, 63.4, TooHot], [63.4, 68.1, Goal], [68.1, 76.5, Ending],
];

export const Short10Inflation: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <VignetteV />
    <Progress dur={SHORT10_DUR} c={GRN} />
    {withAudio && <Audio src={staticFile('short10/full_mix.wav')} />}
  </AbsoluteFill>
);
