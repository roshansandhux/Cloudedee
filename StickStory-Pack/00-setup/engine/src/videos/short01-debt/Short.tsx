// short01 – "What Happens to Your Debt When You Die?" (9:16, ~65 s, narrator Hope). Timed from words.json.
// Facts (U.S.): CFPB "Does a person's debt go away when they die?" – debts are paid from the estate; family generally not
// responsible unless co-signer / joint account holder, community-property state, or legally responsible for the estate.
// FTC "Debts and deceased relatives" – collectors may contact the executor; you can ask for written validation.
// Secured loans (car): lender can repossess. Community property states: AZ CA ID LA NV NM TX WA WI.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Headstone, PhoneBig} from '../../doc/fun';
import {House, Car, Shield, INK} from '../../doc/ins';
import {Doc, TileUS, COMMUNITY} from '../../doc/div';
import {BankB, CardSvg} from '../../doc/pay';
import {Truck, Cash} from '../../doc/rich';
import {Person} from '../../doc/Person';
import {DANIEL, CLAIRE, MIA} from '../../doc/div';
import {W, H, sec, Wd, SP, VSvg, Fade, Pop, Big, Kick, Chip} from '../doc02-squid/short1/vkit';
import WORDS from './words.json';

export const SHORT01_DUR = 65 * 30;
const WD = WORDS as Wd[];
const RED = '#ff4b4b', YEL = '#ffd23f';

// ---------- captions: 3-word chunks, numbers yellow, debt words red ----------
const NUM = new Set(['hundred', 'thousand', 'dollars', 'twenty', 'eighty']);
const BAD = new Set(['die', 'owing', 'debt', 'owe', 'creditors', 'catch', 'co-signed', 'spouse', 'responsible', 'collector', 'deceased', 'bills', 'unpaid', 'lender']);
const KEY = new Set(['estate', 'inheritance', 'children', 'proof', 'writing', 'family', 'house', 'car', 'money']);
const BRK = new Set(['tomorrow', 'dollars', 'it', 'money', 'debt', 'behind', 'car', 'estate', 'paid', 'inheritance', 'interesting', 'owe', 'only', 'remaining', 'unpaid', 'responsible', 'catch', 'loan', 'account', 'laws', 'off', 'back', 'calls', 'pay', 'writing', 'belongings']);
const chunks: Wd[][] = (() => { const out: Wd[][] = []; let cur: Wd[] = []; WD.forEach((w) => { cur.push(w); if (cur.length >= 3 || BRK.has(w.word.toLowerCase())) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const i = chunks.findIndex((ch, k) => t >= ch[0].start - 0.05 && t < Math.min((chunks[k + 1]?.[0].start ?? 99) - 0.05, ch[ch.length - 1].end + 0.6));
  if (i < 0) return null; const c = chunks[i];
  const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1440, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 66, lineHeight: 1.1}}>
      {c.map((w, j) => { const lw = w.word.toLowerCase().replace(/[^a-z-]/g, ''); const on = t >= w.start - 0.03; const now = on && t < w.end + 0.08;
        const col = NUM.has(lw) ? YEL : BAD.has(lw) ? RED : KEY.has(lw) ? YEL : '#ffffff';
        const txt = lw === 'hundred' ? '$100,000' : lw === 'twenty' ? '$20,000' : lw === 'eighty' ? '$80,000' : w.word.toUpperCase();
        if ((lw === 'thousand' || lw === 'dollars') && j > 0) return null; if (lw === 'a' && c[j + 1]?.word.toLowerCase() === 'hundred') return null;
        return <span key={j} style={{display: 'inline-block', margin: '0 15px', transform: `scale(${now ? 1.06 : 1})`, color: on ? col : 'rgba(255,255,255,0.35)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 4px 0 #000'}}>{txt}</span>; })}
    </div>
  );
};

// ---------- shared look ----------
export const Bg: React.FC<{c1?: string; c2?: string; at?: [number, number]}> = ({c1 = '#1a2436', c2 = '#04060b', at = [540, 800]}) =>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 65% at ${at[0]}px ${at[1]}px, ${c1}, ${c2})`}} />;
export const Dust: React.FC<{seed: string; c?: string; n?: number}> = ({seed, c = '255,230,190', n = 40}) => {
  const f = useCurrentFrame();
  return <VSvg>{Array.from({length: n}).map((_, i) => { const x = random(seed + i) * W, y0 = random(seed + 'y' + i) * H; const y = (y0 - f * (0.4 + random(seed + 's' + i))) % H;
    return <circle key={i} cx={x + Math.sin(f / 40 + i) * 12} cy={y < 0 ? y + H : y} r={1.5 + random(seed + 'r' + i) * 3} fill={`rgba(${c},${0.15 + 0.35 * random(seed + 'o' + i)})`} />; })}</VSvg>;
};
export const Push: React.FC<{d: number; from?: number; to?: number; children: React.ReactNode; ox?: number; oy?: number}> = ({d, from = 1, to = 1.08, children, ox = 540, oy = 900}) => {
  const f = useCurrentFrame(); const s = from + (to - from) * clamp01(f / d);
  return <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>;
};
export const Stamp: React.FC<{at: number; text: string; c?: string; x?: number; y: number; rot?: number; size?: number}> = ({at, text, c = RED, x = 540, y, rot = -8, size = 92}) => {
  const f = useCurrentFrame(); if (f < at) return null; const k = ramp(f, at, at + 7, easeOut);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${2.2 - 1.2 * k})`, opacity: k, padding: '10px 34px', border: `10px solid ${c}`, borderRadius: 18, color: c, fontFamily: F.head, fontWeight: 900, fontSize: size, letterSpacing: 4, whiteSpace: 'nowrap', background: 'rgba(0,0,0,0.35)', boxShadow: `0 0 50px ${c}66`}}>{text}</div>;
};
export const Money: React.FC<{v: string; c?: string; size?: number; glow?: number}> = ({v, c = RED, size = 150, glow = 1}) => {
  const f = useCurrentFrame(); const p = 0.7 + 0.3 * Math.sin(f / 7);
  return <div style={{fontFamily: F.head, fontWeight: 900, fontSize: size, color: c, letterSpacing: -2, whiteSpace: 'nowrap', textShadow: `0 6px 0 rgba(0,0,0,0.6), 0 0 ${60 * p * glow}px ${c}`}}>{v}</div>;
};
export const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 34}) => <g transform={`translate(${x},${y})`}><circle r={r} fill="#f2c14e" stroke={INK} strokeWidth={5} /><text y={r * 0.38} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={r * 1.1} fill="#8a5a12">$</text></g>;
const Moon: React.FC = () => <VSvg><circle cx={900} cy={1000} r={150} fill="rgba(220,230,255,0.08)" /><circle cx={900} cy={1000} r={80} fill="#dfe6f5" opacity={0.85} /></VSvg>;
const Fog: React.FC<{y?: number}> = ({y = 1250}) => { const f = useCurrentFrame();
  return <VSvg>{[0, 1, 2].map((i) => <ellipse key={i} cx={((f * (0.8 + i * 0.4) + i * 400) % 1600) - 260} cy={y + i * 40} rx={520} ry={70} fill="rgba(190,205,230,0.08)" />)}</VSvg>; };

// ================= scenes =================
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const beat = 1 + 0.03 * Math.max(0, Math.sin(f / 4.5)) * (f < r(3.5) ? 1 : 0);
  return (
    <Fade d={d} inF={0} outF={5}>
      <Bg c1="#1b2640" c2="#03050a" at={[540, 700]} />
      <Moon />
      <Push d={d} from={1} to={1.12} oy={1100}>
        <VSvg>
          <rect x={0} y={1300} width={W} height={620} fill="#0a0f18" />
          <Headstone x={170} y={1340} s={0.8} c="#4a5262" o={0.6} text="" />
          <Headstone x={910} y={1330} s={0.9} c="#4a5262" o={0.6} text="" />
          <g transform={`translate(540 1400) scale(${1.9 * beat})`}><Headstone x={0} y={0} s={1} c="#7d8596" text="R.I.P." sub="YOU · 2026" /></g>
        </VSvg>
        <Fog y={1360} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: `scale(${1 + 0.06 * Math.sin(f / 6)})`}}><Money v="$100,000" size={150} /></div>
      </Push>
      <div style={{position: 'absolute', top: 150, left: 0, right: 0}}><Big size={130} color="#ffffff" glow="rgba(255,255,255,0.25)">YOU DIED.</Big></div>
      <div style={{position: 'absolute', top: 300, left: 0, right: 0}}><Big size={84} color={RED} glow="rgba(255,60,60,0.55)">YOU OWE $100,000.</Big></div>
      <Pop at={r(2.1)} y={470}><Chip color={RED} size={44}>OWED TO: THE BANK</Chip></Pop>
    </Fade>
  );
};
const FamBank: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const left = ramp(f, r(4.4), r(5.0), easeOut) * (1 - 0.4 * ramp(f, r(6.0), r(6.4))); const right = ramp(f, r(6.1), r(6.6), easeOut);
  return (
    <Fade d={d} inF={5} outF={5}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a1a12 0%, #2a1a12 50%, #0c1726 50%, #0c1726 100%)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(circle 500px at 540px 520px, rgba(255,170,90,0.25), rgba(0,0,0,0) 70%)'}} />
      <VSvg>
        <g opacity={0.45 + 0.55 * left} transform={`translate(0 ${(1 - left) * 40})`}>
        </g>
        <line x1={0} y1={960} x2={W} y2={960} stroke={YEL} strokeWidth={6} opacity={0.8} />
        <g opacity={0.3 + 0.7 * right} transform={`translate(540 1425) scale(${0.85 + 0.05 * right})`}><BankB x={0} y={0} s={1} lit={right} glow={right} /></g>
      </VSvg>
      <div style={{position: 'absolute', inset: 0, opacity: 0.45 + 0.55 * left, transform: `translateY(${(1 - left) * 40}px)`}}>
        <Person x={300} y={930} s={0.58} look={DANIEL} mouth="frown" brow="worry" seed={1} />
        <Person x={560} y={930} s={0.55} look={CLAIRE} mouth="o" brow="worry" seed={2} />
        <Person x={790} y={930} s={0.4} look={MIA} mouth="frown" brow="worry" seed={3} />
      </div>
      <Pop at={r(4.6)} y={140}><Kick color="#ffcf9a" size={42}>your family</Kick></Pop>
      <Pop at={r(5.3)} y={230}><Big size={92} color={YEL} glow="rgba(255,200,60,0.4)">PAY IT?</Big></Pop>
      <Pop at={r(6.7)} y={1020}><Kick color="#9fc8ff" size={42}>or the bank</Kick></Pop>
      <Pop at={r(7.2)} y={1095}><Big size={92} color="#9fc8ff" glow="rgba(100,160,255,0.4)">LOSES IT?</Big></Pop>
      <div style={{position: 'absolute', left: 470, top: 915, width: 140, height: 90, borderRadius: 45, background: '#000', border: `5px solid ${YEL}`, color: YEL, fontFamily: F.head, fontWeight: 900, fontSize: 64, textAlign: 'center', lineHeight: '82px', transform: `scale(${0.9 + 0.1 * Math.sin(f / 5)})`}}>?</div>
    </Fade>
  );
};
const Erase: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const rub = f >= r(9.6) && f < r(11.0) ? Math.sin(f * 0.9) * 160 : 0; const ex = ramp(f, r(9.2), r(9.7), easeOut);
  const smudge = ramp(f, r(9.8), r(10.9)) * 0.12;
  return (
    <Fade d={d} inF={5} outF={5}>
      <Bg c1="#2a2a30" c2="#050507" />
      <Push d={d} from={1.02} to={1.1}>
        <VSvg>
          <g transform="translate(540 820) rotate(-3)"><rect x={-380} y={-330} width={760} height={660} rx={16} fill="#efe9dc" stroke={INK} strokeWidth={8} />
            <text x={0} y={-220} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill="#3a3530" letterSpacing={6}>LOAN BALANCE</text>
            {[0, 1, 2].map((i) => <rect key={i} x={-300} y={150 + i * 50} width={600 - i * 120} height={16} rx={8} fill="#cfc6b4" />)}
            <text x={0} y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={150} fill={RED} opacity={1 - smudge}>$100,000</text></g>
          <g opacity={ex} transform={`translate(${540 + rub} ${780 - (1 - ex) * 300}) rotate(-20)`}>
            <rect x={-120} y={-60} width={240} height={120} rx={20} fill="#f08aa8" stroke={INK} strokeWidth={7} /><rect x={-120} y={-60} width={90} height={120} rx={20} fill="#4f7fd6" stroke={INK} strokeWidth={7} /></g>
        </VSvg>
      </Push>
      <Pop at={r(8.5)} y={230}><Kick color="#ddd" size={44}>death doesn't</Kick></Pop>
      <Pop at={r(9.0)} y={330}><Big size={110} color="#fff">ERASE DEBT</Big></Pop>
      <Stamp at={r(10.9)} text="STILL THERE" y={1240} />
    </Fade>
  );
};
const Estate: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const items: [number, number, (x: number, y: number, s: number) => React.ReactNode][] = [
    [13.3, 220, (x, y, s) => <Cash x={x} y={y + 60} s={s * 0.9} cols={3} rows={4} seed="m" />],
    [14.0, 540, (x, y, s) => <House x={x} y={y + 110} s={s * 0.75} lit={1} />],
    [14.7, 860, (x, y, s) => <Car x={x} y={y + 70} s={s * 0.95} c="#d24a4a" />],
  ];
  const drop = ramp(f, r(15.6), r(16.6), easeOut); const lid = ramp(f, r(16.6), r(17.0), easeOut);
  const glow = ramp(f, r(16.9), r(17.4));
  return (
    <Fade d={d} inF={5} outF={5}>
      <Bg c1="#1d2a3a" c2="#05080f" at={[540, 1100]} />
      <Dust seed="es" />
      <VSvg>
        {items.map(([t, x, draw], i) => { const a = ramp(f, r(t) - 2, r(t) + 8, easeOutBack); if (a <= 0) return null;
          const xx = x + (540 - x) * drop, yy = 560 + (1060 - 560) * drop; const s = (0.6 + 0.4 * a) * (1 - 0.55 * drop);
          return <g key={i} opacity={clamp01(a * 2) * (1 - ramp(f, r(16.5), r(16.8)))}>{draw(xx, yy, s)}</g>; })}
        <g transform="translate(540 1220)">
          <ellipse cx={0} cy={150} rx={380} ry={30} fill="rgba(0,0,0,0.5)" />
          <rect x={-330} y={-150} width={660} height={300} rx={24} fill="#3a2f22" stroke={INK} strokeWidth={8} />
          <rect x={-330} y={-150} width={660} height={300} rx={24} fill={`rgba(255,200,80,${0.25 * glow})`} />
          {[-220, 0, 220].map((x) => <rect key={x} x={x - 8} y={-150} width={16} height={300} fill="#c9a24a" stroke={INK} strokeWidth={4} />)}
          <g transform={`translate(0 -150) rotate(${-28 * (1 - lid)} -330 0)`}><rect x={-350} y={-50} width={700} height={60} rx={16} fill="#4a3c2c" stroke={INK} strokeWidth={8} /></g>
          <text x={0} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill="#f2c14e" letterSpacing={10} style={{filter: `drop-shadow(0 0 ${20 * glow}px #f2c14e)`}}>ESTATE</text>
        </g>
      </VSvg>
      <Pop at={r(11.8)} y={200}><Kick color={YEL} size={42}>everything you leave behind</Kick></Pop>
      <Pop at={r(13.3)} out={r(15.6)} y={420} x={220}><Chip color={T.green} size={40}>MONEY</Chip></Pop>
      <Pop at={r(14.0)} out={r(15.6)} y={420} x={540}><Chip color={YEL} size={40}>HOUSE</Chip></Pop>
      <Pop at={r(14.7)} out={r(15.6)} y={420} x={860}><Chip color={RED} size={40}>CAR</Chip></Pop>
    </Fade>
  );
};
const Creditors: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const flow1 = ramp(f, r(18.3), r(19.8)); const fam = ramp(f, r(20.2), r(20.7), easeOut); const flow2 = ramp(f, r(21.0), r(22.0));
  return (
    <Fade d={d} inF={5} outF={5}>
      <Bg c1="#1a2232" c2="#05070c" at={[540, 500]} />
      <VSvg>
        <g transform="translate(540 430) scale(0.62)"><rect x={-330} y={-150} width={660} height={300} rx={24} fill="#3a2f22" stroke={INK} strokeWidth={8} />
          <text x={0} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={110} fill="#f2c14e" letterSpacing={10}>ESTATE</text></g>
        {Array.from({length: 8}).map((_, i) => { const p = clamp01(flow1 * 1.6 - i * 0.08); if (p <= 0 || p >= 1) return null; return <Coin key={i} x={540 + (280 - 540) * p} y={560 + (900 - 560) * p - Math.sin(p * Math.PI) * 80} />; })}
        {Array.from({length: 4}).map((_, i) => { const p = clamp01(flow2 * 1.4 - i * 0.12); if (p <= 0 || p >= 1) return null; return <Coin key={i} x={540 + (800 - 540) * p} y={560 + (1000 - 560) * p - Math.sin(p * Math.PI) * 80} r={24} />; })}
        <g opacity={ramp(f, r(17.9), r(18.4))}><BankB x={280} y={1110} s={0.6} lit={1} /><CardSvg x={280} y={1230} s={0.7} c="#7a1f2b" c2="#c84a5a" label="CARD CO." /></g>
      </VSvg>
      <div style={{position: 'absolute', inset: 0, opacity: 0.3 + 0.7 * fam}}><Person x={720} y={1300} s={0.4} look={DANIEL} mouth="flat" seed={1} /><Person x={890} y={1300} s={0.38} look={CLAIRE} mouth="flat" seed={2} /></div>
      <Pop at={r(18.1)} y={700} x={280}><Chip color={RED} size={44}>1. CREDITORS</Chip></Pop>
      <Pop at={r(20.3)} y={700} x={800}><Chip color={YEL} size={44}>2. FAMILY</Chip></Pop>
      <Pop at={r(21.3)} y={1345} x={800}><Kick color={YEL} size={36}>inheritance</Kick></Pop>
      <Pop at={r(19.4)} y={180}><Big size={84} color="#fff">DEBTS GET PAID FIRST</Big></Pop>
    </Fade>
  );
};
const Twist: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sp = ramp(f, 0, 10, easeOut);
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: '#020203'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 380px 900px at 540px ${200 + 500 * sp}px, rgba(255,240,200,0.22), rgba(0,0,0,0) 70%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 460, color: YEL, transform: `scale(${0.6 + 0.4 * sp}) rotate(${Math.sin(f / 6) * 4}deg)`, textShadow: `0 0 80px ${YEL}`}}>?</div>
      <Pop at={r(22.7)} y={280}><Big size={100} color="#fff">BUT HERE'S<br />THE TWIST</Big></Pop>
    </Fade>
  );
};
const Bars: React.FC<{f: number; r: (s: number) => number; fade80?: number}> = ({f, r, fade80 = 0}) => {
  const debt = ramp(f, r(24.9), r(26.0), easeOut); const est = ramp(f, r(27.6), r(28.4), easeOut); const gap = ramp(f, r(29.4), r(30.2), easeOut);
  const base = 1300, full = 820; const dh = full * debt, eh = full * 0.2 * est;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <line x1={120} y1={base} x2={960} y2={base} stroke="#556" strokeWidth={4} />
      <rect x={200} y={base - dh} width={260} height={dh} rx={10} fill="#5a1620" stroke={RED} strokeWidth={6} />
      <rect x={620} y={base - eh} width={260} height={eh} rx={10} fill="#1d5a3a" stroke={T.green} strokeWidth={6} />
      {gap > 0 && <g opacity={gap * (1 - fade80)}>
        <rect x={620} y={base - full} width={260} height={full * 0.8} rx={10} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="24 14" />
        <rect x={620} y={base - full} width={260} height={full * 0.8} rx={10} fill={`rgba(255,75,75,${0.18 + 0.08 * Math.sin(f / 4)})`} />
      </g>}
      {fade80 > 0 && Array.from({length: 40}).map((_, i) => { const px = 620 + random('p' + i) * 260, py = base - full + random('q' + i) * full * 0.8; const up = fade80 * (120 + random('u' + i) * 300);
        return <rect key={i} x={px} y={py - up} width={14} height={14} fill={RED} opacity={(1 - fade80) * 0.9} transform={`rotate(${up} ${px} ${py - up})`} />; })}
    </svg>
  );
};
const Math1: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={0}>
      <Bg c1="#1c1f2c" c2="#05060a" />
      <Bars f={f} r={r} />
      <Pop at={r(25.2)} y={400} x={330}><Money v="$100K" size={90} /></Pop>
      <Pop at={r(25.5)} y={1360} x={330}><Kick color={RED} size={40}>debt</Kick></Pop>
      <Pop at={r(27.7)} y={1360} x={750}><Kick color={T.green} size={40}>estate</Kick></Pop>
      <Pop at={r(27.9)} y={1080} x={750}><Money v="$20K" size={90} c={T.green} /></Pop>
      <Pop at={r(30.0)} y={760} x={750}><Money v="$80K" size={100} c="#ffffff" glow={0.4} /></Pop>
      <Pop at={r(30.4)} y={170}><Big size={70} color="#fff">$100,000 − $20,000 = <span style={{color: RED}}>$80,000</span></Big></Pop>
    </Fade>
  );
};
const Unpaid: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const fd = ramp(f, r(31.6), r(33.4));
  return (
    <Fade d={d} inF={0} outF={5}>
      <Bg c1="#1c1f2c" c2="#05060a" />
      <Bars f={f + 9999} r={(s) => sec(s) - o + 9999} fade80={fd} />
      <div style={{position: 'absolute', left: 620, width: 260, top: 760, textAlign: 'center', opacity: 1 - fd, transform: `translateY(${-fd * 120}px)`}}><Money v="$80K" size={100} c="#fff" glow={0.4} /></div>
      <div style={{position: 'absolute', top: 120, left: 0, right: 0}}><Big size={70} color="#fff">$100,000 − $20,000 = <span style={{color: RED}}>$80,000</span></Big></div>
      <Stamp at={r(32.4)} text="UNPAID" y={700} x={750} rot={-12} size={80} c={T.green} />
      <Pop at={r(33.2)} y={1380}><Chip color="#9fb2cc" size={34}>if nobody else is legally responsible</Chip></Pop>
    </Fade>
  );
};
const Kids: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sh = ramp(f, r(36.1), r(36.8), easeOutBack);
  return (
    <Fade d={d} inF={5} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 540px 900px, #3a2a18, #0a0705)'}} />
      <Dust seed="kd" />
      <VSvg>
        <g transform={`translate(540 880) scale(${2.8 * sh})`} opacity={clamp01(sh)}><Shield x={0} y={0} c={T.green} check={ramp(f, r(37.1), r(37.6))} /></g>
      </VSvg>
      <Person x={250} y={1400} s={0.5} look={MIA} mouth="smile" seed={3} />
      <Person x={850} y={1400} s={0.42} look={{...DANIEL, top: '#6aa86a', hair: 'curly'}} mouth="grin" seed={4} flip />
      <Pop at={r(35.6)} y={200}><Kick color={YEL} size={44}>your children</Kick></Pop>
      <Pop at={r(36.2)} y={310}><Big size={100} color="#fff">DON'T INHERIT<br /><span style={{color: RED}}>YOUR DEBT</span></Big></Pop>
    </Fade>
  );
};
const Catch: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const flash = 1 - ramp(f, r(38.6), r(39.2)); const docIn = ramp(f, r(39.7), r(40.2), easeOutBack); const card = ramp(f, r(41.2), r(41.8), easeOutBack);
  const owe = ramp(f, r(43.6), r(44.0));
  return (
    <Fade d={d} inF={0} outF={5}>
      <Bg c1="#2a1418" c2="#060304" />
      <AbsoluteFill style={{background: `rgba(255,60,60,${0.45 * flash * (f >= r(38.6) ? 1 : 0)})`}} />
      <VSvg>
        <g opacity={clamp01(docIn)} transform={`translate(${300 - 60 * card} ${840 - 30 * card}) scale(${0.6 + 0.4 * docIn}) rotate(${-6})`}>
          <Doc x={0} y={0} w={420} h={540} title="LOAN AGREEMENT" lines={6} sign={ramp(f, r(40.1), r(40.8))} />
          <text x={0} y={330} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={YEL}>+ CO-SIGNER</text>
        </g>
        <g opacity={clamp01(card)} transform={`translate(760 1000) scale(${0.6 + 0.6 * card}) rotate(${8 - 8 * card})`}><CardSvg x={0} y={0} s={1.2} c="#1b2a4a" c2="#4a6ab0" name="YOU + PARTNER" label="JOINT ACCOUNT" /></g>
      </VSvg>
      <Pop at={r(38.7)} y={220}><Big size={130} color={RED} glow="rgba(255,60,60,0.6)">THE CATCH</Big></Pop>
      {owe > 0 && <Stamp at={r(43.6)} text="THEY STILL OWE" y={1330} size={74} />}
    </Fade>
  );
};
const Spouse: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const hi = ramp(f, r(45.3), r(45.9));
  return (
    <Fade d={d} inF={5} outF={5}>
      <Bg c1="#14223a" c2="#04070d" />
      <VSvg><g transform="translate(100 620)"><TileUS x={0} y={0} cell={80} at={r(44.7)} labels
        color={(st) => (COMMUNITY.includes(st) && hi > 0 ? `rgb(${Math.round(60 + 195 * hi)},${Math.round(80 - 5 * hi)},${Math.round(100 - 25 * hi)})` : '#3c4a62')} pop={(st) => (COMMUNITY.includes(st) ? hi : 0)} /></g></VSvg>
      <Pop at={r(44.8)} y={230}><Kick color="#9fc8ff" size={42}>certain state laws</Kick></Pop>
      <Pop at={r(46.4)} y={350}><Big size={96} color="#fff">YOUR <span style={{color: RED}}>SPOUSE</span><br />MAY OWE</Big></Pop>
      <Pop at={r(45.6)} y={1330}><Chip color={RED} size={34}>e.g. community property states</Chip></Pop>
    </Fade>
  );
};
const Repo: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const go = ramp(f, r(50.4), r(51.6), (x) => x * x); const truckIn = ramp(f, r(48.6), r(49.6), easeOut);
  return (
    <Fade d={d} inF={5} outF={3}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #0c1426 0%, #1a2238 60%, #10131a 60%)'}} />
      <VSvg>
        <rect x={0} y={1150} width={W} height={12} fill="#2a2f3a" />
        {Array.from({length: 6}).map((_, i) => <rect key={i} x={((i * 220 + f * 8 * go) % 1320) - 120} y={1230} width={110} height={10} fill="#e8d27a" opacity={0.5} />)}
        <g transform={`translate(${-go * 1400} 0)`}>
          <g opacity={truckIn} transform={`translate(${(1 - truckIn) * -500} 0)`}><Truck x={260} y={1140} s={0.62} logo="REPO" c="#2c2f38" /></g>
          {truckIn > 0.5 && <line x1={460} y1={1080} x2={560} y2={1090} stroke="#ccc" strokeWidth={6} strokeDasharray="10 6" />}
          <g transform={`rotate(${-6 * truckIn} 780 1140)`}><Car x={780} y={1140} s={1.45} c="#d24a4a" /><g transform="translate(780 860)"><rect x={-170} y={-40} width={340} height={80} rx={14} fill="#1a0e10" stroke={RED} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={RED}>LOAN: UNPAID</text><line x1={0} y1={40} x2={0} y2={150} stroke={RED} strokeWidth={4} /></g></g>
        </g>
      </VSvg>
      <Pop at={r(48.2)} y={300}><Big size={92} color="#fff">CAR NOT PAID OFF?</Big></Pop>
      <Pop at={r(49.8)} y={470}><Chip color={RED} size={50}>THE LENDER TAKES IT BACK</Chip></Pop>
    </Fade>
  );
};
const Collector: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const ring = f < r(55.6) ? 1 : 0; const doc = ramp(f, r(57.4), r(58.0), easeOutBack); const ph = 1 - ramp(f, r(57.2), r(57.8));
  return (
    <Fade d={d} inF={5} outF={5}>
      <Bg c1="#1a1530" c2="#05040a" />
      <VSvg>
        <g opacity={ph} transform={`translate(0 ${-80 * (1 - ph)})`}><PhoneBig x={540} y={830} s={1.6} ring={ring} text="DEBT COLLECTOR" sub="re: your late uncle" /></g>
        {doc > 0 && <g opacity={clamp01(doc)} transform={`translate(540 860) scale(${0.6 + 0.5 * doc})`}><Doc x={0} y={0} w={460} h={560} title="PROOF IN WRITING" lines={7} stamp="REQUESTED" stampC={T.green} stampO={ramp(f, r(58.4), r(58.8))} /></g>}
      </VSvg>
      <Pop at={r(52.6)} out={r(55.6)} y={250}><Kick color="#c9b8ff" size={42}>a collector calls you</Kick></Pop>
      <Pop at={r(54.2)} out={r(55.6)} y={350}><Big size={80} color="#fff">ABOUT A <span style={{color: RED}}>DECEASED</span><br />RELATIVE'S DEBT</Big></Pop>
      <Pop at={r(55.8)} out={r(57.3)} y={300}><Big size={120} color={RED} glow="rgba(255,60,60,0.6)">DON'T PAY YET</Big></Pop>
      <Pop at={r(57.5)} y={250}><Big size={100} color={T.green} glow="rgba(60,220,120,0.4)">ASK FOR PROOF</Big></Pop>
    </Fade>
  );
};
const Split: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sp = ramp(f, r(60.9), r(62.3), easeOut);
  return (
    <Fade d={d} inF={5} outF={0}>
      <Bg c1="#1e1a14" c2="#050403" />
      <Dust seed="sp" />
      <VSvg>
        <line x1={540} y1={500} x2={540} y2={1360} stroke="#fff" strokeWidth={6} strokeDasharray="20 16" opacity={sp} />
        <g transform={`translate(${-200 * sp} 0)`}><g transform={`translate(540 ${1000})`}>
          <rect x={-200} y={-200} width={400} height={360} rx={24} fill="#3a2f1a" stroke={YEL} strokeWidth={8} />
          <House x={-40} y={40} s={0.45} lit={1} /><Cash x={110} y={130} s={0.5} cols={2} rows={4} seed="sp" />
        </g></g>
        <g transform={`translate(${200 * sp} 0)`}><g transform="translate(540 1000)">
          <rect x={-200} y={-200} width={400} height={360} rx={24} fill="#3a1418" stroke={RED} strokeWidth={8} />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-40 + i * 40} ${-40 + i * 30}) rotate(${-8 + i * 8})`}><rect x={-90} y={-110} width={180} height={220} rx={8} fill="#efe9dc" stroke={INK} strokeWidth={5} /><text x={0} y={-50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={RED}>BILL</text>{[0, 1, 2].map((k) => <rect key={k} x={-60} y={-10 + k * 30} width={120 - k * 20} height={10} rx={5} fill="#cfc6b4" />)}</g>)}
        </g></g>
      </VSvg>
      <Pop at={r(59.6)} y={1300} x={540 - 200}><Chip color={YEL} size={40}>BELONGINGS</Chip></Pop>
      <Pop at={r(62.3)} y={1300} x={540 + 200}><Chip color={RED} size={40}>BILLS</Chip></Pop>
      <Pop at={r(61.0)} y={260}><Big size={96} color="#fff">NOT THE<br /><span style={{color: YEL}}>SAME THING.</span></Big></Pop>
      <Pop at={r(63.4)} y={1420}><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 26, color: '#9aa6b8'}}>Sources: CFPB · FTC</div></Pop>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 4.3, Hook], [4.3, 8.3, FamBank], [8.3, 11.6, Erase], [11.6, 17.8, Estate], [17.8, 22.4, Creditors], [22.4, 24.4, Twist],
  [24.4, 31.3, Math1], [31.3, 35.4, Unpaid], [35.4, 38.4, Kids], [38.4, 44.6, Catch], [44.6, 47.9, Spouse], [47.9, 51.5, Repo],
  [51.5, 59.1, Collector], [59.1, 65, Split],
];

export const Short01Debt: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
      {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
      <Captions />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 100%)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / SHORT01_DUR) * 100}%`, background: RED, boxShadow: `0 0 16px ${RED}`}} />
      <div style={{position: 'absolute', top: 40, left: 0, right: 0, textAlign: 'center', fontFamily: F.head, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: 'rgba(230,235,245,0.75)', textShadow: '0 2px 6px #000'}}>U.S. law — exceptions apply · not legal advice</div>
      {withAudio && <Audio src={staticFile('short01/full_mix.wav')} />}
    </AbsoluteFill>
  );
};
