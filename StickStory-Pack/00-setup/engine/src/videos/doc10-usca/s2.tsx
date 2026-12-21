// doc10 ch8 (First Car) + ch9 (House) + ch10 (Starting a Family).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {US, CA, DuoBg, Split, Half, Room, Amount, PairBars, CoinStack, Home, ALEX, CHRIS, ALEX_WORK, CHRIS_WORK, WIFE_A, WIFE_C, KID_A, KID_C, INK, sh, fmtMoney} from '../../doc/usca';
import {DaycareBld} from './s0';
import {SP, A, P, Big, Src, SrcTop, Svg, Duel, Push, Sim} from './common';

// ---------------------------------------------------------------- helpers
export const Car: React.FC<{x: number; y: number; s?: number; c: string; o?: number; flip?: boolean; roll?: number}> = ({x, y, s = 1, c, o = 1, flip, roll = 0}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
    <ellipse cx={0} cy={8} rx={260} ry={20} fill="rgba(0,0,0,0.35)" />
    <path d="M -240 -40 Q -240 -90 -190 -96 L -120 -100 L -60 -170 Q -40 -186 -10 -186 L 110 -186 Q 140 -186 160 -166 L 220 -100 Q 250 -94 252 -60 L 252 -30 Q 252 -8 230 -8 L -226 -8 Q -240 -8 -240 -24 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -46 -164 L -100 -102 L 40 -102 L 40 -164 Z" fill="#bfe0f5" stroke={INK} strokeWidth={4} />
    <path d="M 62 -164 L 62 -102 L 196 -102 L 146 -164 Z" fill="#bfe0f5" stroke={INK} strokeWidth={4} />
    <path d="M -240 -50 L 252 -50" stroke={sh(c, 0.75)} strokeWidth={6} />
    <rect x={226} y={-80} width={22} height={14} rx={4} fill="#ffe7a0" /><rect x={-240} y={-80} width={16} height={14} rx={4} fill="#e8504d" />
    {[-150, 150].map((wx) => <g key={wx} transform={`translate(${wx},-8) rotate(${roll})`}><circle r={46} fill="#1c1f26" stroke={INK} strokeWidth={5} /><circle r={22} fill="#9aa4ae" />
      <line x1={-22} y1={0} x2={22} y2={0} stroke="#5a6470" strokeWidth={5} /><line x1={0} y1={-22} x2={0} y2={22} stroke="#5a6470" strokeWidth={5} /></g>)}
  </g>
);
const Lock: React.FC<{x: number; y: number; s?: number; open?: number; c?: string}> = ({x, y, s = 1, open = 0, c = '#e8c24a'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M -30 -10 L -30 -48 Q -30 -78 0 -78 Q 30 -78 30 -48 L 30 ${-10 - 30 * open}`} fill="none" stroke="#9aa4ae" strokeWidth={12} />
    <rect x={-46} y={-14} width={92} height={74} rx={12} fill={c} stroke={INK} strokeWidth={5} /><circle cx={0} cy={20} r={9} fill={INK} />
  </g>
);
const Ring: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><circle r={60} fill="none" stroke="#e8c24a" strokeWidth={16} /><circle r={60} fill="none" stroke={INK} strokeWidth={2} />
    <path d="M -20 -70 L 0 -100 L 20 -70 Z" fill="#cfe9ff" stroke={INK} strokeWidth={3} /></g>
);
const Weeks: React.FC<{x: number; y: number; n: number; fill: number; c: string; label?: string; per?: number; o?: number; cell?: number}> = ({x, y, n, fill, c, label, per = 13, o = 1, cell = 46}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {Array.from({length: n}).map((_, i) => <rect key={i} x={(i % per) * (cell + 8)} y={Math.floor(i / per) * (cell + 8)} width={cell} height={cell} rx={8} fill={i < fill ? c : 'rgba(255,255,255,0.08)'} stroke={i < fill ? INK : 'rgba(255,255,255,0.12)'} strokeWidth={2} />)}
    {label && <text x={0} y={-20} fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>{label}</text>}
  </g>
);

// ---------------------------------------------------------------- CH8 car
const Lot: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const drive = ramp(f, P(L, 'h01', 0.5), P(L, 'h01', 0.95), easeOut);
  return (
    <AbsoluteFill>
      <Room wall="#1c2636" floor="#252a33" win={false} y={760} />
      <Svg>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 340 + 20} y={160} width={6} height={600} fill="rgba(255,255,255,0.06)" />)}
        {Array.from({length: 18}).map((_, i) => <circle key={i} cx={60 + i * 106} cy={170} r={9} fill={['#f2b84b', '#4f8fe8', '#e8504d'][i % 3]} opacity={0.6 + 0.4 * Math.sin(f / 10 + i)} />)}
        <path d="M 60 170 Q 960 240 1860 170" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
        <Car x={520 - 140 * drive} y={860} s={1.05} c="#3d6fb8" roll={-drive * 200} />
        <Car x={1400 + 140 * drive} y={860} s={1.05} c="#b8423f" flip roll={drive * 200} />
        {[0, 1].map((k) => <g key={k} transform={`translate(${k ? 1400 + 140 * drive : 520 - 140 * drive},640) rotate(${k ? 6 : -6})`} opacity={1 - drive}>
          <rect x={-70} y={-40} width={140} height={80} rx={8} fill="#f4efe2" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#c8323a">NEW</text></g>)}
      </Svg>
      <Statement text="Both choose an average new vehicle." at={A(L, 'h01', 4)} y={300} size={54} hi={['average']} />
    </AbsoluteFill>
  );
};

const Price: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const conv = ramp(f, P(L, 'h03', 0.7), P(L, 'h03', 0.85), easeOut); const taxR = ramp(f, P(L, 'h03', 0.35), P(L, 'h03', 0.5));
  const taxU = ramp(f, P(L, 'h02', 0.55), P(L, 'h02', 0.7));
  return (
    <Duel d={d} seed="pc"
      l={{art: <Car x={480} y={420} s={1.2} c="#3d6fb8" />, amt: taxU > 0 ? 54000 : 51000, from: taxU > 0 ? 51000 : 0, at: taxU > 0 ? P(L, 'h02', 0.55) : P(L, 'h02', 0.2), label: taxU > 0 ? 'with 6% sales tax' : 'average new vehicle', y: 560}}
      r={{art: <Car x={480} y={420} s={1.2} c="#b8423f" flip />, amt: conv > 0 ? 49500 : taxR > 0 ? 71000 : 63000, from: conv > 0 ? 71000 : taxR > 0 ? 63000 : 0, at: conv > 0 ? P(L, 'h03', 0.7) : taxR > 0 ? P(L, 'h03', 0.35) : A(L, 'h03', 4), label: conv > 0 ? 'in U.S. dollars' : taxR > 0 ? 'with 13% HST' : 'average new vehicle', y: 560, cur: conv > 0 ? 'US' : 'CA'}}>
      <Src text="Kelley Blue Book ATP Nov 2026 · AutoTrader.ca price index · Michigan Treasury · CRA HST" />
    </Duel>
  );
};

const Loan: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pay = ramp(f, A(L, 'h05'), P(L, 'h05', 0.1));
  return (
    <AbsoluteFill>
      <DuoBg seed="lo" />
      {pay <= 0 && <Svg><g transform="translate(560,300)">
        {[['DOWN', '$5,000'], ['TERM', '6 years'], ['RATE', '7%']].map(([k, v], i) => { const o = ramp(f, P(L, 'h04', 0.15 + i * 0.22), P(L, 'h04', 0.15 + i * 0.22) + 12, easeOutBack);
          return <g key={i} transform={`translate(${i * 280},${(1 - o) * 30})`} opacity={o}><rect x={0} y={0} width={240} height={220} rx={20} fill="#0e1626" stroke={T.gold} strokeWidth={4} />
            <text x={120} y={70} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} letterSpacing={5} fill={T.gold}>{k}</text>
            <text x={120} y={150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={T.text}>{v}</text></g>; })}
      </g></Svg>}
      {pay <= 0 && <Statement text="Same deal on both sides." at={P(L, 'h04', 0.7)} y={640} size={52} />}
      {pay > 0 && <>
        <div style={{position: 'absolute', left: 958, top: 120, width: 4, height: 840, background: 'linear-gradient(180deg, transparent, rgba(238,242,247,0.5), transparent)'}} />
        <Amount x={480} y={260} at={A(L, 'h05')} to={840} label="Alex · per month" size={120} />
        <Amount x={480} y={560} at={P(L, 'h05', 0.25)} to={11100} label="interest over 6 years" size={84} color="#ff8a80" />
        <Amount x={1440} y={260} at={P(L, 'h05', 0.5)} to={1130} cur="CA" label="Chris · per month" size={120} />
        <Amount x={1440} y={560} at={P(L, 'h05', 0.75)} to={15000} cur="CA" label="interest over 6 years" size={84} color="#ff8a80" />
      </>}
      <Sim />
    </AbsoluteFill>
  );
};

const Running: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, A(L, 'h06'), B2(L, 'h06'), (x) => x);
  return (
    <AbsoluteFill>
      <DuoBg seed="ru2" k={0.5} />
      <Push d={d} z={[1.1, 1]}>
        <Svg>
          <Car x={960} y={760} s={1.6} c="#5a6a7a" />
          <g transform="translate(1100,500) rotate(-3)"><rect x={-130} y={-70} width={260} height={140} rx={10} fill="#f4efe2" stroke={INK} strokeWidth={4} />
            <text y={-12} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} fill="#5a5f6a">STICKER PRICE</text>
            <text y={44} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill="#1b1a22">$$$</text></g>
          {[0, 1, 2, 3, 4].map((i) => { const o = ramp(f, P(L, 'h06', 0.3 + i * 0.12), P(L, 'h06', 0.3 + i * 0.12) + 10); return <text key={i} x={500 + i * 230} y={300 - (i % 2) * 50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={70} fill="#ff8a80" opacity={o * (0.5 + 0.5 * t)}>+</text>; })}
        </Svg>
      </Push>
      <Statement text="Only the beginning." at={P(L, 'h06', 0.55)} y={140} size={64} hi={['beginning.']} />
    </AbsoluteFill>
  );
};
const B2 = (L: SP['L'], id: string) => L[id]?.b ?? 0;

const Insure: React.FC<SP> = ({d, L}) => {
  const shield = (c: string) => <g transform="translate(480,400)"><path d="M 0 -170 L 150 -110 L 140 30 Q 120 140 0 190 Q -120 140 -140 30 L -150 -110 Z" fill={c} stroke={INK} strokeWidth={6} opacity={0.9} />
    <path d="M -60 10 L -10 60 L 80 -50" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>;
  return (
    <Duel d={d} seed="in"
      l={{art: shield(US), amt: 2700, at: P(L, 'h07', 0.35), label: 'car insurance · per year', sub: 'among the most expensive states', y: 640, size: 100}}
      r={{art: shield(CA), amt: 2500, at: P(L, 'h07', 0.8), label: 'car insurance · per year', sub: 'Ontario average', y: 640, size: 100}}>
      <Src text="Bankrate / Insure.com Michigan averages 2026 · Ontario IBC & rate-comparison averages" />
    </Duel>
  );
};

const Running2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const items = ['Gas', 'Oil changes', 'Winter tires', 'Repairs', 'Parking'];
  const dep = ramp(f, P(L, 'h08', 0.6), B2(L, 'h08'), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="r2" />
      <Svg>
        {items.map((t, i) => { const at = P(L, 'h08', 0.05 + i * 0.1); const o = ramp(f, at, at + 12, easeOutBack);
          return <g key={i} transform={`translate(${260 + i * 350},${330 + (1 - o) * 40})`} opacity={o}><circle r={90} fill="#0e1626" stroke={T.gold} strokeWidth={4} />
            <text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>{t}</text></g>; })}
        <g transform="translate(560,560)" opacity={ramp(f, P(L, 'h08', 0.55), P(L, 'h08', 0.6))}>
          <line x1={0} y1={340} x2={820} y2={340} stroke="rgba(238,242,247,0.35)" strokeWidth={3} />
          <path d={`M 0 40 ${Array.from({length: 21}).map((_, i) => `L ${i * 41 * dep} ${40 + 260 * (1 - Math.pow(0.8, i * dep * 0.5))}`).join(' ')}`} fill="none" stroke="#ff8a80" strokeWidth={8} strokeLinejoin="round" />
          <text x={0} y={20} fontFamily={F.head} fontWeight={900} fontSize={28} fill={T.muted}>CAR VALUE</text>
          <text x={820} y={390} textAnchor="end" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>YEARS</text>
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

const Cardash: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const sub = ramp(f, P(L, 'h09', 0.6), P(L, 'h09', 0.7), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="cd" />
      <Amount x={560} y={260} at={P(L, 'h09', 0.1)} to={70000} size={110} label="Alex · 6 years to own & run" />
      <Amount x={1360} y={260} at={P(L, 'h09', 0.2)} to={70000} cur="CA" size={110} label="Chris · 6 years to own & run" />
      <Svg><g transform={`translate(960,640) scale(${0.6 + 0.4 * sub})`} opacity={sub}>
        <rect x={-330} y={-110} width={660} height={220} rx={30} fill="#0e1626" stroke={T.gold} strokeWidth={5} />
        <text y={-20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={56} fill={T.text}>CAR SUBSCRIPTION</text>
        <text y={50} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill={T.gold}>renews every month · cancel never</text>
      </g></Svg>
      <Sim />
    </AbsoluteFill>
  );
};

const Paidoff: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const yrs = ramp(f, P(L, 'h10', 0.35), P(L, 'h10', 0.7), (x) => x);
  return (
    <AbsoluteFill>
      <DuoBg seed="po" />
      <Svg>
        <Car x={560} y={560} s={0.9} c="#3d6fb8" roll={f * 3} />
        <Car x={1360} y={560} s={0.9} c="#b8423f" flip roll={-f * 3} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={yrs * 5 > i ? 1 : 0.15}><rect x={600 + i * 150} y={650} width={120} height={60} rx={10} fill={yrs * 5 > i ? '#45d98a' : 'rgba(255,255,255,0.1)'} stroke={INK} strokeWidth={3} />
          <text x={660 + i * 150} y={690} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#0f3320">$0</text></g>)}
      </Svg>
      <Stamp x={560} y={330} at={P(L, 'h10', 0.05)} text="PAID OFF" color="#45d98a" size={64} rot={-6} />
      <Stamp x={1360} y={330} at={P(L, 'h10', 0.12)} text="PAID OFF" color="#45d98a" size={64} rot={5} />
      <Statement text="Payment-free years: where they get ahead." at={P(L, 'h10', 0.72)} y={150} size={48} hi={['ahead.']} hiColor="#45d98a" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 house
const Houses: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const r = ramp(f, A(L, 'i01'), P(L, 'i01', 0.3), easeOutBack); const hs = ramp(f, P(L, 'i01', 0.45), P(L, 'i01', 0.7), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="ho" />
      <Svg>
        <g opacity={1 - hs}><Ring x={900} y={480} s={1.6 * r} rot={-14} /><Ring x={1020} y={480} s={1.6 * r} rot={14} /></g>
        <g opacity={hs}><Home x={480} y={820} s={1.4 * (0.7 + 0.3 * hs)} c="#d9d2c4" roof="#2f5fa8" lit={0.6} /><Home x={1440} y={820} s={1.4 * (0.7 + 0.3 * hs)} c="#d9d2c4" roof="#a8343a" lit={0.6} /></g>
        <rect x={0} y={820} width={1920} height={260} fill="#141c18" />
        <path d="M 900 820 Q 960 950 1020 1080 L 900 1080 Q 860 950 900 820 Z" fill="#1d3a5a" opacity={hs} />
      </Svg>
      <Big at={A(L, 'i01', 2)} out={P(L, 'i01', 0.45)} y={160} text="AGE 31" size={100} sub="married · ready for a house" />
      <Statement text="Identical houses. Opposite sides of the border." at={P(L, 'i01', 0.75)} y={140} size={52} hi={['Identical']} />
    </AbsoluteFill>
  );
};

const Hprice: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const conv = ramp(f, P(L, 'i03', 0.72), P(L, 'i03', 0.85)); const big = ramp(f, A(L, 'i04'), P(L, 'i04', 0.6), easeOutBack);
  return (
    <Duel d={d} seed="hp"
      l={{art: <Home x={480} y={520} s={1.1} roof="#2f5fa8" lit={0.6} sold={ramp(f, P(L, 'i02', 0.6), P(L, 'i02', 0.7))} />, amt: 300000, at: P(L, 'i02', 0.3), label: 'suburban Michigan', y: 600}}
      r={{art: <Home x={480} y={520} s={1.1 * (1 + 0.25 * big)} roof="#a8343a" lit={0.6} sold={ramp(f, P(L, 'i03', 0.5), P(L, 'i03', 0.6))} />, amt: conv > 0 ? 555000 : 800000, from: conv > 0 ? 800000 : 0, at: conv > 0 ? P(L, 'i03', 0.72) : P(L, 'i03', 0.25), label: conv > 0 ? 'in U.S. dollars' : 'suburban Ontario', y: 600, cur: conv > 0 ? 'US' : 'CA'}}>
      <Statement text="Same bedrooms. Same backyard. Almost twice the price." at={A(L, 'i04', 2)} y={860} size={46} hi={['twice']} />
      <Src text="Zillow Home Value Index, Michigan (2026) · CREA average price, Ontario (Nov 2026)" />
    </Duel>
  );
};

const Fhsa: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fill = ramp(f, P(L, 'i05', 0.3), P(L, 'i05', 0.8), (x) => x);
  return (
    <AbsoluteFill>
      <DuoBg seed="fh" split={0.6} />
      <Svg>
        <g transform="translate(1340,820)"><Home x={0} y={0} s={1.2} roof="#a8343a" lit={0.3 + 0.6 * fill} /></g>
        <g transform="translate(1340,560)"><CoinStack x={0} y={260} n={0} /></g>
        {Array.from({length: 5}).map((_, i) => { const t = Math.max(0, Math.min(1, fill * 5 - i)); return <g key={i} opacity={t > 0 && t < 1 ? 1 : 0}>
          <circle cx={700 + 640 * t} cy={420 + 260 * t * t - 200 * t} r={30} fill="#e8c24a" stroke={INK} strokeWidth={3} /></g>; })}
        <g transform="translate(160,250)">
          <rect x={0} y={0} width={620} height={440} rx={24} fill="#0e1626" stroke="#45d98a" strokeWidth={4} />
          <text x={30} y={66} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#45d98a" letterSpacing={2}>FIRST HOME SAVINGS ACCOUNT</text>
          {[['Up to', 'CA$8,000 / year'], ['Lifetime', 'CA$40,000'], ['Going in', 'tax-deductible'], ['Coming out', 'tax-free (home)']].map(([k, v], i) => { const o = ramp(f, P(L, 'i05', 0.25 + i * 0.15), P(L, 'i05', 0.25 + i * 0.15) + 12);
            return <g key={i} opacity={o}><text x={30} y={150 + i * 76} fontFamily={F.body} fontWeight={700} fontSize={28} fill={T.muted}>{k}</text>
              <text x={590} y={150 + i * 76} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>{v}</text></g>; })}
        </g>
      </Svg>
      <Big at={A(L, 'i05', 2)} out={P(L, 'i05', 0.25)} y={120} x={1340} text="SECRET WEAPON" size={64} color="#45d98a" />
      <Src text="Canada Revenue Agency – First Home Savings Account (FHSA)" />
    </AbsoluteFill>
  );
};

const Down: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const yrs = ramp(f, P(L, 'i06', 0.6), P(L, 'i06', 0.95), easeOut);
  return (
    <Duel d={d} seed="dn"
      l={{art: <><CoinStack x={480} y={560} n={6} r={44} /><g opacity={yrs}>{[0, 1].map((i) => <rect key={i} x={380 + i * 110} y={600} width={90} height={60} rx={8} fill={US} stroke={INK} strokeWidth={3} />)}<text x={480} y={700} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>years of saving</text></g></>, amt: 60000, at: P(L, 'i06', 0.2), label: '20% down', y: 170, size: 100}}
      r={{art: <><CoinStack x={480} y={560} n={16} r={44} /><g opacity={yrs}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={210 + i * 110} y={600} width={90} height={60} rx={8} fill={CA} stroke={INK} strokeWidth={3} />)}<text x={480} y={700} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>years of saving</text></g></>, amt: 160000, at: P(L, 'i06', 0.4), label: '20% down', y: 170, size: 100}} />
  );
};

const Ltt: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const ref = ramp(f, P(L, 'i06b', 0.45), P(L, 'i06b', 0.6), easeOut); const mi = ramp(f, P(L, 'i06b', 0.7), P(L, 'i06b', 0.82), easeOutBack);
  return (
    <AbsoluteFill>
      <DuoBg seed="lt" />
      <Svg>
        <g transform="translate(1100,200) rotate(2)">
          <rect x={0} y={0} width={620} height={560} rx={10} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <rect x={0} y={0} width={620} height={80} rx={10} fill={CA} /><rect x={0} y={60} width={620} height={20} fill={CA} />
          <text x={30} y={54} fontFamily={F.head} fontWeight={900} fontSize={30} fill="#fff">ONTARIO LAND TRANSFER TAX</text>
          <text x={30} y={170} fontFamily={F.body} fontWeight={700} fontSize={30} fill="#2a2e36">On CA$800,000</text>
          <text x={590} y={170} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#1b1a22">CA$12,475</text>
          <g opacity={ref}><text x={30} y={260} fontFamily={F.body} fontWeight={700} fontSize={30} fill="#2a2e36">First-time buyer refund</text>
            <text x={590} y={260} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#1a8a4a">−CA$4,000</text>
            <line x1={30} y1={300} x2={590} y2={300} stroke={INK} strokeWidth={3} />
            <text x={30} y={380} fontFamily={F.head} fontWeight={900} fontSize={36} fill="#2a2e36">Chris pays</text>
            <text x={590} y={380} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={52} fill="#c8323a">≈ CA$8,475</text></g>
        </g>
        <g transform={`translate(480,480) scale(${mi})`} opacity={mi}>
          <rect x={-300} y={-150} width={600} height={300} rx={24} fill="#0e1626" stroke={US} strokeWidth={4} />
          <text y={-60} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill="#9cc4ff" letterSpacing={4}>MICHIGAN TRANSFER TAX</text>
          <text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={T.text}>usually paid</text>
          <text y={100} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={T.gold}>by the seller</text>
        </g>
      </Svg>
      <Src text="Ontario Ministry of Finance LTT calculator & refund · Michigan Dept. of Treasury (state + county transfer tax)" />
    </AbsoluteFill>
  );
};

const Usmort: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const line = ramp(f, A(L, 'i08', 8), P(L, 'i08', 0.95), easeOut); const lk = ramp(f, P(L, 'i08', 0.85), P(L, 'i08', 0.95), easeOutBack);
  const what = ramp(f, A(L, 'i09'), P(L, 'i09', 0.6), (x) => x);
  return (
    <AbsoluteFill>
      <DuoBg seed="um" split={0.7} />
      <Svg>
        <g transform="translate(420,250)">
          <text x={0} y={0} fontFamily={F.head} fontWeight={900} fontSize={44} fill="#9cc4ff">ALEX · 30-YEAR FIXED · 7.15%</text>
          <line x1={0} y1={360} x2={1080} y2={360} stroke="rgba(238,242,247,0.35)" strokeWidth={3} />
          {[0, 5, 10, 15, 20, 25, 30].map((y) => <text key={y} x={y * 36} y={400} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} fill={T.muted}>{y}</text>)}
          <rect x={0} y={180} width={1080 * line} height={16} rx={8} fill={US} />
          <path d={`M 0 ${120 + 60 * Math.sin(f / 20) * what} Q 540 ${80 - 80 * what} 1080 ${180 + 120 * what * Math.sin(f / 15)}`} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={4} strokeDasharray="12 10" opacity={what} />
          <text x={1080} y={160} textAnchor="end" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted} opacity={what}>market rates…</text>
        </g>
        <Lock x={1530} y={440} s={1.2 * lk} />
      </Svg>
      <Statement text="Two countries. Two very different mortgages." at={A(L, 'i07', 3)} out={A(L, 'i08')} y={470} size={52} hi={['different']} />
      <Big at={P(L, 'i08', 0.6)} y={720} text="$1,620 / month" size={90} color={US} sub="locked for all 30 years" />
      <Stamp x={960} y={975} at={A(L, 'i09', 10)} out={P(L, 'i09', 0.5)} text="RATES FALL → REFINANCE" color="#45d98a" size={40} rot={-3} />
      <Stamp x={960} y={975} at={P(L, 'i09', 0.55)} text="RATES RISE → NO CHANGE" color="#9cc4ff" size={40} rot={3} />
      <SrcTop text="Freddie Mac PMMS, Dec 2026 (30-yr fixed average)" />
    </AbsoluteFill>
  );
};

const Camort: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'i10', 0.15), P(L, 'i10', 0.5), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="cm" split={0.7} />
      <Svg>
        <g transform="translate(420,250)">
          <text x={0} y={0} fontFamily={F.head} fontWeight={900} fontSize={44} fill="#ffb3ae">CHRIS · 25 YEARS · 5-YEAR FIXED · 4.84%</text>
          {[0, 1, 2, 3, 4].map((i) => { const o = Math.max(0, Math.min(1, g * 5 - i));
            return <g key={i} opacity={o}><rect x={i * 216} y={140} width={200} height={90} rx={12} fill={i === 0 ? CA : 'rgba(232,80,77,0.25)'} stroke={i === 0 ? INK : '#ffb3ae'} strokeWidth={3} strokeDasharray={i === 0 ? undefined : '10 8'} />
              <text x={i * 216 + 100} y={196} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={T.text}>{i === 0 ? 'TERM 1' : 'renew?'}</text></g>; })}
          {[0, 5, 10, 15, 20, 25].map((y) => <text key={y} x={y * 43.2} y={280} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} fill={T.muted}>{y}</text>)}
        </g>
      </Svg>
      <Big at={P(L, 'i10', 0.7)} y={600} text="CA$3,660 / month" size={90} color={CA} sub="on a CA$640,000 mortgage" />
      <SrcTop text="Bank of Canada / big-bank posted 5-yr fixed, Dec 2026" />
    </AbsoluteFill>
  );
};

const Renew: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a1 = ramp(f, A(L, 'i12'), P(L, 'i12', 0.35), easeOut); const a2 = ramp(f, P(L, 'i12', 0.45), P(L, 'i12', 0.8), easeOut);
  const X0 = 360, X5 = 960, X1 = 1560, Y = 640;
  return (
    <AbsoluteFill>
      <DuoBg seed="rn" split={0.6} />
      <Svg>
        <line x1={X0} y1={820} x2={X1} y2={820} stroke="rgba(238,242,247,0.35)" strokeWidth={3} />
        <text x={X0} y={860} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>YEAR 0</text>
        <text x={X5} y={860} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.gold}>YEAR 5 · RENEWAL</text>
        <path d={`M ${X0} ${Y} L ${X5} ${Y}`} stroke={CA} strokeWidth={10} strokeLinecap="round" />
        <path d={`M ${X5} ${Y} L ${X1} ${Y}`} stroke="rgba(255,179,174,0.5)" strokeWidth={6} strokeDasharray="14 10" />
        <path d={`M ${X5} ${Y} L ${X5} ${Y - 120 * a1} L ${X5 + 600 * a1} ${Y - 120 * a1}`} fill="none" stroke="#ff8a80" strokeWidth={8} opacity={a1} />
        <path d={`M ${X5} ${Y} L ${X5} ${Y - 250 * a2} L ${X5 + 600 * a2} ${Y - 250 * a2}`} fill="none" stroke="#ff5a50" strokeWidth={8} opacity={a2} />
        <text x={X1} y={Y - 135} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={38} fill="#ff8a80" opacity={a1}>+1 point → +CA$300/mo</text>
        <text x={X1} y={Y - 265} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={38} fill="#ff5a50" opacity={a2}>+2 points → +CA$600/mo</text>
      </Svg>
      <Statement text="After five years, Chris must renew." at={A(L, 'i11', 2)} out={A(L, 'i13')} y={150} size={56} hi={['renew.']} />
      <Statement text="Same house. Different stories." at={A(L, 'i13', 4)} y={150} size={56} hi={['Different']} />
    </AbsoluteFill>
  );
};

const Share: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a = ramp(f, P(L, 'i14', 0.4), P(L, 'i14', 0.6), easeOut); const b = ramp(f, P(L, 'i14', 0.7), P(L, 'i14', 0.9), easeOut);
  const donut = (cx: number, p: number, c: string, txt: string) => { const r = 200; const C = 2 * Math.PI * r;
    return <g transform={`translate(${cx},540)`}><circle r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={70} />
      <circle r={r} fill="none" stroke={c} strokeWidth={70} strokeDasharray={`${C * p} ${C}`} transform="rotate(-90)" />
      <text y={24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={84} fill={T.text}>{txt}</text></g>; };
  return (
    <AbsoluteFill>
      <DuoBg seed="sh" />
      <Svg>{donut(560, 0.13 * a, US, Math.round(13 * a) + '%')}{donut(1360, 0.29 * b, CA, Math.round(29 * b) + '%')}</Svg>
      <div style={{position: 'absolute', left: 0, width: 1120, top: 800, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: '#9cc4ff'}}>of Alex's family income</div>
      <div style={{position: 'absolute', left: 800, width: 1120, top: 800, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: '#ffb3ae'}}>of Chris's family income</div>
      <Statement text="Mortgage vs. household income (~150k local)" at={A(L, 'i14', 2)} y={110} size={44} />
    </AbsoluteFill>
  );
};

const Years: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const row = (y: number, n: number, c: string, at: number) => Array.from({length: Math.ceil(n)}).map((_, i) => { const o = ramp(f, at + i * 8, at + i * 8 + 10, easeOutBack); const w = i + 1 > n ? (n - i) : 1;
    return <rect key={i} x={560 + i * 190} y={y} width={170 * w} height={130} rx={14} fill={c} stroke={INK} strokeWidth={4} opacity={o} transform={`translate(0,${(1 - o) * 30})`} />; });
  return (
    <AbsoluteFill>
      <DuoBg seed="ye" />
      <Svg>
        <Home x={330} y={460} s={0.55} roof="#2f5fa8" lit={0.6} /><Home x={330} y={800} s={0.55} roof="#a8343a" lit={0.6} />
        {row(330, 2, US, P(L, 'i14b', 0.3))}
        {row(670, 5.3, CA, P(L, 'i14b', 0.55))}
      </Svg>
      <Statement text="Price of the house, in years of family income" at={A(L, 'i14b', 2)} y={120} size={46} hi={['years']} />
      <div style={{position: 'absolute', left: 980, top: 350, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: '#9cc4ff', opacity: ramp(f, P(L, 'i14b', 0.35), P(L, 'i14b', 0.45))}}>≈ 2 years</div>
      <div style={{position: 'absolute', left: 1180, top: 830, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: '#ffb3ae', opacity: ramp(f, P(L, 'i14b', 0.75), P(L, 'i14b', 0.85))}}>5+ years</div>
    </AbsoluteFill>
  );
};

const Proptax: React.FC<SP> = ({d, L}) => (
  <Duel d={d} seed="pt"
    l={{art: <Home x={480} y={540} s={1} roof="#2f5fa8" lit={0.5} />, amt: 4000, at: P(L, 'i15', 0.4), label: 'property tax · per year', y: 620}}
    r={{art: <Home x={480} y={540} s={1} roof="#a8343a" lit={0.5} />, amt: 8000, at: P(L, 'i15', 0.75), label: 'property tax · per year', y: 620}}>
    <Src text="Michigan average effective rate (Tax Foundation) · Ontario municipal averages" />
  </Duel>
);

const Interest: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, P(L, 'i16', 0.45), P(L, 'i16', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <DuoBg seed="it" />
      <Amount x={960} y={170} at={P(L, 'i16', 0.05)} to={340000} size={120} label="Alex · 30 years of mortgage interest" color="#ff8a80" />
      <Svg><g opacity={p}>
        <PairBars x={340} y={520} w={860} a={643000} b={875000} max={900000} p={p} la="Alex · ≈ $643,000" lb="Chris · ≈ $875,000 (U.S. $)" h={80} title="WHOLE PURCHASE · DOWN PAYMENT + ALL MORTGAGE PAYMENTS" />
      </g></Svg>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 900, textAlign: 'center', fontFamily: F.body, fontWeight: 600, fontSize: 24, color: T.muted, opacity: p}}>Illustrative · assumes Chris's rate stays at 4.84% after every renewal</div>
    </AbsoluteFill>
  );
};

const Gains: React.FC<SP> = ({d, L}) => (
  <Duel d={d} seed="gn"
    l={{art: <Home x={480} y={700} s={0.9} roof="#2f5fa8" lit={0.6} sold={1} />, text: 'Tax-free profit up to $500,000 (married couple)', textAt: P(L, 'i17', 0.5), y: 720, textColor: '#9cc4ff'}}
    r={{art: <Home x={480} y={700} s={0.9} roof="#a8343a" lit={0.6} sold={1} />, text: 'Principal residence: profit 100% tax-free', textAt: P(L, 'i17', 0.3), y: 720, textColor: '#ffb3ae'}}>
    <Statement text="Far in the future: selling the house." at={A(L, 'i17', 2)} y={170} size={50} />
    <Src text="IRS Publication 523 · CRA principal residence exemption" />
  </Duel>
);

// ---------------------------------------------------------------- CH10 family
const Wedding: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cut = ramp(f, P(L, 'j01', 0.7), P(L, 'j01', 0.9), easeOut);
  return (
    <Duel d={d} seed="we"
      l={{art: <><Ring x={430} y={360} s={1.3} rot={-10} /><Ring x={530} y={360} s={1.3} rot={10} /></>, amt: cut > 0 ? 18000 : 33000, from: cut > 0 ? 33000 : 0, at: cut > 0 ? P(L, 'j01', 0.7) : P(L, 'j01', 0.25), label: cut > 0 ? 'kept it smaller' : 'average U.S. wedding', y: 560}}
      r={{art: <><Ring x={430} y={360} s={1.3} rot={-10} /><Ring x={530} y={360} s={1.3} rot={10} /></>, amt: cut > 0 ? 18000 : 32000, from: cut > 0 ? 32000 : 0, at: cut > 0 ? P(L, 'j01', 0.72) : P(L, 'j01', 0.45), label: cut > 0 ? 'kept it smaller' : 'average Canadian wedding', y: 560}}>
      <Statement text="We skipped something." at={A(L, 'j01', 2)} out={P(L, 'j01', 0.2)} y={150} size={56} />
      <Src text="The Knot Real Weddings Study 2025 · Wedding Bells (Canada) 2025" />
    </Duel>
  );
};

const Baby2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k2 = ramp(f, P(L, 'j02', 0.65), P(L, 'j02', 0.8));
  return (
    <AbsoluteFill>
      <DuoBg seed="b2" />
      <Push d={d} z={[1, 1.05]} oy={800}>
        <Split left={<>
          <Person x={300} y={980} s={0.42} look={ALEX} seed={1} />
          <Person x={520} y={980} s={0.38} look={WIFE_A} seed={2} />
          <Person x={680} y={980} s={0.24} look={KID_A} seed={3} pose="wave" />
          <Person x={800} y={980} s={0.18} look={KID_A} seed={4} o={k2} />
        </>} right={<>
          <Person x={660} y={980} s={0.42} look={CHRIS} seed={5} flip />
          <Person x={440} y={980} s={0.38} look={WIFE_C} seed={6} flip />
          <Person x={280} y={980} s={0.24} look={KID_C} seed={7} pose="wave" flip />
          <Person x={160} y={980} s={0.18} look={KID_C} seed={8} o={k2} flip />
        </>} />
      </Push>
      <Big at={A(L, 'j02', 2)} y={250} text={k2 > 0 ? 'AGE 35' : 'AGE 33'} size={100} sub={k2 > 0 ? 'a second child' : 'first child'} />
    </AbsoluteFill>
  );
};

const Leave: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = Math.round(52 * ramp(f, P(L, 'j03', 0.5), P(L, 'j04', 0.4), (x) => x)); const sh2 = ramp(f, P(L, 'j04', 0.4), P(L, 'j04', 0.6));
  return (
    <AbsoluteFill>
      <DuoBg seed="lv" split={0.6} />
      <Svg>
        <Weeks x={260} y={360} n={52} fill={w} c={CA} label="CHRIS'S WIFE · PAID LEAVE (EI)" cell={60} />
        <Weeks x={260} y={620} n={5} fill={Math.round(5 * sh2)} c="#ffb3ae" label="+ shared weeks" cell={60} o={sh2} />
      </Svg>
      <Big at={P(L, 'j03', 0.6)} y={110} x={1350} text="55%" size={100} color={CA} sub="of earnings · up to CA$729/week" />
      <Stamp x={1500} y={820} at={P(L, 'j04', 0.75)} text="JOB PROTECTED" color="#45d98a" size={52} rot={-5} />
      <Src text="Service Canada – EI maternity & parental benefits 2026" />
    </AbsoluteFill>
  );
};

const Fmla: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = Math.round(12 * ramp(f, P(L, 'j05', 0.15), P(L, 'j05', 0.35)));
  return (
    <AbsoluteFill>
      <DuoBg seed="fm" split={0.6} />
      <Svg>
        <Weeks x={260} y={360} n={52} fill={w} c="#6a7a8e" label="ALEX'S WIFE · FEDERAL FMLA LEAVE" cell={60} />
      </Svg>
      <Stamp x={600} y={470} at={P(L, 'j05', 0.38)} text="UNPAID" color="#ff5a50" size={64} rot={-6} />
      <Statement text="Only if the employer is big enough, and she has worked there long enough." at={P(L, 'j05', 0.55)} out={A(L, 'j06')} y={700} size={40} w={1300} />
      <Statement text="Michigan: no state paid family leave program." at={A(L, 'j06', 2)} y={700} size={48} hi={['no']} hiColor="#ff8a80" />
      <Statement text="Paid? Depends on the employer." at={P(L, 'j06', 0.5)} y={820} size={44} hi={['employer.']} />
      <Src text="U.S. Department of Labor – FMLA · Michigan: no statewide paid family leave (2026)" />
    </AbsoluteFill>
  );
};

const Care2: React.FC<SP> = ({d, L}) => (
  <Duel d={d} seed="c2"
    l={{art: <DaycareBld x={480} y={460} c="#2f5fa8" sign="2 KIDS" />, amt: 24000, at: P(L, 'j07', 0.4), label: 'daycare · two kids · per year', y: 520}}
    r={{art: <DaycareBld x={480} y={460} c="#a8343a" sign="2 KIDS" />, amt: 9500, at: P(L, 'j07', 0.75), label: 'daycare · two kids · per year', y: 520}}>
    <Src text="Child Care Aware of America 2025 (Michigan) · Ontario CWELCC average fees" />
  </Duel>
);

const Benefit2: React.FC<SP> = ({d, L}) => (
  <Duel d={d} seed="bf"
    l={{art: <CoinStack x={480} y={480} n={10} r={50} />, amt: 4400, at: P(L, 'j08', 0.3), label: 'two Child Tax Credits · per year', y: 560}}
    r={{art: <CoinStack x={480} y={480} n={15} r={50} />, amt: 6500, at: P(L, 'j08', 0.7), label: 'Canada Child Benefit · per year', y: 560}}>
    <Src text="IRS Child Tax Credit 2026 ($2,200/child) · CRA CCB calculator, family income ≈ CA$150k" />
  </Duel>
);

const Squeeze: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, A(L, 'j09'), P(L, 'j09', 0.4), easeOut); const p2 = ramp(f, P(L, 'j09', 0.5), P(L, 'j09', 0.85), easeOut);
  const storm = ramp(f, A(L, 'j09b'), P(L, 'j09b', 0.6), (x) => x);
  return (
    <AbsoluteFill>
      <DuoBg seed="sq" dark={0.5 * storm} />
      <Svg o={1 - 0.6 * storm}>
        <PairBars x={420} y={250} w={760} a={24000} b={19440} max={45000} p={p} la="$24,000" lb="$19,440" title="ALEX · BIGGEST BILLS PER YEAR" na="DAYCARE" nb="MORTGAGE" ca="#e8c24a" cb={US} />
        <PairBars x={420} y={500} w={760} a={9500} b={43920} max={45000} p={p2} la="CA$9,500" lb="CA$43,920" title="CHRIS · BIGGEST BILLS PER YEAR" na="DAYCARE" nb="MORTGAGE" ca="#e8c24a" cb={CA} />
      </Svg>
      {storm > 0 && <Svg o={storm}>{Array.from({length: 40}).map((_, i) => { const x = (i * 97) % 1920; const y = ((f * 14 + i * 53) % 1100) - 40; return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 40} stroke="rgba(180,200,230,0.35)" strokeWidth={3} />; })}</Svg>}
      <Statement text="Life throws them its hardest test." at={P(L, 'j09b', 0.4)} y={120} size={56} hi={['hardest']} hiColor="#ff8a80" />
    </AbsoluteFill>
  );
};

export const SCENES2: Record<string, React.FC<SP>> = {
  lot: Lot, price: Price, loan: Loan, running: Running, insure: Insure, running2: Running2, cardash: Cardash, paidoff: Paidoff,
  houses: Houses, hprice: Hprice, fhsa: Fhsa, down: Down, ltt: Ltt, usmort: Usmort, camort: Camort, renew: Renew, share: Share, years: Years, proptax: Proptax, interest: Interest, gains: Gains,
  wedding: Wedding, baby2: Baby2, leave: Leave, fmla: Fmla, care2: Care2, benefit2: Benefit2, squeeze: Squeeze,
};
void Half; void Room; void ALEX_WORK; void CHRIS_WORK; void fmtMoney; void Sim;
export {Weeks, Lock, Ring};
