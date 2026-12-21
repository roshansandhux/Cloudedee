// doc10 ch14 (Final Paycheck) + ch15 (Economics of Dying) + ch16 (Final Scoreboard) + ending.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FinnSuit} from '../../doc/FinnSuit';
import {US, CA, DuoBg, Split, Room, Amount, PairBars, CoinStack, Home, RiverMap, ALEX_OLD, CHRIS_OLD, WIFE_A, WIFE_C, INK, sh, fmtMoney} from '../../doc/usca';
import {SP, A, P, Big, Src, SrcTop, Svg, Duel, Push, Sim} from './common';

const Bn = (L: SP['L'], id: string) => L[id]?.b ?? 0;

// ---------------------------------------------------------------- helpers
const GovCard: React.FC<{x: number; y: number; c: string; title: string; big: string; sub?: string; at: number; f: number; w?: number; rot?: number}> = ({x, y, c, title, big, sub, at, f, w = 640, rot = 0}) => {
  const o = ramp(f, at, at + 16, easeOutBack);
  return <g transform={`translate(${x},${y + (1 - o) * 40}) rotate(${rot})`} opacity={o}>
    <rect x={8} y={12} width={w} height={340} rx={24} fill="rgba(0,0,0,0.35)" />
    <rect x={0} y={0} width={w} height={340} rx={24} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
    <rect x={0} y={0} width={w} height={80} rx={24} fill={c} /><rect x={0} y={60} width={w} height={20} fill={c} />
    <text x={30} y={54} fontFamily={F.head} fontWeight={900} fontSize={32} fill="#fff" letterSpacing={2}>{title}</text>
    <text x={30} y={210} fontFamily={F.head} fontWeight={900} fontSize={90} fill="#1b1a22">{big}</text>
    {sub && <text x={30} y={286} fontFamily={F.body} fontWeight={700} fontSize={28} fill="#5a5f6a">{sub}</text>}
  </g>;
};
const Cake: React.FC<{x: number; y: number; s?: number; f: number; n?: string}> = ({x, y, s = 1, f, n = '65'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={230} ry={24} fill="rgba(0,0,0,0.35)" />
    <rect x={-200} y={-150} width={400} height={150} rx={20} fill="#f3e6d6" stroke={INK} strokeWidth={5} />
    <path d="M -200 -110 Q -150 -80 -100 -110 Q -50 -80 0 -110 Q 50 -80 100 -110 Q 150 -80 200 -110" fill="none" stroke="#e8504d" strokeWidth={10} />
    <rect x={-140} y={-250} width={280} height={100} rx={16} fill="#f8eee2" stroke={INK} strokeWidth={5} />
    <text y={-178} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={56} fill="#c8323a">{n}</text>
    {[-80, 0, 80].map((cx, i) => <g key={i}><rect x={cx - 7} y={-310} width={14} height={60} rx={4} fill={['#4f8fe8', '#e8c24a', '#e8504d'][i]} />
      <ellipse cx={cx + Math.sin(f / 5 + i) * 2} cy={-322} rx={9} ry={16} fill="#ffcf6a" style={{filter: 'drop-shadow(0 0 12px #ffb347)'}} /></g>)}
  </g>
);
const Flowers: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-60, -20, 20, 60, 0].map((fx, i) => <g key={i}><path d={`M 0 0 Q ${fx * 0.5} -60 ${fx} -130`} stroke="#3a6a3a" strokeWidth={6} fill="none" />
      <circle cx={fx} cy={-130 - (i === 4 ? 30 : 0)} r={26} fill={['#f4efe2', '#e8c24a', '#f4efe2', '#d98aa8', '#f4efe2'][i]} stroke={INK} strokeWidth={3} /></g>)}
    <path d="M -50 0 L 50 0 L 34 70 L -34 70 Z" fill="#5a6470" stroke={INK} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- CH14 retirement
const Party: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Room wall="#2a2f3e" floor="#1a1d26" light="rgba(255,214,140,0.2)" win={false} />
      <Svg>
        {Array.from({length: 14}).map((_, i) => <circle key={i} cx={80 + i * 140} cy={140 + Math.sin(i) * 14} r={10} fill={['#f2b84b', '#4f8fe8', '#e8504d'][i % 3]} opacity={0.5 + 0.4 * Math.sin(f / 9 + i)} />)}
        <rect x={660} y={600} width={600} height={24} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
        <Cake x={960} y={600} s={0.9} f={f} />
      </Svg>
      <Person x={480} y={880} s={0.44} look={ALEX_OLD} pose="wave" seed={1} />
      <Person x={1440} y={880} s={0.44} look={CHRIS_OLD} pose="wave" seed={2} flip />
      <Big at={A(L, 'o01', 2)} y={170} text="AGE 65" size={100} sub="no more paycheck from an employer" />
    </AbsoluteFill>
  );
};

const Ss: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w67 = ramp(f, P(L, 'o02', 0.5), P(L, 'o02', 0.65), easeOut); const avg = ramp(f, P(L, 'o02', 0.75), P(L, 'o02', 0.9), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="ss" split={0.6} />
      <Svg>
        <GovCard x={180} y={260} c={US} title="SOCIAL SECURITY · ALEX AT 65" big="$2,870" sub="per month · strong earnings record" at={P(L, 'o02', 0.1)} f={f} />
        <g transform="translate(1000,780)">
          <rect x={0} y={-310} width={180} height={310} rx={10} fill={US} stroke={INK} strokeWidth={4} /><text x={90} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>AT 65</text>
          <rect x={230} y={-370 * w67} width={180} height={370 * w67} rx={10} fill="#8fb8f0" stroke={INK} strokeWidth={4} /><text x={320} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted} opacity={w67}>AT 67 · MORE</text>
          <rect x={460} y={-224 * avg} width={180} height={224 * avg} rx={10} fill="#5a6470" stroke={INK} strokeWidth={4} /><text x={550} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted} opacity={avg}>AVERAGE</text>
          <text x={550} y={-240 * avg - 20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text} opacity={avg}>$2,070</text>
        </g>
      </Svg>
      <Src text="SSA Quick Calculator (2026) · SSA Monthly Statistical Snapshot, Nov 2026" />
    </AbsoluteFill>
  );
};

const Medicare: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const add = ramp(f, P(L, 'o03', 0.7), P(L, 'o03', 0.85), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="md" split={0.6} />
      <Svg>
        <GovCard x={180} y={260} c="#2f5fa8" title="MEDICARE · PART B" big="$202.90" sub="standard premium · per month · 2026" at={P(L, 'o03', 0.25)} f={f} />
        {['Part D · drugs', 'Medigap · gaps'].map((t, i) => <g key={i} transform={`translate(${1000 + i * 40},${330 + i * 190}) scale(${add})`} opacity={add}>
          <rect x={0} y={0} width={620} height={150} rx={20} fill="#0e1626" stroke="#9cc4ff" strokeWidth={4} />
          <text x={40} y={92} fontFamily={F.head} fontWeight={900} fontSize={46} fill={T.text}>+ {t}</text></g>)}
      </Svg>
      <Statement text="It isn't free either." at={P(L, 'o03', 0.15)} y={130} size={56} hi={['free']} />
      <Src text="CMS – 2026 Medicare Parts A & B premiums" />
    </AbsoluteFill>
  );
};

const Cpp: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'o04', 0.55), P(L, 'o04', 0.9), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="cp2" split={0.6} />
      <Svg>
        <GovCard x={1100} y={260} c={CA} title="CANADA PENSION PLAN" big="≈ CA$1,500" sub="maximum per month · today" at={P(L, 'o04', 0.15)} f={f} />
        <g transform="translate(300,820)">
          <rect x={0} y={-300} width={200} height={300} rx={10} fill="#c98a88" stroke={INK} strokeWidth={4} /><text x={100} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>TODAY</text>
          <rect x={260} y={-300 - 128 * g} width={200} height={300 + 128 * g} rx={10} fill={CA} stroke={INK} strokeWidth={4} opacity={0.4 + 0.6 * g} /><text x={360} y={40} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>FULLY EXPANDED</text>
          <text x={360} y={-450 - 128 * g + 130} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text} opacity={g}>≈ CA$2,140</text>
        </g>
      </Svg>
      <Src text="Government of Canada – CPP amounts 2026 & CPP enhancement (today's dollars)" />
    </AbsoluteFill>
  );
};

const Oas: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const gis = ramp(f, P(L, 'o05', 0.65), P(L, 'o05', 0.8), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="oa" split={0.6} />
      <Svg>
        <GovCard x={200} y={260} c="#a8343a" title="OLD AGE SECURITY" big="≈ CA$740" sub="per month · if you lived in Canada long enough" at={P(L, 'o05', 0.1)} f={f} w={780} />
        <g transform={`translate(1320,700) scale(${gis})`} opacity={gis}><rect x={-280} y={-100} width={560} height={200} rx={24} fill="#0e1626" stroke="#45d98a" strokeWidth={4} />
          <text y={-14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#45d98a">+ supplement (GIS)</text>
          <text y={42} textAnchor="middle" fontFamily={F.body} fontWeight={700} fontSize={28} fill={T.muted}>for low-income seniors</text></g>
      </Svg>
      <Src text="Government of Canada – OAS payment amounts, Oct–Dec 2026" />
    </AbsoluteFill>
  );
};

const Pensions: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const conv = ramp(f, P(L, 'o06', 0.75), P(L, 'o06', 0.88));
  return (
    <Duel d={d} seed="pn"
      l={{art: <CoinStack x={480} y={720} n={12} r={60} />, amt: 2870, at: A(L, 'o06', 4), label: 'Social Security · per month', y: 280, size: 110}}
      r={{art: <CoinStack x={480} y={720} n={conv > 0 ? 8.5 : 12} r={60} />, amt: conv > 0 ? 2000 : 2880, from: conv > 0 ? 2880 : 0, at: conv > 0 ? P(L, 'o06', 0.75) : P(L, 'o06', 0.2), label: conv > 0 ? 'in U.S. dollars' : 'CPP + OAS · per month', y: 280, size: 110, cur: conv > 0 ? 'US' : 'CA'}}>
      <Statement text="Almost exactly the same number…" at={P(L, 'o06', 0.45)} out={P(L, 'o06', 0.75)} y={900} size={46} />
    </Duel>
  );
};

const Oasclaw: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const bar = ramp(f, P(L, 'o06b', 0.6), P(L, 'o06b', 0.85), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="oc" split={0.6} />
      <Svg>
        <g transform="translate(360,300)">
          <text x={0} y={-30} fontFamily={F.head} fontWeight={800} fontSize={26} letterSpacing={5} fill={T.muted}>RETIREMENT INCOME · CA$ PER YEAR</text>
          <rect x={0} y={0} width={1200} height={120} rx={16} fill="rgba(255,255,255,0.06)" />
          <rect x={0} y={0} width={1200 * 0.7 * bar} height={120} rx={16} fill={CA} />
          <text x={30} y={78} fontFamily={F.head} fontWeight={900} fontSize={40} fill="#fff" opacity={bar}>CHRIS</text>
          <line x1={1200 * 95 / 130} y1={-60} x2={1200 * 95 / 130} y2={220} stroke="#ff5a50" strokeWidth={6} strokeDasharray="14 10" opacity={ramp(f, P(L, 'o06b', 0.25), P(L, 'o06b', 0.4))} />
          <text x={1200 * 95 / 130 + 20} y={200} fontFamily={F.head} fontWeight={900} fontSize={36} fill="#ff8a80" opacity={ramp(f, P(L, 'o06b', 0.25), P(L, 'o06b', 0.4))}>≈ CA$95,000 · clawback starts</text>
        </g>
      </Svg>
      <Stamp x={760} y={700} at={P(L, 'o06b', 0.85)} text="STAYS BELOW THE LINE" color="#45d98a" size={52} rot={-4} />
      <Src text="CRA – OAS recovery tax threshold (2026 income ≈ CA$95,300)" />
    </AbsoluteFill>
  );
};

const Rmd: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, A(L, 'o06c'), Bn(L, 'o06c'), (x) => x);
  const X0 = 300, X1 = 1620; const ax = (a: number) => X0 + (X1 - X0) * (a - 65) / 15;
  return (
    <AbsoluteFill>
      <DuoBg seed="rm" />
      <Svg>
        <line x1={X0} y1={560} x2={X0 + (X1 - X0) * p} y2={560} stroke="rgba(238,242,247,0.5)" strokeWidth={6} />
        {[65, 70, 75, 80].map((a) => <text key={a} x={ax(a)} y={610} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>{a}</text>)}
        {[[73, US, 'ALEX · minimum withdrawals start', -1, P(L, 'o06c', 0.25)], [71, CA, 'CHRIS · RRSP → RRIF by end of year', 1, P(L, 'o06c', 0.55)]].map(([a, c, t, side, at], i) => {
          const o = ramp(f, at as number, (at as number) + 14, easeOutBack);
          return <g key={i} opacity={o}><circle cx={ax(a as number)} cy={560} r={22 * o} fill={c as string} stroke={INK} strokeWidth={4} />
            <line x1={ax(a as number)} y1={560} x2={ax(a as number)} y2={560 + (side as number) * 140} stroke={c as string} strokeWidth={4} />
            <text x={ax(a as number)} y={560 + (side as number) * 170 + ((side as number) > 0 ? 24 : 0)} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>{t as string}</text>
            <text x={ax(a as number)} y={560 + (side as number) * 230 + ((side as number) > 0 ? 24 : 0)} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={c as string}>AGE {a as number}</text></g>; })}
      </Svg>
      <Statement text="No account stays untouched forever." at={A(L, 'o06c', 2)} y={120} size={52} />
      <Src text="IRS – RMDs (SECURE 2.0: age 73) · CRA – RRSP maturity / RRIF minimums" />
    </AbsoluteFill>
  );
};

const Odb: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <Duel d={d} seed="od"
      l={{art: <GovCard x={180} y={300} c={US} title="MEDICARE PART D" big="premium" sub="+ copays · plan by plan" at={P(L, 'o06d', 0.7)} f={f} w={600} />}}
      r={{art: <GovCard x={180} y={300} c={CA} title="ONTARIO DRUG BENEFIT" big="CA$100" sub="yearly deductible · ≈ CA$6 per Rx" at={P(L, 'o06d', 0.15)} f={f} w={600} />}}>
      <Src text="Ontario Ministry of Health – ODB co-payments · Medicare.gov Part D" />
    </Duel>
  );
};

const Drawdown: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const calm = ramp(f, A(L, 'o08'), P(L, 'o08', 0.4), easeOut);
  return (
    <AbsoluteFill style={{background: '#0b1322'}}>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(255,170,90,${0.35 * calm}) 0%, rgba(160,80,120,${0.25 * calm}) 45%, transparent 75%)`}} />
      <DuoBg seed="dd" k={1 - calm} />
      <Svg>
        <circle cx={960} cy={700} r={140 * calm} fill="#ffcf8a" opacity={0.7 * calm} />
        <rect x={0} y={700} width={1920} height={380} fill="#0d1420" opacity={calm} />
      </Svg>
      <div style={{opacity: 1 - calm}}>
        <Big at={A(L, 'o07', 2)} y={140} text="THE 4% RULE OF THUMB" size={70} />
        <Amount x={560} y={380} at={P(L, 'o07', 0.45)} to={57000} size={110} label="Alex · per year" />
        <Amount x={1360} y={380} at={P(L, 'o07', 0.75)} to={54000} cur="CA" size={110} label="Chris · per year" />
      </div>
      <Statement text="Houses paid off. Kids gone. Rich in time." at={P(L, 'o08', 0.2)} y={300} size={66} hi={['time.']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH15 dying
const Eighty: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fade = ramp(f, P(L, 'p01', 0.3), P(L, 'p01', 0.6), easeOut);
  return (
    <AbsoluteFill style={{background: '#06080e'}}>
      <Svg>
        {Array.from({length: 60}).map((_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 700} r={1.5 + (i % 3)} fill="#fff" opacity={0.2 + 0.3 * Math.sin(f / 30 + i)} />)}
        {[560, 1360].map((x, i) => <g key={i} transform={`translate(${x},620)`}>
          <ellipse cx={0} cy={60} rx={140} ry={30} fill="#ffcf6a" opacity={0.08 + 0.04 * Math.sin(f / 6 + i)} />
          <rect x={-14} y={-60} width={28} height={110} rx={6} fill="#f3ead8" />
          <ellipse cx={Math.sin(f / 7 + i) * 2} cy={-80} rx={12} ry={24} fill="#ffcf6a" style={{filter: 'drop-shadow(0 0 22px #ffb347)'}} /></g>)}
      </Svg>
      <div style={{position: 'absolute', left: 0, width: 960, top: 760, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 36, color: '#9cc4ff', opacity: fade}}>ALEX · 80</div>
      <div style={{position: 'absolute', left: 960, width: 960, top: 760, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 36, color: '#ffb3ae', opacity: fade}}>CHRIS · 80</div>
      <Statement text="Their financial stories aren't finished." at={P(L, 'p01', 0.7)} y={180} size={56} hi={['finished.']} />
    </AbsoluteFill>
  );
};

const Funeral: React.FC<SP> = ({d, L}) => (
  <Duel d={d} seed="fn"
    l={{art: <Flowers x={480} y={480} s={1.3} />, amt: 8300, at: P(L, 'p02', 0.35), label: 'median funeral · viewing + burial', sub: 'not counting the plot', y: 600}}
    r={{art: <Flowers x={480} y={480} s={1.3} />, amt: 8300, at: P(L, 'p02', 0.75), label: 'typical funeral', sub: 'a similar amount', y: 600}}>
    <Src text="NFDA 2023 General Price List study · Canadian funeral cost surveys" />
  </Duel>
);

const Usestate: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t2 = ramp(f, A(L, 'p04'), P(L, 'p04', 0.2)); const t3 = ramp(f, A(L, 'p05'), P(L, 'p05', 0.2));
  const items: [string, string, string, number][] = [['HOUSE', 'paid off', '#d9d2c4', P(L, 'p03', 0.2)], ['401(k)', '≈ $1,000,000', '#4f8fe8', P(L, 'p03', 0.45)], ['ROTH IRA', '≈ $350,000', '#45d98a', P(L, 'p03', 0.75)]];
  const fate = ['inherited at today\'s value', 'income tax as withdrawn · within 10 years', 'tax-free'];
  return (
    <AbsoluteFill>
      <DuoBg seed="ue" split={0.6} />
      <Svg>
        {items.map(([t, v, c, at], i) => { const o = ramp(f, at, at + 14, easeOutBack);
          return <g key={i} transform={`translate(${260 + i * 480},${t2 > 0 && t3 <= 0 ? 520 : 360})`} opacity={o * (t2 > 0 && t3 <= 0 ? 0.35 : 1)}>
            <rect x={0} y={0} width={420} height={220} rx={22} fill="#0e1626" stroke={c} strokeWidth={5} />
            <text x={30} y={80} fontFamily={F.head} fontWeight={900} fontSize={46} fill={c}>{t}</text>
            <text x={30} y={160} fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>{v}</text>
            <text x={210} y={290} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={i === 1 ? '#ff8a80' : '#45d98a'} opacity={t3}>{fate[i]}</text></g>; })}
      </Svg>
      {t2 > 0 && t3 <= 0 && <>
        <Big at={A(L, 'p04', 4)} y={140} text="ESTATE TAX: $0" size={100} color="#45d98a" sub="federal only above $15 million per person · Michigan: none" />
        <Statement text="Alex's estate: far below $15,000,000" at={P(L, 'p04', 0.35)} y={420} size={44} hi={['below']} />
        <Stamp x={960} y={880} at={P(L, 'p04', 0.68)} text="NOTHING TAKEN AT DEATH" color="#45d98a" size={56} rot={-4} />
      </>}
      {t2 <= 0 && <Statement text="Alex's estate" at={A(L, 'p03', 2)} y={140} size={60} hi={['estate']} hiColor="#9cc4ff" />}
      {t3 > 0 && <Statement text="What his children inherit" at={A(L, 'p05', 2)} y={140} size={60} />}
      <Src text="IRS – estate tax exclusion 2026 ($15M) · Michigan Treasury · IRS Pub 590-B (10-year rule)" />
    </AbsoluteFill>
  );
};

const Caestate: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const sold = ramp(f, P(L, 'p06', 0.6), P(L, 'p06', 0.75), easeOutBack); const p7 = ramp(f, A(L, 'p07'), P(L, 'p07', 0.2)); const half = ramp(f, P(L, 'p08', 0.4), P(L, 'p08', 0.7), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="ce" split={0.6} />
      {p7 <= 0 && <>
        <Svg><Home x={960} y={760} s={1.3} roof="#a8343a" lit={0.5} /></Svg>
        <Statement text="No inheritance tax at all. But…" at={A(L, 'p06', 2)} y={140} size={56} hi={['But…']} />
        <Stamp x={960} y={480} at={P(L, 'p06', 0.6)} text="DEEMED SOLD · LAST DAY" color="#ff5a50" size={64} rot={-6} />
      </>}
      {p7 > 0 && <>
        <Svg>
          {[['HOUSE', 'principal residence · exempt', '#45d98a'], ['TFSA', 'passes tax-free', '#45d98a'], ['RRIF ≈ CA$950,000', 'added to final-year income', '#ff8a80']].map(([t, s, c], i) => {
            const o = ramp(f, P(L, 'p07', 0.1 + i * 0.25), P(L, 'p07', 0.1 + i * 0.25) + 12, easeOutBack);
            return <g key={i} transform={`translate(220,${220 + i * 150})`} opacity={o}><rect x={0} y={0} width={820} height={120} rx={18} fill="#0e1626" stroke={c} strokeWidth={4} />
              <text x={30} y={56} fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>{t}</text><text x={30} y={96} fontFamily={F.body} fontWeight={700} fontSize={26} fill={c}>{s}</text></g>; })}
          <g transform="translate(1440,760)" opacity={ramp(f, A(L, 'p08'), A(L, 'p08', 14))}>
            <circle r={200} fill="#2a3446" stroke={INK} strokeWidth={5} />
            <path d={`M 0 0 L 0 -200 A 200 200 0 ${half > 0.99 ? 1 : 0} 1 ${Math.sin(Math.PI * half) * 200} ${-Math.cos(Math.PI * half) * 200} Z`} fill="#ff5a50" stroke={INK} strokeWidth={4} />
          </g>
        </Svg>
        <Amount x={1440} y={260} at={P(L, 'p08', 0.6)} to={475000} cur="CA" size={90} label="tax on the final return" color="#ff8a80" />
      </>}
      <Src text="CRA – deemed disposition at death, RRSP/RRIF income at death, principal residence exemption" />
    </AbsoluteFill>
  );
};

const Probate: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DuoBg seed="pb" split={0.6} />
      <Svg>
        <g transform="translate(300,300) rotate(-2)">
          <rect x={0} y={0} width={640} height={460} rx={10} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <text x={30} y={70} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#1b1a22">ESTATE ADMINISTRATION TAX</text>
          <text x={30} y={150} fontFamily={F.body} fontWeight={700} fontSize={30} fill="#5a5f6a">first CA$50,000</text><text x={610} y={150} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={36} fill="#1a8a4a">0%</text>
          <text x={30} y={230} fontFamily={F.body} fontWeight={700} fontSize={30} fill="#5a5f6a">above CA$50,000</text><text x={610} y={230} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={36} fill="#c8323a">1.5%</text>
          <line x1={30} y1={280} x2={610} y2={280} stroke={INK} strokeWidth={3} />
          <text x={30} y={360} fontFamily={F.head} fontWeight={900} fontSize={32} fill="#2a2e36">on the house</text>
        </g>
      </Svg>
      <Amount x={1420} y={420} at={P(L, 'p09', 0.6)} to={11000} cur="CA" size={120} label="≈ estate administration tax" color="#ffb3ae" />
      <Src text="Ontario Ministry of Finance – Estate Administration Tax" />
    </AbsoluteFill>
  );
};

const Final: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const drip = ramp(f, A(L, 'p10'), P(L, 'p10', 0.5), (x) => x); const once = ramp(f, P(L, 'p10', 0.55), P(L, 'p10', 0.7), easeOutBack);
  return (
    <Duel d={d} seed="fi2"
      l={{art: <g>{Array.from({length: 10}).map((_, i) => <circle key={i} cx={200 + i * 62} cy={520 + 60 * Math.sin(i)} r={22} fill="#e8c24a" stroke={INK} strokeWidth={3} opacity={drip * 10 > i ? 1 : 0.12} />)}</g>, text: 'Tax paid slowly · over years', textAt: P(L, 'p10', 0.2), y: 560, textColor: '#9cc4ff'}}
      r={{art: <g transform={`translate(480,520) scale(${once})`} opacity={once}><rect x={-160} y={-120} width={320} height={240} rx={20} fill="#e8c24a" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill="#3a2c08">AT ONCE</text></g>, text: 'Most of it on the last tax return', textAt: P(L, 'p10', 0.65), y: 560, textColor: '#ffb3ae'}} />
  );
};

// ---------------------------------------------------------------- CH16 scoreboard
type Row = {k: string; id: string; a: number; b: number; note?: string; tip?: string};
const ROWS: Row[] = [
  {k: 'Lifetime earnings', id: 'q02', a: 4500000, b: 3000000, tip: 'Alex earned about 50% more'},
  {k: 'Income & payroll taxes', id: 'q03', a: 1150000, b: 780000, tip: 'Same share: ≈ 25% of their pay'},
  {k: 'Health premiums + deductibles', id: 'q04', a: 300000, b: 0, note: 'in taxes', tip: 'Chris: no separate premium bills'},
  {k: 'House · whole purchase', id: 'q05', a: 643000, b: 875000, tip: 'Chris paid ≈ $232,000 more'},
  {k: 'Net worth at 65', id: 'q06', a: 1720000, b: 1490000, tip: 'Alex ahead by ≈ $230,000'},
  {k: 'Children inherit · after tax', id: 'q07', a: 1470000, b: 1150000, tip: '≈ $300,000 more for Alex\'s kids'},
];
const Board: React.FC<{L: SP['L']; upto: number; bars?: boolean}> = ({L, upto, bars = true}) => {
  const f = useCurrentFrame();
  const cur = ROWS[upto];
  const p = cur ? ramp(f, P(L, cur.id, 0.3), P(L, cur.id, 0.7), easeOut) : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 260, top: 130, width: 1400, borderRadius: 26, background: 'rgba(10,16,28,0.82)', border: '1px solid rgba(255,255,255,0.16)', padding: '22px 36px', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
        <div style={{display: 'flex', fontFamily: F.head, fontWeight: 900, fontSize: 26, letterSpacing: 6, color: T.muted, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.15)'}}>
          <div style={{flex: 1}}>FINAL SCOREBOARD · U.S. $</div><div style={{width: 260, textAlign: 'right', color: '#9cc4ff'}}>ALEX</div><div style={{width: 260, textAlign: 'right', color: '#ffb3ae'}}>CHRIS</div></div>
        {ROWS.map((r, i) => { const o = i <= upto ? ramp(f, A(L, r.id), A(L, r.id, 14)) : 0; const hot = i === upto;
          const winA = r.k.startsWith('House') || r.k.startsWith('Income') || r.k.startsWith('Health') ? r.a < r.b : r.a > r.b;
          return <div key={i} style={{display: 'flex', alignItems: 'center', height: 70, opacity: 0.15 + 0.85 * o, background: hot ? 'rgba(232,194,74,0.08)' : undefined, borderRadius: 12, padding: '0 10px', fontFamily: F.head}}>
            <div style={{flex: 1, fontWeight: 800, fontSize: 32, color: hot ? T.gold : T.text}}>{r.k}</div>
            <div style={{width: 260, textAlign: 'right', fontWeight: 900, fontSize: 40, color: winA ? '#cfe2ff' : '#8a95a6'}}>{fmtMoney(r.a)}</div>
            <div style={{width: 260, textAlign: 'right', fontWeight: 900, fontSize: 40, color: !winA ? '#ffd6d3' : '#8a95a6'}}>{r.note ?? fmtMoney(r.b)}</div></div>; })}
      </div>
      {bars && cur && cur.b === 0 && <Stamp x={1300} y={880} at={P(L, cur.id, 0.35)} text="PAID THROUGH TAXES" color="#ffb3ae" size={52} rot={-4} />}
      {bars && cur?.tip && <Statement text={cur.tip} at={P(L, cur.id, 0.5)} y={740} size={42} />}
      {bars && cur && cur.b > 0 && <Svg><PairBars x={420} y={840} w={900} a={cur.a} b={cur.b} max={Math.max(cur.a, cur.b) * 1.1} p={p} la={fmtMoney(cur.a)} lb={fmtMoney(cur.b)} h={60} /></Svg>}
    </>
  );
};
const mkBoard = (upto: number, extra?: (L: SP['L'], f: number) => React.ReactNode): React.FC<SP> => ({L}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill><DuoBg seed={'bd' + upto} /><Board L={L} upto={upto} />{extra?.(L, f)}</AbsoluteFill>;
};
const BoardIntro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, P(L, 'q01', 0.5), P(L, 'q01', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="bi" />
      <div style={{opacity: t}}><Board L={L} upto={-1} bars={false} /></div>
      <Statement text="How much wealth did each of them actually build?" at={A(L, 'q01', 2)} out={P(L, 'q01', 0.5)} y={420} size={60} hi={['actually']} />
    </AbsoluteFill>
  );
};
const Heirs: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const gap = ramp(f, A(L, 'q07b'), P(L, 'q07b', 0.3), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="hr" />
      <div style={{opacity: 1 - 0.88 * gap}}><Board L={L} upto={5} bars={gap <= 0} /></div>
      <Stamp x={960} y={740} at={P(L, 'q07', 0.18)} out={P(L, 'q07', 0.45)} text="AFTER ALL TAXES" color={T.gold} size={52} rot={-4} />
      {gap > 0 && <Big at={A(L, 'q07b')} y={420} text="≈ $300,000" size={150} color={US} sub="more for Alex's children" />}
    </AbsoluteFill>
  );
};

const Verdict: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const q9 = ramp(f, A(L, 'q09'), A(L, 'q09', 14)); const q10 = ramp(f, A(L, 'q10'), A(L, 'q10', 14));
  const moments = ['Born', 'Babies', 'Heart attack', 'Lost job'];
  return (
    <AbsoluteFill>
      <DuoBg seed="vd" />
      {q9 <= 0 && <><Stamp x={960} y={420} at={P(L, 'q08', 0.1)} text="IN PURE DOLLARS: ALEX" color={US} size={80} rot={-4} />
        <Statement text="Higher pay × stronger currency × 40 years of compounding" at={P(L, 'q08', 0.45)} y={640} size={44} /></>}
      {q9 > 0 && q10 <= 0 && <Svg>{moments.map((m, i) => { const o = ramp(f, P(L, 'q09', 0.3 + i * 0.15), P(L, 'q09', 0.3 + i * 0.15) + 12, easeOutBack);
        return <g key={i} transform={`translate(${330 + i * 420},560) scale(${o})`} opacity={o}><circle r={140} fill="#0e1626" stroke={CA} strokeWidth={6} />
          <text y={10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.text}>{m}</text><text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill="#ffb3ae">cost Chris less</text></g>; })}</Svg>}
      {q9 > 0 && q10 <= 0 && <Statement text="But that's not the whole story." at={A(L, 'q09', 2)} y={170} size={56} hi={['whole']} />}
      {q10 > 0 && <Svg>
        <g transform="translate(560,0)"><rect x={-160} y={380} width={320} height={30} rx={8} fill={US} stroke={INK} strokeWidth={4} /><rect x={-10} y={410} width={20} height={600} fill="#2a3446" />
          <CoinStack x={0} y={378} n={14} r={50} /><text y={340 - 14 * 16} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#9cc4ff">MORE MONEY</text></g>
        <g transform="translate(1360,0)"><rect x={-160} y={560} width={320} height={30} rx={8} fill={CA} stroke={INK} strokeWidth={4} /><rect x={-10} y={590} width={20} height={420} fill="#2a3446" />
          <CoinStack x={0} y={558} n={9} r={50} />
          <path d="M -300 900 Q 0 980 300 900" fill="none" stroke="#45d98a" strokeWidth={6} />{Array.from({length: 7}).map((_, i) => <line key={i} x1={-300 + i * 100} y1={900 + 50 * Math.sin(Math.PI * i / 6)} x2={-250 + i * 80} y2={940} stroke="#45d98a" strokeWidth={3} opacity={0.6} />)}
          <text y={1000} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#45d98a">STRONGER NET</text></g>
      </Svg>}
      {q10 > 0 && <Statement text="Alex carried more risk, and was paid for carrying it." at={P(L, 'q10', 0.55)} y={110} size={50} hi={['risk,']} />}
    </AbsoluteFill>
  );
};

const Caveat: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cards = ['A nurse in Toronto', 'A teacher in Detroit', 'A family without insurance', 'A different exchange rate'];
  return (
    <AbsoluteFill>
      <DuoBg seed="cv" />
      <Svg>{cards.map((t, i) => { const o = ramp(f, P(L, 'q11', 0.45 + i * 0.1), P(L, 'q11', 0.45 + i * 0.1) + 12, easeOutBack);
        return <g key={i} transform={`translate(${200 + (i % 2) * 800},${380 + Math.floor(i / 2) * 230}) rotate(${(i % 2 ? 1 : -1) * 2})`} opacity={o}>
          <rect x={0} y={0} width={720} height={180} rx={22} fill="#0e1626" stroke={T.gold} strokeWidth={4} />
          <text x={40} y={108} fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>{t}</text></g>; })}</Svg>
      <Statement text="One simulation. Today's rules." at={A(L, 'q11', 2)} y={170} size={60} hi={['One']} />
      <Sim y={260} />
    </AbsoluteFill>
  );
};

const End: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const q13 = ramp(f, A(L, 'q13'), A(L, 'q13', 20)); const q14 = ramp(f, A(L, 'q14'), A(L, 'q14', 20));
  const out = ramp(f, Bn(L, 'q14') + 6, Bn(L, 'q14') + 26); const btn = ramp(f, Bn(L, 'q14') + 30, Bn(L, 'q14') + 44);
  return (
    <AbsoluteFill style={{background: '#05080f'}}>
      <div style={{opacity: 1 - out}}>
        <Push d={d} z={[1.12, 1]}><RiverMap p={1} pins={1} label={0.6 * (1 - q14)} night={1} /></Push>
        <Statement text="The same life, on opposite sides of a river." at={A(L, 'q12', 2)} out={A(L, 'q13')} y={820} size={54} hi={['river.']} />
        <Statement text="The border decided what their work was worth, and who would catch them if they fell." at={P(L, 'q13', 0.2)} out={A(L, 'q14')} y={820} size={46} w={1500} hi={['worth,', 'fell.']} />
        <div style={{position: 'absolute', left: 0, width: 1920, top: 380, textAlign: 'center', opacity: q14}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.text}}>The bigger <span style={{color: '#9cc4ff'}}>paycheck</span>…</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.text, marginTop: 10}}>or the stronger <span style={{color: '#ffb3ae'}}>safety net</span>?</div></div>
      </div>
      {out > 0 && <>
        <FinnSuit x={560} y={1020} s={0.86} pose="cup" mouth="flat" brow="raise" look={0.4} />
        <div style={{position: 'absolute', left: 900, top: 300, opacity: out}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, letterSpacing: 4}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: '#c6d0de', marginTop: 14}}>which life would you choose? tell me below</div>
          <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 18, padding: '22px 44px', borderRadius: 16, background: '#e62117', opacity: btn, transform: `scale(${0.7 + 0.3 * easeOutBack(btn)})`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: 2, boxShadow: '0 20px 40px rgba(230,33,23,0.35)'}}>
            <svg width={52} height={38}><rect width={52} height={38} rx={10} fill="#fff" /><path d="M 20 10 L 36 19 L 20 28 Z" fill="#e62117" /></svg>SUBSCRIBE</div>
        </div>
      </>}
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {
  party: Party, ss: Ss, medicare: Medicare, cpp: Cpp, oas: Oas, pensions: Pensions, oasclaw: Oasclaw, rmd: Rmd, odb: Odb, drawdown: Drawdown,
  eighty: Eighty, funeral: Funeral, usestate: Usestate, caestate: Caestate, probate: Probate, final: Final,
  board: BoardIntro, earn: mkBoard(0), taxes: mkBoard(1), health: mkBoard(2), house: mkBoard(3), nw: mkBoard(4), heirs: Heirs,
  verdict: Verdict, caveat: Caveat, end: End,
};
void Split; void sh; void WIFE_A; void WIFE_C; void SrcTop; void Person;
