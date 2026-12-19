// doc06 chapter 6 (Who Gets the House…) + chapter 7 (Hidden Costs) + chapter 8 (Child and Spousal Support).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Svg, Coin, Car, Brain, Water, pop, INK} from '../../doc/ins';
import {Depth, LightPool, Hush} from '../../doc/cine';
import {Room} from '../../doc/fun';
import {SplitHouse, Apartment, Doc, Folder, Iceberg, Scale, TileUS, COMMUNITY, Sheet, Box, Couch, Calendar, Dino, Pill, DANIEL, CLAIRE, MIA, SAM, DAN, CLA, GOLD, PAPER} from '../../doc/div';
import {SP, A, B, P, Big, Lower, Src, io, Card, Ill, Sky} from './common';

// ---------------------------------------------------------------- MAP: community property vs equitable distribution
export const MapScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cp = ramp(f, A(L, 'f02', 0), A(L, 'f02', 20)); const eq = ramp(f, A(L, 'f03', 0), A(L, 'f03', 20)); const fac = ramp(f, A(L, 'f04', -6), A(L, 'f04', 8));
  const factors = ['Length of the marriage', 'Each income', 'Age', 'Health', 'Who cared for the children'];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,90" seed="mp" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - fac * 0.85, transform: `scale(${1 - fac * 0.15}) translateX(${-fac * 260}px)`, transformOrigin: '50% 50%'}}>
        <Svg><TileUS x={420} y={180} cell={88} color={(st) => (COMMUNITY.includes(st) ? (cp > 0.5 ? GOLD : '#2a3448') : eq > 0.5 ? T.teal : '#2a3448')} pop={(st) => (COMMUNITY.includes(st) && cp > 0.5 && f < A(L, 'f03', 0) ? Math.abs(Math.sin(f / 9)) : 0)} /></Svg>
        <div style={{position: 'absolute', left: 110, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>Who gets what? <span style={{color: T.muted, fontSize: 32}}>Depends where you live.</span></div>
        <div style={{position: 'absolute', left: 1500, top: 520, opacity: cp}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: GOLD}}>■ Community property</div><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 22, color: T.muted}}>9 states · often ~50/50</div></div>
        <div style={{position: 'absolute', left: 1500, top: 640, opacity: eq}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.teal}}>■ Equitable distribution</div><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 22, color: T.muted}}>"fair" ≠ always equal</div></div>
        <Src at={A(L, 'f02', 0)} text="IRS Publication 555 (community property states)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: fac}}>
        <Svg><Scale x={1300} y={900} s={1.0} tilt={Math.sin(f / 22) * 0.35} left={<Pill x={0} y={-30} text="A" c={DAN} />} right={<Pill x={0} y={-30} text="B" c={CLA} />} /></Svg>
        {factors.map((t, i) => <Appear key={t} at={P(L, 'f04', 0.15 + i * 0.15)}><Chip x={140} y={300 + i * 100} text={t} color={T.teal} size={34} /></Appear>)}
        <div style={{position: 'absolute', left: 140, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}>A judge might look at…</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SEPARATE: separate property – only if it stayed separate
export const Separate: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pour = ramp(f, A(L, 'f06', 10), P(L, 'f06', 0.75));
  return (
    <AbsoluteFill>
      <DarkBg tint="50,40,70" seed="sp" />
      <Svg>
        <g transform="translate(560,640)"><rect x={-200} y={-200} width={400} height={300} rx={20} fill="#2a2440" stroke="#c9a7ff" strokeWidth={6} /><text y={-230} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill="#c9a7ff">INHERITANCE</text>
          {Array.from({length: Math.round(10 * (1 - pour))}).map((_, i) => <Coin key={i} x={-140 + (i % 5) * 70} y={40 - Math.floor(i / 5) * 60} r={26} />)}</g>
        <g transform="translate(1360,640)"><rect x={-260} y={-220} width={520} height={340} rx={20} fill="#1c2a24" stroke={GOLD} strokeWidth={6} /><text y={-250} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={GOLD}>JOINT ACCOUNT</text>
          {Array.from({length: 18}).map((_, i) => { const c = i < 8 ? DAN : i < 16 ? CLA : '#c9a7ff'; const mix = pour; const x = -200 + (i % 6) * 80 + Math.sin(f / 15 + i) * 30 * mix, y = 60 - Math.floor(i / 6) * 70 + Math.cos(f / 17 + i) * 20 * mix;
            return <circle key={i} cx={x} cy={y} r={28} fill={i >= 16 && mix < 0.1 ? 'transparent' : mix > 0.85 ? '#b0a080' : c} stroke={INK} strokeWidth={4} opacity={i >= 16 ? mix : 1} />; })}</g>
        {pour > 0 && pour < 1 && [0, 1, 2].map((i) => { const q = (f / 20 + i / 3) % 1; return <Coin key={i} x={760 + q * 400} y={500 - Math.sin(q * Math.PI) * 160} r={22} />; })}
      </Svg>
      <Lower at={A(L, 'f05', 6)} out={A(L, 'f06', -4)} kicker="often separate" text="owned before · or inherited" color="#c9a7ff" x={110} y={150} />
      <Appear at={P(L, 'f06', 0.75)}><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>Mixed in? <span style={{color: T.red}}>Very hard to untangle.</span></div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- DIVIDE: $550k − $40k = $510k → $255k each
export const Divide: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cost = ramp(f, A(L, 'f08', 0), P(L, 'f08', 0.8)); const split = ramp(f, A(L, 'f09', 0), P(L, 'f09', 0.6), easeOut);
  const val = 550000 - 40000 * cost;
  const items = ['Two lawyers', 'Appraisal', 'Retirement specialist', 'Tax adviser', 'Counseling', 'Moving'];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,80" seed="dv" />
      <div style={{position: 'absolute', left: 960 - 330 - split * 380, top: 330, width: 660, textAlign: 'center', padding: '30px 0', borderRadius: 24, background: 'rgba(10,18,32,0.85)', border: `3px solid ${split > 0.5 ? DAN : GOLD}`}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>{split > 0.5 ? 'DANIEL' : 'THE REYES FAMILY'}</div>
        <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 96, color: T.text}}>${commas(split > 0.5 ? 255000 : val)}</div></div>
      <div style={{position: 'absolute', left: 960 - 330 + split * 380, top: 330, width: 660, textAlign: 'center', padding: '30px 0', borderRadius: 24, background: 'rgba(10,18,32,0.85)', border: `3px solid ${CLA}`, opacity: split}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>CLAIRE</div>
        <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 96, color: T.text}}>$255,000</div></div>
      {items.map((t, i) => { const at = P(L, 'f08', 0.2 + i * 0.1); const p = ramp(f, at, at + 40); if (f < at) return null;
        return <div key={t} style={{position: 'absolute', left: 860 + (i - 2.5) * 150 * (1 - p), top: 560 + p * 180, opacity: 1 - p, padding: '10px 18px', borderRadius: 10, background: 'rgba(255,93,93,0.2)', border: `2px solid ${T.red}`, fontFamily: F.head, fontWeight: 800, fontSize: 24, color: T.text, whiteSpace: 'nowrap'}}>{t}</div>; })}
      <Appear at={P(L, 'f08', 0.2)} out={A(L, 'f09', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 64, color: T.red}}>− $40,000</div></Appear>
      <Lower at={A(L, 'f07', 6)} out={A(L, 'f08', -4)} kicker="for this example" text="equal split · taxes & support aside" color={GOLD} x={110} y={150} />
      <Appear at={P(L, 'f08', 0.85)}><div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center', fontFamily: F.head, fontWeight: 700, fontSize: 26, color: T.muted}}>paid from cash and investments</div></Appear>
      <Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- HOUSE: Claire keeps the house; property moves between two balance sheets
export const HouseScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const sheets = ramp(f, A(L, 'f12', -6), A(L, 'f12', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,70" seed="hs" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - sheets}}>
        <Depth ks={[[0, 960, 560, 1.1], [d, 960, 540, 1.0]]} layers={[{depth: 0.2, node: <Sky top="#7fb2d9" bot="#e9f0e8" seed="hsk" clouds={3} />}, {depth: 1, node: <>
          <Svg><rect x={-200} y={850} width={2400} height={300} fill="#6a9a5a" /><SplitHouse x={960} y={860} s={1.6} lit={0.3} /></Svg>
          <Person x={1400} y={1000} s={0.38} look={CLAIRE} pose="hold" mouth="flat" flip seed={2} /><Person x={1540} y={1010} s={0.22} look={MIA} mouth="smile" seed={3} /><Person x={1640} y={1012} s={0.19} look={SAM} mouth="smile" seed={4} /></>}]} />
        <Appear at={A(L, 'f11', 0)}><div style={{position: 'absolute', left: 110, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: '#16202e'}}>Equity: $300,000<div style={{fontSize: 30, color: '#9a2a3a'}}>more than her whole share ($255,000)</div></div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: sheets}}>
        <Sheet x={140} y={170} w={760} title="Claire" sub="keeps the house" color={CLA} rows={[
          {label: 'House equity', value: '$300,000', at: A(L, 'f12', 20)}, {label: 'Cash-out to Daniel (refinance)', value: '−$50,000', at: P(L, 'f12', 0.7), neg: true}, {label: 'One car', value: '$5,000', at: P(L, 'f12', 0.55)}]}
          total={{label: 'TOTAL', value: '$255,000', at: A(L, 'f13', 4)}} />
        <Sheet x={1020} y={170} w={760} title="Daniel" sub="takes the rest" color={DAN} rows={[
          {label: 'Retirement accounts', value: '$180,000', at: P(L, 'f12', 0.15)}, {label: 'Investments left', value: '$20,000', at: P(L, 'f12', 0.3)}, {label: 'One car', value: '$5,000', at: P(L, 'f12', 0.55)}, {label: 'Cash from Claire', value: '$50,000', at: P(L, 'f12', 0.75), c: T.green}]}
          total={{label: 'TOTAL', value: '$255,000', at: A(L, 'f13', 4)}} />
        {f > P(L, 'f12', 0.7) && f < P(L, 'f12', 0.7) + 40 && <Svg><Coin x={900 + ramp(f, P(L, 'f12', 0.7), P(L, 'f12', 0.7) + 40) * 200} y={420} r={30} /></Svg>}
        <Appear at={A(L, 'f13', 10)}><div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>On paper: <span style={{color: GOLD}}>perfectly equal.</span></div></Appear>
        <Ill />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- UNEQUAL: three different dollars
export const Unequal: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const three = ramp(f, A(L, 'f17', -6), A(L, 'f17', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,50" seed="uq" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - three}}>
        <Statement text="Equal on paper isn't always equal in real life." at={A(L, 'f14', 0)} out={A(L, 'f15', -4)} y={400} size={64} w={1500} hi={['real', 'life.']} />
        <div style={{position: 'absolute', left: 0, width: 960, top: 0, height: 1080, opacity: io(f, A(L, 'f15', 0))}}>
          <Svg><SplitHouse x={480} y={720} s={1.2} lit={0.4} /><g transform="translate(480,800)"><rect x={-130} y={0} width={260} height={70} rx={12} fill="#2a1a20" stroke={T.red} strokeWidth={4} /><text y={46} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={32} fill={T.red}>cash ≈ $0</text></g></Svg>
          <div style={{position: 'absolute', left: 0, width: 960, top: 160, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: CLA}}>Claire: a house<div style={{fontSize: 26, color: T.muted}}>bigger mortgage · higher rate</div></div></div>
        <div style={{position: 'absolute', left: 960, width: 960, top: 0, height: 1080, opacity: io(f, A(L, 'f16', 0))}}>
          <Svg style={{left: -960}}><Apartment x={1440} y={760} s={0.9} lit={0.4} /><Coin x={1300} y={820} r={40} /><Coin x={1380} y={840} r={36} /></Svg>
          <div style={{position: 'absolute', left: 0, width: 960, top: 160, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: DAN}}>Daniel: cash, no home<div style={{fontSize: 26, color: T.muted}}>most of it in retirement accounts</div></div>
          <Appear at={P(L, 'f16', 0.6)}><div style={{position: 'absolute', left: 140, width: 680, top: 880, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.red}}>withdraw early → income tax + often a penalty</div></Appear></div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: three}}>
        {[['A dollar in a house', "can't spend it", CLA, '⌂'], ['A dollar in retirement', 'taxes + penalty', T.cyan, '%'], ['A dollar in the bank', 'ready to use', T.green, '$']].map(([t, s, c, ic], i) => { const k = pop(f, P(L, 'f17', i * 0.25) - 8, 14);
          return <div key={t} style={{position: 'absolute', left: 160 + i * 560, top: 260, width: 480, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(${Math.sin(f / 30 + i) * 2}deg)`}}>
            <div style={{margin: '0 auto', width: 300, height: 160, borderRadius: 16, background: '#8fc48a', border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 90, color: '#2e5a2c', boxShadow: `0 0 50px ${c}55`}}>{ic}</div>
            <div style={{marginTop: 30, fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text}}>{t}</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: c as string}}>{s}</div></div>; })}
        <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 52, color: GOLD, opacity: ramp(f, P(L, 'f17', 0.8), B(L, 'f17', 0))}}>Not the same dollar.</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- QDRO: moving retirement money
export const Qdro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const ok = ramp(f, A(L, 'f20', 0), P(L, 'f20', 0.45)); const bad = ramp(f, P(L, 'f20', 0.5), P(L, 'f20', 0.7)); const niche = ramp(f, A(L, 'f21', -4), A(L, 'f21', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,80" seed="qd" />
      <Svg o={1 - niche * 0.7}>
        <g transform="translate(360,560)"><rect x={-200} y={-150} width={400} height={300} rx={24} fill="#14223a" stroke={CLA} strokeWidth={6} /><text y={-90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CLA}>CLAIRE'S 401(k)</text><text y={10} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={34} fill={T.text}>part = Daniel's</text></g>
        <g transform="translate(1560,560)"><rect x={-200} y={-150} width={400} height={300} rx={24} fill="#14223a" stroke={DAN} strokeWidth={6} /><text y={-90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={DAN}>DANIEL'S IRA</text></g>
        <Doc x={960} y={520} w={300} h={380} title="QDRO" lines={7} stamp="APPROVED" stampC={T.green} stampO={ramp(f, P(L, 'f19', 0.4), P(L, 'f19', 0.55))} o={ramp(f, A(L, 'f19', 0), A(L, 'f19', 14))} />
        {ok > 0 && [0, 1, 2, 3].map((i) => { const q = (f / 36 + i / 4) % 1; return <Coin key={i} x={560 + q * 800} y={800 - Math.sin(q * Math.PI) * 80} r={22} o={ok * (1 - bad)} />; })}
        <g opacity={bad} transform="translate(960,860)"><rect x={-340} y={-50} width={680} height={100} rx={16} fill="rgba(255,93,93,0.2)" stroke={T.red} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>done wrong: tax bill / rejected</text></g>
      </Svg>
      <div style={{position: 'absolute', left: 110, top: 140, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text, opacity: io(f, A(L, 'f19', 20), A(L, 'f21', -6))}}>Qualified Domestic Relations Order</div>
      <Appear at={P(L, 'f20', 0.15)} out={P(L, 'f20', 0.5)}><div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.green}}>no 10% early-withdrawal penalty</div></Appear>
      <Statement text="A whole niche of professionals drafts nothing but these orders." at={A(L, 'f21', 2)} y={420} size={56} w={1500} hi={['niche']} />
      <Src at={A(L, 'f20', 0)} text="IRC §72(t)(2)(C); IRS & Dept. of Labor QDRO guidance" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ICEBERG: lawyer fees = the tip
export const IcebergScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const dive = ramp(f, A(L, 'g02', 0), P(L, 'g02', 0.8), easeOut);
  const under = ['New home', 'Second set of everything', 'Lost work hours', 'Health insurance', 'Lost discounts', 'Taxes', 'Repairs', 'Stress'];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#0c1830 0%,#0c1830 48%,#0a2a44 48%,#041020 100%)'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-dive * 300}px)`}}>
        <Svg><Water y={520} amp={8} o={0.8} /><Iceberg x={960} y={520} s={1.3} p={dive} /></Svg>
        <div style={{position: 'absolute', left: 0, right: 0, textAlign: 'center', top: 170, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#e8f4ff'}}>LAWYER FEES</div>
        {under.map((t, i) => <div key={t} style={{position: 'absolute', left: 560 + (i % 2) * 500, top: 620 + Math.floor(i / 2) * 90, opacity: ramp(f, P(L, 'g02', 0.2 + i * 0.07), P(L, 'g02', 0.3 + i * 0.07)), fontFamily: F.head, fontWeight: 800, fontSize: 32, color: '#cfeaff'}}>· {t}</div>)}
      </div>
      <Lower at={A(L, 'g01', 6)} out={A(L, 'g02', -4)} kicker="the costs everyone talks about" text="only the tip" color={T.cyan} x={110} y={150} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- MOVE: Daniel's new apartment, a second set of everything
export const Move: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const kids = ramp(f, A(L, 'g05', -6), A(L, 'g05', 8));
  const stuff: [string, number][] = [['Bed', 0.1], ['2 kids beds', 0.25], ['Table', 0.4], ['Plates', 0.52], ['Towels', 0.64], ['Shower curtain', 0.76]];
  const costs = ['Security deposit', 'First month', 'Moving costs'];
  return (
    <AbsoluteFill>
      <Room wall="#3a4052" wall2="#20242e" floor="#4a3a2a" fy={820} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - kids}}>
        <Svg>{[0, 1, 2].map((i) => <Box key={i} x={400 + i * 180} y={830} s={0.9} label="DANIEL" rot={(i - 1) * 3} o={ramp(f, 6 + i * 8, 20 + i * 8)} />)}
          {stuff.map(([t, p], i) => { const at = P(L, 'g04', p); const k = pop(f, at, 12); return f < at ? null : <g key={t} transform={`translate(${1000 + (i % 3) * 280},${500 + Math.floor(i / 3) * 220}) scale(${k})`}><rect x={-120} y={-60} width={240} height={100} rx={14} fill="#14223a" stroke={GOLD} strokeWidth={4} /><text y={6} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.text}>{t}</text><text y={34} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={20} fill={GOLD}>× again</text></g>; })}</Svg>
        <Person x={560} y={960} s={0.38} look={DANIEL} pose="hold" mouth="flat" seed={1} />
        {costs.map((t, i) => <Appear key={t} at={P(L, 'g03', 0.3 + i * 0.2)} out={A(L, 'g04', 0)}><Chip x={1050} y={200 + i * 80} text={t} color={T.red} size={32} /></Appear>)}
        <Lower at={A(L, 'g04', 0)} kicker="a second set of" text="everything they already own" color={GOLD} x={110} y={150} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: kids}}>
        {['Toothbrush', 'Winter coat', 'Phone charger'].map((t, i) => <div key={t} style={{position: 'absolute', left: 240 + i * 520, top: 300, width: 440, textAlign: 'center', opacity: pop(f, P(L, 'g05', 0.05 + i * 0.12), 12)}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: GOLD}}>×2</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text}}>{t}</div></div>)}
        <Svg><g transform={`translate(${700 + Math.sin(f / 10) * 300},${820})`} opacity={ramp(f, P(L, 'g05', 0.6), P(L, 'g05', 0.7))}><rect x={-80} y={-100} width={160} height={200} fill={PAPER} stroke={INK} strokeWidth={5} transform="rotate(-8)" /><text y={0} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#2a2a33">HOMEWORK</text></g></Svg>
        <Appear at={P(L, 'g05', 0.7)}><div style={{position: 'absolute', left: 1100, top: 780, fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.muted}}>…always at the other house</div></Appear>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- WORK: hidden costs; income drops (St. Louis Fed)
export const Work: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const bars = ramp(f, A(L, 'g08', -6), A(L, 'g08', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,70" seed="wk" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - bars}}>
        <Svg><Calendar x={240} y={300} cell={110} at={A(L, 'g07', 0)} day={(i) => ([1, 3, 8, 10, 12].includes(i) && f > P(L, 'g07', 0.1 + i * 0.03) ? '#ff7a6a' : '#2a3a54')} label={(i) => ([1, 3, 8, 10, 12].includes(i) && f > P(L, 'g07', 0.1 + i * 0.03) ? '−' : '')} /></Svg>
        <Stamp x={1400} y={520} at={P(L, 'g07', 0.75)} text="PROMOTION POSTPONED" color={T.red} size={48} />
        <Statement text="Costs that never show up on a receipt." at={A(L, 'g06', 0)} y={140} size={52} w={1600} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: bars}}>
        <div style={{position: 'absolute', left: 110, top: 150, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>OWN WORK INCOME AFTER DIVORCE (average)</div>
        {[['Men', 17, DAN], ['Women', 9, CLA]].map(([l, v, c], i) => { const p = ramp(f, P(L, 'g08', 0.4 + i * 0.2), P(L, 'g08', 0.55 + i * 0.2), easeOut);
          return <div key={l as string} style={{position: 'absolute', left: 560 + i * 520, top: 300, width: 300, textAlign: 'center'}}>
            <div style={{height: 400, position: 'relative'}}><div style={{position: 'absolute', bottom: 0, left: 60, width: 180, height: 400 - (v as number) * 16 * p, background: c as string, borderRadius: 10}} />
              <div style={{position: 'absolute', bottom: 400 - (v as number) * 16 * p, left: 60, width: 180, height: (v as number) * 16 * p, border: `3px dashed ${c}`, borderRadius: 10, boxSizing: 'border-box'}} /></div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.red, marginTop: 10}}>−{v}%</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.text}}>{l}</div></div>; })}
        <Src text="St. Louis Fed (2024), U.S. Census-linked data" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- INSURE: lost discounts, double bills, taxes, house costs
export const Insure: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bills = ['Health insurance', 'Car insurance', 'Phone plan', 'Streaming', 'Property tax', 'Repairs'];
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,60" seed="in" />
      <Statement text="Things couples lose without noticing." at={A(L, 'g09', 0)} out={A(L, 'g10', 20)} y={140} size={52} w={1600} />
      <Appear at={A(L, 'g10', 0)} out={A(L, 'g11', -4)}><div style={{position: 'absolute', left: 140, top: 300, width: 800}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>Claire was on Daniel's health plan</div>
        <div style={{marginTop: 30, display: 'inline-block', padding: '16px 28px', borderRadius: 14, background: '#14223a', border: `3px solid ${CLA}`, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: CLA}}>→ her own plan · may cost more</div></div></Appear>
      {bills.map((t, i) => { const at = i < 4 ? P(L, 'g11', 0.05 + i * 0.12) : P(L, 'g12b', 0.2 + (i - 4) * 0.2); const k = pop(f, at, 14); const two = f > at + 20 ? 1 : 0;
        return f < at ? null : <div key={t} style={{position: 'absolute', left: 1080 + (i % 2) * 380, top: 240 + Math.floor(i / 2) * 200, opacity: k}}>
          {[0, 1].map((j) => <div key={j} style={{position: 'absolute', left: j * 30 * two, top: j * 24 * two, width: 320, padding: '16px 20px', background: PAPER, borderRadius: 8, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', fontFamily: F.mono, color: '#2a2a33', opacity: j === 1 ? two : 1}}>
            <div style={{fontSize: 24, fontWeight: 700}}>{t}</div><div style={{fontSize: 18, color: '#9a2a3a'}}>{i < 4 ? 'family discount: GONE' : 'now Claire pays alone'}</div></div>)}</div>; })}
      <Appear at={A(L, 'g12', 0)} out={A(L, 'g12b', -2)}><div style={{position: 'absolute', left: 140, top: 760, fontFamily: F.head, fontWeight: 900, fontSize: 42, color: GOLD}}>Filing jointly ≠ filing separately</div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- EMOTION: hurt people make worse money decisions
export const Emotion: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const hot = ramp(f, A(L, 'g13', 0), A(L, 'g15', 0));
  const acts = ['Fight over principle, not value', 'Sell investments in a panic', 'Spend to feel better'];
  return (
    <AbsoluteFill>
      <DarkBg tint={`${60 + hot * 80},40,50`} seed="em" />
      <Svg><Brain x={560} y={520} s={1.6} hot={hot} glow={hot} /></Svg>
      {acts.map((t, i) => <Appear key={t} at={P(L, 'g14', 0.25 + i * 0.22)}><Chip x={1000} y={330 + i * 110} text={t} color={T.red} size={36} /></Appear>)}
      <Statement text="Anger can be the most expensive feeling in the room." at={A(L, 'g15', 2)} y={840} size={50} w={1700} hi={['expensive']} hiColor={T.red} />
      <Lower at={A(L, 'g13', 6)} out={A(L, 'g14', 0)} kicker="the emotional cost" text="becomes a financial cost" color="#ff8a7a" x={1000} y={200} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- KIDS: shared schedule; child support
export const Kids: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cal = ramp(f, A(L, 'h02', -4), A(L, 'h02', 8));
  const dayC = (i: number) => { const wk = i % 7; const w = Math.floor(i / 7); if (wk >= 5) return w === 0 ? DAN : CLA; if (wk === 2) return DAN; return CLA; };
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.06], [d, 960, 540, 1.0]]} layers={[{depth: 0.2, node: <DarkBg tint="40,60,80" seed="kd" />}, {depth: 1, node: <>
        <Svg o={1 - cal * 0.85}><SplitHouse x={480} y={820} s={1.1} lit={0.7} /><Apartment x={1440} y={820} s={0.85} lit={0.5} /></Svg>
        <Person x={960 + Math.sin(f / 50) * 300} y={900} s={0.24} look={MIA} pose="hold" mouth="smile" seed={3} o={1 - cal * 0.85} />
        <Person x={1040 + Math.sin(f / 50) * 300} y={905} s={0.2} look={SAM} mouth="grin" seed={4} o={1 - cal * 0.85} /></>}]} />
      <Statement text="The children." at={P(L, 'h01', 0.6)} out={A(L, 'h02', -6)} y={160} size={80} hi={['children.']} hiColor={GOLD} />
      <div style={{position: 'absolute', inset: 0, opacity: cal}}>
        <Svg><Calendar x={580} y={300} cell={110} at={A(L, 'h02', 0)} day={dayC} label={(i) => (dayC(i) === DAN ? 'D' : 'C')} /></Svg>
        <div style={{position: 'absolute', left: 580, top: 560, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.text}}><span style={{color: CLA}}>■ the house (Claire)</span> · <span style={{color: DAN}}>■ Daniel's apartment</span></div>
        <Appear at={A(L, 'h03', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>Daniel earns more → <span style={{color: GOLD}}>he pays child support</span></div></Appear>
      </div>
      <Ill text="Illustrative schedule · the Reyes family is fictional" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FORMULA: support isn't a punishment; state formulas
export const Formula: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const terms: [string, string][] = [["Parent A's income", DAN], ["Parent B's income", CLA], ['Number of children', GOLD], ['Time in each home', T.cyan]];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,70,60" seed="fm" />
      <Statement text="Child support isn't a punishment." at={A(L, 'h04', 0)} y={140} size={56} w={1600} hi={["isn't"]} hiColor={T.green} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
        {terms.map(([t, c], i) => <React.Fragment key={t}>{i > 0 && <span style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.muted, opacity: ramp(f, P(L, 'h05', 0.2 + i * 0.15), P(L, 'h05', 0.25 + i * 0.15))}}>+</span>}
          <div style={{padding: '20px 26px', borderRadius: 16, border: `3px solid ${c}`, background: 'rgba(8,12,22,0.8)', fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.text, opacity: pop(f, P(L, 'h05', 0.2 + i * 0.15), 12)}}>{t}</div></React.Fragment>)}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 460, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.green, opacity: ramp(f, P(L, 'h05', 0.85), B(L, 'h05', 0))}}>= support</div>
      {['Health insurance', 'Childcare', 'School costs'].map((t, i) => <Appear key={t} at={P(L, 'h06', 0.1 + i * 0.2)}><Chip x={560 + i * 330} y={680} text={'+ ' + t} color={T.cyan} size={30} /></Appear>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 850, textAlign: 'center', fontFamily: F.head, fontWeight: 700, fontSize: 26, color: T.muted, opacity: io(f, A(L, 'h05', 0))}}>every state has its own formula</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- REALITY: $30B due, 62% received, < half in full
export const Reality: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const got = ramp(f, A(L, 'h09', 0), P(L, 'h09', 0.8), easeOut); const full = ramp(f, A(L, 'h10', 0), P(L, 'h10', 0.8));
  return (
    <AbsoluteFill>
      <DarkBg tint="50,40,70" seed="rl" />
      <Statement text="Support on paper vs. support in real life." at={A(L, 'h07', 0)} out={A(L, 'h08', -4)} y={400} size={60} w={1500} />
      <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'h08', -4), A(L, 'h08', 8))}}>
        <div style={{position: 'absolute', left: 110, top: 150}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>CHILD SUPPORT DUE · 2017</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>$<Counter f0={A(L, 'h08', 10)} f1={P(L, 'h08', 0.8)} to={30} fmt={(v) => v.toFixed(0)} /> billion</div></div>
        <div style={{position: 'absolute', left: 110, top: 470, width: 1700, height: 110, borderRadius: 16, background: '#1c2638', overflow: 'hidden', border: `3px solid ${T.dim}`}}>
          <div style={{width: `${62.2 * got}%`, height: '100%', background: T.green, display: 'flex', alignItems: 'center', paddingLeft: 30, boxSizing: 'border-box', fontFamily: F.head, fontWeight: 900, fontSize: 48, color: '#10141e'}}>{got > 0.5 ? '62% received' : ''}</div></div>
        <Appear at={A(L, 'h10', 0)}><div style={{position: 'absolute', left: 110, top: 660, display: 'flex', alignItems: 'center', gap: 40}}>
          <Svg style={{position: 'relative', width: 400, height: 260}}>{Array.from({length: 20}).map((_, i) => <circle key={i} cx={30 + (i % 10) * 38} cy={60 + Math.floor(i / 10) * 70} r={15} fill={i < Math.round(9.18 * full) ? GOLD : '#334'} />)}</Svg>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text}}>Fewer than half <span style={{color: GOLD}}>got the full amount</span><div style={{fontSize: 26, color: T.muted}}>45.9% of parents owed support</div></div></div></Appear>
        <Src text="U.S. Census Bureau, Custodial Mothers and Fathers and Their Child Support: 2017 (P60-269)" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ALIMONY: spousal support, career step-back, 2018 tax change
export const Alimony: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tax = ramp(f, A(L, 'h14', -6), A(L, 'h14', 8)); const ladder = ramp(f, A(L, 'h12', 0), B(L, 'h12', 0));
  const pie = 1 - 0.22 * ramp(f, A(L, 'h15', 0), P(L, 'h15', 0.7));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,80" seed="al" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - tax}}>
        <Svg>{[0, 1].map((k) => <g key={k} transform={`translate(${560 + k * 800},900)`}>
          {Array.from({length: 7}).map((_, i) => <rect key={i} x={-120} y={-i * 90 - 20} width={240} height={14} fill="#8a7050" stroke={INK} strokeWidth={3} />)}
          <rect x={-130} y={-640} width={14} height={640} fill="#8a7050" stroke={INK} strokeWidth={3} /><rect x={116} y={-640} width={14} height={640} fill="#8a7050" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-60 - (k === 0 ? 2 + 4 * ladder : 3 - 2.4 * ladder) * 90} r={34} fill={k === 0 ? DAN : CLA} stroke={INK} strokeWidth={5} /></g>)}</Svg>
        <div style={{position: 'absolute', left: 340, top: 980 - 60, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.text}}>career kept climbing</div>
        <div style={{position: 'absolute', left: 1160, top: 920, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.text}}>stepped back for the family</div>
        <Lower at={A(L, 'h11', 6)} kicker="spousal support" text="often called alimony" color={GOLD} x={110} y={150} />
        <Appear at={A(L, 'h13', 0)}><div style={{position: 'absolute', left: 1100, top: 160, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, lineHeight: 1.5}}>a few years to retrain<br /><span style={{color: GOLD}}>…or much longer after a long marriage</span></div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: tax}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>Divorces finalized after 2018</div>
        <Card x={240} y={320} w={620} at={P(L, 'h14', 0.4)} title="Payer" kicker="federal tax" color={T.red}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.red}}>can no longer deduct it</div></Card>
        <Card x={1060} y={320} w={620} at={P(L, 'h14', 0.65)} title="Receiver" kicker="federal tax" color={T.green}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.green}}>no longer pays tax on it</div></Card>
        <Svg o={ramp(f, A(L, 'h15', -4), A(L, 'h15', 8))}><circle cx={960} cy={800} r={140} fill="#1c2638" /><path d={`M 960 800 L 960 660 A 140 140 0 ${pie > 0.5 ? 1 : 0} 1 ${960 + Math.sin(pie * 2 * Math.PI) * 140} ${800 - Math.cos(pie * 2 * Math.PI) * 140} Z`} fill={GOLD} /></Svg>
        <Appear at={P(L, 'h15', 0.5)}><div style={{position: 'absolute', left: 1140, top: 770, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted}}>less to go around after taxes</div></Appear>
        <Src text="Tax Cuts and Jobs Act §11051; IRS Publication 504" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GENDER: it depends how you measure it
export const Gender: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p1 = ramp(f, P(L, 'h17', 0.05), P(L, 'h17', 0.3), easeOut); const p2 = ramp(f, P(L, 'h17', 0.45), P(L, 'h17', 0.8), easeOut);
  const bar = (x: number, v: number, c: string, p: number, l: string) => <div style={{position: 'absolute', left: x, top: 300, width: 160, textAlign: 'center'}}>
    <div style={{height: 400, position: 'relative'}}><div style={{position: 'absolute', top: 0, left: 20, width: 120, height: 8 * v * p, background: c, borderRadius: '0 0 10px 10px'}} /></div>
    <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, color: c, marginTop: -390 + 8 * v * p + 10}}>{p > 0.3 ? `−${v}%` : ''}</div>
    <div style={{position: 'absolute', top: 470, left: -60, width: 280, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.text}}>{l}</div></div>;
  return (
    <AbsoluteFill>
      <DarkBg tint="50,50,70" seed="gd" />
      <Statement text="Men or women: who is hit harder?" at={A(L, 'h16', 0)} out={A(L, 'h17', -4)} y={400} size={60} w={1500} />
      <div style={{opacity: ramp(f, A(L, 'h17', -4), A(L, 'h17', 8))}}>
        <div style={{position: 'absolute', left: 200, top: 170, fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: T.muted}}>OWN WORK INCOME</div>
        {bar(220, 17, DAN, p1, 'Men')}{bar(420, 9, CLA, p1, 'Women')}
        <div style={{position: 'absolute', left: 1000, top: 170, fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: T.muted}}>FAMILY / HOUSEHOLD INCOME</div>
        {bar(1020, 25, DAN, p2, 'Men (≈ half the drop)')}{bar(1260, 48, CLA, p2, 'Women')}
        <div style={{position: 'absolute', left: 820, top: 260, width: 4, height: 560, background: T.dim}} />
      </div>
      <Statement text="Divorce makes almost everyone poorer. Just in different ways." at={A(L, 'h18', 0)} y={890} size={42} w={1700} hi={['different', 'ways.']} />
      <Src text="St. Louis Fed 2024; Univ. of Michigan PSC (women −46 to −50%, ≈ 2× men; men's bar approximate)" />
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {map: MapScene, separate: Separate, divide: Divide, house: HouseScene, unequal: Unequal, qdro: Qdro, iceberg: IcebergScene, move: Move, work: Work, insure: Insure, emotion: Emotion, kids: Kids, formula: Formula, reality: Reality, alimony: Alimony, gender: Gender};
