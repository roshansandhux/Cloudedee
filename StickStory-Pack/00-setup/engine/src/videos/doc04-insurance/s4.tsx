// doc04 chapter 8 (when disaster strikes) + chapter 9 (who insures insurance companies?).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Cam, Appear, DarkBg, Chip, Stamp, BigStat, Statement, HBar} from '../../doc/kit';
import {FlatMap, LonLat, arcProgress, CITIES} from '../../doc/Globe';
import {Svg, House, Coin, CoinRain, Shield, Policy, SkyGround, Skyline, Dot, LineChart, Water, Rain, Hurricane, MiniTown, Flames, Smoke, RiskTower, pop, INK} from '../../doc/ins';
import {SP, A, B, P, Big, Lower, Src, io, NoChip, Card} from './common';

const FL: LonLat = [-80.4, 25.6];

// ---------------------------------------------------------------- ANDREW: 1992, insurers go bust
export const Andrew: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const spread = io(f, 0, A(L, 'h03', -6));
  const many = ramp(f, A(L, 'h02', 0), P(L, 'h02', 0.7));
  const hits = Array.from({length: 48}).map((_, i) => i).filter((i) => (i === 7 || i === 30) || random('an' + i) < many);
  const map = io(f, A(L, 'h03', -6), A(L, 'h05', -6));
  const hx = ramp(f, A(L, 'h03', 0), B(L, 'h04', 0));
  const bust = io(f, A(L, 'h05', -6), A(L, 'h06', -6));
  const fix = ramp(f, A(L, 'h06', -6), A(L, 'h06', 8));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: spread}}>
        <DarkBg tint="30,40,70" seed="an" grid={false} />
        <Svg><MiniTown x={300} y={340} cols={12} rows={4} gap={120} s={0.34} hit={hits} fire={f > 20 ? 1 : 0} seed="ant" /></Svg>
        <Statement text="A fire here, a crash there." at={A(L, 'h01', 10)} out={A(L, 'h02', -4)} y={850} size={56} />
        <Statement text="Thousands of houses — on the same night?" at={A(L, 'h02', 4)} y={850} size={56} hi={['same', 'night?']} hiColor={T.red} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: map}}>
        <Cam d={d} z={[1.0, 1.0]}>
          <FlatMap scale={2600} focus={FL} at={[1050, 560]} lights={0.4}>
            {(proj) => { const a = proj([-74 + -6.4 * hx, 25.2 + 0.4 * hx]); return <g><Hurricane x={a[0]} y={a[1]} r={190} o={0.85} speed={1.4} /></g>; }}
          </FlatMap>
        </Cam>
        <Lower at={A(L, 'h03', 6)} kicker="August 24, 1992" text="Hurricane Andrew hits South Florida" color={T.red} y={130} />
        <BigStat x={160} y={640} at={A(L, 'h04', 0)} kicker="insured losses" value={15.5} fmt={(v) => `$${v.toFixed(1)} BILLION`} sub="the costliest US disaster at the time" color={T.red} size={90} w={900} />
        <Src text="Insurance Information Institute (Andrew ≈ $15.5B insured, 1992 dollars)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: bust}}>
        <DarkBg tint="90,30,30" seed="an2" />
        <div style={{position: 'absolute', left: 260, top: 250, width: 1400, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 22}}>
          {Array.from({length: 16}).map((_, i) => { const at = P(L, 'h05', 0.3 + i * 0.03); const t = pop(f, at, 10); const fall = ramp(f, at + 10, at + 24);
            return <div key={i} style={{height: 170, borderRadius: 10, background: '#2a3340', border: '3px solid #6a7686', opacity: t, transform: `rotate(${fall * (i % 2 ? 8 : -8)}deg) translateY(${fall * 20}px)`, position: 'relative'}}>
              <div style={{position: 'absolute', left: 12, right: 12, top: 18, height: 24, borderRadius: 4, background: T.muted}} />
              {[0, 1, 2].map((k) => <div key={k} style={{position: 'absolute', left: 20 + k * 40, bottom: 14, width: 18, height: 90, background: '#4a5566'}} />)}
            </div>; })}
        </div>
        <BigStat x={960} y={700} at={P(L, 'h05', 0.5)} align="center" kicker="insurance companies went bankrupt" text="At least 16" color={T.red} size={110} w={1200} />
        <Src text="Florida Office of Insurance Regulation; III (≥ 16 insolvencies after Andrew)" />
      </div>
      {fix > 0 && <div style={{position: 'absolute', inset: 0, opacity: fix}}>
        <DarkBg tint="30,70,70" seed="an3" />
        <Card x={200} y={260} w={700} at={A(L, 'h06', 4)} kicker="Claims still paid" title="A state safety fund, paid for by other insurers" color={T.teal} />
        <Card x={1000} y={260} w={720} at={P(L, 'h06', 0.55)} kicker="The industry changed" title="Computer models of hurricanes became standard" color={T.gold} />
        <Svg><Hurricane x={1360} y={780} r={140} o={0.6} />{Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${1080 + i * 10} 980 Q ${1250 + i * 6} ${760 - i * 8} ${1640} ${620 + i * 12}`} fill="none" stroke={`rgba(255,${140 + i * 6},90,0.35)`} strokeWidth={3} />)}</Svg>
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- KATRINA: wind vs water
export const Katrina: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const wl = ramp(f, A(L, 'h07', 0), B(L, 'h07', 0));
  return (
    <AbsoluteFill>
      <SkyGround top="#2a3440" bot="#5a6a78" ground="#3a4a40" hills="#3a4a48" gy={860}>
        {[260, 640, 1020, 1400, 1760].map((x, i) => <House key={x} x={x} y={880} s={0.85} c={['#e6d2b0', '#d8c4e0', '#c8e0d0', '#e8c8b0', '#d0d8e8'][i]} roof="#5a4a52" flood={wl * 0.85} seed={i} />)}
        <Rain n={140} o={0.6} slant={0.35} speed={1.4} />
      </SkyGround>
      <Lower at={A(L, 'h07', 4)} kicker="2005 · New Orleans" text="Hurricane Katrina" color={T.cyan} y={110} />
      <BigStat x={1080} y={110} at={P(L, 'h07', 0.45)} kicker="insured losses at the time" text="≈ $41 BILLION" color={T.cyan} size={80} w={800} />
      <div style={{position: 'absolute', left: 660, top: 300, opacity: ramp(f, A(L, 'h08', 0), A(L, 'h08', 10))}}>
        <Policy x={0} y={0} w={600} rot={-2} title="HOMEOWNERS POLICY" lines={['Wind damage ✓', 'Flood water ✕']} hi={1} fine={2} />
      </div>
      <Src text="Insurance Information Institute (Katrina ≈ $41B insured, 2005 dollars)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CAT: catastrophes bigger than ever
export const Cat: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bars = io(f, 0, A(L, 'h11', -6));
  const la = io(f, A(L, 'h11', -6), A(L, 'h12', -6));
  const coast = ramp(f, A(L, 'h12', -6), A(L, 'h12', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="90,40,30" seed="ct" />
      <div style={{position: 'absolute', inset: 0, opacity: bars}}>
        <Statement text="Bigger and more expensive than ever." at={A(L, 'h09', 0)} y={90} size={58} hi={['ever.']} hiColor={T.red} />
        <div style={{position: 'absolute', left: 160, top: 230, fontFamily: F.head, fontWeight: 800, fontSize: 20, letterSpacing: 5, color: T.muted}}>GLOBAL INSURED NAT-CAT LOSSES</div>
        <BigStat x={160} y={290} at={A(L, 'h09', 10)} kicker="2024" text="≈ $141B" color={T.gold} size={90} w={500} />
        <BigStat x={620} y={290} at={A(L, 'h09', 24)} kicker="2025" text="≈ $107B" color={T.red} size={90} w={500} />
        <div style={{position: 'absolute', left: 160, top: 560, display: 'flex', gap: 16}}>
          {[2020, 2021, 2022, 2023, 2024, 2025].map((y, i) => { const t = pop(f, P(L, 'h10', 0.7) + i * 4, 10);
            return <div key={y} style={{width: 140, padding: '22px 0', textAlign: 'center', borderRadius: 16, background: 'rgba(8,14,26,0.85)', border: `2px solid ${T.red}88`, opacity: t, transform: `scale(${0.8 + 0.2 * t})`}}>
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text}}>{y}</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 22, color: T.red, marginTop: 6}}>&gt; $100B</div></div>; })}
        </div>
        <div style={{position: 'absolute', left: 1280, top: 300, width: 520}}>
          <HBar x={0} y={0} w={420} frac={1} at={A(L, 'h10', 6)} label="Economic losses 2025" value="$220B" color={T.muted} />
          <HBar x={0} y={130} w={420} frac={107 / 220} at={P(L, 'h10', 0.35)} label="Covered by insurance" value="$107B" color={T.red} />
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.gold, marginTop: 290, opacity: ramp(f, P(L, 'h10', 0.75), P(L, 'h10', 0.85))}}>6th year in a row above $100B</div>
        </div>
        <Src text="Swiss Re Institute, sigma 1/2026 (insured nat-cat losses; 6th straight year above $100B)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: la}}>
        <SkyGround top="#2a0c08" bot="#c85a20" ground="#1a0c08" hills="#3a1a10" gy={880}>
          {[200, 520, 860, 1200, 1540, 1820].map((x, i) => <House key={x} x={x} y={900} s={0.75} burnt={0.6} fire={1} seed={i + 10} c="#d8c4a8" />)}
          {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${i * 260} 880 Q ${i * 260 + 60} 600 ${i * 260 + 100} 880`} fill="#1a0c08" />)}
        </SkyGround>
        <BigStat x={960} y={140} at={A(L, 'h11', 4)} align="center" kicker="Los Angeles wildfires · January 2025" value={40} fmt={(v) => `≈ $${Math.round(v)} BILLION`} sub="insured — the most expensive wildfire in history" color={T.gold} size={110} w={1500} />
        <Src text="Swiss Re Institute (≈ $40B insured)" />
      </div>
      {coast > 0 && <div style={{position: 'absolute', inset: 0, opacity: coast}}>
        <SkyGround top="#5a9ac8" bot="#d8eaf4" ground="#e8d8a8" hills="#6a9a5a" gy={760} sun={[1700, 150, 46]}>
          <Water y={860} c="#3a8ab0" c2="#1a4a6a" amp={10} />
          {Array.from({length: 9}).map((_, i) => <House key={i} x={140 + i * 205} y={770} s={0.45 * ramp(f, P(L, 'h12', 0.3) + i * 3, P(L, 'h12', 0.3) + i * 3 + 12) + 0.001} c={['#f0e0c8', '#e8d0e0', '#d0e8e0'][i % 3]} roof={['#c86a4a', '#5a7aaa', '#8a6a4a'][i % 3]} seed={i} />)}
        </SkyGround>
        <Statement text="More people. More expensive homes. On coasts and in forests." at={A(L, 'h12', 4)} y={140} size={54} color="#14202e" hi={['coasts', 'forests.']} hiColor={T.red} w={1500} />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- RETREAT: insurers pull back
export const Retreat: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const prem = io(f, A(L, 'h14', -6), A(L, 'h15', -6));
  const last = io(f, A(L, 'h15', -6), A(L, 'h16', -6));
  const chain = io(f, A(L, 'h16', -6), A(L, 'h17', -6));
  const q = ramp(f, A(L, 'h17', -6), A(L, 'h17', 8));
  const steps = [{t: 'No insurance', c: T.red, at: P(L, 'h16', 0.4)}, {t: 'No mortgage', c: T.gold, at: P(L, 'h16', 0.6)}, {t: 'Value can collapse', c: T.red, at: P(L, 'h16', 0.82)}];
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,40" seed="rt" />
      <Statement text="So insurers are reacting." at={A(L, 'h13', 0)} out={A(L, 'h14', -6)} y={420} size={86} />
      <div style={{position: 'absolute', inset: 0, opacity: prem}}>
        <Svg>
          <path d={`M 300 800 L ${300 + 600 * ramp(f, A(L, 'h14', 0), P(L, 'h14', 0.35))} ${800 - 450 * ramp(f, A(L, 'h14', 0), P(L, 'h14', 0.35))}`} stroke={T.red} strokeWidth={26} strokeLinecap="round" />
        </Svg>
        <Lower at={A(L, 'h14', 4)} kicker="risky areas" text="Premiums climbed sharply" color={T.red} x={240} y={850} />
        <Card x={1000} y={260} w={760} at={P(L, 'h14', 0.45)} kicker="May 2023 · California" title="State Farm, the largest home insurer, stops accepting new homeowners applications" color={T.gold} />
        <Src text="State Farm General statement (May 26, 2023)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: last}}>
        <Svg><House x={960} y={760} s={1.2} c="#d8c4a8" roof="#6a4a42" /><Shield x={960} y={500} s={1.3} c={T.muted} o={0.6} check={0.6} /></Svg>
        <Lower at={A(L, 'h15', 4)} kicker="state-run plans of last resort" text="Usually more limited — and often more expensive" color={T.gold} y={860} />
        <Src text="e.g. California FAIR Plan, Citizens Property Insurance (Florida)" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: chain}}>
        <Statement text="Not only a business question" at={A(L, 'h16', 0)} y={160} size={64} />
        {steps.map((s, i) => { const t = pop(f, s.at, 12); return (
          <div key={s.t} style={{position: 'absolute', left: 220 + i * 520, top: 440, width: 440, padding: '44px 0', textAlign: 'center', borderRadius: 24, background: 'rgba(8,14,26,0.85)', border: `3px solid ${s.c}`, opacity: t, transform: `scale(${0.8 + 0.2 * easeOutBack(t)})`, fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}>
            {s.t}{i < 2 && <div style={{position: 'absolute', right: -70, top: '42%', fontSize: 60, color: T.muted}}>→</div>}</div>); })}
      </div>
      {q > 0 && <div style={{position: 'absolute', inset: 0, opacity: q}}>
        <DarkBg tint="40,40,90" seed="rtq" />
        <Statement text="When a giant disaster hits — who protects the insurance companies?" at={A(L, 'h17', 0)} y={380} size={74} hi={['who', 'protects']} w={1500} />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- REINS: reinsurance + retrocession
export const Reins: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const flow = ramp(f, A(L, 'i02', 0), B(L, 'i02', 0));
  const names = io(f, A(L, 'i03', -4), A(L, 'i04', -4));
  const retro = ramp(f, A(L, 'i04', -4), A(L, 'i04', 8));
  const box = (x: number, y: number, t: string, c: string, o: number, sub?: string) => (
    <div style={{position: 'absolute', left: x - 200, top: y - 80, width: 400, height: 160, borderRadius: 24, background: 'rgba(8,14,26,0.88)', border: `3px solid ${c}`, opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 42, color: T.text}}>{t}</div>{sub && <div style={{fontFamily: F.body, fontSize: 22, color: T.muted, marginTop: 6}}>{sub}</div>}</div>
  );
  return (
    <AbsoluteFill>
      <DarkBg tint="30,50,100" seed="ri" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: ramp(f, A(L, 'i01', 0), A(L, 'i01', 14)) * (1 - retro)}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 8, color: T.gold}}>OTHER INSURANCE COMPANIES</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>REINSURANCE</div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - retro}}>
        {box(300, 640, 'YOU', T.cyan, ramp(f, A(L, 'i02', 0), A(L, 'i02', 10)))}
        {box(960, 640, 'YOUR INSURER', T.gold, ramp(f, P(L, 'i02', 0.15), P(L, 'i02', 0.25)))}
        {box(1620, 640, 'REINSURER', T.green, ramp(f, P(L, 'i02', 0.35), P(L, 'i02', 0.45)), names > 0.3 ? 'e.g. Munich Re · Swiss Re' : undefined)}
        <Svg>
          {[0, 1, 2, 3].map((i) => { const u = ((f / 30 + i / 4) % 1); return <g key={i}>
            {flow > 0.15 && <Coin x={500 + u * 260} y={640} r={18} spin={0.9} />}
            {flow > 0.45 && <Coin x={1160 + u * 260} y={640} r={16} spin={0.9} />}</g>; })}
          {flow > 0.7 && <path d="M 1620 740 Q 1290 900 960 740" fill="none" stroke={T.green} strokeWidth={6} strokeDasharray="14 12" markerEnd="" opacity={ramp(f, P(L, 'i02', 0.7), P(L, 'i02', 0.85))} />}
        </Svg>
        <Appear at={P(L, 'i02', 0.75)} out={A(L, 'i03', -4)}><Chip x={1290} y={880} center text="covers part of a huge disaster" color={T.green} size={24} /></Appear>
        <Appear at={P(L, 'i03', 0.75)}><Chip x={960} y={900} center text="their business is catastrophe" color={T.red} size={30} solid /></Appear>
      </div>
      {retro > 0 && <div style={{position: 'absolute', inset: 0, opacity: retro}}>
        <FlatMap scale={300} ty={600} lights={0.4}
          arcs={[
            {from: CITIES['Miami'], to: CITIES['London'], ...pp(arcProgress(f, A(L, 'i04', 10), A(L, 'i04', 50)))},
            {from: CITIES['London'], to: CITIES['Zurich'], ...pp(arcProgress(f, A(L, 'i04', 30), A(L, 'i04', 70)))},
            {from: CITIES['Zurich'], to: CITIES['Tokyo'], ...pp(arcProgress(f, A(L, 'i04', 50), A(L, 'i04', 100)))},
            {from: CITIES['Frankfurt'], to: [-64.78, 32.3], ...pp(arcProgress(f, A(L, 'i04', 70), A(L, 'i04', 120)))},
            {from: [-64.78, 32.3], to: CITIES['Singapore'], ...pp(arcProgress(f, A(L, 'i04', 90), A(L, 'i04', 150)))},
          ]} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text}}>Retrocession</div>
        <Appear at={P(L, 'i04', 0.6)}><Chip x={960} y={940} center text="risk passed along, layer after layer, across the world" color={T.gold} size={28} /></Appear>
      </div>}
    </AbsoluteFill>
  );
};
const pp = (a: [number, number]) => ({p0: a[0], p1: a[1], color: T.gold});

// ---------------------------------------------------------------- TOWER: layers + global payers + $785B capital
export const Tower: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tower = io(f, 0, A(L, 'i06', -6));
  const map = io(f, A(L, 'i06', -6), A(L, 'i07', -6));
  const cap = ramp(f, A(L, 'i07', -6), A(L, 'i07', 8));
  const BM: LonLat = [-64.78, 32.3];
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,100" seed="tw" />
      <div style={{position: 'absolute', inset: 0, opacity: tower}}>
        <RiskTower x={1100} y={940} w={760} lh={118} p={ramp(f, A(L, 'i05', 0), P(L, 'i05', 0.8))} fillTo={ramp(f, P(L, 'i05', 0.7), B(L, 'i05', 0))}
          layers={[{label: 'Your insurer pays first', c: T.gold, sub: 'retention'}, {label: 'Reinsurer layer 1', c: T.green, sub: 'common storms'}, {label: 'Reinsurer layer 2', c: T.teal, sub: 'big storms'}, {label: 'Layer 3', c: T.cyan, sub: 'rare disasters'}, {label: 'Top layer', c: T.red, sub: 'once-in-a-century'}]} />
        <Lower at={A(L, 'i05', 4)} kicker="picture a tower" text="The higher the layer, the rarer the disaster" color={T.gold} x={120} y={200} />
        <Src text="Simplified reinsurance tower · illustrative" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: map}}>
        <FlatMap scale={330} ty={620} lights={0.4}
          arcs={[
            {from: CITIES['Zurich'], to: FL, ...pp(arcProgress(f, A(L, 'i06', 10), A(L, 'i06', 50))), color: T.green},
            {from: CITIES['Frankfurt'], to: FL, ...pp(arcProgress(f, A(L, 'i06', 22), A(L, 'i06', 62))), color: T.green},
            {from: BM, to: FL, ...pp(arcProgress(f, A(L, 'i06', 34), A(L, 'i06', 60))), color: T.green},
            {from: CITIES['Tokyo'], to: FL, ...pp(arcProgress(f, A(L, 'i06', 46), A(L, 'i06', 96))), color: T.green},
          ]}
          hubs={[{name: 'Miami', o: 1, label: 'Florida', color: T.red}, {name: 'Zurich', o: ramp(f, A(L, 'i06', 10), A(L, 'i06', 20)), label: 'Switzerland'}, {name: 'Frankfurt', o: ramp(f, A(L, 'i06', 22), A(L, 'i06', 32)), label: 'Germany', dy: 30}, {name: 'Tokyo', o: ramp(f, A(L, 'i06', 46), A(L, 'i06', 56)), label: 'Japan'}]}>
          {(proj) => { const b = proj(BM); const o = ramp(f, A(L, 'i06', 34), A(L, 'i06', 44)); return <g opacity={o}><circle cx={b[0]} cy={b[1]} r={10} fill={T.gold} /><text x={b[0] + 16} y={b[1] - 14} fill={T.text} fontFamily={F.head} fontWeight={800} fontSize={21} letterSpacing={2.5}>BERMUDA</text></g>; }}
        </FlatMap>
      </div>
      {cap > 0 && <div style={{position: 'absolute', inset: 0, opacity: cap}}>
        <DarkBg tint="30,70,60" seed="tw2" />
        <BigStat x={960} y={300} at={A(L, 'i07', 4)} align="center" kicker="global reinsurance capital · 2025 · a record" value={785} fmt={(v) => `≈ $${Math.round(v)} BILLION`} color={T.green} size={130} w={1500} />
        <Src text="Aon Reinsurance Market Dynamics (2025)" />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- BONDS: catastrophe bonds
export const Bonds: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const how = io(f, A(L, 'i09', -6), A(L, 'i10', -6));
  const big = io(f, A(L, 'i10', -6), A(L, 'i11', -6));
  const chain = ramp(f, A(L, 'i11', -6), A(L, 'i11', 8));
  const hit = f > P(L, 'i09', 0.6);
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,90" seed="bd" />
      <div style={{position: 'absolute', inset: 0, opacity: io(f, 0, A(L, 'i09', -6))}}>
        <Policy x={660} y={200} w={600} rot={2} title="CATASTROPHE BOND" lines={['Principal: $100,000,000', 'Coupon: high', 'Trigger: Cat-4 hurricane, Florida']} fine={4} />
        <Statement text="An even stranger invention" at={A(L, 'i08', 0)} y={800} size={60} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: how}}>
        {[{x: 360, t: 'INVESTORS', c: T.cyan}, {x: 960, t: 'INSURER', c: T.gold}].map((b) => <div key={b.t} style={{position: 'absolute', left: b.x - 190, top: 440, width: 380, padding: '40px 0', textAlign: 'center', borderRadius: 24, background: 'rgba(8,14,26,0.88)', border: `3px solid ${b.c}`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>{b.t}</div>)}
        <Svg>
          {[0, 1, 2].map((i) => { const u = ((f / 26 + i / 3) % 1); return <Coin key={i} x={560 + u * 200} y={500} r={18} spin={0.9} />; })}
          {!hit && [0, 1].map((i) => { const u = ((f / 32 + i / 2) % 1); return <Coin key={'b' + i} x={760 - u * 200} y={590} r={12} label="%" spin={0.9} />; })}
          {hit && <Hurricane x={1500} y={520} r={190} o={ramp(f, P(L, 'i09', 0.6), P(L, 'i09', 0.7))} />}
        </Svg>
        <Appear at={P(L, 'i09', 0.2)} out={P(L, 'i09', 0.58)}><Chip x={660} y={680} center text="lend money · earn high interest" color={T.cyan} size={24} /></Appear>
        <Appear at={P(L, 'i09', 0.62)}><Chip x={960} y={300} center text="the disaster happens → investors lose some or all of it" color={T.red} size={28} solid /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: big}}>
        <BigStat x={960} y={280} at={A(L, 'i10', 4)} align="center" kicker="catastrophe bonds outstanding" text="$50+ BILLION" sub="held by pension funds and investment funds" color={T.gold} size={120} w={1500} />
        <Src text="Aon ILS / reinsurance reports (≈ $58B outstanding, 2025)" />
      </div>
      {chain > 0 && <div style={{position: 'absolute', inset: 0, opacity: chain}}>
        {['Your house', 'Your insurer', 'A reinsurer', 'A cat bond', 'A pension fund'].map((t, i) => { const at = A(L, 'i11', 4) + i * 10; const k = pop(f, at, 12);
          return <div key={t} style={{position: 'absolute', left: 120 + i * 350, top: 470, width: 300, padding: '30px 0', textAlign: 'center', borderRadius: 20, background: 'rgba(8,14,26,0.88)', border: `2px solid ${[T.cyan, T.gold, T.green, T.red, T.teal][i]}`, opacity: k,
            transform: `scale(${0.8 + 0.2 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text}}>{t}{i < 4 && <span style={{position: 'absolute', right: -40, color: T.muted}}>→</span>}</div>; })}
      </div>}
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {andrew: Andrew, katrina: Katrina, cat: Cat, retreat: Retreat, reins: Reins, tower: Tower, bonds: Bonds};
