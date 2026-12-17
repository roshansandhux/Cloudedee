// doc01 Short 1 – "One Typo" (1080×1920, 30 fps). Narrator Hope (ElevenLabs), timed from words.json (pocketsphinx alignment).
// Hook framework: $1B hook → rule out guesses → scene → stakes → re-hook → tease → fast payoff → twist tied to the full doc → CTA.
// The recipient organisation is never named; Swift is shown as NOT hacked (stolen credentials of a real bank).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, commas} from '../../../doc/lib';
import {FinnSuit} from '../../../doc/FinnSuit';
import {BankIcon} from '../../../doc/icons';
import WORDS from './words.json';

export const DOC01_SHORT1_DUR = 66 * 30;
const W = 1080, H = 1920;
const sec = (s: number) => Math.round(s * 30);
type Wd = {word: string; start: number; end: number};
const WD = WORDS as Wd[];

// ---------------------------------------------------------------- shared pieces
export const VBg: React.FC<{tint?: string; seed?: string; y?: number}> = ({tint = '20,60,120', seed = 'v', y = 42}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 55% at 50% ${y}%, rgba(${tint},0.6), rgba(5,8,15,1) 75%)`}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 46}).map((_, i) => {
          const z = 0.3 + random(seed + 'z' + i) * 0.7;
          const x = (random(seed + 'x' + i) * 1200 + f * 0.4 * z + Math.sin(f / 50 + i) * 10) % 1200 - 60;
          const yy = (random(seed + 'y' + i) * 2000 - f * 0.5 * z + 2000) % 2000 - 40;
          return <circle key={i} cx={x} cy={yy} r={2.8 * z} fill={`rgba(150,205,255,${0.4 * z * (0.5 + 0.5 * Math.sin(f / 15 + i))})`} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
export const Push: React.FC<{d: number; z?: [number, number]; children: React.ReactNode; shake?: [number, number]}> = ({d, z = [1, 1.07], children, shake}) => {
  const f = useCurrentFrame(); const p = clamp01(f / d); const zz = z[0] + (z[1] - z[0]) * p * p * (3 - 2 * p);
  const k = shake && f >= shake[0] && f < shake[0] + 12 ? (1 - (f - shake[0]) / 12) * shake[1] : 0;
  return <AbsoluteFill style={{transform: `translate(${Math.sin(f * 2.3) * k}px,${Math.cos(f * 2.9) * k}px) scale(${zz})`}}>{children}</AbsoluteFill>;
};
/** whole-scene fade in/out */
export const Fade: React.FC<{d: number; children: React.ReactNode; inF?: number; outF?: number}> = ({d, children, inF = 6, outF = 6}) => {
  const f = useCurrentFrame(); const o = Math.min(ramp(f, 0, inF), 1 - ramp(f, d - outF, d));
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};
export const Pop: React.FC<{at: number; out?: number; x: number; y: number; children: React.ReactNode; rise?: number; from?: number}> = ({at, out, x, y, children, rise = 30, from = 0.5}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 12, easeOutBack); const o = clamp01((f - at) / 6) * (out !== undefined ? 1 - ramp(f, out, out + 8) : 1);
  if (f < at || o <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - t) * rise}px) scale(${from + (1 - from) * t})`, opacity: o}}>{children}</div>;
};
export const Big: React.FC<{children: React.ReactNode; size?: number; color?: string; glow?: string; w?: number; font?: string}> = ({children, size = 110, color = T.text, glow, w = 980, font = F.head}) => (
  <div style={{width: w, textAlign: 'center', fontFamily: font, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: -1,
    textShadow: `0 6px 0 rgba(0,0,0,0.55)${glow ? `, 0 0 60px ${glow}` : ''}`, WebkitTextStroke: '2px rgba(0,0,0,0.35)'}}>{children}</div>
);
export const Kick: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = T.gold}) => (
  <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, letterSpacing: 9, color, textTransform: 'uppercase', whiteSpace: 'nowrap', textAlign: 'center'}}>{children}</div>
);
export const StampV: React.FC<{at: number; text: string; color?: string; rot?: number; size?: number; x: number; y: number}> = ({at, text, color = T.red, rot = -10, size = 86, x, y}) => {
  const f = useCurrentFrame(); if (f < at) return null; const t = ramp(f, at, at + 7, easeOut);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${2.2 - 1.2 * t})`, opacity: t, border: `8px solid ${color}`, borderRadius: 14,
    padding: '6px 30px', fontFamily: F.head, fontWeight: 900, fontSize: size, letterSpacing: 6, color, background: 'rgba(0,0,0,0.25)', boxShadow: `0 0 40px ${color}55`, whiteSpace: 'nowrap'}}>{text}</div>;
};
export const Glass: React.FC<{w: number; h?: number; children: React.ReactNode; accent?: string; style?: React.CSSProperties}> = ({w, h, children, accent = T.cyan, style}) => (
  <div style={{width: w, height: h, borderRadius: 26, background: 'linear-gradient(160deg, rgba(20,36,62,0.92), rgba(8,14,26,0.92))', border: `2px solid ${accent}66`,
    boxShadow: `0 24px 60px rgba(0,0,0,0.55), 0 0 40px ${accent}22, inset 0 1px 0 rgba(255,255,255,0.08)`, ...style}}>{children}</div>
);
export const Slip: React.FC<{c?: string; w?: number}> = ({c = T.cyan, w = 120}) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 120 84"><rect x={2} y={2} width={116} height={80} rx={8} fill="#0f1c30" stroke={c} strokeWidth={3} />
    <rect x={12} y={14} width={50} height={8} rx={3} fill={c} opacity={0.9} /><rect x={12} y={32} width={96} height={6} rx={3} fill="#6b7a92" /><rect x={12} y={46} width={80} height={6} rx={3} fill="#6b7a92" /><rect x={12} y={62} width={40} height={8} rx={3} fill={T.gold} /></svg>
);
export const Packet: React.FC<{p: number; x0: number; y0: number; x1: number; y1: number; bend?: number; color?: string; label?: string}> = ({p, x0, y0, x1, y1, bend = 160, color = T.cyan, label}) => {
  if (p <= 0 || p >= 1) return null; const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2;
  const x = (1 - p) ** 2 * x0 + 2 * (1 - p) * p * mx + p * p * x1, y = (1 - p) ** 2 * y0 + 2 * (1 - p) * p * my + p * p * y1;
  return <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', padding: label ? '10px 18px' : 0, width: label ? undefined : 26, height: label ? undefined : 26, borderRadius: 14, background: color,
    boxShadow: `0 0 30px ${color}`, fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: '#06101d', whiteSpace: 'nowrap'}}>{label}</div>;
};

// ---------------------------------------------------------------- captions (3-word chunks, current word gold)
const CAP_BREAK = new Set(['bank', 'them', 'firewall', 'police', 'mistake', '2016', 'York', 'orders', 'dollars', 'weekend', 'printer', 'confirmations', 'keys', 'held', 'through', 'Lanka', 'foundation', 'dation', 'noticed', 'questions', 'stopped', 'part', 'hacked', 'move', 'do', 'money', 'channel', 'title']);
const chunks: Wd[][] = (() => {
  const out: Wd[][] = []; let cur: Wd[] = [];
  WD.forEach((w) => { cur.push(w); if (cur.length >= 3 || CAP_BREAK.has(w.word)) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur); return out;
})();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const c = chunks.find((ch, i) => t >= ch[0].start - 0.05 && t < (chunks[i + 1]?.[0].start ?? ch[ch.length - 1].end + 0.6) - 0.05 && t < ch[ch.length - 1].end + 0.6);
  if (!c || t > 58.1) return null;
  const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
  const disp = (w: string) => (w === 'dation' ? 'N-DATION' : w === 'F' || w === 'A' && c.some((x) => x.word === 'F') ? w + '-' : w.toUpperCase());
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1330, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 62, lineHeight: 1.1}}>
      {c.map((w, i) => {
        const on = t >= w.start - 0.03;
        return <span key={i} style={{display: 'inline-block', margin: '0 10px', color: on ? (t < w.end + 0.08 ? T.gold : T.text) : 'rgba(238,242,247,0.35)',
          textShadow: '0 4px 0 #000, 0 0 18px rgba(0,0,0,0.9)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill'}}>{disp(w.word)}</span>;
      })}
    </div>
  );
};

// ---------------------------------------------------------------- scenes (frames are scene-relative)
const S1Hook: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const alarm = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <Fade d={d} inF={1}><VBg tint={`${120 + 60 * alarm},30,40`} y={40} /><Push d={d} z={[1.08, 1]} shake={[0, 16]}>
      <Pop at={0} x={540} y={330}><Kick color={T.red}>⚠ Central bank · alert</Kick></Pop>
      <Pop at={2} x={540} y={640} from={0.2}>
        <svg width={420} height={360} viewBox="-210 -190 420 360" style={{filter: `drop-shadow(0 0 ${30 + 30 * alarm}px rgba(255,93,93,0.7))`}}><g transform="scale(1.7)"><BankIcon color={T.text} /></g></svg>
      </Pop>
      <Pop at={4} x={540} y={960}><Big size={124} color={T.red} glow="rgba(255,93,93,0.6)">${commas(951_000_000 * ramp(f, 4, 100, (x) => 1 - Math.pow(1 - x, 4)))}</Big></Pop>
      <Pop at={30} x={540} y={1110}><Kick color={T.muted}>almost $1 billion · targeted</Kick></Pop>
    </Push></Fade>
  );
};
const S2Typo: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const strike = ramp(f, 14, 26);
  return (
    <Fade d={d}><VBg tint="40,40,80" /><Push d={d} z={[1, 1.1]}>
      <Pop at={0} x={540} y={560}><Kick>stopped by…</Kick></Pop>
      <Pop at={4} x={540} y={760} from={0.3}><Big size={190} color={T.gold} glow="rgba(242,184,75,0.6)">ONE</Big></Pop>
      <Pop at={8} x={540} y={960} from={0.3}><div style={{position: 'relative'}}><Big size={190}>TYPO</Big>
        <svg width={600} height={60} style={{position: 'absolute', left: 190, top: 180}}><path d={`M 10 30 ${Array.from({length: 12}).map((_, i) => `Q ${30 + i * 45} ${i % 2 ? 55 : 5} ${55 + i * 45} 30`).join(' ')}`} fill="none" stroke={T.red} strokeWidth={8} strokeDasharray={1200} strokeDashoffset={1200 * (1 - strike)} strokeLinecap="round" /></svg></div></Pop>
    </Push></Fade>
  );
};
const S3NotThis: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const a = sec(6.99) - o, b = sec(8.25) - o, c = sec(9.53) - o;
  const row = (at: number, y: number, label: string, icon: string, ok: boolean) => (
    <Pop at={at} x={540} y={y}>
      <Glass w={860} h={190} accent={ok ? T.green : T.red} style={{display: 'flex', alignItems: 'center', gap: 34, padding: '0 46px', boxSizing: 'border-box', opacity: !ok && f > c ? 0.45 : 1}}>
        <div style={{fontSize: 92}}>{icon}</div>
        <div style={{flex: 1, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text, textDecoration: !ok && f > at + 10 ? 'line-through' : undefined, textDecorationColor: T.red, textDecorationThickness: 8}}>{label}</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: ok ? T.green : T.red}}>{f > at + 8 ? (ok ? '✓' : '✗') : ''}</div>
      </Glass>
    </Pop>
  );
  return (
    <Fade d={d}><VBg tint="30,50,90" /><Push d={d} z={[1.04, 1]}>
      {row(a, 470, 'FIREWALL', '🛡️', false)}{row(b, 710, 'POLICE', '🚓', false)}{row(c, 950, 'A TYPO', '✍️', true)}
    </Push></Fade>
  );
};
const S4Route: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const dh: [number, number] = [540, 560], ny: [number, number] = [540, 1120];
  return (
    <Fade d={d}><VBg tint="20,70,120" y={50} /><Push d={d} z={[1.06, 1]}>
      <Pop at={0} x={540} y={250}><Glass w={420} h={150} accent={T.gold} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, letterSpacing: 8, color: T.gold}}>FEBRUARY</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.text, lineHeight: 1}}>2016</div></Glass></Pop>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d={`M ${dh[0]} ${dh[1] + 120} Q ${dh[0] + 230} ${(dh[1] + ny[1]) / 2} ${ny[0]} ${ny[1] - 120}`} fill="none" stroke="rgba(111,214,255,0.55)" strokeWidth={6} strokeDasharray="14 14"
          strokeDashoffset={-f * 2} opacity={ramp(f, r(16.3), r(16.8))} />
      </svg>
      <Pop at={r(13.2)} x={dh[0]} y={dh[1]}><div style={{textAlign: 'center'}}><svg width={200} height={170} viewBox="-100 -90 200 170"><BankIcon color={T.gold} /></svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 42, color: T.text}}>DHAKA</div><div style={{fontFamily: F.body, fontSize: 28, color: T.muted}}>Bangladesh central bank</div></div></Pop>
      <Pop at={r(13.6)} x={ny[0]} y={ny[1]}><div style={{textAlign: 'center', opacity: 0.35 + 0.65 * ramp(f, r(18.4), r(18.9)), filter: f > r(18.4) ? 'drop-shadow(0 0 24px rgba(111,214,255,0.7))' : undefined}}><svg width={200} height={170} viewBox="-100 -90 200 170"><BankIcon color={T.cyan} /></svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 42, color: T.text}}>NEW YORK</div><div style={{fontFamily: F.body, fontSize: 28, color: T.muted}}>its account here</div></div></Pop>
      <Pop at={r(14.0)} x={840} y={500}><div style={{fontSize: 80, transform: `rotate(${Math.sin(f / 6) * 6}deg)`}}>🕵️</div></Pop>
      <Pop at={r(16.39)} x={250} y={840}><Glass w={330} h={110} accent={T.cyan} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 36, color: T.cyan}}>SWIFT ✉ MSG</Glass></Pop>
      {Array.from({length: 5}).map((_, i) => <Packet key={i} p={ramp(f, r(16.4) + i * 14, r(16.4) + i * 14 + 40, (x) => x)} x0={dh[0]} y0={dh[1] + 120} x1={ny[0]} y1={ny[1] - 120} bend={230} color={T.cyan} />)}
    </Push></Fade>
  );
};
const S5Orders: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const n = Math.min(35, Math.floor(ramp(f, 0, r(21.4), (x) => x) * 35.99));
  return (
    <Fade d={d}><VBg tint="110,30,40" /><Push d={d} z={[1, 1.06]}>
      <div style={{position: 'absolute', left: 90, top: 300, width: 900, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', rowGap: 18}}>
        {Array.from({length: 35}).map((_, i) => { const t = ramp(f, i * 2, i * 2 + 10, easeOutBack); return <div key={i} style={{opacity: clamp01(t), transform: `scale(${0.4 + 0.6 * t}) rotate(${(random('s' + i) - 0.5) * 8}deg)`}}><Slip c={T.red} w={150} /></div>; })}
      </div>
      <Pop at={0} x={540} y={220}><Big size={96} color={T.red}>{n} ORDERS</Big></Pop>
      <Pop at={r(21.51)} x={540} y={1140}><Glass w={900} h={170} accent={T.red} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Big size={96} color={T.text} w={880}>≈ ${commas(951e6 * ramp(f, r(21.6), r(22.9)))}</Big></Glass></Pop>
    </Push></Fade>
  );
};
const S6Weekend: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const pr = r(26.2);
  return (
    <Fade d={d}><VBg tint="40,30,90" /><Push d={d} z={[1.05, 1]}>
      <Pop at={r(24.54)} x={540} y={420}><Glass w={860} h={250} accent={T.gold} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 30px', boxSizing: 'border-box'}}>
        {['THU', 'FRI', 'SAT', 'SUN'].map((dd, i) => <div key={dd} style={{textAlign: 'center', opacity: i === 0 ? 0.45 : 1}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: i === 0 ? T.muted : T.gold}}>{dd}</div>
          <div style={{fontSize: 64, marginTop: 6}}>{i === 0 ? '🏦' : '🌙'}</div></div>)}</Glass></Pop>
      <Pop at={r(24.54) + 8} x={540} y={250}><Kick>timed for the weekend</Kick></Pop>
      <Pop at={pr} x={540} y={860}><svg width={420} height={330} viewBox="0 0 420 330">
        <rect x={110} y={20} width={200} height={90} rx={8} fill="#e8edf5" opacity={1 - ramp(f, pr + 20, pr + 40)} />
        <rect x={30} y={90} width={360} height={150} rx={26} fill="#2a3954" stroke="#6b7a92" strokeWidth={5} /><rect x={80} y={210} width={260} height={16} rx={6} fill="#0c1424" />
        <circle cx={340} cy={130} r={13} fill={f % 16 < 8 ? T.red : '#5a2020'} /><rect x={90} y={240} width={240} height={70} rx={6} fill="#0c1424" opacity={0.6} /></svg></Pop>
      <StampV at={pr + 18} x={540} y={1100} text="NO CONFIRMATIONS" size={58} />
    </Push></Fade>
  );
};
const S7ReHook: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame(); const k = ramp(f, 0, 30, easeOut);
  return (
    <Fade d={d}><VBg tint="20,40,70" y={35} /><Push d={d} z={[1, 1.12]}>
      <Pop at={0} x={540} y={560} from={0.2}><div style={{fontSize: 230, transform: `rotate(${-30 + 30 * k}deg)`, filter: 'drop-shadow(0 0 40px rgba(242,184,75,0.6))'}}>🔑</div></Pop>
      <Pop at={6} x={540} y={900}><Big size={92}>HOW DO YOU STOP THIEVES WITH <span style={{color: T.gold}}>THE BANK'S OWN KEYS?</span></Big></Pop>
    </Push></Fade>
  );
};
const S8Held: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const held = r(33.97), five = r(34.81);
  return (
    <Fade d={d}><VBg tint="30,60,80" /><Push d={d} z={[1.02, 1.08]}>
      <div style={{position: 'absolute', left: 90, top: 280, width: 900, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', rowGap: 18}}>
        {Array.from({length: 35}).map((_, i) => { const go = i % 7 === 3; const out = go ? ramp(f, five + (i / 7) * 3, five + (i / 7) * 3 + 20) : 0;
          return <div key={i} style={{opacity: go ? 1 - out * 0.9 : f > held ? 0.28 : 1, transform: `translateX(${out * 700}px)`, filter: go && f > five ? `drop-shadow(0 0 16px ${T.red})` : undefined}}><Slip c={go ? T.red : f > held ? '#55637a' : T.cyan} w={150} /></div>; })}
      </div>
      <StampV at={held} x={540} y={560} text="HELD" color={T.green} rot={-8} size={120} />
      <Pop at={five} x={540} y={250}><Kick color={T.red}>but 5 slipped through</Kick></Pop>
      <Pop at={r(36.39)} x={540} y={1130}><Big size={140} color={T.red} glow="rgba(255,93,93,0.6)">${commas(101e6 * ramp(f, r(36.4), r(37.9)))}</Big></Pop>
    </Push></Fade>
  );
};
const S9Lanka: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const p = ramp(f, r(39.9), r(42.6), (x) => x);
  return (
    <Fade d={d}><VBg tint="20,80,90" y={55} /><Push d={d} z={[1, 1.07]}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}><path d="M 200 420 Q 820 560 760 1040" fill="none" stroke="rgba(56,209,194,0.5)" strokeWidth={6} strokeDasharray="14 14" strokeDashoffset={-f * 3} /></svg>
      <Pop at={0} x={200} y={360}><svg width={160} height={140} viewBox="-100 -90 200 170"><BankIcon color={T.cyan} /></svg></Pop>
      <Packet p={p} x0={200} y0={420} x1={760} y1={1040} bend={330} color={T.gold} label="$20,000,000" />
      <Pop at={r(40.61)} x={760} y={1130}><div style={{textAlign: 'center'}}><div style={{fontSize: 90}}>🌴</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>SRI LANKA</div></div></Pop>
      <Pop at={r(41.6)} x={540} y={250}><Glass w={760} h={120} accent={T.gold} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.gold}}>“FOUNDATION” 🤔</Glass></Pop>
    </Push></Fade>
  );
};
const S10Spell: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const fa = r(45.84), aa = r(46.35), na = r(47.06);
  const letters = [{ch: 'F', at: fa}, {ch: 'A', at: aa}, {ch: 'N', at: na}];
  const ring = ramp(f, na + 4, na + 22);
  return (
    <Fade d={d}><VBg tint="60,40,20" y={45} /><Push d={d} z={[1.02, 1.14]}>
      <Pop at={0} x={540} y={250}><Kick>payment order · 20,000,000 USD</Kick></Pop>
      <Pop at={2} x={540} y={720}><div style={{width: 940, padding: '50px 46px', boxSizing: 'border-box', background: '#f3ecdc', borderRadius: 14, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', transform: 'rotate(-2deg)', fontFamily: F.mono, color: '#1d2433'}}>
        <div style={{fontSize: 30, fontWeight: 700, letterSpacing: 4, color: '#8a6d3b'}}>SWIFT MT103 · PAYMENT</div>
        <div style={{height: 3, background: '#c9b48a', margin: '18px 0 26px'}} />
        <div style={{fontSize: 34, color: '#555'}}>BENEFICIARY</div>
        <div style={{position: 'relative', fontSize: 78, fontWeight: 700, marginTop: 8, whiteSpace: 'nowrap'}}>
          ···· {letters.map((l) => <span key={l.ch} style={{color: f >= l.at ? '#d22' : '#1d2433', background: f >= l.at ? 'rgba(255,93,93,0.2)' : 'transparent', display: 'inline-block', transform: `scale(${f >= l.at && f < l.at + 8 ? 1.25 : 1})`}}>{l.ch}</span>)}DATION
          <svg width={330} height={150} style={{position: 'absolute', left: 168, top: -28, overflow: 'visible'}}><ellipse cx={160} cy={72} rx={150} ry={62} fill="none" stroke={T.red} strokeWidth={8} strokeDasharray={760} strokeDashoffset={760 * (1 - ring)} transform="rotate(-4 160 72)" /></svg>
        </div>
        <div style={{fontSize: 30, color: '#555', marginTop: 26}}>AMOUNT: USD 20,000,000</div>
      </div></Pop>
      <Pop at={na + 14} x={540} y={1120}><Big size={84} color={T.gold}>FOUNDATION → <span style={{color: T.red}}>FAN</span>DATION</Big></Pop>
    </Push></Fade>
  );
};
const S11Stop: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const st = r(51.27);
  return (
    <Fade d={d}><VBg tint="40,60,40" /><Push d={d} z={[1, 1.06]} shake={[st, 14]}>
      <Pop at={0} x={540} y={300}><Kick color={T.cyan}>a bank in the middle</Kick></Pop>
      <Pop at={4} x={540} y={640}><div style={{fontSize: 260, transform: `translate(${Math.sin(f / 7) * 40}px, ${Math.cos(f / 9) * 20}px)`, filter: 'drop-shadow(0 0 30px rgba(111,214,255,0.5))'}}>🔍</div></Pop>
      <Pop at={r(49.49)} x={540} y={930}><Glass w={680} h={120} accent={T.cyan} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>“FANDATION?” ❓</Glass></Pop>
      <StampV at={st} x={540} y={1140} text="STOPPED" color={T.red} size={120} />
    </Push></Fade>
  );
};
const S12Twist: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const m1 = r(55.27), m2 = r(56.81);
  return (
    <Fade d={d}><VBg tint="60,50,10" y={45} /><Push d={d} z={[1.06, 1]}>
      <Pop at={0} x={540} y={300}><Kick>the crazy part</Kick></Pop>
      <Pop at={r(53.42)} x={540} y={470} out={m1 - 4}><Glass w={860} h={160} accent={T.green} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>SWIFT: <span style={{color: T.green}}>NEVER HACKED ✓</span></Glass></Pop>
      <Pop at={m1} x={540} y={640}><Big size={100}>MONEY DOESN'T MOVE.</Big></Pop>
      <Pop at={m2} x={540} y={900} from={0.2}><Big size={150} color={T.gold} glow="rgba(242,184,75,0.6)">MESSAGES DO.</Big></Pop>
      {Array.from({length: 6}).map((_, i) => <Packet key={i} p={ramp(f, m2 + i * 6, m2 + i * 6 + 40, (x) => x)} x0={-40} y0={1120 + i * 14} x1={1120} y1={1060 - i * 10} bend={0} color={i % 2 ? T.cyan : T.gold} />)}
    </Push></Fade>
  );
};
const S13Cta: React.FC<{d: number; o: number}> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const bob = Math.sin(f / 8) * 14;
  return (
    <Fade d={d} outF={1}><VBg tint="30,60,110" y={40} /><Push d={d} z={[1.04, 1]}>
      <Pop at={0} x={540} y={250}><Big size={74}>WANT TO SEE HOW A <span style={{color: T.gold}}>MESSAGE</span> TURNS INTO <span style={{color: T.gold}}>MONEY?</span></Big></Pop>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: ramp(f, 4, 16)}}><FinnSuit x={230} y={1170} s={0.56} pose="tap" mouth="flat" brow="raise" /></div>
      <Pop at={r(60.42)} x={745} y={720}><Glass w={500} h={330} accent={T.gold} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: T.gold}}>FULL DOCUMENTARY</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text, textAlign: 'center', lineHeight: 1.05}}>How Money Travels Around the World</div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.muted}}>now on our YouTube channel</div></Glass></Pop>
      <Pop at={r(61.81)} x={745} y={990}><div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 40px', borderRadius: 22, background: '#ff0033', boxShadow: '0 0 40px rgba(255,0,51,0.6)', transform: `scale(${1 + 0.04 * Math.sin(f / 5)})`}}>
        <svg width={64} height={46} viewBox="0 0 64 46"><rect width={64} height={46} rx={12} fill="#fff" /><path d="M 26 13 L 42 23 L 26 33 Z" fill="#ff0033" /></svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff'}}>WATCH NOW</div></div></Pop>
      <Pop at={r(62.9)} x={540} y={1240}><div style={{textAlign: 'center', transform: `translateY(${bob}px)`}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text, textShadow: '0 4px 0 #000'}}>TAP THE LINK BELOW THE TITLE</div>
        <div style={{fontSize: 90, color: T.gold, lineHeight: 1}}>↓</div></div></Pop>
      <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 9, color: 'rgba(238,242,247,0.6)'}}>FINN<span style={{color: T.gold}}>O</span>MICS</div>
    </Push></Fade>
  );
};

// ---------------------------------------------------------------- timeline
const CUTS: [number, number, React.FC<{d: number; o: number}>][] = [
  [0, 4.68, S1Hook as React.FC<{d: number; o: number}>], [4.68, 6.97, S2Typo as React.FC<{d: number; o: number}>], [6.97, 11.2, S3NotThis], [11.2, 19.95, S4Route],
  [19.95, 23.82, S5Orders], [23.82, 29.15, S6Weekend], [29.15, 33.05, S7ReHook as React.FC<{d: number; o: number}>], [33.05, 38.98, S8Held],
  [38.98, 43.6, S9Lanka], [43.6, 48.0, S10Spell], [48.0, 52.1, S11Stop], [52.1, 58.15, S12Twist], [58.15, 66, S13Cta],
];
export const Doc01Short1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
      <Captions />
      {/* progress bar (retention cue) */}
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / DOC01_SHORT1_DUR) * 100}%`, background: T.gold, boxShadow: `0 0 16px ${T.gold}`}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)'}} />
      <Audio src={staticFile('doc01/short1_mix.wav')} />
    </AbsoluteFill>
  );
};
