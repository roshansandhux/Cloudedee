// short02 – "What Happens If You Accidentally Receive $1 Million?" (9:16, 60 s, narrator Hope). Timed from words.json.
// Fictional example, U.S. context. Mistaken deposits do not belong to the account holder; banks can reverse them (account can go
// negative if the money was spent/withdrawn); civil repayment/lawsuits and, where the person knowingly kept the money, criminal
// charges (e.g. theft) are possible. Waiting does not make it yours. Not legal advice – shown on screen.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Car, INK} from '../../doc/ins';
import {Gavel} from '../../doc/div';
import {BankB} from '../../doc/pay';
import {Estate, Cash} from '../../doc/rich';
import {Person} from '../../doc/Person';
import {DANIEL} from '../../doc/div';
import {W, H, sec, Wd, SP, VSvg, Fade, Pop, Big, Kick, Chip} from '../doc02-squid/short1/vkit';
import {Bg, Dust, Push, Stamp, Money} from '../short01-debt/Short';
import WORDS from './words.json';

export const SHORT02_DUR = 60 * 30;
const WD: Wd[] = (() => { const src = WORDS as Wd[]; const out: Wd[] = []; const lw = (i: number) => (src[i]?.word ?? '').toLowerCase();
  for (let i = 0; i < src.length; i++) {
    if (lw(i) === 'two' && lw(i + 1) === 'hundred' && lw(i + 2) === 'thousand' && lw(i + 3).startsWith('dollars')) { out.push({word: '$200,000', start: src[i].start, end: src[i + 3].end}); i += 3; continue; }
    if (lw(i) === 'million' && lw(i + 1).startsWith('dollars')) { out.push({word: '$1 MILLION', start: src[i].start, end: src[i + 1].end}); i += 1; continue; }
    out.push(src[i]); }
  return out; })();
const RED = '#ff4b4b', YEL = '#ffd23f', GRN = '#3ddc84';
const YOU = {...DANIEL, top: '#3a6fb0', hair: 'curly' as const, hairColor: '#2a1d16'};

// ---------- captions ----------
const NUM = new Set(['million', 'dollars', 'two', 'hundred', 'thousand', 'millionaire']);
const BAD = new Set(['mistake', 'reverse', 'negative', 'balance', 'lawsuit', 'criminal', 'charges', 'worse', 'repay', 'massive']);
const KEY = new Set(['bank', 'lamborghini', 'months', 'investigate', 'contact', 'legally', 'withdraw', 'spend']);
const BRK = new Set(['account', 'morning', 'million', 'it', 'you', 'mistake', 'congratulations', 'millionaire', 'exactly', 'notices', 'worse', 'deposit', 'balance', 'lamborghini', 'money', 'lawsuit', 'charges', 'yours', 'months', 'do', 'bank', 'investigate', 'life']);
const chunks: Wd[][] = (() => { const out: Wd[][] = []; let cur: Wd[] = []; WD.forEach((w) => { cur.push(w); const lw = w.word.toLowerCase().replace(/[^a-z']/g, ''); if (cur.length >= 3 || BRK.has(lw)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const i = chunks.findIndex((ch, k) => t >= ch[0].start - 0.05 && t < Math.min((chunks[k + 1]?.[0].start ?? 99) - 0.05, ch[ch.length - 1].end + 0.6));
  if (i < 0) return null; const c = chunks[i];
  const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1440, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 66, lineHeight: 1.1}}>
      {c.map((w, j) => { const lw = w.word.toLowerCase().replace(/[^a-z']/g, ''); const on = t >= w.start - 0.03; const now = on && t < w.end + 0.08;
        const txt = w.word.toUpperCase(); const money = w.word.startsWith('$');
        const col = money || NUM.has(lw) ? YEL : BAD.has(lw) ? RED : KEY.has(lw) ? YEL : '#ffffff';
        return <span key={j} style={{display: 'inline-block', margin: '0 15px', transform: `scale(${now ? 1.06 : 1})`, color: on ? col : 'rgba(255,255,255,0.35)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 4px 0 #000'}}>{txt}</span>; })}
    </div>
  );
};

// ---------- props ----------
const fmt = (v: number) => (v < 0 ? '−$' : '$') + Math.abs(Math.round(v)).toLocaleString('en-US');
const Phone: React.FC<{x?: number; y?: number; s?: number; bal: number; label?: string; flash?: number; neg?: boolean; rows?: [string, string, string][]}> = ({x = 540, y = 820, s = 1, bal, label = 'Available balance', flash = 0, neg = false, rows = []}) => {
  const f = useCurrentFrame();
  const col = neg ? RED : bal > 100000 ? GRN : '#ffffff';
  return (
    <div style={{position: 'absolute', left: x - 280 * s, top: y - 500 * s, width: 560, height: 1000, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 70, background: '#11131a', border: '10px solid #2b2e38', boxShadow: `0 30px 80px rgba(0,0,0,0.7), 0 0 ${80 * flash}px ${col}`}} />
      <div style={{position: 'absolute', left: 26, right: 26, top: 26, bottom: 26, borderRadius: 50, background: 'linear-gradient(180deg, #172238, #0b111c)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 190, top: 16, width: 130, height: 30, borderRadius: 15, background: '#000'}} />
        <div style={{position: 'absolute', left: 40, top: 90, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: '#8fb3e6', letterSpacing: 3}}>MY BANK</div>
        <div style={{position: 'absolute', left: 40, top: 140, fontFamily: F.head, fontWeight: 600, fontSize: 26, color: '#8d9bb0'}}>Checking ••4821</div>
        <div style={{position: 'absolute', left: 40, right: 40, top: 230, height: 230, borderRadius: 30, background: 'rgba(255,255,255,0.06)', border: `3px solid ${col}55`}}>
          <div style={{position: 'absolute', left: 30, top: 28, fontFamily: F.head, fontWeight: 600, fontSize: 26, color: '#8d9bb0'}}>{label}</div>
          <div style={{position: 'absolute', left: 30, right: 10, top: 80, fontFamily: F.head, fontWeight: 900, fontSize: Math.abs(bal) >= 1e6 ? 64 : 70, color: col, whiteSpace: 'nowrap', textShadow: `0 0 ${30 * (0.5 + 0.5 * Math.sin(f / 5)) * (flash + (neg ? 1 : 0))}px ${col}`}}>{fmt(bal)}</div>
        </div>
        {rows.map(([a, b, c2], i) => <div key={i} style={{position: 'absolute', left: 40, right: 40, top: 510 + i * 100, height: 80, borderBottom: '2px solid rgba(255,255,255,0.08)', fontFamily: F.head}}>
          <div style={{position: 'absolute', left: 0, top: 6, fontSize: 28, fontWeight: 700, color: '#e6ebf3'}}>{a}</div>
          <div style={{position: 'absolute', left: 0, top: 44, fontSize: 22, color: '#8d9bb0'}}>{b}</div>
          <div style={{position: 'absolute', right: 0, top: 14, fontSize: 30, fontWeight: 800, color: c2.startsWith('−') ? RED : GRN}}>{c2}</div></div>)}
      </div>
    </div>
  );
};
const Confetti: React.FC<{t: number; o?: number}> = ({t, o = 1}) => <VSvg o={o}>{Array.from({length: 70}).map((_, i) => {
  const x = random('cx' + i) * W + Math.sin(t / 12 + i) * 40, y = ((random('cy' + i) * H + t * (5 + random('cs' + i) * 7)) % (H + 100)) - 50;
  return <rect key={i} x={x} y={y} width={18} height={30} rx={3} fill={[YEL, GRN, '#5aa9ff', '#ff7ac8', '#ffffff'][i % 5]} transform={`rotate(${t * 6 + i * 40} ${x} ${y})`} />; })}</VSvg>;
const Lambo: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><Car x={0} y={0} s={1} sport c="#f2c230" /></g>;

// ================= scenes =================
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const jump = ramp(f, r(3.7), r(4.4), easeOut); const bal = 1240.18 + 1000000 * jump;
  return (
    <Fade d={d} inF={0} outF={5}>
      <Bg c1="#14223e" c2="#03050b" at={[540, 900]} />
      <Dust seed="h2" c="160,220,255" />
      <Push d={d} from={1} to={1.14} oy={900}>
        <Phone y={950} s={0.95} bal={bal} flash={jump} rows={[['Coffee', 'Yesterday', '−$4.50'], ['Paycheck', 'Mon', '+$1,180.00'], ...(jump > 0 ? [['DEPOSIT', 'Today 6:02 AM', '+$1,000,000.00'] as [string, string, string]] : [])]} />
      </Push>
      <div style={{position: 'absolute', top: 150, left: 0, right: 0}}><Big size={124} color="#ffffff" glow="rgba(60,220,132,0.5)">FREE <span style={{color: GRN}}>$1,000,000</span>?</Big></div>
      {jump > 0 && <Pop at={r(3.8)} y={1360}><Chip color={GRN} size={44}>+$1,000,000 DEPOSIT</Chip></Pop>}
    </Fade>
  );
};
const Confused: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={5} outF={4}>
      <Bg c1="#22304a" c2="#05070c" at={[540, 700]} />
      <Person x={540} y={1380} s={0.95} look={YOU} pose="phone" mouth="o" brow="raise" seed={2} />
      {[0, 1, 2].map((i) => { const a = ramp(f, r(5.4 + i * 0.6), r(5.8 + i * 0.6), easeOutBack); return <div key={i} style={{position: 'absolute', left: [260, 760, 820][i], top: [430, 380, 600][i] + Math.sin(f / 8 + i) * 12, fontFamily: F.head, fontWeight: 900, fontSize: 110, color: YEL, opacity: clamp01(a), transform: `scale(${a})`, textShadow: '0 4px 0 #000'}}>?</div>; })}
      <Pop at={r(5.5)} out={r(8.0)} y={180}><Chip color="#cfd8e6" size={46}>YOU DIDN'T EARN IT</Chip></Pop>
      <Pop at={r(6.5)} out={r(8.0)} y={290}><Chip color="#cfd8e6" size={46}>NOBODY GIFTED IT</Chip></Pop>
      <Stamp at={r(8.8)} text="BANK ERROR" y={250} size={100} />
    </Fade>
  );
};
const Party: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const frz = f >= r(12.5); const tf = frz ? r(12.5) : f; const g = ramp(f, r(12.5), r(12.9));
  return (
    <Fade d={d} inF={4} outF={5}>
      <AbsoluteFill style={{filter: `grayscale(${g}) brightness(${1 - 0.45 * g})`}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #ff9a5a 0%, #ffcf7a 45%, #3a6a4a 62%, #24462f 100%)'}} />
        <VSvg>
          <g transform={`translate(540 1060) scale(${1.05 + 0.05 * ramp(tf, 0, 60)})`}><Estate x={0} y={0} s={1.1} kind="villa" lit={1} /></g>
          <g transform={`translate(${-400 + 900 * ramp(tf, r(10.0), r(11.0), easeOut)} 0)`}><Lambo x={0} y={1330} s={1.5} /></g>
        </VSvg>
        <Confetti t={tf} />
        <Pop at={r(9.8)} y={220}><Big size={84} color="#fff" glow="rgba(255,200,60,0.7)">CONGRATULATIONS!</Big></Pop>
        <Pop at={r(11.0)} y={340}><Big size={68} color={YEL} glow="rgba(255,200,60,0.7)">YOU'RE A MILLIONAIRE</Big></Pop>
      </AbsoluteFill>
      {frz && <div style={{position: 'absolute', top: 560, left: 0, right: 0, opacity: g}}><Big size={110} color="#fff">WELL…<br /><span style={{color: RED}}>NOT EXACTLY.</span></Big></div>}
      {frz && <div style={{position: 'absolute', left: 40, top: 90, fontFamily: F.mono, fontSize: 34, color: '#fff', opacity: g * (Math.floor(f / 15) % 2)}}>❚❚ PAUSED</div>}
    </Fade>
  );
};
const NotYours: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const lock = ramp(f, r(17.0), r(17.6), easeOutBack);
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#1d2b26" c2="#040706" />
      <Phone y={880} s={0.85} bal={1001240.18} />
      <VSvg><g transform={`translate(540 1030) scale(${lock})`} opacity={clamp01(lock)}>
        <path d="M -70 -40 L -70 -100 Q -70 -170 0 -170 Q 70 -170 70 -100 L 70 -40" fill="none" stroke={RED} strokeWidth={26} strokeLinecap="round" />
        <rect x={-120} y={-50} width={240} height={190} rx={26} fill={RED} stroke={INK} strokeWidth={6} /><circle cx={0} cy={30} r={24} fill={INK} /><rect x={-9} y={30} width={18} height={60} fill={INK} /></g></VSvg>
      <Pop at={r(14.7)} y={200}><Kick color={GRN} size={42}>it's in your account…</Kick></Pop>
      <Pop at={r(16.7)} y={310}><Big size={96} color="#fff">BUT IT'S <span style={{color: RED}}>NOT YOURS</span></Big></Pop>
    </Fade>
  );
};
const Withdraw: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const cash = ramp(f, r(19.6), r(21.4));
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#2a2238" c2="#06040a" />
      <VSvg>
        <g transform="translate(540 760)"><rect x={-300} y={-380} width={600} height={760} rx={40} fill="#2b3142" stroke={INK} strokeWidth={8} />
          <rect x={-230} y={-320} width={460} height={260} rx={16} fill="#0e2a22" stroke="#3ddc8455" strokeWidth={4} />
          <text x={0} y={-230} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={40} fill={GRN}>WITHDRAW</text>
          <text x={0} y={-150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={64} fill="#fff">{fmt(1000000 * cash)}</text>
          <rect x={-200} y={60} width={400} height={30} rx={15} fill="#111" />
          {Array.from({length: 9}).map((_, i) => <rect key={i} x={-150 + (i % 3) * 110} y={140 + Math.floor(i / 3) * 70} width={80} height={50} rx={10} fill="#4a5266" stroke={INK} strokeWidth={4} />)}</g>
        <Cash x={600} y={1300} p={cash} cols={4} rows={6} s={1.1} seed="wd" />
      </VSvg>
      <Pop at={r(19.0)} y={170}><Big size={100} color="#fff">WITHDRAW IT</Big></Pop>
      <Pop at={r(20.4)} y={1100}><Chip color={YEL} size={44}>before the bank notices?</Chip></Pop>
    </Fade>
  );
};
const Reverse: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const drop = ramp(f, r(24.3), r(28.6), (x) => x * x * (3 - 2 * x)); const bal = 1240.18 - 200000 * ramp(f, r(27.4), r(28.6)) + 1000000 * (1 - ramp(f, r(24.3), r(26.5)));
  const neg = bal < 0; const spin = ramp(f, r(24.0), r(25.2), easeOut) * 360;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1={neg ? '#3a1216' : '#16243a'} c2="#050306" />
      <AbsoluteFill style={{transform: `translate(${neg && f < r(29) ? Math.sin(f * 2.3) * 6 : 0}px,0)`}}>
        <Phone y={960} s={0.85} bal={bal} neg={neg} flash={drop} rows={[['REVERSED', 'bank fix', '−$1M'], ['SPENT', 'already gone', '−$200K']].slice(0, drop > 0.1 ? (drop > 0.7 ? 2 : 1) : 0) as [string, string, string][]} />
      </AbsoluteFill>
      <VSvg><g transform={`translate(870 360) rotate(${-spin})`} opacity={ramp(f, r(23.9), r(24.3))}><path d="M -70 0 A 70 70 0 1 1 0 70" fill="none" stroke={RED} strokeWidth={18} strokeLinecap="round" /><path d="M -100 -10 L -70 30 L -40 -10 Z" fill={RED} /></g></VSvg>
      <Pop at={r(22.0)} y={190}><Kick color={RED} size={44}>here's where it gets worse</Kick></Pop>
      <Stamp at={r(24.4)} text="REVERSED" y={350} x={460} size={84} />
      {neg && <Pop at={r(28.4)} y={1340}><Chip color={RED} size={46}>MASSIVE NEGATIVE BALANCE</Chip></Pop>}
    </Fade>
  );
};
const Spent: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const drive = ramp(f, r(29.8), r(31.2), easeOut);
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#2e2a14" c2="#060503" at={[540, 1000]} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 500px 260px at 540px 1180px, rgba(255,220,120,0.3), rgba(0,0,0,0) 70%)'}} />
      <VSvg>
        <rect x={0} y={1180} width={W} height={20} fill="#2a2a2a" />
        <Lambo x={-300 + 840 * drive} y={1170} s={2.4} />
        <g transform={`translate(760 760) rotate(${-10 + 4 * Math.sin(f / 10)})`} opacity={ramp(f, r(31.4), r(31.9))}>
          <path d="M -150 -70 L 140 -70 L 190 0 L 140 70 L -150 70 Z" fill="#fff6d8" stroke={INK} strokeWidth={6} /><circle cx={150} cy={0} r={12} fill={INK} />
          <text x={-10} y={22} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={RED}>$200,000</text></g>
      </VSvg>
      <Pop at={r(30.1)} y={220}><Kick color={YEL} size={44}>now imagine you already…</Kick></Pop>
      <Pop at={r(31.2)} y={330}><Big size={104} color="#fff">SPENT <span style={{color: YEL}}>$200,000</span></Big></Pop>
      <Stamp at={r(33.3)} text="SOLD" y={560} x={300} size={84} c={YEL} rot={-14} />
    </Fade>
  );
};
const Paper: React.FC<{at: number; x: number; y: number; rot: number; title: string; c: string}> = ({at, x, y, rot, title, c}) => {
  const f = useCurrentFrame(); if (f < at) return null; const k = ramp(f, at, at + 9, easeOutBack);
  return <div style={{position: 'absolute', left: x - 230, top: y - 170 - (1 - k) * 300, width: 460, height: 340, transform: `rotate(${rot}deg) scale(${0.8 + 0.2 * k})`, opacity: clamp01(k * 2), background: '#efe9dc', borderRadius: 12, border: `6px solid ${INK}`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
    <div style={{margin: '26px 26px 0', padding: '10px 0', borderBottom: `6px solid ${c}`, fontFamily: F.head, fontWeight: 900, fontSize: 46, color: c, textAlign: 'center'}}>{title}</div>
    {[0, 1, 2, 3].map((i) => <div key={i} style={{margin: '22px 36px 0', height: 14, width: 380 - i * 60, borderRadius: 7, background: '#cfc6b4'}} />)}</div>;
};
const Court: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const hit = f >= r(38.6) && f < r(39.2) ? 1 : 0;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#2a1a14" c2="#060403" />
      <AbsoluteFill style={{background: `rgba(255,60,60,${0.25 * (1 - ramp(f, r(38.7), r(39.4))) * (f >= r(38.7) ? 1 : 0)})`}} />
      <Paper at={r(35.1)} x={330} y={560} rot={-8} title="REPAY: $1,000,000" c="#3a3530" />
      <Paper at={r(36.5)} x={720} y={760} rot={6} title="LAWSUIT" c="#b5462a" />
      <Paper at={r(38.1)} x={480} y={1010} rot={-3} title="CRIMINAL CHARGES" c={RED} />
      <VSvg><g opacity={ramp(f, r(37.9), r(38.3))}><Gavel x={850} y={1160} s={1.1} hit={hit} /></g></VSvg>
      <Pop at={r(34.5)} y={190}><Kick color="#ffcf9a" size={44}>you could face</Kick></Pop>
      <Pop at={r(39.6)} y={1350} x={420}><Chip color={YEL} size={40}>if you knowingly took it</Chip></Pop>
    </Fade>
  );
};
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'];
const Months: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const p = ramp(f, r(43.0), r(45.2)); const mi = Math.min(6, Math.floor(p * 6.99));
  const flip = (p * 6.99) % 1;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#1a2236" c2="#04050a" />
      <div style={{position: 'absolute', left: 240, top: 520, width: 600, height: 620, borderRadius: 30, background: '#f4efe4', border: `8px solid ${INK}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
        <div style={{height: 160, background: RED, borderBottom: `8px solid ${INK}`, fontFamily: F.head, fontWeight: 900, fontSize: 90, color: '#fff', textAlign: 'center', lineHeight: '160px'}}>{MONTHS[mi]}</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 260, color: '#2a2530', textAlign: 'center', lineHeight: '420px', transform: `rotateX(${p < 1 ? flip * 80 : 0}deg)`}}>{mi + 1}</div>
      </div>
      <Pop at={r(42.3)} y={200}><Kick color="#9fc8ff" size={44}>bank doesn't notice for</Kick></Pop>
      <Pop at={r(43.9)} y={310}><Big size={110} color="#fff">MONTHS?</Big></Pop>
      <Stamp at={r(45.6)} text="STILL NOT YOURS" y={1290} size={80} />
    </Fade>
  );
};
const Check: React.FC<{at: number; y: number; text: string; c: string; mark: string}> = ({at, y, text, c, mark}) => {
  const f = useCurrentFrame(); if (f < at) return null; const k = ramp(f, at, at + 10, easeOutBack);
  return <div style={{position: 'absolute', left: 110, right: 110, top: y, height: 130, borderRadius: 26, background: 'rgba(10,14,24,0.85)', border: `5px solid ${c}`, transform: `translateX(${(1 - k) * -300}px)`, opacity: clamp01(k * 2), display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', fontFamily: F.head, fontWeight: 900, fontSize: 50, color: '#fff', whiteSpace: 'nowrap'}}>
    <span style={{color: c, fontSize: 80}}>{mark}</span>{text}</div>;
};
const DoThis: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#14302a" c2="#030807" />
      <VSvg><g opacity={ramp(f, r(51.3), r(51.8))}><BankB x={780} y={1330} s={0.75} lit={1} glow={1} /></g></VSvg>
      <Person x={290} y={1400} s={0.5} look={YOU} pose="phone" mouth="flat" seed={5} />
      <Pop at={r(48.0)} y={190}><Big size={96} color="#fff">SO WHAT DO<br />YOU DO?</Big></Pop>
      <Check at={r(50.1)} y={400} text="DON'T SPEND IT" c={RED} mark="✕" />
      <Check at={r(51.4)} y={555} text="CALL YOUR BANK" c={GRN} mark="✓" />
      <Check at={r(52.7)} y={710} text="LET THEM INVESTIGATE" c={GRN} mark="✓" />
    </Fade>
  );
};
const Ending: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const m = ramp(f, r(54.4), r(56.4)); const v = 1000000 - 1200000 * m;
  const c = v >= 0 ? GRN : RED;
  return (
    <Fade d={d} inF={5} outF={0}>
      <Bg c1={v >= 0 ? '#12301f' : '#3a1216'} c2="#030303" />
      <Dust seed="en" />
      <div style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${1 + 0.15 * Math.sin(m * Math.PI)})`}}><Money v={fmt(v)} c={c} size={150} /></div>
      <Pop at={r(54.4)} y={900}><Kick color={c} size={44}>{v >= 0 ? 'someone else\'s mistake…' : '…your most expensive one'}</Kick></Pop>
      <Pop at={r(53.9)} y={250}><Big size={92} color="#fff">THE MOST<br /><span style={{color: RED}}>EXPENSIVE MISTAKE</span></Big></Pop>
      <Pop at={r(57.6)} y={1100}><Chip color={YEL} size={40}>isn't always your own</Chip></Pop>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 5.2, Hook], [5.2, 9.7, Confused], [9.7, 14.5, Party], [14.5, 18.8, NotYours], [18.8, 21.8, Withdraw], [21.8, 29.7, Reverse],
  [29.7, 34.3, Spent], [34.3, 42.1, Court], [42.1, 47.8, Months], [47.8, 53.7, DoThis], [53.7, 60, Ending],
];

export const Short02Million: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
      {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
      <Captions />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 100%)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / SHORT02_DUR) * 100}%`, background: GRN, boxShadow: `0 0 16px ${GRN}`}} />
      <div style={{position: 'absolute', top: 40, left: 0, right: 0, textAlign: 'center', fontFamily: F.head, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: 'rgba(230,235,245,0.75)', textShadow: '0 2px 6px #000'}}>Fictional example · U.S. law — exceptions apply · not legal advice</div>
      {withAudio && <Audio src={staticFile('short02/full_mix.wav')} />}
    </AbsoluteFill>
  );
};
