// doc04 chapter 10 (how insurers make or lose billions) + chapter 11 (could civilization survive without insurance?) + outro.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Cam, Appear, DarkBg, Chip, Stamp, BigStat, Statement, HBar} from '../../doc/kit';
import {FlatMap} from '../../doc/Globe';
import {FinnSuit} from '../../doc/FinnSuit';
import {Svg, House, Car, Boat, Ship, Plane, Water, Coin, CoinPile, Shield, Umbrella, Policy, SkyGround, Skyline, Dot, LineChart, Flames, WordmarkFE, pop, INK} from '../../doc/ins';
import {SP, A, B, P, Big, Lower, Src, io, NoChip, Card} from './common';

const Engine: React.FC<{x: number; y: number; label: string; sub: string; c: string; on: number}> = ({x, y, label, sub, c, on}) => {
  const f = useCurrentFrame(); const rot = f * 6 * on;
  return (
    <div style={{position: 'absolute', left: x - 260, top: y - 260, width: 520, textAlign: 'center'}}>
      <svg width={520} height={340} style={{overflow: 'visible'}}>
        <g transform={`translate(260,170) rotate(${rot})`}>
          {Array.from({length: 10}).map((_, i) => <rect key={i} x={-22} y={-150} width={44} height={50} rx={6} fill={c} opacity={0.35 + 0.65 * on} transform={`rotate(${i * 36})`} />)}
          <circle r={110} fill="#1a2232" stroke={c} strokeWidth={14} opacity={0.5 + 0.5 * on} /><circle r={30} fill={c} />
        </g>
      </svg>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text, marginTop: 10}}>{label}</div>
      <div style={{fontFamily: F.body, fontSize: 26, color: T.muted, marginTop: 6}}>{sub}</div>
    </div>
  );
};

// ---------------------------------------------------------------- TWIN: two engines
export const Twin: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const e1 = ramp(f, A(L, 'j02', 0), A(L, 'j02', 20));
  const e2 = ramp(f, A(L, 'j03', 0), A(L, 'j03', 20));
  const yr = ramp(f, A(L, 'j04', -4), A(L, 'j04', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,100" seed="tw" />
      <Cam d={d} ks={[[0, 1.05, 0, 0], [A(L, 'j04'), 1.0, 0, -40], [d, 1.0, 0, -40]]}>
        <Statement text="Two engines for making money" at={A(L, 'j01', 4)} y={122} size={58} hi={['engines']} />
        <Engine x={560} y={480} label="1 · Underwriting" sub="premiums > claims + costs" c={T.gold} on={e1} />
        <Engine x={1360} y={480} label="2 · Investing" sub="earning on the float" c={T.green} on={e2} />
      </Cam>
      {yr > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 780, opacity: yr, display: 'flex', justifyContent: 'center', gap: 80}}>
        <div style={{textAlign: 'center'}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 20, letterSpacing: 5, color: T.gold}}>2024 UNDERWRITING GAIN</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text}}>≈ $23B</div><div style={{fontFamily: F.body, fontSize: 22, color: T.muted}}>first in four years</div></div>
        <div style={{textAlign: 'center', opacity: ramp(f, A(L, 'j05', 0), A(L, 'j05', 12))}}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 20, letterSpacing: 5, color: T.green}}>2024 NET INCOME</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text}}>≈ $169B</div><div style={{fontFamily: F.body, fontSize: 22, color: T.muted, opacity: ramp(f, P(L, 'j05', 0.6), P(L, 'j05', 0.7))}}>a big part: one company selling stocks</div></div>
      </div>}
      <Src at={A(L, 'j04', 10)} text="AM Best / Verisk-APCIA, US P&C results 2024" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CYCLE: soft and hard markets
const WAVE: [number, number][] = Array.from({length: 41}).map((_, i) => [i / 40, 0.5 + 0.38 * Math.sin(i / 40 * Math.PI * 4 - 0.6)] as [number, number]);
export const Cycle: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const p = ramp(f, A(L, 'j07', 0), B(L, 'j08', -10));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,90" seed="cy" />
      <Statement text="The business moves in cycles." at={A(L, 'j06', 0)} y={110} size={64} hi={['cycles.']} />
      <Svg>
        <rect x={180} y={260} width={1560} height={560} rx={24} fill="rgba(8,14,26,0.85)" stroke="rgba(111,214,255,0.3)" strokeWidth={2} />
        <LineChart x={240} y={310} w={1440} h={440} p={p} pts={WAVE} color={T.gold} fill={false} />
        <text x={210} y={300} fill={T.muted} fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={4}>PRICES</text>
      </Svg>
      {[{u: 0.12, t: 'SOFT MARKET', s: 'new money · fierce competition · prices fall', c: T.cyan, at: A(L, 'j07', 10)}, {u: 0.37, t: 'HARD MARKET', s: 'disaster · losses · failures · prices rise', c: T.red, at: A(L, 'j08', 10)}].map((m) => (
        <Appear key={m.t} at={m.at}><div style={{position: 'absolute', left: 240 + m.u * 1440 - 220, top: m.t === 'SOFT MARKET' ? 640 : 330, width: 440, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: m.c}}>{m.t}</div><div style={{fontFamily: F.body, fontSize: 22, color: T.text, marginTop: 6}}>{m.s}</div></div></Appear>))}
      <Appear at={P(L, 'j08', 0.7)}><Chip x={1300} y={900} center text="…and the cycle starts again" color={T.gold} size={28} /></Appear>
      <Src text="Insurance underwriting cycle · illustrative shape" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- AIG: 2008
export const AIG: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const crash = ramp(f, P(L, 'j11', 0.55), B(L, 'j11', 0));
  const rescue = io(f, A(L, 'j12', -4), A(L, 'j13', -4));
  const back = ramp(f, A(L, 'j13', -4), A(L, 'j13', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="80,30,30" seed="aig" />
      <div style={{position: 'absolute', inset: 0, opacity: io(f, 0, A(L, 'j12', -4))}}>
        <Statement text="Nothing to do with storms." at={P(L, 'j09', 0.5)} out={A(L, 'j10', -4)} y={420} size={86} hi={['storms.']} hiColor={T.red} />
        <div style={{opacity: ramp(f, A(L, 'j10', -4), A(L, 'j10', 8))}}>
          <Svg><Skyline y={1000} c="#1a1e2a" lights={0.55 * (1 - crash)} seed="wall" h={1.4} /></Svg>
          <Lower at={A(L, 'j10', 4)} kicker="2008" text="AIG — one of the world's biggest insurers" color={T.red} x={140} y={140} />
          <Svg o={ramp(f, A(L, 'j11', 0), A(L, 'j11', 12))}>
            <rect x={1080} y={240} width={680} height={440} rx={22} fill="rgba(8,14,26,0.9)" stroke="rgba(255,93,93,0.4)" strokeWidth={2} />
            <LineChart x={1130} y={290} w={580} h={340} p={ramp(f, A(L, 'j11', 4), B(L, 'j11', -4))} pts={[[0, 0.75], [0.3, 0.85], [0.5, 0.9], [0.6, 0.7], [0.7, 0.4], [0.85, 0.15], [1, 0.05]]} color={T.red} />
            <text x={1130} y={280} fill={T.muted} fontFamily={F.head} fontWeight={800} fontSize={18} letterSpacing={4}>US HOME PRICES → MORTGAGE INVESTMENTS</text>
          </Svg>
          <Appear at={P(L, 'j11', 0.25)}><Chip x={600} y={300} center text="insurance on complicated mortgage investments" color={T.gold} size={24} /></Appear>
          <Stamp x={600} y={460} at={P(L, 'j11', 0.8)} text="OWED FAR MORE THAN IT COULD PAY" color={T.red} size={38} rot={-4} />
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: rescue}}>
        <BigStat x={960} y={260} at={P(L, 'j12', 0.4)} align="center" kicker="US government rescue · up to about" value={182} fmt={(v) => `$${Math.round(v)} BILLION`} sub="its collapse could have brought down banks around the world" color={T.gold} size={130} w={1500} />
        <Src text="US Treasury, AIG program wind-down (commitments up to ≈ $182B)" />
      </div>
      {back > 0 && <div style={{position: 'absolute', inset: 0, opacity: back}}>
        <Stamp x={960} y={300} at={A(L, 'j13', 4)} text="PAID BACK — WITH A PROFIT" color={T.green} size={64} rot={-3} />
        <Statement text="An insurer that forgets its promises can shake the entire financial system." at={P(L, 'j13', 0.45)} y={520} size={58} hi={['promises']} w={1400} />
        <Src text="US Treasury: combined positive return to taxpayers ≈ $22.7B (2012)" />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- WHO: who wins? (Finn hosts)
export const Who: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const avg = io(f, A(L, 'j15', -4), A(L, 'j16', -4));
  const raft = io(f, A(L, 'j16', -4), A(L, 'j17', -4));
  const rule = ramp(f, A(L, 'j17', -4), A(L, 'j17', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,70,80" seed="wh" />
      <Cam d={d} ks={[[0, 1.0, 0, 0], [d, 1.04, -30, 0]]}>
        <div style={{position: 'absolute', inset: 0, opacity: io(f, 0, A(L, 'j15', -4))}}>
          <Statement text="So who wins?" at={A(L, 'j14', 0)} x={1260} y={240} size={110} w={1000} />
          <Appear at={P(L, 'j14', 0.4)}><Chip x={1240} y={500} center text="as a group, over many years: profitable — by design" color={T.gold} size={28} /></Appear>
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: avg}}>
          <HBar x={760} y={300} w={900} frac={1} at={A(L, 'j15', 4)} label="Average customer: premiums paid" value="" color={T.gold} h={60} />
          <HBar x={760} y={440} w={900} frac={0.65} at={P(L, 'j15', 0.3)} label="Average customer: claims received" value="less" color={T.cyan} h={60} />
          <Statement text="That's the price of the promise." at={P(L, 'j15', 0.6)} x={1220} y={640} size={54} hi={['price']} w={920} />
          <Src text="Illustrative" />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: raft}}>
          <Svg>
            <Water y={760} c="#2a5a7a" c2="#0e2a3a" amp={18} speed={1.4} />
            <g transform={`translate(1240,${730 + Math.sin(f / 14) * 8}) rotate(${Math.sin(f / 18) * 3})`}>
              <rect x={-220} y={-20} width={440} height={50} rx={14} fill="#c87a3a" stroke={INK} strokeWidth={6} />
              {[-110, 0, 110].map((x, i) => <Dot key={i} x={x} y={-30} r={30} c={['#f2b84b', '#6fd6ff', '#45d98a'][i]} />)}
            </g>
          </Svg>
          <Card x={760} y={190} w={460} at={P(L, 'j16', 0.25)} kicker="The family whose house burns" title="Gets back many times what they paid" color={T.green} />
          <Card x={1260} y={190} w={480} at={P(L, 'j16', 0.6)} kicker="Insurance isn't a good deal for everyone" title="It's a life raft for the unlucky few" color={T.cyan} />
        </div>
        {rule > 0 && <div style={{position: 'absolute', inset: 0, opacity: rule}}>
          <div style={{position: 'absolute', left: 760, top: 200, fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.gold}}>THE SMART WAY TO USE IT</div>
          {[{t: 'Insure the big losses you could never afford.', c: T.green, i: '✓', at: P(L, 'j17', 0.3)}, {t: 'Think twice about insuring the small ones you could handle.', c: T.red, i: '?', at: P(L, 'j17', 0.62)}].map((r, k) => { const t = ramp(f, r.at, r.at + 14, easeOut);
            return <div key={k} style={{position: 'absolute', left: 760, top: 290 + k * 230, width: 1000, display: 'flex', alignItems: 'center', opacity: t, transform: `translateX(${(1 - t) * 40}px)`}}>
              <div style={{width: 100, height: 100, borderRadius: 50, background: r.c, color: '#05080f', fontFamily: F.head, fontWeight: 900, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 34, flexShrink: 0}}>{r.i}</div>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}>{r.t}</div></div>; })}
        </div>}
      </Cam>
      <FinnSuit x={380} y={1030} s={0.76} pose={rule > 0 ? 'tap' : raft > 0.5 ? 'cup' : 'cross'} brow={raft > 0.5 ? 'raise' : 'flat'} mouth={rule > 0 ? 'o' : 'frown'} look={0.3} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- WITHOUT: a world without insurance
export const Without: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const fade = ramp(f, A(L, 'm01', 0), B(L, 'm01', 0));
  const bank = io(f, A(L, 'm02', -4), A(L, 'm03', -4));
  const car = io(f, A(L, 'm03', -4), A(L, 'm04', -4));
  const stop = io(f, A(L, 'm04', -4), A(L, 'm05', -4));
  const biz = ramp(f, A(L, 'm05', -4), A(L, 'm05', 8));
  const desat = `grayscale(${fade * 0.75}) brightness(${1 - fade * 0.25})`;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, filter: desat}}>
        <SkyGround top="#5a8ac0" bot="#d0e2ee" ground="#6a8a5a" hills="#8aa86a" gy={820} sun={[1700, 160, 46]}>
          <Skyline y={820} c="#7a8aa0" lights={0} seed="wo" h={0.9} o={0.6} />
          {[260, 620, 980, 1340, 1700].map((x, i) => <House key={x} x={x} y={860} s={0.62} c={['#f0e0c8', '#e8d0e0', '#d0e8e0', '#e8e0c8', '#d8d8ee'][i]} roof={['#c86a4a', '#5a7aaa', '#8a6a4a', '#7a4a6a', '#4a7a6a'][i]} seed={i} />)}
        </SkyGround>
      </div>
      <Statement text="Imagine a world without insurance." at={A(L, 'm01', 4)} out={A(L, 'm02', -4)} y={140} size={72} color="#14202e" hi={['without']} hiColor={T.red} w={1400} />
      <div style={{position: 'absolute', inset: 0, opacity: bank}}>
        <DarkBg tint="40,40,70" seed="wb" />
        <Card x={240} y={260} w={640} at={A(L, 'm02', 4)} kicker="Banks" title="Terrified to lend for a house" color={T.gold} />
        <Svg><House x={1340} y={820} s={1.1} c="#d8c4a8" fire={ramp(f, P(L, 'm02', 0.3), P(L, 'm02', 0.45))} burnt={ramp(f, P(L, 'm02', 0.35), P(L, 'm02', 0.6)) * 0.8} seed={3} /></Svg>
        <Appear at={P(L, 'm02', 0.6)}><Chip x={560} y={600} center text="US mortgage lenders require homeowners insurance" color={T.cyan} size={24} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: car}}>
        <DarkBg tint="40,40,70" seed="wc" />
        <Svg><Car x={700} y={720} s={1.3} c="#c84a3c" dent={1} /><Car x={1220} y={720} s={1.3} c="#3c78c8" flip dent={1} /></Svg>
        <BigStat x={960} y={160} at={A(L, 'm03', 4)} align="center" kicker="nearly every US state" text="Car insurance is required" sub="without it: a victim with nothing, a driver in debt for life" color={T.gold} size={80} w={1500} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: stop}}>
        <DarkBg tint="40,40,70" seed="ws" />
        {['AIRLINES', 'SHIPS', 'SKYSCRAPERS', 'DOCTORS'].map((t, i) => <NoChip key={t} x={480 + (i % 2) * 960} y={360 + Math.floor(i / 2) * 260} text={t} at={P(L, 'm04', 0.05 + i * 0.2)} strike={P(L, 'm04', 0.13 + i * 0.2)} size={60} />)}
      </div>
      {biz > 0 && <div style={{position: 'absolute', inset: 0, opacity: biz}}>
        <DarkBg tint="70,30,30" seed="wz" />
        <Statement text="One bad day could wipe out a family's savings forever." at={P(L, 'm05', 0.35)} y={380} size={70} hi={['forever.']} hiColor={T.red} w={1400} />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GAP: the protection gap
export const Gap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const map = ramp(f, A(L, 'm06', 0), A(L, 'm06', 20));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,40,80" seed="gp" grid={false} />
      <div style={{opacity: map}}>
        <FlatMap scale={330} ty={600} lights={0.5}>
          {(proj) => [[-60, -10], [20, 5], [80, 22], [100, 10], [30, -15], [-75, 5], [68, 30], [120, 13], [38, 8]].map(([lo, la], i) => { const xy = proj([lo, la]); const t = ramp(f, A(L, 'm07', 0) + i * 5, A(L, 'm07', 20) + i * 5); const pu = 1 + 0.2 * Math.sin(f / 7 + i);
            return <g key={i} opacity={t}><circle cx={xy[0]} cy={xy[1]} r={60 * pu} fill={T.red} opacity={0.2} /><circle cx={xy[0]} cy={xy[1]} r={12} fill={T.red} /></g>; })}
        </FlatMap>
      </div>
      <BigStat x={140} y={120} at={P(L, 'm07', 0.15)} kicker="disaster losses not insured · many developing countries" text="80–90%" color={T.red} size={120} w={900} />
      <Appear at={P(L, 'm07', 0.6)}><Chip x={1440} y={900} center text="rebuild from zero — or never rebuild" color={T.text} size={28} /></Appear>
      <BigStat x={1060} y={120} at={A(L, 'm08', 4)} kicker="the global protection gap" text="$400B+ a year" sub="uninsured economic losses" color={T.gold} size={90} w={760} />
      <Src text="Swiss Re Institute (protection gap ≈ $424B, 2024); World Bank / OECD on uninsured disaster losses" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- MIRROR: does insurance turn fear into money?
export const Mirror: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const yes = io(f, A(L, 'm10', -4), A(L, 'm11', -4));
  const share = io(f, A(L, 'm11', -4), A(L, 'm12', -4));
  const boats = ramp(f, A(L, 'm12', -4), A(L, 'm12', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,20" seed="mr" />
      <Statement text="So, does insurance turn fear into money?" at={A(L, 'm09', 0)} out={A(L, 'm10', -4)} y={400} size={80} hi={['fear', 'money?']} w={1400} />
      <div style={{position: 'absolute', inset: 0, opacity: yes}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.text}}>
          <span style={{color: T.red}}>Fear</span> → <span style={{opacity: ramp(f, P(L, 'm10', 0.3), P(L, 'm10', 0.4))}}>a monthly bill</span> <span style={{opacity: ramp(f, P(L, 'm10', 0.65), P(L, 'm10', 0.75))}}>→ <span style={{color: T.gold}}>profits & investments</span></span>
        </div>
        <Svg><CoinPile x={960} y={800} p={ramp(f, P(L, 'm10', 0.6), B(L, 'm10', 0)) * 0.7} w={400} r={24} /></Svg>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: share}}>
        <Statement text="But it also turns individual disasters into shared costs." at={A(L, 'm11', 0)} y={160} size={58} hi={['shared']} hiColor={T.teal} w={1400} />
        <Svg>
          {Array.from({length: 80}).map((_, i) => { const c = i % 20, r = Math.floor(i / 20); const x = 380 + c * 60, y = 520 + r * 80; const unl = i === 33;
            const t = ramp(f, P(L, 'm11', 0.5), P(L, 'm11', 0.8));
            return <g key={i}>{!unl && t > 0 && <line x1={x} y1={y - 20} x2={380 + 13 * 60} y2={520 + 80 - 20} stroke={T.teal} strokeOpacity={0.3 * t} strokeWidth={2} />}<Dot x={x} y={y} r={18} c={unl ? T.red : '#cfd8e6'} /></g>; })}
        </Svg>
      </div>
      {boats > 0 && <div style={{position: 'absolute', inset: 0, opacity: boats}}>
        <SkyGround top="#c98a5a" bot="#f0c890" ground="#3d6b5a" hills="#5a7a5a" gy={600} sun={[1500, 260, 60]} sunC="#fff0c8">
          <Water y={640} c="#3f7a8a" c2="#1d3f52" amp={12} speed={1.6} />
          {[0, 1, 2, 3].map((b) => <Boat key={b} x={260 + b * 460} y={820 + (b % 2) * 40} s={0.85} cargo={[['#c9a66b', '#b4553f', '#6f8f5a', '#5a7aa8'][b], ['#c9a66b', '#b4553f', '#6f8f5a', '#5a7aa8'][(b + 1) % 4], ['#c9a66b', '#b4553f', '#6f8f5a', '#5a7aa8'][(b + 2) % 4]]} />)}
        </SkyGround>
        <Statement text="Don't put all your cargo on one boat." at={P(L, 'm12', 0.45)} y={150} size={70} color="#1b1a22" hi={['one', 'boat.']} hiColor="#8a2a1a" w={1400} />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- END: fear sells — the promise you make to yourself
export const End: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const fs = io(f, 0, A(L, 'm14', -4));
  const list = io(f, A(L, 'm14', -4), A(L, 'm15', -4));
  const fin = ramp(f, A(L, 'm15', -4), A(L, 'm15', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="70,30,30" seed="en" />
      <div style={{position: 'absolute', inset: 0, opacity: fs}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 190, color: T.text, letterSpacing: 4, textShadow: '0 0 70px rgba(255,93,93,0.5)', transform: `scale(${0.9 + 0.1 * pop(f, A(L, 'm13', 0), 16)})`}}>FEAR <span style={{color: T.red}}>SELLS.</span></div>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 36, color: '#c6d0de', marginTop: 20, opacity: ramp(f, P(L, 'm13', 0.4), P(L, 'm13', 0.5))}}>But the best protection isn't buying every policy someone offers you.</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: list}}>
        {[{t: 'Know which risks could really ruin you', c: T.red}, {t: 'Insure those', c: T.green}, {t: 'Read the fine print', c: T.gold}, {t: 'Keep your own savings for the rest', c: T.cyan}].map((r, k) => { const at = P(L, 'm14', 0.05 + k * 0.22); const t = ramp(f, at, at + 14, easeOut);
          return <div key={r.t} style={{position: 'absolute', left: 820, top: 200 + k * 170, width: 1000, display: 'flex', alignItems: 'center', opacity: t, transform: `translateX(${(1 - t) * 40}px)`}}>
            <div style={{width: 70, height: 70, borderRadius: 35, background: r.c, color: '#05080f', fontFamily: F.head, fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 30}}>{k + 1}</div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text}}>{r.t}</div></div>; })}
      </div>
      {fin > 0 && <div style={{position: 'absolute', inset: 0, opacity: fin}}>
        <DarkBg tint="70,60,20" seed="en2" />
        <Svg><Umbrella x={1340} y={880} s={1.3} open={ramp(f, A(L, 'm15', 0), A(L, 'm15', 30), easeOutBack)} c={T.teal} /></Svg>
        <div style={{position: 'absolute', left: 140, top: 300, width: 900, fontFamily: F.head, fontWeight: 900, fontSize: 66, color: T.text, lineHeight: 1.2}}>
          <div style={{opacity: ramp(f, A(L, 'm15', 4), A(L, 'm15', 18))}}>The most valuable promise isn't the one an insurer makes to you.</div>
          <div style={{color: T.gold, marginTop: 30, opacity: ramp(f, P(L, 'm15', 0.6), P(L, 'm15', 0.72))}}>It's the one you make to yourself.</div>
        </div>
      </div>}
      {list > 0.5 && <FinnSuit x={400} y={1030} s={0.76} pose="tap" mouth="o" look={0.3} />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- OUTRO: subscribe to Finn Explains
export const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 20);
  const btn = pop(f, P(L, 'm16', 0.35), 14);
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,110" seed="ou" />
      <FinnSuit x={560} y={1020} s={0.86} pose="cup" mouth="frown" brow="raise" look={0.4} />
      <div style={{position: 'absolute', left: 900, top: 300, opacity: t}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, letterSpacing: 4}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: '#c6d0de', marginTop: 14}}>more money stories hiding in plain sight</div>
        <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 18, padding: '22px 44px', borderRadius: 16, background: '#e62117', opacity: btn, transform: `scale(${0.7 + 0.3 * easeOutBack(btn)})`,
          fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: 2, boxShadow: '0 20px 40px rgba(230,33,23,0.35)'}}>
          <svg width={52} height={38}><rect width={52} height={38} rx={10} fill="#fff" /><path d="M 20 10 L 36 19 L 20 28 Z" fill="#e62117" /></svg>SUBSCRIBE</div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES5: Record<string, React.FC<SP>> = {twin: Twin, cycle: Cycle, aig: AIG, who: Who, without: Without, gap: Gap, mirror: Mirror, end: End, outro: Outro};
