// doc10 cold open + ch1 (Two Babies, Two Countries) + ch2 (Cost of Being Born) + ch3 (Price of Childhood).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Doc, Scale, Calendar} from '../../doc/div';
import {Coin, Shield} from '../../doc/ins';
import {US, CA, Flag, Leaf, Baby, Tag, DuoBg, Split, Half, RiverMap, Room, Amount, PairBars, CoinStack, Home, ALEX, CHRIS, WIFE_A, WIFE_C, fmtMoney, INK} from '../../doc/usca';
import {SP, A, B, P, Big, Lower, Src, SrcTop, io, Card, Svg, NoChip, Ill, Duel, Push, Sim} from './common';

// ---------------------------------------------------------------- COLD OPEN
const Bassinet: React.FC<{x: number; y: number; c: string; lit: number; flag: 'us' | 'ca'}> = ({x, y, c, lit, flag}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={210} rx={300} ry={30} fill="rgba(0,0,0,0.35)" />
    <path d="M -230 0 L 230 0 L 200 150 L -200 150 Z" fill="#e8eef5" stroke={INK} strokeWidth={6} opacity={0.4 + 0.6 * lit} />
    <rect x={-200} y={150} width={14} height={60} fill="#b8c2cc" /><rect x={186} y={150} width={14} height={60} fill="#b8c2cc" />
    <g opacity={lit}><Baby x={0} y={-10} s={1.25} c={c} /></g>
    <g opacity={lit}><Flag x={0} y={110} w={110} kind={flag} wave={0.5} /></g>
  </g>
);
const Twins: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const la = ramp(f, A(L, 'k02'), A(L, 'k02', 16)); const lc = ramp(f, A(L, 'k03'), A(L, 'k03', 16));
  const sec = 7 + Math.floor(Math.max(0, f - 30) / 30);
  return (
    <AbsoluteFill>
      <DuoBg seed="tw" k={0.4 + 0.6 * Math.max(la, lc)} />
      <Push d={d} z={[1.08, 1]}>
        <Svg>
          <rect x={0} y={760} width={1920} height={320} fill="#0b111d" />
          <Bassinet x={500} y={560} c={US} lit={0.15 + 0.85 * la} flag="us" />
          <Bassinet x={1420} y={560} c={CA} lit={0.15 + 0.85 * lc} flag="ca" />
          <ellipse cx={500} cy={520} rx={360 * la} ry={260 * la} fill="rgba(156,196,255,0.08)" />
          <ellipse cx={1420} cy={520} rx={360 * lc} ry={260 * lc} fill="rgba(255,179,174,0.08)" />
        </Svg>
      </Push>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 150, textAlign: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 64, color: T.text, opacity: ramp(f, 4, 24), letterSpacing: 4, textShadow: '0 0 30px rgba(255,255,255,0.3)'}}>
        03:14:{String(Math.min(59, sec)).padStart(2, '0')} AM</div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 236, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 8, color: T.muted, opacity: ramp(f, 14, 30)}}>SAME SECOND · TWO COUNTRIES</div>
      <div style={{position: 'absolute', left: 300, width: 400, top: 860, textAlign: 'center', opacity: la, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: '#cfe2ff'}}>ALEX<div style={{fontSize: 22, letterSpacing: 6, color: '#9cc4ff'}}>BORN IN AMERICA</div></div>
      <div style={{position: 'absolute', left: 1220, width: 400, top: 860, textAlign: 'center', opacity: lc, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: '#ffd6d3'}}>CHRIS<div style={{fontSize: 22, letterSpacing: 6, color: '#ffb3ae'}}>BORN IN CANADA</div></div>
    </AbsoluteFill>
  );
};

const Cribs: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a = A(L, 'k04');
  return (
    <AbsoluteFill>
      <DuoBg seed="cr" />
      <Push d={d} z={[1, 1.07]} oy={420}>
        <Svg><Baby x={760} y={420} s={1.5} c={US} /><Baby x={1160} y={420} s={1.5} c={CA} /></Svg>
      </Push>
      <NoChip x={520} y={700} text="A job" at={a + 4} strike={P(L, 'k04', 0.12)} />
      <NoChip x={960} y={700} text="A bank account" at={a + 10} strike={P(L, 'k04', 0.2)} />
      <NoChip x={1420} y={700} text="Any idea what money is" at={a + 16} strike={P(L, 'k04', 0.32)} size={34} />
      <Statement text="Yet their financial lives may already be different." at={P(L, 'k04', 0.55)} y={820} size={52} hi={['different.']} />
    </AbsoluteFill>
  );
};

const Bill: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const b = A(L, 'k06');
  const amt = Math.round(ramp(f, P(L, 'k05', 0.4), P(L, 'k05', 0.95), easeOut) * 3218);
  return (
    <Duel d={d} seed="bi"
      l={{art: <g>
        <g transform={`translate(480,${520 - 30 * ramp(f, A(L, 'k05'), A(L, 'k05', 20), easeOut)})`} opacity={ramp(f, A(L, 'k05'), A(L, 'k05', 16))}>
          <rect x={-220} y={-260} width={440} height={520} rx={10} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <text x={-190} y={-200} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#1b1a22">HOSPITAL BILL</text>
          {['Delivery', 'Room & board', 'Anesthesia', 'Newborn care', 'Lab work'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'k05', 0.2 + i * 0.12), P(L, 'k05', 0.2 + i * 0.12) + 10)}>
            <text x={-190} y={-130 + i * 50} fontFamily={F.body} fontWeight={600} fontSize={26} fill="#3a3640">{t}</text>
            <rect x={60} y={-150 + i * 50} width={130} height={22} rx={4} fill="#c9c2b4" /></g>)}
          <line x1={-190} y1={150} x2={190} y2={150} stroke="#1b1a22" strokeWidth={3} />
          <text x={-190} y={210} fontFamily={F.head} fontWeight={900} fontSize={30} fill="#1b1a22">YOU OWE</text>
          <text x={190} y={210} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#c8323a">{fmtMoney(amt)}</text>
        </g></g>, text: 'Thousands of dollars, possible', textAt: P(L, 'k05', 0.6), y: 720}}
      r={{art: <g opacity={ramp(f, b, b + 16)}>
        <g transform={`translate(480,${460})`}>
          <rect x={-250} y={-150} width={500} height={300} rx={22} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <rect x={-250} y={-150} width={500} height={70} rx={22} fill="#c8323a" /><rect x={-250} y={-100} width={500} height={20} fill="#c8323a" />
          <Leaf x={-190} y={-115} s={0.5} c="#fff" />
          <text x={-130} y={-102} fontFamily={F.head} fontWeight={900} fontSize={30} fill="#fff">HEALTH CARD</text>
          <rect x={-210} y={-40} width={130} height={150} rx={10} fill="#d9d3c6" />
          {[0, 1, 2].map((i) => <rect key={i} x={-50} y={-30 + i * 46} width={240 - i * 50} height={22} rx={5} fill="#c9c2b4" />)}
        </g>
        <Stamp x={480} y={700} at={P(L, 'k06', 0.35)} text="COVERED" color="#45d98a" rot={-8} size={70} /></g>,
        text: 'if the family is eligible', textAt: P(L, 'k06', 0.6), y: 720}} />
  );
};

const Question: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DuoBg seed="qu" k={0.6} />
      <Svg><text x={960} y={620} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={520} fill="#fff" opacity={0.05 + 0.03 * Math.sin(f / 10)}>?</text></Svg>
      <Statement text="A cheaper life for Chris?" at={A(L, 'k07', 2)} y={380} size={86} hi={['Chris?']} hiColor="#ffb3ae" />
      <Statement text="Not necessarily." at={P(L, 'k07', 0.62)} y={520} size={96} color={T.gold} />
    </AbsoluteFill>
  );
};

const STAGES = ['School', 'First job', 'Taxes', 'House', 'Kids', 'Retire'];
const Road: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, A(L, 'k08'), P(L, 'k08', 0.75), (x) => x); const k9 = A(L, 'k09');
  return (
    <AbsoluteFill>
      <DuoBg seed="ro" />
      <Push d={d} z={[1.04, 1]}>
        <Svg>
          {[0, 1].map((r) => { const y = 400 + r * 260; const c = r === 0 ? US : CA;
            return <g key={r}>
              <text x={120} y={y - 50} fontFamily={F.head} fontWeight={900} fontSize={30} letterSpacing={6} fill={r === 0 ? '#cfe2ff' : '#ffd6d3'}>{r === 0 ? 'ALEX' : 'CHRIS'}</text>
              <rect x={120} y={y - 6} width={1680} height={12} rx={6} fill="rgba(255,255,255,0.08)" />
              <rect x={120} y={y - 6} width={1680 * p} height={12} rx={6} fill={c} />
              {STAGES.map((s, i) => { const x = 220 + i * 300; const on = ramp(f, P(L, 'k08', 0.08 + i * 0.11), P(L, 'k08', 0.08 + i * 0.11) + 12, easeOutBack);
                return <g key={i} transform={`translate(${x},${y})`} opacity={clamp01(on)}><circle r={24 * on} fill={c} stroke="#fff" strokeWidth={4} />
                  <text y={58} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.text}>{s}</text></g>; })}
            </g>; })}
        </Svg>
      </Push>
      <Statement text="Same stages. Two different systems." at={P(L, 'k08', 0.7)} y={150} size={58} hi={['different']} />
      <NoChip x={560} y={900} text="One might earn more" at={k9 + 2} />
      <NoChip x={1360} y={900} text="The other might spend less" at={P(L, 'k09', 0.3)} />
    </AbsoluteFill>
  );
};

const Border: React.FC<SP> = ({d, L}) => (
  <AbsoluteFill>
    <Depth ks={[[0, 1010, 540, 1.6], [d, 1000, 560, 1.0]]} layers={[{depth: 1, node: <RiverMap night={1} pins={1} />}]} />
    <AbsoluteFill style={{background: 'radial-gradient(1200px 700px at 50% 50%, transparent 40%, rgba(0,0,0,0.6))'}} />
    <Statement text="From their first breath to their final dollar." at={A(L, 'k10', 4)} out={P(L, 'k10', 0.5)} y={820} size={56} />
    <Statement text="How much can an invisible border change your future?" at={P(L, 'k10', 0.55)} y={820} size={56} hi={['invisible', 'border']} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- CH1
const MapS: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const b = A(L, 'a02');
  const traits = ['Middle class', 'Mechanical engineers', 'Two children', 'Retire at 65', 'Live to 80'];
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 1000, 560, 1.0], [b, 1000, 560, 1.12], [d, 1000, 540, 1.18]]} layers={[{depth: 1, node: <RiverMap night={0.3} pins={ramp(f, P(L, 'a01', 0.3), P(L, 'a01', 0.5))} />}]} />
      <AbsoluteFill style={{background: `rgba(4,7,14,${0.55 * ramp(f, b, b + 20)})`}} />
      {traits.map((t, i) => { const at = P(L, 'a02', 0.08 + i * 0.17); const o = io(f, at, d - 20);
        return <div key={i} style={{position: 'absolute', left: 960 - 330, top: 250 + i * 110, width: 660, opacity: o, transform: `translateX(${(1 - ramp(f, at, at + 14, easeOut)) * 40}px)`, display: 'flex', alignItems: 'center', gap: 22,
          padding: '16px 28px', borderRadius: 16, background: 'rgba(10,16,28,0.8)', border: '1px solid rgba(255,255,255,0.18)'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#9cc4ff'}}>✓</div>
          <div style={{flex: 1, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>{t}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#ffb3ae'}}>✓</div></div>; })}
    </AbsoluteFill>
  );
};

const Rules: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const docs = ['TAX TABLES 2026', 'PRICES', 'BENEFIT RULES', 'INTEREST RATES', 'WAGES'];
  return (
    <AbsoluteFill>
      <DuoBg seed="ru" k={0.5} />
      <Svg>
        <Person x={420} y={760} s={0.42} look={ALEX} o={0.9} />
        <Person x={640} y={760} s={0.42} look={CHRIS} o={0.9} flip />
        {docs.map((t, i) => { const at = P(L, 'a03', 0.25 + i * 0.07); const o = ramp(f, at, at + 12, easeOut);
          return <g key={i} transform={`translate(${1220 + i * 34},${300 + i * 70}) rotate(${(i % 2 ? 1 : -1) * 3})`} opacity={o}>
            <rect x={0} y={0} width={420} height={110} rx={10} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
            <text x={24} y={50} fontFamily={F.head} fontWeight={900} fontSize={28} fill="#1b1a22">{t}</text>
            <rect x={24} y={70} width={260} height={14} rx={4} fill="#c9c2b4" /></g>; })}
      </Svg>
      <Stamp x={530} y={340} at={A(L, 'a03', 6)} text="FICTIONAL" color={T.gold} rot={-8} size={64} />
      <Stamp x={1450} y={830} at={P(L, 'a03', 0.45)} text="REAL" color="#45d98a" rot={6} size={80} />
      <Statement text="Today's prices. Today's laws. Today's money." at={P(L, 'a03', 0.6)} y={110} size={48} hi={["Today's"]} />
    </AbsoluteFill>
  );
};

const DashS: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const rows = ['AGE', 'SALARY', 'BANK', 'TAXES', 'DEBT', 'INVESTMENTS', 'NET WORTH'];
  return (
    <AbsoluteFill>
      <DuoBg seed="da" />
      <Statement text="Two dashboards. Every dollar, tracked." at={A(L, 'a04', 2)} y={170} size={64} hi={['tracked.']} />
      {rows.map((r, i) => { const at = P(L, 'a04', 0.25 + i * 0.08); const t = ramp(f, at, at + 12, easeOutBack);
        return <div key={i} style={{position: 'absolute', left: 960 - 160, top: 300 + i * 62, width: 320, textAlign: 'center', opacity: clamp01(t), transform: `scale(${0.7 + 0.3 * t})`,
          fontFamily: F.head, fontWeight: 900, fontSize: 34, letterSpacing: 5, color: i === 6 ? T.gold : T.text}}>{r}</div>; })}
      <Sim at={20} y={52} />
    </AbsoluteFill>
  );
};

const Fx: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tl = ramp(f, P(L, 'a05', 0.5), P(L, 'a05', 0.75), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="fx" />
      <Svg>
        <Scale x={960} y={620} s={1.3} tilt={-6 * tl} left={<g><Coin x={0} y={-30} r={70} label="US$1" /></g>} right={<g><Coin x={-36} y={-30} r={58} label="CA$1" /><Coin x={40} y={-10} r={34} label="44¢" /></g>} />
      </Svg>
      <Statement text="Alex in U.S. dollars. Chris in Canadian dollars." at={A(L, 'a05', 2)} out={P(L, 'a05', 0.5)} y={140} size={52} />
      <Big at={P(L, 'a05', 0.55)} y={120} text="US$1 = CA$1.44" sub="one exchange rate for the final scoreboard" />
      <Src text="Bank of Canada daily exchange rate, mid-December 2026" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2
const Ward: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Room wall="#3a5460" floor="#22303a" light="rgba(200,240,255,0.14)" />
      <Push d={d} z={[1, 1.08]} ox={700} oy={600}>
        <Svg>
          <rect x={300} y={600} width={620} height={110} rx={20} fill="#e8eef5" stroke={INK} strokeWidth={6} />
          <rect x={300} y={560} width={160} height={70} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
          <rect x={320} y={710} width={16} height={110} fill="#9aa4ae" /><rect x={880} y={710} width={16} height={110} fill="#9aa4ae" />
          <Person x={1020} y={830} s={0.46} look={{...ALEX, top: '#46628c', hairColor: '#3a2a1e', mustache: true}} flip />
          <Person x={560} y={820} s={0.4} look={WIFE_A} />
          <Baby x={600} y={560} s={0.6} c={US} />
          <g transform="translate(1340,300)" opacity={ramp(f, P(L, 'b01', 0.4), P(L, 'b01', 0.55))}>
            <rect x={0} y={0} width={420} height={250} rx={20} fill="#eef3fa" stroke={INK} strokeWidth={5} />
            <rect x={0} y={0} width={420} height={64} rx={20} fill={US} /><rect x={0} y={40} width={420} height={24} fill={US} />
            <text x={24} y={44} fontFamily={F.head} fontWeight={900} fontSize={26} fill="#fff">EMPLOYER HEALTH PLAN</text>
            <text x={24} y={120} fontFamily={F.body} fontWeight={700} fontSize={24} fill="#2a2e36">Member: Dad + family</text>
            <text x={24} y={160} fontFamily={F.body} fontWeight={600} fontSize={22} fill="#5a5f6a">Deductible · Copay · Coinsurance</text>
            <rect x={24} y={190} width={200} height={20} rx={5} fill="#c9d3e0" />
          </g>
        </Svg>
      </Push>
      <Lower at={A(L, 'b01', 6)} kicker="Michigan · day one" text="Insurance through Dad's job" color={US} />
    </AbsoluteFill>
  );
};

const Claims: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, P(L, 'b02', 0.3), P(L, 'b02', 0.8), easeOut); const y = ramp(f, A(L, 'b03'), P(L, 'b03', 0.3), easeOut); const nb = ramp(f, P(L, 'b03', 0.6), P(L, 'b03', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="cl" split={0.6} />
      <Svg>
        <g transform="translate(360,300)">
          <rect x={0} y={0} width={1200} height={130} rx={65} fill="rgba(255,255,255,0.06)" />
          <rect x={0} y={0} width={1200 * p * (1 - 0.134 * y)} height={130} rx={65} fill="#3c78c8" />
          <rect x={1200 * (1 - 0.134 * y) * p} y={0} width={1200 * 0.134 * y} height={130} fill={T.red} />
          <text x={40} y={84} fontFamily={F.head} fontWeight={900} fontSize={44} fill="#fff" opacity={p}>INSURANCE PAYS</text>
          <text x={1190} y={-26} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red} opacity={y}>FAMILY PAYS</text>
        </g>
      </Svg>
      <Amount x={960} y={520} at={A(L, 'b02', 6)} to={20416} label="Pregnancy + birth + after-care (avg. total)" size={110} out={A(L, 'b03')} />
      <Amount x={700} y={520} at={A(L, 'b03', 4)} to={2743} label="Out of pocket (average)" color={T.red} size={100} />
      <Amount x={1300} y={520} at={P(L, 'b03', 0.62)} to={475} label="+ newborn, first months" color={T.red} size={100} />
      <Svg><g opacity={nb}><Baby x={1300} y={820} s={0.7} c={US} sleep={false} /></g></Svg>
      <Src text="Peterson-KFF Health System Tracker (2025), employer-insured births" />
    </AbsoluteFill>
  );
};

const Deduct: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const steps: [string, string, number][] = [['DEDUCTIBLE', 'you pay first', 0.25], ['COPAYS', 'each visit', 0.5], ['COINSURANCE', 'a share after that', 0.72]];
  const cap = ramp(f, P(L, 'b05', 0.35), P(L, 'b05', 0.6), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="de" split={0.5} />
      <Svg>
        {steps.map(([t, s, k], i) => { const at = P(L, 'b04', k); const o = ramp(f, at, at + 14, easeOutBack); const h = 140 + i * 110;
          return <g key={i} transform={`translate(${430 + i * 360},${820})`} opacity={clamp01(o)}>
            <rect x={-140} y={-h * o} width={280} height={h * o} rx={14} fill={['#3c78c8', '#5a8fd8', '#7fa8e8'][i]} stroke={INK} strokeWidth={4} />
            <text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>{t}</text>
            <text y={76} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={24} fill={T.muted}>{s}</text></g>; })}
        <g opacity={cap}><line x1={240} y1={420} x2={1680} y2={420} stroke={T.gold} strokeWidth={6} strokeDasharray="20 12" />
          <text x={1680} y={400} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.gold}>YEARLY OUT-OF-POCKET MAXIMUM</text></g>
        <g opacity={ramp(f, A(L, 'b05'), A(L, 'b05', 14))}><rect x={1540} y={420} width={160} height={400 * (1 - cap * 0.3)} rx={14} fill="rgba(255,93,93,0.25)" stroke={T.red} strokeWidth={4} strokeDasharray="10 8" />
          <text x={1620} y={860} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={T.red}>C-SECTION</text></g>
      </Svg>
      <Statement text="Where does the money come from?" at={A(L, 'b04', 2)} out={A(L, 'b05')} y={160} size={56} />
      <Statement text="The cap limits the damage." at={P(L, 'b05', 0.62)} y={160} size={56} hi={['cap']} />
    </AbsoluteFill>
  );
};

const Ohip: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const b7 = A(L, 'b07');
  return (
    <AbsoluteFill>
      <Room wall="#5a3a40" floor="#2a2024" light="rgba(255,200,190,0.14)" />
      <Push d={d} z={[1, 1.06]} ox={700}>
        <Svg>
          <rect x={300} y={600} width={620} height={110} rx={20} fill="#f2ebe8" stroke={INK} strokeWidth={6} />
          <rect x={300} y={560} width={160} height={70} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
          <Person x={1020} y={830} s={0.46} look={{...CHRIS, top: '#8c4a4e', hairColor: '#8a6a3a', beard: true}} flip />
          <Person x={560} y={820} s={0.4} look={WIFE_C} />
          <Baby x={600} y={560} s={0.6} c={CA} />
        </Svg>
      </Push>
      <Svg>
        <g transform="translate(1340,260)" opacity={ramp(f, A(L, 'b06', 4), A(L, 'b06', 18))}>
          <rect x={0} y={0} width={420} height={250} rx={20} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <rect x={0} y={0} width={420} height={64} rx={20} fill="#c8323a" /><rect x={0} y={40} width={420} height={24} fill="#c8323a" />
          <Leaf x={40} y={32} s={0.4} c="#fff" /><text x={76} y={44} fontFamily={F.head} fontWeight={900} fontSize={26} fill="#fff">ONTARIO HEALTH (OHIP)</text>
          {['Hospital stay', 'Doctors', 'Delivery'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'b06', 0.4 + i * 0.12), P(L, 'b06', 0.4 + i * 0.12) + 10)}>
            <text x={30} y={116 + i * 44} fontFamily={F.body} fontWeight={700} fontSize={26} fill="#2a2e36">{t}</text><text x={390} y={116 + i * 44} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#2f9a5a">COVERED</text></g>)}
        </g>
      </Svg>
      {['Parking', 'Private room', 'Some medicines'].map((t, i) => <NoChip key={i} x={1460 + (i % 2) * 60} y={620 + i * 90} text={`maybe: ${t}`} at={P(L, 'b07', 0.05 + i * 0.12)} size={30} />)}
      <Big at={P(L, 'b07', 0.6)} x={1520} y={890} text="Birth: CA$0" color="#45d98a" size={60} />
    </AbsoluteFill>
  );
};

const NoFree: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, P(L, 'b08', 0.15), B(L, 'b08'), (x) => x);
  return (
    <AbsoluteFill>
      <DuoBg seed="nf" split={0.4} />
      <Svg>
        <g transform="translate(360,540)"><rect x={-150} y={-90} width={300} height={180} rx={14} fill="#e9f1e4" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill="#2f4a2f">PAYCHECK</text><text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#2f4a2f">every year</text></g>
        {Array.from({length: 10}).map((_, i) => { const u = (p * 3 + i / 10) % 1; const x = 520 + u * 900; const y = 540 - Math.sin(u * Math.PI) * 120;
          return <Coin key={i} x={x} y={y} r={24} label="TAX" o={p > 0 ? 0.9 : 0} />; })}
        <g transform="translate(1560,560)"><rect x={-170} y={-200} width={340} height={260} fill="#e8e2d4" stroke={INK} strokeWidth={5} /><rect x={-40} y={-170} width={80} height={80} fill="#c8323a" /><rect x={-14} y={-196} width={28} height={130} fill="#c8323a" transform="rotate(90 0 -130)" />
          <text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#1b1a22">HOSPITALS</text></g>
      </Svg>
      <Statement text="It isn't free. It's prepaid." at={A(L, 'b08', 2)} y={180} size={72} hi={['prepaid.']} />
      <Statement text="For an entire lifetime." at={P(L, 'b08', 0.5)} y={820} size={48} color={T.muted} />
    </AbsoluteFill>
  );
};

const Dash1: React.FC<SP> = ({d, L}) => (
  <Duel d={d} seed="d1"
    l={{art: <Baby x={480} y={360} s={1.2} c={US} />, amt: -3218, at: A(L, 'b09', 10), label: 'Day one', y: 500, sub: 'out of pocket, birth + newborn'}}
    r={{art: <Baby x={480} y={360} s={1.2} c={CA} />, amt: 0, at: P(L, 'b09', 0.55), label: 'Day one', y: 500, sub: 'at the hospital desk'}}>
    <Statement text="But Alex could catch up later." at={A(L, 'b10', 4)} y={190} size={50} hi={['later.']} />
  </Duel>
);

// ---------------------------------------------------------------- CH3
const ITEMS = ['Diapers', 'Formula', 'Clothes', 'Car seat', 'Crib'];
const Nursery: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Room wall="#3f3a52" floor="#262230" light="rgba(255,230,190,0.16)" />
      <Push d={d} z={[1, 1.05]}>
        <Svg>
          {ITEMS.map((t, i) => { const at = P(L, 'c01', 0.04 + i * 0.07); const y = 640 - 30 * (1 - ramp(f, at, at + 16, easeOutBack));
            return <g key={i} opacity={ramp(f, at, at + 10)}><Tag x={330 + i * 320} y={y} text={t} rot={(i % 2 ? 4 : -4)} /></g>; })}
        </Svg>
      </Push>
      <Statement text="Similar on both sides of the border." at={P(L, 'c01', 0.45)} out={P(L, 'c01', 0.7)} y={260} size={54} />
      <Statement text="The difference: what the government sends back." at={P(L, 'c01', 0.72)} y={260} size={54} hi={['sends', 'back.']} />
    </AbsoluteFill>
  );
};

const Envelope: React.FC<{x: number; y: number; s?: number; o?: number; label?: string; c?: string}> = ({x, y, s = 1, o = 1, label = 'CCB', c = '#c8323a'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-80} y={-50} width={160} height={100} rx={8} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
    <path d="M -80 -50 L 0 10 L 80 -50" fill="none" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={18} width={60} height={20} rx={4} fill={c} /><text x={-30} y={34} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={14} fill="#fff">{label}</text>
  </g>
);
const Ccb: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const m = Math.floor(ramp(f, A(L, 'c02'), B(L, 'c02'), (x) => x) * 12);
  const MO = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return (
    <AbsoluteFill>
      <DuoBg seed="cc" split={0.5} />
      <Svg>
        {MO.map((mo, i) => { const on = i < m; const x = 260 + (i % 6) * 280; const y = 330 + Math.floor(i / 6) * 210;
          return <g key={i}><text x={x} y={y - 70} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} letterSpacing={3} fill={T.muted}>{mo}</text>
            <Envelope x={x} y={y} o={on ? 1 : 0.15} /></g>; })}
      </Svg>
      <Lower at={A(L, 'c02', 4)} kicker="Canada Child Benefit" text="Monthly · tax-free · shrinks as income rises" color={CA} y={110} x={110} />
      <Amount x={640} y={760} at={A(L, 'c03', 10)} to={4165} cur="CA" label="per year, under 6" size={84} />
      <Amount x={1280} y={760} at={P(L, 'c03', 0.7)} to={2891} cur="CA" label="per year, ages 6–17" size={84} />
      <Src text="CRA, CCB July 2026–June 2027 · one child, family net income CA$110,000" at={A(L, 'c03')} />
    </AbsoluteFill>
  );
};

const Ctc: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DuoBg seed="ct" split={0.5} />
      <Svg>
        <g transform="translate(700,560) rotate(-3)" opacity={ramp(f, A(L, 'c04'), A(L, 'c04', 14))}>
          <rect x={-300} y={-360} width={600} height={720} rx={10} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <text x={-260} y={-290} fontFamily={F.head} fontWeight={900} fontSize={44} fill="#1b1a22">FORM 1040</text>
          <text x={-260} y={-250} fontFamily={F.body} fontWeight={600} fontSize={22} fill="#5a5560">U.S. Individual Income Tax Return 2026</text>
          {Array.from({length: 8}).map((_, i) => <rect key={i} x={-260} y={-200 + i * 52} width={i === 5 ? 300 : 420} height={18} rx={4} fill="#d9d3c6" />)}
          <rect x={-270} y={60} width={540} height={70} rx={8} fill="rgba(79,143,232,0.18)" stroke={US} strokeWidth={4} opacity={ramp(f, P(L, 'c04', 0.4), P(L, 'c04', 0.5))} />
          <text x={-250} y={106} fontFamily={F.head} fontWeight={900} fontSize={28} fill="#1d3f7a" opacity={ramp(f, P(L, 'c04', 0.4), P(L, 'c04', 0.5))}>Child Tax Credit</text>
        </g>
      </Svg>
      <Big at={P(L, 'c04', 0.45)} x={1380} y={380} text="−$2,200" sub="off the tax bill, per child, per year" color={US} size={120} />
      <Lower at={P(L, 'c04', 0.75)} kicker="until age 17" text="Arrives at filing time" color={US} x={1100} y={640} />
      <Src text="IRS, Child Tax Credit 2026" />
    </AbsoluteFill>
  );
};

const Stacks: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, A(L, 'c05'), P(L, 'c05', 0.9), easeOut); const conv = ramp(f, A(L, 'c06'), P(L, 'c06', 0.3), easeOut);
  return (
    <Duel d={d} seed="st"
      l={{art: <CoinStack x={480} y={560} n={18 * g} c="#e8c24a" />, amt: 37400, at: P(L, 'c05', 0.6), label: 'Child Tax Credit, to 17', y: 600}}
      r={{art: <CoinStack x={480} y={560} n={(18 * 59689 / 37400 * (1 - conv) + 18 * 41451 / 37400 * conv) * g} c="#e8c24a" />, amt: conv > 0 ? 41451 : 59689, from: conv > 0 ? 59689 : 0, at: conv > 0 ? A(L, 'c06') : P(L, 'c05', 0.3), label: conv > 0 ? 'in U.S. dollars' : 'Canada Child Benefit, to 17', y: 600}}>
      {conv > 0 && <Statement text="A small win for Chris." at={P(L, 'c06', 0.4)} y={180} size={56} hiColor="#ffb3ae" hi={['Chris.']} />}
    </Duel>
  );
};

const DaycareBld: React.FC<{x: number; y: number; c: string; sign: string}> = ({x, y, c, sign}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-280} y={-260} width={560} height={260} fill="#e8e2d4" stroke={INK} strokeWidth={6} />
    <path d="M -310 -256 L 0 -380 L 310 -256 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-240} y={-330 + 0} width={480} height={0} />
    {[-180, -60, 60, 180].map((wx, i) => <rect key={i} x={wx - 40} y={-210} width={80} height={70} fill="rgba(255,214,130,0.75)" stroke={INK} strokeWidth={4} />)}
    <rect x={-40} y={-110} width={80} height={110} fill="#5a6f8a" stroke={INK} strokeWidth={5} />
    <rect x={-160} y={-320} width={320} height={50} rx={8} fill="#f4f1ea" stroke={INK} strokeWidth={4} /><text y={-286} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#1b1a22">{sign}</text>
    {[0, 1, 2].map((i) => <circle key={i} cx={-220 + i * 50} cy={-12} r={14} fill={['#f2b84b', '#45d98a', '#6fd6ff'][i]} stroke={INK} strokeWidth={3} />)}
  </g>
);
const Daycare: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DuoBg seed="dc" split={0.4} />
      <Push d={d} z={[1, 1.08]}>
        <Svg><rect x={0} y={820} width={1920} height={260} fill="#141b26" /><DaycareBld x={760} y={820} c="#3c78c8" sign="LITTLE STARS DAYCARE" /></Svg>
      </Push>
      <Statement text="Both mothers go back to work." at={A(L, 'c07', 2)} out={A(L, 'c08')} y={130} size={56} />
      <Amount x={1440} y={300} at={P(L, 'c08', 0.35)} to={12000} label="Michigan infant care, per year" size={110} sub="(more than)" />
      <Lower at={P(L, 'c08', 0.7)} kicker="for many families" text="Like a second rent payment" color={US} x={1080} y={600} />
      <Src text="Child Care Aware of America / Michigan cost data, center-based infant care" />
    </AbsoluteFill>
  );
};

const Cap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'c09', 0.2), P(L, 'c09', 0.5), easeOut); const ten = ramp(f, A(L, 'c10'), P(L, 'c10', 0.3)); const line = ramp(f, P(L, 'c10', 0.45), B(L, 'c10'), (x) => x);
  return (
    <AbsoluteFill>
      <DuoBg seed="cp" split={0.4} />
      <Svg>
        <g transform="translate(560,620)">
          <path d="M -300 0 A 300 300 0 0 1 300 0" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={40} />
          <path d="M -300 0 A 300 300 0 0 1 300 0" fill="none" stroke={CA} strokeWidth={40} strokeDasharray={`${942 * g * 0.86} 2000`} />
          <line x1={0} y1={0} x2={-300 * Math.cos(Math.PI * g * 0.86)} y2={-300 * Math.sin(Math.PI * g * 0.86)} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <circle r={18} fill="#fff" /><text y={90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={88} fill={T.text}>CA${(22 * g).toFixed(0)}<tspan fontSize={36} fill={T.muted}>/day cap</tspan></text>
          <text y={150} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={34} fill="#ffb3ae" opacity={ramp(f, P(L, 'c09', 0.45), P(L, 'c09', 0.55))}>average ≈ CA$19/day ≈ CA$4,700/yr</text>
        </g>
        <g opacity={ten}><text x={1380} y={380} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={120} fill={T.text}>$10/day</text>
          <line x1={1150} y1={350} x2={1610} y2={350} stroke={T.red} strokeWidth={12} strokeDasharray={`${460 * ramp(f, P(L, 'c10', 0.2), P(L, 'c10', 0.35))} 600`} />
          <text x={1380} y={440} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill={T.muted}>promised target · not reached in Ontario</text></g>
        {Array.from({length: 8}).map((_, i) => <g key={i} transform={`translate(${1100 + i * 90},760)`} opacity={line > i / 8 ? 1 : 0}><rect x={-30} y={-60} width={60} height={50} rx={14} fill="#8a6a8a" stroke={INK} strokeWidth={3} /><circle cx={-18} cy={-4} r={10} fill="#333" /><circle cx={18} cy={-4} r={10} fill="#333" /></g>)}
        <text x={1420} y={830} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.muted} opacity={line}>WAITLIST</text>
      </Svg>
      <Lower at={A(L, 'c09', 4)} kicker="Ontario · national child care program" text="Fee capped in participating centres" color={CA} y={110} />
      <Src text="Ontario Ministry of Education, CWELCC fee cap 2026" />
    </AbsoluteFill>
  );
};

const DayDash: React.FC<SP> = ({d, L}) => (
  <Duel d={d} seed="dd"
    l={{art: <DaycareBld x={480} y={470} c="#3c78c8" sign="AGES 1–5" />, amt: 48000, at: P(L, 'c11', 0.35), label: 'Daycare, ages 1–5', y: 520}}
    r={{art: <DaycareBld x={480} y={470} c="#c8323a" sign="AGES 1–5" />, amt: 19000, at: P(L, 'c11', 0.65), label: 'Daycare, ages 1–5', y: 520}} />
);

const Jar: React.FC<{x: number; y: number; fill: number; label: string; c: string; o?: number}> = ({x, y, fill, label, c, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-130} y={-300} width={260} height={300} rx={30} fill="rgba(200,230,255,0.12)" stroke="#cfe2ff" strokeWidth={5} />
    <rect x={-120} y={-10 - 270 * fill} width={240} height={270 * fill} rx={20} fill="#e8c24a" opacity={0.85} />
    {Array.from({length: Math.floor(fill * 9)}).map((_, i) => <ellipse key={i} cx={-60 + (i % 3) * 60} cy={-30 - Math.floor(i / 3) * 70} rx={26} ry={9} fill="#f6d77a" stroke="#8a6a1a" strokeWidth={2} />)}
    <rect x={-100} y={-340} width={200} height={40} rx={10} fill="#cfd6de" stroke={INK} strokeWidth={4} />
    <rect x={-110} y={-190} width={220} height={60} rx={8} fill={c} stroke={INK} strokeWidth={3} /><text y={-150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#fff">{label}</text>
  </g>
);
const Resp: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'c13', 0.35), P(L, 'c13', 0.75), (x) => x); const drop = (f % 40) / 40;
  return (
    <AbsoluteFill>
      <DuoBg seed="re" split={0.4} />
      <Svg>
        <Jar x={1300} y={820} fill={0.2 + 0.6 * g} label="RESP" c="#c8323a" />
        <Coin x={980} y={300 + drop * 260} r={44} label="$1" o={g > 0 ? 1 - drop : 0} />
        <Coin x={1600} y={260 + drop * 300} r={30} label="20¢" o={g > 0 ? 1 - drop : 0} />
        <text x={1600} y={220} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#45d98a" opacity={g}>GOVERNMENT GRANT</text>
      </Svg>
      <Lower at={A(L, 'c13', 4)} kicker="Ontario family" text="Registered Education Savings Plan" color={CA} y={120} />
      <Card x={150} y={420} w={600} at={P(L, 'c13', 0.55)} kicker="Canada Education Savings Grant" title="+20% on deposits" color={CA}>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.text, lineHeight: 1.5}}>up to CA$500 a year<br />CA$7,200 per child, lifetime</div>
      </Card>
      <Src text="Government of Canada, CESG rules 2026" />
    </AbsoluteFill>
  );
};
const Mesp: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, A(L, 'c15'), B(L, 'c15'), (x) => x);
  return (
    <Duel d={d} seed="me"
      l={{art: <><Jar x={480} y={620} fill={0.15 + 0.55 * g} label="529 PLAN" c="#3c78c8" /><text x={480} y={230} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#9cc4ff" opacity={ramp(f, P(L, 'c14', 0.4), P(L, 'c14', 0.5))}>state tax deduction · tax-free growth</text></>,
        text: 'no matching grant', textAt: P(L, 'c14', 0.2), y: 540, textColor: '#9cc4ff'}}
      r={{art: <><Jar x={480} y={620} fill={0.2 + 0.65 * g} label="RESP" c="#c8323a" /><text x={480} y={230} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#45d98a" opacity={g > 0 ? 1 : 0}>+ free government grant</text></>,
        text: 'Another small point for Chris', textAt: P(L, 'c15', 0.7), y: 540, textColor: '#ffb3ae'}}>
      <Statement text="Both save $50 a month." at={A(L, 'c15', 2)} y={170} size={50} />
    </Duel>
  );
};

const School: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DuoBg seed="sc" />
      <Push d={d} z={[1, 1.06]}>
        <Svg>
          <rect x={0} y={800} width={1920} height={280} fill="#141b26" />
          {[0, 1].map((s) => { const x = s ? 1440 : 480; const c = s ? '#c8323a' : '#3c78c8';
            return <g key={s} transform={`translate(${x},800)`}>
              <rect x={-300} y={-300} width={600} height={300} fill="#c9a77a" stroke={INK} strokeWidth={6} />
              <path d="M -60 -300 L 0 -380 L 60 -300 Z" fill={c} stroke={INK} strokeWidth={5} /><rect x={-4} y={-450} width={6} height={80} fill="#9aa4ae" />
              {[-220, -120, 120, 220].map((wx, i) => <rect key={i} x={wx - 35} y={-240} width={70} height={80} fill="rgba(255,214,130,0.7)" stroke={INK} strokeWidth={4} />)}
              <rect x={-50} y={-130} width={100} height={130} fill="#5a3a2a" stroke={INK} strokeWidth={5} />
              <Person x={-200} y={0} s={0.22} look={s ? CHRIS : ALEX} pose="wave" />
            </g>; })}
        </Svg>
      </Push>
      <Stamp x={960} y={300} at={P(L, 'c12', 0.2)} text="PUBLIC SCHOOL: FREE" color="#45d98a" size={56} rot={-4} />
      <Statement text="Already incredibly expensive." at={P(L, 'c12', 0.72)} y={130} size={56} hi={['expensive.']} />
    </AbsoluteFill>
  );
};

export const SCENES0: Record<string, React.FC<SP>> = {
  twins: Twins, cribs: Cribs, bill: Bill, question: Question, road: Road, border: Border,
  map: MapS, rules: Rules, dash: DashS, fx: Fx,
  ward: Ward, claims: Claims, deduct: Deduct, ohip: Ohip, nofree: NoFree, dash1: Dash1,
  nursery: Nursery, ccb: Ccb, ctc: Ctc, stacks: Stacks, daycare: Daycare, cap: Cap, daydash: DayDash, resp: Resp, mesp: Mesp, school: School,
};
export {Envelope, Jar, DaycareBld};
