// doc06 cold open + chapter 1 (When Love Becomes a Financial Transaction).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, Counter, commas} from '../../doc/lib';
import {Appear, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Svg, Coin, Car, Donut, pop} from '../../doc/ins';
import {Depth, LightPool, Hush, ZoomInto} from '../../doc/cine';
import {Ring, SplitHouse, BillClock, Net, Doc, Dino, Paw, Hourglass, Braid, TileUS, DANIEL, CLAIRE, MIA, SAM, DAN, CLA, GOLD} from '../../doc/div';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, Sky} from './common';

/** grass + street strip */
export const Street: React.FC<{y?: number; c?: string; road?: string}> = ({y = 860, c = '#4f7a46', road = '#2c2c34'}) => (
  <Svg><rect x={-200} y={y} width={2400} height={300} fill={c} /><rect x={-200} y={y + 90} width={2400} height={140} fill={road} />
    {Array.from({length: 14}).map((_, i) => <rect key={i} x={i * 170} y={y + 154} width={90} height={10} fill="#e8d68a" opacity={0.7} />)}</Svg>
);
const Tree: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#3f7a44'}) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 40 + x) * 2;
  return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-14} y={-120} width={28} height={120} fill="#5a3a22" stroke="#1b1a22" strokeWidth={5} />
    <g transform={`rotate(${sw} 0 -120)`}><circle cx={0} cy={-190} r={90} fill={c} stroke="#1b1a22" strokeWidth={5} /><circle cx={-60} cy={-150} r={56} fill={c} stroke="#1b1a22" strokeWidth={5} /><circle cx={60} cy={-150} r={56} fill={c} stroke="#1b1a22" strokeWidth={5} /></g></g>;
};

// ---------------------------------------------------------------- COLD 1: fifteen years building a life
export const Cold1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items: [string, string][] = [['BUY A HOUSE', GOLD], ['SAVE', T.green], ['RETIREMENT', T.cyan], ['RAISE KIDS', CLA]];
  const yr = Math.min(15, Math.floor(ramp(f, 10, B(L, 'k02', 0)) * 15));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.12], [d, 960, 540, 1.0]]} dof={1.5} layers={[
        {depth: 0.05, node: <Sky top="#2b3e6a" bot="#f0a878" sun={[1500, 640, 70]} seed="c1" />},
        {depth: 0.35, node: <Svg><path d="M -100 760 Q 400 640 900 740 T 2000 700 L 2000 1100 L -100 1100 Z" fill="#3a5a4a" opacity={0.8} /></Svg>, blur: 2},
        {depth: 0.8, node: <Svg><Tree x={420} y={860} s={1.1} /><SplitHouse x={960} y={860} s={1.5} lit={0.8} /><Tree x={1540} y={860} s={0.9} c="#4a8a4a" /></Svg>},
        {depth: 1, node: <><Street y={860} />
          <Person x={760} y={980} s={0.34} look={DANIEL} pose="wave" mouth="smile" seed={1} />
          <Person x={1170} y={980} s={0.34} look={CLAIRE} pose="down" mouth="smile" seed={2} flip />
          <Person x={890} y={990} s={0.22} look={MIA} pose="wave" mouth="smile" seed={3} />
          <Person x={1040} y={995} s={0.19} look={SAM} pose="down" mouth="grin" seed={4} flip /></>},
      ]} />
      <LightPool x={1500} y={640} r={600} color="255,190,130" o={0.35} />
      {items.map(([t, c], i) => { const at = P(L, 'k02', 0.04 + i * 0.22); const k = pop(f, at, 14); if (f < at) return null;
        return <div key={t} style={{position: 'absolute', left: 250 + i * 380, top: 150 + (i % 2) * 30, transform: `translateY(${(1 - k) * 30}px) scale(${0.8 + 0.2 * k})`, opacity: k, padding: '14px 26px', borderRadius: 40, background: 'rgba(8,12,22,0.72)', border: `3px solid ${c}`, fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text}}>{t}</div>; })}
      <div style={{position: 'absolute', right: 80, top: 260, textAlign: 'right', opacity: io(f, 12, d)}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: T.muted}}>TOGETHER</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, textShadow: '0 4px 20px rgba(0,0,0,0.7)'}}>{yr} <span style={{fontSize: 40, color: GOLD}}>YEARS</span></div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 2: then one day everything changes
export const Cold2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const crack = ramp(f, P(L, 'k03', 0.55), d - 4, easeOut);
  return (
    <AbsoluteFill style={{background: '#06080f'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(242,193,78,${0.25 * (1 - crack)}), transparent 70%)`}} />
      <Svg><g transform={`translate(960,520) scale(${1.4 + f * 0.004})`}><Ring x={-60} y={0} s={1} crack={0} rot={-12} glow={1 - crack} /><Ring x={70} y={10} s={0.85} crack={crack} rot={14} c="#e8e2d0" /></g></Svg>
      <Hush at={P(L, 'k03', 0.4)} out={d} k={0.4} />
      <Statement text="Then, one day, everything changes." at={A(L, 'k03', 2)} y={840} size={60} hi={['changes.']} hiColor="#ff8a7a" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 3: the house becomes a negotiation, every disagreement a bill
export const Cold3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const split = ramp(f, P(L, 'k04', 0.05), P(L, 'k04', 0.35), easeOut); const bills = A(L, 'k05', 0);
  const mins = Math.max(0, f - bills) * 2.2;
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,60" seed="c3" />
      <Svg>
        <SplitHouse x={560} y={700} s={1.25} split={split} lit={0.4} tint={[DAN, CLA]} />
        <g opacity={ramp(f, P(L, 'k04', 0.5), P(L, 'k04', 0.62))}><Doc x={560} y={830} w={420} h={170} title="RETIREMENT · 401(k)" lines={2} rot={-3} stamp="IN DISPUTE" stampO={ramp(f, P(L, 'k04', 0.75), P(L, 'k04', 0.85))} /></g>
        <BillClock x={1380} y={470} r={190} minutes={mins} o={ramp(f, bills - 6, bills + 10)} />
      </Svg>
      {[0, 1, 2, 3, 4, 5].map((i) => { const at = bills + 20 + i * 22; const t = pop(f, at, 14); if (f < at) return null;
        return <div key={i} style={{position: 'absolute', left: 1150 + (i % 3) * 170, top: 720 + Math.floor(i / 3) * 110 + (1 - t) * 40, opacity: t, transform: `rotate(${(i - 2.5) * 4}deg)`, padding: '10px 18px', background: '#f4efe4', borderRadius: 6, fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: '#9a2a3a', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>INVOICE ${[540, 270, 810, 135, 1080, 405][i]}</div>; })}
      <Lower at={A(L, 'k04', 10)} out={A(L, 'k05', -6)} kicker="the house" text="becomes a negotiation" color={CLA} x={110} y={150} />
      <Lower at={A(L, 'k05', 4)} kicker="every disagreement" text="= another bill" color={GOLD} x={1150} y={150} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 4: an entire network of businesses gets to work
export const Cold4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const roles: [string, string, string][] = [['Lawyers', '§', GOLD], ['Accountants', '%', T.cyan], ['Appraisers', '⌂', T.green], ['Financial advisers', '$', '#c9a7ff'], ['Real estate agents', 'K', CLA]];
  const at = (i: number) => P(L, 'k07', 0.02 + i * 0.18);
  const nodes = [{id: 'c', x: 960, y: 520, label: '', c: '#ff8a7a', at: 0, r: 80}, ...roles.map(([l, ic, c], i) => { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; return {id: l, x: 960 + Math.cos(a) * 400, y: 520 + Math.sin(a) * 300, label: l, c, at: at(i), icon: ic, r: 58}; })];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,90" seed="c4" />
      <Svg style={{transform: `scale(${1.05 - ramp(f, 0, d) * 0.05})`, transformOrigin: '960px 520px'}}>
        <Net nodes={nodes} links={roles.map(([l], i) => ['c', l, at(i) + 4] as [string, string, number])} size={28} />
        <Ring x={960} y={520} s={0.42} crack={0.8} />
      </Svg>
      <Statement text="While a marriage falls apart, a whole network gets to work." at={A(L, 'k06', 4)} out={A(L, 'k07', -6)} y={90} size={46} w={1700} hi={['network']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 5: end of a relationship / beginning of a transaction
export const Cold5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const right = ramp(f, A(L, 'k09', -6), A(L, 'k09', 10)); const q = ramp(f, A(L, 'k10', -8), A(L, 'k10', 8));
  const apart = ramp(f, A(L, 'k08', 0), B(L, 'k08', 0), easeOut);
  return (
    <AbsoluteFill style={{background: '#06080f'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 960 + (1 - right) * 960, height: 1080, overflow: 'hidden', opacity: 1 - q * 0.85}}>
        <Sky top="#1a2238" bot="#5a4a6a" sun={[480, 700, 50]} sunC="#f0c0a0" clouds={0} seed="c5" />
        <Svg><rect x={0} y={800} width={1920} height={300} fill="#2a2a3a" /></Svg>
          <Person x={480 - apart * 220} y={900} s={0.34} look={DANIEL} pose="down" mouth="flat" flip seed={1} />
          <Person x={480 + apart * 220} y={900} s={0.34} look={CLAIRE} pose="down" mouth="flat" seed={2} />
        <div style={{position: 'absolute', left: 0, width: 960, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text, opacity: io(f, A(L, 'k08', 4))}}>For you:<br /><span style={{color: '#e9899a'}}>the end of a relationship</span></div>
      </div>
      <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, overflow: 'hidden', opacity: right * (1 - q * 0.85), background: 'linear-gradient(180deg,#0e1a14,#05100a)'}}>
        <Svg style={{left: -960}}>
          {Array.from({length: 14}).map((_, i) => { const y = ((f * (2 + (i % 3)) + i * 90) % 900) + 120; return <Coin key={i} x={1060 + (i % 7) * 120} y={y} r={22} />; })}
          <g transform="translate(1440,700)"><rect x={-180} y={-120} width={360} height={170} rx={16} fill="#2a3448" stroke="#111" strokeWidth={6} /><rect x={-140} y={-100} width={280} height={60} rx={6} fill="#9fe8b0" />
            <text x={0} y={-56} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={40} fill="#123">${commas(Math.max(0, f - A(L, 'k09', 0)) * 37)}</text></g>
        </Svg>
        <div style={{position: 'absolute', left: 0, width: 960, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>For an industry:<br /><span style={{color: T.green}}>the beginning of a transaction</span></div>
      </div>
      <div style={{position: 'absolute', left: 960, top: 0, width: 4, height: 1080 * right, background: GOLD, opacity: 1 - q}} />
      <Statement text="How did falling out of love become such an expensive business?" at={A(L, 'k10', 2)} y={420} size={66} w={1600} hi={['expensive', 'business?']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COUNT: ~663,000 divorces (2024), 1,800 a day
export const Count: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const day = ramp(f, A(L, 'a03', -6), A(L, 'a03', 8));
  const missing = ['CA', 'HI', 'IN', 'MN', 'NM'];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,110" seed="cnt" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - day}}>
        <Svg><TileUS x={110} y={250} cell={70} at={4} color={(st) => (missing.includes(st) ? (f > A(L, 'a02', 10) ? '#3a3a48' : '#6fd6ff') : '#6fd6ff')} pop={(st) => (missing.includes(st) && f > A(L, 'a02', 10) ? Math.abs(Math.sin(f / 8)) : 0)} /></Svg>
        <div style={{position: 'absolute', left: 1020, top: 300}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>DIVORCES RECORDED · 2024</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.text, lineHeight: 1}}>≈<Counter f0={A(L, 'a01', 10)} f1={P(L, 'a01', 0.85)} to={663000} fmt={commas} /></div>
          <div style={{fontFamily: F.head, fontWeight: 700, fontSize: 26, color: T.muted, marginTop: 10}}>45 reporting states + D.C.</div>
          <Appear at={A(L, 'a02', 8)} style={{position: 'relative', inset: 'auto'}}><div style={{marginTop: 30, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: '#ffb0a0'}}>+ a few states don't report at all</div></Appear>
        </div>
        <Src at={A(L, 'a01', 10)} text="CDC / NCHS, 2024 (662,950 divorces, 45 states + DC)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: day}}>
        <Svg>{Array.from({length: 180}).map((_, i) => { const at = A(L, 'a03', 0) + i * 0.8; const on = f > at; const cx = 330 + (i % 30) * 42, cy = 380 + Math.floor(i / 30) * 60;
          return <g key={i} transform={`translate(${cx},${cy}) scale(${on ? 0.9 : 0.5})`} opacity={on ? 1 : 0.15}><Ring x={-8} y={0} s={0.11} crack={on ? 0.9 : 0} /></g>; })}</Svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text}}>1,800+ <span style={{fontSize: 46, color: GOLD}}>EVERY DAY</span></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: F.head, fontWeight: 700, fontSize: 26, color: T.muted}}>each ring = 10 marriages</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- MEET: Daniel & Claire Reyes, Mia & Sam
export const Meet: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const kids = ramp(f, A(L, 'a06', -6), A(L, 'a06', 10)); const ill = ramp(f, A(L, 'a07', -4), A(L, 'a07', 10));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.18], [A(L, 'a05', 0), 960, 540, 1.05], [A(L, 'a06', 0), 960, 600, 1.12], [A(L, 'a07', 0), 960, 540, 0.96], [d, 960, 540, 1.0]]} dof={2} layers={[
        {depth: 0.05, node: <Sky top="#7fb2d9" bot="#e9f0e8" sun={[1600, 200, 60]} seed="mt" />},
        {depth: 0.5, node: <Svg><SplitHouse x={960} y={820} s={1.7} lit={0.2} /><Tree x={300} y={820} s={1.2} /><Tree x={1650} y={820} s={1.1} /></Svg>, blur: 2.5},
        {depth: 1, node: <><Svg><rect x={-200} y={820} width={2400} height={300} fill="#6a9a5a" /></Svg>
          <Person x={640} y={1000} s={0.42} look={DANIEL} pose={f < A(L, 'a06', 0) ? 'wave' : 'down'} mouth="smile" seed={1} talk={false} />
          <Person x={1280} y={1000} s={0.42} look={CLAIRE} pose="hips" mouth="smile" seed={2} flip />
          <div style={{opacity: kids}}><Person x={880} y={1010} s={0.27} look={MIA} pose="hold" mouth="smile" seed={3} />
            <Person x={1060} y={1015} s={0.23} look={SAM} pose="wave" mouth="grin" seed={4} flip /></div>
          <Svg o={kids}><Dino x={1160} y={1012} s={0.45} bob={3} /><Paw x={780} y={600} s={0.6} o={ramp(f, P(L, 'a06', 0.25), P(L, 'a06', 0.35))} /></Svg></>},
      ]} />
      <NameTag x={640} y={520} at={P(L, 'a05', 0.15)} out={A(L, 'a06', -4)} name="Daniel" sub="manages a hardware store" color={DAN} />
      <NameTag x={1280} y={520} at={P(L, 'a05', 0.55)} out={A(L, 'a06', -4)} name="Claire" sub="dental hygienist" color={CLA} />
      <NameTag x={880} y={700} at={P(L, 'a06', 0.1)} out={A(L, 'a07', -4)} name="Mia, 12" sub="future vet" color="#c9a7ff" />
      <NameTag x={1060} y={740} at={P(L, 'a06', 0.5)} out={A(L, 'a07', -4)} name="Sam, 9" sub="future dinosaur" color={T.green} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: io(f, A(L, 'a05', 0), A(L, 'a07', -6))}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: '#16202e'}}>The Reyes family</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: '#3a4a5e'}}>MARRIED 15 YEARS</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', opacity: ill}}>
        <span style={{padding: '14px 30px', borderRadius: 14, background: 'rgba(8,12,22,0.8)', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>Not real people · <span style={{color: GOLD}}>illustrative numbers</span></span>
      </div>
      <Ill at={A(L, 'a07', 0)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SHEET: $550,000 net worth; 15 years to build, ~1 to divide
export const Sheet0: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const parts: [string, number, string][] = [['Home equity', 300, GOLD], ['Retirement', 180, T.cyan], ['Investments', 40, T.green], ['Cash', 20, '#c9a7ff'], ['Cars', 10, CLA]];
  const at = (i: number) => P(L, 'a09', 0.02 + i * 0.19);
  const tl = ramp(f, A(L, 'a10', -4), A(L, 'a10', 8)); const sand = ramp(f, A(L, 'a11', 0), B(L, 'a11', 20));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,90" seed="sht" />
      <div style={{opacity: 1 - tl}}>
        <Svg><Donut x={560} y={560} r={250} parts={parts.map((p) => ({v: p[1], c: p[2]}))} p={ramp(f, at(0), at(4) + 30)} w={90} /></Svg>
        <div style={{position: 'absolute', left: 360, width: 400, top: 500, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 20, letterSpacing: 5, color: T.muted}}>NET WORTH</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>$<Counter f0={A(L, 'a08', 20)} f1={P(L, 'a08', 0.9)} to={550000} fmt={commas} /></div></div>
        {parts.map(([l, v, c], i) => <Appear key={l} at={at(i)}><div style={{position: 'absolute', left: 1020, top: 270 + i * 112, display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: 26, height: 26, borderRadius: 6, background: c}} /><div style={{width: 420, fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text}}>{l}</div>
          <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 44, color: c}}>${v},000</div></div></Appear>)}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: tl}}>
        <Svg><line x1={220} y1={560} x2={1260} y2={560} stroke={T.dim} strokeWidth={6} />
          <Braid x0={220} x1={1260} y={560} p={ramp(f, A(L, 'a10', 0), B(L, 'a10', 0))} tight={0.8} amp={46} />
          {Array.from({length: 16}).map((_, i) => <g key={i} opacity={f > A(L, 'a10', 0) + i * 4 ? 1 : 0.2}><line x1={220 + i * 65} y1={600} x2={220 + i * 65} y2={620} stroke={T.muted} strokeWidth={4} /><text x={220 + i * 65} y={656} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} fill={T.muted}>{i}</text></g>)}
          <Hourglass x={1560} y={560} s={1.1} p={sand} o={ramp(f, A(L, 'a11', -10), A(L, 'a11', 4))} /></Svg>
        <div style={{position: 'absolute', left: 220, top: 300, fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.text}}>15 years <span style={{color: T.muted, fontSize: 40}}>to build it</span></div>
        <Appear at={A(L, 'a11', 2)}><div style={{position: 'absolute', left: 1360, width: 400, top: 820, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 52, color: '#ff8a7a'}}>≈ 1 year<div style={{fontSize: 26, color: T.muted}}>to divide it</div></div></Appear>
      </div>
      <Ill />
    </AbsoluteFill>
  );
};

const Tree0 = Tree;
export {Tree0 as Tree};
export const SCENES0: Record<string, React.FC<SP>> = {cold1: Cold1, cold2: Cold2, cold3: Cold3, cold4: Cold4, cold5: Cold5, count: Count, meet: Meet, sheet: Sheet0};
