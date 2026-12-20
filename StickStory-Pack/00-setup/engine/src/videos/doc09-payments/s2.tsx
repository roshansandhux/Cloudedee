// doc09 ch6 (Multimillion-Dollar Wire Transfers) + ch7 (Borrowing Against Stocks) + ch8 (Buying Mansions Without Selling).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {FlatMap} from '../../doc/Globe';
import {Shield, House, LineChart} from '../../doc/ins';
import {Doc} from '../../doc/div';
import {LuxBg, Horizon, Estate, Jet, VaultDoor, CoBox, CaseTag, RealTag, GOLDL, CHAMP, LAWYER} from '../../doc/rich';
import {ALEX, BANKER, ACCT, BankB, NodeBox, Flow, Gauge, StackBar, DayTime, Handset, Bag, SvgPill, GoldDust, Tablet, money} from '../../doc/pay';
import {SP, A, B, P, Big, Lower, Src, io, Ill, Card, Svg} from './common';

// ---------------------------------------------------------------- CH6 Fedwire
const Wire: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const st = ramp(f, A(L, 'f02'), A(L, 'f02', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="wi" tint="111,214,255" />
      <Svg>
        <BankB x={960} y={760} s={1.0} name="FEDERAL RESERVE" c="#d4dbe6" glow={1} lit={0.6} />
        {Array.from({length: 8}).map((_, i) => { const ang = (i / 8) * Math.PI * 2; const x = 960 + Math.cos(ang) * 720, y = 560 + Math.sin(ang) * 330;
          return <g key={i}><Flow a={[x, y]} b={[960, 520]} p={ramp(f, i * 6, i * 6 + 30)} c={i % 2 ? T.cyan : GOLDL} n={3} speed={1.4} /><BankB x={x} y={y + 50} s={0.18} name="" c="#c9c3b8" /></g>; })}
      </Svg>
      <Lower at={A(L, 'f01', 20)} out={A(L, 'f02', -4)} kicker="The backbone" text="Fedwire · run by the Federal Reserve" color={T.cyan} />
      {st > 0 && <div style={{position: 'absolute', left: 0, width: 1920, top: 110, textAlign: 'center', opacity: st}}>
        <div style={{display: 'flex', justifyContent: 'center', gap: 90}}>
          {[['PAYMENTS (2024)', '≈210M'], ['TOTAL VALUE', '>$1 QUADRILLION'], ['PER BUSINESS DAY', '≈$4.5T']].map(([k, v], i) => <div key={i} style={{opacity: ramp(f, P(L, 'f02', 0.1 + i * 0.3), P(L, 'f02', 0.1 + i * 0.3) + 12), textAlign: 'center', padding: '14px 26px', borderRadius: 16, background: 'rgba(6,9,16,0.7)'}}>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.cyan}}>{k}</div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 62, color: T.text}}>{v}</div></div>)}
        </div></div>}
      <Src text="Federal Reserve, Fedwire Funds Service annual statistics 2024" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 average $5M, final
const Wire2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fin = ramp(f, P(L, 'f03', 0.45), P(L, 'f03', 0.55));
  return (
    <AbsoluteFill>
      <LuxBg seed="w2" tint="111,214,255" />
      <Big at={A(L, 'f03', 4)} y={190} text=">$5,000,000" sub="average Fedwire payment" color={T.cyan} size={140} />
      {['NO CHARGEBACK', 'NO DISPUTE BUTTON', 'NO UNDO'].map((t, i) => { const o = ramp(f, P(L, 'f03', 0.5 + i * 0.13), P(L, 'f03', 0.5 + i * 0.13) + 10, easeOutBack);
        return <div key={i} style={{position: 'absolute', left: 260 + i * 480, top: 620, width: 440, textAlign: 'center', opacity: clamp01(o) * fin, transform: `scale(${0.7 + 0.3 * clamp01(o)})`, padding: '22px 10px', borderRadius: 18, background: '#2a1416', border: `2px solid ${T.red}`, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.red}}>{t}</div>; })}
      <Stamp x={960} y={880} at={P(L, 'f03', 0.85)} text="FINAL" color={T.red} />
      <Src text="Federal Reserve, Fedwire 2024 (average ≈ $5.40M)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 verification + call-back + deposit
const Verify: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const chk = (k: number) => ramp(f, P(L, 'f04', k), P(L, 'f04', k) + 12, easeOutBack);
  const call = ramp(f, A(L, 'f04b'), A(L, 'f04b', 20)); const dep = ramp(f, A(L, 'f03b'), A(L, 'f03b', 20)); const fly = ramp(f, P(L, 'f03b', 0.4), P(L, 'f03b', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="ve" tint="111,214,255" />
      <AbsoluteFill style={{opacity: 1 - call}}><Svg>
        {['VERIFY IDENTITY', 'CALL BACK ON A KNOWN NUMBER', 'SECOND APPROVAL', 'BIG CASH → GOV. REPORT'].map((t, i) => { const o = chk(0.12 + i * 0.2); return <g key={i} opacity={clamp01(o)} transform={`translate(960,${280 + i * 150})`}>
          <rect x={-470} y={-55} width={940} height={110} rx={20} fill="#0f1626" stroke={T.cyan} strokeWidth={3} /><circle cx={-400} r={32} fill={T.teal} /><text x={-400} y={13} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill="#0b0f18">✓</text>
          <text x={40} y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.text}>{t}</text></g>; })}
      </Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: call * (1 - dep)}}><Svg>
        <Handset x={520} y={500} s={1.1} ring={1} name="SELLER'S BANK" />
        <g transform="translate(1260,480)"><rect x={-330} y={-90} width={660} height={180} rx={20} fill="#0f1626" stroke={GOLDL} strokeWidth={4} />
          <text y={-24} textAnchor="middle" fontFamily={F.mono} fontSize={30} fill={CHAMP}>ACCOUNT NUMBER</text>
          <text y={40} textAnchor="middle" fontFamily={F.mono} fontSize={52} fill={T.text}>0042 7718 {f % 40 < 20 && ramp(f, P(L, 'f04b', 0.45), P(L, 'f04b', 0.5)) > 0.5 ? <tspan fill={T.red}>9</tspan> : '3'}190</text></g>
      </Svg><Statement text="One wrong digit. One fake email." at={P(L, 'f04b', 0.45)} y={780} size={58} hi={['wrong', 'fake']} hiColor={T.red} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: dep}}><Svg>
        <BankB x={380} y={820} s={0.55} name="HIS BANK" c="#e6d4a8" /><BankB x={1540} y={820} s={0.55} name="ESCROW AGENT'S BANK" c="#d4dbe6" />
        <Flow a={[460, 520]} b={[1460, 520]} p={fly} arc={160} c={GOLDL} w={8} />
        <g transform={`translate(${460 + fly * 1000},${520 - Math.sin(fly * Math.PI) * 160})`}><rect x={-80} y={-36} width={160} height={72} rx={12} fill={GOLDL} stroke="#1b1a22" strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#1b1a22">$7M</text></g>
      </Svg><Big at={P(L, 'f03b', 0.3)} y={140} text="Jet deposit: $7,000,000" sub="leaves at 10:00 · lands minutes later" color={GOLDL} size={70} />
        <DayTime text="10:00 AM" at={A(L, 'f03b')} /><CaseTag /></AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 business email compromise
const Fraud: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const red = ramp(f, P(L, 'f05', 0.5), P(L, 'f05', 0.6));
  return (
    <AbsoluteFill>
      <LuxBg seed="fr" tint="200,90,80" />
      <Svg><Tablet x={620} y={520} w={680} h={440} rot={-2}>
        <text x={-310} y={-170} fontFamily={F.head} fontWeight={800} fontSize={22} fill={T.muted}>From: accounts@se11er-bank.co</text>
        <text x={-310} y={-120} fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>URGENT: new wiring details</text>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-310} y={-80 + i * 40} width={560 - i * 60} height={16} rx={8} fill="#2a3448" />)}
        <rect x={-310} y={90} width={400} height={60} rx={10} fill={red > 0.5 ? '#5a1e22' : '#1f3d5a'} /><text x={-110} y={130} textAnchor="middle" fontFamily={F.mono} fontSize={26} fill={T.text}>ACCT 9981-XXXX</text>
      </Tablet>
        <circle cx={420} cy={520} r={0} /><text x={830} y={390} fontFamily={F.head} fontWeight={900} fontSize={60} fill={T.red} opacity={red}>FAKE</text></Svg>
      <Big at={P(L, 'f05', 0.2)} x={1440} y={330} text="$2.77B" sub="lost to business email compromise, 2024" color={T.red} size={120} />
      <RealTag text="REAL DATA" />
      <Src text="FBI Internet Crime Complaint Center (IC3), 2024 Internet Crime Report" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 SWIFT + correspondent banks
const Swift: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = (x: number) => ramp(f, P(L, 'f06', x), P(L, 'f06', x) + 30, easeOut); const slow = ramp(f, A(L, 'f07'), A(L, 'f07', 20));
  const pts: [number, number, string][] = [[300, 560, 'NEW YORK'], [760, 420, 'CORRESPONDENT'], [1180, 620, 'CORRESPONDENT'], [1620, 480, 'ZURICH']];
  return (
    <AbsoluteFill>
      <LuxBg seed="sw" tint="111,214,255" />
      <Svg>
        {pts.slice(0, -1).map((p, i) => <Flow key={i} a={[p[0], p[1]]} b={[pts[i + 1][0], pts[i + 1][1]]} p={k(0.2 + i * 0.2)} arc={80} c={i === 1 ? GOLDL : T.cyan} />)}
        {pts.map(([x, y, t], i) => <g key={i} opacity={i === 0 ? 1 : k(0.1 + i * 0.2)}><BankB x={x} y={y + 60} s={0.3} name="" c={i === 3 ? '#e6d4a8' : '#c9c3b8'} glow={slow > 0 ? Math.abs(Math.sin(f / 12 + i)) : 0} />
          <text x={x} y={y + 110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={CHAMP}>{t}</text>
          {slow > 0 && i > 0 && <text x={x} y={y - 80} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill={T.teal} opacity={slow}>CHECK ✓</text>}</g>)}
        <g transform="translate(980,300)" opacity={k(0.55)}><circle r={46} fill="#0f1626" stroke={GOLDL} strokeWidth={4} /><text y={-6} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={GOLDL}>$→€</text><text y={26} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={16} fill={CHAMP}>CONVERT</text></g>
      </Svg>
      <Lower at={A(L, 'f06', 10)} out={A(L, 'f07', -4)} kicker="Abroad" text="SWIFT messages + correspondent banks" color={T.cyan} />
      <Big at={A(L, 'f07', 4)} y={800} text="A day or more" sub="every bank may check it again" color={T.teal} size={74} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 follow one wire
const Wirepath: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const s = (id: string, k: number) => ramp(f, P(L, id, k), P(L, id, k) + 16, easeOutBack);
  const steps: [string, string, number][] = [['LOG IN', 'secure system', s('f91', 0.12)], ['2 APPROVERS', 'four eyes', s('f91', 0.32)], ['BANK CHECKS', 'account · amount · sanctions', s('f91', 0.6)], ['FEDWIRE', 'Fed moves the money', s('f92', 0.1)], ['ESCROW CREDITED', 'receiving bank', s('f92', 0.65)], ['CONFIRMATION #', 'minutes later', s('f93', 0.1)]];
  const cam = Math.max(0, steps.filter((x) => x[2] > 0.5).length - 1);
  return (
    <AbsoluteFill>
      <LuxBg seed="wp" tint="111,214,255" />
      <Depth ks={[[0, 600, 540, 1.1], [A(L, 'f92'), 960, 540, 1.0], [d, 1300, 540, 1.1]]} layers={[
        {depth: 1, node: <Svg>
          {steps.map(([t, sub, o], i) => { const x = 220 + i * 300, y = 540 + (i % 2 ? 110 : -110);
            return <g key={i} opacity={clamp01(o)}>
              {i > 0 && <Flow a={[220 + (i - 1) * 300, 540 + ((i - 1) % 2 ? 110 : -110)]} b={[x, y]} p={clamp01(o)} c={i >= 3 ? GOLDL : T.cyan} />}
              <g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * clamp01(o)})`}><circle r={90} fill="#0f1626" stroke={i === cam ? '#fff' : i >= 3 ? GOLDL : T.cyan} strokeWidth={i === cam ? 6 : 4} />
                <text y={-6} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={i === 5 ? 22 : 24} fill={T.text}>{t}</text>
                <text y={26} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={14} fill={CHAMP}>{sub}</text>
                <text y={-110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={GOLDL}>{i + 1}</text></g></g>; })}
        </Svg>},
      ]} />
      <Big at={P(L, 'f93', 0.45)} y={820} text="$7M across the country. No bill touched." color={GOLDL} size={56} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 borrow, don't sell: SBL
const Sbl: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pl = ramp(f, P(L, 'g02', 0.3), P(L, 'g02', 0.5), easeOut); const ln = ramp(f, P(L, 'g02', 0.65), P(L, 'g02', 0.85), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="sb" />
      <Svg>
        <g transform={`translate(${420 + pl * 260},560)`}>{Array.from({length: 8}).map((_, i) => <g key={i} transform={`translate(${(i % 4) * 60 - 90},${-Math.floor(i / 4) * 60 + 40})`}><rect x={-26} y={-26} width={52} height={52} rx={8} fill="#3c78c8" stroke="#1b1a22" strokeWidth={3} /></g>)}
          <text y={140} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>$200M PLEDGED</text></g>
        <VaultDoor x={960} y={540} r={170} open={0.15 + pl * 0.4} spin={f * 0.8} glow={pl} />
        <g opacity={ln} transform={`translate(${960 + ln * 520},560)`}><Bag x={0} y={60} s={1.1} label="$70M" /><text y={140} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={GOLDL}>LOAN</text></g>
      </Svg>
      <Statement text="He won't sell. He'll borrow against them." at={A(L, 'g01', 4)} out={A(L, 'g02', -4)} y={125} size={60} hi={['borrow']} />
      <Statement text="Securities-backed loan" at={A(L, 'g02', 2)} y={125} size={70} hi={['Securities-backed']} />
      <DayTime text="9:30 AM" at={A(L, 'g01')} /><CaseTag text="FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS" y={52} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 keeps shares, pays 5% + why banks like it
const Sbl2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const rise = ramp(f, P(L, 'g03', 0.1), P(L, 'g03', 0.3)); const int = ramp(f, P(L, 'g03', 0.45), P(L, 'g03', 0.6)); const bank = ramp(f, A(L, 'g03b'), A(L, 'g03b', 20));
  const yrs = Math.min(5, Math.floor(ramp(f, P(L, 'g03', 0.6), B(L, 'g03'), (x) => x) * 5.99));
  return (
    <AbsoluteFill>
      <LuxBg seed="s2" />
      <AbsoluteFill style={{opacity: 1 - bank}}><Svg>
        <LineChart x={160} y={260} w={720} h={420} pts={[[0, 0.3], [0.2, 0.36], [0.4, 0.33], [0.6, 0.48], [0.8, 0.55], [1, 0.66]]} p={rise} color={T.green} />
        <text x={520} y={740} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.text}>he still owns the upside</text>
        <g opacity={int} transform="translate(1380,500)"><text y={-160} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={CHAMP}>INTEREST · 5% A YEAR</text>
          {Array.from({length: 5}).map((_, i) => <g key={i} opacity={i < yrs ? 1 : 0.2} transform={`translate(${(i - 2) * 110},0)`}><Bag x={0} y={60} s={0.45} label="$3.5M" c={i < yrs ? GOLDL : '#5a5040'} /><text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} fill={T.muted}>YR {i + 1}</text></g>)}
          <text y={200} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill={T.text}>${(3.5 * yrs).toFixed(1)}M paid</text></g>
      </Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: bank}}><Svg><BankB x={960} y={820} s={0.9} name="LENDING BANK" c="#e6d4a8" glow={1} />
        {['SELLABLE COLLATERAL', 'LOW LOSSES', 'CLIENT STAYS'].map((t, i) => { const o = ramp(f, P(L, 'g03b', 0.15 + i * 0.27), P(L, 'g03b', 0.15 + i * 0.27) + 14, easeOutBack); return <g key={i} opacity={clamp01(o)}><SvgPill x={420 + i * 540} y={250} text={t} size={34} c="#2a3448" fg={T.text} /></g>; })}</Svg>
        <Statement text="Why do banks like these loans?" at={A(L, 'g03b', 2)} out={P(L, 'g03b', 0.15)} y={125} size={58} hi={['banks']} /></AbsoluteFill>
      <CaseTag text="FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 LTV 35%, regulator warnings, rules
const Ltv: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'g04', 0.3), P(L, 'g04', 0.8), easeOut); const warn = ramp(f, A(L, 'g05'), A(L, 'g05', 20)); const rules = ramp(f, A(L, 'g05b'), A(L, 'g05b', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="lt" tint={warn > 0.5 && rules < 0.5 ? '200,90,80' : '217,180,106'} />
      <Svg>
        <g transform={`translate(${760 - warn * 260},${620}) scale(${1 - warn * 0.3})`} opacity={1 - rules}><Gauge x={0} y={0} r={280} v={35 * g} limit={50} /></g>
        <g opacity={1 - warn}><text x={1520} y={380} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>$70M loan</text><text x={1520} y={440} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.muted}>÷ $200M collateral</text>
          <text x={1520} y={540} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={80} fill={GOLDL}>= 35%</text></g>
        {warn > 0 && rules < 1 && <g opacity={warn * (1 - rules)}>{['RATES CAN CHANGE', 'MORE COLLATERAL', 'SHARES SOLD — MAYBE WITHOUT NOTICE'].map((t, i) => { const o = ramp(f, P(L, 'g05', 0.1 + i * 0.25), P(L, 'g05', 0.1 + i * 0.25) + 12, easeOutBack);
          return <g key={i} opacity={clamp01(o)} transform={`translate(1240,${330 + i * 150})`}><rect x={-20} y={-50} width={640} height={100} rx={18} fill="#2a1416" stroke={T.red} strokeWidth={4} /><text x={300} y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={i === 2 ? 26 : 34} fill={T.red}>{t}</text></g>; })}</g>}
        {rules > 0 && <g opacity={rules}>
          <g transform="translate(560,560)"><rect x={-220} y={-160} width={440} height={320} rx={24} fill="#0f1626" stroke={T.red} strokeWidth={4} /><polyline points="-150,60 -60,0 30,30 140,-80" fill="none" stroke={T.green} strokeWidth={8} /><line x1={-180} y1={-130} x2={180} y2={130} stroke={T.red} strokeWidth={14} /><text y={210} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>MORE STOCKS ✕</text></g>
          {['HOUSES', 'TAXES', 'A JET'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'g05b', 0.5 + i * 0.12), P(L, 'g05b', 0.5 + i * 0.12) + 10)}><SvgPill x={1300} y={380 + i * 140} text={t + ' ✓'} size={44} c="#163d2a" fg={T.green} /></g>)}</g>}
      </Svg>
      <Statement text="Loan-to-value ratio" at={A(L, 'g04', 2)} out={A(L, 'g05', -4)} y={125} size={64} hi={['Loan-to-value']} />
      {warn > 0 && rules <= 0 && <Src text="FINRA Investor Insights / SEC Investor Alert on securities-backed lines of credit" />}
      <CaseTag text="FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 Ellison pledged shares (real)
const Ellison: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const n = ramp(f, P(L, 'g06', 0.3), P(L, 'g06', 0.6), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="el" />
      <div style={{position: 'absolute', left: 220, top: 230, width: 640, height: 640, background: '#f4f1ea', border: '4px solid #1b1a22', borderRadius: 8, transform: `rotate(-2deg) translateY(${(1 - ramp(f, 0, 20)) * 40}px)`, padding: 40, boxSizing: 'border-box', fontFamily: F.mono, color: '#2a2a33'}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30}}>PROXY STATEMENT · 2026</div>
        <div style={{fontSize: 18, marginTop: 6, color: '#6a6458'}}>Security ownership of certain beneficial owners</div>
        {Array.from({length: 7}).map((_, i) => <div key={i} style={{height: 14, width: `${90 - i * 7}%`, background: '#d8d1c2', borderRadius: 7, marginTop: 22}} />)}
        <div style={{marginTop: 30, padding: '12px 14px', background: `rgba(242,184,75,${0.25 + 0.35 * n})`, border: `3px solid ${GOLDL}`, fontSize: 22, fontWeight: 700}}>…approximately 413 million shares pledged to secure personal indebtedness…</div>
      </div>
      <div style={{position: 'absolute', left: 1000, top: 330}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: GOLDL}}>LARRY ELLISON · ORACLE</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text}}><Counter f0={P(L, 'g06', 0.3)} f1={P(L, 'g06', 0.6)} to={413} fmt={(v) => '≈' + Math.round(v) + 'M'} /></div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: CHAMP}}>Oracle shares pledged</div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.muted, marginTop: 14}}>to secure personal loans for outside ventures</div>
      </div>
      <RealTag text="REAL FILING" />
      <Src text="Oracle Corporation, 2026 definitive proxy statement (SEC filing)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 the bet: 7% vs 5%, 3%, fall
const Sblmath: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const s1 = ramp(f, P(L, 'g91', 0.2), P(L, 'g91', 0.5), easeOut); const s2 = ramp(f, A(L, 'g92'), P(L, 'g92', 0.4), easeOut); const s3 = ramp(f, P(L, 'g92', 0.5), P(L, 'g92', 0.8), easeOut); const end = ramp(f, A(L, 'g93'), A(L, 'g93', 20));
  const bar = (x: number, v: number, c: string, t: string, o: number) => <g opacity={o} transform={`translate(${x},780)`}><rect x={-80} y={v >= 0 ? -v * 60 : 0} width={160} height={Math.abs(v) * 60} rx={8} fill={c} stroke="#1b1a22" strokeWidth={4} />
    <text y={v >= 0 ? -v * 60 - 20 : Math.abs(v) * 60 + 44} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>{(v > 0 ? '+' : '') + v + '%'}</text><text y={v >= 0 ? 50 : -20} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={CHAMP}>{t}</text></g>;
  return (
    <AbsoluteFill>
      <LuxBg seed="sm" tint={s3 > 0.5 ? '200,90,80' : '217,180,106'} />
      <Svg o={1 - end}>
        <line x1={160} y1={780} x2={1760} y2={780} stroke={T.muted} strokeWidth={3} />
        {bar(330, 7 * s1, '#45a98a', 'GROWTH', s1)}{bar(530, -5 * s1, '#a63a3a', 'LOAN', s1)}
        <text x={430} y={300} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={GOLDL} opacity={s1}>+2% · the bet</text>
        {bar(880, 3 * s2, '#45a98a', 'GROWTH', s2)}{bar(1080, -5 * s2, '#a63a3a', 'LOAN', s2)}
        <text x={980} y={300} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={T.red} opacity={s2}>−2%</text>
        {bar(1430, -10 * s3 * 0.5, '#a63a3a', 'FALL', s3)}{bar(1630, -5 * s3, '#a63a3a', 'LOAN', s3)}
        <text x={1530} y={300} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={46} fill={T.red} opacity={s3}>loses twice</text>
      </Svg>
      <AbsoluteFill style={{opacity: end}}><Statement text="Borrowing doesn't create wealth. It magnifies whatever happens next." at={A(L, 'g93', 2)} y={380} size={70} w={1600} hi={['magnifies']} /></AbsoluteFill>
      <Ill text="Illustrative returns · not a forecast" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 the house next door, mortgage anyway
const Mansion: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tag = ramp(f, P(L, 'h01', 0.6), P(L, 'h01', 0.75), easeOutBack); const mort = ramp(f, A(L, 'h02'), A(L, 'h02', 20));
  return (
    <AbsoluteFill>
      <Horizon top="#7fb2d9" mid="#f4e8d4" ground="#2f6fa8" gy={760} sun={[1600, 220, 60]} sunC="#fff1c4" seed="mn" sea />
      <Depth ks={[[0, 960, 540, 1.0], [d, 1100, 520, 1.12]]} layers={[
        {depth: 1, node: <Svg><rect x={0} y={760} width={1920} height={80} fill="#e8d6a8" /><Estate x={560} y={780} s={0.85} kind="cliff" lit={0.2} /><Estate x={1320} y={780} s={0.85} kind="villa" />
          <g transform={`translate(1320,420) rotate(${-6 + Math.sin(f / 15) * 2}) scale(${clamp01(tag)})`}><rect x={-150} y={-60} width={300} height={120} rx={12} fill="#fff" stroke="#1b1a22" strokeWidth={6} /><text y={-10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.red}>FOR SALE</text><text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#1b1a22">$40M</text></g>
          <text x={560} y={860} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#1b1a22">HIS HOUSE</text></Svg>},
      ]} />
      {mort > 0 && <div style={{position: 'absolute', left: 140, top: 140, opacity: mort, display: 'flex', gap: 40}}>
        {[['MORTGAGE', 'e.g. 6–7%', T.red], ['HIS MONEY INVESTED', 'might earn more', T.green]].map(([k, v, c], i) => <div key={i} style={{padding: '20px 30px', borderRadius: 18, background: 'rgba(6,9,16,0.78)', border: `2px solid ${c}`, opacity: ramp(f, P(L, 'h02', 0.3 + i * 0.3), P(L, 'h02', 0.3 + i * 0.3) + 12)}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: c}}>{k}</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}>{v}</div></div>)}</div>}
      <DayTime text="11:00 AM" at={A(L, 'h01')} /><CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 escrow + checks
const Escrow: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const inb = ramp(f, P(L, 'h03', 0.2), P(L, 'h03', 0.4), easeOut); const out = ramp(f, P(L, 'h03', 0.8), P(L, 'h03', 0.95), easeOut); const chk = ramp(f, A(L, 'h03b'), A(L, 'h03b', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="es" />
      <Svg>
        <g transform="translate(300,560)"><Bag x={0} y={80} s={1} label="$40M" o={1 - inb} /><text y={160} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>BUYER</text></g>
        <g transform="translate(960,560)"><rect x={-200} y={-180} width={400} height={300} rx={26} fill="#0f1626" stroke={GOLDL} strokeWidth={5} /><text y={-120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={GOLDL}>ESCROW</text>
          <text y={-80} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={20} fill={CHAMP}>neutral third party</text>
          <Bag x={0} y={80} s={0.9} label="$40M" o={inb * (1 - out)} /></g>
        <g transform="translate(1620,620)"><House x={0} y={0} s={0.7} /><text y={100} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>SELLER</text><Bag x={0} y={-160} s={0.6} label="$" o={out} /></g>
        <Flow a={[380, 560]} b={[760, 560]} p={inb} c={GOLDL} /><Flow a={[1160, 560]} b={[1540, 520]} p={out} c={GOLDL} />
        {chk > 0 && <g opacity={chk}>{['TITLE SEARCH', 'INSPECTION', 'TITLE INSURANCE'].map((t, i) => { const o = ramp(f, P(L, 'h03b', 0.15 + i * 0.25), P(L, 'h03b', 0.15 + i * 0.25) + 12, easeOutBack); return <g key={i} opacity={clamp01(o)}><SvgPill x={500 + i * 460} y={260} text={t + ' ✓'} size={32} c="#163d2a" fg={T.green} /></g>; })}</g>}
      </Svg>
      <Statement text="Only then does ownership change hands." at={P(L, 'h03', 0.82)} out={A(L, 'h03b', -4)} y={830} size={52} hi={['ownership']} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 bought by an LLC / trust + GTOs
const Llc: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const box = ramp(f, P(L, 'h04', 0.1), P(L, 'h04', 0.3), easeOutBack); const gto = ramp(f, A(L, 'h05'), A(L, 'h05', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="ll" />
      <Svg>
        <g opacity={1 - gto * 0.7}>
          <CoBox x={960} y={560} w={420} h={320} label="OCEANFRONT LLC" lid={0} xray={1} hit={0}><Estate x={0} y={60} s={0.4} kind="villa" /></CoBox>
          <g transform={`translate(${960},${230}) scale(${clamp01(box)})`}><circle r={60} fill="#12182a" stroke={GOLDL} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={GOLDL}>A.H.</text></g>
          <line x1={960} y1={290} x2={960} y2={400} stroke={GOLDL} strokeWidth={4} strokeDasharray="8 8" />
          {['PRIVACY', 'EASIER INHERITANCE', 'RISKS KEPT SEPARATE'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'h04', 0.5 + i * 0.15), P(L, 'h04', 0.5 + i * 0.15) + 12)}><SvgPill x={i === 0 ? 400 : i === 1 ? 1520 : 960} y={i === 2 ? 900 : 560} text={t} size={30} c="#2a3448" fg={T.text} /></g>)}
        </g>
        {gto > 0 && <g opacity={gto} transform="translate(960,560)"><rect x={-520} y={-170} width={1040} height={340} rx={24} fill="#0f1626" stroke={T.cyan} strokeWidth={4} />
          <text y={-90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.cyan}>GEOGRAPHIC TARGETING ORDERS</text>
          <text y={-20} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={32} fill={T.text}>title companies in some US cities must report</text>
          <text y={30} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={32} fill={T.text}>who is really behind all-cash buys by companies</text>
          <text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={GOLDL}>?  →  REAL OWNER</text></g>}
      </Svg>
      <Statement text="The buyer often isn't Alexander at all." at={A(L, 'h04', 2)} out={A(L, 'h05', -4)} y={125} size={56} hi={["isn't"]} />
      {gto > 0 && <Src text="FinCEN Geographic Targeting Orders (residential real estate)" />}
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 carrying costs
const Carry: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const segs = [
    {v: 3, c: '#c96a4a', label: 'PROPERTY TAX', at: P(L, 'h91', 0.3)}, {v: 1.5, c: '#5f8ab8', label: 'INSURANCE', at: P(L, 'h91', 0.7)},
    {v: 1.2, c: '#8a5a9a', label: 'STAFF', at: P(L, 'h91', 0.78)}, {v: 1, c: '#45a98a', label: 'SECURITY', at: P(L, 'h91', 0.84)}, {v: 1.3, c: '#c9a24a', label: 'REPAIRS', at: P(L, 'h91', 0.9)}];
  const rule = ramp(f, A(L, 'h92'), A(L, 'h92', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="ca" />
      <Svg><g opacity={1 - rule * 0.6}><Estate x={460} y={760} s={0.8} kind="villa" lit={0.3} /><StackBar x={1000} y={880} w={240} h={620} segs={segs} size={30} /></g></Svg>
      <Statement text="Costs most buyers forget." at={A(L, 'h91', 2)} out={A(L, 'h92', -4)} y={125} size={56} hi={['forget.']} />
      {rule > 0 && <div style={{position: 'absolute', left: 0, width: 1920, top: 300, textAlign: 'center', opacity: rule}}>
        <div style={{display: 'inline-block', padding: '30px 60px', borderRadius: 26, background: 'rgba(6,9,16,0.85)', border: `2px solid ${GOLDL}`}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: GOLDL}}>RULE OF THUMB · 1–2% A YEAR</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text, opacity: ramp(f, P(L, 'h92', 0.45), P(L, 'h92', 0.55))}}>$400K–$800K</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: CHAMP, opacity: ramp(f, P(L, 'h92', 0.7), P(L, 'h92', 0.8))}}>every year · before anyone lives in it</div></div></div>}
      <Ill text="Illustrative · costs vary widely by location" />
    </AbsoluteFill>
  );
};

export const SCENES2: Record<string, React.FC<SP>> = {wire: Wire, wire2: Wire2, verify: Verify, fraud: Fraud, swift: Swift, wirepath: Wirepath, sbl: Sbl, sbl2: Sbl2, ltv: Ltv, ellison: Ellison, sblmath: Sblmath, mansion: Mansion, escrow: Escrow, llc: Llc, carry: Carry};
export const _s2 = [FlatMap, Shield, Doc, Jet, LAWYER, ALEX, BANKER, ACCT, NodeBox, Handset, GoldDust, money, io, Card, Stamp, easeOut];
