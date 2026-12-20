// doc09 ch9 (Private Jets and Superyachts) + ch10 (Buying Entire Companies) + ch11 (The People Who Manage Their Spending).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Water, LineChart} from '../../doc/ins';
import {Doc} from '../../doc/div';
import {LuxBg, Horizon, Jet, Yacht, Painting, Tower, CaseTag, RealTag, GOLDL, CHAMP, PILOT, CREW, LAWYER, ADVISER, CHEF, DRIVER} from '../../doc/rich';
import {ALEX, ALEX_CASUAL, BANKER, ACCT, COO, BankB, NodeBox, Flow, StackBar, DayTime, Bag, SvgPill, Tablet, Clock, GoldDust, CardSvg} from '../../doc/pay';
import {SP, A, B, P, Big, Lower, Src, io, Ill, Card, Svg} from './common';

// ---------------------------------------------------------------- CH9 buying the jet: steps + Oklahoma City escrow
const Jetbuy: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const st = (k: number) => ramp(f, P(L, 'i01', k), P(L, 'i01', k) + 14, easeOutBack);
  const okc = ramp(f, A(L, 'i02'), A(L, 'i02', 20)); const ex = ramp(f, A(L, 'i02b'), A(L, 'i02b', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="jb" />
      <AbsoluteFill style={{opacity: 1 - okc}}><Svg>
        <Jet x={960} y={300} s={0.9} gear />
        {['DEPOSIT', 'PURCHASE AGREEMENT', 'INSPECTION · WEEKS'].map((t, i) => { const o = st(0.2 + i * 0.25); return <g key={i} opacity={clamp01(o)} transform={`translate(${420 + i * 540},${700}) scale(${clamp01(o)})`}>
          <rect x={-230} y={-70} width={460} height={140} rx={22} fill="#0f1626" stroke={GOLDL} strokeWidth={4} /><text y={-80 - 10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={GOLDL}>{i + 1}</text>
          <text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>{t}</text></g>; })}
      </Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: okc * (1 - ex)}}><Svg>
        <g transform="translate(560,560)"><rect x={-260} y={-260} width={520} height={520} rx={30} fill="#1a1612" stroke={GOLDL} strokeWidth={4} />
          <text y={-190} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={GOLDL}>OKLAHOMA CITY</text><text y={-150} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={22} fill={CHAMP}>FAA aircraft registry</text>
          <BankB x={0} y={190} s={0.55} name="FAA REGISTRY" c="#d4dbe6" /></g>
        {['CHECK FOR LIENS', 'RECEIVE THE WIRE', 'FILE THE BILL OF SALE'].map((t, i) => { const o = ramp(f, P(L, 'i02', 0.4 + i * 0.17), P(L, 'i02', 0.4 + i * 0.17) + 12, easeOutBack); return <g key={i} opacity={clamp01(o)} transform={`translate(1360,${360 + i * 170})`}>
          <rect x={-330} y={-58} width={660} height={116} rx={20} fill="#0f1626" stroke={T.teal} strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.text}>✓ {t}</text></g>; })}
      </Svg><Lower at={A(L, 'i02', 10)} out={P(L, 'i02', 0.4)} kicker="The closing" text="Through an aircraft escrow agent" color={GOLDL} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: ex}}><Svg>
        <Jet x={960} y={360} s={0.8} />
        {['PILOT TRAINING', 'MAINTENANCE PLAN', 'COUNTRY OF REGISTRY'].map((t, i) => { const o = ramp(f, P(L, 'i02b', 0.2 + i * 0.22), P(L, 'i02b', 0.2 + i * 0.22) + 12, easeOutBack); return <g key={i} opacity={clamp01(o)}><SvgPill x={420 + i * 540} y={720} text={t} size={34} c="#2a3448" fg={T.text} /></g>; })}
        <text x={960} y={640} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={GOLDL}>+ ADD-ONS</text>
      </Svg></AbsoluteFill>
      <Src text="FAA Aircraft Registry (Oklahoma City); typical US aircraft escrow practice" />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 jet running costs + aircraft finance
const Jetrun: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fin = ramp(f, A(L, 'i03b'), A(L, 'i03b', 20));
  const segs = [{v: 1, c: '#5f8ab8', label: 'PILOTS', at: P(L, 'i03', 0.4)}, {v: 0.5, c: '#8a5a9a', label: 'HANGAR', at: P(L, 'i03', 0.48)}, {v: 1.1, c: '#c96a4a', label: 'FUEL', at: P(L, 'i03', 0.55)}, {v: 0.8, c: '#45a98a', label: 'MAINTENANCE', at: P(L, 'i03', 0.62)}];
  return (
    <AbsoluteFill>
      <LuxBg seed="jr" />
      <AbsoluteFill style={{opacity: 1 - fin}}><Svg><Jet x={560} y={480 + Math.sin(f / 18) * 6} s={0.8} /><text x={560} y={680} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={CHAMP}>PRICE = THE ENTRY TICKET</text>
        <StackBar x={1180} y={900} w={220} h={620} segs={segs} size={30} /></Svg>
        <Big at={P(L, 'i03', 0.75)} x={1340} y={130} text="Several $M / year" color={GOLDL} size={60} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: fin}}><Svg>
        <BankB x={480} y={800} s={0.7} name="AVIATION LENDER" c="#d4dbe6" /><Flow a={[620, 520]} b={[1160, 460]} p={ramp(f, P(L, 'i03b', 0.3), P(L, 'i03b', 0.5))} c={GOLDL} arc={80} />
        <Jet x={1400} y={480} s={0.6} /><rect x={1200} y={560} width={400} height={80} rx={14} fill="#0f1626" stroke={GOLDL} strokeWidth={3} /><text x={1400} y={612} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={GOLDL}>COLLATERAL: THE JET</text>
      </Svg><Statement text="Like a mortgage — on a plane." at={P(L, 'i03b', 0.5)} y={125} size={60} hi={['plane.']} /></AbsoluteFill>
      <Ill text="Illustrative split · operating costs vary by jet and use" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 superyacht built in stages + refund guarantee + lenders
const YachtS: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const build = ramp(f, P(L, 'i04', 0.35), B(L, 'i04'), (x) => x);
  const stages: [string, number][] = [['DEPOSIT', 0.42], ['HULL', 0.62], ['ENGINES', 0.75], ['INTERIOR', 0.88]];
  const guar = ramp(f, A(L, 'i05'), A(L, 'i05', 20)); const sail = ramp(f, P(L, 'i05b', 0.6), B(L, 'i05b'), (x) => x);
  return (
    <AbsoluteFill>
      <LuxBg seed="ya" />
      <Svg>
        <g transform="translate(960,560)">
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-560 + i * 280} y1={-340} x2={-560 + i * 280} y2={120} stroke="#3a3f4e" strokeWidth={6} opacity={1 - sail} />)}
          <line x1={-600} y1={-340} x2={600} y2={-340} stroke="#3a3f4e" strokeWidth={6} opacity={1 - sail} />
          <g transform={`translate(${sail * 1400},0)`}><g opacity={0.25 + 0.75 * build}><Yacht x={0} y={20} s={1.0} cut={1 - build} rock={sail} lit={build} name="" /></g></g>
        </g>
        {stages.map(([t, k], i) => { const o = ramp(f, P(L, 'i04', k), P(L, 'i04', k) + 12, easeOutBack); return <g key={i} opacity={clamp01(o) * (1 - guar * 0.5)}><SvgPill x={360 + i * 400} y={860} text={`${i + 1}. ${t}`} size={30} c={GOLDL} /></g>; })}
        {guar > 0 && <g opacity={guar * (1 - ramp(f, A(L, 'i05b'), A(L, 'i05b', 14)))} transform="translate(1500,300)"><rect x={-260} y={-90} width={520} height={180} rx={20} fill="#163d2a" stroke={T.green} strokeWidth={4} />
          <text y={-20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.green}>REFUND GUARANTEE</text><text y={30} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={24} fill={T.text}>from the shipyard's bank</text></g>}
      </Svg>
      <Statement text="A $100 million superyacht — paid in stages." at={A(L, 'i04', 4)} out={A(L, 'i05', -4)} y={125} size={54} hi={['stages.']} />
      <Statement text="Lenders are cautious. Yachts can sail away." at={P(L, 'i05b', 0.35)} y={125} size={56} hi={['sail', 'away.']} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 10% a year
const Yachtrun: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = ramp(f, P(L, 'i06', 0.3), P(L, 'i06', 0.5), easeOut);
  const items: [string, number][] = [['CREW', 0.55], ['FUEL', 0.63], ['DOCKING', 0.7], ['INSURANCE', 0.78]];
  return (
    <AbsoluteFill>
      <Horizon top="#0e2240" mid="#2c5f7f" ground="#173b52" gy={700} stars={40} seed="yr" sea />
      <Svg><Water y={740} /><Yacht x={760} y={720} s={0.75} lit={0.9} />
        {items.map(([t, x], i) => { const o = ramp(f, P(L, 'i06', x), P(L, 'i06', x) + 12, easeOutBack); return <g key={i} opacity={clamp01(o)}><SvgPill x={1500} y={300 + i * 110} text={t} size={34} c="#2a3448" fg={T.text} /></g>; })}</Svg>
      <div style={{position: 'absolute', left: 200, top: 120, opacity: k}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: GOLDL}}>RULE OF THUMB</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>≈10% / year</div></div>
      <Big at={P(L, 'i06', 0.86)} x={960} y={880} text="$10 million a year — just to own it" color={GOLDL} size={50} />
      <Ill text="Illustrative · industry rule of thumb, real costs vary" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 depreciation + fractional/charter + spreadsheet
const Depreciate: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const dep = ramp(f, P(L, 'i91', 0.1), P(L, 'i91', 0.6), easeOut); const alt = ramp(f, A(L, 'i92'), A(L, 'i92', 20)); const sheet = ramp(f, A(L, 'i93'), A(L, 'i93', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="dp" />
      <AbsoluteFill style={{opacity: 1 - alt}}><Svg>
        <LineChart x={220} y={240} w={1100} h={520} pts={[[0, 1], [0.2, 0.82], [0.4, 0.7], [0.6, 0.6], [0.8, 0.53], [1, 0.47]]} p={dep} color={T.red} />
        <Jet x={1560} y={400} s={0.45} /><Yacht x={1560} y={650} s={0.35} />
        <text x={770} y={830} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.muted}>YEARS OF OWNERSHIP →</text>
      </Svg><Statement text="Not investments. Expensive tools and pleasures." at={P(L, 'i91', 0.6)} y={125} size={52} hi={['tools', 'pleasures.']} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: alt * (1 - sheet)}}><Svg>
        <g transform="translate(560,520)"><circle r={200} fill="#0f1626" stroke={GOLDL} strokeWidth={4} /><path d="M 0 0 L 0 -200 A 200 200 0 0 1 190 -60 Z" fill={GOLDL} opacity={0.85} />
          <Jet x={0} y={0} s={0.25} /><text y={260} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>FRACTIONAL · JET CARDS</text></g>
        <g transform="translate(1360,520)"><Yacht x={0} y={0} s={0.45} /><SvgPill x={0} y={-160} text="3 WEEKS / YEAR" size={28} /><text y={260} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>CHARTER</text></g>
      </Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: sheet}}><Svg><Tablet x={960} y={520} w={900} h={460}>
        {['Purchase', 'Pilots + crew', 'Fuel', 'Hangar', 'Maintenance', 'Depreciation'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'i93', 0.3) + i * 5, P(L, 'i93', 0.3) + i * 5 + 8)}><text x={-400} y={-170 + i * 62} fontFamily={F.mono} fontSize={30} fill={T.text}>{t}</text>
          <text x={400} y={-170 + i * 62} textAnchor="end" fontFamily={F.mono} fontSize={30} fill={i === 5 ? T.red : GOLDL}>{['$70.0M', '$1.2M/yr', '$1.1M/yr', '$0.3M/yr', '$0.8M/yr', '−$4M/yr'][i]}</text></g>)}
        <line x1={-400} y1={200} x2={400} y2={200} stroke={T.muted} strokeWidth={2} /></Tablet></Svg>
        <Statement text="Time is worth it to him — and he knows the price." at={A(L, 'i93', 4)} y={125} size={50} hi={['price.']} /><Ill text="Illustrative numbers" /></AbsoluteFill>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 a $2B rival + the stack
const Deal: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const segs = [
    {v: 0.6, c: '#3c78c8', label: 'HIS OWN MONEY', at: P(L, 'j02', 0.45)},
    {v: 0.5, c: '#45a98a', label: 'CO-INVESTORS', at: P(L, 'j02', 0.58)},
    {v: 0.9, c: '#a63a3a', label: 'LOANS · SECURED BY THE TARGET', at: P(L, 'j02', 0.72)}];
  return (
    <AbsoluteFill>
      <LuxBg seed="dl" />
      <Svg><Tower x={420} y={900} s={0.9} sign="RIVAL CO." lit={0.6} floors={9} /><text x={420} y={260} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={70} fill={T.text} opacity={ramp(f, P(L, 'j01', 0.6), P(L, 'j01', 0.7))}>$2B</text>
        <StackBar x={1000} y={900} w={260} h={620} segs={segs} total={2} size={30} />
        <g opacity={ramp(f, A(L, 'j02'), P(L, 'j02', 0.3)) * (1 - ramp(f, P(L, 'j02', 0.4), P(L, 'j02', 0.45)))}><rect x={1000} y={330} width={600} height={160} rx={20} fill="#2a1416" stroke={T.red} strokeWidth={4} /><text x={1300} y={428} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.red}>NOT FROM A BANK ACCOUNT</text></g></Svg>
      <DayTime text="2:00 PM" at={A(L, 'j01')} /><CaseTag text="FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 leveraged buyout: target carries the debt
const Deal2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const prof = ramp(f, P(L, 'j02b', 0.05), P(L, 'j02b', 0.25)); const lbo = ramp(f, P(L, 'j02b', 0.45), P(L, 'j02b', 0.55)); const carry = ramp(f, P(L, 'j02b', 0.65), P(L, 'j02b', 0.9), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="d2" />
      <Svg>
        <Tower x={960} y={900} s={1.0} sign="TARGET" lit={0.6} floors={8} />
        {Array.from({length: 6}).map((_, i) => { const u = ((f / 45 + i / 6) % 1); return <g key={i} opacity={prof * Math.sin(u * Math.PI)} transform={`translate(${960 + (i - 2.5) * 70},${400 - u * 160})`}><text textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.green}>$</text></g>; })}
        <Flow a={[1060, 360]} b={[1500, 420]} p={prof} c={T.green} arc={60} /><BankB x={1600} y={760} s={0.5} name="LENDER" c="#d4dbe6" o={prof} />
        {carry > 0 && <g transform={`translate(960,${560 - 0})`} opacity={carry}>{Array.from({length: 5}).map((_, i) => <rect key={i} x={-150} y={-480 + i * 46 + (1 - carry) * -200} width={300} height={40} rx={6} fill="#a63a3a" stroke="#1b1a22" strokeWidth={3} />)}
          <text y={-500 + (1 - carry) * -200} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.red}>DEBT</text></g>}
      </Svg>
      <Statement text="Leveraged buyout" at={P(L, 'j02b', 0.45)} out={P(L, 'j02b', 0.6)} y={125} size={76} hi={['Leveraged']} />
      {lbo <= 0 && <Statement text="Profits will have to repay the debt." at={A(L, 'j02b', 4)} y={125} size={56} hi={['repay']} />}
      <Lower at={P(L, 'j02b', 0.75)} kicker="The twist" text="The bought company carries the debt" color={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 Musk/Twitter (real)
const Musk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const after = ramp(f, A(L, 'j04'), A(L, 'j04', 24)); const lesson = ramp(f, A(L, 'j05'), A(L, 'j05', 20));
  const segA = [
    {v: 13, c: '#5f8ab8', label: 'BANK LOANS $13B', at: P(L, 'j03', 0.5)},
    {v: 21, c: '#3c78c8', label: 'HIS EQUITY $21B', at: P(L, 'j03', 0.6)},
    {v: 12.5, c: '#a63a3a', label: 'MARGIN LOAN $12.5B', at: P(L, 'j03', 0.75)}];
  const drop = ramp(f, P(L, 'j04', 0.05), P(L, 'j04', 0.25), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="mu" tint="111,214,255" />
      <Svg o={1 - lesson}>
        <g opacity={1 - after * 0.15}><StackBar x={460} y={900} w={240} h={620} segs={segA} total={46.5} size={28} /><text x={580} y={250} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>APRIL 2022 FILINGS</text></g>
        {after > 0 && <g opacity={after}>
          <g transform={`translate(${460 + 120},${330 - drop * 40})`} opacity={1 - drop}><line x1={-140} y1={-10} x2={140} y2={10} stroke={T.red} strokeWidth={10} /></g>
          <text x={1340} y={330} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>MARGIN LOAN DROPPED</text>
          {['+ OUTSIDE INVESTORS', '+ SOLD ≈$8.5B OF TESLA STOCK'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'j04', 0.3 + i * 0.25), P(L, 'j04', 0.3 + i * 0.25) + 12)}><SvgPill x={1340} y={460 + i * 140} text={t} size={34} c="#2a3448" fg={T.text} /></g>)}
          <text x={1340} y={820} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={GOLDL} opacity={ramp(f, P(L, 'j04', 0.8), P(L, 'j04', 0.9))}>Even the richest sell sometimes.</text></g>}
      </Svg>
      <Big at={A(L, 'j03', 6)} out={A(L, 'j04', -4)} x={1340} y={420} text="$44B" sub="Twitter · 2022" color={T.cyan} size={150} />
      {lesson > 0 && <AbsoluteFill style={{opacity: lesson}}><Statement text="At billions, even the richest rely on other people's money." at={A(L, 'j05', 2)} y={380} size={66} w={1600} hi={["other", "people's", 'money.']} /></AbsoluteFill>}
      <RealTag text="REAL CASE" />
      <Src text="SEC filings (Schedule 13D/A, April–May 2022); total funding ≈ $46.5B incl. fees" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 due diligence + regulators + settlement
const Dealroom: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const reg = ramp(f, A(L, 'j92'), A(L, 'j92', 20)); const settle = ramp(f, P(L, 'j92', 0.45), P(L, 'j92', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <Horizon top="#1a2240" mid="#3a4a6a" ground="#2a2a32" gy={880} seed="dr" />
      <Svg><rect x={260} y={740} width={1400} height={40} rx={12} fill="#5a3e2a" stroke="#1b1a22" strokeWidth={5} />
        {Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${380 + i * 190},${700 - (i % 2) * 20})`}><rect x={-60} y={-60} width={120} height={60} rx={6} fill="#f4f1ea" stroke="#1b1a22" strokeWidth={3} transform={`rotate(${(i % 3 - 1) * 5})`} /></g>)}
        {reg > 0 && <g opacity={reg * (1 - settle)}><BankB x={960} y={520} s={0.55} name="REGULATOR" c="#d4dbe6" /><SvgPill x={960} y={580} text="APPROVAL NEEDED" size={28} c={GOLDL} /></g>}
        {settle > 0 && <g opacity={ramp(f, P(L, 'j92', 0.45), P(L, 'j92', 0.5))}><Flow a={[400, 380]} b={[1520, 380]} p={settle} c={GOLDL} w={12} n={8} arc={100} /><text x={960} y={250} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={GOLDL}>BILLIONS · ONE DAY</text></g>}
      </Svg>
      <Person x={480} y={960} s={0.38} look={LAWYER} pose="type" mouth="flat" seed={21} />
      <Person x={960} y={960} s={0.38} look={ACCT} pose="point" mouth="flat" seed={22} />
      <Person x={1440} y={960} s={0.38} look={BANKER} pose="type" mouth="flat" seed={23} flip />
      <Statement text="Due diligence — months, and millions." at={A(L, 'j91', 4)} out={A(L, 'j92', -4)} y={125} size={60} hi={['Due', 'diligence']} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 who pays the bills? the family office
const Fo: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const off = ramp(f, A(L, 'l02'), A(L, 'l02', 24), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="fo" />
      <Svg o={off}><Tower x={960} y={900} s={1.1} sign="HALE FAMILY OFFICE" lit={0.8} floors={7} /><GoldDust n={30} seed="fod" /></Svg>
      <Statement text="Not Alexander." at={P(L, 'l01', 0.55)} out={A(L, 'l02', -4)} y={400} size={110} hi={['Not']} hiColor={T.red} />
      <Big at={P(L, 'l02', 0.6)} x={1520} y={300} text=">8,000" sub="single-family offices (2024)" color={GOLDL} size={110} />
      <Lower at={A(L, 'l02', 10)} out={P(L, 'l02', 0.55)} kicker="Family office" text="A private company that runs his money" color={GOLDL} />
      {off > 0.5 && <Src text="Deloitte Private, The Family Office Insights Series (2024)" />}
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 who does what
const Fo2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const roles: [string, number, string][] = [['ACCOUNTANTS', 0.03, 'pay staff + property taxes'], ['LAWYERS', 0.25, 'review every contract'], ['INVESTMENT TEAM', 0.42, 'run the portfolio'], ['TREASURY', 0.62, 'cash · currency · country · next week']];
  return (
    <AbsoluteFill>
      <LuxBg seed="f2" />
      <Svg>
        <g transform="translate(960,520)"><circle r={90} fill="#12182a" stroke={GOLDL} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={GOLDL}>OFFICE</text></g>
        {roles.map(([t, k, sub], i) => { const o = ramp(f, P(L, 'l03', k), P(L, 'l03', k) + 16, easeOutBack); const x = [420, 1500, 420, 1500][i], y = [300, 300, 760, 760][i];
          return <g key={i} opacity={clamp01(o)}><Flow a={[960, 520]} b={[x, y]} p={clamp01(o)} c={GOLDL} n={2} /><NodeBox x={x} y={y} w={520} h={140} label={t} sub={sub} c={GOLDL} glow={Math.abs(Math.sin(f / 20 + i))} /></g>; })}
      </Svg>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 dinner: signs a slip, approvals with a click
const Dinner: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const click = ramp(f, P(L, 'l04', 0.5), P(L, 'l04', 0.6));
  return (
    <AbsoluteFill>
      <Horizon top="#1a1020" mid="#4a2a3a" ground="#2a1a1e" gy={820} seed="dn" />
      <Svg><rect x={500} y={700} width={920} height={40} rx={10} fill="#5a2e2a" stroke="#1b1a22" strokeWidth={5} />
        {[700, 1220].map((x, i) => <g key={i}><circle cx={x} cy={690} r={40} fill="#f4f1ea" stroke="#1b1a22" strokeWidth={4} /><ellipse cx={x} cy={600 + Math.sin(f / 12 + i) * 4} rx={14} ry={24} fill="#ffcf6a" opacity={0.6} /></g>)}
        <g opacity={click}><Tablet x={1500} y={380} w={440} h={300}>
          {['JET · $63M', 'HOUSE DEPOSIT', 'YACHT STAGE 1', 'PAYROLL'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'l04', 0.6) + i * 8, P(L, 'l04', 0.6) + i * 8 + 8)}><rect x={-200} y={-120 + i * 62} width={400} height={50} rx={10} fill="#163d2a" />
            <text x={-180} y={-86 + i * 62} fontFamily={F.head} fontWeight={800} fontSize={22} fill={T.text}>{t}</text><text x={180} y={-86 + i * 62} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={24} fill={T.green}>APPROVE ✓</text></g>)}
        </Tablet></g></Svg>
      <Person x={760} y={940} s={0.44} look={ALEX} pose="give" mouth="smile" seed={24} />
      <Statement text="Big bills, paid by people he barely sees." at={P(L, 'l04', 0.35)} y={125} size={54} hi={['barely', 'sees.']} />
      <DayTime text="8:30 PM" at={A(L, 'l04')} /><CaseTag y={52} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 the office says no + Archegos tease
const Fo3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const no = ramp(f, P(L, 'l05', 0.15), P(L, 'l05', 0.25)); const tease = ramp(f, A(L, 'l06'), A(L, 'l06', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="f3" tint={tease > 0.5 ? '200,90,80' : '217,180,106'} />
      <AbsoluteFill style={{opacity: 1 - tease}}><Svg>
        <Painting x={560} y={480} s={0.7} variant="abstract" />
        <g transform="translate(560,800)"><rect x={-180} y={-40} width={360} height={80} rx={14} fill={GOLDL} stroke="#1b1a22" strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#1b1a22">AUCTION TONIGHT</text></g>
        {['Where will the money come from?', 'What does it do to the cash plan?'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'l05', 0.45 + i * 0.25), P(L, 'l05', 0.45 + i * 0.25) + 12)}><rect x={1000} y={340 + i * 180} width={780} height={120} rx={20} fill="#0f1626" stroke={GOLDL} strokeWidth={3} />
          <text x={1390} y={414 + i * 180} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>{t}</text></g>)}
      </Svg><Stamp x={560} y={320} at={P(L, 'l05', 0.2)} text="WAIT." color={T.red} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: tease}}><Svg>{Array.from({length: 9}).map((_, i) => <g key={i} transform={`translate(${300 + i * 165},${700 + Math.sin(i + f / 10) * 10})`}><rect x={-60} y={-260 + i * 24} width={120} height={260 - i * 24} fill="#a63a3a" stroke="#1b1a22" strokeWidth={3} opacity={0.4 + i * 0.06} /></g>)}</Svg>
        <Big at={A(L, 'l06', 6)} y={220} text="2021" sub="one family office's borrowing → a Wall Street blowup" color={T.red} size={150} />
        <Big at={P(L, 'l06', 0.8)} y={830} text="We'll get there." color={CHAMP} size={56} /></AbsoluteFill>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 cost of a family office + one view
const Fostaff: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const one = ramp(f, A(L, 'l92'), A(L, 'l92', 20));
  const team = [COO, ACCT, LAWYER, ADVISER, BANKER, CHEF, DRIVER, PILOT, CREW];
  return (
    <AbsoluteFill>
      <LuxBg seed="fs" />
      <AbsoluteFill style={{opacity: 1 - one}}>
        {team.map((lk, i) => <Person key={i} x={260 + i * 175} y={880 + (i % 2) * 30} s={0.27} look={lk} pose={i % 3 === 0 ? 'type' : 'down'} mouth="flat" seed={30 + i} flip={i > 4} />)}
        <Big at={P(L, 'l91', 0.25)} y={150} text="Millions a year" sub="to run a full single-family office" color={GOLDL} size={96} />
        <Lower at={P(L, 'l91', 0.7)} kicker="Smaller fortunes" text="share a multi-family office" color={GOLDL} y={420} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: one}}><Svg><Tablet x={960} y={540} w={1100} h={600}>
        {['ACCOUNTS', 'PROPERTIES', 'BILLS', 'LOANS', 'CASH PLAN', 'CURRENCIES'].map((t, i) => { const o = ramp(f, P(L, 'l92', 0.1 + i * 0.07), P(L, 'l92', 0.1 + i * 0.07) + 10, easeOutBack); const x = -360 + (i % 3) * 360, y = -150 + Math.floor(i / 3) * 260;
          return <g key={i} opacity={clamp01(o)} transform={`translate(${x},${y})`}><rect x={-160} y={-100} width={320} height={200} rx={18} fill="#14203a" stroke={GOLDL} strokeWidth={3} /><text y={-50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={CHAMP}>{t}</text>
            <polyline points={Array.from({length: 8}).map((_, j) => `${-130 + j * 37},${50 - 30 * Math.sin(j + i + f / 20)}`).join(' ')} fill="none" stroke={GOLDL} strokeWidth={4} /></g>; })}
      </Tablet></Svg><Statement text="One view of everything." at={A(L, 'l92', 2)} y={125} size={56} hi={['One', 'view']} /></AbsoluteFill>
      <CaseTag />
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {jetbuy: Jetbuy, jetrun: Jetrun, yacht: YachtS, yachtrun: Yachtrun, depreciate: Depreciate, deal: Deal, deal2: Deal2, musk: Musk, dealroom: Dealroom, fo: Fo, fo2: Fo2, dinner: Dinner, fo3: Fo3, fostaff: Fostaff};
export const _s3 = [Depth, Doc, ALEX_CASUAL, Clock, CardSvg, Bag, io, Card, Src, easeOut];
