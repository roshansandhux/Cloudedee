// doc08 chapter 3 (mansions + wildfire) + chapter 4 (jets and superyachts).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Water, Rain, Skyline, Flames, Smoke, Policy} from '../../doc/ins';
import {LuxBg, Horizon, Estate, Cliff, Jet, Yacht, YACHT_ZONES, CaseTag, RealTag, GOLDL, CHAMP, JULIAN, PILOT, WineRack, Painting, Cash} from '../../doc/rich';
import {SP, A, B, P, Big, Src, io, NameTag, Ill, Card, Svg} from './common';

// ---------------------------------------------------------------- CH3 five homes
const Homes: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tour = ramp(f, A(L, 'c02b'), B(L, 'c02b'), (x) => x);
  const kinds = [['cliff', 'Cliffside estate · California'], ['ranch', 'Mountain ranch'], ['pent', 'Penthouse · New York'], ['villa', 'Caribbean villa'], ['lake', 'Lake house · nobody visits']] as const;
  const idx = Math.min(4, Math.floor(tour * 5)); const cx = 960 - tour * 5 * 900 + 450;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - ramp(f, A(L, 'c02b'), A(L, 'c02b', 14))}}>
        <LuxBg seed="hm" />
        <div style={{position: 'absolute', left: 0, width: 1920, top: 320, textAlign: 'center'}}>
          <Counter f0={A(L, 'c01', 10)} f1={P(L, 'c01', 0.5)} to={180} fmt={(v) => `$${Math.round(v)}M`} style={{fontFamily: F.head, fontWeight: 900, fontSize: 200, color: T.text, textShadow: `0 0 60px ${GOLDL}88`}} />
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: CHAMP}}>FIVE HOMES</div>
        </div>
        <Stamp x={960} y={780} at={P(L, 'c01', 0.7)} text="CAN'T INSURE $180M" size={60} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: ramp(f, A(L, 'c02b'), A(L, 'c02b', 14))}}>
        <Horizon top={['#f6b47a', '#9ec6e6', '#1a2240', '#7ac6e6', '#c9d6e0'][idx]} mid={['#ffe0b0', '#e6f0f4', '#3a4466', '#e8f6f8', '#eef2f4'][idx]} ground={['#6a5a44', '#7a8a5a', '#22252e', '#e8d8b0', '#4a7a8a'][idx]} gy={860} seed={'h' + idx} stars={idx === 2 ? 60 : 0} sea={idx === 3 || idx === 4} />
        <Svg>{kinds.map(([k], i) => <g key={k} transform={`translate(${cx + i * 900 - 960},0)`}>{k === 'cliff' && <Cliff x={960} y={880} s={0.8} c="#6a5a44" />}<Estate x={960} y={880} s={k === 'pent' ? 0.9 : 1.1} kind={k} lit={idx === 2 ? 1 : 0.2} seed={i} /></g>)}</Svg>
        {kinds.map(([, t], i) => <div key={i} style={{position: 'absolute', left: 0, width: 1920, top: 140, textAlign: 'center', opacity: i === idx ? 1 : 0, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: '#fff', textShadow: '0 4px 24px rgba(0,0,0,0.8)'}}>{t}</div>)}
        <div style={{position: 'absolute', left: 0, width: 1920, top: 230, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: '#fff', opacity: 0.8}}>{idx + 1} / 5 · EACH INSURED ON ITS OWN TERMS</div>
      </AbsoluteFill>
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 land vs house
const Land: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const split = ramp(f, P(L, 'c02', 0.25), P(L, 'c02', 0.4), easeOut);
  return (
    <AbsoluteFill>
      <Horizon top="#f6b47a" mid="#ffe0b0" ground="#2f6fa8" gy={760} sun={[300, 300, 60]} sunC="#ff9f5a" seed="ld" sea />
      <Svg>
        <g transform={`translate(0,${split * 40})`}><Cliff x={1000} y={760} s={1.1} c={split > 0 ? '#7a6244' : '#6a5a44'} />
          {split > 0 && <path d="M 340 760 L 1600 760 L 1660 840 L 1620 1000 L 340 1000 Z" fill="rgba(126,191,122,0.25)" stroke={T.green} strokeWidth={5} strokeDasharray="14 10" opacity={split} />}</g>
        <g transform={`translate(0,${-split * 60})`}><Estate x={1000} y={760} s={1.25} kind="cliff" />
          {split > 0 && <rect x={620} y={440} width={760} height={330} rx={12} fill="none" stroke={GOLDL} strokeWidth={6} strokeDasharray="16 10" opacity={split} />}</g>
      </Svg>
      <Big at={A(L, 'c02', 6)} out={P(L, 'c02', 0.25)} y={120} text="Land doesn't burn." size={84} />
      <Card x={90} y={120} w={460} at={P(L, 'c02', 0.42)} kicker="Estate value" title="$70 million" />
      <Card x={1360} y={120} w={480} at={P(L, 'c02', 0.6)} kicker="Rebuild the house" title="$40 million" color={GOLDL}><div style={{fontFamily: F.body, fontSize: 24, color: CHAMP}}>the number insurers care about</div></Card>
      <div style={{position: 'absolute', left: 1000 - 200, width: 400, top: 960, textAlign: 'center', opacity: split, fontFamily: F.head, fontWeight: 900, fontSize: 30, color: T.green}}>LAND ≈ $30M</div>
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 the wildfire night
const Fire: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ridge = ramp(f, P(L, 'c03', 0.3), P(L, 'c03', 0.5)); const gel = io(f, P(L, 'c03', 0.5), P(L, 'c03', 0.85));
  const wins = ramp(f, P(L, 'c03', 0.85), P(L, 'c03', 0.95));
  const embers = ramp(f, A(L, 'c03b'), A(L, 'c03b', 20)); const burn = ramp(f, P(L, 'c03b', 0.45), P(L, 'c03b', 0.9));
  const wind = Math.sin(f / 9) * 3;
  return (
    <AbsoluteFill>
      <Horizon top="#0a0a14" mid={`rgb(${60 + ridge * 120},${30 + ridge * 30},30)`} ground="#14100c" gy={900} stars={50 * (1 - ridge)} seed="fr" />
      <Depth ks={[[0, 960, 560, 1.0], [A(L, 'c03b'), 1000, 600, 1.12], [d, 1000, 620, 1.2]]} shake={burn * 3} layers={[
        {depth: 0.3, node: <Svg><path d="M -100 640 Q 300 420 700 560 Q 1100 380 1500 520 Q 1800 440 2100 560 L 2100 1100 L -100 1100 Z" fill="#1e1812" />
          {ridge > 0 && Array.from({length: 9}).map((_, i) => <Flames key={i} x={200 + i * 200} y={560 - Math.sin(i * 1.3) * 80} s={0.6 + ridge * 0.6} k={ridge} seed={i} />)}</Svg>},
        {depth: 0.7, node: <Svg><Cliff x={1000} y={900} s={0.9} c="#2a2218" />
          <Estate x={1000} y={900} s={1.1} kind="cliff" lit={1 - burn} fire={burn} burnt={ramp(f, P(L, 'c03b', 0.75), B(L, 'c03b'))} seed={4} />
          {gel > 0 && <g opacity={gel}><rect x={340} y={850} width={240} height={70} rx={10} fill="#c93a2a" stroke="#111" strokeWidth={5} /><circle cx={380} cy={930} r={22} fill="#222" /><circle cx={540} cy={930} r={22} fill="#222" />
            <path d={`M 580 860 Q 720 ${760 + Math.sin(f / 4) * 10} 820 800`} stroke="rgba(180,230,255,0.8)" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="20 10" strokeDashoffset={-f * 4} /></g>}
        </Svg>},
        {depth: 1.1, node: <Svg>{embers > 0 && Array.from({length: 60}).map((_, i) => { const t = ((f * (1.5 + random('e' + i)) + i * 37) % 300) / 300; return <circle key={i} cx={-100 + t * 2200 + wind * 20} cy={300 + random('ey' + i) * 500 + Math.sin(t * 9 + i) * 40 + t * 120} r={2 + random('er' + i) * 4} fill="#ffb050" opacity={embers * (0.5 + 0.5 * Math.sin(f / 3 + i))} />; })}</Svg>},
      ]} />
      <AbsoluteFill style={{background: `rgba(255,100,40,${0.1 * burn})`, mixBlendMode: 'screen'}} />
      <Statement text="By midnight, a wildfire is on the ridge." at={P(L, 'c03', 0.3)} out={P(L, 'c03', 0.5)} y={110} size={56} hi={['wildfire']} hiColor="#ff9a50" />
      <Statement text="Private crews spray fire-blocking gel." at={P(L, 'c03', 0.52)} out={P(L, 'c03', 0.84)} y={110} size={54} hi={['gel.']} hiColor={T.cyan} />
      <Statement text="On this night, the wind wins." at={P(L, 'c03', 0.86)} out={A(L, 'c03b', -4)} y={110} size={64} hi={['wind']} hiColor="#ff9a50" />
      <Statement text="Embers fly a mile ahead of the flames." at={A(L, 'c03b', 4)} out={P(L, 'c03b', 0.5)} y={110} size={56} hi={['mile']} hiColor="#ff9a50" />
      <Big at={P(L, 'c03b', 0.75)} y={110} text="Gone." sub="six years of building · one hour" size={110} color={T.red} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 real: Los Angeles 2025
const Real: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const glow = ramp(f, 0, 30);
  return (
    <AbsoluteFill>
      <Horizon top="#2a1014" mid="#8a3a1e" ground="#140e0c" gy={820} seed="la" />
      <Svg><Skyline y={820} c="#1a1214" lights={0.3} seed="las" />
        {Array.from({length: 12}).map((_, i) => <g key={i} opacity={glow}><Flames x={80 + i * 160} y={820 - (i % 3) * 20} s={0.5 + (i % 4) * 0.12} k={1} seed={i + 9} /><Smoke x={80 + i * 160} y={700} s={0.8} k={0.8} seed={'ls' + i} /></g>)}</Svg>
      <Big at={A(L, 'c04', 6)} out={P(L, 'c04', 0.3)} y={160} text="This isn't far-fetched." size={76} />
      <Big at={P(L, 'c04', 0.32)} y={140} text="Los Angeles · January 2025" sub="thousands of buildings destroyed" size={68} color="#ff9a50" />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 420, textAlign: 'center', opacity: ramp(f, P(L, 'c04', 0.68), P(L, 'c04', 0.72))}}>
        <div style={{display: 'inline-block', padding: '30px 60px', borderRadius: 24, background: 'rgba(10,6,6,0.75)', border: '2px solid #ff9a5066'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text}}>$28–35 billion</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 5, color: '#ff9a50'}}>ESTIMATED INSURED LOSSES</div></div></div>
      <RealTag text="REAL EVENT" /><Src text="Verisk (Jan 2025 estimate)" at={P(L, 'c04', 0.7)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 the claim
const Claim: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ext = ramp(f, P(L, 'c05', 0.45), P(L, 'c05', 0.6), easeOut); const notc = ramp(f, A(L, 'c06'), A(L, 'c06', 14)); const total = ramp(f, A(L, 'c06b'), A(L, 'c06b', 14));
  const W = 22; // px per $1M
  const bar = (y: number, v: number, c: string, label: string, at: number, dash = false) => { const t = ramp(f, at, at + 24, easeOut);
    return <g opacity={ramp(f, at, at + 8)}><text x={260} y={y - 16} fontFamily={F.head} fontWeight={800} fontSize={26} fill={CHAMP} letterSpacing={3}>{label}</text>
      <rect x={260} y={y} width={v * W * t} height={64} rx={10} fill={c} stroke={dash ? GOLDL : '#111'} strokeWidth={dash ? 4 : 3} strokeDasharray={dash ? '14 8' : undefined} />
      <text x={260 + v * W * t + 20} y={y + 46} fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>${v}M</text></g>; };
  const covered = ['House rebuilt · $46M', '$8M in belongings', '2 years of rent'];
  const not = ['$250,000 deductible', 'Unlisted wine', 'Land value ↓'];
  return (
    <AbsoluteFill>
      <LuxBg seed="cl" />
      <AbsoluteFill style={{opacity: 1 - notc * 0.85}}>
        <Svg>{bar(260, 40, '#7aa6d6', 'POLICY LIMIT', A(L, 'c05', 4))}{bar(430, 46, T.red, 'REBUILD AFTER THE FIRE', P(L, 'c05', 0.2))}
          <g opacity={ext}>{bar(600, 50, 'rgba(217,180,106,0.35)', 'EXTENDED REPLACEMENT · +25%', P(L, 'c05', 0.45), true)}</g>
          <line x1={260 + 40 * W} y1={220} x2={260 + 40 * W} y2={700} stroke="#fff" strokeWidth={3} strokeDasharray="8 8" opacity={0.6} /></Svg>
        {covered.map((t, i) => { const o = ramp(f, P(L, 'c05', 0.7 + i * 0.08), P(L, 'c05', 0.74 + i * 0.08)); return <div key={i} style={{position: 'absolute', left: 260 + i * 470, top: 760, opacity: o, padding: '14px 24px', borderRadius: 14, background: 'rgba(69,217,138,0.15)', border: `2px solid ${T.green}`, fontFamily: F.head, fontWeight: 900, fontSize: 30, color: T.text}}>✓ {t}</div>; })}
      </AbsoluteFill>
      {notc > 0 && <AbsoluteFill style={{opacity: notc * (1 - total * 0.7)}}>
        <Statement text="What's not covered?" at={A(L, 'c06')} y={150} size={70} hi={['not']} hiColor={T.red} />
        {not.map((t, i) => { const o = ramp(f, P(L, 'c06', 0.15 + i * 0.25), P(L, 'c06', 0.2 + i * 0.25), easeOutBack); return <div key={i} style={{position: 'absolute', left: 200 + i * 540, top: 420, width: 480, opacity: clamp01(o), transform: `scale(${0.7 + 0.3 * clamp01(o)})`, padding: '40px 20px', borderRadius: 20, background: '#1a0c0e', border: `3px solid ${T.red}`, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text}}>✕ {t}</div>; })}
        <Svg><g opacity={ramp(f, P(L, 'c06', 0.45), P(L, 'c06', 0.55))}><WineRack x={1010} y={820} s={0.7} /></g></Svg>
      </AbsoluteFill>}
      {total > 0 && <AbsoluteFill style={{opacity: total}}>
        <Svg><Cash x={700} y={980} p={ramp(f, A(L, 'c06b'), P(L, 'c06b', 0.5))} cols={6} rows={6} s={0.9} /></Svg>
        <Card x={1150} y={300} w={640} at={A(L, 'c06b', 6)} kicker="Policy pays" title="More than $50 million" color={T.green} />
        <Card x={1150} y={560} w={640} at={P(L, 'c06b', 0.55)} kicker="Julian still loses" title="Millions" color={T.red}><div style={{fontFamily: F.body, fontSize: 24, color: CHAMP}}>that no policy will ever return</div></Card>
      </AbsoluteFill>}
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 the cost
const Cost: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const leave = ramp(f, P(L, 'c07', 0.3), P(L, 'c07', 0.55));
  return (
    <AbsoluteFill>
      <LuxBg seed="co" tint="200,120,80" />
      <Svg>{Array.from({length: 5}).map((_, i) => { const t = clamp01(leave * 5 - i); return <g key={i} transform={`translate(${380 + i * 290},700)`}>
        <rect x={-90} y={-220} width={180} height={220} rx={8} fill="#1a1d26" stroke={GOLDL} strokeWidth={3} />
        <text y={-240} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} fill={CHAMP}>INSURER {i + 1}</text>
        <rect x={-90 + (i % 2 ? 0 : 0)} y={-220} width={180 * (i < 3 ? t : 0)} height={220} rx={8} fill="#2a2d36" stroke="#111" strokeWidth={3} />
        {i < 3 && t > 0.9 && <text y={-100} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={26} fill={T.red}>CLOSED</text>}</g>; })}</Svg>
      <Big at={A(L, 'c07', 4)} out={P(L, 'c07', 0.3)} y={160} text="Six figures a year" sub="for one policy in a wildfire zone" size={90} />
      <Statement text="Some insurers stopped writing them." at={P(L, 'c07', 0.32)} out={P(L, 'c07', 0.6)} y={140} size={56} hi={['stopped']} hiColor={T.red} />
      <Statement text="Insurance doesn't make risk disappear. It changes who pays." at={P(L, 'c07', 0.62)} y={120} size={62} hi={['who', 'pays.']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 the jet
const JetS: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fly = ramp(f, 0, A(L, 'd02'), (x) => x);
  const cock = ramp(f, A(L, 'd02b'), A(L, 'd02b', 16));
  const post = Math.max(0, f - A(L, 'd02')); const bob = Math.sin(f / 22) * 10;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - cock}}>
        <Horizon top="#f3a86a" mid="#ffe0b4" ground="#3a3a40" gy={830} sun={[1500, 640, 70]} sunC="#ffb26a" seed="jt" />
        <Svg><rect x={0} y={830} width={1920} height={250} fill="#2a2a30" />{Array.from({length: 10}).map((_, i) => <rect key={i} x={((i * 260 - f * 6) % 2600) - 300} y={930} width={140} height={14} fill="#e8e8e8" opacity={0.7} />)}
          {Array.from({length: 4}).map((_, i) => <ellipse key={'c' + i} cx={((i * 610 + 2400 - f * (1.6 + i * 0.5)) % 2400) - 200} cy={260 + i * 110} rx={150 + i * 30} ry={34} fill="#fff3e2" opacity={0.55} />)}
          <Jet x={960 + fly * 200 + post * 0.9} y={790 - fly * fly * 420 + (post > 0 ? bob - post * 0.25 : 0)} s={1.1 - Math.min(post, 400) * 0.0008} rot={-fly * 10 + (post > 0 ? Math.sin(f / 30) * 2 : 0)} gear={fly < 0.4} /></Svg>
        <Big at={A(L, 'd01', 4)} out={P(L, 'd01', 0.45)} y={130} text="$35 million jet" size={90} />
        <Card x={1260} y={140} w={560} at={P(L, 'd01', 0.5)} out={B(L, 'd01')} kicker="Hull insurance" title="< 1% of value / yr"><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: GOLDL}}>well over $100,000</div></Card>
        <div style={{position: 'absolute', left: 90, top: 100, padding: '22px 34px', borderRadius: 18, background: 'rgba(26,22,30,0.82)', boxShadow: '0 12px 40px rgba(0,0,0,0.35)', opacity: io(f, A(L, 'd02', 10)), transform: `translateY(${(1 - io(f, A(L, 'd02', 10))) * 30}px) scale(${1 + Math.sin(f / 40) * 0.006})`}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: CHAMP}}>THE BIGGER BILL IS THE PEOPLE</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text, textShadow: `0 0 40px ${GOLDL}66`}}>$50–100M</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: GOLDL}}>typical liability · large jets often far more</div></div>
        <Statement text="Who is flying?" at={P(L, 'd02', 0.8)} y={560} size={70} hi={['flying?']} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: cock}}>
        <LuxBg seed="ck" tint="111,214,255" />
        <Person x={560} y={1000} s={0.62} look={PILOT} pose="hold" mouth="smile" seed={7} />
        {['Experience', 'Training hours', 'Safety record'].map((t, i) => { const o = ramp(f, P(L, 'd02b', 0.1 + i * 0.2), P(L, 'd02b', 0.15 + i * 0.2), easeOutBack); return <div key={i} style={{position: 'absolute', left: 980, top: 260 + i * 150, opacity: clamp01(o), transform: `translateX(${(1 - clamp01(o)) * 60}px)`, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}><span style={{color: T.green}}>✓</span> {t}</div>; })}
        <div style={{position: 'absolute', left: 980, top: 740, opacity: ramp(f, P(L, 'd02b', 0.75), P(L, 'd02b', 0.8)), fontFamily: F.head, fontWeight: 800, fontSize: 32, color: GOLDL}}>→ changes the price, or whether it's covered</div>
      </AbsoluteFill>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 yacht cross-section
const Xsec: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cut = ramp(f, P(L, 'd03', 0.75), B(L, 'd03', 10), easeOut);
  const zones: [string, string, string, number][] = [['hull', 'HULL & ENGINES', 'storms · fire · reefs', 0.05], ['engine', 'ENGINES', 'fire', 0.08], ['crew', 'CREW', 'injured at work', 0.24], ['guests', 'GUESTS', 'hurt on board', 0.42], ['cellar', 'FUEL SPILL', 'pollution', 0.55], ['art', 'ART & WINE', 'insured separately', 0.0]];
  const order = ['hull', 'crew', 'guests', 'cellar'];
  let hi: string | undefined; order.forEach((k) => { const z = zones.find((x) => x[0] === k)!; if (f >= P(L, 'd04', z[3])) hi = k; });
  if (f >= P(L, 'd04', 0.75)) hi = undefined; if (f >= P(L, 'd04b', 0.5)) hi = 'art';
  const pi = ramp(f, P(L, 'd04', 0.75), P(L, 'd04', 0.82));
  return (
    <AbsoluteFill>
      <Horizon top="#5fa8d8" mid="#cfe8f4" ground="#1f5a7f" gy={700} sun={[1650, 170, 46]} seed="xs" sea />
      <Depth ks={[[0, 960, 600, 0.9], [A(L, 'd04'), 960, 600, 1.12], [d, 960, 600, 1.18]]} layers={[
        {depth: 1, node: <Svg><Yacht x={960} y={700} s={1.3} cut={cut} hi={hi} lit={0.3} rock={1 - cut * 0.7} /><Water y={760} o={0.6} amp={6} /></Svg>},
      ]} />
      <Big at={A(L, 'd03', 4)} out={P(L, 'd03', 0.7)} y={110} text="Aurelia" sub="60 m · $50 million · 18 crew" size={100} color={GOLDL} />
      {zones.map(([k, t, s]) => { const on = hi === k; return <div key={k} style={{position: 'absolute', left: 0, width: 1920, top: 130, textAlign: 'center', opacity: on ? 1 : 0, transition: 'none'}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 72, color: T.text, textShadow: '0 4px 20px rgba(0,0,0,0.7)'}}>{t}</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: '#fff'}}>{s}</div></div>; })}
      <div style={{position: 'absolute', left: 0, width: 1920, top: 110, textAlign: 'center', opacity: pi * (1 - ramp(f, P(L, 'd04b', 0.48), P(L, 'd04b', 0.52)))}}>
        <div style={{display: 'inline-block', padding: '24px 50px', borderRadius: 22, background: 'rgba(7,8,12,0.8)', border: `2px solid ${GOLDL}`}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: CHAMP}}>PROTECTION & INDEMNITY · LIABILITY</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>up to $500M</div></div></div>
      <CaseTag /><Src text="Skuld (yacht P&I limits)" at={P(L, 'd04', 0.8)} />
      {YACHT_ZONES.length === 0 && null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 Bayesian (real, respectful)
const Bayes: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const calm = ramp(f, A(L, 'd05b'), A(L, 'd05b', 40)); const flash = (f % 97) < 3 && calm < 0.5 ? 0.35 : 0;
  return (
    <AbsoluteFill>
      <Horizon top="#0a0e18" mid={calm > 0 ? '#1a2a3a' : '#1c2430'} ground="#0e1a24" gy={720} seed="by" stars={calm * 60} />
      <Svg><g opacity={1 - calm}><Rain n={160} o={0.6} slant={0.35} speed={1.6} /></g>
        <g opacity={0.85}><line x1={960} y1={720 - 420} x2={960} y2={720} stroke="#3a4250" strokeWidth={10} opacity={1 - ramp(f, P(L, 'd05', 0.2), P(L, 'd05', 0.6))} /></g>
        <Water y={720} c="#18323f" c2="#0c1a24" amp={18 * (1 - calm) + 3} speed={1.4} /></Svg>
      <AbsoluteFill style={{background: `rgba(220,230,255,${flash})`}} />
      <Big at={A(L, 'd05', 4)} out={P(L, 'd05', 0.3)} y={160} text="Yachts do sink." size={90} />
      <Big at={P(L, 'd05', 0.32)} out={P(L, 'd05', 0.62)} y={150} text="Bayesian · off Sicily · August 2024" sub="sank in a sudden storm · lives were lost" size={60} color={T.cyan} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 380, textAlign: 'center', opacity: io(f, P(L, 'd05', 0.66), A(L, 'd05b', -6))}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text}}>≥ $150 million</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: CHAMP}}>EXPERTS' ESTIMATED COST TO INSURERS</div></div>
      <Statement text="Insurance can pay for a hull and legal claims. It can't bring anyone back." at={A(L, 'd05b', 4)} y={380} size={60} hi={['anyone', 'back.']} hiColor={CHAMP} />
      <RealTag text="REAL EVENT" /><Src text="industry estimates reported by Reuters / insurance press, 2024" at={P(L, 'd05', 0.7)} />
    </AbsoluteFill>
  );
};

export const SCENES1: Record<string, React.FC<SP>> = {homes: Homes, land: Land, fire: Fire, real: Real, claim: Claim, cost: Cost, jet: JetS, xsec: Xsec, bayes: Bayes};
export const _s1 = [Person, JULIAN, Painting, Smoke, Policy, easeOutBack, NameTag];
