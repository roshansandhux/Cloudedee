// doc06 chapter 11 (Why Two Households Cost More), 12 (Mediation), 13 (The Real Financial Price) + ending + outro.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FinnSuit} from '../../doc/FinnSuit';
import {Svg, Coin, Car, Shield, LineChart, pop, INK} from '../../doc/ins';
import {Depth, LightPool, Hush} from '../../doc/cine';
import {Ring, SplitHouse, Apartment, Doc, Laptop, Calendar, Dino, Net, Hourglass, Pill, Scale, Table, DANIEL, CLAIRE, MIA, SAM, MEDIATOR, LAWYER_C, LAWYER_D, DAN, CLA, GOLD, PAPER} from '../../doc/div';
import {SP, A, B, P, Lower, Src, io, Card, Ill, Sky} from './common';
import {Street, Tree} from './s0';

// ---------------------------------------------------------------- SPLIT: the legal bills end, the cost of living apart never does
export const Split: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const s = ramp(f, A(L, 'l02', 0), P(L, 'l02', 0.7), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="50,40,70" seed="spl" />
      <FinnSuit x={1640} y={1080} s={0.62} pose="tap" mouth="flat" look={-0.5} flip />
      <Svg><SplitHouse x={800} y={820} s={1.6} split={s} lit={0.7} tint={[CLA, DAN]} /></Svg>
      <Statement text="The legal bills end." at={A(L, 'l02', 0)} y={130} size={60} />
      <Appear at={P(L, 'l02', 0.5)}><div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: GOLD}}>The cost of living apart never does.</div></Appear>
      <Lower at={A(L, 'l01', 4)} out={A(L, 'l02', -4)} kicker="easy to underestimate" text="the part nobody budgets" color={GOLD} x={110} y={150} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- BUDGET: $5,550 → $5,320 + $3,000 = $8,320 (+50%); OECD scale
export const Budget: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const oecd = ramp(f, A(L, 'l07b', -6), A(L, 'l07b', 8)); const two = ramp(f, A(L, 'l07', -4), A(L, 'l07', 8));
  const H = (v: number) => v * 0.075;
  const col = (x: number, segs: [number, string, string, number][], label: string) => <div style={{position: 'absolute', left: x, top: 220, width: 280, height: 700}}>
    {(() => { let acc = 0; return segs.map(([v, c, l, at], i) => { const p = ramp(f, at, at + 24, easeOut); const h = H(v) * p; const el = <div key={i} style={{position: 'absolute', left: 30, width: 220, bottom: 80 + acc, height: h, background: c, borderRadius: 8, border: `3px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: '#10141e'}}>{p > 0.6 ? l : ''}</div>; acc += h; return el; }); })()}
    <div style={{position: 'absolute', bottom: 20, width: 280, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>{label}</div></div>;
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,80" seed="bg" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - Math.max(two, oecd)}}>
        <div style={{position: 'absolute', left: 110, top: 140, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted}}>MONTHLY HOUSEHOLD COSTS · home, utilities, groceries, cars, childcare</div>
        {col(300, [[5550, GOLD, '$5,550', A(L, 'l03', 20)]], 'Before')}
        {col(900, [[5320, CLA, '$5,320', A(L, 'l04', 10)], [3000, DAN, '$3,000', A(L, 'l05', 10)]], 'After')}
        <Appear at={A(L, 'l06', 0)}><div style={{position: 'absolute', left: 1280, top: 300}}>
          <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 100, color: T.text}}>$8,320</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.red}}>+50%</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted, marginTop: 10}}>same family · same income</div></div></Appear>
        <Ill />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: two * (1 - oecd)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>The opposite of economies of scale</div>
        {['Kitchen', 'Internet bill', 'Furniture', "Kids' bedroom"].map((t, i) => <div key={t} style={{position: 'absolute', left: 200 + i * 400, top: 380, width: 340, textAlign: 'center', opacity: pop(f, P(L, 'l07', 0.1 + i * 0.18), 12)}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: GOLD}}>×2</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.text}}>{t}</div></div>)}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: oecd}}>
        <div style={{position: 'absolute', left: 110, top: 150, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted}}>OECD EQUIVALENCE SCALE · COST OF A HOME</div>
        {[['Together', [[1, GOLD, 'adult 1'], [0.5, '#e8c060', '+0.5']], '1.5'], ['Apart', [[1, CLA, 'Claire'], [1, DAN, 'Daniel']], '2.0']].map(([l, segs, tot], i) => <div key={l as string} style={{position: 'absolute', left: 260, top: 330 + i * 260, display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 260, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>{l as string}</div>
          {(segs as [number, string, string][]).map(([v, c, t], k) => <div key={k} style={{width: 400 * v * ramp(f, P(L, 'l07b', 0.2 + i * 0.35 + k * 0.1), P(L, 'l07b', 0.3 + i * 0.35 + k * 0.1)), height: 110, background: c, borderRadius: 12, border: `3px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#10141e', overflow: 'hidden'}}>{t}</div>)}
          <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 60, color: i ? T.red : T.green, marginLeft: 20}}>{tot as string}</div></div>)}
        <Src text="OECD, “What are equivalence scales?” (modified scale: 2nd adult = 0.5)" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RETIRE: $1,500/mo → $250 each; 20 years at 6%
const fv = (m: number, c: number) => { const r = 0.06 / 12; return 180000 * (1 + r) ** m + (c * ((1 + r) ** m - 1)) / r; };
export const Retire: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const sim = ramp(f, A(L, 'l10', -4), A(L, 'l10', 8)); const p1 = ramp(f, A(L, 'l11', 0), P(L, 'l11', 0.9)); const p2 = ramp(f, A(L, 'l12', 0), P(L, 'l12', 0.9));
  const gap = ramp(f, A(L, 'l13', 0), A(L, 'l13', 14));
  const N = 20; const pts = (c: number) => Array.from({length: N + 1}).map((_, i) => [i / N, fv(i * 12, c) / 1400000] as [number, number]);
  const x0 = 260, y0 = 220, w = 1200, h = 640;
  return (
    <AbsoluteFill>
      <DarkBg tint="30,50,70" seed="rtr" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - sim}}>
        <Statement text="That extra cost comes from somewhere. Usually: savings." at={A(L, 'l08', 0)} out={A(L, 'l09', -4)} y={400} size={58} w={1600} hi={['savings.']} hiColor={GOLD} />
        <Appear at={A(L, 'l09', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 120, alignItems: 'center'}}>
          <div style={{textAlign: 'center'}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted}}>BEFORE · together</div><div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 100, color: GOLD}}>$1,500<span style={{fontSize: 40}}>/mo</span></div></div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.muted}}>→</div>
          <div style={{textAlign: 'center', opacity: ramp(f, P(L, 'l09', 0.6), P(L, 'l09', 0.75))}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted}}>AFTER · each</div><div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 100, color: T.red}}>$250<span style={{fontSize: 40}}>/mo</span></div></div></div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: sim}}>
        <Svg>
          <LineChart x={x0} y={y0} w={w} h={h} pts={pts(1500)} p={p1} color={GOLD} />
          <LineChart x={x0} y={y0} w={w} h={h} pts={pts(500)} p={p2} color={T.red} axis={false} />
          {[0, 5, 10, 15, 20].map((y) => <text key={y} x={x0 + (y / 20) * w} y={y0 + h + 44} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>yr {y}</text>)}
          <g opacity={gap}><line x1={x0 + w + 30} y1={y0 + h - (fv(240, 1500) / 1400000) * h} x2={x0 + w + 30} y2={y0 + h - (fv(240, 500) / 1400000) * h} stroke={T.text} strokeWidth={6} />
            <text x={x0 + w + 60} y={y0 + h - ((fv(240, 1500) + fv(240, 500)) / 2 / 1400000) * h + 14} fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>≈ −$462,000</text></g>
        </Svg>
        <div style={{position: 'absolute', left: x0, top: 130, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.muted}}>COMBINED RETIREMENT SAVINGS · 20 YEARS · 6% AVG RETURN</div>
        <Appear at={P(L, 'l11', 0.85)}><div style={{position: 'absolute', left: 1480, top: 180, fontFamily: F.mono, fontWeight: 700, fontSize: 52, color: GOLD}}>≈ $1.3M<div style={{fontFamily: F.head, fontSize: 24, color: T.muted}}>together</div></div></Appear>
        <Appear at={P(L, 'l12', 0.85)}><div style={{position: 'absolute', left: 1480, top: 470, fontFamily: F.mono, fontWeight: 700, fontSize: 52, color: T.red}}>≈ $825K<div style={{fontFamily: F.head, fontSize: 24, color: T.muted}}>apart</div></div></Appear>
        <Appear at={P(L, 'l13', 0.45)}><div style={{position: 'absolute', left: 0, right: 0, top: 950, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text}}>Not paid to any lawyer. <span style={{color: GOLD}}>It simply never gets built.</span></div></Appear>
        <Ill text="Illustrative: starts with $180,000 in retirement accounts; not a forecast" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GRAY: divorce later in life (Pew)
export const Gray: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const ch = ramp(f, A(L, 'l15', -4), A(L, 'l15', 8)); const sand = ramp(f, A(L, 'l16', 0), B(L, 'l16', 0));
  return (
    <AbsoluteFill>
      <DarkBg tint="50,50,60" seed="gy" />
      <Lower at={A(L, 'l14', 4)} out={A(L, 'l16', -4)} kicker="happening later in life" text="gray divorce" color={GOLD} x={110} y={150} />
      <div style={{opacity: ch * (1 - ramp(f, A(L, 'l16', -4), A(L, 'l16', 8)))}}>
        {[['Age 50+', '×2', 2, A(L, 'l15', 20)], ['Age 65+', '×3', 3, P(L, 'l15', 0.6)]].map(([l, t, v, at], i) => { const p = ramp(f, at as number, (at as number) + 30, easeOut);
          return <div key={l as string} style={{position: 'absolute', left: 420 + i * 620, bottom: 180, width: 380, textAlign: 'center'}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: i ? T.red : GOLD}}>{p > 0.4 ? t : ''}</div>
            <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 20}}><div style={{width: 120, height: 120, background: T.dim, borderRadius: 10}} /><div style={{width: 120, height: 120 * (1 + ((v as number) - 1) * p), background: i ? T.red : GOLD, borderRadius: 10}} /></div>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.text, marginTop: 12}}>{l as string} <span style={{color: T.muted, fontSize: 22}}>1990 → 2015</span></div></div>; })}
        <Src text="Pew Research Center (2017)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'l16', -4), A(L, 'l16', 8))}}>
        <Person x={600} y={930} s={0.38} look={{...DANIEL, old: true, hairColor: '#cfcfd4', glasses: true}} mouth="flat" brow="worry" seed={1} />
        <Person x={1320} y={930} s={0.38} look={{...CLAIRE, old: true, hairColor: '#d8d8dc', hair: 'bun'}} mouth="flat" brow="worry" flip seed={2} />
        <Svg><Hourglass x={960} y={560} s={1.2} p={sand} /></Svg>
        <Appear at={P(L, 'l16', 0.4)}><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>One retirement for two → <span style={{color: T.red}}>two retirements</span></div></Appear>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- TABLE: three months in, $20,000 – they try mediation
export const TableScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const med = ramp(f, A(L, 'm03', -4), A(L, 'm03', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint={`${70 - med * 30},${40 + med * 30},${50 + med * 10}`} seed="tb" />
      <div style={{position: 'absolute', left: 110, top: 150, opacity: io(f, A(L, 'm02', 0), A(L, 'm03', -4))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>THREE MONTHS IN · BOTH LAWYERS</div>
        <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 130, color: T.red}}>$<Counter f0={A(L, 'm02', 10)} f1={P(L, 'm02', 0.6)} to={20000} fmt={commas} /></div>
        <Appear at={P(L, 'm02', 0.7)} style={{position: 'relative', inset: 'auto'}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>…and still no deal on the house</div></Appear></div>
      <Svg o={1 - med}><SplitHouse x={1460} y={760} s={1.2} split={0.15 + Math.sin(f / 15) * 0.05} lit={0.3} /></Svg>
      <Statement text="So they try something different." at={A(L, 'm03', 0)} y={330} size={58} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 460, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.green, opacity: ramp(f, P(L, 'm03', 0.5), P(L, 'm03', 0.7)), letterSpacing: 6}}>MEDIATION</div>
      <Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- MEDIATOR: neutral professional, one table
export const Mediator: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 580, 1.15], [d, 960, 540, 1.0]]} dof={1.5} layers={[{depth: 0.2, node: <DarkBg tint="40,70,60" seed="md" />}, {depth: 1, node: <>
        <Svg><ellipse cx={960} cy={760} rx={480} ry={90} fill="#6a4a32" stroke={INK} strokeWidth={6} /><rect x={940} y={840} width={40} height={180} fill="#5a3a22" stroke={INK} strokeWidth={5} /></Svg>
        <Person x={960} y={800} s={0.34} look={MEDIATOR} pose={f > A(L, 'm05', 0) ? 'give' : 'down'} mouth="smile" seed={7} />
        <Person x={520} y={980} s={0.4} look={DANIEL} pose="down" mouth={f > P(L, 'm05', 0.6) ? 'smile' : 'flat'} seed={1} />
        <Person x={1400} y={980} s={0.4} look={CLAIRE} pose="down" mouth={f > P(L, 'm05', 0.6) ? 'smile' : 'flat'} flip seed={2} />
        <Svg><LightPool x={960} y={700} r={500} o={0.35} /></Svg></>}]} />
      <Card x={110} y={140} w={620} at={A(L, 'm04', 0)} out={A(L, 'm06', -4)} title="A neutral professional" kicker="the mediator" color={T.green}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.muted}}>not a judge · not anyone's lawyer</div></Card>
      <Appear at={A(L, 'm06', 0)}><div style={{position: 'absolute', left: 110, top: 140, width: 1700, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>The arguing happens in <span style={{color: T.green}}>one room</span> — not through two law firms.<div style={{fontSize: 26, color: T.muted, marginTop: 8}}>many still have a lawyer review the final agreement</div></div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- VERSUS: mediation $3k–8k total vs litigated $15k–30k per person
export const Versus: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const high = ramp(f, P(L, 'm09', 0.55), P(L, 'm09', 0.9), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,60" seed="vs" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Very different economics</div>
      <div style={{position: 'absolute', left: 160, top: 280, width: 720, padding: 36, borderRadius: 24, border: `3px solid ${T.green}`, background: 'rgba(8,20,16,0.85)', opacity: pop(f, A(L, 'm08', 0), 14)}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.green}}>Mediation</div>
        <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 76, color: T.text}}>$3k–$8k</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.muted}}>for the whole divorce · in total</div>
        <Svg style={{position: 'relative', width: 640, height: 140}}><Table x={320} y={60} w={300} /></Svg></div>
      <div style={{position: 'absolute', left: 1040, top: 280, width: 720, padding: 36, borderRadius: 24, border: `3px solid ${T.red}`, background: 'rgba(24,8,10,0.85)', opacity: pop(f, A(L, 'm09', 0), 14)}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.red}}>Litigated · with a trial</div>
        <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 76, color: T.text}}>$15k–$30k</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.muted}}>per person</div>
        <div style={{marginTop: 20, fontFamily: F.mono, fontWeight: 700, fontSize: 40 + 30 * high, color: T.red, opacity: high}}>high conflict: $100k+</div></div>
      <Statement text="One process shares a bill. The other pays for two sides to fight." at={A(L, 'm10', 0)} y={880} size={44} w={1700} hi={['shares', 'fight.']} />
      <Src text="Kiplinger / DivorceNet; National Law Review (typical ranges)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- NOTFOR: when mediation doesn't work
export const NotFor: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ok = ['Both honest', 'Both feel safe']; const no = ['Abuse', 'Big power imbalance', 'Someone hiding money'];
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,50" seed="nfr" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Mediation isn't for everyone</div>
      {ok.map((t, i) => <Appear key={t} at={P(L, 'm12', 0.05 + i * 0.1)}><Chip x={200} y={320 + i * 100} text={'✓ ' + t} color={T.green} size={38} /></Appear>)}
      {no.map((t, i) => <Appear key={t} at={P(L, 'm12', 0.3 + i * 0.1)}><Chip x={200} y={560 + i * 100} text={'✕ ' + t} color={T.red} size={38} /></Appear>)}
      <Svg o={ramp(f, P(L, 'm12', 0.65), P(L, 'm12', 0.75))}><Shield x={1340} y={520} s={1.8} c={T.cyan} check={ramp(f, P(L, 'm12', 0.75), P(L, 'm12', 0.85))} /></Svg>
      <Appear at={P(L, 'm12', 0.7)}><div style={{position: 'absolute', left: 1040, top: 800, width: 600, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.cyan}}>A strong lawyer + a court<div style={{fontSize: 28, color: T.text}}>exactly what's needed</div></div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ONLINE: flat-fee services, e-filing; the Reyes settle
export const Online: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const settle = ramp(f, A(L, 'm15', -4), A(L, 'm15', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,80" seed="ol" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - settle}}>
        <Svg><Laptop x={700} y={820} s={1.4}>
          <text y={-40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={20} fill="#1a2a44">ONLINE DIVORCE · FLAT FEE</text>
          {[0, 1, 2].map((i) => <rect key={i} x={-150} y={-10 + i * 30} width={300 * ramp(f, A(L, 'm13', 10 + i * 12), A(L, 'm13', 30 + i * 12))} height={14} rx={6} fill="#9fb8d8" />)}
          <g opacity={ramp(f, P(L, 'm13', 0.6), P(L, 'm13', 0.75))}><rect x={-90} y={90} width={180} height={44} rx={10} fill={T.green} /><text y={120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill="#fff">E-FILE ✓</text></g></Laptop></Svg>
        <div style={{position: 'absolute', left: 1180, top: 300}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>OFTEN</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text}}>a few $100</div>
          <Appear at={A(L, 'm14', 0)} style={{position: 'relative', inset: 'auto'}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.green, marginTop: 30, width: 600}}>uncontested divorce ≈ more like filing your taxes</div></Appear></div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: settle}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Settled in <span style={{color: T.green}}>two</span> mediation sessions</div>
        <Svg><SplitHouse x={480} y={720} s={1} lit={0.6} /><Coin x={1360} y={600} r={50} /><Coin x={1440} y={640} r={44} />
          <g transform="translate(1400,660)"><Calendar x={-300} y={0} cell={86} day={(i) => ((i % 7 >= 5 && Math.floor(i / 7) % 2 === 0) ? DAN : CLA)} at={P(L, 'm15', 0.5)} /></g>
          <Dino x={1760} y={1000} s={0.55} bob={4} o={ramp(f, P(L, 'm15', 0.8), P(L, 'm15', 0.9))} /></Svg>
        <div style={{position: 'absolute', left: 300, top: 760, width: 360, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 36, color: CLA, opacity: ramp(f, P(L, 'm15', 0.15), P(L, 'm15', 0.25))}}>Claire: the house</div>
        <div style={{position: 'absolute', left: 1140, top: 300, width: 600, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 36, color: DAN, opacity: ramp(f, P(L, 'm15', 0.3), P(L, 'm15', 0.4))}}>Daniel: cash + retirement</div>
        <Ill />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- AFTER: a Saturday morning, a year later – calm
export const After: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cx = 2200 - ramp(f, 0, A(L, 'o01', 60), easeOut) * 900; const out = ramp(f, A(L, 'o01', 60), A(L, 'o01', 110));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [d, 900, 560, 1.12]]} dof={1.5} layers={[
        {depth: 0.05, node: <Sky top="#8ec0e6" bot="#fbe8c8" sun={[300, 220, 70]} seed="af" />},
        {depth: 0.5, node: <Svg><Tree x={200} y={820} s={1.2} /><Tree x={1700} y={820} s={1.0} /></Svg>, blur: 2},
        {depth: 1, node: <><Svg><SplitHouse x={760} y={830} s={1.5} lit={0.1} /></Svg><Street y={830} />
          <Svg><Car x={cx} y={1000} s={1.1} c="#4a7fb8" flip /></Svg>
          <Person x={760} y={860} s={0.3} look={CLAIRE} pose="wave" mouth="smile" seed={2} />
          <Person x={cx - 220 * out} y={1010} s={0.22} look={MIA} pose="wave" mouth="smile" seed={3} o={out} />
          <Person x={cx - 120 * out} y={1015} s={0.19} look={SAM} pose="wave" mouth="grin" seed={4} o={out} />
          <Person x={cx + 120} y={1010} s={0.34} look={DANIEL} pose="wave" mouth="smile" flip seed={1} o={out} /></>},
      ]} />
      <div style={{position: 'absolute', left: 110, top: 150, opacity: io(f, 10, A(L, 'o02', -4))}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 8, color: '#2a3a50'}}>A YEAR LATER</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: '#16202e'}}>Saturday morning</div></div>
      <Appear at={P(L, 'o02', 0.4)}><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 54, color: '#16202e'}}>Not happy. <span style={{color: '#2a7a5a'}}>Calm.</span></div></Appear>
      <Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RECEIPT: $40,000 fees, but the real price is ongoing
export const Receipt: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const real = ramp(f, A(L, 'o04', -4), A(L, 'o04', 10)); const gone = ramp(f, P(L, 'o05', 0.45), B(L, 'o05', 0));
  const rows: [string, string, number][] = [['Lawyers (both)', '$30,000', 0.2], ['Appraisal · QDRO · tax', '$4,500', 0.35], ['Counseling', '$2,000', 0.5], ['Moving + 2nd household', '$3,500', 0.65]];
  return (
    <AbsoluteFill>
      <DarkBg tint="50,40,60" seed="rc" />
      <div style={{position: 'absolute', left: 200, top: 140, width: 640, transform: `rotate(-2deg) translateY(${(1 - ramp(f, 0, 30, easeOut)) * 80}px)`, background: 'linear-gradient(180deg,#f7f2e6,#ede5d2)', borderRadius: 6, padding: '34px 40px', boxSizing: 'border-box', fontFamily: F.mono, color: '#2a2a33', boxShadow: '0 30px 80px rgba(0,0,0,0.55)'}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 24, letterSpacing: 3, textAlign: 'center'}}>THE REYES DIVORCE</div>
        <div style={{borderTop: '2px dashed #9a948a', margin: '14px 0'}} />
        {rows.map(([l, v, p]) => <div key={l} style={{display: 'flex', justifyContent: 'space-between', fontSize: 26, padding: '8px 0', opacity: ramp(f, P(L, 'o03', p), P(L, 'o03', p) + 10)}}><span>{l}</span><b>{v}</b></div>)}
        <div style={{borderTop: '3px double #2a2a33', margin: '12px 0 6px'}} />
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 36, fontWeight: 700, opacity: ramp(f, P(L, 'o03', 0.85), B(L, 'o03', 0))}}><span>TOTAL</span><span style={{color: '#9a2a3a'}}>$40,000</span></div>
        <div style={{marginTop: 16, fontFamily: F.head, fontWeight: 900, fontSize: 24, color: '#9a2a3a', textAlign: 'center', opacity: ramp(f, A(L, 'o05', 0), A(L, 'o05', 10))}}>→ paid to an industry</div>
      </div>
      <div style={{position: 'absolute', left: 980, top: 200, width: 800, opacity: real}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text}}>The real price</div>
        {[['+50% living costs', 'every single month', T.red], ['≈ −$462,000', 'retirement that never gets built', GOLD]].map(([a, b, c], i) => <div key={a} style={{marginTop: 40, opacity: (1 - gone * 0.8) * ramp(f, P(L, 'o04', 0.3 + i * 0.3), P(L, 'o04', 0.4 + i * 0.3)), filter: `blur(${gone * 6}px)`, transform: `translateY(${gone * -30}px)`}}>
          <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 72, color: c}}>{a}</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted}}>{b}</div></div>)}
        <div style={{marginTop: 40, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.muted, opacity: gone}}>…quietly disappeared.</div>
      </div>
      <Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- BALANCE: yes, billions; real work; costs grow with conflict
export const Balance: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const work = ramp(f, A(L, 'o08', -4), A(L, 'o08', 8)); const grow = ramp(f, A(L, 'o09', -4), A(L, 'o09', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,60" seed="bl" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - work}}>
        <FinnSuit x={300} y={1080} s={0.7} pose={f < A(L, 'o07', 0) ? 'cup' : 'cross'} brow="raise" mouth="flat" look={0.6} />
        <div style={{position: 'absolute', left: 620, top: 170, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>A billion-dollar business?</div>
        <Appear at={A(L, 'o07', 0)}><div style={{position: 'absolute', left: 620, top: 300}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.green}}>Yes.</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.text}}>lawyers alone ≈ <span style={{color: GOLD}}>$13.1B / year</span></div>
          <div style={{fontFamily: F.head, fontWeight: 700, fontSize: 28, color: T.muted, marginTop: 14}}>+ appraisers · accountants · therapists · movers</div></div></Appear>
        <Src at={A(L, 'o07', 0)} text="IBISWorld 2025 (family law & divorce lawyers, US)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: work * (1 - grow)}}>
        <Svg><Shield x={960} y={500} s={2} c={T.teal} check={ramp(f, A(L, 'o08', 10), A(L, 'o08', 30))} /></Svg>
        <Statement text="Most of these professionals do real, necessary work." at={A(L, 'o08', 0)} y={760} size={50} w={1600} hi={['real,', 'necessary']} hiColor={T.teal} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: grow}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Costs grow fastest with…</div>
        {['conflict', 'not knowing your options'].map((t, i) => <div key={t} style={{position: 'absolute', left: 300 + i * 700, top: 420, width: 620, textAlign: 'center', padding: '30px 0', borderRadius: 24, border: `3px solid ${T.red}`, background: 'rgba(24,8,10,0.8)', fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.red, opacity: pop(f, P(L, 'o09', 0.3 + i * 0.3), 14), transform: `scale(${1 + Math.sin(f / 10 + i) * 0.015})`}}>{t}</div>)}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- TIPS: what can help
export const Tips: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const wed = ramp(f, A(L, 'o11', -4), A(L, 'o11', 8));
  const tips = ['Get organized', 'Know every account & debt', 'Consider mediation (if safe)', 'Pick battles by value, not principle', 'Count the cost of two households'];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,80" seed="tp" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - wed}}>
        <div style={{position: 'absolute', left: 110, top: 140, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>If you're ever in this situation</div>
        {tips.map((t, i) => { const at = P(L, 'o10', 0.12 + i * 0.17); const k = pop(f, at, 14); return f < at ? null : <div key={t} style={{position: 'absolute', left: 140, top: 260 + i * 130, display: 'flex', alignItems: 'center', gap: 30, opacity: k, transform: `translateX(${(1 - k) * -40}px)`}}>
          <div style={{width: 80, height: 80, borderRadius: '50%', background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#10141e'}}>{i + 1}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>{t}</div></div>; })}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: wed}}>
        <Svg><Ring x={860} y={480} s={1.0} rot={-14} glow={1} /><Ring x={1060} y={500} s={0.85} rot={16} c="#e8e2d0" />
          <g transform={`translate(960,${700 + Math.sin(f / 15) * 8})`}><circle r={50} fill={T.green} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill="#10141e">$</text></g></Svg>
        <Statement text="The most romantic thing you can do: talk honestly about money." at={A(L, 'o11', 4)} y={820} size={48} w={1700} hi={['honestly']} hiColor={GOLD} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- END: sharing a future / dividing that future
export const End: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const split = ramp(f, A(L, 'o13', 0), P(L, 'o13', 0.8), easeOut); const last = ramp(f, A(L, 'o14', 0), A(L, 'o14', 14));
  return (
    <AbsoluteFill style={{background: '#050508'}}>
      <LightPool x={960} y={600} r={420} color="242,193,78" o={0.3 * (1 - split * 0.5)} />
      <Svg><g transform={`translate(960,560) scale(${1.2 + f * 0.0006})`}><Ring x={-70 - split * 160} y={0} s={0.9} rot={-12} glow={1 - split} /><Ring x={70 + split * 160} y={0} s={0.8} rot={14} c="#e8e2d0" /></g></Svg>
      <div style={{opacity: 1 - last}}>
        <Statement text="Marriage is built on the idea of sharing a future." at={A(L, 'o12', 0)} y={150} size={56} w={1700} hi={['sharing']} />
        <Statement text="Divorce is the process of dividing that future." at={A(L, 'o13', 0)} y={820} size={56} w={1700} hi={['dividing']} hiColor="#ff8a7a" />
      </div>
      <div style={{position: 'absolute', left: 160, right: 160, top: 160, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 54, color: T.text, lineHeight: 1.25, opacity: last}}>
        The most expensive part of falling out of love isn't what you lose emotionally.</div>
      <div style={{position: 'absolute', left: 160, right: 160, top: 800, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 58, color: GOLD, lineHeight: 1.2, opacity: ramp(f, P(L, 'o14', 0.55), P(L, 'o14', 0.7))}}>
        It's what you spent years building together.</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- OUTRO: subscribe to Finn Explains
export const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, 0, 20); const btn = pop(f, P(L, 'o15', 0.35), 14);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,40" seed="ou" />
      <FinnSuit x={560} y={1020} s={0.86} pose="cup" mouth="frown" brow="raise" look={0.4} />
      <div style={{position: 'absolute', left: 900, top: 300, opacity: t}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, letterSpacing: 4}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: '#c6d0de', marginTop: 14}}>money stories hiding in plain sight</div>
        <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 18, padding: '22px 44px', borderRadius: 16, background: '#e62117', opacity: btn, transform: `scale(${0.7 + 0.3 * easeOutBack(btn)})`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: 2, boxShadow: '0 20px 40px rgba(230,33,23,0.35)'}}>
          <svg width={52} height={38}><rect width={52} height={38} rx={10} fill="#fff" /><path d="M 20 10 L 36 19 L 20 28 Z" fill="#e62117" /></svg>SUBSCRIBE</div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES5: Record<string, React.FC<SP>> = {split: Split, budget: Budget, retire: Retire, gray: Gray, table: TableScene, mediator: Mediator, versus: Versus, notfor: NotFor, online: Online, after: After, receipt: Receipt, balance: Balance, tips: Tips, end: End, outro: Outro};
