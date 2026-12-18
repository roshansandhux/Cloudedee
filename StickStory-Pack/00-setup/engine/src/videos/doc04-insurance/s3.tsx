// doc04 chapter 6 (how insurers invest your money) + chapter 7 (why some claims are denied).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Cam, Appear, DarkBg, Chip, Stamp, BigStat, Statement, HBar} from '../../doc/kit';
import {FinnSuit} from '../../doc/FinnSuit';
import {Person} from '../../doc/Person';
import {Svg, House, Car, Coin, CoinRain, CoinPile, Shield, Policy, SkyGround, Skyline, Dot, LineChart, Donut, Water, Rain, pop, INK, sh} from '../../doc/ins';
import {SP, A, B, P, Big, Lower, Src, io, NoChip, Card} from './common';

// ---------------------------------------------------------------- TIMING: you pay first, they pay later
export const Timing: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tl = ramp(f, A(L, 'f02', 0), B(L, 'f02', 0));
  const pile = ramp(f, A(L, 'f03', 0), d);
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,110" seed="tm" />
      <Statement text="You pay first. They pay later." at={P(L, 'f01', 0.45)} y={150} size={84} hi={['first.', 'later.']} />
      <Svg o={ramp(f, A(L, 'f02', -6), A(L, 'f02', 6))}>
        <line x1={200} y1={560} x2={1720} y2={560} stroke="rgba(238,242,247,0.35)" strokeWidth={6} strokeLinecap="round" />
        <line x1={200} y1={560} x2={200 + 1520 * tl} y2={560} stroke={T.gold} strokeWidth={8} strokeLinecap="round" />
        {[{u: 0, l: 'PREMIUM', c: T.green}, {u: 0.25, l: 'months later', c: T.cyan}, {u: 0.7, l: 'years (lawsuits)', c: T.gold}, {u: 1, l: 'maybe never', c: T.muted}].map((m, i) => { const t = clamp01((tl - m.u + 0.05) * 8);
          return <g key={i} opacity={t}><circle cx={200 + 1520 * m.u} cy={560} r={18} fill={m.c} /><text x={200 + 1520 * m.u} y={630} textAnchor="middle" fill={m.c} fontFamily={F.head} fontWeight={800} fontSize={28}>{m.l}</text></g>; })}
        <Coin x={200} y={470} r={44} spin={0.9} />
        <g opacity={pile}><rect x={720} y={680} width={480} height={260} rx={22} fill="rgba(8,14,26,0.85)" stroke="rgba(242,184,75,0.5)" strokeWidth={2} />
          <CoinPile x={960} y={900} p={pile * 0.8} w={360} r={20} /></g>
      </Svg>
      <Appear at={P(L, 'f03', 0.5)}><Chip x={960} y={990} center text="…and it doesn't sit still" color={T.gold} size={28} /></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FLOAT: Berkshire
export const Float: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const word = io(f, 0, A(L, 'f05', -4));
  const bk = io(f, A(L, 'f05', -4), A(L, 'f08', -4));
  const quote = ramp(f, A(L, 'f08', -4), A(L, 'f08', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="70,60,20" seed="flo" />
      <div style={{position: 'absolute', inset: 0, opacity: word}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.gold}}>MONEY THAT BELONGS TO FUTURE CLAIMS</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 240, color: T.text, letterSpacing: 10, transform: `translateY(${Math.sin(f / 18) * 10}px)`, textShadow: '0 0 60px rgba(242,184,75,0.5)'}}>FLOAT</div>
        </div>
        <Svg>{Array.from({length: 12}).map((_, i) => <Coin key={i} x={200 + i * 140} y={860 + Math.sin(f / 15 + i) * 22} r={30} spin={Math.abs(Math.cos(f / 20 + i))} />)}</Svg>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: bk}}>
        <Lower at={A(L, 'f05', 4)} kicker="Warren Buffett's company" text="Berkshire Hathaway" color={T.gold} x={160} y={140} />
        <BigStat x={160} y={330} at={A(L, 'f06', 4)} kicker="insurance float · end of 2024" value={171} fmt={(v) => `$${Math.round(v)} BILLION`} sub="held, invested — and paid back when claims arrive" color={T.gold} size={110} w={1000} />
        <BigStat x={160} y={640} at={A(L, 'f07', 4)} kicker="insurance investment income · 2024" value={13.7} fmt={(v) => `$${v.toFixed(1)} BILLION`} sub="on top of the profit from insurance itself" color={T.green} size={90} w={1000} />
        <Svg><CoinPile x={1500} y={900} p={ramp(f, A(L, 'f06', 0), B(L, 'f07', 0))} w={420} r={26} /></Svg>
        <Src text="Berkshire Hathaway 2024 annual report & shareholder letter" />
      </div>
      {quote > 0 && <div style={{position: 'absolute', inset: 0, opacity: quote}}>
        <DarkBg tint="40,50,80" seed="flq" />
        <div style={{position: 'absolute', left: 260, right: 260, top: 300, textAlign: 'center', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 64, color: T.text, lineHeight: 1.3}}>
          “Like someone giving you money to invest — and sometimes even <span style={{color: T.gold}}>paying you</span> to take it.”
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted, opacity: ramp(f, P(L, 'f08', 0.6), P(L, 'f08', 0.7))}}>BUFFETT'S IDEA OF FLOAT · PARAPHRASED</div>
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PORTFOLIO: $9 trillion, mostly bonds
export const Portfolio: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const pie = io(f, A(L, 'f10', -4), A(L, 'f13', -4));
  const p = ramp(f, A(L, 'f11', 0), P(L, 'f11', 0.6)) * 0.604 + ramp(f, A(L, 'f12', 0), B(L, 'f12', 0)) * 0.396;
  const world = ramp(f, A(L, 'f13', -4), A(L, 'f13', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="20,60,100" seed="pf" />
      <div style={{position: 'absolute', inset: 0, opacity: io(f, 0, A(L, 'f10', -4))}}>
        <Svg><Skyline y={1080} c="#14203a" lights={0.5} seed="pfs" h={1.2} o={0.7} /></Svg>
        <BigStat x={960} y={300} at={A(L, 'f09', 4)} align="center" kicker="cash & invested assets · US insurers · end 2024" value={8.98} fmt={(v) => `≈ $${v.toFixed(2)} TRILLION`} color={T.gold} size={120} w={1500} />
        <Src text="NAIC Capital Markets Special Report (year-end 2024)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: pie}}>
        <Statement text="Mostly safe, boring things." at={A(L, 'f10', 0)} y={110} size={64} hi={['boring']} />
        <Svg><Donut x={620} y={600} r={250} w={110} p={p} parts={[{v: 60.4, c: T.cyan}, {v: 13, c: T.gold}, {v: 8, c: T.green}, {v: 6, c: T.teal}, {v: 12.6, c: T.muted}]} /></Svg>
        <div style={{position: 'absolute', left: 620 - 200, width: 400, top: 550, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text, opacity: ramp(f, P(L, 'f11', 0.3), P(L, 'f11', 0.5))}}>60%</div>
        <div style={{position: 'absolute', left: 1020, top: 330, width: 800}}>
          {[{c: T.cyan, l: 'Bonds', s: 'loans to governments & companies', at: A(L, 'f11', 0)}, {c: T.gold, l: 'Stocks', s: '', at: A(L, 'f12', 0)}, {c: T.green, l: 'Mortgages & real estate', s: '', at: P(L, 'f12', 0.3)}, {c: T.teal, l: 'Cash', s: '', at: P(L, 'f12', 0.5)}, {c: T.muted, l: 'Other investments', s: '', at: P(L, 'f12', 0.7)}].map((r) => { const t = ramp(f, r.at, r.at + 12, easeOut);
            return <div key={r.l} style={{display: 'flex', alignItems: 'baseline', margin: '22px 0', opacity: t}}><div style={{width: 22, height: 22, borderRadius: 5, background: r.c, marginRight: 20}} /><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 42, color: T.text}}>{r.l}</div><div style={{fontFamily: F.body, fontSize: 24, color: T.muted, marginLeft: 16}}>{r.s}</div></div>; })}
        </div>
        <Src text="NAIC: bonds ≈ 60.4% of US insurer cash & invested assets (2024); other slices approximate" />
      </div>
      {world > 0 && <div style={{position: 'absolute', inset: 0, opacity: world}}>
        <SkyGround top="#3a6a9a" bot="#c8dcea" ground="#5a6a5a" hills="#7a9a6a" gy={820} sun={[1650, 170, 46]}>
          <path d="M -20 900 L 1960 760 L 1960 820 L -20 980 Z" fill="#3a3d45" />
          <path d="M -20 940 L 1960 790" stroke="#f2d48a" strokeWidth={6} strokeDasharray="40 30" />
          <rect x={760} y={420} width={380} height={380} fill="#e8eef5" stroke={INK} strokeWidth={6} /><rect x={900} y={460} width={100} height={100} fill={T.red} /><rect x={930} y={480} width={40} height={60} fill="#fff" /><rect x={910} y={500} width={80} height={20} fill="#fff" />
          <rect x={1340} y={520} width={300} height={280} fill="#a8b8c8" stroke={INK} strokeWidth={6} />
          {Array.from({length: 9}).map((_, i) => <rect key={i} x={1360 + (i % 3) * 90} y={540 + Math.floor(i / 3) * 80} width={60} height={50} fill="#6fd6ff" opacity={0.7} />)}
        </SkyGround>
        <Svg>{[[400, 860], [960, 380], [1490, 480]].map(([x, y], i) => { const t = ramp(f, P(L, 'f13', 0.15 + i * 0.25), P(L, 'f13', 0.3 + i * 0.25)); return <Coin key={i} x={x} y={y - 120 * t} r={40} o={t} spin={0.9} />; })}</Svg>
        {[['a highway', 400], ['a hospital', 950], ['a company', 1490]].map(([t, x], i) => <Appear key={i} at={P(L, 'f13', 0.18 + i * 0.25)}><Chip x={x as number} y={140} center text={t as string} color="#14202e" size={28} solid /></Appear>)}
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RATES: interest rates matter
const RATES: [number, number][] = [[0, 0.32], [0.1, 0.25], [0.2, 0.2], [0.3, 0.18], [0.45, 0.12], [0.55, 0.06], [0.65, 0.1], [0.75, 0.35], [0.85, 0.48], [1, 0.44]];
export const Rates: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const life = ramp(f, A(L, 'f16', -4), A(L, 'f16', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,100" seed="rt" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - life}}>
        <Statement text="Why interest rates matter so much" at={A(L, 'f14', 0)} y={120} size={62} hi={['interest', 'rates']} />
        <Svg>
          <rect x={200} y={260} width={1520} height={560} rx={24} fill="rgba(8,14,26,0.85)" stroke="rgba(111,214,255,0.3)" strokeWidth={2} />
          <LineChart x={260} y={320} w={1400} h={420} p={ramp(f, A(L, 'f15', 0), B(L, 'f15', -10))} pts={RATES} color={T.cyan} />
          {['2008', '2012', '2016', '2020', '2024'].map((t, i) => <text key={t} x={260 + i * 350} y={790} fill={T.muted} fontFamily={F.body} fontSize={22} textAnchor="middle">{t}</text>)}
        </Svg>
        <Appear at={P(L, 'f15', 0.2)}><Chip x={900} y={700} center text="rates near zero → little bond income → pricier insurance" color={T.red} size={24} /></Appear>
        <Appear at={P(L, 'f15', 0.7)}><Chip x={1400} y={300} center text="rates rise → investment income jumps" color={T.green} size={24} /></Appear>
        <Src text="Shape of US interest rates 2008–2024, simplified · illustrative" />
      </div>
      {life > 0 && <div style={{position: 'absolute', inset: 0, opacity: life}}>
        <Lower at={A(L, 'f16', 4)} kicker="life insurers depend on this the most" text="40 years of premiums before a payout" color={T.gold} y={130} />
        <div style={{position: 'absolute', left: 260, top: 330, width: 1400, display: 'flex', alignItems: 'flex-end', height: 500}}>
          {Array.from({length: 40}).map((_, i) => { const t = clamp01(ramp(f, A(L, 'f16', 10), P(L, 'f16', 0.8)) * 40 - i); const prem = 3 + 0; const inv = Math.pow(1.05, i) * 3 - 3;
            return <div key={i} style={{width: 26, marginRight: 9, display: 'flex', flexDirection: 'column-reverse', opacity: t}}>
              <div style={{height: (prem * 2 + i * 1.6) * t, background: T.cyan, borderRadius: '2px 2px 0 0'}} />
              <div style={{height: inv * 2.4 * t, background: T.green, borderRadius: '4px 4px 0 0'}} />
            </div>; })}
        </div>
        <div style={{position: 'absolute', left: 260, top: 860, display: 'flex', gap: 40, fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.text}}>
          <span><span style={{color: T.cyan}}>■</span> premiums paid in</span><span style={{color: T.green, opacity: ramp(f, P(L, 'f16', 0.6), P(L, 'f16', 0.7))}}>■ investment growth</span>
        </div>
        <Src text="Illustrative: steady premiums invested at 5% for 40 years" />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RISK: it has to be there when claims arrive
export const Risk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const vault = ramp(f, A(L, 'f18', -4), A(L, 'f18', 10));
  const warn = ramp(f, A(L, 'f19', -4), A(L, 'f19', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,70,70" seed="rk" />
      <Cam d={d} z={[1.0, 1.08]}>
        <Statement text="It has to be there when the claims arrive." at={P(L, 'f17', 0.35)} out={A(L, 'f18', -4)} y={420} size={74} hi={['there']} hiColor={T.teal} w={1400} />
        <div style={{position: 'absolute', inset: 0, opacity: vault * (1 - warn)}}>
          <Svg>
            <g transform="translate(960,560)">
              <rect x={-300} y={-260} width={600} height={520} rx={30} fill="#2a3340" stroke={INK} strokeWidth={10} />
              <circle r={150} fill="#3a4556" stroke="#6a7686" strokeWidth={14} />
              {Array.from({length: 8}).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * Math.PI / 4 + f / 40) * 130} y2={Math.sin(i * Math.PI / 4 + f / 40) * 130} stroke="#8a96a6" strokeWidth={10} strokeLinecap="round" />)}
              <circle r={36} fill="#8a96a6" />
            </g>
          </Svg>
          <Appear at={P(L, 'f18', 0.15)}><Chip x={500} y={300} center text="heavily regulated" color={T.teal} size={30} /></Appear>
          <Appear at={P(L, 'f18', 0.45)}><Chip x={1440} y={300} center text="a cushion of capital" color={T.gold} size={30} /></Appear>
          <NoChip x={960} y={900} text="RISKY BETS" at={P(L, 'f18', 0.7)} strike={P(L, 'f18', 0.85)} />
        </div>
        {warn > 0 && <div style={{position: 'absolute', inset: 0, opacity: warn}}>
          <Statement text="When an insurer forgets that rule…" at={A(L, 'f19', 0)} y={360} size={76} hi={['forgets']} hiColor={T.red} />
          <Statement text="we'll see how wrong it can go." at={P(L, 'f19', 0.6)} y={490} size={56} color={T.muted} />
        </div>}
      </Cam>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- DENY: your claim is denied
export const Deny: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const den = P(L, 'g01', 0.78);
  const yrs = Math.min(10, Math.floor(ramp(f, A(L, 'g01', 0), P(L, 'g01', 0.45)) * 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="90,30,30" seed="dn" />
      <Cam d={d} z={[1.0, 1.1]}>
        <Policy x={660} y={180} w={600} rot={-2} title="CLAIM #48213" lines={['Water damage · kitchen', 'Policy holder since 2016', `Premiums paid: ${yrs} years`]} fine={5} />
        <Stamp x={960} y={560} at={den} text="DENIED" color={T.red} size={110} rot={-12} />
      </Cam>
      <Statement text="How often does that happen?" at={A(L, 'g02', 0)} y={860} size={60} hi={['How', 'often']} hiColor={T.red} />
      <Src text="Illustrative claim" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- KFF: 19% denied, ~1% appealed, 44% overturned
export const KFF: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const grid = io(f, A(L, 'g04', -6), A(L, 'g06', -6));
  const range = io(f, A(L, 'g05', -4), A(L, 'g06', -6));
  const app = ramp(f, A(L, 'g06', -6), A(L, 'g06', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,100" seed="kff" />
      <Statement text="One of the clearest windows: US health insurance." at={A(L, 'g03', 0)} out={A(L, 'g04', -6)} y={420} size={66} hi={['clearest']} w={1400} />
      <div style={{position: 'absolute', inset: 0, opacity: grid * (1 - range * 0.0)}}>
        <Svg>
          {Array.from({length: 100}).map((_, i) => { const c = i % 10, r = Math.floor(i / 10); const den = i % 5 === 2 && i < 96; const t = ramp(f, A(L, 'g04', 4) + i * 0.5, A(L, 'g04', 14) + i * 0.5);
            return <rect key={i} x={200 + c * 56} y={240 + r * 56} width={44} height={44} rx={8} fill={den && f > P(L, 'g04', 0.45) ? T.red : 'rgba(207,216,230,0.75)'} opacity={t} />; })}
        </Svg>
        <BigStat x={860} y={240} at={P(L, 'g04', 0.4)} kicker="HealthCare.gov plans · 2023 · in-network claims denied" text="≈ 1 in 5" sub="about 73 million claims" color={T.red} size={120} w={960} />
        <div style={{position: 'absolute', left: 860, top: 640, width: 900, opacity: range}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted, marginBottom: 14}}>DENIAL RATE BY INSURER</div>
          <div style={{position: 'relative', height: 30, borderRadius: 15, background: `linear-gradient(90deg, ${T.green}, ${T.gold}, ${T.red})`}}>
            <div style={{position: 'absolute', left: '1%', top: -14, width: 6, height: 58, background: '#fff'}} /><div style={{position: 'absolute', left: '54%', top: -14, width: 6, height: 58, background: '#fff'}} />
          </div>
          <div style={{position: 'relative', height: 40, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text}}><span style={{position: 'absolute', left: 0, top: 14}}>1%</span><span style={{position: 'absolute', left: '50%', top: 14}}>54%</span></div>
        </div>
        <Src text="KFF analysis of CMS transparency data, ACA marketplace (HealthCare.gov) insurers, plan year 2023" />
      </div>
      {app > 0 && <div style={{position: 'absolute', inset: 0, opacity: app}}>
        <DarkBg tint="30,70,60" seed="kf2" />
        <BigStat x={220} y={250} at={A(L, 'g06', 6)} kicker="denied claims that were appealed" text="≈ 1%" color={T.gold} size={150} w={700} />
        <BigStat x={1000} y={250} at={P(L, 'g06', 0.55)} kicker="appeals that won" text="≈ 44%" sub="the denial was overturned" color={T.green} size={150} w={760} />
        <Svg>{Array.from({length: 100}).map((_, i) => <circle key={i} cx={220 + (i % 50) * 30} cy={800 + Math.floor(i / 50) * 34} r={11} fill={i === 0 ? T.gold : 'rgba(207,216,230,0.3)'} opacity={ramp(f, P(L, 'g06', 0.2), P(L, 'g06', 0.35))} />)}</Svg>
        <Src text="KFF (2023 HealthCare.gov data): < 1% of denials appealed; ≈ 44% of appeals overturned" />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- REASONS: why claims are denied
export const Reasons: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items = [
    {t: 'Form filled out wrong', at: P(L, 'g07', 0.4), c: T.gold},
    {t: 'Missing code', at: P(L, 'g07', 0.6), c: T.gold},
    {t: 'Same bill sent twice', at: P(L, 'g07', 0.78), c: T.gold},
    {t: 'Needed permission first', at: P(L, 'g08', 0.1), c: T.cyan},
    {t: 'Not covered by the plan', at: P(L, 'g08', 0.6), c: T.cyan},
    {t: 'No reason given', at: P(L, 'g09', 0.1), c: T.red},
  ];
  return (
    <AbsoluteFill>
      <DarkBg tint="50,50,90" seed="rs" />
      <Statement text="Often, for boring reasons." at={P(L, 'g07', 0.1)} y={110} size={66} hi={['boring']} />
      <div style={{position: 'absolute', left: 300, top: 260, width: 1320, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26}}>
        {items.map((it) => { const t = pop(f, it.at, 14); return (
          <div key={it.t} style={{opacity: t, transform: `scale(${0.85 + 0.15 * t})`, padding: '30px 34px', borderRadius: 20, background: 'rgba(8,14,26,0.85)', border: `2px solid ${it.c}66`, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>
            <span style={{color: it.c, marginRight: 16}}>✕</span>{it.t}</div>); })}
      </div>
      <Appear at={P(L, 'g09', 0.55)}><Chip x={960} y={900} center text="researchers say more transparency is needed" color={T.red} size={28} /></Appear>
      <Src text="KFF; CMS transparency in coverage data (many denials list no specific reason)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SMALL: fine print, floods, deductible, exclusions
export const Small: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const flood = io(f, A(L, 'g11', -4), A(L, 'g12', -4));
  const ded = io(f, A(L, 'g12', -4), A(L, 'g13', -4));
  const ex = ramp(f, A(L, 'g13', -4), A(L, 'g13', 8));
  const wl = ramp(f, P(L, 'g11', 0.5), B(L, 'g11', 0));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,80" seed="sm" />
      <div style={{position: 'absolute', inset: 0, opacity: io(f, 0, A(L, 'g11', -4))}}>
        <Policy x={560} y={160} w={800} rot={-1} title="HOMEOWNERS POLICY" lines={['Coverage A — Dwelling', 'Coverage B — Other structures']} fine={10} />
        <div style={{position: 'absolute', left: 1240, top: 620, width: 200, height: 200, borderRadius: '50%', border: `8px solid ${T.gold}`, boxShadow: '0 0 40px rgba(242,184,75,0.4)', opacity: ramp(f, P(L, 'g10', 0.5), P(L, 'g10', 0.6)), transform: `scale(${1 + 0.05 * Math.sin(f / 6)})`}} />
        <Statement text="the fine print" at={P(L, 'g10', 0.5)} y={880} size={62} hi={['fine', 'print']} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: flood}}>
        <SkyGround top="#3a4a5a" bot="#6a7a8a" ground="#4a5a4a" hills="#5a6a5a" gy={880}>
          <House x={960} y={900} s={1.6} c="#e6d2b0" roof="#6a4a42" flood={wl * 0.9} />
          <Rain n={150} o={0.7} slant={0.2} />
        </SkyGround>
        <Policy x={160} y={170} w={520} rot={-3} title="STANDARD HOME POLICY" lines={['Fire ✓', 'Wind ✓', 'Theft ✓', 'Flood ✕ (separate policy)']} hi={3} fine={2} />
        <Appear at={P(L, 'g11', 0.75)}><Chip x={1440} y={200} center text="found out after the water came in" color={T.red} size={28} solid /></Appear>
        <Src text="FEMA / NFIP: standard homeowners policies generally exclude flood" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: ded}}>
        <Statement text="The deductible" at={A(L, 'g12', 0)} y={120} size={80} hi={['deductible']} />
        <div style={{position: 'absolute', left: 300, top: 300, width: 1320, display: 'flex', gap: 60}}>
          {[{t: 'Low deductible', p: 'Higher premium', s: 'Insurer pays sooner', c: T.cyan}, {t: 'High deductible', p: 'Lower premium', s: 'Small accidents come out of your pocket', c: T.gold}].map((q, i) => { const t = ramp(f, P(L, 'g12', 0.5 + i * 0.15), P(L, 'g12', 0.6 + i * 0.15), easeOut);
            return <div key={q.t} style={{flex: 1, opacity: t, padding: 40, borderRadius: 24, background: 'rgba(8,14,26,0.85)', border: `2px solid ${q.c}`}}>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, color: q.c}}>{q.t}</div>
              <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.text, marginTop: 20}}>{q.p}</div>
              <div style={{fontFamily: F.body, fontSize: 28, color: T.muted, marginTop: 12}}>{q.s}</div></div>; })}
        </div>
      </div>
      {ex > 0 && <div style={{position: 'absolute', inset: 0, opacity: ex}}>
        <Statement text="Exclusions & limits" at={A(L, 'g13', 0)} y={120} size={80} hi={['Exclusions']} hiColor={T.red} />
        {['WEAR & TEAR', 'EARTHQUAKES', 'MOLD', 'JEWELRY ABOVE A LIMIT'].map((t, i) => <NoChip key={t} x={480 + (i % 2) * 960} y={420 + Math.floor(i / 2) * 200} text={t} at={P(L, 'g13', 0.25 + i * 0.16)} strike={P(L, 'g13', 0.32 + i * 0.16)} size={48} />)}
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FAIR: both sides of the tension
export const Fair: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tip = Math.sin(f / 30) * 4;
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,60" seed="fa" />
      <Svg>
        <g transform={`translate(960,420) rotate(${tip})`}>
          <rect x={-620} y={-10} width={1240} height={20} rx={10} fill="#c8ced8" stroke={INK} strokeWidth={6} />
          <path d="M -560 10 L -660 240 L -460 240 Z" fill="none" stroke="#c8ced8" strokeWidth={4} /><path d="M 560 10 L 460 240 L 660 240 Z" fill="none" stroke="#c8ced8" strokeWidth={4} />
        </g>
        <path d="M 960 430 L 900 760 L 1020 760 Z" fill="#8d96a6" stroke={INK} strokeWidth={6} />
      </Svg>
      <Card x={160} y={540} w={640} at={P(L, 'g14', 0.1)} kicker="To be fair" title="Pay every claim unchecked → fraud explodes premiums" color={T.teal} />
      <Card x={1120} y={540} w={640} at={P(L, 'g15', 0.1)} kicker="But also" title="Every dollar not paid out is a dollar of profit" color={T.red} />
      {['REGULATORS', 'COURTS', 'APPEALS'].map((t, i) => <Appear key={t} at={P(L, 'g15', 0.7 + i * 0.08)}><Chip x={660 + i * 300} y={170} center text={t} color={T.gold} size={30} /></Appear>)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- TIPS: three simple lessons
export const Tips: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tips = [
    {n: '1', t: "Read what your policy doesn't cover — before you need it.", at: P(L, 'g16', 0.15)},
    {n: '2', t: 'Keep photos and receipts.', at: P(L, 'g16', 0.5)},
    {n: '3', t: 'Denied? Ask why in writing — and appeal.', at: P(L, 'g16', 0.68)},
  ];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,70,50" seed="tp" />
      <div style={{position: 'absolute', left: 260, top: 160, fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.green}}>A FEW SIMPLE LESSONS</div>
      {tips.map((q, i) => { const t = ramp(f, q.at, q.at + 16, easeOut); return (
        <div key={q.n} style={{position: 'absolute', left: 260, top: 250 + i * 190, width: 1400, display: 'flex', alignItems: 'center', opacity: t, transform: `translateX(${(1 - t) * 50}px)`}}>
          <div style={{width: 110, height: 110, borderRadius: 55, background: T.green, color: '#05080f', fontFamily: F.head, fontWeight: 900, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 40, flexShrink: 0}}>{q.n}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>{q.t}</div>
        </div>); })}
      <Appear at={A(L, 'g17', 4)}><Chip x={960} y={900} center text="a lot of no's turn into yes's when someone pushes back" color={T.gold} size={30} /></Appear>
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {timing: Timing, float: Float, portfolio: Portfolio, rates: Rates, risk: Risk, deny: Deny, kff: KFF, reasons: Reasons, small: Small, fair: Fair, tips: Tips};
