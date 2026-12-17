// doc01 Short 3 – "Money by Telegraph" (1080×1920, 30 fps, Finn Explains). Narrator Hope, timed from words3.json.
// Facts: Western Union money transfer by telegraph from 1871 (corporate history); Swift payments-speed data (Sept 2025):
// ≈90% reach the destination bank within 1 hour, ≈43% are credited to the end customer within 1 hour. Clerks/towns/amounts are illustrative.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOutBack} from '../../../doc/lib';
import {FinnSuit} from '../../../doc/FinnSuit';
import {Person} from '../../../doc/Person';
import {BankIcon, Banknote} from '../../../doc/icons';
import {VBg, Push, Fade, Pop, Big, Kick, Glass, Packet} from './Short1';
import WORDS from './words3.json';

export const DOC01_SHORT3_DUR = 72 * 30;
const W = 1080, H = 1920;
const sec = (s: number) => Math.round(s * 30);
type Wd = {word: string; start: number; end: number};
const WD = WORDS as Wd[];
type SP = {d: number; o: number};
const SEPIA = '#e9d3a8', INKB = '#3a2a18';
const CLERK = {outfit: 'vest' as const, top: '#6b4a2e', bottom: '#3b2f25', hair: 'side' as const, hairColor: '#3a2a1c', mustache: true, skin: '#e8b48c'};
const CLERK2 = {outfit: 'vest' as const, top: '#2f4a5e', bottom: '#2b2b2b', hair: 'short' as const, hairColor: '#7a5a3a', beard: true, skin: '#d9a07a'};
const CUST = {outfit: 'dress' as const, top: '#8a3b3b', bottom: '#8a3b3b', hair: 'bun' as const, hairColor: '#4a2f1c'};

const SepiaV: React.FC<{seed?: string}> = ({seed = 'sp'}) => {
  const f = useCurrentFrame(); const fl = 0.94 + 0.06 * random(seed + Math.floor(f / 2));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 60% at 50% 42%, #c9a878, #5a4128 85%)', filter: `brightness(${fl})`}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 16}).map((_, i) => { const k = Math.floor(f / 3) + i * 7; if (random(seed + 'd' + k) < 0.6) return null;
          return <circle key={i} cx={random(seed + 'x' + k) * W} cy={random(seed + 'y' + k) * H} r={1 + random(seed + 'r' + k) * 2.5} fill="rgba(40,25,10,0.5)" />; })}
        {random(seed + 'l' + Math.floor(f / 4)) > 0.7 && <line x1={random(seed + 'lx' + Math.floor(f / 4)) * W} y1={0} x2={random(seed + 'lx' + Math.floor(f / 4)) * W + 6} y2={H} stroke="rgba(40,25,10,0.25)" strokeWidth={2} />}
      </svg>
    </AbsoluteFill>
  );
};
const SBig: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 96}) => (
  <div style={{width: 980, textAlign: 'center', fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 900, fontSize: size, color: INKB, lineHeight: 1.05, textShadow: '0 2px 0 rgba(255,240,210,0.5)'}}>{children}</div>
);
/** telegraph line between two x positions at height y; morse pulses travel when p in (0,1) */
const Wire: React.FC<{x0: number; x1: number; y: number; p?: number; color?: string}> = ({x0, x1, y, p = -1, color = INKB}) => {
  const poles = 5;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: poles}).map((_, i) => { const x = x0 + (x1 - x0) * (i / (poles - 1)); return <g key={i}><line x1={x} y1={y - 20} x2={x} y2={y + 260} stroke={color} strokeWidth={10} /><line x1={x - 40} y1={y} x2={x + 40} y2={y} stroke={color} strokeWidth={8} /></g>; })}
      {Array.from({length: poles - 1}).map((_, i) => { const a = x0 + (x1 - x0) * (i / (poles - 1)), b = x0 + (x1 - x0) * ((i + 1) / (poles - 1)); return <path key={i} d={`M ${a} ${y} Q ${(a + b) / 2} ${y + 40} ${b} ${y}`} fill="none" stroke={color} strokeWidth={4} />; })}
      {p > 0 && p < 1 && [0, 0.05, 0.08, 0.13].map((dlt, k) => { const q = p - dlt; if (q <= 0 || q >= 1) return null; const x = x0 + (x1 - x0) * q; return k % 2 ? <rect key={k} x={x - 22} y={y + 6} width={44} height={14} rx={7} fill="#ffd45a" style={{filter: 'drop-shadow(0 0 10px #ffb400)'}} /> : <circle key={k} cx={x} cy={y + 13} r={10} fill="#ffd45a" style={{filter: 'drop-shadow(0 0 10px #ffb400)'}} />; })}
    </svg>
  );
};
const Note: React.FC<{label?: string; w?: number}> = ({label = '$', w = 200}) => (
  <svg width={w + 20} height={w * 0.47 + 20} viewBox={`${-w / 2 - 10} ${-w * 0.235 - 10} ${w + 20} ${w * 0.47 + 20}`}><Banknote w={w} h={w * 0.47} label={label} /></svg>
);

// ---------------------------------------------------------------- captions
const BRK = new Set(['telegraph', 'days', 'slower', 'internet', 'distance', '1871', 'wires', 'town', 'wire', 'drawer', 'Wait', 'traveled', 'Exactly', 'did', 'later', 'way', 'fly', 'thing', 'part', 'hour', 'fast', 'stuck', 'zones', 'hops', 'years', 'faster', "didn't", 'Explains', 'title', 'Today']);
const chunks: Wd[][] = (() => { const out: Wd[][] = []; let cur: Wd[] = []; WD.forEach((w) => { cur.push(w); if (cur.length >= 3 || BRK.has(w.word)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const i = chunks.findIndex((ch, k) => t >= ch[0].start - 0.05 && t < Math.min((chunks[k + 1]?.[0].start ?? 99) - 0.05, ch[ch.length - 1].end + 0.6));
  if (i < 0 || t > 64.1) return null; const c = chunks[i];
  const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 1330, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 62, lineHeight: 1.1}}>
      {c.map((w, j) => { const on = t >= w.start - 0.03; return <span key={j} style={{display: 'inline-block', margin: '0 10px', color: on ? (t < w.end + 0.08 ? T.gold : T.text) : 'rgba(238,242,247,0.35)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 4px 0 #000'}}>{w.word.toUpperCase()}</span>; })}
    </div>
  );
};

// ---------------------------------------------------------------- scenes
const A_Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sand = ramp(f, r(6.0), r(8.8), (x) => x);
  return (
    <Fade d={d} inF={1}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 640, overflow: 'hidden'}}><SepiaV seed="h" />
        <Wire x0={120} x1={960} y={250} p={((f % 50) / 50)} />
        <Pop at={2} x={540} y={140}><SBig size={110}>1871</SBig></Pop>
        <Pop at={r(3.4)} x={540} y={590}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: INKB}}>BY TELEGRAPH ⚡</div></Pop>
      </div>
      <div style={{position: 'absolute', left: 0, top: 640, width: W, height: 640, overflow: 'hidden'}}><VBg tint="20,60,110" seed="h2" />
        <Pop at={r(4.79)} x={540} y={140}><Big size={110} color={T.cyan}>2026</Big></Pop>
        <Pop at={r(6.12)} x={540} y={360}><svg width={160} height={220} viewBox="0 0 160 220"><path d="M 20 10 L 140 10 L 140 30 Q 140 90 90 110 Q 140 130 140 190 L 140 210 L 20 210 L 20 190 Q 20 130 70 110 Q 20 90 20 30 Z" fill="rgba(111,214,255,0.12)" stroke={T.cyan} strokeWidth={6} />
          <path d={`M 40 ${30 + 60 * sand} L 120 ${30 + 60 * sand} L 80 100 Z`} fill={T.gold} /><path d={`M 30 200 L 130 200 L 80 ${200 - 70 * sand} Z`} fill={T.gold} /></svg></Pop>
        <Pop at={r(7.79)} x={540} y={560}><Big size={70} color={T.red}>STILL TAKES DAYS?!</Big></Pop>
      </div>
      <div style={{position: 'absolute', left: 0, top: 632, width: W, height: 16, background: '#000'}} />
    </Fade>
  );
};
const B_Slower: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const row = (at: number, y: number, label: string, icon: string) => (
    <Pop at={at} x={540} y={y}><Glass w={860} h={170} accent={T.red} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '0 44px', boxSizing: 'border-box'}}>
      <div style={{fontSize: 80}}>{icon}</div><div style={{flex: 1, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text, textDecoration: f > at + 10 ? 'line-through' : undefined, textDecorationColor: T.red, textDecorationThickness: 8}}>{label}</div>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.red}}>{f > at + 8 ? '✗' : ''}</div></Glass></Pop>
  );
  return (
    <Fade d={d}><VBg tint="60,30,60" /><Push d={d} z={[1, 1.06]}>
      <Pop at={0} x={540} y={300}><Big size={100}>HOW DID WE GET <span style={{color: T.red}}>SLOWER?</span></Big></Pop>
      {row(r(10.82), 650, 'THE INTERNET', '🌐')}{row(r(12.09), 870, 'THE DISTANCE', '📏')}
    </Push></Fade>
  );
};
const C_1871: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d}><SepiaV seed="c" /><Push d={d} z={[1.1, 1]}>
      <Pop at={0} x={540} y={280}><SBig size={150}>1871</SBig></Pop>
      <Pop at={r(15.4)} x={540} y={460}><div style={{padding: '14px 36px', border: `5px solid ${INKB}`, borderRadius: 10, fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 900, fontSize: 56, color: INKB, letterSpacing: 4, whiteSpace: 'nowrap'}}>WESTERN UNION</div></Pop>
      <Wire x0={100} x1={980} y={760} p={ramp(f, r(17.0), r(19.0), (x) => x)} />
      <Pop at={r(17.48)} x={540} y={1180}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: INKB}}>MONEY · BY · WIRE</div></Pop>
    </Push></Fade>
  );
};
const D_Clerks: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const give = ramp(f, r(19.5), r(20.3)); const msg = ramp(f, r(21.44), r(23.2), (x) => x); const pay = ramp(f, r(24.8), r(25.8));
  return (
    <Fade d={d}><SepiaV seed="d" /><Push d={d} z={[1, 1.05]}>
      <Wire x0={180} x1={900} y={330} p={msg} />
      {/* office counters */}
      {[[230, 'TOWN A'], [850, 'TOWN B']].map(([x, l]) => <div key={l as string}><div style={{position: 'absolute', left: (x as number) - 190, top: 980, width: 380, height: 140, background: '#7a5634', border: `5px solid ${INKB}`, borderRadius: 8}} />
        <div style={{position: 'absolute', left: (x as number) - 120, top: 470, width: 240, textAlign: 'center', fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 900, fontSize: 40, color: INKB}}>{l}</div></div>)}
      <Person x={180} y={1000} s={0.36} look={CLERK} pose={f < r(20.3) ? 'hold' : 'type'} mouth="smile" seed={4} />
      <Person x={330} y={1180} s={0.3} look={CUST} pose="give" mouth="smile" seed={5} flip />
      <Person x={900} y={1000} s={0.36} look={CLERK2} pose={f > r(24.8) ? 'give' : 'down'} mouth={f > r(24.8) ? 'grin' : 'smile'} seed={6} flip />
      <Person x={720} y={1180} s={0.3} look={{outfit: 'shirt', top: '#4a6a3a', hair: 'cap', hairColor: '#3a2a1c'}} pose="down" mouth={pay > 0.5 ? 'grin' : 'flat'} seed={7} />
      {/* cash: customer → drawer A (stays) */}
      <div style={{position: 'absolute', left: 300 - 110 * give, top: 960 - 40 * give, transform: 'translate(-50%,-50%) scale(0.55)', opacity: ramp(f, r(19.4), r(19.6))}}><Note label="$50" /></div>
      {/* drawer B pays out its own cash */}
      <div style={{position: 'absolute', left: 860 - 120 * pay, top: 1000 - 60 * Math.sin(Math.PI * pay), transform: 'translate(-50%,-50%) scale(0.55)', opacity: ramp(f, r(24.8), r(25.0))}}><Note label="$50" /></div>
      <Pop at={r(21.44)} x={540} y={240}><div style={{padding: '10px 26px', background: SEPIA, border: `4px solid ${INKB}`, fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: INKB}}>PAY $50 TO BEARER · · — ·</div></Pop>
      <Pop at={r(26.25)} x={850} y={860}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: INKB, background: SEPIA, padding: '6px 16px', border: `3px solid ${INKB}`, borderRadius: 8}}>FROM HIS OWN DRAWER</div></Pop>
    </Push><div style={{position: 'absolute', left: 60, top: 1240, fontFamily: F.body, fontWeight: 600, fontSize: 24, letterSpacing: 2, color: 'rgba(58,42,24,0.8)'}}>ILLUSTRATIVE</div></Fade>
  );
};
const E_ReHook: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <Fade d={d}><VBg tint="70,50,20" y={40} /><Push d={d} z={[1, 1.12]}>
      <Pop at={0} x={540} y={620} from={0.2}><div style={{transform: `rotate(${Math.sin(f / 5) * 8}deg)`}}><Note label="$50" w={360} /></div></Pop>
      <Pop at={4} x={540} y={420}><div style={{fontSize: 150}}>🤔</div></Pop>
      <Pop at={8} x={540} y={900}><Big size={100}>THE MONEY <span style={{color: T.gold}}>NEVER TRAVELED?</span></Big></Pop>
    </Push></Fade>
  );
};
const F_Message: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const tick = ramp(f, r(33.9), r(34.8));
  return (
    <Fade d={d}><SepiaV seed="f" /><Push d={d} z={[1.04, 1]}>
      <Pop at={r(31.58)} x={540} y={290}><SBig size={96}>ONLY THE MESSAGE DID ✉</SBig></Pop>
      <Pop at={r(33.15)} x={540} y={780}><div style={{width: 820, background: SEPIA, border: `5px solid ${INKB}`, borderRadius: 10, padding: '30px 40px', boxSizing: 'border-box', fontFamily: F.mono, color: INKB, transform: 'rotate(-1.5deg)'}}>
        <div style={{fontSize: 34, fontWeight: 700, letterSpacing: 3}}>LEDGER · SETTLE LATER</div><div style={{height: 3, background: INKB, margin: '14px 0 20px'}} />
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 40}}><span>Town A owes B</span><span>$50</span></div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 40, marginTop: 14}}><span>Settled</span><span style={{color: '#2f6a2f', opacity: tick, fontWeight: 700}}>✓ later</span></div></div></Pop>
    </Push></Fade>
  );
};
const G_Today: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const crawl = ramp(f, r(39.1), d + 20, (x) => x);
  return (
    <Fade d={d}><VBg tint="20,60,110" /><Push d={d} z={[1, 1.05]}>
      <Pop at={0} x={540} y={260}><Big size={90}>TODAY: <span style={{color: T.cyan}}>SAME IDEA</span></Big></Pop>
      <Pop at={2} x={150} y={720}><svg width={200} height={170} viewBox="-100 -90 200 170"><BankIcon color={T.cyan} /></svg></Pop>
      <Pop at={4} x={930} y={720}><svg width={200} height={170} viewBox="-100 -90 200 170"><BankIcon color={T.gold} /></svg></Pop>
      {Array.from({length: 6}).map((_, i) => <Packet key={i} p={ramp(f, r(37.88) + i * 7, r(37.88) + i * 7 + 18, (x) => x)} x0={230} y0={660} x1={850} y1={660} bend={0} color={T.cyan} label="✉" />)}
      <Pop at={r(37.88)} x={540} y={540}><Kick color={T.cyan}>messages fly ⚡</Kick></Pop>
      <div style={{position: 'absolute', left: 230 + 620 * crawl * 0.6, top: 900, transform: 'translate(-50%,-50%) scale(0.6)', opacity: ramp(f, r(39.1), r(39.4))}}><Note label="$" /></div>
      <Pop at={r(39.17)} x={540} y={1050}><Kick color={T.gold}>money settles later 🐢</Kick></Pop>
    </Push></Fade>
  );
};
const H_Fast: React.FC<SP> = ({d, o}) => {
  const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d}><VBg tint="90,70,10" y={45} /><Push d={d} z={[1, 1.1]}>
      <Pop at={r(42.07)} x={540} y={560} from={0.2}><div style={{fontSize: 260, filter: 'drop-shadow(0 0 40px rgba(255,212,90,0.8))'}}>⚡</div></Pop>
      <Pop at={r(42.82)} x={540} y={900}><Big size={96}>THE MESSAGE IS <span style={{color: T.gold}}>THE FAST PART</span></Big></Pop>
    </Push></Fade>
  );
};
const I_Stats: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const bar = (y: number, at: number, pct: number, label: string, color: string) => (
    <Pop at={at} x={540} y={y}><div style={{width: 900}}>
      <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text, marginBottom: 14}}>{label}</div>
      <div style={{height: 90, borderRadius: 20, background: '#0e1a2d', border: `3px solid ${T.line}`, overflow: 'hidden', position: 'relative'}}>
        <div style={{height: '100%', width: `${pct * ramp(f, at, at + 30)}%`, background: color, boxShadow: `0 0 30px ${color}`}} />
        <div style={{position: 'absolute', right: 24, top: 6, fontFamily: F.head, fontWeight: 900, fontSize: 66, color: T.text, textShadow: '0 3px 0 #000'}}>{Math.round(pct * ramp(f, at, at + 30))}%</div></div></div></Pop>
  );
  return (
    <Fade d={d}><VBg tint="20,50,90" /><Push d={d} z={[1.03, 1]}>
      <Pop at={0} x={540} y={250}><Kick>within 1 hour</Kick></Pop>
      {bar(520, r(45.07), 90, '🏦 Reach the other bank', T.cyan)}
      {bar(860, r(49.6), 43, '👤 Land in your account', T.red)}
    </Push><div style={{position: 'absolute', left: 60, top: 1230, fontFamily: F.body, fontWeight: 500, fontSize: 24, color: 'rgba(200,210,225,0.8)'}}><span style={{color: T.gold, fontWeight: 800, marginRight: 10}}>SOURCE</span>Swift payments-speed data (Sept 2025)</div></Fade>
  );
};
const J_Stuck: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const obs: [string, string, number][] = [['🔍', 'CHECKS', 54.74], ['🕐', 'TIME ZONES', 55.35], ['⛔', 'CUT-OFF TIMES', 56.28], ['🏦', 'HOPS', 57.39]];
  const stopAt = obs.filter((x) => f >= r(x[2])).length; const cx = 140 + stopAt * 200 + Math.sin(f / 3) * (stopAt ? 4 : 0);
  return (
    <Fade d={d}><VBg tint="90,30,30" /><Push d={d} z={[1, 1.05]} shake={[r(53.88), 10]}>
      <Pop at={0} x={540} y={260}><Big size={110} color={T.red}>STUCK.</Big></Pop>
      {obs.map(([ic, l, t], i) => <Pop key={l} at={r(t)} x={240 + i * 200} y={i % 2 ? 960 : 640}><div style={{textAlign: 'center'}}><div style={{fontSize: 110}}>{ic}</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text, whiteSpace: 'nowrap'}}>{l}</div></div></Pop>)}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}><path d="M 100 800 L 980 800" stroke="rgba(255,255,255,0.15)" strokeWidth={10} strokeDasharray="20 20" /></svg>
      <div style={{position: 'absolute', left: cx, top: 800, transform: 'translate(-50%,-50%) scale(0.55)'}}><Note label="$" /></div>
    </Push></Fade>
  );
};
const K_Twist: React.FC<SP> = ({d, o}) => {
  const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d}><VBg tint="40,40,60" y={45} /><Push d={d} z={[1.05, 1]}>
      <Pop at={0} x={540} y={260}><Big size={86}>150 YEARS LATER…</Big></Pop>
      <Pop at={r(60.91)} x={540} y={560}><Glass w={880} h={190} accent={T.green} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 50px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>✉ MESSAGE</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.green}}>FASTER ⚡</div></Glass></Pop>
      <Pop at={r(62.54)} x={540} y={830}><Glass w={880} h={190} accent={T.red} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 50px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>🤝 TRUST</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.red}}>DIDN'T 🐢</div></Glass></Pop>
    </Push></Fade>
  );
};
const L_Cta: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const bob = Math.sin(f / 8) * 14;
  return (
    <Fade d={d} outF={1}><VBg tint="30,60,110" y={40} /><Push d={d} z={[1.04, 1]}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 32, letterSpacing: 9, color: 'rgba(238,242,247,0.7)'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
      <Pop at={0} x={540} y={250}><Big size={78}>SEE WHERE YOUR MONEY <span style={{color: T.gold}}>GETS STUCK</span></Big></Pop>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: ramp(f, 4, 16)}}><FinnSuit x={230} y={1170} s={0.56} pose="tap" mouth="flat" brow="raise" /></div>
      <Pop at={r(66.34)} x={745} y={720}><Glass w={500} h={330} accent={T.gold} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: T.gold}}>FULL DOCUMENTARY</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text, textAlign: 'center', lineHeight: 1.05}}>How Money Travels Around the World</div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.muted}}>on Finn Explains</div></Glass></Pop>
      <Pop at={r(67.54)} x={745} y={990}><div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 40px', borderRadius: 22, background: '#ff0033', boxShadow: '0 0 40px rgba(255,0,51,0.6)', transform: `scale(${1 + 0.04 * Math.sin(f / 5)})`}}>
        <svg width={64} height={46} viewBox="0 0 64 46"><rect width={64} height={46} rx={12} fill="#fff" /><path d="M 26 13 L 42 23 L 26 33 Z" fill="#ff0033" /></svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff'}}>WATCH NOW</div></div></Pop>
      <Pop at={r(68.65)} x={540} y={1240}><div style={{textAlign: 'center', transform: `translateY(${bob}px)`}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text, textShadow: '0 4px 0 #000'}}>TAP THE LINK BELOW THE TITLE</div>
        <div style={{fontSize: 90, color: T.gold, lineHeight: 1}}>↓</div></div></Pop>
    </Push></Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 8.9, A_Hook], [8.9, 13.75, B_Slower], [13.75, 19.0, C_1871], [19.0, 27.3, D_Clerks], [27.3, 30.45, E_ReHook], [30.45, 35.15, F_Message],
  [35.15, 40.8, G_Today], [40.8, 44.7, H_Fast], [44.7, 52.85, I_Stats], [52.85, 58.8, J_Stuck], [58.8, 64.2, K_Twist], [64.2, 72, L_Cta],
];
export const Doc01Short3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
      <Captions />
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / DOC01_SHORT3_DUR) * 100}%`, background: T.gold, boxShadow: `0 0 16px ${T.gold}`}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)'}} />
      <Audio src={staticFile('doc01/short3_mix.wav')} />
    </AbsoluteFill>
  );
};
