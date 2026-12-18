// doc04 chapter 4 (how insurers calculate risk) + chapter 5 (where your premiums go).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Cam, Appear, DarkBg, Chip, Stamp, BigStat, Statement, HBar} from '../../doc/kit';
import {FinnSuit} from '../../doc/FinnSuit';
import {Person} from '../../doc/Person';
import {Banknote} from '../../doc/icons';
import {Svg, House, Car, Coin, CoinPile, Shield, Policy, SkyGround, Dot, LineChart, Donut, Hurricane, pop, INK, sh} from '../../doc/ins';
import {SP, A, B, P, Big, Lower, Src, io, NoChip, Card} from './common';

const MiniHouse: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#cfd8e6', o = 1}) => (
  <path d={`M ${x - 9 * s} ${y} L ${x - 9 * s} ${y - 10 * s} L ${x} ${y - 18 * s} L ${x + 9 * s} ${y - 10 * s} L ${x + 9 * s} ${y} Z`} fill={c} opacity={o} />
);

// ---------------------------------------------------------------- VILLAGE: 1,000 houses, 1 in 1,000 burns → $300 → ~$450
export const Village: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const grid = ramp(f, A(L, 'd02', 0), P(L, 'd02', 0.5));
  const burnAt = P(L, 'd03', 0.55);
  const who = Math.floor((f - A(L, 'd04', 0)) / 6);
  const whoOn = f > A(L, 'd04', 0) && f < B(L, 'd04', 0);
  const fixed = 517;
  const math = io(f, A(L, 'd05', -4), A(L, 'd06', -4));
  const stack = ramp(f, A(L, 'd06', -4), A(L, 'd06', 8));
  const towns = io(f, 0, A(L, 'd05', -4));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,90" seed="vil" />
      <Statement text="How do you price something that hasn't happened yet?" at={A(L, 'd01', 2)} out={A(L, 'd02', -4)} y={420} size={70} hi={['price']} w={1400} />
      <div style={{position: 'absolute', inset: 0, opacity: towns}}>
        <Svg>
          {Array.from({length: 1000}).map((_, i) => { const c = i % 50, r = Math.floor(i / 50); const show = random('vh' + i) < grid * 1.1; if (!show) return null;
            const burning = f > burnAt && i === (whoOn ? (who * 37) % 1000 : fixed); const sel = whoOn && i === (who * 37) % 1000;
            return <MiniHouse key={i} x={490 + c * 24} y={300 + r * 30} c={sel ? T.gold : burning ? T.red : '#cfd8e6'} o={sel || burning ? 1 : 0.75} />; })}
          {f > burnAt && !whoOn && (() => { const c = fixed % 50, r = Math.floor(fixed / 50); const x = 490 + c * 24, y = 300 + r * 30; return <circle cx={x} cy={y - 8} r={30 + 8 * Math.sin(f / 4)} fill={T.red} opacity={0.3} />; })()}
        </Svg>
        <div style={{position: 'absolute', left: 490, top: 190, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text, opacity: ramp(f, A(L, 'd02', 6), A(L, 'd02', 20))}}>
          1,000 houses <span style={{color: T.gold}}>· $300,000 each</span>
        </div>
        <Appear at={P(L, 'd03', 0.4)} out={A(L, 'd04', -4)}><Chip x={960} y={980} center text="on average: 1 house in 1,000 burns down each year" color={T.red} size={28} /></Appear>
        <Appear at={P(L, 'd04', 0.3)} out={B(L, 'd04', 4)}><Chip x={960} y={980} center text="nobody knows which one" color={T.gold} size={30} /></Appear>
        <Src text="Illustrative example" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: math}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: F.head, fontWeight: 900, color: T.text}}>
          <div style={{fontSize: 90}}>
            <span style={{opacity: ramp(f, A(L, 'd05', 2), A(L, 'd05', 14))}}>$300,000</span>
            <span style={{color: T.muted, opacity: ramp(f, P(L, 'd05', 0.45), P(L, 'd05', 0.55))}}> ÷ 1,000</span>
          </div>
          <div style={{fontSize: 170, color: T.gold, marginTop: 30, opacity: ramp(f, P(L, 'd05', 0.75), P(L, 'd05', 0.85)), transform: `scale(${0.8 + 0.2 * easeOutBack(ramp(f, P(L, 'd05', 0.75), P(L, 'd05', 0.88)))})`}}>= $300</div>
          <div style={{fontSize: 28, letterSpacing: 6, color: T.muted, opacity: ramp(f, P(L, 'd05', 0.85), P(L, 'd05', 0.95))}}>PER HOUSE, PER YEAR</div>
        </div>
      </div>
      {stack > 0 && <div style={{position: 'absolute', inset: 0, opacity: stack}}>
        <div style={{position: 'absolute', left: 560, top: 180, width: 800}}>
          {[
            {l: 'Pure cost of the risk', v: '$300', c: T.cyan, h: 300, at: A(L, 'd06', 2)},
            {l: 'Staff · agents', v: '+', c: T.muted, h: 70, at: P(L, 'd06', 0.4)},
            {l: 'Taxes', v: '+', c: T.muted, h: 40, at: P(L, 'd06', 0.5)},
            {l: 'Profit', v: '+', c: T.green, h: 40, at: P(L, 'd06', 0.58)},
          ].reverse().map((s) => { const t = ramp(f, s.at, s.at + 14, easeOut);
            return <div key={s.l} style={{height: s.h * t, margin: '6px 0', borderRadius: 12, background: `${s.c}33`, border: `2px solid ${s.c}`, opacity: t, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', overflow: 'hidden',
              fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}><span>{s.l}</span><span style={{color: s.c}}>{s.v}</span></div>; })}
        </div>
        <BigStat x={1420} y={420} at={P(L, 'd06', 0.72)} kicker="each family pays" text="≈ $450" sub="a year" color={T.gold} size={110} w={480} />
        <Src text="Illustrative example" />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- LARGE: law of large numbers
export const Large: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ten = io(f, A(L, 'd08', -4), A(L, 'd09', -4));
  const mil = io(f, A(L, 'd09', -4), A(L, 'd10', -4));
  const flips = Math.floor(clamp01((f - P(L, 'd09', 0.5)) / ((B(L, 'd09') - P(L, 'd09', 0.5)) || 1)) * 60);
  const heads = (n: number) => { let h = 0; for (let i = 0; i < n; i++) if (random('fl' + i) < 0.5) h++; return h; };
  const ns = [10, 100, 1000, 10000, 100000, 1000000];
  const shown = Math.min(ns.length, Math.floor(flips / 10) + 1);
  const fracs = [0.7, 0.44, 0.518, 0.4962, 0.50105, 0.50003];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,110" seed="lg" />
      <div style={{position: 'absolute', inset: 0, opacity: io(f, 0, A(L, 'd08', -4))}}>
        <Statement text="The law of large numbers" at={P(L, 'd07', 0.4)} y={400} size={100} hi={['large', 'numbers']} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: ten}}>
        <div style={{position: 'absolute', left: 160, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>Insure <span style={{color: T.gold}}>10 houses</span></div>
        <Svg>
          {Array.from({length: 10}).map((_, i) => <House key={i} x={240 + i * 150} y={560} s={0.42} c="#d9c8aa" roof="#8f4a42" fire={i === 6 && f > P(L, 'd08', 0.45) && f < P(L, 'd08', 0.7) ? 1 : 0} burnt={i === 6 && f > P(L, 'd08', 0.45) ? 0.8 : 0} seed={i} />)}
        </Svg>
        <Card x={240} y={660} w={620} at={P(L, 'd08', 0.45)} kicker="One fire" title="You're bankrupt." color={T.red} />
        <Card x={1060} y={660} w={620} at={P(L, 'd08', 0.72)} kicker="No fires" title="You look like a genius." color={T.green} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: mil}}>
        <div style={{position: 'absolute', left: 160, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>Insure <span style={{color: T.gold}}>1,000,000 houses</span> — luck evens out</div>
        <div style={{position: 'absolute', left: 160, top: 290, width: 1600}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted, marginBottom: 16, opacity: ramp(f, P(L, 'd09', 0.45), P(L, 'd09', 0.55))}}>COIN FLIPS · SHARE OF HEADS</div>
          {ns.slice(0, f > P(L, 'd09', 0.5) ? shown : 0).map((n, i) => (
            <div key={n} style={{display: 'flex', alignItems: 'center', margin: '14px 0'}}>
              <div style={{width: 280, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>{n.toLocaleString('en-US')}</div>
              <div style={{position: 'relative', width: 1000, height: 42, background: 'rgba(255,255,255,0.06)', borderRadius: 8}}>
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fracs[i] * 100}%`, background: `linear-gradient(90deg, ${T.cyan}66, ${T.cyan})`, borderRadius: 8}} />
                <div style={{position: 'absolute', left: '50%', top: -8, bottom: -8, width: 3, background: T.gold}} />
              </div>
              <div style={{width: 200, textAlign: 'right', fontFamily: F.head, fontWeight: 900, fontSize: 32, color: Math.abs(fracs[i] - 0.5) < 0.01 ? T.gold : T.text}}>{(fracs[i] * 100).toFixed(i > 2 ? 2 : 0)}%</div>
            </div>))}
        </div>
        <Src text="Simulated coin flips · illustrative" />
      </div>
      {f > A(L, 'd10', -6) && <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'd10', -6), A(L, 'd10', 6))}}>
        <DarkBg tint="60,50,20" seed="lg2" />
        <Statement text="An insurer can't predict your future." at={A(L, 'd10', 0)} y={330} size={70} />
        <Statement text="But it can predict the future of a crowd." at={P(L, 'd10', 0.5)} y={470} size={70} hi={['crowd.']} />
        <Svg>{Array.from({length: 40}).map((_, i) => <Dot key={i} x={360 + (i % 20) * 62} y={760 + Math.floor(i / 20) * 80} r={18} c="#cfd8e6" o={ramp(f, P(L, 'd10', 0.5) + i, P(L, 'd10', 0.5) + i + 10)} />)}</Svg>
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ACTUARY: risk groups
export const Actuary: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const intro = io(f, 0, A(L, 'd12', -4));
  const sort = ramp(f, P(L, 'd12', 0.3), B(L, 'd12', 0));
  const car = io(f, A(L, 'd13', -4), A(L, 'd15', -4));
  const life = ramp(f, A(L, 'd15', -4), A(L, 'd15', 8));
  const grp = io(f, A(L, 'd12', -4), A(L, 'd13', -4));
  const cols = [T.green, T.gold, T.red];
  return (
    <AbsoluteFill>
      <DarkBg tint="20,70,80" seed="ac" />
      <div style={{position: 'absolute', inset: 0, opacity: intro}}>
        <Person x={520} y={1020} s={0.6} look={{top: '#3c5a8a', hair: 'side', hairColor: '#2a2320', glasses: true, outfit: 'suit', accent: T.teal}} pose="point" mouth="smile" />
        <Svg><rect x={860} y={220} width={880} height={520} rx={24} fill="rgba(8,14,26,0.85)" stroke="rgba(56,209,194,0.4)" strokeWidth={2} />
          <LineChart x={920} y={290} w={760} h={380} p={ramp(f, 10, d * 0.5)} pts={[[0, 0.2], [0.2, 0.35], [0.4, 0.3], [0.6, 0.55], [0.8, 0.62], [1, 0.78]]} color={T.teal} /></Svg>
        <Lower at={A(L, 'd11', 10)} kicker="the math people" text="Actuaries" color={T.teal} x={900} y={790} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: grp}}>
        <Svg>
          {Array.from({length: 45}).map((_, i) => { const g = Math.floor(random('ag' + i) * 3); const sx = 300 + random('ax' + i) * 1320, sy = 260 + random('ay' + i) * 300;
            const k = Math.floor(i / 3); const tx = 360 + g * 520 + (k % 5) * 70, ty = 680 + Math.floor((k % 15) / 5) * 70;
            const x = sx + (tx - sx) * easeOut(sort), y = sy + (ty - sy) * easeOut(sort);
            return <Dot key={i} x={x} y={y} r={20} c={sort > 0.2 ? cols[g] : '#cfd8e6'} />; })}
        </Svg>
        {['LOWER RISK', 'MEDIUM', 'HIGHER RISK'].map((t, i) => <Appear key={t} at={P(L, 'd12', 0.6)}><Chip x={500 + i * 520} y={930} center text={t} color={cols[i]} size={24} /></Appear>)}
        <Statement text="Groups with similar risks" at={A(L, 'd12', 4)} y={150} size={60} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: car}}>
        {['AGE', 'MILES DRIVEN', 'THE CAR', 'DRIVING RECORD', 'WHERE YOU PARK'].map((t, i) => <Appear key={t} at={P(L, 'd13', 0.12 + i * 0.16)} out={A(L, 'd14', -4)}><Chip x={260 + i * 350} y={200} center text={t} color={T.cyan} size={26} /></Appear>)}
        <div style={{opacity: ramp(f, A(L, 'd14', -4), A(L, 'd14', 8))}}>
          <Svg>
            <Car x={500} y={720} s={1.3} c="#e23a3a" sport />
            <Car x={1420} y={720} s={1.3} c="#7a8a7a" flip />
          </Svg>
          <Card x={240} y={260} w={520} at={A(L, 'd14', 4)} kicker="Teenager · brand-new sports car" title="$$$$" color={T.red} />
          <Card x={1160} y={260} w={520} at={P(L, 'd14', 0.55)} kicker="20-year clean record · old family car" title="$" color={T.green} />
          <Src text="Illustrative" />
        </div>
      </div>
      {life > 0 && <div style={{position: 'absolute', inset: 0, opacity: life}}>
        <Card x={200} y={220} w={720} at={A(L, 'd15', 2)} kicker="Life insurance" title="Age · health · smoking" color={T.gold} />
        <Card x={1000} y={220} w={720} at={P(L, 'd15', 0.45)} kicker="A house" title="Roof · materials · distance to fire station, forest or sea" color={T.cyan} />
        <Svg><House x={1360} y={900} s={0.8} c="#d9c8aa" roof="#5a6a8a" /><g opacity={ramp(f, P(L, 'd15', 0.7), P(L, 'd15', 0.8))}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${1600 + i * 50} 900 l 24 -110 l 24 110 Z`} fill="#2a5a3a" />)}</g></Svg>
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- DATA: telematics, satellites, catastrophe models
export const Data: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const app = io(f, A(L, 'd17', -6), A(L, 'd18', -6));
  const sat = io(f, A(L, 'd18', -6), A(L, 'd19', -6));
  const deb = io(f, A(L, 'd19', -6), A(L, 'd20', -6));
  const end = ramp(f, A(L, 'd20', -6), A(L, 'd20', 6));
  const g = (k: number, a: number) => <div style={{position: 'relative', height: 26, background: 'rgba(255,255,255,0.08)', borderRadius: 8, marginTop: 10}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${k * 100}%`, background: a > 0.6 ? T.red : T.green, borderRadius: 8}} /></div>;
  return (
    <AbsoluteFill>
      <DarkBg tint="20,50,110" seed="dt" />
      <Statement text="Today, the data goes even further." at={A(L, 'd16', 2)} out={A(L, 'd17', -4)} y={430} size={78} hi={['data']} />
      <div style={{position: 'absolute', inset: 0, opacity: app}}>
        <div style={{position: 'absolute', left: 700, top: 120, width: 520, height: 860, borderRadius: 60, background: '#11151d', border: '12px solid #2a2d35', boxShadow: '0 40px 80px rgba(0,0,0,0.6)', padding: '70px 40px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text}}>Drive score</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.green}}><Counter f0={A(L, 'd17', 4)} f1={P(L, 'd17', 0.8)} to={92} fmt={(v) => String(Math.round(v))} /></div>
          {[['Braking', 0.3 + 0.1 * Math.sin(f / 9)], ['Acceleration', 0.4 + 0.1 * Math.sin(f / 11)], ['Night driving', 0.15]].map(([l, k], i) => (
            <div key={i} style={{marginTop: 30, opacity: ramp(f, P(L, 'd17', 0.2 + i * 0.15), P(L, 'd17', 0.28 + i * 0.15))}}><div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: '#c6d0de'}}>{l as string}</div>{g(k as number, k as number)}</div>))}
          <div style={{marginTop: 40, padding: '14px 18px', borderRadius: 14, background: `${T.green}22`, border: `2px solid ${T.green}`, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.green, opacity: ramp(f, P(L, 'd17', 0.8), P(L, 'd17', 0.9))}}>Discount unlocked</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: sat}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #12324a, #050a12 70%)'}} />
        <Svg>
          <path d="M 1100 1080 Q 1060 820 1180 700 Q 1240 640 1220 560 Q 1300 520 1380 600 Q 1420 700 1360 820 Q 1300 960 1340 1080 Z" fill="#2a4a3a" stroke="rgba(140,220,190,0.5)" strokeWidth={3} />
          <path d="M 200 1080 L 200 300 Q 600 260 1000 320 Q 1200 360 1300 300 L 1920 260 L 1920 0 L 0 0 L 0 1080 Z" fill="#203a30" opacity={0.6} />
          {Array.from({length: 40}).map((_, i) => { const t = ramp(f, A(L, 'd18', 0) + i * 2, A(L, 'd18', 30) + i * 2); const a = random('tk' + i) * 0.8 - 0.4; const y0 = 980 - random('ty' + i) * 300;
            const pts = Array.from({length: 12}).map((_, k) => { const u = k / 11; return [400 + u * 1200 * t, y0 - u * 700 * t + Math.sin(u * 3 + a * 5) * 90 + a * 200 * u]; });
            return <polyline key={i} points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={`rgba(255,${120 + i * 3},90,0.35)`} strokeWidth={3} />; })}
          <Hurricane x={1250} y={620} r={170} o={0.7} />
        </Svg>
        <Lower at={A(L, 'd18', 8)} kicker="catastrophe models" text="Thousands of simulated hurricanes and wildfires" color={T.red} y={120} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: deb}}>
        <Card x={220} y={300} w={680} at={A(L, 'd19', 2)} kicker="Fans say" title="Fairer: you pay for your own risk." color={T.green} />
        <Card x={1020} y={300} w={680} at={P(L, 'd19', 0.45)} kicker="Critics worry" title="Privacy — and people in risky places priced out." color={T.red} />
      </div>
      {end > 0 && <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <Statement text="Charge enough to pay the claims — and still have something left over." at={A(L, 'd20', 2)} y={380} size={66} hi={['left', 'over.']} w={1500} />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- DOLLAR: follow your money, combined ratio
export const Dollar: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ratio = ramp(f, A(L, 'e03', -4), A(L, 'e03', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,80,50" seed="dl" />
      <Cam d={d} z={[1.05, 1.0]}>
        <div style={{position: 'absolute', left: 960 - 300, top: 260 - ratio * 120, transform: `rotate(${Math.sin(f / 30) * 3}deg) scale(${1 - ratio * 0.3})`, opacity: 1 - ratio * 0.4}}><Banknote w={600} h={280} label="$100" /></div>
        <Statement text="Follow your money." at={A(L, 'e01', 4)} out={A(L, 'e02', -4)} y={680} size={80} hi={['money.']} hiColor={T.cash} />
        <div style={{position: 'absolute', inset: 0, opacity: io(f, A(L, 'e02', -4), A(L, 'e03', -4))}}>
          <Lower at={A(L, 'e02', 4)} kicker="United States" text="Property & casualty insurance" color={T.cash} x={180} y={660} />
          {['CARS', 'HOMES', 'BUSINESSES'].map((t, i) => <Appear key={t} at={P(L, 'e02', 0.6 + i * 0.1)}><Chip x={1180 + i * 220} y={720} center text={t} color={T.cash} size={26} /></Appear>)}
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: ratio}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center'}}>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.gold}}>THE COMBINED RATIO</div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text, marginTop: 24, display: 'inline-block', textAlign: 'center'}}>
              <div style={{borderBottom: `4px solid ${T.text}`, paddingBottom: 10}}>claims <span style={{color: T.muted}}>+</span> expenses</div>
              <div style={{paddingTop: 10}}>premiums</div>
            </div>
          </div>
          <BigStat x={960} y={810} at={A(L, 'e04', 0)} align="center" kicker="US property & casualty · 2024" value={96.6} fmt={(v) => `${v.toFixed(1)}%`} size={110} color={T.gold} w={1000} />
        </div>
      </Cam>
      <Src at={A(L, 'e04', 10)} text="AM Best / Verisk-APCIA, 2024 US P&C combined ratio ≈ 96.6" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SPLIT: where $100 goes
export const Split: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const p = ramp(f, A(L, 'e05', 0), P(L, 'e05', 0.7)) * 0.7 + ramp(f, A(L, 'e06', 0), P(L, 'e06', 0.5)) * 0.265 + ramp(f, A(L, 'e07', 0), P(L, 'e07', 0.5)) * 0.035;
  const rows = [
    {at: A(L, 'e05', 0), c: T.cyan, v: '≈ $70', l: 'Claims + handling them'},
    {at: A(L, 'e06', 0), c: T.gold, v: '≈ $25', l: 'Running the business'},
    {at: A(L, 'e07', 0), c: T.green, v: '$3–4', l: 'Profit from insurance itself'},
  ];
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,90" seed="sp" />
      <Svg><Donut x={560} y={560} r={260} w={110} p={p} parts={[{v: 70, c: T.cyan}, {v: 26.5, c: T.gold}, {v: 3.5, c: T.green}]} /></Svg>
      <div style={{position: 'absolute', left: 560 - 200, width: 400, top: 500, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text}}>$100</div>
      <div style={{position: 'absolute', left: 960, top: 260, width: 860}}>
        {rows.map((r) => { const t = ramp(f, r.at, r.at + 14, easeOut); return (
          <div key={r.l} style={{display: 'flex', alignItems: 'center', margin: '30px 0', opacity: t, transform: `translateX(${(1 - t) * 40}px)`}}>
            <div style={{width: 26, height: 26, borderRadius: 6, background: r.c, marginRight: 24}} />
            <div style={{width: 260, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: r.c}}>{r.v}</div>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 32, color: T.text}}>{r.l}</div>
          </div>); })}
        <div style={{fontFamily: F.body, fontSize: 24, color: T.muted, marginTop: 10, opacity: ramp(f, P(L, 'e06', 0.3), P(L, 'e06', 0.45))}}>commissions · advertising · offices · staff · computer systems · taxes</div>
      </div>
      <Src text="Rounded from the 2024 US P&C combined ratio (≈ 96.6); shares vary by insurer" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- HANDLE: claims handling + fraud
export const Handle: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const fraud = ramp(f, A(L, 'e10', -6), A(L, 'e10', 6));
  return (
    <AbsoluteFill>
      <SkyGround top="#6a9ac8" bot="#d8e6f0" ground="#6a8a4a" hills="#8aa86a" gy={860} sun={[1700, 160, 50]}>
        <House x={760} y={880} s={1.5} c="#e6d2b0" roof="#7a4a42" />
        <path d="M 640 540 L 700 500 L 760 560 L 700 590 Z" fill="#3a2a2a" />
        <Car x={1500} y={900} s={0.9} c="#e8e8e8" />
      </SkyGround>
      <Person x={1180} y={1000} s={0.52} look={{top: '#2a5a8a', hair: 'cap', hairColor: '#2a2320', outfit: 'shirt', accent: T.gold}} pose="give" mouth="o" flip prop={<rect x={-30} y={-40} width={60} height={80} rx={6} fill="#f6f0e2" stroke={INK} strokeWidth={5} />} />
      <Statement text="Handling a claim can be expensive." at={A(L, 'e08', 0)} out={A(L, 'e09', -4)} y={120} size={64} color="#14202e" hi={['expensive.']} hiColor={T.red} />
      {['ADJUSTERS', 'REPAIR EXPERTS', 'LAWYERS', 'FRAUD CHECKS'].map((t, i) => <Appear key={t} at={P(L, 'e09', 0.05 + i * 0.22)} out={A(L, 'e10', -6)}><Chip x={300 + i * 440} y={130} center text={t} color="#14202e" size={26} solid /></Appear>)}
      {fraud > 0 && <div style={{position: 'absolute', inset: 0, opacity: fraud}}>
        <DarkBg tint="110,30,30" seed="fr" />
        <BigStat x={960} y={250} at={A(L, 'e10', 4)} align="center" kicker="Insurance fraud in the US · industry estimate" value={308.6} fmt={(v) => `$${Math.round(v)} BILLION`} sub="a year — honest customers pay through higher premiums" color={T.red} size={120} w={1500} />
        <Src text="Coalition Against Insurance Fraud (2022 estimate ≈ $308.6B a year)" />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ADS: selling a feeling
export const Ads: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 6) * 10;
  const feel = ramp(f, A(L, 'e13', -4), A(L, 'e13', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="90,50,120" seed="ad" />
      <Cam d={d} z={[1.0, 1.06]}>
        <div style={{position: 'absolute', left: 300, top: 160, width: 1000, height: 600, borderRadius: 30, background: '#111', border: '12px solid #2a2d35', overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.6)', opacity: 1 - feel * 0.6}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#7fd0ff,#d8f2ff)'}} />
          <svg width={976} height={576} style={{position: 'absolute', inset: 0}}>
            <rect y={440} width={976} height={140} fill="#7ad05a" />
            {/* original mascot: a friendly turtle with a tiny umbrella */}
            <g transform={`translate(480,${430 + bob})`}>
              <ellipse cx={0} cy={0} rx={150} ry={100} fill="#3a9a5a" stroke={INK} strokeWidth={8} />
              <path d="M -110 -20 Q 0 -150 110 -20" fill="#2a7a4a" stroke={INK} strokeWidth={6} />
              <circle cx={170} cy={-40} r={56} fill="#8ad07a" stroke={INK} strokeWidth={8} />
              <circle cx={185} cy={-55} r={10} fill={INK} /><path d="M 160 -20 Q 185 0 205 -22" stroke={INK} strokeWidth={6} fill="none" />
              <g transform="translate(220,-90) rotate(20)"><path d="M 0 0 L 0 -120" stroke={INK} strokeWidth={6} /><path d="M -70 -120 Q 0 -190 70 -120 Z" fill={T.red} stroke={INK} strokeWidth={6} /></g>
            </g>
            {[0, 1, 2].map((i) => <text key={i} x={180 + i * 260 + Math.sin(f / 8 + i) * 10} y={120 + Math.sin(f / 6 + i) * 14} fill="#fff" fontSize={60} fontFamily={F.head}>♪</text>)}
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: 'rgba(0,0,0,0.6)', color: '#fff', fontFamily: F.head, fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: 2}}>FEEL SAFE. FEEL COVERED.</div>
        </div>
        <Appear at={P(L, 'e12', 0.1)} out={A(L, 'e13', -4)}><Chip x={1560} y={300} center text="one of the biggest advertisers" color={T.gold} size={26} /></Appear>
        <Appear at={P(L, 'e12', 0.35)} out={A(L, 'e13', -4)}><Chip x={1560} y={380} center text="mascots · talking animals · jingles" color={T.cyan} size={24} /></Appear>
        <Appear at={P(L, 'e12', 0.7)} out={A(L, 'e13', -4)}><Chip x={1560} y={460} center text="paid for by premiums" color={T.red} size={26} solid /></Appear>
      </Cam>
      {feel > 0 && <div style={{position: 'absolute', inset: 0, opacity: feel}}>
        {['SAFETY.', 'PEACE OF MIND.', 'BEING PROTECTED.'].map((w, i) => { const at = P(L, 'e13', 0.4 + i * 0.12); const t = pop(f, at, 12);
          return <div key={w} style={{position: 'absolute', left: 0, right: 0, top: 250 + i * 130, textAlign: 'center', opacity: t, transform: `scale(${0.8 + 0.2 * t})`, fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, textShadow: '0 0 40px rgba(180,120,255,0.6)'}}>{w}</div>; })}
        <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: F.body, fontSize: 22, color: T.dim, opacity: ramp(f, P(L, 'e13', 0.85), P(L, 'e13', 0.95))}}>…not the policy details (exclusions, limits, deductibles apply)</div>
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- THIN: the insurance itself barely profits (Finn hosts)
export const Thin: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const y23 = io(f, A(L, 'e15', -4), A(L, 'e16', -4));
  const q = ramp(f, A(L, 'e16', -4), A(L, 'e16', 8));
  const wait = ramp(f, A(L, 'e17', -4), A(L, 'e17', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,100" seed="th" />
      <Cam d={d} ks={[[0, 1.0, 0, 0], [d, 1.06, -40, 0]]}>
        <div style={{position: 'absolute', inset: 0, opacity: io(f, 0, A(L, 'e15', -4))}}>
          <BigStat x={820} y={260} at={A(L, 'e14', 6)} kicker="profit from insurance itself" text="$3–4 of $100" sub="doesn't sound like a money machine…" color={T.green} size={100} w={1000} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: y23}}>
          <BigStat x={820} y={230} at={A(L, 'e15', 4)} kicker="US P&C combined ratio · 2023" value={101.6} fmt={(v) => `${v.toFixed(1)}%`} sub="paid out more than it collected in premiums" color={T.red} size={120} w={1000} />
          <Stamp x={1320} y={720} at={P(L, 'e15', 0.6)} text="UNDERWRITING LOSS" color={T.red} size={50} />
          <Src text="AM Best / Verisk-APCIA (2023 combined ratio ≈ 101.6)" />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: q * (1 - wait)}}>
          <Statement text="So how do insurers get rich?" at={A(L, 'e16', 0)} x={1250} y={360} size={84} hi={['rich?']} w={1000} />
        </div>
        {wait > 0 && <div style={{position: 'absolute', inset: 0, opacity: wait}}>
          <Svg>
            <g transform="translate(1260,520)">
              <path d="M -130 -230 L 130 -230 L 130 -210 Q 130 -60 10 0 Q 130 60 130 210 L 130 230 L -130 230 L -130 210 Q -130 60 -10 0 Q -130 -60 -130 -210 Z" fill="rgba(160,210,255,0.08)" stroke="#cfd8e6" strokeWidth={8} />
              <CoinPile x={0} y={210} p={ramp(f, A(L, 'e17', 0), d)} w={160} r={18} />
              {Array.from({length: 4}).map((_, i) => { const u = ((f / 14 + i / 4) % 1); return <Coin key={i} x={0} y={-60 + u * 240} r={14} spin={0.8} />; })}
            </g>
          </Svg>
          <Statement text="What happens to your money while it waits." at={A(L, 'e17', 4)} x={1260} y={850} size={50} hi={['waits.']} w={1100} />
        </div>}
      </Cam>
      <FinnSuit x={400} y={1030} s={0.76} pose={q > 0.5 ? 'cup' : y23 > 0.5 ? 'cross' : 'tap'} brow={q > 0.5 ? 'raise' : 'flat'} mouth={y23 > 0.5 ? 'o' : 'frown'} look={0.3} />
    </AbsoluteFill>
  );
};

export const SCENES2: Record<string, React.FC<SP>> = {village: Village, large: Large, actuary: Actuary, data: Data, dollar: Dollar, split: Split, handle: Handle, ads: Ads, thin: Thin};
