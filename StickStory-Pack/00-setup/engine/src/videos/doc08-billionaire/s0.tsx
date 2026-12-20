// doc08 cold open + chapter 1 (The Hidden Danger) + chapter 2 (Why Ordinary Insurance Isn't Enough).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter, commas} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Donut, Car, Hurricane, House, Shield, Policy, pop} from '../../doc/ins';
import {Gavel} from '../../doc/div';
import {LuxBg, Horizon, Estate, Cliff, Jet, Yacht, Painting, Truck, VaultDoor, DefenseRings, Cash, CaseTag, Tower, GOLDL, CHAMP, JULIAN, JULIAN_YOUNG, BROKER, Watch, Gem, ClassicCar} from '../../doc/rich';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, Card, Svg} from './common';

const money = (v: number) => '$' + commas(v);

// ---------------------------------------------------------------- COLD 1: a billion dollars → the billionaire's world
const Cold1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const world = ramp(f, A(L, 'k02', -6), A(L, 'k02', 20), easeOut);
  const items: [string, number, number][] = [['MANSIONS ×5', -520, -150], ['PRIVATE JET', 520, -170], ['SUPERYACHT', 520, 190], ['ART COLLECTION', -520, 200]];
  const at = (i: number) => P(L, 'k02', [0.12, 0.3, 0.45, 0.62][i]);
  return (
    <AbsoluteFill>
      <LuxBg seed="c1" />
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'k02'), 960, 540, 1.08], [d, 960, 560, 0.96]]} layers={[
        {depth: 1, node: <Svg>
          <g transform={`translate(960,${540 - world * 30}) scale(${1 - world * 0.45})`}>
            <circle r={230} fill="url(#cg)" stroke={GOLDL} strokeWidth={8} /><defs><radialGradient id="cg" cx="40%" cy="35%"><stop offset="0" stopColor="#ffe8a8" /><stop offset="1" stopColor="#b8862e" /></radialGradient></defs>
            <circle r={190} fill="none" stroke="rgba(80,50,10,0.35)" strokeWidth={6} />
            <text y={40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={150} fill="#6a4a10">$</text>
          </g>
          {items.map(([lb, dx, dy], i) => { const t = ramp(f, at(i), at(i) + 18, easeOutBack); if (t <= 0) return null; const x = 960 + dx * t, y = 540 + dy * t;
            return <g key={i} opacity={clamp01(t)}>
              <line x1={960} y1={510} x2={x} y2={y} stroke={GOLDL} strokeWidth={2} strokeDasharray="6 8" opacity={0.5} />
              {i === 0 && <Estate x={x} y={y + 70} s={0.42} kind="cliff" lit={0.8} />}
              {i === 1 && <Jet x={x} y={y + Math.sin(f / 20) * 6} s={0.42} />}
              {i === 2 && <Yacht x={x} y={y + 20} s={0.34} lit={0.6} />}
              {i === 3 && <Painting x={x} y={y} s={0.42} />}
              <text x={x} y={y + 130} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={CHAMP} letterSpacing={3}>{lb}</text>
            </g>; })}
        </Svg>},
      ]} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 120, textAlign: 'center', opacity: io(f, A(L, 'k01', 4)) * (1 - world * 0.25)}}>
        <Counter f0={A(L, 'k01', 6)} f1={B(L, 'k01', -6)} to={1000000000} fmt={money} style={{fontFamily: F.head, fontWeight: 900, fontSize: 120 - world * 40, color: T.text, textShadow: `0 0 50px ${GOLDL}88`}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 2: afford anything / more to lose
const Cold2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const lose = ramp(f, A(L, 'k04'), A(L, 'k04', 30), easeOut);
  const wob = Math.sin(f / 7) * 3 * lose;
  return (
    <AbsoluteFill>
      <LuxBg seed="c2" tint={lose > 0.5 ? '200,90,80' : '217,180,106'} />
      <Svg>
        <g transform={`translate(960,880) rotate(${wob} 0 0)`}>
          {Array.from({length: 7}).map((_, i) => { const t = ramp(f, i * 5, i * 5 + 16, easeOutBack); const w = 520 - i * 50;
            return <g key={i} opacity={clamp01(t)} transform={`translate(0,${-i * 92 - (1 - t) * 60})`}><rect x={-w / 2} y={-86} width={w} height={82} rx={10} fill={['#b8862e', '#c99a3e', '#d9b46a', '#3c78c8', '#7fbf7a', '#8a4a6a', '#e0b860'][i]} stroke="#111" strokeWidth={5} />
              <text y={-34} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#fff">{['COMPANY', 'STOCKS', 'HOMES', 'JET', 'CASH', 'ART', 'YACHT'][i]}</text></g>; })}
          {lose > 0 && Array.from({length: 5}).map((_, i) => <path key={i} d={`M ${-200 + i * 100} ${-80 - i * 110} l 30 40 l -20 30 l 26 40`} stroke={T.red} strokeWidth={6} fill="none" opacity={lose} strokeDasharray={200} strokeDashoffset={200 * (1 - lose)} />)}
        </g>
      </Svg>
      <Statement text="You can afford almost anything." at={A(L, 'k03')} out={A(L, 'k04', -8)} y={110} size={70} hi={['anything.']} />
      <Statement text="But you have more to lose than almost anyone." at={A(L, 'k04')} y={70} w={1800} size={58} hi={['lose']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 3: three threats
const Cold3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const p = [0.0, 0.33, 0.66].map((k) => ramp(f, P(L, 'k05', k), P(L, 'k05', k) + 16, easeOut));
  const panel = (i: number, node: React.ReactNode, title: string, sub: string) => (
    <div key={i} style={{position: 'absolute', left: 90 + i * 590, top: 200, width: 560, height: 640, borderRadius: 24, overflow: 'hidden', opacity: p[i], transform: `translateY(${(1 - p[i]) * 60}px)`, border: `2px solid ${GOLDL}55`, background: '#0b0d14'}}>
      <svg width={560} height={640}>{node}</svg>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center'}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 54, color: T.red}}>{title}</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: CHAMP, marginTop: 6}}>{sub}</div>
      </div>
    </div>
  );
  const crash = ramp(f, P(L, 'k05', 0.05), P(L, 'k05', 0.22));
  return (
    <AbsoluteFill>
      <LuxBg seed="c3" tint="200,90,80" floor={false} />
      {panel(0, <g><rect width={560} height={640} fill="#141a2a" /><rect y={330} width={560} height={140} fill="#2a2e38" /><line x1={0} y1={400} x2={560} y2={400} stroke="#e8d38a" strokeWidth={6} strokeDasharray="30 24" />
        <Car x={80 + crash * 170} y={440} s={0.7} c="#c9a24a" sport /><Car x={480 - crash * 120} y={440} s={0.7} c="#3c78c8" flip dent={crash > 0.95 ? 1 : 0} />
        {crash > 0.95 && <circle cx={300} cy={400} r={60 + (f % 20) * 3} fill="rgba(255,240,200,0.5)" />}</g>, '$100M', 'ONE ACCIDENT')}
      {panel(1, <g><rect width={560} height={640} fill="#1a1612" /><Tower x={360} y={470} s={0.6} sign="YOUR COMPANY" lit={0.6} /><Gavel x={160} y={420} s={0.9} hit={ramp(f, P(L, 'k05', 0.42), P(L, 'k05', 0.48))} /></g>, 'LAWSUIT', 'YOUR BUSINESS')}
      {panel(2, <g><rect width={560} height={640} fill="#0e1a22" /><Hurricane x={280} y={200} r={190} /><House x={150} y={470} s={0.5} /><House x={400} y={480} s={0.55} c="#cfd8e6" /></g>, 'DISASTER', 'DECADES OF WEALTH')}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 4: the defense system
const Cold4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const build = ramp(f, A(L, 'k07'), B(L, 'k08'), (x) => x);
  const open = ramp(f, A(L, 'k06'), A(L, 'k06', 40)) * (1 - ramp(f, A(L, 'k07'), A(L, 'k07', 30)));
  return (
    <AbsoluteFill>
      <LuxBg seed="c4" />
      <Depth ks={[[0, 960, 560, 1.15], [A(L, 'k07'), 960, 560, 1.0], [d, 960, 560, 0.92]]} layers={[
        {depth: 1, node: <Svg><VaultDoor x={960} y={560} r={130} spin={f * 1.2} open={open} glow={build} />
          <DefenseRings x={960} y={560} p={build} r0={190} gap={74} labels={['SPECIALIST INSURERS', 'PRIVATE BANKS', 'TRUSTS', 'LAWYERS', 'ADVISERS']} /></Svg>},
      ]} />
      <Statement text="So what do billionaires do?" at={A(L, 'k06')} out={A(L, 'k07', -6)} y={90} size={68} hi={['billionaires']} />
      <Statement text="An entire financial defense system." at={A(L, 'k07', 6)} y={60} size={60} hi={['defense', 'system.']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 5: keeping it
const Cold5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const k = ramp(f, A(L, 'k10'), A(L, 'k10', 10), easeOut);
  return (
    <AbsoluteFill>
      <LuxBg seed="c5" dust={70} />
      <Svg><Cash x={960} y={900} p={ramp(f, 0, A(L, 'k10'))} cols={8} rows={6} s={0.9} />
        {k > 0 && <g opacity={k}><rect x={560} y={660} width={800} height={260} rx={30} fill="none" stroke={GOLDL} strokeWidth={10} /><path d="M 900 660 L 900 590 Q 960 520 1020 590 L 1020 660" stroke={GOLDL} strokeWidth={14} fill="none" /></g>}</Svg>
      <Statement text="When you have a billion dollars, the game is no longer just about making money." at={A(L, 'k09')} out={A(L, 'k10', -6)} y={170} size={60} w={1500} hi={['making', 'money.']} />
      <Statement text="It's about KEEPING it." at={A(L, 'k10', -2)} y={200} size={120} hi={['KEEPING']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 meet Julian
const Meet: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const then = ramp(f, A(L, 'a02', 0), A(L, 'a02', 20)) * (1 - ramp(f, P(L, 'a02', 0.5), P(L, 'a02', 0.62)));
  const now = ramp(f, P(L, 'a02', 0.55), P(L, 'a02', 0.7));
  const cab = ramp(f, A(L, 'a02b'), A(L, 'a02b', 20)) * (1 - ramp(f, P(L, 'a02b', 0.6), P(L, 'a02b', 0.72)));
  const five = ramp(f, P(L, 'a02b', 0.66), P(L, 'a02b', 0.8));
  const night = Math.max(cab, five);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - night}}><LuxBg seed="mt" /></AbsoluteFill>
      <AbsoluteFill style={{opacity: night}}><Horizon top="#0a1024" mid="#1a2240" ground="#14161e" gy={860} stars={70} sun={[1600, 180, 40]} sunC="#f4eccf" seed="mn" /></AbsoluteFill>
      <Svg>
        {then > 0 && <g opacity={then}><Truck x={620} y={900} s={0.6} c="#8a5a3a" logo="CRANE" /><Truck x={1300} y={900} s={0.6} c="#8a5a3a" logo="CRANE" flip /></g>}
        {now > 0 && <g opacity={now * (1 - night)}>{Array.from({length: 7}).map((_, i) => <Truck key={i} x={((i * 330 + f * 2.2) % 2600) - 340} y={900 - (i % 2) * 10} s={0.42} />)}</g>}
        {cab > 0 && <g opacity={cab}><Truck x={960} y={940} s={1.1} c="#8a5a3a" /><circle cx={1180} cy={790} r={46} fill="rgba(255,214,140,0.2)" /><text x={1180} y={680} fontFamily={F.head} fontWeight={900} fontSize={40} fill="#fff" opacity={0.6 + 0.3 * Math.sin(f / 10)}>z z z</text></g>}
        {five > 0 && <g opacity={five}>{(['cliff', 'ranch', 'pent', 'villa', 'lake'] as const).map((k, i) => <Estate key={k} x={220 + i * 370} y={880} s={k === 'pent' ? 0.5 : 0.4} kind={k} lit={0.9} seed={i} o={ramp(f, P(L, 'a02b', 0.68 + i * 0.05), P(L, 'a02b', 0.72 + i * 0.05))} />)}</g>}
      </Svg>
      <AbsoluteFill style={{opacity: 1 - Math.max(then, cab, five) * 0.85}}>
        <Person x={960} y={980} s={0.62} look={JULIAN} pose="hips" mouth="smile" seed={3} />
      </AbsoluteFill>
      {then > 0 && <AbsoluteFill style={{opacity: then}}><Person x={960} y={980} s={0.5} look={JULIAN_YOUNG} pose="wave" seed={4} /></AbsoluteFill>}
      <NameTag x={960} y={470} at={A(L, 'a01', 40)} out={A(L, 'a02', -6)} name="Julian Crane" sub="fictional · built for this documentary" />
      <Big at={A(L, 'a02', 8)} out={P(L, 'a02', 0.5)} y={140} text="30 years ago" sub="two used trucks" size={90} />
      <Big at={P(L, 'a02', 0.62)} out={B(L, 'a02')} y={130} text="$1,000,000,000" sub="Crane Logistics · net worth" size={96} />
      <Big at={A(L, 'a02b', 4)} out={P(L, 'a02b', 0.6)} y={150} text="Age 58" sub="once slept in his truck cab" size={84} color={CHAMP} />
      <Statement text="Today, he sleeps in five different houses." at={P(L, 'a02b', 0.68)} y={130} size={54} hi={['five']} />
      <CaseTag at={10} /><Ill at={A(L, 'a01', 60)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 portfolio
const PARTS = [
  {v: 600, c: '#c99a3e', label: 'Business & stocks', at: 0.08, line: 'a03'}, {v: 180, c: '#7aa6d6', label: 'Real estate', at: 0.42, line: 'a03'}, {v: 100, c: '#7fbf7a', label: 'Cash & bonds', at: 0.72, line: 'a03'},
  {v: 50, c: '#e0b860', label: 'Superyacht', at: 0.05, line: 'a04'}, {v: 35, c: '#cfd8e6', label: 'Private jet', at: 0.3, line: 'a04'}, {v: 25, c: '#5fb3a8', label: 'Art', at: 0.55, line: 'a04'}, {v: 10, c: '#c96a4a', label: 'Cars & collectibles', at: 0.75, line: 'a04'},
];
const Port: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  let shown = 0; PARTS.forEach((p) => { if (f >= P(L, p.line, p.at)) shown += p.v; });
  const parts = PARTS.map((p) => ({v: p.v, c: f >= P(L, p.line, p.at) ? p.c : 'rgba(255,255,255,0.05)'}));
  return (
    <AbsoluteFill>
      <LuxBg seed="pt" spot={[[600, 540]]} />
      <Svg><g transform={`rotate(${Math.sin(f / 80) * 3} 600 560)`}><Donut x={600} y={560} r={300} parts={parts} p={ramp(f, 0, 24, easeOut)} w={110} /></g>
        <text x={600} y={550} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={84} fill={T.text}>${shown}M</text>
        <text x={600} y={600} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} letterSpacing={5} fill={GOLDL}>OF $1,000M</text></Svg>
      {PARTS.map((p, i) => { const t = ramp(f, P(L, p.line, p.at), P(L, p.line, p.at) + 14, easeOut); if (t <= 0) return null;
        return <div key={i} style={{position: 'absolute', left: 1080 + (1 - t) * 40, top: 180 + i * 104, opacity: t, display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: 36, height: 36, borderRadius: 8, background: p.c}} />
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text, width: 200}}>${p.v}M</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: CHAMP}}>{p.label}</div></div>; })}
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 every asset is a risk
const Danger: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const risks: [string, number][] = [['CAN BURN', 0.1], ['CAN SINK', 0.2], ['CAN BE TORN', 0.3], ['LAWSUIT', 0.45]];
  const dozen = ramp(f, A(L, 'a05b'), A(L, 'a05b', 20));
  const icons = [<Estate key="e" x={0} y={110} s={0.42} kind="cliff" fire={ramp(f, P(L, 'a05', 0.1), P(L, 'a05', 0.2))} />, <Yacht key="y" x={0} y={60} s={0.34} tilt={ramp(f, P(L, 'a05', 0.2), P(L, 'a05', 0.3)) * 12} />, <Painting key="p" x={0} y={20} s={0.42} tear={ramp(f, P(L, 'a05', 0.3), P(L, 'a05', 0.36))} />, <Car key="c" x={0} y={110} s={0.75} c="#2a2a30" />];
  return (
    <AbsoluteFill>
      <LuxBg seed="dg" tint={dozen > 0 ? '200,90,80' : '217,180,106'} />
      <Svg>{icons.map((ic, i) => { const t = ramp(f, i * 6, i * 6 + 18, easeOut); const x = 300 + i * 440; const y = 470 + Math.sin(f / 25 + i) * 6;
        return <g key={i} transform={`translate(${x},${y})`} opacity={t * (1 - dozen * 0.7)}>{ic}</g>; })}
        {dozen > 0 && Array.from({length: 12}).map((_, i) => { const t = ramp(f, A(L, 'a05b', i * 6), A(L, 'a05b', i * 6 + 12), easeOutBack); const x = 230 + (i % 6) * 290, y = 360 + Math.floor(i / 6) * 300;
          return <g key={i} transform={`translate(${x},${y}) scale(${clamp01(t)})`}><path d="M 0 -70 L 70 50 L -70 50 Z" fill="#2a0f0f" stroke={T.red} strokeWidth={7} strokeLinejoin="round" /><text y={36} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={70} fill={T.red}>!</text></g>; })}
      </Svg>
      {risks.map(([t, k], i) => { const o = ramp(f, P(L, 'a05', k), P(L, 'a05', k) + 10) * (1 - dozen); return <div key={i} style={{position: 'absolute', left: 300 + i * 440 - 160, width: 320, top: 680, textAlign: 'center', opacity: o, fontFamily: F.head, fontWeight: 900, fontSize: 36, color: T.red}}>{t}</div>; })}
      <Statement text="Every asset is also a risk." at={A(L, 'a05')} out={A(L, 'a05b', -8)} y={140} size={66} hi={['risk.']} hiColor={T.red} />
      <Statement text="A dozen ways to lose it. At once." at={A(L, 'a05b', 10)} y={120} size={66} hi={['dozen']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 insurance vs wealth protection
const Two: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const big = ramp(f, A(L, 'a07'), A(L, 'a07', 30), easeOut);
  const steps = [['PREMIUM', 0.35], ['PAYS CERTAIN LOSSES', 0.55], ['UP TO LIMITS', 0.72], ['EXCLUSIONS', 0.85]] as const;
  const extras = [['TRUSTS', 0.25], ['COMPANIES', 0.35], ['HEDGING', 0.45], ['CAUTION', 0.55]] as const;
  return (
    <AbsoluteFill>
      <LuxBg seed="tw" />
      <Svg>
        <circle cx={960} cy={560} r={200 + big * 230} fill="rgba(217,180,106,0.06)" stroke={GOLDL} strokeWidth={4} strokeDasharray="14 10" opacity={big} />
      </Svg>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 560px', transform: `scale(${1 - big * 0.4}) translateY(${Math.sin(f / 30) * 6}px)`}}>
        <Policy x={750} y={300} w={420} title="INSURANCE" lines={[]} fine={1} rot={-2 + Math.sin(f / 40)} o={ramp(f, A(L, 'a06'), A(L, 'a06', 14))}>
          {steps.map(([t, k], i) => { const o = ramp(f, P(L, 'a06', k), P(L, 'a06', k) + 10) * (1 - big * 0.5); return <div key={i} style={{textAlign: 'center', opacity: o, margin: '18px 0', fontFamily: F.head, fontWeight: 900, fontSize: 30, color: i === 3 ? T.red : '#2a2a34'}}>{t}</div>; })}
        </Policy>
      </div>
      {extras.map(([t, k], i) => { const o = ramp(f, P(L, 'a07', k), P(L, 'a07', k) + 12, easeOut); const ang = -2.4 + i * 1.6; return <div key={i} style={{position: 'absolute', left: 960 + Math.cos(ang) * 330 - 120, width: 240, top: 560 + Math.sin(ang) * 300 - 26, textAlign: 'center', opacity: o, padding: '10px 0', borderRadius: 30, background: '#0c0f16', border: `2px solid ${GOLDL}`, fontFamily: F.head, fontWeight: 900, fontSize: 28, color: CHAMP}}>{t}</div>; })}
      <Statement text="Insurance is a contract." at={A(L, 'a06', 10)} out={A(L, 'a07', -8)} y={90} size={60} hi={['contract.']} />
      <Statement text="Wealth protection is bigger." at={A(L, 'a07', 6)} y={70} size={60} hi={['bigger.']} />
      <Stamp x={1500} y={880} at={P(L, 'a07', 0.78)} text="NOT UNTOUCHABLE" size={46} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 an ordinary family vs Julian
const Normal: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const sw = ramp(f, P(L, 'b01', 0.62), P(L, 'b01', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <Horizon top="#9cc8ea" mid="#e8f1f6" ground="#7aa66a" gy={860} sun={[1650, 180, 50]} seed="nm" />
      <Depth ks={[[0, 760, 600, 1.15], [P(L, 'b01', 0.6), 760, 600, 1.15], [d, 1250, 560, 0.85]]} layers={[
        {depth: 1, node: <Svg><House x={760} y={870} s={0.9} c="#f2e2c4" />
          {['HOME', 'CAR', '$1M UMBRELLA'].map((t, i) => { const o = ramp(f, P(L, 'b01', 0.12 + i * 0.14), P(L, 'b01', 0.18 + i * 0.14)); return <g key={i} opacity={o} transform={`translate(${520 + i * 240},${440 + Math.sin(f / 18 + i) * 6})`}><Shield x={0} y={0} s={0.55} c={T.teal} check={1} /><text y={110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#1b2230">{t}</text></g>; })}
          <g opacity={sw}><Cliff x={1500} y={880} s={0.6} c="#6a5a44" /><Estate x={1500} y={880} s={0.9} kind="cliff" /></g></Svg>},
      ]} />
      <Big at={P(L, 'b01', 0.72)} y={110} text="Almost meaningless" sub="for a billionaire" size={84} color={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 the gaps
const Gap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const jury = ramp(f, P(L, 'b02', 0.62), P(L, 'b02', 0.75)); const law = ramp(f, A(L, 'b02b'), A(L, 'b02b', 20));
  const bar = (y: number, label: string, frac: number, val: string, c: string, at: number) => { const t = ramp(f, at, at + 26, easeOut);
    return <div style={{position: 'absolute', left: 260, top: y, opacity: ramp(f, at, at + 10)}}>
      <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, color: CHAMP, letterSpacing: 3, marginBottom: 10}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}><div style={{width: 1200 * frac * t, height: 56, borderRadius: 10, background: c}} /><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>{val}</div></div></div>; };
  return (
    <AbsoluteFill>
      <LuxBg seed="gp" />
      <AbsoluteFill style={{opacity: 1 - jury}}>
        {bar(220, 'MAIN HOUSE · REBUILD COST', 1, 'tens of millions', '#c99a3e', A(L, 'b02', 4))}
        {bar(380, 'STANDARD POLICY · ART & JEWELRY (UNLISTED)', 0.012, 'a few thousand $', T.red, P(L, 'b02', 0.25))}
        <Svg><g opacity={ramp(f, P(L, 'b02', 0.3), P(L, 'b02', 0.4))}><Gem x={560} y={760} s={1.1} /><Watch x={860} y={760} s={1} /><Painting x={1260} y={760} s={0.5} variant="abstract" /></g></Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: jury * (1 - law)}}>
        <Svg>{Array.from({length: 12}).map((_, i) => <g key={i} transform={`translate(${430 + (i % 6) * 210},${i < 6 ? 560 : 760})`}><circle r={60} fill="#2a2d36" stroke="#111" strokeWidth={5} /><circle cx={-20} cy={-6} r={10 + jury * 6} fill="#fff" /><circle cx={20} cy={-6} r={10 + jury * 6} fill="#fff" /><circle cx={-20 + Math.sin(f / 20) * 3} cy={-6} r={5} fill="#111" /><circle cx={20 + Math.sin(f / 20) * 3} cy={-6} r={5} fill="#111" /></g>)}</Svg>
        <Statement text="Juries notice that." at={P(L, 'b02', 0.78)} y={200} size={80} hi={['notice']} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: law}}>
        <Card x={180} y={300} w={700} at={A(L, 'b02b', 6)} kicker="Sue an ordinary driver" title="Collect the policy limit">
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.muted}}>$250,000</div></Card>
        <Card x={1040} y={300} w={700} at={P(L, 'b02b', 0.5)} kicker="Sue a billionaire" title="There may be much more behind it" color={T.red}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: GOLDL}}>$$$$$$</div></Card>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 the high-net-worth market
const Market: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const prog = ramp(f, A(L, 'b04'), A(L, 'b04', 20)); const eng = ramp(f, A(L, 'b04b'), A(L, 'b04b', 20));
  const blocks: [string, string, number][] = [['HOMES · REAL REBUILD COST', '#7aa6d6', 0.05], ['ART · AGREED VALUE', '#5fb3a8', 0.25], ['LIABILITY · $50–100M', '#c96a4a', 0.42]];
  return (
    <AbsoluteFill>
      <LuxBg seed="mk" />
      <AbsoluteFill style={{opacity: 1 - prog}}>
        <Big at={A(L, 'b03', 10)} y={170} text="High-net-worth insurance" sub="a separate corner of the industry" size={78} color={GOLDL} />
        <div style={{position: 'absolute', left: 0, width: 1920, top: 450, textAlign: 'center', opacity: ramp(f, P(L, 'b03', 0.45), P(L, 'b03', 0.5))}}>
          <Counter f0={P(L, 'b03', 0.45)} f1={P(L, 'b03', 0.7)} to={40} fmt={(v) => `≈ $${Math.round(v)} billion`} style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text, textShadow: `0 0 50px ${GOLDL}66`}} />
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 5, color: CHAMP, marginTop: 10}}>US PREMIUMS PER YEAR · INDUSTRY ESTIMATES</div>
        </div>
        <Svg>{Array.from({length: 4}).map((_, i) => <Tower key={i} x={600 + i * 240} y={1000} s={0.45} sign={`SPECIALIST ${i + 1}`} lit={0.6} seed={'mt' + i} o={ramp(f, P(L, 'b03', 0.75 + i * 0.04), P(L, 'b03', 0.8 + i * 0.04))} />)}</Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: prog * (1 - eng)}}>
        <Person x={420} y={1000} s={0.55} look={BROKER} pose="point" mouth="smile" seed={5} />
        {blocks.map(([t, c, k], i) => { const o = ramp(f, P(L, 'b04', k), P(L, 'b04', k) + 14, easeOutBack); return <div key={i} style={{position: 'absolute', left: 760, top: 720 - i * 170 - (1 - clamp01(o)) * 80, width: 900, height: 140, borderRadius: 16, background: c, opacity: clamp01(o), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff', border: '4px solid #111'}}>{t}</div>; })}
        <NameTag x={420} y={540} at={P(L, 'b04', 0.6)} name="Specialist broker" sub="builds the program" />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: eng}}>
        <Horizon top="#9cc8ea" mid="#e8f1f6" ground="#7a8a5a" gy={860} sun={[1700, 160, 46]} seed="en" />
        <Svg><Estate x={1200} y={870} s={1.1} kind="cliff" /></Svg>
        <Person x={560} y={1000} s={0.55} look={{hair: 'cap', hairColor: '#e8b830', outfit: 'vest', top: '#e8b830', bottom: '#3a3a48', skin: '#c98d66'}} pose="hold" mouth="flat" seed={6} />
        <NameTag x={560} y={540} at={A(L, 'b04b', 10)} name="Risk engineer" sub="inspects before covering" color={T.teal} />
      </AbsoluteFill>
      <Src text="Brown & Riding 2025 (US high-net-worth market estimate)" at={P(L, 'b03', 0.5)} />
    </AbsoluteFill>
  );
};

export const SCENES0: Record<string, React.FC<SP>> = {cold1: Cold1, cold2: Cold2, cold3: Cold3, cold4: Cold4, cold5: Cold5, meet: Meet, port: Port, danger: Danger, two: Two, normal: Normal, gap: Gap, market: Market};
export const _s0 = [random, Lower, Jet, ClassicCar];
