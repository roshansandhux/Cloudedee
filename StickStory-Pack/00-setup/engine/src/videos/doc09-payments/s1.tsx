// doc09 ch3 (What Billionaire Bank Accounts Look Like) + ch4 (Private Banking) + ch5 (Do Billionaires Use Credit Cards?).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Coin, Shield} from '../../doc/ins';
import {LuxBg, Horizon, Estate, Jet, Yacht, Painting, Tower, CaseTag, RealTag, GOLDL, CHAMP, ADVISER, LAWYER} from '../../doc/rich';
import {ALEX, ALEX_CASUAL, BANKER, BARISTA, CardSvg, Terminal, BankB, NodeBox, Flow, Layers, Clock, DayTime, Handset, Bag, SvgPill, GoldDust, Tablet} from '../../doc/pay';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, Card, Svg} from './common';

// ---------------------------------------------------------------- CH3 dozens of accounts
const Accts: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const groups: [string, string, number][] = [['OPERATING', '#5f8ab8', 0.02], ['BROKERAGE', '#45a98a', 0.16], ['PROPERTY LLCs', '#c9a24a', 0.34], ['TRUSTS', '#8a5a9a', 0.5], ['HOUSEHOLDS', '#d97a6a', 0.62], ['ABROAD', '#6fd6ff', 0.8]];
  const pages = ramp(f, A(L, 'c02b'), B(L, 'c02b'), (x) => x);
  return (
    <AbsoluteFill>
      <LuxBg seed="ac" />
      <Depth ks={[[0, 960, 540, 1.1], [A(L, 'c02'), 960, 540, 1.0], [A(L, 'c02b'), 960, 560, 0.95], [d, 960, 560, 1.0]]} layers={[
        {depth: 1, node: <Svg>
          <circle cx={960} cy={540} r={86} fill="#12182a" stroke={GOLDL} strokeWidth={5} /><text x={960} y={556} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={GOLDL}>A.H.</text>
          {groups.map(([t, c, k], i) => { const o = ramp(f, P(L, 'c02', k), P(L, 'c02', k) + 18, easeOutBack); const ang = -Math.PI / 2 + (i / groups.length) * Math.PI * 2; const R = 330 * clamp01(o);
            const x = 960 + Math.cos(ang) * R * 1.5, y = 540 + Math.sin(ang) * R;
            return <g key={i} opacity={clamp01(o)}><line x1={960} y1={540} x2={x} y2={y} stroke={c} strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-f} />
              {Array.from({length: 4}).map((_, j) => <rect key={j} x={x - 90 + j * 8} y={y - 40 + j * 6} width={180} height={70} rx={10} fill="#0e1626" stroke={c} strokeWidth={3} />)}
              <text x={x + 12} y={y + 16} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill={T.text}>{t}</text></g>; })}
        </Svg>},
      ]} />
      <Statement text="Not one account. Dozens." at={A(L, 'c01', 2)} out={A(L, 'c02b', -6)} y={880} size={64} hi={['Dozens.']} />
      {pages > 0 && <div style={{position: 'absolute', left: 1440, top: 640, opacity: ramp(f, A(L, 'c02b'), A(L, 'c02b', 14))}}>
        {Array.from({length: 8}).map((_, i) => <div key={i} style={{position: 'absolute', left: i * 4, top: -i * 6 - pages * i * 10, width: 300, height: 380, background: '#f4f1ea', border: '3px solid #1b1a22', borderRadius: 6, transform: `rotate(${(i % 3 - 1) * 3}deg)`}} />)}
        <div style={{position: 'absolute', left: 0, top: 400, width: 320, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: GOLDL}}>HUNDREDS OF PAGES</div>
      </div>}
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 cash parked in T-bills / MMF
const Tbill: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = ramp(f, P(L, 'c03', 0.25), P(L, 'c03', 0.45), easeOut); const r = ramp(f, P(L, 'c03', 0.75), P(L, 'c03', 0.85));
  return (
    <AbsoluteFill>
      <LuxBg seed="tb" />
      <Svg>
        <Bag x={480} y={720} s={1.2} label="CASH" />
        <Flow a={[560, 560]} b={[1000, 460]} p={k} arc={80} c="#7fdc7a" />
        <g transform="translate(1260,480)" opacity={k}>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 18 - 18},${i * -16 + 16})`}><rect x={-260} y={-140} width={520} height={280} rx={16} fill="#eef2e6" stroke="#1b1a22" strokeWidth={5} /></g>)}
          <rect x={-240} y={-110} width={480} height={220} rx={10} fill="none" stroke="#5a7a5a" strokeWidth={4} />
          <text y={-40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#2f4a2f">U.S. TREASURY BILL</text>
          <text y={20} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={26} fill="#3a4a3a">matures in weeks · earns interest</text>
          <text y={76} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#2f4a2f">+ MONEY MARKET FUNDS</text>
        </g>
        {Array.from({length: 6}).map((_, i) => { const u = ((f / 50 + i / 6) % 1); return <text key={i} x={1060 + i * 90} y={700 - u * 200} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#7fdc7a" opacity={k * Math.sin(u * Math.PI)}>+%</text>; })}
      </Svg>
      <Big at={P(L, 'c03', 0.75)} y={810} text="Spendable in 1–2 days" color="#7fdc7a" size={70} />
      {r < 0 && null}
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 FDIC $250k
const Fdic: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const big = ramp(f, P(L, 'c04', 0.35), P(L, 'c04', 0.55), easeOut); const spread = ramp(f, P(L, 'c04', 0.6), P(L, 'c04', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="fd" tint="111,214,255" />
      <Svg>
        <Shield x={520} y={520} s={1.3} c={T.teal} check={0} label="$250,000" />
        <text x={520} y={800} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>DEPOSIT INSURANCE</text>
        <g transform={`translate(1300,${560})`}>
          <rect x={-40} y={-30 - big * 300} width={80} height={30 + big * 300} rx={8} fill={GOLDL} stroke="#1b1a22" strokeWidth={4} opacity={1 - spread} />
          <rect x={-40} y={-30} width={80} height={30} fill={T.teal} stroke="#1b1a22" strokeWidth={4} opacity={1 - spread} />
          {spread > 0 && [0, 1, 2, 3].map((i) => <g key={i} opacity={spread} transform={`translate(${(i - 1.5) * 170 * spread},${80})`}><BankB x={0} y={0} s={0.28} name="" c="#d9d3c6" />
            <rect x={-30} y={-180} width={60} height={50} rx={6} fill={i === 3 ? '#e9e4c8' : GOLDL} stroke="#1b1a22" strokeWidth={3} /><text y={-148} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={14} fill="#1b1a22">{i === 3 ? 'T-BILLS' : 'BANK'}</text></g>)}
        </g>
      </Svg>
      <Statement text="Spread across banks — and parked in government debt." at={P(L, 'c04', 0.62)} y={125} size={50} hi={['government', 'debt.']} />
      <Src text="FDIC: $250,000 per depositor, per bank, per ownership category" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 liquidity
const Liquid: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = ramp(f, A(L, 'c05'), P(L, 'c05', 0.3)); const co = ramp(f, P(L, 'c05', 0.4), P(L, 'c05', 0.55)); const sl = ramp(f, P(L, 'c05', 0.6), B(L, 'c05'), (x) => x);
  return (
    <AbsoluteFill>
      <LuxBg seed="li" />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 140, textAlign: 'center', opacity: w}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text, letterSpacing: 4}}>LIQUIDITY</div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 38, color: CHAMP}}>how fast something becomes money you can spend</div>
      </div>
      <Svg o={co}>
        <Tower x={600} y={920} s={0.8} sign="HALE SOFTWARE" lit={0.6} />
        <g transform="translate(1200,700)"><rect x={-60} y={-60} width={560} height={120} rx={60} fill="#1a2132" stroke={GOLDL} strokeWidth={4} />
          <rect x={-56} y={-56} width={552 * sl} height={112} rx={56} fill={GOLDL} opacity={0.7} />
          <text x={220} y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>{sl < 0.5 ? 'converting…' : 'MONTHS'}</text></g>
        <polyline points={Array.from({length: 20}).map((_, i) => `${1140 + i * 30},${520 - (i / 19 < sl ? -(i / 19) * 90 : 0)}`).join(' ')} stroke={T.red} strokeWidth={6} fill="none" />
        <text x={1440} y={480} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={T.red} opacity={sl}>share price moves</text>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 layers of a fortune
const LayersS: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const lays = [
    {label: 'CASH + T-BILLS', sub: 'TODAY', c: '#2f8f6a', at: P(L, 'c06', 0.15)},
    {label: 'PUBLIC STOCKS', sub: 'DAYS', c: '#3c78c8', at: P(L, 'c06', 0.32)},
    {label: 'REAL ESTATE', sub: 'MONTHS', c: '#c9a24a', at: P(L, 'c06', 0.48)},
    {label: 'HIS COMPANY', sub: 'YEARS', c: '#8a4a5a', at: P(L, 'c06', 0.64)},
  ];
  const hi = f < lays[1].at ? 0 : f < lays[2].at ? 1 : f < lays[3].at ? 2 : 3;
  return (
    <AbsoluteFill>
      <LuxBg seed="ly" />
      <Depth ks={[[0, 960, 420, 1.15], [P(L, 'c06', 0.5), 960, 560, 1.0], [d, 960, 600, 0.95]]} layers={[
        {depth: 1, node: <Svg><Layers x={960} y={300} lays={lays} hi={hi} lh={140} /><text x={1700} y={330} fontFamily={F.head} fontWeight={900} fontSize={30} fill="#7fdc7a" textAnchor="middle">FAST</text>
          <line x1={1700} y1={350} x2={1700} y2={820} stroke={CHAMP} strokeWidth={4} /><path d="M 1686 806 L 1700 830 L 1714 806" fill={CHAMP} /><text x={1700} y={870} fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.red} textAnchor="middle">SLOW</text></Svg>},
      ]} />
      <Statement text="A fortune comes in layers." at={A(L, 'c06', 2)} y={125} size={60} hi={['layers.']} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 currencies
const Fx: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cs: [string, string, number][] = [['$', '#7fbf7a', 0.15], ['€', '#5f8ab8', 0.25], ['CHF', '#d97a6a', 0.35]];
  return (
    <AbsoluteFill>
      <LuxBg seed="fx" />
      <Svg>
        {cs.map(([s, c, k], i) => { const o = ramp(f, P(L, 'c07', k), P(L, 'c07', k) + 16, easeOutBack); const ang = f / 60 + (i * Math.PI * 2) / 3;
          return <g key={i} opacity={clamp01(o)} transform={`translate(${960 + Math.cos(ang) * 330},${520 + Math.sin(ang) * 160}) scale(${clamp01(o)})`}>
            <circle r={110} fill={c} stroke="#1b1a22" strokeWidth={6} /><circle r={88} fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={4} />
            <text y={s.length > 1 ? 18 : 30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={s.length > 1 ? 56 : 90} fill="#fff">{s}</text></g>; })}
        <g transform="translate(960,520)"><circle r={60} fill="#12182a" stroke={GOLDL} strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={GOLDL}>A.H.</text></g>
        <g opacity={ramp(f, P(L, 'c07', 0.65), P(L, 'c07', 0.75))}><polyline points={Array.from({length: 30}).map((_, i) => `${560 + i * 27},${880 - 40 * Math.sin(i / 3 + f / 15)}`).join(' ')} fill="none" stroke={GOLDL} strokeWidth={5} />
          <text x={960} y={960} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>every currency move changes his wealth</text></g>
      </Svg>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 two-three years of spending
const Ladder: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const yrs = ramp(f, P(L, 'c91', 0.4), B(L, 'c91'), (x) => x); const shield = ramp(f, A(L, 'c92'), A(L, 'c92', 20)); const storm = ramp(f, P(L, 'c92', 0.55), P(L, 'c92', 0.7));
  return (
    <AbsoluteFill>
      <LuxBg seed="ld" tint={storm > 0.5 ? '200,90,80' : '217,180,106'} />
      <Svg>
        {['YEAR 1', 'YEAR 2', 'YEAR 3'].map((t, i) => { const o = clamp01(yrs * 3 - i); return <g key={i} opacity={o} transform={`translate(${560 + i * 400},${700 - o * 20})`}><rect x={-160} y={-200} width={320} height={260} rx={20} fill="#0f2a20" stroke="#2f8f6a" strokeWidth={5} />
          <Bag x={0} y={10} s={0.7} label="SAFE" c="#9ac48a" /><text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>{t}</text></g>; })}
        {storm > 0 && <g opacity={storm}>{Array.from({length: 14}).map((_, i) => { const x = 120 + i * 130; const y = 260 + 60 * Math.sin(i * 1.3 + f / 8); return <polyline key={i} points={`${x},${y} ${x + 30},${y + 50} ${x + 10},${y + 60} ${x + 40},${y + 120}`} stroke={T.red} strokeWidth={5} fill="none" />; })}
          <path d="M 300 430 Q 960 200 1620 430" stroke={GOLDL} strokeWidth={14} fill="none" opacity={shield} /></g>}
      </Svg>
      <Statement text="It isn't there for jets. It's there so he never sells in a panic." at={A(L, 'c92', 4)} y={125} size={50} w={1600} hi={['never', 'panic.']} />
      {shield <= 0 && <Statement text="Keep 2–3 years of spending safe." at={A(L, 'c91', 6)} y={125} size={62} hi={['2–3', 'years']} />}
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 8:15 phone call to private banker
const Pbank: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const call = ramp(f, P(L, 'd01', 0.3), P(L, 'd01', 0.5)); const team = (k: number) => ramp(f, P(L, 'd02', k), P(L, 'd02', k) + 16, easeOutBack);
  const roles = ['RELATIONSHIP MANAGER', 'LENDERS', 'INVESTMENTS', 'TAX & ESTATE'];
  return (
    <AbsoluteFill>
      <Horizon top="#2a3858" mid="#c9b8a0" ground="#3a3530" gy={880} seed="pb" />
      <Svg><BankB x={1360} y={880} s={1.25} name="PRIVATE BANK" c="#e6d4a8" lit={0.8} glow={call} />
        <Flow a={[560, 540]} b={[1160, 520]} p={call} arc={120} c={GOLDL} /></Svg>
      <Person x={460} y={930} s={0.48} look={ALEX} pose="phone" mouth="smile" seed={8} />
      <Person x={1100} y={930} s={0.42} look={BANKER} pose="phone" mouth="smile" seed={9} flip />
      {roles.map((t, i) => { const o = team(0.5 + i * 0.1); return <div key={i} style={{position: 'absolute', left: 1240 + (i % 2) * 330, top: 140 + Math.floor(i / 2) * 90, opacity: clamp01(o), transform: `scale(${0.8 + 0.2 * clamp01(o)})`, padding: '10px 18px', borderRadius: 10, background: 'rgba(10,12,20,0.8)', border: `1.5px solid ${GOLDL}88`, fontFamily: F.head, fontWeight: 900, fontSize: 22, color: CHAMP, letterSpacing: 2}}>{t}</div>; })}
      <Lower at={P(L, 'd01', 0.6)} out={A(L, 'd02', 40)} kicker="Not a call center" text="His private banker" color={GOLDL} />
      <Statement text="Clients with millions to invest." at={P(L, 'd02', 0.12)} out={P(L, 'd02', 0.45)} x={720} y={140} w={1100} size={52} hi={['millions']} />
      <DayTime text="8:15 AM" at={A(L, 'd01', 4)} />
      <CaseTag y={52} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 how the bank earns + speed
const Pbank2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = (x: number) => ramp(f, P(L, 'd03', x), P(L, 'd03', x) + 18, easeOut); const sp = ramp(f, A(L, 'd04'), A(L, 'd04', 20));
  const streams: [string, number, string][] = [['FEES ON INVESTMENTS', 0.25, '#45a98a'], ['INTEREST ON LOANS', 0.45, GOLDL], ['FAMILY FOR GENERATIONS', 0.7, '#8a5a9a']];
  return (
    <AbsoluteFill>
      <LuxBg seed="p2" />
      <AbsoluteFill style={{opacity: 1 - sp}}><Svg><BankB x={1400} y={840} s={0.9} name="PRIVATE BANK" c="#e6d4a8" glow={1} />
        {streams.map(([t, x, c], i) => { const o = k(x); return <g key={i} opacity={o}><Flow a={[520, 320 + i * 200]} b={[1220, 560]} p={o} c={c} arc={-40 + i * 40} />
          <rect x={150} y={280 + i * 200} width={420} height={84} rx={42} fill="#0f1626" stroke={c} strokeWidth={4} /><text x={360} y={334 + i * 200} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={T.text}>{t}</text></g>; })}</Svg>
        <Statement text="The bank isn't being generous." at={A(L, 'd03', 2)} y={125} size={58} hi={['generous.']} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: sp}}><Svg>
        <Clock x={500} y={520} r={150} h={8} m={15 + Math.min(45, (f - A(L, 'd04')) / 6)} />
        {[0, 1, 2, 3].map((i) => { const o = ramp(f, P(L, 'd04', 0.2 + i * 0.12), P(L, 'd04', 0.2 + i * 0.12) + 14, easeOutBack); return <g key={i} opacity={clamp01(o)}><NodeBox x={1260} y={260 + i * 150} w={520} h={110} label={['Check collateral', 'Price a loan', 'Draft documents', 'Schedule funding'][i]} c={GOLDL} icon={'✓'} glow={o} /></g>; })}
      </Svg><Big at={P(L, 'd04', 0.7)} y={860} text="…without selling anything." color={GOLDL} size={58} /></AbsoluteFill>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 what private banks do + it isn't magic
const Pbank3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = (x: number) => ramp(f, P(L, 'd05', x), P(L, 'd05', x) + 18, easeOutBack); const chk = ramp(f, A(L, 'd06'), A(L, 'd06', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="p3" />
      <AbsoluteFill style={{opacity: 1 - chk}}><Svg>
        <g opacity={clamp01(k(0.22))}><Painting x={380} y={480} s={0.55} variant="abstract" /><text x={380} y={720} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>LOANS ON ART</text></g>
        <g opacity={clamp01(k(0.38))}><Yacht x={960} y={520} s={0.4} /><Jet x={960} y={380} s={0.36} /><text x={960} y={720} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>YACHT + PLANE FINANCE</text></g>
        <g opacity={clamp01(k(0.62))}>{['KIDS', 'TRUSTS', 'CHARITY'].map((t, i) => <g key={i}><rect x={1360 + i * 0} y={330 + i * 120} width={360} height={90} rx={14} fill="#0f1626" stroke={GOLDL} strokeWidth={3} /><text x={1540} y={388 + i * 120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.text}>{t} ACCOUNT</text></g>)}</g>
      </Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: chk}}><Svg>
        {['SOURCE OF FUNDS', 'ANTI-MONEY-LAUNDERING', 'REPAYMENT + INTEREST'].map((t, i) => { const o = ramp(f, P(L, 'd06', 0.15 + i * 0.25), P(L, 'd06', 0.15 + i * 0.25) + 14, easeOutBack);
          return <g key={i} opacity={clamp01(o)} transform={`translate(960,${360 + i * 170})`}><rect x={-440} y={-60} width={880} height={120} rx={20} fill="#0f1626" stroke={i === 2 ? GOLDL : T.teal} strokeWidth={4} />
            <circle cx={-370} r={34} fill={i === 2 ? GOLDL : T.teal} /><text x={-370} y={14} textAnchor="middle" fontSize={40} fontFamily={F.head} fontWeight={900} fill="#0b0f18">✓</text>
            <text x={40} y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>{t}</text></g>; })}
      </Svg><Statement text="But it isn't magic." at={A(L, 'd06', 2)} y={125} size={66} hi={['magic.']} /></AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 relationships cut both ways
const Pbank4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cut = ramp(f, A(L, 'd92'), A(L, 'd92', 20)); const biz = ramp(f, A(L, 'd93'), A(L, 'd93', 20));
  const rate = 6.2 - ramp(f, P(L, 'd91', 0.3), P(L, 'd91', 0.6)) * 1.0;
  return (
    <AbsoluteFill>
      <LuxBg seed="p4" tint={cut > 0.5 && biz < 0.5 ? '200,90,80' : '217,180,106'} />
      <Svg>
        {['BANK A', 'BANK B', 'BANK C'].map((t, i) => { const o = ramp(f, P(L, 'd91', 0.05 + i * 0.08), P(L, 'd91', 0.05 + i * 0.08) + 14); const x = 360 + i * 600;
          return <g key={i} opacity={o * (1 - cut * 0.7)}><BankB x={x} y={560} s={0.5} name={t} c={['#e6d4a8', '#d4dbe6', '#e3cfd6'][i]} glow={i === 1 ? 1 : 0} />
            <SvgPill x={x} y={640} text={`${(rate + i * 0.35 - 0.35).toFixed(2)}%`} size={30} c={i === 1 ? GOLDL : '#3a3f4e'} fg={i === 1 ? '#14110a' : T.text} /></g>; })}
        {cut > 0 && <g opacity={cut * (1 - biz)}>
          {['CUT CREDIT', 'MORE COLLATERAL', 'END RELATIONSHIP'].map((t, i) => { const o = ramp(f, P(L, 'd92', 0.25 + i * 0.2), P(L, 'd92', 0.25 + i * 0.2) + 12, easeOutBack); return <g key={i} opacity={clamp01(o)} transform={`translate(${520 + i * 440},820) scale(${clamp01(o)})`}>
            <rect x={-200} y={-50} width={400} height={100} rx={18} fill="#2a1416" stroke={T.red} strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.red}>{t}</text></g>; })}</g>}
      </Svg>
      <Statement text="Everything is a relationship." at={P(L, 'd91', 0.7)} out={A(L, 'd92', -4)} y={125} size={62} hi={['relationship.']} />
      <Statement text="Relationships cut both ways." at={A(L, 'd92', 2)} out={A(L, 'd93', -4)} y={125} size={62} hi={['both']} hiColor={T.red} />
      <Statement text="Still a business deciding whom to lend to." at={A(L, 'd93', 2)} y={125} size={58} hi={['business']} />
      <Src text="Illustrative rates" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 coffee
const Coffee: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tap = ramp(f, P(L, 'e01', 0.55), P(L, 'e01', 0.7));
  return (
    <AbsoluteFill>
      <Horizon top="#c9a07a" mid="#f2dcc0" ground="#6a4a32" gy={760} seed="cf" />
      <Svg><rect x={0} y={700} width={1920} height={60} fill="#8a5a3a" stroke="#1b1a22" strokeWidth={5} />
        {Array.from({length: 5}).map((_, i) => <g key={i}><rect x={120 + i * 360} y={180} width={260} height={160} rx={10} fill="#3a2a20" stroke="#1b1a22" strokeWidth={4} /><text x={250 + i * 360} y={270} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#f2dcc0">{['ESPRESSO', 'LATTE', 'FLAT WHITE', 'TEA', 'MOCHA'][i]}</text></g>)}
        <Terminal x={1060} y={620} s={0.5} ok={tap > 0.9 ? 1 : 0} />
        <CardSvg x={1060 - 160 + tap * 120} y={500 + tap * 40} s={0.4} rot={-10} shine={f / 50} /></Svg>
      <Person x={720} y={940} s={0.46} look={ALEX_CASUAL} pose="give" mouth="smile" seed={10} />
      <Person x={1380} y={940} s={0.42} look={BARISTA} pose="down" mouth="smile" seed={11} flip />
      <Statement text="Yes — a credit card. Like everyone else." at={P(L, 'e01', 0.4)} y={372} size={50} color="#2a1f18" hi={['credit', 'card.']} hiColor="#b5462a" />
      <CaseTag y={52} /><DayTime text="8:40 AM" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 authorization path
const Auth: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const s = (k: number) => ramp(f, P(L, 'e02', k), P(L, 'e02', k) + 12);
  const why = ramp(f, A(L, 'e02b'), A(L, 'e02b', 20));
  const nodes: [string, string, number, number][] = [['TERMINAL', 'CAFÉ', 260, 540], ['NETWORK', 'CARD NETWORK', 760, 340], ['ISSUER', 'HIS BANK', 1260, 540], ['NETWORK', 'BACK', 760, 740]];
  return (
    <AbsoluteFill>
      <LuxBg seed="au" tint="111,214,255" />
      <AbsoluteFill style={{opacity: 1 - why}}><Svg>
        <Flow a={[260, 540]} b={[760, 340]} p={s(0.15)} c={T.cyan} arc={0} />
        <Flow a={[760, 340]} b={[1260, 540]} p={s(0.3)} c={T.cyan} />
        <Flow a={[1260, 540]} b={[760, 740]} p={s(0.5)} c={T.green} />
        <Flow a={[760, 740]} b={[260, 540]} p={s(0.62)} c={T.green} />
        {nodes.map(([t, sub, x, y], i) => <g key={i} opacity={i === 3 ? s(0.5) : 1}><NodeBox x={x} y={y} w={300} h={120} label={t === 'NETWORK' && i === 3 ? 'NETWORK' : t} sub={sub} c={i >= 2 ? T.green : T.cyan} glow={s(0.15 + i * 0.15)} /></g>)}
        <g transform="translate(1620,540)"><Terminal x={0} y={0} s={0.7} ok={s(0.78)} /></g>
      </Svg>
      <div style={{position: 'absolute', left: 1460, top: 860, width: 320, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text, fontVariantNumeric: 'tabular-nums'}}>{Math.min(2, Math.max(0, (f - A(L, 'e02')) / 30 * 0.4)).toFixed(1)} s</div></AbsoluteFill>
      <AbsoluteFill style={{opacity: why}}><Svg>
        {['CONVENIENCE', 'TRAVEL PERKS', 'A RECORD FOR THE ACCOUNTANTS'].map((t, i) => { const o = ramp(f, P(L, 'e02b', 0.2 + i * 0.22), P(L, 'e02b', 0.2 + i * 0.22) + 14, easeOutBack); return <g key={i} opacity={clamp01(o)}><SvgPill x={960} y={400 + i * 150} text={t} size={42} c={i === 2 ? GOLDL : '#2a3448'} fg={i === 2 ? '#14110a' : T.text} /></g>; })}
      </Svg></AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 invitation-only card
const Black: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, A(L, 'e03'), A(L, 'e03', 30), easeOut); const fee = ramp(f, P(L, 'e03', 0.6), P(L, 'e03', 0.7));
  return (
    <AbsoluteFill>
      <LuxBg seed="bl" dust={80} />
      <Svg><GoldDust n={40} seed="bld" />
        <g transform={`translate(760,${560 - t * 20}) rotate(${-14 + t * 8 + Math.sin(f / 30) * 2})`} opacity={t}><CardSvg x={0} y={0} s={1.5} c="#0d0e12" c2="#2a2c34" label="INVITATION ONLY" name="ILLUSTRATION" shine={f / 70} /></g></Svg>
      <div style={{position: 'absolute', left: 1240, top: 330, opacity: fee}}>
        {[['JOIN', '$10,000'], ['PER YEAR', '$5,000']].map(([k, v], i) => <div key={i} style={{marginBottom: 30, opacity: ramp(f, P(L, 'e03', 0.62 + i * 0.12), P(L, 'e03', 0.62 + i * 0.12) + 12)}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: GOLDL}}>{k}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text}}>{v}</div></div>)}
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, color: T.muted}}>reported fees · Centurion card</div>
      </div>
      <Lower at={A(L, 'e03', 10)} out={P(L, 'e03', 0.55)} kicker="Invitation only" text="American Express Centurion" color={GOLDL} />
      <Src text="Reported figures (press coverage, 2024–2026); Amex does not publish all terms" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 no preset spending limit
const Npsl: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const no = ramp(f, P(L, 'e04', 0.12), P(L, 'e04', 0.22)); const strike = ramp(f, P(L, 'e04', 0.3), P(L, 'e04', 0.38));
  const fac = (k: number) => ramp(f, P(L, 'e04', k), P(L, 'e04', k) + 14, easeOutBack); const due = ramp(f, P(L, 'e04', 0.82), P(L, 'e04', 0.9), easeOutBack);
  return (
    <AbsoluteFill>
      <LuxBg seed="np" />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 150, textAlign: 'center', opacity: no}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text}}>NO PRESET SPENDING LIMIT</div>
        <div style={{display: 'inline-block', position: 'relative', marginTop: 20, fontFamily: F.head, fontWeight: 900, fontSize: 110, color: GOLDL}}>= UNLIMITED
          <div style={{position: 'absolute', left: -10, top: '52%', height: 12, width: `${strike * 105}%`, background: T.red, borderRadius: 6, transform: 'rotate(-5deg)'}} /></div>
      </div>
      <Svg>{['SPENDING HISTORY', 'PAYMENT HISTORY', 'FINANCIAL RESOURCES'].map((t, i) => { const o = fac(0.45 + i * 0.1); return <g key={i} opacity={clamp01(o)}><SvgPill x={420 + i * 540} y={680} text={t} size={30} c="#2a3448" fg={T.text} /></g>; })}
        <g opacity={clamp01(due)} transform={`translate(960,860) scale(${clamp01(due)})`}><rect x={-380} y={-60} width={760} height={120} rx={20} fill="#2a1e0e" stroke={GOLDL} strokeWidth={4} />
          <text y={16} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={GOLDL}>CHARGE CARD: PAY IN FULL</text></g></Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 jet on a card? fees
const Fees: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const no = ramp(f, P(L, 'e05', 0.12), P(L, 'e05', 0.2)); const fee = ramp(f, P(L, 'e05', 0.3), P(L, 'e05', 0.65), easeOut); const big = ramp(f, A(L, 'e06'), A(L, 'e06', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="fe" tint={big > 0.5 ? '111,214,255' : '217,180,106'} />
      <AbsoluteFill style={{opacity: 1 - big}}><Svg>
        <Jet x={560} y={520} s={0.7} /><CardSvg x={560} y={760} s={0.6} rot={6} />
        <text x={560} y={300} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={T.red} opacity={no}>ALMOST CERTAINLY NOT</text>
        <g transform="translate(1340,520)" opacity={ramp(f, P(L, 'e05', 0.28), P(L, 'e05', 0.34))}>
          <text y={-150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={CHAMP}>CARD FEES ON $70M</text>
          <text y={-20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={120} fill={T.text}>{'$' + (1.4 + 0.7 * fee).toFixed(1) + 'M'}</text>
          <text y={50} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill={GOLDL}>at roughly 2–3%</text>
          <text y={150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.red} opacity={ramp(f, P(L, 'e05', 0.85), P(L, 'e05', 0.92))}>No seller wants that.</text>
        </g></Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: big}}><Svg><CardSvg x={560} y={540} s={0.6} rot={-8} /><text x={560} y={720} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>small stuff</text>
        <g transform="translate(1340,540)"><Flow a={[-260, 0]} b={[260, 0]} p={1} c={GOLDL} w={14} n={6} /><text y={-80} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={GOLDL}>BIG MONEY</text><text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>moves differently</text></g></Svg></AbsoluteFill>
      <Src text="Typical card acceptance costs ≈ 2–3% (merchant-side)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 declined
const Decline: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const bad = ramp(f, P(L, 'e07', 0.18), P(L, 'e07', 0.25));
  return (
    <AbsoluteFill>
      <LuxBg seed="de" tint="200,90,80" />
      <Svg><Terminal x={760} y={600} s={1.2} bad={bad} /><CardSvg x={1300} y={520} s={0.9} rot={10 + Math.sin(f / 4) * bad * 2} />
        <g opacity={ramp(f, P(L, 'e07', 0.4), P(L, 'e07', 0.5))}><rect x={1080} y={720} width={460} height={120} rx={20} fill="#2a1416" stroke={T.red} strokeWidth={4} /><text x={1310} y={796} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.red}>FRAUD CHECK</text></g></Svg>
      <Statement text="The system doesn't care who you are." at={P(L, 'e07', 0.55)} y={125} size={60} hi={["doesn't", 'care']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 perks + status → banker matters more
const Perks: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const st = ramp(f, A(L, 'e92'), A(L, 'e92', 20)); const ban = ramp(f, A(L, 'e93'), A(L, 'e93', 24), easeOut);
  const perks: [string, string, number][] = [['✈', 'AIRPORT LOUNGES', 0.25], ['☎', 'TRAVEL HELP', 0.45], ['🍽', 'A BOOKED-OUT TABLE', 0.7]];
  return (
    <AbsoluteFill>
      <LuxBg seed="pk" />
      <Svg>
        {perks.map(([ic, t, k], i) => { const o = ramp(f, P(L, 'e91', k), P(L, 'e91', k) + 16, easeOutBack); return <g key={i} opacity={clamp01(o) * (1 - st)} transform={`translate(${420 + i * 540},520) scale(${clamp01(o)})`}>
          <circle r={130} fill="#0f1626" stroke={GOLDL} strokeWidth={4} /><text y={30} textAnchor="middle" fontSize={90} fontFamily={F.head} fill={CHAMP}>{ic}</text><text y={200} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.text}>{t}</text></g>; })}
        {st > 0 && <g opacity={st}>
          <g transform={`translate(${960 - ban * 380},540) scale(${1 - ban * 0.4})`}><CardSvg x={0} y={0} s={1.2} c="#0d0e12" c2="#2a2c34" label="STATUS" shine={f / 60} /></g>
          {ban > 0 && <g opacity={ban} transform={`translate(${960 + 260},540) scale(${0.6 + 0.6 * ban})`}><Handset x={0} y={0} s={1.2} ring={1} name="BANKER" /></g>}
        </g>}
      </Svg>
      <Statement text="A card most people can't get says something." at={A(L, 'e92', 2)} out={A(L, 'e93', -4)} y={125} size={54} hi={['says']} />
      <Statement text="For real money: the banker on his phone." at={P(L, 'e93', 0.3)} y={125} size={58} hi={['banker']} />
    </AbsoluteFill>
  );
};

export const SCENES1: Record<string, React.FC<SP>> = {accts: Accts, tbill: Tbill, fdic: Fdic, liquid: Liquid, layers: LayersS, fx: Fx, ladder: Ladder, pbank: Pbank, pbank2: Pbank2, pbank3: Pbank3, pbank4: Pbank4, coffee: Coffee, auth: Auth, black: Black, npsl: Npsl, fees: Fees, decline: Decline, perks: Perks};
export const _s1 = [Coin, Estate, Tower, RealTag, ADVISER, LAWYER, Tablet, Stamp, B, io, NameTag, Card, easeOut];
