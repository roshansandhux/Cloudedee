// doc09 cold open + ch1 (Buying a $70 Million Private Jet) + ch2 (Why Billionaires Don't Have Billions in Cash).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Statement} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Donut, Skyline, Coin} from '../../doc/ins';
import {LuxBg, Horizon, Estate, Jet, Tower, Cash, CaseTag, GOLDL, CHAMP, DRIVER, BROKER, CHEF} from '../../doc/rich';
import {ALEX, ALEX_CASUAL, ALEX_YOUNG, CardSvg, BankB, Tablet, Clock, DayTime, Handset, Bag, SvgPill, GoldDust, money} from '../../doc/pay';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, Card, Svg} from './common';

// ---------------------------------------------------------------- COLD 1: worth $10B, wants a jet
const Cold1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const jet = ramp(f, A(L, 'k02'), A(L, 'k02', 40), easeOut);
  return (
    <AbsoluteFill>
      <Horizon top="#f2b27a" mid="#ffe2c0" ground="#2a3348" gy={820} sun={[1500, 620, 70]} sunC="#ffcf8a" seed="k1" />
      <Depth ks={[[0, 960, 540, 1.08], [d, 960, 520, 1.0]]} layers={[
        {depth: 0.4, node: <Svg><Skyline y={820} c="#3a4258" lights={0.3} seed="k1s" /></Svg>},
        {depth: 1, node: <Svg><Jet x={-300 + jet * 1180 + Math.max(0, f - A(L, 'k02', 40)) * 1.2} y={520 - jet * 120 + Math.sin(f / 20) * 6} s={0.7} rot={-6 * jet} o={jet} /></Svg>},
      ]} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 140, textAlign: 'center', opacity: io(f, A(L, 'k01', 2)) * (1 - jet * 0.5)}}>
        <Counter f0={A(L, 'k01', 4)} f1={B(L, 'k01', -2)} to={10000000000} fmt={money} style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: '#1b1a22', textShadow: `0 0 40px rgba(255,255,255,0.6)`}} />
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, letterSpacing: 8, color: '#5a3a1a', marginTop: 8}}>YOUR NET WORTH</div>
      </div>
      <Statement text="…and you want a private jet." at={A(L, 'k02', 10)} y={830} size={60} color="#fff" hi={['jet.']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 2: price tag / problem
const Cold2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tag = ramp(f, A(L, 'k03', 6), A(L, 'k03', 26), easeOutBack); const prob = ramp(f, A(L, 'k04'), A(L, 'k04', 14));
  return (
    <AbsoluteFill>
      <LuxBg seed="k2" tint={prob > 0.5 ? '200,90,80' : '217,180,106'} />
      <Svg>
        <Jet x={900} y={560 + Math.sin(f / 18) * 5} s={1.05} gear />
        <g transform={`translate(1380,300) rotate(${-8 + Math.sin(f / 14) * 3}) scale(${clamp01(tag)})`}>
          <line x1={-120} y1={-40} x2={-260} y2={80} stroke={CHAMP} strokeWidth={4} />
          <path d="M -130 -70 L 230 -70 L 230 70 L -130 70 L -190 0 Z" fill={GOLDL} stroke="#1b1a22" strokeWidth={6} />
          <circle cx={-150} cy={0} r={12} fill="#1b1a22" />
          <text x={50} y={22} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={72} fill="#1b1a22">$70M</text>
        </g>
      </Svg>
      <Statement text="But there's a problem." at={A(L, 'k04', 2)} y={860} size={72} hi={['problem.']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 3: wealth tied up vs bank account
const Cold3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const it = [0.08, 0.18, 0.3].map((k) => ramp(f, P(L, 'k05', k), P(L, 'k05', k) + 16, easeOutBack));
  const acct = ramp(f, P(L, 'k05', 0.55), P(L, 'k05', 0.62), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="k3" />
      <Svg>
        <g opacity={clamp01(it[0])} transform={`translate(380,${640 - it[0] * 20})`}><Tower x={0} y={180} s={0.7} sign="HALE SOFTWARE" lit={0.6} /></g>
        <g opacity={clamp01(it[1])} transform={`translate(780,${520})`}><rect x={-170} y={-120} width={340} height={240} rx={18} fill="#0f1a2c" stroke={GOLDL} strokeWidth={4} />
          <polyline points={Array.from({length: 12}).map((_, i) => `${-150 + i * 27},${40 - i * 8 + Math.sin(i * 1.7 + f / 20) * 22}`).join(' ')} fill="none" stroke={T.green} strokeWidth={6} />
          <text y={100} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>STOCKS</text></g>
        <g opacity={clamp01(it[2])}><Estate x={1180} y={700} s={0.55} kind="villa" lit={0.5} /><text x={1180} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>REAL ESTATE</text></g>
        {[0, 1, 2].map((i) => <g key={i} opacity={clamp01(it[i]) * 0.8}><path d={`M ${[380, 780, 1180][i] - 40} 400 l 30 -40 l 30 40`} fill="none" stroke={GOLDL} strokeWidth={5} /></g>)}
        <g opacity={acct} transform={`translate(1600,${560 + (1 - acct) * 60})`}>
          <rect x={-190} y={-150} width={380} height={300} rx={24} fill="#f4f1ea" stroke="#1b1a22" strokeWidth={6} />
          <text y={-90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#3a3328" letterSpacing={3}>CHECKING ACCOUNT</text>
          <text y={10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={66} fill={T.red}>NOT $10B</text>
          <text y={80} textAnchor="middle" fontFamily={F.body} fontWeight={600} fontSize={24} fill="#5a5048">available balance</text>
        </g>
      </Svg>
      <Statement text="Tied up in companies, stocks and real estate." at={A(L, 'k05', 2)} y={125} size={56} hi={['companies,', 'stocks', 'real', 'estate.']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 4: three choices
const Cold4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const op = [0.18, 0.38, 0.62].map((k) => ramp(f, P(L, 'k06', k), P(L, 'k06', k) + 14, easeOutBack));
  const box = (i: number, node: React.ReactNode, t: string) => (
    <g key={i} opacity={clamp01(op[i])} transform={`translate(${420 + i * 540},${560}) scale(${0.85 + 0.15 * clamp01(op[i])})`}>
      <rect x={-230} y={-250} width={460} height={500} rx={30} fill="#0d1220" stroke={GOLDL} strokeWidth={3} />
      {node}
      <text y={200} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.text}>{t}</text>
      <text y={-200} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={GOLDL}>{['A', 'B', 'C'][i]}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      <LuxBg seed="k4" />
      <Svg>
        {box(0, <g><rect x={-140} y={-130} width={280} height={190} rx={14} fill="#0f1a2c" stroke={T.red} strokeWidth={4} /><polyline points="-120,-90 -60,-60 0,-80 60,0 120,30" fill="none" stroke={T.red} strokeWidth={8} /><text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.red}>SELL</text></g>, 'Sell shares?')}
        {box(1, <CardSvg x={0} y={-30} s={0.9} rot={-6 + Math.sin(f / 16) * 3} shine={f / 60} />, 'A special card?')}
        {box(2, <Handset x={0} y={-30} s={0.9} ring={op[2] > 0.5 ? 1 : 0} name="BANKER" />, 'Call someone?')}
      </Svg>
      <Statement text="So what do you do?" at={A(L, 'k06')} y={125} size={70} hi={['do?']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 5: a different financial system
const Cold5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const split = ramp(f, A(L, 'k07'), A(L, 'k07', 30), easeOut); const two = ramp(f, A(L, 'k08'), A(L, 'k08', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="k5" dust={70} />
      <Depth ks={[[0, 960, 540, 1.0], [d, 960, 540, 1.08]]} layers={[
        {depth: 1, node: <Svg>
          <GoldDust n={50} seed="k5d" />
          <g opacity={split} transform={`translate(${960 - split * 420},600)`}>
            <BankB x={0} y={160} s={0.62} name="YOUR BANK" c="#c9c3b8" />
            <CardSvg x={0} y={-260} s={0.6} c="#2f5f9a" c2="#5f8fca" label="DEBIT" />
            <text y={250} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.muted}>EVERYDAY SYSTEM</text>
          </g>
          <g opacity={split} transform={`translate(${960 + split * 420},600)`}>
            <BankB x={0} y={160} s={0.62} name="PRIVATE BANK" c="#e6d4a8" glow={1} lit={0.8} />
            <Handset x={0} y={-260} s={0.7} ring={1} name="BANKER" />
            <text y={250} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={GOLDL}>THE OTHER SYSTEM</text>
          </g>
        </Svg>},
      ]} />
      <Statement text="Having money vs. being wealthy." at={A(L, 'k08', 4)} y={125} size={66} hi={['money', 'wealthy.']} />
      {two <= 0 && <Statement text="An entirely different financial system." at={A(L, 'k07', 4)} y={125} size={62} hi={['different']} />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 meet Alexander
const Meet: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const garage = ramp(f, A(L, 'a02'), A(L, 'a02', 20)) * (1 - ramp(f, P(L, 'a02', 0.5), P(L, 'a02', 0.6)));
  const now = ramp(f, P(L, 'a02', 0.55), P(L, 'a02', 0.68));
  const homes = ramp(f, A(L, 'a02b'), A(L, 'a02b', 20));
  const hk = (k: number) => ramp(f, P(L, 'a02b', k), P(L, 'a02b', k) + 16, easeOutBack);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - homes}}><LuxBg seed="mt" /></AbsoluteFill>
      <AbsoluteFill style={{opacity: homes}}><Horizon top="#7fb2d9" mid="#e8eef4" ground="#5a7a5a" gy={820} sun={[1600, 200, 50]} sunC="#fff1c4" seed="mh" /></AbsoluteFill>
      {homes < 1 && <AbsoluteFill style={{opacity: 1 - homes}}>
        <Svg>{garage > 0 && <g opacity={garage}><rect x={1050} y={420} width={620} height={440} fill="#3a3a42" stroke="#111" strokeWidth={6} />
          {Array.from({length: 8}).map((_, i) => <line key={i} x1={1060} y1={460 + i * 50} x2={1660} y2={460 + i * 50} stroke="#4a4a54" strokeWidth={6} />)}
          <rect x={1220} y={640} width={260} height={120} rx={8} fill="#2a2f3a" stroke="#111" strokeWidth={5} /><rect x={1240} y={655} width={220} height={80} fill="#6fd6ff" opacity={0.6} />
          <text x={1360} y={400} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={CHAMP}>20 YEARS AGO</text></g>}
          {now > 0 && <g opacity={now}><Tower x={1360} y={900} s={0.9} sign="HALE SOFTWARE" lit={0.7} floors={9} /></g>}</Svg>
        <Person x={garage > 0.5 ? 1360 : 620} y={garage > 0.5 ? 870 : 930} s={garage > 0.5 ? 0.3 : 0.5} look={garage > 0.5 ? ALEX_YOUNG : ALEX} pose={now > 0.5 ? 'hips' : 'type'} mouth="smile" seed={3} />
        <NameTag x={620} y={330} at={A(L, 'a01', 10)} out={A(L, 'a02', -4)} name="Alexander Hale" sub="Fictional · built for this film" />
        {now > 0 && <div style={{position: 'absolute', left: 1080, top: 120, opacity: now, textAlign: 'center', width: 560}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, textShadow: `0 0 40px ${GOLDL}88`}}>$10B</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: GOLDL}}>ON PAPER</div></div>}
      </AbsoluteFill>}
      {homes > 0 && <AbsoluteFill style={{opacity: homes}}><Svg>
        <g opacity={clamp01(hk(0.1))}><Estate x={330} y={800} s={0.5} kind="cliff" lit={0.2} /><SvgPill x={330} y={880} text="CALIFORNIA" size={24} /></g>
        <g opacity={clamp01(hk(0.25))}><Estate x={790} y={800} s={0.5} kind="pent" lit={0.4} /><SvgPill x={790} y={880} text="LONDON" size={24} /></g>
        <g opacity={clamp01(hk(0.4))}><Estate x={1250} y={800} s={0.5} kind="ranch" /><SvgPill x={1250} y={880} text="MONTANA" size={24} /></g>
        <g opacity={clamp01(hk(0.6))} transform={`translate(1650,420)`}><rect x={-170} y={-210} width={340} height={420} rx={20} fill="#fff" stroke="#1b1a22" strokeWidth={6} />
          {Array.from({length: 10}).map((_, i) => <g key={i}><rect x={-150} y={-180 + i * 38} width={300} height={30} rx={6} fill={['#7fb3d6', '#e0b860', '#9ac48a', '#d98a8a'][i % 4]} opacity={ramp(f, P(L, 'a02b', 0.62) + i * 3, P(L, 'a02b', 0.62) + i * 3 + 8)} />
            <text x={-140} y={-158 + i * 38} fontFamily={F.mono} fontSize={18} fill="#1b1a22">{`${8 + Math.floor(i / 4)}:${String((i % 4) * 15).padStart(2, '0')}`}</text></g>)}</g>
      </Svg><Person x={1000} y={930} s={0.38} look={ALEX} pose="phone" mouth="flat" seed={4} /></AbsoluteFill>}
      <CaseTag text="FICTIONAL CASE STUDY · REAL TOOLS" at={A(L, 'a01', 20)} />
      <Ill at={A(L, 'a01', 20)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 7 a.m. morning + broker message
const Morning: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const msg = ramp(f, P(L, 'a03', 0.45), P(L, 'a03', 0.52), easeOut); const q = ramp(f, A(L, 'a04'), A(L, 'a04', 16));
  const mm = Math.min(14, Math.floor(f / 40));
  return (
    <AbsoluteFill>
      <Horizon top="#9cc4e4" mid="#fde6c6" ground="#d9cbb0" gy={780} sun={[300, 420, 60]} sunC="#ffe0a0" seed="mo" />
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'a03', 60), 1100, 520, 1.12], [A(L, 'a04'), 960, 540, 1.0], [d, 960, 540, 1.05]]} layers={[
        {depth: 0.6, node: <Svg><rect x={0} y={0} width={1920} height={140} fill="#f2ede4" /><rect x={120} y={140} width={560} height={520} fill="none" stroke="#e8e2d6" strokeWidth={24} />
          <rect x={0} y={780} width={1920} height={300} fill="#c9b89a" /><rect x={900} y={700} width={800} height={30} rx={10} fill="#6a4a32" stroke="#1b1a22" strokeWidth={5} />
          <path d={`M 980 690 q 10 -30 0 -60 M 1000 690 q 10 -30 0 -60`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.4 + 0.3 * Math.sin(f / 9)} />
          <rect x={960} y={640} width={60} height={60} rx={10} fill="#f4f4f4" stroke="#1b1a22" strokeWidth={4} /></Svg>},
        {depth: 1, node: <AbsoluteFill><Person x={760} y={930} s={0.48} look={ALEX} pose="phone" mouth={q > 0.5 ? 'flat' : 'smile'} brow={q > 0.5 ? 'raise' : 'flat'} seed={5} />
          <Person x={1700} y={900} s={0.34} look={DRIVER} pose="down" mouth="flat" seed={6} flip /></AbsoluteFill>},
      ]} />
      <Svg><Clock x={1640} y={300} r={80} h={7} m={mm} />
        <g opacity={msg}><Tablet x={1180} y={420} w={500} h={300} rot={-2}>
          <text x={-220} y={-100} fontFamily={F.head} fontWeight={800} fontSize={22} fill={GOLDL} letterSpacing={3}>AIRCRAFT BROKER · NEW</text>
          <text x={-220} y={-50} fontFamily={F.body} fontWeight={600} fontSize={28} fill={T.text}>The jet is available.</text>
          <text x={-220} y={20} fontFamily={F.head} fontWeight={900} fontSize={64} fill={T.text}>$70,000,000</text>
          <text x={-220} y={90} fontFamily={F.body} fontWeight={600} fontSize={26} fill={T.red}>Answer needed by Friday.</text>
        </Tablet></g></Svg>
      <DayTime text="7:00 AM" at={A(L, 'a03', 4)} />
      <Statement text="Do I have the money?" at={A(L, 'a04', 2)} y={130} size={70} hi={['money?']} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 jet buys time
const Fly: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pay = ramp(f, P(L, 'a05', 0.75), P(L, 'a05', 0.85));
  const pts: [number, number][] = [[420, 520], [1000, 380], [1500, 600]];
  const p = (f / 70) % 3; const i0 = Math.floor(p), k = p - i0; const a = pts[i0], b = pts[(i0 + 1) % 3];
  return (
    <AbsoluteFill>
      <Horizon top="#0d1830" mid="#2a3a62" ground="#0f1420" gy={900} stars={80} seed="fl" />
      <Svg>
        {pts.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={20} fill={GOLDL} /><circle cx={x} cy={y} r={34 + (f % 30)} fill="none" stroke={GOLDL} strokeWidth={3} opacity={1 - (f % 30) / 30} />
          <text x={x} y={y + 64} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={CHAMP}>{['SAN FRANCISCO', 'LONDON', 'SINGAPORE'][i]}</text></g>)}
        {pts.map((a2, i) => { const b2 = pts[(i + 1) % 3]; return <path key={i} d={`M ${a2[0]} ${a2[1]} Q ${(a2[0] + b2[0]) / 2} ${Math.min(a2[1], b2[1]) - 180} ${b2[0]} ${b2[1]}`} stroke={GOLDL} strokeWidth={3} strokeDasharray="10 12" fill="none" opacity={0.5} />; })}
        {(() => { const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - 180; const x = (1 - k) ** 2 * a[0] + 2 * (1 - k) * k * mx + k * k * b[0]; const y = (1 - k) ** 2 * a[1] + 2 * (1 - k) * k * my + k * k * b[1];
          return <Jet x={x} y={y} s={0.22} flip={b[0] < a[0]} />; })()}
      </Svg>
      <Big at={A(L, 'a05', 10)} out={P(L, 'a05', 0.72)} y={760} text="2–3 flights a week" sub="a jet buys back time" color={GOLDL} size={84} />
      <Big at={P(L, 'a05', 0.76)} y={760} text="…but it still has to be paid for." color={T.red} size={64} />
      <CaseTag />
      {pay < 0 && null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 the life it pays for
const Tour: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items: [string, number][] = [['4 HOMES + STAFF', 0.28], ['THOUSANDS OF EMPLOYEES', 0.45], ['A FOUNDATION', 0.62], ['2 KIDS ABROAD', 0.8]];
  const bills = ramp(f, A(L, 'a92'), B(L, 'a92'), (x) => x); const want = ramp(f, A(L, 'a93'), A(L, 'a93', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="to" />
      <Depth ks={[[0, 960, 540, 1.04], [A(L, 'a92'), 960, 540, 1.0], [d, 980, 560, 1.06]]} layers={[
        {depth: 1, node: <Svg>
          {items.map(([t, k], i) => { const o = ramp(f, P(L, 'a91', k), P(L, 'a91', k) + 16, easeOutBack); const x = 300 + i * 440;
            return <g key={i} opacity={clamp01(o) * (1 - want * 0.6)} transform={`translate(${x},${430 - clamp01(o) * 20})`}>
              <circle r={120} fill="#0f1626" stroke={GOLDL} strokeWidth={4} />
              {i === 0 && <Estate x={0} y={60} s={0.3} kind="villa" lit={0.5} />}
              {i === 1 && <Tower x={0} y={90} s={0.4} sign="HALE" lit={0.6} floors={5} />}
              {i === 2 && <g><path d="M -40 30 q 40 -90 80 0 q -40 50 -80 0 z" fill="#e88a9a" stroke="#1b1a22" strokeWidth={5} /><text y={-40} textAnchor="middle" fontSize={40} fontFamily={F.head} fontWeight={900} fill={CHAMP}>♥</text></g>}
              {i === 3 && <g><path d="M -70 0 L 0 -40 L 70 0 L 0 40 Z" fill="#2f4f7a" stroke="#1b1a22" strokeWidth={5} /><line x1={50} y1={10} x2={50} y2={60} stroke={GOLDL} strokeWidth={5} /></g>}
              <text y={170} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={T.text}>{t}</text>
            </g>; })}
          {Array.from({length: 18}).map((_, i) => { const st = A(L, 'a92') + i * 9; const u = clamp01((f - st) / 50); if (u <= 0) return null; const x = 200 + ((i * 97) % 1520);
            return <g key={'b' + i} transform={`translate(${x},${-80 + u * 720}) rotate(${(i % 5 - 2) * 8})`} opacity={1 - want}><rect x={-60} y={-40} width={120} height={80} rx={6} fill="#f4f1ea" stroke="#1b1a22" strokeWidth={4} />
              <text y={8} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill={i % 4 === 0 ? T.red : '#3a3328'}>{i % 4 === 0 ? 'DUE' : 'BILL'}</text></g>; })}
          {want > 0 && <g opacity={want}><Jet x={960} y={560} s={0.9} /><text x={960} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={GOLDL}>+ ONE JET</text></g>}
        </Svg>},
      ]} />
      <Statement text="Every one of those sends bills." at={A(L, 'a92', 2)} out={A(L, 'a93', -6)} y={830} size={58} hi={['bills.']} />
      <Statement text="What is $10 billion, really?" at={P(L, 'a93', 0.55)} y={125} size={62} hi={['really?']} />
      {bills < 0 && null}
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 the $10B split
const Split: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = (x: number) => ramp(f, P(L, 'b02', x), P(L, 'b02', x) + 24, easeOut);
  const cash = ramp(f, A(L, 'b03'), A(L, 'b03', 20), easeOut); const zoom = ramp(f, P(L, 'b03', 0.4), P(L, 'b03', 0.6), easeOut);
  const parts = [{v: 6.5 * k(0.02), c: '#3c78c8'}, {v: 2 * k(0.3), c: '#45a98a'}, {v: 1 * k(0.52), c: '#c9a24a'}, {v: 0.45 * k(0.75), c: '#8a5a9a'}, {v: 0.05 * cash, c: '#7fdc7a'}, {v: 10 - (6.5 * k(0.02) + 2 * k(0.3) + 1 * k(0.52) + 0.45 * k(0.75) + 0.05 * cash) + 0.0001, c: '#1a2132'}];
  const rows: [string, string, string, number][] = [['Company stake', '$6.5B', '#3c78c8', 0.02], ['Public stocks', '$2B', '#45a98a', 0.3], ['Real estate', '$1B', '#c9a24a', 0.52], ['Other investments', '$450M', '#8a5a9a', 0.75]];
  return (
    <AbsoluteFill>
      <LuxBg seed="sp" />
      <Svg><g transform={`translate(${620 + zoom * 80},560) scale(${1 + zoom * 0.25})`}><Donut x={0} y={0} r={300} parts={parts} p={1} w={110} />
        <text y={-10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={84} fill={T.text}>$10B</text>
        <text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} letterSpacing={5} fill={GOLDL}>NET WORTH</text>
        {cash > 0 && <g opacity={cash}><line x1={300} y1={-14} x2={420} y2={-90} stroke="#7fdc7a" strokeWidth={4} /><circle cx={302} cy={-12} r={12} fill="none" stroke="#7fdc7a" strokeWidth={4} /></g>}</g></Svg>
      {rows.map(([t, v, c, x], i) => { const o = k(x); return (
        <div key={i} style={{position: 'absolute', left: 1180, top: 250 + i * 110, opacity: o * (1 - cash * 0.55), transform: `translateX(${(1 - o) * 40}px)`, display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: 34, height: 34, borderRadius: 8, background: c}} /><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.text, width: 420}}>{t}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, color: c}}>{v}</div></div>); })}
      {cash > 0 && <div style={{position: 'absolute', left: 1130, top: 720, opacity: cash, transform: `scale(${0.8 + 0.2 * cash})`, transformOrigin: 'left center'}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 6, color: '#7fdc7a'}}>CASH</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>$50M</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: GOLDL}}>= 0.5% of his fortune</div></div>}
      <CaseTag text="FICTIONAL CASE STUDY · ILLUSTRATIVE NUMBERS" /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 why: assets grow, cash shrinks
const Why: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'b04', 0.2), B(L, 'b04'), (x) => x); const stmt = ramp(f, A(L, 'b05'), A(L, 'b05', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="wy" />
      <AbsoluteFill style={{opacity: 1 - stmt}}><Svg>
        <g transform="translate(560,820)"><rect x={-120} y={-g * 460} width={240} height={g * 460} rx={10} fill="#45a98a" stroke="#1b1a22" strokeWidth={5} />
          <text y={70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>OWNING THINGS</text><text y={-g * 460 - 24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill="#7fdc7a">↑ GROWS</text></g>
        <g transform="translate(1360,820)"><rect x={-120} y={-260 + g * 60} width={240} height={260 - g * 60} rx={10} fill="#7fbf7a" stroke="#1b1a22" strokeWidth={5} opacity={0.9} />
          <text y={70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>CASH IN A BANK</text><text y={-290 + g * 60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={42} fill={T.red}>↓ INFLATION</text></g>
      </Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: stmt}}><Svg>
        <g transform={`translate(600,560) rotate(${-3 + Math.sin(f / 30)})`}><rect x={-300} y={-260} width={600} height={520} rx={12} fill="#f4f1ea" stroke="#1b1a22" strokeWidth={6} />
          <text x={-260} y={-190} fontFamily={F.head} fontWeight={900} fontSize={30} fill="#3a3328">PORTFOLIO STATEMENT</text>
          {['Hale Software', 'Public equities', 'Properties', 'Private funds'].map((t, i) => <g key={i}><text x={-260} y={-110 + i * 70} fontFamily={F.mono} fontSize={28} fill="#3a3328">{t}</text><text x={260} y={-110 + i * 70} textAnchor="end" fontFamily={F.mono} fontSize={28} fill="#3a3328">{['6.50B', '2.00B', '1.00B', '0.45B'][i]}</text></g>)}
          <line x1={-260} y1={170} x2={260} y2={170} stroke="#3a3328" strokeWidth={3} /><text x={260} y={220} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={36} fill="#1b1a22">$9.95B</text></g>
        <g transform="translate(1400,600)"><rect x={-230} y={-200} width={460} height={400} rx={20} fill="#2a2f3a" stroke="#1b1a22" strokeWidth={6} /><circle r={120} fill="#1b1f28" stroke={GOLDL} strokeWidth={6} />
          <text y={20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.muted}>empty</text></g></Svg>
        <Big at={P(L, 'b05', 0.3)} y={110} text="Asset-rich. Cash-poor." color={GOLDL} size={80} /></AbsoluteFill>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 cash is busy
const Busy: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = (x: number) => ramp(f, P(L, 'b07', x), P(L, 'b07', x) + 20, easeOut); const emp = ramp(f, A(L, 'b08'), A(L, 'b08', 20));
  const jars: [string, number, string][] = [['TAXES', 0.25, '#c96a4a'], ['HOME STAFF', 0.45, '#5f8ab8'], ['FUND PROMISES', 0.7, '#8a5a9a']];
  return (
    <AbsoluteFill>
      <LuxBg seed="bu" />
      <Svg>
        <Bag x={960} y={420} s={1.1} label="$50M" />
        {jars.map(([t, x, c], i) => { const o = k(x); const jx = 520 + i * 440;
          return <g key={i} opacity={o}><path d={`M 960 360 Q ${(960 + jx) / 2} 300 ${jx} ${600}`} stroke={c} strokeWidth={5} fill="none" strokeDasharray="12 10" strokeDashoffset={-f * 2} />
            <rect x={jx - 110} y={620} width={220} height={220} rx={24} fill="#0f1626" stroke={c} strokeWidth={5} /><rect x={jx - 100} y={840 - 200 * o * 0.8} width={200} height={200 * o * 0.8} rx={18} fill={c} opacity={0.7} />
            <text x={jx} y={890} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>{t}</text></g>; })}
        {emp > 0 && <g opacity={emp}><rect x={1560} y={260} width={300} height={180} rx={20} fill="#2a1416" stroke={T.red} strokeWidth={5} /><text x={1710} y={340} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.red}>EMERGENCY</text><text x={1710} y={395} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>FUND?</text></g>}
      </Svg>
      <Statement text="Even his cash is busy." at={A(L, 'b07', 2)} y={125} size={64} hi={['busy.']} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 $50M vs $70M
const Jet50: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, A(L, 'b06', 10), P(L, 'b06', 0.5), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="j5" tint="200,90,80" />
      <Svg>
        <g transform="translate(700,860)"><rect x={-150} y={-500 * (50 / 70) * t} width={300} height={500 * (50 / 70) * t} rx={10} fill="#7fdc7a" stroke="#1b1a22" strokeWidth={5} /><text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>CASH $50M</text></g>
        <g transform="translate(1220,860)"><rect x={-150} y={-500 * t} width={300} height={500 * t} rx={10} fill={GOLDL} stroke="#1b1a22" strokeWidth={5} /><text y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.text}>JET $70M</text></g>
        {t > 0.9 && <g opacity={ramp(f, P(L, 'b06', 0.5), P(L, 'b06', 0.6))}><rect x={550} y={360 - 0} width={300} height={500 * (20 / 70)} fill="none" stroke={T.red} strokeWidth={5} strokeDasharray="14 10" /><text x={700} y={340} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={T.red}>−$20M</text></g>}
      </Svg>
      <Statement text="Even a billionaire can't just pay from checking." at={P(L, 'b06', 0.55)} y={125} size={54} hi={["can't"]} hiColor={T.red} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 fortune on paper
const Paper: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const s1 = ramp(f, A(L, 'b92'), A(L, 'b92', 20)); const s2 = ramp(f, A(L, 'b93'), A(L, 'b93', 20));
  const tick = Math.sin(f / 23) * 0.6 + Math.sin(f / 9) * 0.3;
  const sold = ramp(f, P(L, 'b92', 0.35), P(L, 'b92', 0.85), (x) => x);
  return (
    <AbsoluteFill>
      <LuxBg seed="pa" />
      <AbsoluteFill style={{opacity: 1 - s1}}>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 300, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: tick > 0 ? '#7fdc7a' : T.red, fontVariantNumeric: 'tabular-nums'}}>${(10 + tick * 0.1).toFixed(3)}B</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 56, color: tick > 0 ? '#7fdc7a' : T.red}}>{tick > 0 ? '▲' : '▼'} {money(Math.abs(tick) * 100000000)}</div>
        </div>
        <Svg><polyline points={Array.from({length: 60}).map((_, i) => `${120 + i * 28},${880 - 80 * Math.sin((i + f / 3) / 6) - 30 * Math.sin((i + f / 3) / 2.3)}`).join(' ')} fill="none" stroke={GOLDL} strokeWidth={6} /></Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: s1 * (1 - s2)}}><Svg>
        <g transform="translate(140,860)"><line x1={0} y1={0} x2={1100} y2={0} stroke={T.muted} strokeWidth={3} />
          <polyline points={Array.from({length: 40}).map((_, i) => `${i * 27},${-520 + (i / 39 < sold ? (i / 39) ** 1.4 * 420 : 0)}`).join(' ')} fill="none" stroke={T.red} strokeWidth={8} />
          <text x={0} y={-560} fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>SHARE PRICE AS HE SELLS</text></g>
        {Array.from({length: 10}).map((_, i) => { const u = clamp01((sold * 10 - i)); if (u <= 0) return null; return <g key={i} opacity={1 - u * 0.6} transform={`translate(${1400 + (i % 3) * 120},${300 + i * 50 - u * 80})`}><rect x={-50} y={-24} width={100} height={48} rx={6} fill="#3c78c8" stroke="#1b1a22" strokeWidth={3} /><text y={8} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={20} fill="#fff">SHARES</text></g>; })}
      </Svg><Statement text="Part of the fortune vanishes on the way to the bank." at={P(L, 'b92', 0.6)} y={125} size={50} hi={['vanishes']} hiColor={T.red} /></AbsoluteFill>
      <AbsoluteFill style={{opacity: s2}}><Svg>
        <g transform="translate(960,560)">{Array.from({length: 12}).map((_, i) => { const open = i === 2 || i === 5 || i === 8 || i === 11; return <g key={i} transform={`translate(${(i % 6) * 220 - 550},${Math.floor(i / 6) * 220 - 110})`}>
          <rect x={-90} y={-90} width={180} height={180} rx={16} fill={open ? '#163d2a' : '#2a1416'} stroke={open ? T.green : T.red} strokeWidth={4} />
          <text y={-30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={T.text}>{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][i]}</text>
          <text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill={open ? T.green : T.red}>{open ? 'WINDOW' : 'CLOSED'}</text></g>; })}</g></Svg>
        <Statement text="Insiders may only trade in certain windows." at={A(L, 'b93', 4)} y={125} size={54} hi={['windows.']} />
        <Lower at={P(L, 'b93', 0.6)} kicker="And every sale" text="is disclosed publicly" color={GOLDL} /></AbsoluteFill>
      <CaseTag text="ILLUSTRATIVE" />
    </AbsoluteFill>
  );
};

export const SCENES0: Record<string, React.FC<SP>> = {cold1: Cold1, cold2: Cold2, cold3: Cold3, cold4: Cold4, cold5: Cold5, meet: Meet, morning: Morning, fly: Fly, tour: Tour, split: Split, why: Why, busy: Busy, jet50: Jet50, paper: Paper};
export const _s0 = [Coin, Cash, BROKER, CHEF, ALEX_CASUAL, Src, Card, T, easeOut];
