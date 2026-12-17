// doc01 Short 2 – "Why Mom Gets Less" (1080×1920, 30 fps). First video branded "FINN EXPLAINS".
// 2D-animated Ana (Houston nurse) sending $200 to her mother in Manila; narrator Hope, timed from words2.json.
// Facts: World Bank RPW Q1 2025 avg cost of sending $200 = 6.49% (≈ $13); $685B remittances to LMICs 2024 (World Bank/KNOMAD).
// Ana, her $5 fee, the hop fees, the FX rates and the two app offers are ILLUSTRATIVE (labelled on screen).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, commas} from '../../../doc/lib';
import {FinnSuit} from '../../../doc/FinnSuit';
import {Person} from '../../../doc/Person';
import {BankIcon, Banknote} from '../../../doc/icons';
import {ANA, MOM} from '../full/ch3';
import {VBg, Push, Fade, Pop, Big, Kick, StampV, Glass, Packet} from './Short1';
import WORDS from './words2.json';

export const DOC01_SHORT2_DUR = 71 * 30;
const W = 1080, H = 1920;
const sec = (s: number) => Math.round(s * 30);
type Wd = {word: string; start: number; end: number};
const WD = WORDS as Wd[];
type SP = {d: number; o: number};
const Note: React.FC<{label: string; w?: number; color?: string}> = ({label, w = 300, color}) => (
  <svg width={w + 20} height={w * 0.47 + 20} viewBox={`${-w / 2 - 10} ${-w * 0.235 - 10} ${w + 20} ${w * 0.47 + 20}`}><Banknote w={w} h={w * 0.47} label={label} color={color} /></svg>
);
const Tag: React.FC<{text?: string}> = ({text = 'Illustrative example'}) => (
  <div style={{position: 'absolute', left: 60, top: 1230, fontFamily: F.body, fontWeight: 600, fontSize: 24, letterSpacing: 2, color: 'rgba(200,210,225,0.75)', textTransform: 'uppercase'}}>{text}</div>
);
const Src: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 60, top: 1230, fontFamily: F.body, fontWeight: 500, fontSize: 24, color: 'rgba(200,210,225,0.8)'}}><span style={{color: T.gold, fontWeight: 800, marginRight: 10}}>SOURCE</span>{text}</div>
);
const Hop: React.FC<{f: number; at: number; x0: number; x1: number; y: number; h?: number; children: React.ReactNode}> = ({f, at, x0, x1, y, h = 220, children}) => {
  const p = ramp(f, at, at + 16, (x) => x); const land = f >= at + 16 && f < at + 22 ? 1 - (f - at - 16) / 6 : 0;
  const x = x0 + (x1 - x0) * p; const yy = y - Math.sin(Math.PI * p) * h;
  const sq = p > 0 && p < 1 ? [0.9, 1.12] : [1 + 0.25 * land, 1 - 0.22 * land];
  return <div style={{position: 'absolute', left: x, top: yy, transform: `translate(-50%,-100%) scale(${sq[0]},${sq[1]})`, transformOrigin: '50% 100%'}}>{children}</div>;
};

// ---------------------------------------------------------------- captions
const BRK = new Set(['home', 'dollars', 'it', 'mistake', 'trip', 'Houston', 'Manila', 'away', 'rent', 'right', 'that', 'fly', 'hops', 'bank', 'cut', 'look', 'rate', 'pesos', 'margin', 'average', 'time', 'year', 'trick', 'fees', 'arrive', 'hop', 'Explains', 'title', 'month', 'medicine']);
const chunks: Wd[][] = (() => { const out: Wd[][] = []; let cur: Wd[] = []; WD.forEach((w) => { cur.push(w); if (cur.length >= 3 || BRK.has(w.word)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const i = chunks.findIndex((ch, k) => t >= ch[0].start - 0.05 && t < Math.min((chunks[k + 1]?.[0].start ?? 99) - 0.05, ch[ch.length - 1].end + 0.6));
  if (i < 0 || t > 63.4) return null; const c = chunks[i];
  const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 1330, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 62, lineHeight: 1.1}}>
      {c.map((w, j) => { const on = t >= w.start - 0.03; return <span key={j} style={{display: 'inline-block', margin: '0 10px', color: on ? (t < w.end + 0.08 ? T.gold : T.text) : 'rgba(238,242,247,0.35)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 4px 0 #000'}}>{w.word.toUpperCase()}</span>; })}
    </div>
  );
};

// ---------------------------------------------------------------- scenes
const A_Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const fly = ramp(f, r(3.3), r(4.4)); const shrink = ramp(f, r(4.3), r(4.9));
  return (
    <Fade d={d} inF={1}><VBg tint="30,70,110" /><Push d={d} z={[1.06, 1]}>
      <Pop at={0} x={540} y={250}><Big size={110} color={T.gold} glow="rgba(242,184,75,0.5)">$200 SENT</Big></Pop>
      <Person x={250} y={1180} s={0.5} look={ANA} pose="phone" mouth="smile" seed={1} />
      <Person x={830} y={1180} s={0.48} look={MOM} pose="down" mouth={f > r(4.8) ? 'o' : 'smile'} brow={f > r(4.8) ? 'worry' : 'flat'} seed={2} flip />
      <div style={{position: 'absolute', left: 250 + 580 * fly, top: 560 - Math.sin(Math.PI * fly) * 160, transform: `translate(-50%,-50%) scale(${1 - 0.25 * shrink}) rotate(${fly * 10}deg)`, opacity: ramp(f, 4, 12)}}>
        <Note label={shrink > 0.5 ? '$187' : '$200'} w={280} /></div>
      <Pop at={r(4.6)} x={830} y={400}><Big size={90} color={T.red} glow="rgba(255,93,93,0.5)">≠ $200</Big></Pop>
    </Push><Tag /></Fade>
  );
};
const B_NotStolen: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const row = (at: number, y: number, label: string, icon: string, ok: boolean) => (
    <Pop at={at} x={540} y={y}><Glass w={880} h={180} accent={ok ? T.gold : T.red} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '0 44px', boxSizing: 'border-box', opacity: !ok && f > r(8.58) ? 0.45 : 1}}>
      <div style={{fontSize: 84}}>{icon}</div><div style={{flex: 1, fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text}}>{label}</div>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: ok ? T.gold : T.red}}>{f > at + 8 ? (ok ? '!' : '✗') : ''}</div></Glass></Pop>
  );
  return (
    <Fade d={d}><VBg tint="40,40,80" /><Push d={d} z={[1.03, 1]}>
      {row(r(5.86), 450, 'NOBODY STOLE IT', '🦹', false)}{row(r(7.09), 690, 'NO MISTAKE', '🙅', false)}{row(r(8.58), 930, 'BUILT INTO THE TRIP', '🧳', true)}
    </Push></Fade>
  );
};
const C_Map: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const arc = ramp(f, r(13.8), r(15.6));
  const P = 'M 250 520 C 520 160, 900 420, 820 860';
  return (
    <Fade d={d}><VBg tint="20,80,110" y={45} /><Push d={d} z={[1, 1.06]}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d={P} fill="none" stroke="rgba(111,214,255,0.25)" strokeWidth={8} />
        <path d={P} fill="none" stroke={T.cyan} strokeWidth={8} strokeDasharray="1400" strokeDashoffset={1400 * (1 - arc)} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${T.cyan})`}} />
      </svg>
      <Pop at={0} x={250} y={420}><div style={{textAlign: 'center'}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>HOUSTON</div><div style={{fontFamily: F.body, fontSize: 30, color: T.muted}}>Ana · nurse</div></div></Pop>
      <div style={{position: 'absolute', left: 0, top: 0}}><Person x={250} y={800} s={0.26} look={ANA} pose="wave" mouth="smile" seed={1} /></div>
      <Pop at={r(13.21)} x={820} y={1205}><div style={{textAlign: 'center'}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>MANILA</div><div style={{fontFamily: F.body, fontSize: 30, color: T.muted}}>Ana's mom</div></div></Pop>
      {f > r(13.21) && <Person x={820} y={1130} s={0.24} look={MOM} pose="wave" mouth="smile" seed={2} flip />}
      <Pop at={r(14.29)} x={600} y={300}><Glass w={420} h={120} accent={T.cyan} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.cyan}}>{commas(8531 * ramp(f, r(14.3), r(15.4)))} MI</Glass></Pop>
    </Push></Fade>
  );
};
const D_Stakes: React.FC<SP> = ({d, o}) => {
  const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d}><VBg tint="90,50,40" /><Push d={d} z={[1.05, 1]}>
      <Person x={540} y={1200} s={0.56} look={MOM} pose="hold" mouth="smile" seed={2} prop={<g transform="scale(0.55)"><Banknote w={300} h={140} label="$" /></g>} />
      {[['🍚', 'FOOD', 17.1, 230], ['💊', 'MEDICINE', 17.82, 540], ['🏠', 'RENT', 18.62, 850]].map(([ic, l, t, x]) => (
        <Pop key={l as string} at={r(t as number)} x={x as number} y={330}><div style={{textAlign: 'center'}}><div style={{fontSize: 120}}>{ic}</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>{l}</div></div></Pop>))}
    </Push></Fade>
  );
};
const PhoneUI: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{width: 460, height: 820, borderRadius: 60, background: '#0b111c', border: '10px solid #2a3346', boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(111,214,255,0.2)', padding: '70px 34px', boxSizing: 'border-box', fontFamily: F.body, color: T.text}}>{children}</div>
);
const E_App: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d}><VBg tint="20,60,90" /><Push d={d} z={[1, 1.08]}>
      <Person x={230} y={1210} s={0.5} look={ANA} pose="phone" mouth="smile" seed={1} />
      <Pop at={0} x={720} y={700}><PhoneUI>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted, letterSpacing: 3}}>SEND MONEY</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 92, marginTop: 30}}>$200</div>
        <div style={{fontSize: 30, color: T.muted, marginTop: 8}}>to Mom · Manila 🇵🇭</div>
        <div style={{height: 2, background: '#22304a', margin: '40px 0'}} />
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 38, fontWeight: 700, background: f > r(20.34) ? 'rgba(69,217,138,0.15)' : 'transparent', borderRadius: 12, padding: '10px 8px'}}><span>Fee</span><span style={{color: T.green}}>$5.00 ✓</span></div>
        <div style={{marginTop: 70, borderRadius: 999, background: T.green, color: '#06101d', textAlign: 'center', padding: '24px 0', fontFamily: F.head, fontWeight: 900, fontSize: 40, transform: `scale(${f > r(21.9) && f < r(22.3) ? 0.94 : 1})`}}>SEND</div>
      </PhoneUI></Pop>
      <Pop at={r(21.97)} x={720} y={220}><Big size={84}>SOUNDS FAIR? 🤔</Big></Pop>
    </Push><Tag /></Fade>
  );
};
const F_ReHook: React.FC<SP> = ({d}) => (
  <Fade d={d}><VBg tint="90,30,40" y={40} /><Push d={d} z={[1, 1.12]}>
    <Person x={540} y={1220} s={0.5} look={MOM} pose="down" mouth="o" brow="worry" seed={2} />
    <Pop at={0} x={540} y={330}><Big size={96}>WHY DOES MOM GET <span style={{color: T.red}}>EVEN LESS?</span></Big></Pop>
  </Push></Fade>
);
const G_Hops: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const xs = [140, 400, 680, 940]; const starts = [r(27.75), r(28.74), r(29.2), r(30.33)];
  let x = xs[0]; let val = 195; const cuts = [0, 2, 1, 0];
  starts.forEach((s, i) => { if (i > 0 && f >= s) { x = xs[i]; val -= cuts[i]; } });
  const hopIdx = starts.findIndex((s, i) => i > 0 && f >= s && f < s + 16);
  return (
    <Fade d={d}><VBg tint="20,60,100" /><Push d={d} z={[1, 1.05]}>
      <Pop at={0} x={540} y={260}><Big size={84}>IT DOESN'T FLY. <span style={{color: T.gold}}>IT HOPS.</span></Big></Pop>
      {xs.map((bx, i) => <Pop key={i} at={4 + i * 4} x={bx} y={900}><div style={{textAlign: 'center'}}><svg width={170} height={140} viewBox="-100 -90 200 170"><BankIcon color={i === 0 ? T.cyan : i === 3 ? T.gold : T.text} /></svg>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.muted}}>{['ANA\'S BANK', 'HOP 1', 'HOP 2', 'MANILA'][i]}</div></div></Pop>)}
      {hopIdx > 0 ? <Hop f={f} at={starts[hopIdx]} x0={xs[hopIdx - 1]} x1={xs[hopIdx]} y={820}><Note label={'$' + (val + cuts[hopIdx])} w={180} /></Hop>
        : <div style={{position: 'absolute', left: x, top: 820, transform: 'translate(-50%,-100%)', opacity: ramp(f, 4, 12)}}><Note label={'$' + val} w={180} /></div>}
      {[1, 2].map((i) => <Pop key={i} at={starts[i] + 14} x={xs[i]} y={1080}><div style={{padding: '10px 22px', borderRadius: 999, background: T.red, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#fff'}}>−${cuts[i]}</div></Pop>)}
    </Push><Tag text="Illustrative hop fees" /></Fade>
  );
};
const H_Tease: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame(); const lx = 540 + Math.sin(f / 9) * 300, ly = 760 + Math.cos(f / 13) * 200;
  return (
    <Fade d={d}><AbsoluteFill style={{background: '#020409'}} />
      <AbsoluteFill style={{background: `radial-gradient(circle 260px at ${lx}px ${ly}px, rgba(242,184,75,0.35), rgba(0,0,0,0) 70%)`}} />
      <div style={{position: 'absolute', left: lx - 90, top: ly - 90, fontSize: 180, transform: 'rotate(-20deg)'}}>🔦</div>
      <Pop at={4} x={540} y={330}><Big size={92}>THE BIGGEST CUT <span style={{color: T.gold}}>HIDES…</span></Big></Pop>
    </Fade>
  );
};
const I_Exchange: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sw = ramp(f, r(36.72), r(37.9));
  return (
    <Fade d={d}><VBg tint="70,50,20" y={50} /><Push d={d} z={[1.05, 1]}>
      <Pop at={0} x={540} y={250}><Big size={100} color={T.gold} glow="rgba(242,184,75,0.5)">THE EXCHANGE RATE</Big></Pop>
      {/* booth */}
      <div style={{position: 'absolute', left: 140, top: 470, width: 800, height: 640, borderRadius: 30, background: 'linear-gradient(#1c2a44,#101a2c)', border: `4px solid ${T.gold}66`}} />
      <div style={{position: 'absolute', left: 140, top: 440, width: 800, height: 90, borderRadius: 24, background: T.gold, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 52, lineHeight: '90px', color: '#1a1206'}}>$ ⇄ ₱ EXCHANGE</div>
      <Person x={540} y={1060} s={0.42} look={{outfit: 'vest', top: '#7a4f9e', hair: 'side', mustache: true}} pose="give" mouth={f > r(38.5) ? 'grin' : 'smile'} seed={3} />
      <Pop at={r(35.67)} x={540} y={620}><div style={{display: 'flex', gap: 20}}>
        <Glass w={340} h={130} accent={T.muted} style={{textAlign: 'center', paddingTop: 14, boxSizing: 'border-box'}}><div style={{fontFamily: F.body, fontSize: 24, color: T.muted}}>MARKET RATE</div><div style={{fontFamily: F.mono, fontSize: 46, color: T.text}}>₱58.00</div></Glass>
        <Glass w={340} h={130} accent={T.red} style={{textAlign: 'center', paddingTop: 14, boxSizing: 'border-box'}}><div style={{fontFamily: F.body, fontSize: 24, color: T.red}}>ANA GETS</div><div style={{fontFamily: F.mono, fontSize: 46, color: T.red}}>₱56.50</div></Glass></div></Pop>
      <div style={{position: 'absolute', left: 300 + 480 * sw, top: 860 - Math.sin(Math.PI * sw) * 80, transform: 'translate(-50%,-50%)', fontFamily: F.head, fontWeight: 900, fontSize: 80, color: sw > 0.5 ? T.teal : T.cash, opacity: ramp(f, r(36.7), r(36.9))}}>{sw > 0.5 ? '₱' : '$'}</div>
      <StampV at={r(39.41)} x={540} y={1180} text="HIDDEN MARGIN" color={T.red} size={64} />
    </Push><Tag text="Illustrative rates" /></Fade>
  );
};
const J_Stat: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d}><VBg tint="100,30,40" /><Push d={d} z={[1.06, 1]} shake={[r(47.07), 10]}>
      <Pop at={0} x={540} y={300}><Kick>worldwide average · sending $200</Kick></Pop>
      <Pop at={r(43.0)} x={540} y={520} from={0.3}><Big size={220} color={T.red} glow="rgba(255,93,93,0.5)">{(6.49 * ramp(f, r(43.0), r(44.2))).toFixed(2)}%</Big></Pop>
      <Pop at={r(45.6)} x={540} y={800}><Glass w={700} h={180} accent={T.red} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Big size={110} w={680}>≈ $13</Big></Glass></Pop>
      {['EVERY.', 'SINGLE.', 'TIME.'].map((w, i) => <Pop key={w} at={r([47.07, 47.5, 48.04][i])} x={540} y={1030 + i * 0}><div style={{width: 900, textAlign: ['left', 'center', 'right'][i] as 'left', fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.gold}}>{w}</div></Pop>)}
    </Push><Src text="World Bank, Remittance Prices Worldwide (Q1 2025)" /></Fade>
  );
};
const K_Year: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const m = Math.min(12, Math.floor(ramp(f, r(49.0), r(51.8), (x) => x) * 12.99));
  return (
    <Fade d={d}><VBg tint="60,40,90" /><Push d={d} z={[1, 1.05]}>
      <Pop at={0} x={540} y={260}><Big size={90}>$13 × 12 MONTHS</Big></Pop>
      <div style={{position: 'absolute', left: 120, top: 400, width: 840, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', rowGap: 20}}>
        {Array.from({length: 12}).map((_, i) => <div key={i} style={{textAlign: 'center', opacity: i < m ? 1 : 0.15, transform: `scale(${i === m - 1 ? 1.15 : 1})`}}>
          <div style={{width: 160, height: 120, margin: '0 auto', borderRadius: 18, background: i < m ? 'rgba(255,93,93,0.18)' : '#0e1a2d', border: `3px solid ${i < m ? T.red : T.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: i < m ? T.red : T.dim}}>−$13</div>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 22, color: T.muted, marginTop: 6}}>{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][i]}</div></div>)}
      </div>
      <Pop at={r(51.79)} x={540} y={1110}><Big size={130} color={T.red} glow="rgba(255,93,93,0.5)">$156 / YEAR</Big></Pop>
    </Push></Fade>
  );
};
const L_Scale: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d}><VBg tint="20,80,90" y={60} /><Push d={d} z={[1.08, 1]}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 90}).map((_, i) => { const x = 80 + random('px' + i) * 920, y = 380 + random('py' + i) * 560; const a = r(54.2) + (i % 30) * 1.2; const on = ramp(f, a, a + 6);
          const p = ((f - a) / 40) % 1;
          return <g key={i} opacity={on}><circle cx={x} cy={y} r={9} fill={i % 3 ? T.cyan : T.gold} />{f > a && <circle cx={x + p * 60} cy={y - p * 60} r={4} fill={T.gold} opacity={1 - p} />}</g>; })}
      </svg>
      <Pop at={0} x={540} y={250}><Kick>sent home in 2024</Kick></Pop>
      <Pop at={r(55.5)} x={540} y={1060}><Big size={120} color={T.gold} glow="rgba(242,184,75,0.6)">${Math.round(685 * ramp(f, r(55.5), r(57.6)))} BILLION</Big></Pop>
    </Push><Src text="World Bank / KNOMAD, 2024 (to low- and middle-income countries)" /></Fade>
  );
};
const M_Trick: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const win = f > r(62.7);
  const card = (name: string, fee: string, pesos: number, good: boolean, at: number) => (
    <Pop at={at} x={540} y={good ? 900 : 620}><Glass w={860} h={230} accent={win ? (good ? T.green : T.red) : T.cyan} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 46px', boxSizing: 'border-box', opacity: win && !good ? 0.5 : 1, transform: `scale(${win && good ? 1.05 : 1})`}}>
      <div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}>{name}</div><div style={{fontFamily: F.body, fontSize: 32, color: T.muted, marginTop: 6}}>Fee: {fee}</div></div>
      <div style={{textAlign: 'right'}}><div style={{fontFamily: F.body, fontSize: 24, color: T.muted}}>MOM GETS</div><div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 54, color: f > r(61.99) ? (good ? T.green : T.red) : T.text}}>₱{commas(pesos)}</div></div>
      {win && <div style={{position: 'absolute', right: -24, top: -30, fontSize: 70}}>{good ? '✅' : '❌'}</div>}</Glass></Pop>
  );
  return (
    <Fade d={d}><VBg tint="20,70,50" /><Push d={d} z={[1, 1.04]}>
      <Pop at={0} x={540} y={250}><Big size={84}>DON'T COMPARE <span style={{textDecoration: f > r(60.62) ? 'line-through' : undefined, textDecorationColor: T.red, textDecorationThickness: 10}}>FEES</span></Big></Pop>
      {card('APP A', '$0 🎉', 10950, false, r(60.05))}{card('APP B', '$5', 11200, true, r(60.4))}
      <Pop at={r(61.35)} x={540} y={1130}><Big size={80} color={T.gold}>COMPARE THE PESOS</Big></Pop>
    </Push><Tag text="Illustrative offers" /></Fade>
  );
};
const N_Cta: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const bob = Math.sin(f / 8) * 14;
  return (
    <Fade d={d} outF={1}><VBg tint="30,60,110" y={40} /><Push d={d} z={[1.04, 1]}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 32, letterSpacing: 9, color: 'rgba(238,242,247,0.7)'}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
      <Pop at={0} x={540} y={250}><Big size={78}>SEE THE WHOLE JOURNEY, <span style={{color: T.gold}}>HOP BY HOP</span></Big></Pop>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: ramp(f, 4, 16)}}><FinnSuit x={230} y={1170} s={0.56} pose="tap" mouth="flat" brow="raise" /></div>
      <Pop at={r(65.9)} x={745} y={720}><Glass w={500} h={330} accent={T.gold} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: T.gold}}>FULL DOCUMENTARY</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text, textAlign: 'center', lineHeight: 1.05}}>How Money Travels Around the World</div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.muted}}>on Finn Explains</div></Glass></Pop>
      <Pop at={r(67.15)} x={745} y={990}><div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 40px', borderRadius: 22, background: '#ff0033', boxShadow: '0 0 40px rgba(255,0,51,0.6)', transform: `scale(${1 + 0.04 * Math.sin(f / 5)})`}}>
        <svg width={64} height={46} viewBox="0 0 64 46"><rect width={64} height={46} rx={12} fill="#fff" /><path d="M 26 13 L 42 23 L 26 33 Z" fill="#ff0033" /></svg>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff'}}>WATCH NOW</div></div></Pop>
      <Pop at={r(68.27)} x={540} y={1240}><div style={{textAlign: 'center', transform: `translateY(${bob}px)`}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text, textShadow: '0 4px 0 #000'}}>TAP THE LINK BELOW THE TITLE</div>
        <div style={{fontSize: 90, color: T.gold, lineHeight: 1}}>↓</div></div></Pop>
    </Push></Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 5.8, A_Hook], [5.8, 10.5, B_NotStolen], [10.5, 16.2, C_Map], [16.2, 19.5, D_Stakes], [19.5, 23.3, E_App], [23.3, 25.95, F_ReHook],
  [25.95, 31.8, G_Hops], [31.8, 34.95, H_Tease], [34.95, 40.3, I_Exchange], [40.3, 48.85, J_Stat], [48.85, 52.95, K_Year], [52.95, 58.75, L_Scale],
  [58.75, 63.5, M_Trick], [63.5, 71, N_Cta],
];
export const Doc01Short2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
      <Captions />
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / DOC01_SHORT2_DUR) * 100}%`, background: T.gold, boxShadow: `0 0 16px ${T.gold}`}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)'}} />
      <Audio src={staticFile('doc01/short2_mix.wav')} />
    </AbsoluteFill>
  );
};
