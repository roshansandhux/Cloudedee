// doc04 cold open + chapter 1 (the business of selling protection) + start of chapter 2 (river merchants, Babylon, Genoa).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Motes} from '../../doc/lib';
import {Cam, Appear, DarkBg, SepiaBg, Chip, Stamp, BigStat, Statement, HBar} from '../../doc/kit';
import {FlatMap, LonLat} from '../../doc/Globe';
import {FinnSuit} from '../../doc/FinnSuit';
import {Svg, House, Car, Boat, Ship, Water, Coin, CoinRain, CoinPile, Shield, Policy, SkyGround, Skyline, Dot, LineChart, Die, Plane, Rain, WordmarkFE, Num, pop, INK} from '../../doc/ins';
import {SP, A, B, P, Big, Lower, Src, io, NoChip, Card} from './common';

// ---------------------------------------------------------------- COLD 1: they pay you every month
export const Cold1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const step = Math.max(8, (B(L, 'k01') - A(L, 'k01', 10)) / 12);
  const m = clamp01((f - A(L, 'k01', 10)) / (step * 12)) * 12;
  return (
    <AbsoluteFill>
      <Cam d={d} z={[1.08, 1.0]} y={[20, 0]}>
        <SkyGround top="#0b1630" bot="#24365a" ground="#16233a" hills="#1b2a45" gy={860} sun={[1560, 200, 46]} sunC="#f3efe0">
          <Skyline y={860} c="#121d33" lights={0.35} seed="c1" h={0.7} o={0.8} />
          <House x={960} y={900} s={1.25} lit={0.9} c="#d9c8aa" roof="#8f4a42" />
        </SkyGround>
      </Cam>
      {/* monthly calendar */}
      <div style={{position: 'absolute', left: 140, top: 170, width: 420, opacity: io(f, A(L, 'k01', 4), B(L, 'k02', 20)), transform: `translateY(${(1 - pop(f, A(L, 'k01', 4))) * 30}px)`}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 20, letterSpacing: 6, color: T.gold, marginBottom: 12}}>EVERY MONTH</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10}}>
          {months.map((mm, i) => { const on = m > i; const k = clamp01(m - i);
            return <div key={mm} style={{padding: '12px 0', textAlign: 'center', borderRadius: 10, fontFamily: F.head, fontWeight: 900, fontSize: 22, color: on ? '#05080f' : T.muted,
              background: on ? T.gold : 'rgba(8,14,26,0.75)', border: `1.5px solid ${on ? T.gold : 'rgba(255,255,255,0.15)'}`, transform: `scale(${1 + 0.12 * Math.sin(Math.PI * k)})`}}>{mm}</div>; })}
        </div>
      </div>
      <Svg>
        {months.map((_, i) => { const t0 = A(L, 'k01', 10) + i * step; const u = clamp01((f - t0) / 18); if (f < t0 || u >= 1) return null;
          return <Coin key={i} x={350 + 0} y={450 + u * 300} r={26} spin={Math.abs(Math.cos(f / 4))} o={1 - u * 0.3} />; })}
        <CoinPile x={350} y={790} p={m / 12 * 0.35} w={180} r={20} />
      </Svg>
      <Appear at={P(L, 'k01', 0.55)} out={A(L, 'k02', -4)}><Chip x={1440} y={260} center text="for something they hope they never need" color={T.cyan} size={24} /></Appear>
      <NoChip x={1220} y={250} text="A PHONE" at={P(L, 'k02', 0.18)} strike={P(L, 'k02', 0.3)} />
      <NoChip x={1520} y={360} text="A CAR" at={P(L, 'k02', 0.42)} strike={P(L, 'k02', 0.56)} />
      <NoChip x={1300} y={470} text="A HOUSE" at={P(L, 'k02', 0.66)} strike={P(L, 'k02', 0.84)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 2: you sell a promise
export const Cold2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const v = [
    {at: P(L, 'k04', 0.12), x: 480, label: 'HOUSE FIRE', c: T.red},
    {at: P(L, 'k04', 0.32), x: 960, label: 'CAR CRASH', c: T.gold},
    {at: P(L, 'k04', 0.55), x: 1440, label: 'FAMILY', c: T.teal},
  ];
  const help = P(L, 'k04', 0.82);
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,110" grid={false} seed="c2" />
      <Cam d={d} z={[1.04, 1.0]}>
        <div style={{position: 'absolute', inset: 0, opacity: io(f, 4, A(L, 'k04', -8))}}>
          <Policy x={700} y={250 - (1 - pop(f, 4, 18)) * 60} w={520} rot={-3} title="THE PROMISE" lines={['We will be there.', 'If the worst happens,', 'you won\u2019t face it alone.']} fine={4} />
        </div>
        <Statement text="You sell them a promise." at={A(L, 'k03', 2)} out={A(L, 'k04', -8)} y={110} size={80} hi={['promise.']} />
        <Svg>
          {v.map((q, i) => { const t = pop(f, q.at, 16); if (t <= 0) return null; const sh = clamp01((f - help) / 16);
            return (
              <g key={i} opacity={t} transform={`translate(0,${(1 - t) * 40})`}>
                <circle cx={q.x} cy={560} r={190} fill={q.c} opacity={0.1} />
                {i === 0 && <House x={q.x} y={680} s={0.8} fire={1 - sh * 0.8} seed={3} />}
                {i === 1 && <Car x={q.x} y={660} s={0.9} c="#c84a3c" dent={1} />}
                {i === 2 && <g>{[-70, 0, 70].map((dx, k) => <Dot key={k} x={q.x + dx} y={650 - (k === 1 ? 0 : 10)} r={k === 1 ? 30 : 38} c={['#f2b84b', '#6fd6ff', '#45d98a'][k]} />)}</g>}
                <Shield x={q.x} y={540} s={1.45 * sh + 0.001} c={T.teal} o={sh * 0.55} check={sh} />
              </g>
            ); })}
        </Svg>
        {v.map((q, i) => <Appear key={i} at={q.at + 4}><Chip x={q.x} y={790} center text={q.label} color={q.c} size={26} /></Appear>)}
      </Cam>
      <Big at={help} y={880} text="“We'll be there to help.”" color={T.teal} size={56} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 3: millions pay, few claim, you invest
export const Cold3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const grow = ramp(f, A(L, 'k05', 0), B(L, 'k05', 0));
  const claim = ramp(f, A(L, 'k06', 0), P(L, 'k06', 0.4));
  const inv = ramp(f, P(L, 'k06', 0.5), B(L, 'k06', 10));
  const n = Math.round(30 + 290 * grow);
  return (
    <AbsoluteFill>
      <DarkBg tint="20,60,120" seed="c3" />
      <Cam d={d} ks={[[0, 1.1, 0, 30], [A(L, 'k06'), 1.0, 0, 0], [d, 1.04, -60, 0]]}>
        <Svg>
          {Array.from({length: n}).map((_, i) => { const c = i % 20, r = Math.floor(i / 20); const x = 330 + c * 44 + (r % 2) * 22; const y = 330 + r * 42;
            const hit = random('cl' + i) < 0.025; const col = hit && claim > 0 ? T.red : '#cfd8e6';
            return <Dot key={i} x={x} y={y} r={13} c={col} o={hit ? 1 : 1 - claim * 0.55} />; })}
          {inv > 0 && <g opacity={inv}>
            <rect x={1240} y={330} width={520} height={360} rx={20} fill="rgba(8,14,26,0.85)" stroke="rgba(242,184,75,0.4)" strokeWidth={2} />
            <LineChart x={1290} y={380} w={420} h={260} p={inv} pts={[[0, 0.1], [0.2, 0.22], [0.4, 0.2], [0.6, 0.42], [0.8, 0.55], [1, 0.82]]} color={T.green} />
          </g>}
        </Svg>
        <div style={{position: 'absolute', left: 330, top: 220, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text, opacity: ramp(f, 6, 20)}}>
          {Math.round(1000 + 999000 * Math.pow(grow, 2)).toLocaleString('en-US')} <span style={{fontSize: 28, letterSpacing: 5, color: T.gold}}>CUSTOMERS</span>
        </div>
        <Appear at={P(L, 'k06', 0.08)} out={P(L, 'k06', 0.5)}><Chip x={770} y={890} center text="most won't make a major claim this year" color={T.red} size={26} /></Appear>
        <Appear at={P(L, 'k06', 0.55)}><Chip x={1500} y={740} center text="invest the money meanwhile" color={T.green} size={24} /></Appear>
      </Cam>
      <Svg><CoinRain a={A(L, 'k05', 10)} b={B(L, 'k05')} from={[770, 260, 800]} to={[1500, 760]} n={24} r={16} seed="c3r" /></Svg>
      <Src at={P(L, 'k06', 0.3)} text="Illustration · not real data" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 4: the business of insurance + the questions
export const Cold4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const q2 = A(L, 'k09', -4);
  const roll = ramp(f, A(L, 'k08', 0), B(L, 'k08', 0));
  const toCoin = ramp(f, P(L, 'k09', 0.4), P(L, 'k09', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="110,70,20" seed="c4" glow={[960, 520]} />
      <Cam d={d} z={[1.0, 1.08]}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', opacity: io(f, A(L, 'k07', 0), A(L, 'k08', -6))}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 12, color: T.gold, opacity: ramp(f, A(L, 'k07'), A(L, 'k07', 14))}}>THIS IS THE BUSINESS OF</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 190, color: T.text, letterSpacing: 4, lineHeight: 1.1, transform: `scale(${0.9 + 0.1 * pop(f, A(L, 'k07', 8), 16)})`, textShadow: '0 0 70px rgba(242,184,75,0.45)'}}>INSURANCE</div>
        </div>
        <Svg o={io(f, A(L, 'k08', -4), d - 8)}>
          <Die x={960 - toCoin * 0} y={480} s={1.6 * (1 - toCoin) + 0.001} n={1 + (Math.floor(f / 5) % 6)} rot={roll * 720} o={1 - toCoin} />
          <Coin x={960} y={480} r={140 * toCoin + 0.001} spin={Math.abs(Math.cos(f / 8)) * 0.6 + 0.4} o={toCoin} />
        </Svg>
        <Statement text="How do you price something that hasn't happened yet?" at={A(L, 'k08', 4)} out={q2} y={720} size={58} hi={['hasn\u2019t', 'happened']} />
        <Statement text="uncertainty → a trillion-dollar industry" at={P(L, 'k09', 0.3)} y={720} size={62} hi={['uncertainty', 'trillion-dollar']} />
      </Cam>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- WORLD: $7 trillion in premiums
const HUBS: {p: LonLat; v: number}[] = [
  {p: [-95, 38], v: 1}, {p: [105, 34], v: 0.45}, {p: [-2, 52], v: 0.35}, {p: [10, 50], v: 0.3}, {p: [139, 36], v: 0.3}, {p: [2, 47], v: 0.28},
  {p: [127, 37], v: 0.22}, {p: [12, 43], v: 0.2}, {p: [-106, 56], v: 0.2}, {p: [78, 22], v: 0.15}, {p: [134, -25], v: 0.13}, {p: [-50, -12], v: 0.12},
  {p: [8, 47], v: 0.12}, {p: [5, 52], v: 0.1}, {p: [22, -30], v: 0.08}, {p: [-102, 23], v: 0.08},
];
export const World: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const mapO = io(f, 0, A(L, 'a02', -6));
  const types = ['CAR', 'HEALTH', 'LIFE', 'HOME', 'TRAVEL', 'SATELLITES', 'CONCERTS', "A SINGER'S VOICE"];
  return (
    <AbsoluteFill>
      <DarkBg tint="20,50,100" grid={false} seed="w" />
      <div style={{position: 'absolute', inset: 0, opacity: mapO}}>
        <Cam d={d} z={[1.0, 1.1]}>
          <FlatMap scale={330} ty={600} lights={0.5}>
            {(proj) => HUBS.map((h, i) => { const xy = proj(h.p); const t = ramp(f, 10 + i * 6, 40 + i * 6, easeOut); const pulse = 1 + 0.15 * Math.sin(f / 8 + i);
              return <g key={i}><circle cx={xy[0]} cy={xy[1]} r={(16 + 70 * h.v) * t * pulse} fill={T.gold} opacity={0.18} /><circle cx={xy[0]} cy={xy[1]} r={(5 + 14 * h.v) * t} fill={T.gold} /></g>; })}
          </FlatMap>
        </Cam>
        <BigStat x={960} y={110} at={A(L, 'a01', 10)} align="center" kicker="Insurance premiums paid worldwide · 2024" value={7.8} fmt={(v) => `$${v.toFixed(1)} TRILLION`} size={120} color={T.gold} w={1400} />
        <Src at={A(L, 'a01', 30)} text="Swiss Re Institute, sigma 2/2025 (≈ $7.8T in 2024)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: io(f, A(L, 'a02', -4), A(L, 'a03', -4))}}>
        <div style={{position: 'absolute', left: 300, top: 170, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.gold}}>BIGGER THAN ALMOST ANY ECONOMY · $ TRILLION (2024)</div>
        <HBar x={300} y={250} w={1100} frac={29.2 / 30} at={A(L, 'a02', 0)} label="United States (GDP)" value="$29.2T" color={T.muted} />
        <HBar x={300} y={360} w={1100} frac={18.7 / 30} at={A(L, 'a02', 6)} label="China (GDP)" value="$18.7T" color={T.muted} />
        <HBar x={300} y={470} w={1100} frac={7.8 / 30} at={A(L, 'a02', 12)} label="Global insurance premiums" value="$7.8T" color={T.gold} h={60} />
        <HBar x={300} y={600} w={1100} frac={4.7 / 30} at={A(L, 'a02', 18)} label="Germany (GDP)" value="$4.7T" color={T.muted} />
        <HBar x={300} y={710} w={1100} frac={4.0 / 30} at={A(L, 'a02', 24)} label="Japan (GDP)" value="$4.0T" color={T.muted} />
        <Src at={A(L, 'a02', 10)} text="IMF World Economic Outlook (GDP 2024); Swiss Re sigma 2/2025" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: io(f, A(L, 'a03', -2), d - 10)}}>
        {types.map((t, i) => { const at = P(L, 'a03', i / types.length * 0.92); const r = pop(f, at, 14); const col = i < 5 ? T.cyan : T.gold;
          const x = 300 + (i % 4) * 440; const y = 330 + Math.floor(i / 4) * 230;
          return r > 0 ? <div key={t} style={{position: 'absolute', left: x - 190, top: y, width: 380, textAlign: 'center', padding: '34px 0', borderRadius: 22, opacity: r, transform: `scale(${0.7 + 0.3 * easeOutBack(r)})`,
            background: 'rgba(8,14,26,0.85)', border: `2px solid ${col}66`, fontFamily: F.head, fontWeight: 900, fontSize: t.length > 12 ? 30 : 40, color: T.text, boxShadow: `0 0 30px ${col}22`}}>
            <div style={{fontSize: 18, letterSpacing: 6, color: col, marginBottom: 8}}>INSURANCE FOR</div>{t}</div> : null; })}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- PROMISE: invisible product, lifesaver or fear business? (Finn hosts)
export const PromiseScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const inv = io(f, 0, A(L, 'a05', -6));
  const split = io(f, A(L, 'a05', -4), A(L, 'a06', -6));
  const q = io(f, A(L, 'a06', -4), A(L, 'a07', -4));
  const both = ramp(f, A(L, 'a07', 0), A(L, 'a07', 20));
  const fl = (Math.sin(f / 7) + 1) / 2;
  return (
    <AbsoluteFill>
      <DarkBg tint="30,70,110" seed="pr" />
      <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'a06'), 1.03, 20, 0], [d, 1.06, -20, 0]]}>
        {/* invisible product: dashed box with nothing inside */}
        <div style={{position: 'absolute', left: 980, top: 250, width: 560, height: 420, opacity: inv, border: '4px dashed rgba(238,242,247,0.5)', borderRadius: 30,
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${40 + fl * 30}px rgba(111,214,255,0.15) inset`}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: 'rgba(238,242,247,0.25)', letterSpacing: 6}}>(invisible)</div>
        </div>
        <NoChip x={1080} y={760} text="HOLD IT" at={P(L, 'a04', 0.35)} strike={P(L, 'a04', 0.45)} out={A(L, 'a05', -6)} size={32} />
        <NoChip x={1440} y={760} text="USE IT" at={P(L, 'a04', 0.52)} strike={P(L, 'a04', 0.62)} out={A(L, 'a05', -6)} size={32} />
        {/* bad week vs ruined life */}
        <div style={{position: 'absolute', inset: 0, opacity: split}}>
          <Card x={880} y={260} w={400} at={P(L, 'a05', 0.5)} kicker="With insurance" title="A bad week" color={T.teal} />
          <Card x={1320} y={260} w={420} at={P(L, 'a05', 0.75)} kicker="Without" title="A ruined life" color={T.red} />
          <Svg><House x={1080} y={760} s={0.75} burnt={0.9} c="#d9c8aa" /><Shield x={1080} y={560} s={0.6} c={T.teal} check={1} o={0.9} /><House x={1530} y={760} s={0.75} burnt={1} fire={0.5} seed={4} c="#d9c8aa" /></Svg>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: q}}>
          <Card x={860} y={300} w={420} at={A(L, 'a06', 4)} kicker="A" title="Lifesaver?" color={T.teal} />
          <div style={{position: 'absolute', left: 1300, top: 360, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.muted, opacity: ramp(f, A(L, 'a06', 14), A(L, 'a06', 26))}}>or</div>
          <Card x={1390} y={300} w={440} at={P(L, 'a06', 0.5)} kicker="B" title="Profits from fear?" color={T.red} />
        </div>
        {both > 0 && <div style={{position: 'absolute', left: 860, width: 980, top: 300, textAlign: 'center', opacity: both, transform: `scale(${0.85 + 0.15 * easeOutBack(both)})`}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.gold}}>THE HONEST ANSWER</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.text, textShadow: '0 0 60px rgba(242,184,75,0.5)'}}>BOTH.</div>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: '#c6d0de', opacity: ramp(f, P(L, 'a07', 0.55), P(L, 'a07', 0.7))}}>…and knowing how it works can save you money.</div>
        </div>}
      </Cam>
      <FinnSuit x={430} y={1030} s={0.78} pose={both > 0 ? 'tap' : q > 0.5 ? 'cup' : 'cross'} brow={q > 0.5 ? 'raise' : 'flat'} mouth={both > 0 ? 'o' : 'frown'} look={0.3} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RIVER: Chinese merchants spread cargo across boats
export const River: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const spread = ramp(f, P(L, 'b03', 0.45), B(L, 'b03', -10), easeOut);
  const sink = ramp(f, A(L, 'b04', 0), P(L, 'b04', 0.6));
  const cols = ['#c9a66b', '#b4553f', '#6f8f5a', '#5a7aa8'];
  const boats = [0, 1, 2, 3];
  const cargoFor = (b: number) => spread < 0.5 ? [cols[b], cols[b], cols[b]] : [cols[b], cols[(b + 1) % 4], cols[(b + 2) % 4]];
  return (
    <AbsoluteFill>
      <SkyGround top="#c98a5a" bot="#f0c890" ground="#3d6b5a" hills="#5a7a5a" gy={600} sun={[1500, 260, 60]} sunC="#fff0c8" />
      <Cam d={d} z={[1.06, 1.0]} y={[-20, 0]}>
        <Svg>
          <path d="M -20 600 Q 200 560 420 600 L 380 620 Q 160 600 -20 640 Z" fill="#2c4a3a" />
          <Water y={640} c="#3f7a8a" c2="#1d3f52" amp={12} speed={1.6} />
          {[[300, 700], [700, 760], [1150, 690], [1600, 740]].map(([x, y], i) => <g key={'rk' + i}><ellipse cx={x} cy={y + 30} rx={46} ry={20} fill="#3a3a40" /><path d={`M ${x - 60} ${y + 30} q 30 -16 60 0 t 60 0`} stroke="rgba(255,255,255,0.6)" strokeWidth={4} fill="none" /></g>)}
          {boats.map((b) => <Boat key={b} x={260 + b * 460} y={800 + (b % 2) * 50} s={0.9} cargo={cargoFor(b)} rock={1} sink={b === 2 ? sink : 0} c={['#8a5a34', '#7a4e2e', '#946238', '#6e4628'][b]} />)}
        </Svg>
      </Cam>
      <Big at={A(L, 'b01', 6)} out={A(L, 'b02', -6)} y={180} text="Older than coins" sub="the idea of insurance" color={T.gold} size={110} />
      <Lower at={A(L, 'b02', 10)} out={B(L, 'b02', 0)} kicker="Ancient China" text="Rapids could sink a boat — and everything on it" color={T.gold} y={140} />
      <Appear at={P(L, 'b03', 0.5)} out={A(L, 'b04', -6)}><Chip x={960} y={140} center text="spread everyone's cargo across many boats" color={T.teal} size={30} /></Appear>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: io(f, P(L, 'b04', 0.4), d - 8)}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text, textShadow: '0 3px 18px rgba(0,0,0,0.7)'}}>Nobody lost everything.</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.gold, textShadow: '0 3px 18px rgba(0,0,0,0.7)', opacity: ramp(f, P(L, 'b04', 0.7), P(L, 'b04', 0.8))}}>Everybody lost a little.</div>
      </div>
      <Src text="historians' accounts of early Chinese river trade (traditional example)" at={A(L, 'b02', 20)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- BABYLON: Code of Hammurabi
export const Babylon: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const glyph = (seed: string, n: number) => (
    <svg width={480} height={34}>{Array.from({length: n}).map((_, i) => { const r = random(seed + i); const x = i * 30 + 6;
      return r < 0.4 ? <path key={i} d={`M ${x} 4 L ${x + 16} 4 L ${x + 8} 30 Z`} fill="rgba(30,24,18,0.55)" /> : r < 0.75 ? <path key={i} d={`M ${x} 17 L ${x + 22} 9 L ${x + 22} 25 Z`} fill="rgba(30,24,18,0.55)" /> : <g key={i}><path d={`M ${x} 4 L ${x + 10} 4 L ${x + 5} 18 Z`} fill="rgba(30,24,18,0.55)" /><path d={`M ${x + 8} 16 L ${x + 18} 16 L ${x + 13} 30 Z`} fill="rgba(30,24,18,0.55)" /></g>; })}</svg>
  );
  const loan = A(L, 'b06', 0);
  return (
    <AbsoluteFill>
      <SepiaBg seed="bab" />
      <Cam d={d} z={[1.0, 1.08]} origin="40% 50%">
        <div style={{position: 'absolute', left: 260, top: 160, width: 560, height: 760, borderRadius: '46% 46% 18px 18px / 22% 22% 18px 18px', background: 'linear-gradient(160deg,#8d8070,#5d5246)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.5), inset 0 0 40px rgba(0,0,0,0.4)', border: `6px solid ${INK}`, overflow: 'hidden', opacity: ramp(f, 0, 16)}}>
          {Array.from({length: 13}).map((_, i) => <div key={i} style={{margin: '18px 40px 0', opacity: ramp(f, 6 + i * 3, 16 + i * 3)}}>{glyph('g' + i, 16)}</div>)}
        </div>
        <Lower at={A(L, 'b05', 10)} kicker="c. 1754 BC · Babylon" text="The Code of Hammurabi" color={T.gold} x={900} y={240} />
      </Cam>
      <div style={{position: 'absolute', left: 940, top: 430, width: 820, opacity: io(f, loan, d - 8)}}>
        <Card x={0} y={0} w={760} at={loan + 4} kicker="Rule for traders" color={T.gold}>
          <div style={{fontFamily: F.body, fontSize: 30, color: '#d6dde8', lineHeight: 1.45}}>Borrow money for a journey.<br />Robbed on the way? <b style={{color: T.text}}>The loan can be forgiven.</b></div>
        </Card>
      </div>
      <Stamp x={1330} y={790} at={P(L, 'b06', 0.5)} text="LOAN FORGIVEN" color={T.green} rot={-6} size={56} />
      <Appear at={P(L, 'b06', 0.8)}><Chip x={1330} y={900} center text="the lender carried the risk — and charged extra" color={T.gold} size={24} /></Appear>
      <Src at={A(L, 'b05', 20)} text="Code of Hammurabi, laws on merchant loans (c. 1754 BC)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GENOA: shared losses at sea → first stand-alone contract
export const Genoa: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const storm = io(f, 0, A(L, 'b08', -6));
  const throwP = ramp(f, P(L, 'b07', 0.3), P(L, 'b07', 0.7));
  const share = ramp(f, P(L, 'b07', 0.75), B(L, 'b07', 0));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: storm}}>
        <SkyGround top="#1a2230" bot="#3a4658" ground="#1d3040" hills="#1d3040" gy={1080} />
        <Cam d={d} z={[1.04, 1.0]}>
          <Svg>
            <Water y={720} c="#2a4a60" c2="#0e2230" amp={26} speed={2.2} />
            <Ship x={900} y={760} s={0.95} rock={1} dark={0.3} />
            {[0, 1, 2].map((i) => { const t = clamp01(throwP * 3 - i); if (t <= 0) return null; const x = 1050 + t * (180 + i * 60); const y = 640 - Math.sin(t * Math.PI) * 160 + t * 120;
              return <rect key={i} x={x} y={y} width={60} height={50} rx={4} fill={['#c9a66b', '#b4553f', '#6f8f5a'][i]} stroke={INK} strokeWidth={5} transform={`rotate(${t * 120},${x + 30},${y + 25})`} />; })}
            <Rain n={120} o={0.8} slant={0.4} speed={1.4} />
          </Svg>
        </Cam>
        <Lower at={A(L, 'b07', 8)} kicker="Ancient Greece & Rome" text="Cargo thrown overboard to save the ship…" color={T.cyan} y={140} />
        <div style={{position: 'absolute', left: 1180, top: 300, opacity: share}}>
          {['OWNER A', 'OWNER B', 'OWNER C'].map((o, i) => <div key={o} style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: T.text, margin: '10px 0', padding: '10px 22px', borderRadius: 12, background: 'rgba(8,14,26,0.8)', border: '1.5px solid rgba(242,184,75,0.5)',
            transform: `translateX(${(1 - clamp01(share * 3 - i)) * 40}px)`, opacity: clamp01(share * 3 - i)}}>{o} <span style={{color: T.gold}}>pays a share</span></div>)}
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'b08', -6), A(L, 'b08', 8))}}>
        <SepiaBg seed="gen" />
        <Cam d={d} z={[1.0, 1.05]}>
          <div style={{position: 'absolute', left: 260, top: 150, width: 640, padding: '50px 56px', background: 'linear-gradient(170deg,#efe0bc,#d8c08c)', borderRadius: 8, transform: 'rotate(-2deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.45)', color: '#3a2a18'}}>
            <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 40, marginBottom: 18}}>Genova, 1347</div>
            {Array.from({length: 9}).map((_, i) => <div key={i} style={{height: 8, borderRadius: 4, margin: '16px 0', background: 'rgba(58,42,24,0.4)', width: `${68 + 30 * random('gn' + i)}%`, opacity: ramp(f, A(L, 'b08', 4 + i * 4), A(L, 'b08', 12 + i * 4))}} />)}
            <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 30, marginTop: 24, opacity: ramp(f, P(L, 'b08', 0.4), P(L, 'b08', 0.5))}}>— the insurer, for a fee</div>
          </div>
        </Cam>
        <BigStat x={1000} y={300} at={A(L, 'b08', 14)} kicker="Oldest known stand-alone contract" text="1347" sub="Genoa: paying someone else just to carry your risk" color={T.gold} size={150} w={820} />
      </div>
      <Src at={A(L, 'b08', 30)} text="Genoa contract of 1347 (earliest known stand-alone insurance contract)" />
    </AbsoluteFill>
  );
};

export const SCENES0: Record<string, React.FC<SP>> = {cold1: Cold1, cold2: Cold2, cold3: Cold3, cold4: Cold4, world: World, promise: PromiseScene, river: River, babylon: Babylon, genoa: Genoa};
