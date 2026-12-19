// doc06 chapter 4 (What Happens When You File for Divorce) + chapter 5 (How Divorce Lawyers Make Money).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FinnSuit} from '../../doc/FinnSuit';
import {Svg, Coin, Car, Skyline, Shield, Donut, pop, INK} from '../../doc/ins';
import {Depth, LightPool, Hush, ZoomInto} from '../../doc/cine';
import {Room} from '../../doc/fun';
import {Ring, SplitHouse, BillClock, Doc, Folder, Table, Lamp, Couch, Scale, Pill, Net, DANIEL, CLAIRE, LAWYER_C, LAWYER_D, EXPERT, DAN, CLA, GOLD, PAPER} from '../../doc/div';
import {SP, A, B, P, Big, Lower, Src, io, Card, Ill, Sky} from './common';

// ---------------------------------------------------------------- KITCHEN: Sunday night in March – "It's over."
export const Kitchen: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const over = io(f, A(L, 'd02', -4), A(L, 'd03', -2)); const words = ramp(f, A(L, 'd03', 0), A(L, 'd03', 10));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'd02', -10), 960, 600, 1.22], [A(L, 'd03', 0), 960, 560, 1.08], [d, 940, 560, 1.12]]} dof={2.5} layers={[
        {depth: 0.2, node: <><Room wall="#2a2838" wall2="#14121e" floor="#1e1a1c" fy={830} />
          <Svg><rect x={620} y={160} width={380} height={300} fill="#0a1022" stroke={INK} strokeWidth={10} /><circle cx={900} cy={240} r={30} fill="#e8eef8" opacity={0.8} /><line x1={810} y1={160} x2={810} y2={460} stroke={INK} strokeWidth={8} />
            <g transform="translate(1520,250)"><circle r={60} fill="#e8e0d0" stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={-40} stroke={INK} strokeWidth={5} transform={`rotate(${(f / 30) * 6})`} /><line x1={0} y1={0} x2={30} y2={0} stroke={INK} strokeWidth={6} /></g></Svg></>, blur: 1},
        {depth: 1, node: <><Svg><Table x={960} y={700} w={760} /><Lamp x={960} y={360} />
          <rect x={900} y={660} width={46} height={40} rx={6} fill="#e8e0d0" stroke={INK} strokeWidth={4} /><rect x={990} y={664} width={40} height={36} rx={6} fill="#d0d8e8" stroke={INK} strokeWidth={4} /></Svg>
          <Person x={700} y={900} s={0.38} look={DANIEL} pose="down" mouth="flat" brow="worry" seed={1} />
          <Person x={1220} y={900} s={0.38} look={CLAIRE} pose="down" mouth="flat" brow="worry" flip seed={2} /></>},
      ]} />
      <LightPool x={960} y={640} r={420} o={0.4} />
      <div style={{position: 'absolute', left: 110, top: 150, opacity: io(f, 6, A(L, 'd02', -6))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 8, color: T.muted}}>SUNDAY · MARCH</div>
        <div style={{fontFamily: F.mono, fontWeight: 500, fontSize: 80, color: '#9fd6ff'}}>10:42 PM</div></div>
      <Hush at={A(L, 'd02', -10)} out={B(L, 'd02', 10)} k={0.6} />
      <div style={{opacity: over}}><Statement text="It's over." at={A(L, 'd02', 0)} y={160} size={110} color="#f0e6dc" /></div>
      {['distance', 'stress', 'silence', 'conversations that went nowhere'].map((w, i) => { const t = words * ramp(f, P(L, 'd03', 0.2 + i * 0.15), P(L, 'd03', 0.3 + i * 0.15));
        return <div key={w} style={{position: 'absolute', left: 300 + i * 340 - (i === 3 ? 160 : 0), top: 180 + (i % 2) * 70 - t * 10, opacity: t * 0.85, fontFamily: F.head, fontWeight: 800, fontSize: 38, color: '#a8b4c8', filter: `blur(${(1 - t) * 4}px)`}}>{w}</div>; })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FILE: petition, filing fee, automatic orders, frozen like a photograph
export const File: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const orders = ramp(f, A(L, 'd06', -6), A(L, 'd06', 8)); const photo = ramp(f, A(L, 'd07', -4), A(L, 'd07', 12), easeOut);
  const clock = Math.max(0, f - P(L, 'd04', 0.6)) * 0.8;
  return (
    <AbsoluteFill>
      <DarkBg tint="50,50,80" seed="fl" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - orders}}>
        <Svg><Doc x={620} y={560} w={480} h={640} title="PETITION FOR DISSOLUTION" lines={12} stamp="FILED" stampC={T.red} stampO={ramp(f, P(L, 'd04', 0.3), P(L, 'd04', 0.42))} rot={-2} />
          <BillClock x={1400} y={470} r={200} minutes={clock} rate={300} label="THE MONEY CLOCK" o={ramp(f, P(L, 'd04', 0.55), P(L, 'd04', 0.7))} /></Svg>
        <Appear at={A(L, 'd05', 4)}><div style={{position: 'absolute', left: 1140, top: 760, padding: '18px 30px', borderRadius: 16, background: 'rgba(8,12,22,0.8)', border: `2px solid ${GOLD}`, fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text}}>
          Court filing fee <span style={{color: GOLD}}>· a few hundred $</span><div style={{fontSize: 20, color: T.muted, fontWeight: 700}}>varies by state</div></div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: orders * (1 - photo * 0.2)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 54, color: T.text}}>Automatic orders</div>
        {[['Empty the bank account', '$'], ['Cancel the insurance', '+'], ['Sell the car', '⚲']].map(([t, ic], i) => { const at = P(L, 'd06', 0.35 + i * 0.18);
          return <div key={t} style={{position: 'absolute', left: 260 + i * 480, top: 330, width: 420, textAlign: 'center', opacity: pop(f, at - 10, 12)}}>
            <div style={{margin: '0 auto', width: 200, height: 200, borderRadius: 30, background: '#14223a', border: '4px solid #6fd6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 100, color: '#6fd6ff', position: 'relative'}}>
              {ic}<div style={{position: 'absolute', right: -20, bottom: -20, width: 80, height: 80, borderRadius: 16, background: f > at ? T.red : '#334', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, color: '#fff', transform: `scale(${0.6 + 0.4 * pop(f, at, 10)})`}}>✕</div></div>
            <div style={{marginTop: 30, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>{t}</div></div>; })}
      </div>
      <div style={{position: 'absolute', left: 960 - 330, top: 160, width: 660, height: 760, opacity: photo, transform: `rotate(${-4 + photo * 2}deg) scale(${0.9 + 0.1 * photo})`, background: '#f4f0e6', padding: 26, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
        <div style={{width: '100%', height: 560, background: 'linear-gradient(180deg,#8aa8c8,#c8d4dc)', filter: 'grayscale(0.85)', position: 'relative', overflow: 'hidden'}}>
          <Svg style={{width: 608, height: 560, transform: 'scale(0.32)', transformOrigin: '0 0'}}><SplitHouse x={960} y={1300} s={3} /><Car x={1500} y={1500} s={2} /></Svg>
          <div style={{position: 'absolute', left: 20, top: 20, padding: '8px 16px', borderRadius: 8, background: 'rgba(0,0,0,0.6)', fontFamily: F.mono, fontSize: 22, color: '#fff'}}>$ 550,000 · FROZEN</div></div>
        <div style={{marginTop: 26, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#2a2a33'}}>frozen in place</div></div>
      <AbsoluteFill style={{background: '#fff', opacity: f > A(L, 'd07', 0) && f < A(L, 'd07', 5) ? 0.5 : 0}} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- DISCLOSE: list everything; three folders
export const Disclose: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const docs = ['Bank statements', 'Tax returns', 'Retirement statements', 'Mortgage papers', 'Credit card bills'];
  const fold = ramp(f, A(L, 'd10', -6), A(L, 'd10', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,60,40" seed="ds" />
      <Svg>
        {Array.from({length: 18}).map((_, i) => { const at = A(L, 'd08', 6) + i * 6; const p = ramp(f, at, at + 40); const into = fold; const sx = 200 + random('dx' + i) * 1500, sy = -200 - random('dy' + i) * 300;
          const tx = 560 + (i % 3) * 400, ty = 720; const x = sx + (960 - sx) * p * (1 - into) + (tx - sx) * into, y = sy + (430 + random('dz' + i) * 200 - sy) * p * (1 - into) + (ty - sy) * into;
          return f < at ? null : <g key={i} transform={`translate(${x},${y}) rotate(${(random('dr' + i) - 0.5) * 50 * (1 - into)})`} opacity={1 - into * 0.9}><rect x={-70} y={-90} width={140} height={180} fill={PAPER} stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-50} y={-60 + k * 26} width={100 - (k % 2) * 30} height={7} fill="#c9c0ae" />)}</g>; })}
        {[0, 1, 2].map((i) => <Folder key={i} x={560 + i * 400} y={760} s={1.1} label={['ASSETS', 'DEBTS', 'INCOME'][i]} o={fold} fill={fold} rot={(i - 1) * 3} />)}
      </Svg>
      <div style={{position: 'absolute', left: 110, top: 140, opacity: 1 - fold}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Financial disclosure</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: GOLD, marginTop: 8}}>Every account · every debt · every paycheck · every asset</div></div>
      {docs.map((t, i) => <Appear key={t} at={P(L, 'd09', 0.05 + i * 0.15)} out={A(L, 'd10', -6)}><Chip x={1300} y={300 + i * 80} text={t} color={T.cyan} size={30} /></Appear>)}
      <Appear at={P(L, 'd09', 0.85)} out={A(L, 'd10', -6)}><div style={{position: 'absolute', left: 1300, top: 720, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.muted}}>…often going back years</div></Appear>
      <Lower at={A(L, 'd10', 10)} kicker="the Reyes family" text="three folders · some need an expert" color={GOLD} x={110} y={150} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- EXPERTS: each question has an answer; each answer an invoice
export const Experts: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const qs: [string, string, string, string][] = [['d11', 'What is the house worth?', 'APPRAISER', '⌂'], ['d12', 'How much was earned during the marriage?', 'RETIREMENT SPECIALIST', '%'], ['d13', 'How will taxes change?', 'ACCOUNTANT', '∑']];
  const inv = ramp(f, A(L, 'd14', -4), A(L, 'd14', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,90" seed="ex" />
      {qs.map(([id, q, who, ic], i) => { const at = A(L, id, 0); const t = pop(f, at, 16); const y = 180 + i * 250;
        return f < at ? null : <div key={id} style={{position: 'absolute', left: 140, top: y, width: 1640, height: 210, opacity: t, transform: `translateX(${(1 - t) * -40}px)`, display: 'flex', alignItems: 'center', gap: 40}}>
          <div style={{width: 170, height: 170, borderRadius: '50%', background: '#14223a', border: `4px solid ${T.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.cyan}}>{ic}</div>
          <div style={{flex: 1}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}>{q}</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: T.cyan, marginTop: 6}}>→ {who}</div></div>
          <div style={{width: 260, padding: '16px 20px', background: PAPER, borderRadius: 6, transform: `rotate(${3 - i * 2}deg) scale(${0.6 + 0.4 * inv})`, opacity: inv, fontFamily: F.mono, color: '#2a2a33', boxShadow: '0 14px 40px rgba(0,0,0,0.5)'}}>
            <div style={{fontWeight: 700, fontSize: 24}}>INVOICE</div><div style={{fontSize: 18, color: '#6a6a74'}}>{who.toLowerCase()}</div><div style={{fontWeight: 700, fontSize: 30, color: '#9a2a3a'}}>$ ···</div></div></div>; })}
      <Statement text="Each question has an answer. And each answer has an invoice." at={A(L, 'd14', 0)} y={950 - 30} size={40} w={1700} hi={['invoice.']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PATHS: uncontested vs contested
export const Paths: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const unc = ramp(f, A(L, 'd16', 0), P(L, 'd16', 0.9)); const con = ramp(f, A(L, 'd17', 0), B(L, 'd17', 0)); const house = ramp(f, A(L, 'd18', 0), P(L, 'd18', 0.6));
  const winding = Array.from({length: 120}).map((_, i) => { const t = i / 119; return `${960 + t * 760},${560 + Math.sin(t * 24) * 140 * (1 - t * 0.3) + t * 200}`; });
  const wv = winding.slice(0, Math.max(2, Math.round(con * 120))).join(' ');
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,70" seed="pt" />
      <Svg>
        <circle cx={300} cy={560} r={70} fill="#14223a" stroke={GOLD} strokeWidth={6} /><text x={300} y={572} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={GOLD}>FILE</text>
        <path d="M 370 560 L 960 560" stroke={T.dim} strokeWidth={10} />
        <path d={`M 960 560 L ${960 + 620 * unc} ${560 - 300 * unc}`} stroke={T.green} strokeWidth={14} strokeLinecap="round" />
        {unc > 0.95 && <g transform="translate(1600,240)"><Doc x={0} y={0} w={180} h={220} title="DECREE" lines={4} sign={ramp(f, P(L, 'd16', 0.75), P(L, 'd16', 1))} /></g>}
        <polyline points={wv} fill="none" stroke={T.red} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        <g opacity={house}><SplitHouse x={960 + 330} y={600} s={0.8} lit={0.4} /><text x={960 + 330} y={660} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red}>DISAGREE</text></g>
      </Svg>
      <Appear at={A(L, 'd16', 4)}><div style={{position: 'absolute', left: 980, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.green}}>UNCONTESTED<div style={{fontSize: 24, color: T.muted}}>paperwork · a signature · done</div></div></Appear>
      <Appear at={A(L, 'd17', 4)}><div style={{position: 'absolute', left: 1300, top: 860, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.red}}>CONTESTED<div style={{fontSize: 24, color: T.muted}}>months · or years</div></div></Appear>
      <Lower at={A(L, 'd15', 0)} out={A(L, 'd16', -4)} kicker="from here" text="two ways" color={GOLD} x={110} y={150} />
      <Ill at={A(L, 'd18', 0)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- OFFICE: two lawyers, across the river, by the hour
export const Office: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.15], [d, 960, 540, 1.0]]} dof={2} layers={[
        {depth: 0.05, node: <Sky top="#0a1328" bot="#33406a" stars={40} clouds={0} seed="of" />},
        {depth: 0.4, node: <Svg><Skyline y={760} c="#16223a" lights={0.5} seed="of1" h={1.2} /><rect x={-200} y={760} width={2400} height={120} fill="#1d3a5a" /><path d="M -200 790 q 200 -10 400 0 t 400 0 t 400 0 t 400 0 t 400 0 t 400 0" stroke="#4a7aa0" strokeWidth={3} fill="none" opacity={0.6} /></Svg>, blur: 1.5},
        {depth: 1, node: <Svg>
          <g transform="translate(470,900)"><rect x={-240} y={-640} width={480} height={640} fill="#2a3450" stroke={INK} strokeWidth={6} /><rect x={-200} y={-460} width={400} height={240} fill="rgba(255,214,120,0.85)" stroke={INK} strokeWidth={6} /><text y={-520} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={CLA}>CLAIRE'S LAWYER</text></g>
          <g transform="translate(1450,900)"><rect x={-240} y={-620} width={480} height={620} fill="#34304a" stroke={INK} strokeWidth={6} /><rect x={-200} y={-440} width={400} height={240} fill="rgba(255,214,120,0.85)" stroke={INK} strokeWidth={6} /><text y={-500} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={DAN}>DANIEL'S LAWYER</text></g></Svg>},
      ]} />
      <div style={{position: 'absolute', left: 370, top: 470, transform: 'scale(0.6)', transformOrigin: '0 0'}}><Person x={160} y={420} s={0.34} look={LAWYER_C} pose="type" mouth="flat" seed={1} /></div>
      <div style={{position: 'absolute', left: 1350, top: 480, transform: 'scale(0.6)', transformOrigin: '0 0'}}><Person x={160} y={420} s={0.34} look={LAWYER_D} pose="phone" mouth="flat" seed={2} flip /></div>
      <Big at={A(L, 'e02', 4)} y={140} text="BY THE HOUR." color={GOLD} size={110} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RETAINER: upfront payment, billed against, topped up
export const Retainer: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const drain = ramp(f, A(L, 'e03', 30), A(L, 'e04', 0)); const top = ramp(f, P(L, 'e04', 0.5), B(L, 'e04', 0));
  const lvl = Math.max(0.05, 1 - drain * 0.95) * (1 - top) + top;
  return (
    <AbsoluteFill>
      <DarkBg tint="60,50,30" seed="rtn" />
      <Svg><g transform="translate(700,560)"><rect x={-200} y={-300} width={400} height={560} rx={40} fill="rgba(200,230,255,0.08)" stroke="#cfe6ff" strokeWidth={6} />
        <rect x={-190} y={250 - 540 * lvl} width={380} height={540 * lvl} rx={30} fill={T.green} opacity={0.75} />
        {Array.from({length: 6}).map((_, i) => <Coin key={i} x={-120 + i * 48} y={230 - ((f * 3 + i * 40) % Math.max(40, 520 * lvl))} r={18} o={0.7} />)}
        <text y={-330} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>RETAINER</text></g>
        {Array.from({length: 5}).map((_, i) => { const at = A(L, 'e03', 40) + i * 26; const p = ramp(f, at, at + 30); return f < at || p >= 1 ? null : <g key={i} transform={`translate(${900 + p * 600},${700 - p * 200})`} opacity={1 - p}><Coin x={0} y={0} r={20} /></g>; })}</Svg>
      <div style={{position: 'absolute', left: 1080, top: 260}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>UPFRONT · OFTEN</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text}}>several $1,000s</div>
        <Appear at={A(L, 'e04', 0)} style={{position: 'relative', inset: 'auto'}}><div style={{marginTop: 40, fontFamily: F.head, fontWeight: 900, fontSize: 50, color: lvl < 0.2 ? T.red : GOLD}}>{top > 0.1 ? 'Top it up →' : 'Running low…'}</div></Appear></div>
      <Ill text="Illustrative · retainers vary widely" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CLOCK: $270/h, six-minute blocks, email $30, call $60, two clocks at once
export const ClockScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const two = ramp(f, A(L, 'e09', -6), A(L, 'e09', 10)); const tasks = ramp(f, A(L, 'e08b', -4), A(L, 'e08b', 8));
  const mins = Math.max(0, f - A(L, 'e05', 0)) * 0.55; const rate = f > P(L, 'e06', 0.7) ? 300 : 270;
  const items: [string, string][] = [['Short email', '$30'], ['Phone call', '$60'], ["Reading the other side's documents", 'a few $100']];
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,30" seed="clk" />
      <Svg>
        <g transform={`translate(${-two * 430},0)`}><BillClock x={960} y={520} r={260} minutes={mins} rate={rate} label={`$${rate}/HOUR${rate === 300 ? '+' : ''}`} /></g>
        <g opacity={two} transform={`translate(${two * 430},0)`}><BillClock x={960} y={520} r={260} minutes={mins * 0.95} rate={rate} label="THE OTHER LAWYER" color={T.cyan} /></g>
      </Svg>
      <div style={{position: 'absolute', left: 80, top: 160, opacity: io(f, A(L, 'e06', 0), A(L, 'e07', -4))}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.text}}>$<Counter f0={A(L, 'e06', 0)} f1={P(L, 'e06', 0.5)} to={270} fmt={commas} /><span style={{fontSize: 36, color: T.muted}}>/hour avg</span></div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, color: GOLD}}>recent data: family lawyers $300+</div></div>
      <Appear at={A(L, 'e07', 0)} out={A(L, 'e08', -2)}><div style={{position: 'absolute', left: 80, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: GOLD}}>6 minutes<div style={{fontSize: 30, color: T.muted}}>= 0.1 hour, the smallest block</div></div></Appear>
      {items.map(([t, v], i) => <Appear key={t} at={P(L, 'e08', 0.05 + i * 0.3)} out={A(L, 'e08b', -4)}><div style={{position: 'absolute', left: 1380, top: 260 + i * 160, width: 460, padding: '16px 22px', background: PAPER, borderRadius: 8, transform: `rotate(${2 - i * 2}deg)`, fontFamily: F.mono, color: '#2a2a33', boxShadow: '0 14px 40px rgba(0,0,0,0.5)'}}>
        <div style={{fontSize: 24}}>{t}</div><div style={{fontWeight: 700, fontSize: 40, color: '#9a2a3a'}}>{v}</div></div></Appear>)}
      <div style={{position: 'absolute', inset: 0, opacity: tasks * (1 - two)}}>
        {['Drafting a settlement', 'Preparing for a hearing', 'Waiting in a courtroom'].map((t, i) => <div key={t} style={{position: 'absolute', left: 1360, top: 260 + i * 140, opacity: ramp(f, P(L, 'e08b', 0.2 + i * 0.22), P(L, 'e08b', 0.28 + i * 0.22)), padding: '14px 24px', borderRadius: 12, background: 'rgba(8,12,22,0.8)', border: `2px solid ${GOLD}`, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>{t} <span style={{color: GOLD}}>· billable</span></div>)}
      </div>
      <Statement text="Both lawyers bill at the same time." at={A(L, 'e09', 6)} y={900} size={48} hi={['same', 'time.']} hiColor={T.red} />
      <Src at={A(L, 'e06', 10)} text="Martindale-Nolo survey ($270/h avg); Clio Legal Trends (≈ $312/h family law)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FEES: avg $11,300, median $7,000, trial $20,400+, no lawyer $300
export const Fees: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const rows: [string, number, string, number, string][] = [['Average (lawyer, whole divorce)', 11300, GOLD, A(L, 'e10', 10), '$11,300'], ['Median', 7000, T.cyan, A(L, 'e11', 6), '$7,000'], ['Went to trial on ≥ 1 issue', 20400, T.red, A(L, 'e12', 6), '$20,400+'], ['Agreed · no lawyer (median)', 300, T.green, A(L, 'e13', 20), '$300']];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,70" seed="fe" />
      <div style={{position: 'absolute', left: 110, top: 140, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>ATTORNEY FEES PER PERSON · ONE DIVORCE</div>
      {rows.map(([l, v, c, at, s], i) => { const p = ramp(f, at, at + 26, easeOut);
        return <div key={l} style={{position: 'absolute', left: 110, top: 230 + i * 170, opacity: ramp(f, at - 4, at + 8)}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: T.text, marginBottom: 10}}>{l}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}><div style={{height: 64, width: Math.max(14, (1300 * v) / 21000) * p, background: c, borderRadius: 10}} />
            <div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 48, color: c}}>{s}</div></div></div>; })}
      <Appear at={P(L, 'e11', 0.45)} out={A(L, 'e12', -4)}><div style={{position: 'absolute', left: 1240, top: 400, width: 560, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted}}>A few very expensive divorces <span style={{color: GOLD}}>pull the average up</span>.</div></Appear>
      <Appear at={P(L, 'e13', 0.7)}><div style={{position: 'absolute', left: 900, top: 840, fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.muted}}>mostly court fees</div></Appear>
      <Src at={A(L, 'e10', 10)} text="Martindale-Nolo survey, via Nolo" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FAIR: a good divorce lawyer does real, difficult work
export const Fair: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const jobs = ['Protect people from unfair deals', 'Tax rules', 'Property law', 'Custody standards', 'A spouse hiding money', 'A spouse who is dangerous'];
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.05], [d, 1000, 540, 1.0]]} layers={[{depth: 0.2, node: <DarkBg tint="30,70,70" seed="fr" />}, {depth: 1, node: <>
        <Person x={500} y={950} s={0.5} look={LAWYER_C} pose="point" mouth="smile" seed={3} />
        <Svg><Shield x={500} y={330} s={1.2} c={T.teal} check={ramp(f, A(L, 'e16', 0), A(L, 'e16', 14))} /></Svg></>}]} />
      <div style={{position: 'absolute', left: 900, top: 140, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text, opacity: io(f, A(L, 'e14', 0))}}>To be fair…</div>
      {jobs.map((t, i) => <Appear key={t} at={P(L, 'e15', 0.04 + i * 0.15)}><Chip x={920} y={260 + i * 92} text={t} color={i < 4 ? T.teal : GOLD} size={32} /></Appear>)}
      <Appear at={A(L, 'e16', 6)}><div style={{position: 'absolute', left: 900, top: 860, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.teal}}>Worth every dollar.</div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- INCENTIVE: longer conflict = higher cost; a fight over a couch
export const Incentive: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const couch = ramp(f, A(L, 'e19', -6), A(L, 'e19', 8)); const len = ramp(f, A(L, 'e18', 0), B(L, 'e18', 0));
  const fight = Math.round(ramp(f, A(L, 'e19', 6), P(L, 'e19', 0.9)) * 3000);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,50" seed="inc" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - couch}}>
        <Svg><g transform="translate(960,620)"><line x1={-600} y1={0} x2={600} y2={0} stroke={T.dim} strokeWidth={6} />
          <rect x={-600} y={-24} width={1200 * len} height={48} rx={24} fill={T.red} opacity={0.8} />
          <text x={-600} y={-60} fontFamily={F.head} fontWeight={800} fontSize={30} fill={T.muted}>conflict lasts</text>
          <text x={-600 + 1200 * len} y={110} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={50} fill={GOLD}>${commas(len * 45000)}</text></g></Svg>
        <Statement text="The hourly model creates an uncomfortable incentive." at={A(L, 'e17', 0)} y={170} size={52} w={1600} hi={['incentive.']} hiColor={GOLD} />
        <Appear at={P(L, 'e18', 0.5)}><div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.text}}>Who decides how long it lasts? <span style={{color: T.red}}>Often two angry clients.</span></div></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: couch}}>
        <Svg><Scale x={960} y={880} s={1.15} tilt={ramp(f, A(L, 'e19', 10), P(L, 'e19', 0.9), easeOut)}
          left={<g><Couch x={0} y={-10} s={0.45} /><text y={-130} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={36} fill={T.text}>$1,200</text></g>}
          right={<g><Doc x={0} y={-80} w={140} h={150} title="LEGAL FEES" lines={3} /><text y={-180} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={36} fill={T.red}>${commas(fight)}</text></g>} /></Svg>
        <Statement text="A fight over a couch can cost more than the couch." at={A(L, 'e19', 4)} y={120} size={54} w={1600} hi={['couch.']} hiColor={GOLD} />
        <Ill text="Illustrative numbers" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- MARKET: is it a billion-dollar business? IBISWorld ~$13.1B; transfers ≠ revenue
export const Market: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const dist = ramp(f, A(L, 'e24', -6), A(L, 'e24', 10)); const ib = ramp(f, A(L, 'e21', -4), A(L, 'e21', 8));
  const transfer = ramp(f, P(L, 'e24', 0.45), P(L, 'e24', 0.95)); const fees = ramp(f, A(L, 'e25', 0), P(L, 'e25', 0.6));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,50" seed="mk" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - dist}}>
        <FinnSuit x={300} y={1080} s={0.72} pose={f < A(L, 'e21', 0) ? 'cup' : 'cross'} brow={f < A(L, 'e21', 0) ? 'raise' : 'flat'} mouth="flat" look={0.6} />
        <div style={{position: 'absolute', left: 620, top: 160, opacity: 1 - ib, fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text}}>A billion-dollar<br />business? <span style={{color: GOLD}}>Let's check.</span></div>
        <div style={{position: 'absolute', left: 640, top: 170, opacity: ib}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.muted}}>US FAMILY LAW & DIVORCE FIRMS · REVENUE / YEAR</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 170, color: T.text, lineHeight: 1.05}}>≈ $<Counter f0={A(L, 'e21', 10)} f1={P(L, 'e21', 0.9)} to={13.1} fmt={(v) => v.toFixed(1)} />B</div></div>
        <Svg o={ramp(f, A(L, 'e22', 0), A(L, 'e22', 12))}><Donut x={1520} y={720} r={150} parts={[{v: 60, c: GOLD}, {v: 15, c: T.cyan}, {v: 15, c: '#c9a7ff'}, {v: 10, c: T.dim}]} p={ramp(f, A(L, 'e22', 0), P(L, 'e22', 0.7))} w={70} /></Svg>
        <Appear at={P(L, 'e22', 0.3)}><div style={{position: 'absolute', left: 680, top: 560, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, lineHeight: 1.6}}>
          <span style={{color: GOLD}}>■</span> divorce · the biggest source<br /><span style={{color: T.cyan}}>■</span> custody cases <span style={{color: '#c9a7ff'}}>■</span> adoptions <span style={{color: T.muted}}>■</span> other</div></Appear>
        <Appear at={A(L, 'e23', 0)}><div style={{position: 'absolute', left: 680, top: 820, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.green}}>Yes. Billions — lawyers alone.</div></Appear>
        <Src at={A(L, 'e21', 10)} text="IBISWorld, Family Law & Divorce Lawyers in the US (2025); segment shares illustrative" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: dist}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 54, color: T.text}}>An important distinction</div>
        <Person x={520} y={760} s={0.32} look={DANIEL} mouth="flat" seed={1} /><Person x={1400} y={760} s={0.32} look={CLAIRE} mouth="flat" flip seed={2} />
        <Svg>
          <path d="M 640 560 Q 960 420 1280 560" fill="none" stroke={T.cyan} strokeWidth={8} strokeDasharray="16 12" opacity={transfer} />
          {[0, 1, 2, 3].map((i) => { const q = ((f / 40 + i / 4) % 1); return <Coin key={i} x={640 + q * 640} y={560 - Math.sin(q * Math.PI) * 140} r={22} o={transfer} />; })}
          <g opacity={fees}><path d="M 960 820 L 960 980" stroke={T.red} strokeWidth={8} /><rect x={760} y={960} width={400} height={80} rx={14} fill="rgba(255,93,93,0.18)" stroke={T.red} strokeWidth={4} /><text x={960} y={1012} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.text}>THE INDUSTRY</text>
            {[0, 1, 2].map((i) => { const q = ((f / 30 + i / 3) % 1); return <Coin key={i} x={960} y={760 + q * 200} r={18} />; })}</g>
        </Svg>
        <div style={{position: 'absolute', left: 660, width: 600, top: 270, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.cyan, opacity: transfer}}>house + savings: spouse → spouse<br /><span style={{color: T.muted, fontSize: 24}}>a transfer, not revenue</span></div>
        <div style={{position: 'absolute', left: 1180, top: 900, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.red, opacity: fees}}>Revenue = the fees</div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES2: Record<string, React.FC<SP>> = {kitchen: Kitchen, file: File, disclose: Disclose, experts: Experts, paths: Paths, office: Office, retainer: Retainer, clock: ClockScene, fees: Fees, fair: Fair, incentive: Incentive, market: Market};
