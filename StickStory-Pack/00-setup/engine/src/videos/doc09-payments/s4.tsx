// doc09 ch12 (Borrowing vs Selling: Tax) + ch13 (When Investments Crash) + ch14 (How Much Is Available?) + ch15 (Money vs Wealth) + outro.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FinnSuit} from '../../doc/FinnSuit';
import {Depth} from '../../doc/cine';
import {LineChart} from '../../doc/ins';
import {Hourglass, Scale} from '../../doc/div';
import {LuxBg, Horizon, Estate, Jet, Yacht, Tower, VaultDoor, CaseTag, RealTag, GOLDL, CHAMP} from '../../doc/rich';
import {ALEX, BankB, Gauge, Flow, Layers, DayTime, Handset, Bag, SvgPill, GoldDust, Clock, money} from '../../doc/pay';
import {SP, A, B, P, Big, Lower, Src, io, Ill, Card, Svg, Sky} from './common';

// ---------------------------------------------------------------- CH12 selling has a price: ≈$16M tax
const Tax: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cut = ramp(f, P(L, 'm02', 0.35), P(L, 'm02', 0.6), easeOut); const gone = ramp(f, A(L, 'm02b'), A(L, 'm02b', 30), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="tx" tint={gone > 0.3 ? '200,90,80' : '217,180,106'} />
      <Svg>
        <g transform="translate(700,880)"><rect x={-170} y={-560} width={340} height={560 * (1 - cut * (15.9 / 70))} transform={`translate(0,${560 * cut * (15.9 / 70)})`} rx={10} fill="#45a98a" stroke="#1b1a22" strokeWidth={5} />
          <text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>SELL $70M OF SHARES</text></g>
        {cut > 0 && <g transform={`translate(${1220 + gone * 300},${330 - gone * 200}) rotate(${gone * 20})`} opacity={1 - gone * 0.8}><rect x={-170} y={0} width={340} height={560 * (15.9 / 70)} rx={10} fill={T.red} stroke="#1b1a22" strokeWidth={5} />
          <text y={80} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#fff">≈$15.9M</text></g>}
      </Svg>
      <div style={{position: 'absolute', left: 1080, top: 640, opacity: ramp(f, P(L, 'm02', 0.6), P(L, 'm02', 0.7)), fontFamily: F.head, fontWeight: 900, fontSize: 40, color: CHAMP}}>20% + 3.8% federal tax<div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: T.muted}}>on a gain of almost the whole $70M</div></div>
      <Statement text="Selling has a price too." at={A(L, 'm01', 4)} y={125} size={62} hi={['price']} />
      <Ill text="Illustrative · federal long-term capital gains + NIIT; state tax not included" />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 borrow: interest instead of tax (5 years)
const Tax2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const y = Math.min(5, ramp(f, P(L, 'm03', 0.4), P(L, 'm03', 0.9), (x) => x) * 5);
  return (
    <AbsoluteFill>
      <LuxBg seed="t2" />
      <Svg>
        <line x1={300} y1={820} x2={1620} y2={820} stroke={T.muted} strokeWidth={3} />
        <g transform="translate(620,820)"><rect x={-150} y={-15.9 * 26} width={300} height={15.9 * 26} rx={8} fill={T.red} stroke="#1b1a22" strokeWidth={4} /><text y={-15.9 * 26 - 24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>$15.9M</text><text y={50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>TAX IF HE SELLS</text></g>
        <g transform="translate(1300,820)"><rect x={-150} y={-3.5 * y * 26} width={300} height={3.5 * y * 26} rx={8} fill={GOLDL} stroke="#1b1a22" strokeWidth={4} />
          {Array.from({length: Math.floor(y)}).map((_, i) => <line key={i} x1={-150} y1={-3.5 * (i + 1) * 26} x2={150} y2={-3.5 * (i + 1) * 26} stroke="#1b1a22" strokeWidth={3} />)}
          <text y={-3.5 * y * 26 - 24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>${(3.5 * y).toFixed(1)}M</text><text y={50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>INTEREST · {Math.floor(y)} YRS</text></g>
      </Svg>
      <Statement text="A loan isn't income." at={A(L, 'm03', 4)} out={P(L, 'm03', 0.75)} y={125} size={62} hi={["isn't", 'income.']} />
      <Statement text="Five years of interest > the tax." at={P(L, 'm03', 0.78)} y={110} size={62} hi={['>']} hiColor={T.red} />
      <Ill text="Illustrative · 5% on $70M = $3.5M a year" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 interest rates change the math
const Rates: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, P(L, 'm03b', 0.2), P(L, 'm03b', 0.85), easeOut);
  const r = p < 0.4 ? 0.25 : 0.25 + (p - 0.4) / 0.6 * 6.75;
  return (
    <AbsoluteFill>
      <LuxBg seed="ra" tint={r > 4 ? '200,90,80' : '217,180,106'} />
      <Svg><g transform="translate(960,700)"><Gauge x={0} y={0} r={300} v={r} max={8} label="INTEREST RATE" fmt={(v) => v.toFixed(2) + '%'} /></g></Svg>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: CHAMP}}>
        $70M loan costs <span style={{color: r > 4 ? T.red : T.green}}>{money(70000000 * r / 100)}</span> a year</div>
      <Ill text="Illustrative · near-zero rates (2020–21) vs 5–7%" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 step-up at death + buy, borrow, die
const Bbd: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const life = ramp(f, P(L, 'm04', 0.2), P(L, 'm04', 0.55), easeOut); const step = ramp(f, P(L, 'm04', 0.55), P(L, 'm04', 0.75)); const est = ramp(f, P(L, 'm04', 0.88), P(L, 'm04', 0.95));
  const words = ramp(f, A(L, 'm05'), A(L, 'm05', 16));
  return (
    <AbsoluteFill>
      <LuxBg seed="bb" />
      <AbsoluteFill style={{opacity: 1 - words}}><Svg>
        <LineChart x={200} y={220} w={1000} h={520} pts={[[0, 0.05], [0.25, 0.2], [0.5, 0.4], [0.75, 0.62], [1, 0.95]]} p={life} color={T.green} />
        <text x={700} y={810} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.muted}>A LIFETIME OF GAINS →</text>
        <g opacity={step} transform="translate(1520,420)"><rect x={-260} y={-160} width={520} height={320} rx={24} fill="#0f1626" stroke={GOLDL} strokeWidth={4} />
          <text y={-90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={GOLDL}>HEIRS: "STEP-UP"</text>
          <text y={-30} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={26} fill={T.text}>cost basis reset to value</text><text y={6} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={26} fill={T.text}>on the day of death</text>
          <text y={80} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.green}>gain never taxed as income</text></g>
        <g opacity={est}><SvgPill x={1520} y={680} text="ESTATE TAX MAY STILL APPLY" size={26} c="#2a1416" fg={T.red} /></g>
      </Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: words}}>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 260, textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 60}}>
          {['BUY.', 'BORROW.', 'DIE.'].map((t, i) => { const o = ramp(f, P(L, 'm05', 0.02 + i * 0.07), P(L, 'm05', 0.02 + i * 0.07) + 10, easeOutBack); return <div key={i} style={{opacity: clamp01(o), transform: `scale(${0.6 + 0.4 * clamp01(o)})`, fontFamily: F.head, fontWeight: 900, fontSize: 150, color: i === 2 ? T.red : T.text}}>{t}</div>; })}</div>
        <div style={{position: 'absolute', left: 200, top: 560, width: 700, opacity: ramp(f, P(L, 'm05', 0.4), P(L, 'm05', 0.5)), padding: 26, borderRadius: 18, background: 'rgba(42,20,22,0.8)', border: `2px solid ${T.red}`}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.red}}>CRITICS</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text}}>ProPublica, 2021: leaked tax data</div></div>
        <div style={{position: 'absolute', left: 1020, top: 560, width: 700, opacity: ramp(f, P(L, 'm05', 0.7), P(L, 'm05', 0.8)), padding: 26, borderRadius: 18, background: 'rgba(14,30,26,0.8)', border: `2px solid ${T.green}`}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.green}}>DEFENDERS</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text}}>It's legal — and loans must be repaid</div></div>
      </AbsoluteFill>
      <Src text="IRC §1014 (stepped-up basis); ProPublica, 'The Secret IRS Files' (2021)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 not free money + not every billionaire
const Bbd2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tilt = Math.sin(f / 25) * 8; const many = ramp(f, A(L, 'm07'), A(L, 'm07', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="b2" />
      <AbsoluteFill style={{opacity: 1 - many}}><Svg><Scale x={960} y={560} s={1.3} tilt={tilt}
        left={<g><text textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.green}>GROWTH</text></g>}
        right={<g><text textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>INTEREST + RISK</text></g>} /></Svg>
        <Statement text="It isn't free money. It's a bet." at={A(L, 'm06', 2)} y={125} size={66} hi={['free', 'bet.']} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: many}}>
        {['SELL SHARES REGULARLY', 'PAY ENORMOUS TAX BILLS', 'GIVE MUCH OF IT AWAY'].map((t, i) => { const o = ramp(f, P(L, 'm07', 0.25 + i * 0.22), P(L, 'm07', 0.25 + i * 0.22) + 12, easeOutBack);
          return <div key={i} style={{position: 'absolute', left: 460, top: 330 + i * 160, width: 1000, textAlign: 'center', opacity: clamp01(o), transform: `translateX(${(1 - clamp01(o)) * -60}px)`, padding: '24px 0', borderRadius: 20, background: 'rgba(6,9,16,0.75)', border: `2px solid ${GOLDL}88`, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>{t}</div>; })}
        <Statement text="Not every billionaire does this." at={A(L, 'm07', 2)} y={150} size={62} hi={['Not']} /></AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 Musk paid >$11B; rules vary by country
const Taxother: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cty = ramp(f, A(L, 'm92'), A(L, 'm92', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="to2" tint="111,214,255" />
      <AbsoluteFill style={{opacity: 1 - cty}}>
        <Big at={P(L, 'm91', 0.3)} y={260} text=">$11 BILLION" sub="taxes Elon Musk said he'd pay for 2021" color={T.cyan} size={140} />
        <Lower at={P(L, 'm91', 0.65)} kicker="Mostly from" text="selling Tesla shares + exercising options" color={T.cyan} y={700} />
        <RealTag text="REAL CASE" /><Src text="Musk public statement, Dec 2021 (Twitter/X)" />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: cty}}><Svg>
        {['US', 'UK', 'SWITZERLAND', 'JAPAN', 'SINGAPORE', 'GERMANY'].map((t, i) => { const o = ramp(f, P(L, 'm92', 0.05 + i * 0.07), P(L, 'm92', 0.05 + i * 0.07) + 12, easeOutBack); const x = 360 + (i % 3) * 600, y = 380 + Math.floor(i / 3) * 280;
          return <g key={i} opacity={clamp01(o)} transform={`translate(${x},${y})`}><rect x={-240} y={-100} width={480} height={200} rx={20} fill="#0f1626" stroke={T.cyan} strokeWidth={3} /><text y={-30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.text}>{t}</text>
            {['GAINS', 'INHERIT', 'LOANS'].map((r, j) => <g key={j}><text x={-160 + j * 160} y={50} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={16} fill={CHAMP}>{r}</text><circle cx={-160 + j * 160} cy={16} r={12} fill={[T.green, GOLDL, T.red][(i + j + Math.floor(f / 40)) % 3]} /></g>)}</g>; })}
      </Svg><Statement text="Rules vary — and they change." at={A(L, 'm92', 2)} y={125} size={60} hi={['change.']} /></AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 crash: −20%, LTV 35 → 43.8
const Crash: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const drop = ramp(f, P(L, 'n01', 0.5), P(L, 'n01', 0.9), easeOut); const g = ramp(f, P(L, 'n02', 0.5), P(L, 'n02', 0.95), easeOut);
  const shake = drop > 0 && drop < 1 ? Math.sin(f * 1.7) * 6 : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${shake}px,0)`}}>
      <LuxBg seed="cr" tint="200,90,80" />
      <Svg>
        <g transform="translate(480,820)"><rect x={-150} y={-500 * (1 - 0.2 * drop)} width={300} height={500 * (1 - 0.2 * drop)} rx={10} fill="#3c78c8" stroke="#1b1a22" strokeWidth={5} />
          <rect x={-150} y={-500} width={300} height={500 * 0.2 * drop} rx={10} fill="none" stroke={T.red} strokeWidth={4} strokeDasharray="12 8" />
          <text y={-500 * (1 - 0.2 * drop) - 26} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={T.text}>${Math.round(200 - 40 * drop)}M</text>
          <text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>COLLATERAL</text>
          <g transform="translate(0,0)"><rect x={170} y={-175} width={180} height={175} rx={10} fill={T.red} stroke="#1b1a22" strokeWidth={5} /><text x={260} y={-195} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>$70M</text><text x={260} y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>LOAN</text></g></g>
        <g transform="translate(1340,640)"><Gauge x={0} y={0} r={300} v={35 + 8.75 * g} limit={50} /></g>
      </Svg>
      <Big at={P(L, 'n01', 0.55)} out={A(L, 'n02', -4)} x={1340} y={160} text="−20%" color={T.red} size={150} />
      <DayTime text="6 MONTHS LATER" at={A(L, 'n01')} /><CaseTag text="FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 cushion vs a 40% limit → margin call
const Call: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const lim = ramp(f, P(L, 'n03', 0.3), P(L, 'n03', 0.4)); const ring = ramp(f, P(L, 'n03', 0.45), P(L, 'n03', 0.5)); const tight = ramp(f, A(L, 'n03b'), A(L, 'n03b', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="ca2" tint={ring > 0.5 ? '200,90,80' : '217,180,106'} />
      <Svg>
        <g transform={`translate(${620},680) scale(${1 - tight * 0.15})`}><Gauge x={0} y={0} r={280} v={43.8} limit={lim > 0.5 ? (tight > 0.5 ? 35 : 40) : 50} /></g>
        {ring > 0 && <g opacity={ring * (1 - tight * 0.5)}><Handset x={1360} y={460} s={1.1} ring={1} name="THE BANK" />
          {['ADD COLLATERAL', 'REPAY PART', 'OR THE BANK SELLS'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'n03', 0.55 + i * 0.13), P(L, 'n03', 0.55 + i * 0.13) + 10)}><SvgPill x={1360} y={700 + i * 100} text={t} size={30} c={i === 2 ? '#5a1e22' : '#2a3448'} fg={i === 2 ? T.red : T.text} /></g>)}</g>}
      </Svg>
      <Big at={A(L, 'n03', 4)} out={P(L, 'n03', 0.3)} x={1340} y={300} text="$90M cushion" sub="160 − 70" color={T.green} size={90} />
      <Statement text="In a panic, the bank can tighten the rules." at={A(L, 'n03b', 4)} y={125} size={56} hi={['tighten']} hiColor={T.red} />
      <Ill text="Illustrative · banks set their own limits and haircuts" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 spiral
const Spiral: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <LuxBg seed="spi" tint="200,90,80" />
      <Svg><g transform={`translate(960,540) rotate(${f * 2})`}>{['SELLING', 'LOWER PRICES', 'MORE CALLS', 'MORE SELLING'].map((t, i) => { const a = (i / 4) * Math.PI * 2; return <g key={i} transform={`translate(${Math.cos(a) * 290},${Math.sin(a) * 290}) rotate(${-f * 2})`}><circle r={120} fill="#2a1416" stroke={T.red} strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={T.text}>{t}</text></g>; })}
        <circle r={340} fill="none" stroke={T.red} strokeWidth={4} strokeDasharray="20 20" /></g></Svg>
      <Statement text="Forced selling feeds on itself." at={A(L, 'n04', 2)} y={125} size={58} hi={['itself.']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 Redstone 2008 (real)
const Redstone: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const ch = ramp(f, A(L, 'n05', 4), P(L, 'n05', 0.5), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="rd" tint="200,90,80" />
      <Svg><LineChart x={180} y={240} w={900} h={520} pts={[[0, 0.85], [0.2, 0.8], [0.4, 0.62], [0.6, 0.5], [0.8, 0.28], [1, 0.2]]} p={ch} color={T.red} /><text x={630} y={820} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={T.muted}>MEDIA STOCKS · 2008</text></Svg>
      <div style={{position: 'absolute', left: 1180, top: 300}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.red}}>SUMNER REDSTONE'S HOLDING COMPANY</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text}}><Counter f0={P(L, 'n05', 0.45)} f1={P(L, 'n05', 0.75)} to={233} fmt={(v) => '$' + Math.round(v) + 'M'} /></div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: CHAMP}}>of CBS + Viacom shares sold</div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.muted, marginTop: 10}}>to meet the terms of its loans</div></div>
      <RealTag text="REAL CASE" /><Src text="National Amusements / company statements, Oct 2008 (WSJ, NYT reporting)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 Archegos 2021 (real)
const Archegos: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = ramp(f, P(L, 'n06', 0.4), P(L, 'n06', 0.65), easeOut); const cs = ramp(f, P(L, 'n06', 0.7), P(L, 'n06', 0.85));
  return (
    <AbsoluteFill>
      <LuxBg seed="ar" tint="200,90,80" />
      <Svg>
        <g transform="translate(520,600)"><Tower x={0} y={260} s={0.8} sign="FAMILY OFFICE" lit={0.2} floors={7} />
          {Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${(i - 3) * 50},${-80 + Math.min(1, k * 1.4) * (300 + i * 20)}) rotate(${k * (i - 3) * 20})`} opacity={1 - k * 0.6}><rect x={-22} y={-22} width={44} height={44} fill="#a63a3a" stroke="#1b1a22" strokeWidth={3} /></g>)}</g>
      </Svg>
      <div style={{position: 'absolute', left: 1060, top: 220}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: T.red}}>ARCHEGOS · 2021</div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 30, color: T.muted}}>family office of Bill Hwang · missed margin calls</div>
        <div style={{marginTop: 30, opacity: k}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>&gt;$10B</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: CHAMP}}>lost by banks</div></div>
        <div style={{marginTop: 30, opacity: cs}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.red}}>≈$5.5B</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: CHAMP}}>Credit Suisse alone</div></div></div>
      <RealTag text="REAL CASE" /><Src text="Credit Suisse Special Committee report (Jul 2021); SEC/DOJ filings (2022)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 Alexander survives
const Calm: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const n8 = ramp(f, A(L, 'n08'), A(L, 'n08', 20));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - n8}}><Horizon top="#f2b27a" mid="#ffe2c0" ground="#2f6fa8" gy={760} sun={[1500, 560, 70]} sunC="#ffcf8a" seed="ca3" sea /></AbsoluteFill>
      <AbsoluteFill style={{opacity: n8}}><LuxBg seed="ca4" /></AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - n8}}><Svg><rect x={0} y={760} width={1920} height={60} fill="#e8d6a8" /><Estate x={1260} y={780} s={0.8} kind="cliff" lit={0.4} />
        {['SMALL LOAN', 'CASH TO SPARE', 'NO FORCED SALE'].map((t, i) => <g key={i} opacity={ramp(f, P(L, 'n07', 0.2 + i * 0.2), P(L, 'n07', 0.2 + i * 0.2) + 12)}><SvgPill x={420} y={260 + i * 120} text={'✓ ' + t} size={36} c="#163d2a" fg={T.green} /></g>)}</Svg>
        <Person x={860} y={930} s={0.44} look={ALEX} pose="hips" mouth="smile" seed={40} /><CaseTag /></AbsoluteFill>
      <AbsoluteFill style={{opacity: n8}}><Svg>{Array.from({length: 12}).map((_, i) => <rect key={i} x={240 + i * 125} y={480} width={100} height={100} rx={12} fill={i === 9 ? '#a63a3a' : '#2a3448'} stroke={i === 9 ? T.red : '#1b1a22'} strokeWidth={i === 9 ? 6 : 3} opacity={ramp(f, A(L, 'n08') + i * 3, A(L, 'n08') + i * 3 + 8)} />)}</Svg>
        <Statement text="Leverage ruins them in the one year that isn't normal." at={A(L, 'n08', 6)} y={680} size={56} w={1600} hi={["isn't", 'normal.']} hiColor={T.red} /></AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 the lesson: concentration vs diversification
const Lesson: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const b = ramp(f, A(L, 'n92'), A(L, 'n92', 20)); const shake = Math.sin(f / 3) * 4;
  return (
    <AbsoluteFill>
      <LuxBg seed="le" />
      <Svg>
        <g transform={`translate(560,${640})`}><rect x={-100} y={-420} width={200} height={420} rx={10} fill="#a63a3a" stroke="#1b1a22" strokeWidth={5} transform={`rotate(${b * shake * 0.5})`} />
          <text y={-440} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>ONE STOCK</text><text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>+ HEAVY BORROWING</text></g>
        <g transform="translate(1360,640)" opacity={b}>{Array.from({length: 9}).map((_, i) => <rect key={i} x={-210 + (i % 3) * 140} y={-140 * (Math.floor(i / 3) + 1)} width={130} height={130} rx={10} fill={['#3c78c8', '#45a98a', '#c9a24a'][i % 3]} stroke="#1b1a22" strokeWidth={4} />)}
          <text y={-440} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.green}>DIVERSIFIED</text><text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>+ SMALL LOAN + SPARE CASH</text></g>
      </Svg>
      <Statement text="The problem wasn't spending." at={A(L, 'n91', 2)} out={A(L, 'n92', -4)} y={125} size={60} hi={["wasn't", 'spending.']} />
      <Statement text="A bad week — or a disaster." at={P(L, 'n92', 0.55)} y={125} size={60} hi={['disaster.']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH14 how much can he spend? borrowing power by asset
const Avail: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const not = ramp(f, P(L, 'o01', 0.6), P(L, 'o01', 0.7)); const lend = ramp(f, A(L, 'o02b'), A(L, 'o02b', 20)); const shrink = ramp(f, A(L, 'o02c'), A(L, 'o02c', 30), easeOut);
  const rows: [string, number, string, number][] = [['CASH + BONDS', 0.9, '#2f8f6a', 0.12], ['BIG LISTED STOCKS', 0.6, '#3c78c8', 0.3], ['ONE CONCENTRATED STOCK', 0.3, '#c9a24a', 0.5], ['PRIVATE COMPANY', 0.04, '#8a4a5a', 0.72]];
  return (
    <AbsoluteFill>
      <LuxBg seed="av" />
      <AbsoluteFill style={{opacity: 1 - lend}}>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 300, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 160, color: T.text}}>
          <span style={{position: 'relative'}}>$10,000,000,000<span style={{position: 'absolute', left: -20, right: -20, top: '50%', height: 14, background: T.red, transform: `scaleX(${not}) rotate(-3deg)`, transformOrigin: 'left', borderRadius: 7}} /></span></div>
        <Statement text="Cash + what banks will lend against assets they trust." at={A(L, 'o02', 4)} y={620} size={52} w={1600} hi={['lend', 'trust.']} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: lend * (1 - Math.min(1, shrink * 2))}}>
        {rows.map(([t, v, c, k], i) => { const o = ramp(f, P(L, 'o02b', k), P(L, 'o02b', k) + 20, easeOut); return <div key={i} style={{position: 'absolute', left: 220, top: 260 + i * 150, display: 'flex', alignItems: 'center', gap: 30, opacity: ramp(f, P(L, 'o02b', k), P(L, 'o02b', k) + 8)}}>
          <div style={{width: 520, fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.text, textAlign: 'right'}}>{t}</div>
          <div style={{width: 900, height: 70, borderRadius: 35, background: '#1a2132', overflow: 'hidden'}}><div style={{width: `${v * 100 * o}%`, height: '100%', background: c}} /></div></div>; })}
        <div style={{position: 'absolute', left: 760, top: 180, fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: GOLDL}}>HOW MUCH A BANK MAY LEND · ILLUSTRATIVE</div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: Math.max(0, shrink * 2 - 1)}}><Svg>{Array.from({length: 10}).map((_, i) => <g key={i} transform={`translate(${240 + i * 160},${560})`}><rect x={-60} y={-200 * (1 - shrink * (0.3 + 0.6 * ((i * 7) % 10) / 10))} width={120} height={200 * (1 - shrink * (0.3 + 0.6 * ((i * 7) % 10) / 10))} rx={8} fill={GOLDL} stroke="#1b1a22" strokeWidth={3} /></g>)}</Svg>
        <Statement text="Many rich-list fortunes would shrink if cashed out in one day." at={A(L, 'o02c', 4)} y={700} size={52} w={1600} hi={['shrink']} hiColor={T.red} /></AbsoluteFill>
      <CaseTag text="FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH14 cost + deadline, years of safe assets, unused credit lines, the real luxury
const Avail2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const lines = ramp(f, A(L, 'o03b'), A(L, 'o03b', 20)); const lux = ramp(f, A(L, 'o04'), A(L, 'o04', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="a2" />
      <AbsoluteFill style={{opacity: 1 - Math.max(lines, lux)}}><Svg>
        <g transform="translate(560,520)"><Bag x={0} y={80} s={1.2} label="LOAN" /><Clock x={150} y={-140} r={80} h={Math.floor(f / 60) % 12} m={(f * 2) % 60} /><text y={180} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>a cost + a deadline</text></g>
        <g transform="translate(1340,520)">{[0, 1, 2].map((i) => <g key={i} opacity={ramp(f, P(L, 'o03', 0.45 + i * 0.1), P(L, 'o03', 0.45 + i * 0.1) + 10)} transform={`translate(${(i - 1) * 170},0)`}><Bag x={0} y={60} s={0.6} label="SAFE" c="#9ac48a" /><text y={120} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} fill={CHAMP}>YEAR {i + 1}</text></g>)}
          <text y={200} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>years of spending, liquid</text></g>
      </Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: lines * (1 - lux)}}><Svg><BankB x={960} y={760} s={0.9} name="CREDIT LINE" c="#e6d4a8" />
        <g transform="translate(960,280)"><rect x={-320} y={-60} width={640} height={120} rx={20} fill="#0f1626" stroke={GOLDL} strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.text}>OPEN · UNUSED · <tspan fill={GOLDL}>$0 drawn</tspan></text></g></Svg>
        <Lower at={P(L, 'o03b', 0.4)} kicker="Just in case" text="Money that's there if a crisis comes" color={GOLDL} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: lux}}><Svg><VaultDoor x={960} y={460} r={200} open={0.2} spin={f * 0.5} glow={1} /><GoldDust n={60} seed="a2d" /></Svg>
        <Statement text="The real luxury: never being forced to sell." at={A(L, 'o04', 4)} y={760} size={64} w={1600} hi={['never', 'forced']} /></AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH14 Alexander's real math
const Avail3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = (x: number) => ramp(f, P(L, 'o91', x), P(L, 'o91', x) + 18, easeOut); const real = ramp(f, A(L, 'o92'), A(L, 'o92', 20)); const fin = ramp(f, A(L, 'o93'), A(L, 'o93', 24), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="a3" />
      <Svg>
        <line x1={240} y1={880} x2={1680} y2={880} stroke={T.muted} strokeWidth={3} />
        <g transform="translate(420,880)" opacity={k(0.1)}><rect x={-110} y={-50 * 0.3} width={220} height={50 * 0.3} fill="#7fdc7a" stroke="#1b1a22" strokeWidth={3} /><text y={-40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>$50M</text><text y={50} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={CHAMP}>CASH</text></g>
        <g transform="translate(860,880)" opacity={k(0.3)}><rect x={-110} y={-600 * k(0.3) * (1 - real * 0.75)} width={220} height={600 * k(0.3) * (1 - real * 0.75)} fill={real > 0.5 ? GOLDL : '#3c78c8'} stroke="#1b1a22" strokeWidth={3} opacity={0.9} />
          <rect x={-110} y={-600} width={220} height={600} fill="none" stroke="#3c78c8" strokeWidth={3} strokeDasharray="10 8" opacity={real} />
          <text y={-600 * (1 - real * 0.75) - 24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>{real > 0.5 ? 'a few $100M' : 'up to $1B'}</text><text y={50} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={CHAMP}>BORROWING</text></g>
        <g opacity={ramp(f, P(L, 'o91', 0.7), P(L, 'o91', 0.8)) * (1 - real)}><text x={1340} y={420} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.red}>"on paper"</text><text x={1340} y={490} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={30} fill={T.text}>advisers would never allow that</text></g>
        <g opacity={fin} transform="translate(1340,880)"><rect x={-120} y={-600} width={240} height={600} fill="none" stroke={T.muted} strokeWidth={3} strokeDasharray="8 8" /><text y={-620} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.muted}>$10B (to scale: off the chart)</text>
          <rect x={-120} y={-600 * 0.04 * 10} width={240} height={600 * 0.04 * 10} fill={GOLDL} opacity={0.4} /></g>
      </Svg>
      <Statement text="Still enormous. But not ten billion. Not even close." at={A(L, 'o93', 2)} y={125} size={58} w={1600} hi={['Not', 'close.']} />
      <CaseTag text="FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH14 midnight recap
const Night: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const items: [string, number][] = [['✈ BOUGHT A JET', 0.25], ['⌂ BID ON A HOUSE', 0.38], ['⚓ ORDERED A YACHT', 0.5], ['▣ $2B COMPANY TALKS', 0.66]];
  const cash = ramp(f, P(L, 'o05', 0.82), P(L, 'o05', 0.92));
  return (
    <AbsoluteFill>
      <Horizon top="#050a18" mid="#14203a" ground="#0b0f18" gy={860} stars={120} sun={[1580, 200, 46]} sunC="#f4eccf" seed="ni" />
      <Svg><Estate x={1300} y={860} s={0.8} kind="cliff" lit={1} /><Clock x={300} y={260} r={100} h={12} m={0} /></Svg>
      {items.map(([t, k], i) => { const o = ramp(f, P(L, 'o05', k), P(L, 'o05', k) + 12, easeOutBack); return <div key={i} style={{position: 'absolute', left: 140, top: 430 + i * 96, opacity: clamp01(o), transform: `translateX(${(1 - clamp01(o)) * -40}px)`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>{t}</div>; })}
      <div style={{position: 'absolute', left: 140, top: 840, opacity: cash, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: GOLDL}}>…without touching a pile of cash.</div>
      <DayTime text="12:00 AM" /><CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH15 ending: the two questions
const End: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const q2 = ramp(f, A(L, 'p02'), A(L, 'p02', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="en" dust={70} />
      <Svg>
        <g transform={`translate(${960 - q2 * 400},560)`} opacity={1 - q2 * 0.55}><Bag x={0} y={120} s={1.1} label="$" c="#9ac48a" /><text y={210} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>MOST PEOPLE</text></g>
        {q2 > 0 && <g opacity={q2} transform="translate(1360,560)"><VaultDoor x={0} y={0} r={140} open={0.1 + q2 * 0.3} spin={f * 0.6} glow={q2} /><text y={210} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={GOLDL}>THE WEALTHIEST</text></g>}
      </Svg>
      <Statement text={'"How much money do I have?"'} at={P(L, 'p01', 0.3)} out={A(L, 'p02', -4)} y={140} size={64} hi={['have?"']} />
      <Statement text="…an entirely different question." at={P(L, 'p02', 0.4)} y={140} size={64} hi={['different']} />
    </AbsoluteFill>
  );
};

const End2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fin = ramp(f, A(L, 'p04'), A(L, 'p04', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="e2" dust={90} />
      <Svg><GoldDust n={70} seed="e2d" /></Svg>
      <Statement text={'"How much money can my wealth give me access to?"'} at={A(L, 'p03', 2)} out={A(L, 'p04', -4)} y={380} size={70} w={1600} hi={['access']} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 330, textAlign: 'center', opacity: fin}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, letterSpacing: 8, color: CHAMP}}>THE DIFFERENCE BETWEEN</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, marginTop: 20}}>having <span style={{color: '#9ac48a'}}>money</span></div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text}}>and having <span style={{color: GOLDL}}>financial power</span>.</div></div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, 0, 20); const btn = ramp(f, P(L, 'p05', 0.3), P(L, 'p05', 0.3) + 14);
  return (
    <AbsoluteFill>
      <LuxBg seed="ou" />
      <FinnSuit x={560} y={1020} s={0.86} pose="cup" mouth="frown" brow="raise" look={0.4} />
      <div style={{position: 'absolute', left: 900, top: 300, opacity: t}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, letterSpacing: 4}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: '#c6d0de', marginTop: 14}}>the hidden side of money</div>
        <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 18, padding: '22px 44px', borderRadius: 16, background: '#e62117', opacity: btn, transform: `scale(${0.7 + 0.3 * easeOutBack(btn)})`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: 2, boxShadow: '0 20px 40px rgba(230,33,23,0.35)'}}>
          <svg width={52} height={38}><rect width={52} height={38} rx={10} fill="#fff" /><path d="M 20 10 L 36 19 L 20 28 Z" fill="#e62117" /></svg>SUBSCRIBE</div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {tax: Tax, tax2: Tax2, rates: Rates, bbd: Bbd, bbd2: Bbd2, taxother: Taxother, crash: Crash, call: Call, spiral: Spiral, redstone: Redstone, archegos: Archegos, calm: Calm, lesson: Lesson, avail: Avail, avail2: Avail2, avail3: Avail3, night: Night, end: End, end2: End2, outro: Outro};
export const _s4 = [Depth, Hourglass, Jet, Yacht, Tower, BankB, Flow, Layers, GoldDust, Stamp, B, io, Card, Sky, Ill];
