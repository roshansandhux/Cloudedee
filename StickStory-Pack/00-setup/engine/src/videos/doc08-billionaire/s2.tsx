// doc08 chapter 5 (art & collections) + chapter 6 (liability) + chapter 7 (lawsuits, staff, cyber, kidnap).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter, commas} from '../../doc/lib';
import {Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth} from '../../doc/cine';
import {Rain, Car, Plane} from '../../doc/ins';
import {FlatMap, CITIES} from '../../doc/Globe';
import {Doc, Laptop, Gavel, Folder} from '../../doc/div';
import {LuxBg, Horizon, Estate, Painting, Crate, Forklift, LiabTower, CaseTag, RealTag, GOLDL, CHAMP, JULIAN, MAX, SURGEON, ASSIST, CHEF, DRIVER, NANNY, GUARD, CREW, Watch, Gem, WineRack, ClassicCar, Cash} from '../../doc/rich';
import {SP, A, B, P, Big, Src, io, NameTag, Ill, Card, Svg} from './common';

// ---------------------------------------------------------------- CH5 Blue Harbor in the penthouse
const Paint: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const cert = ramp(f, P(L, 'e01', 0.55), P(L, 'e01', 0.7), easeOut); const yrs = ramp(f, A(L, 'e01b'), A(L, 'e01b', 20));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #e9e4dc 0%, #d8d0c2 70%, #8a7a66 70%, #6a5a48 100%)'}} />
      <Depth ks={[[0, 960, 480, 1.25], [P(L, 'e01', 0.5), 820, 480, 1.0], [d, 820, 500, 0.95]]} layers={[
        {depth: 1, node: <Svg><rect x={1300} y={120} width={500} height={640} fill="#1a2240" stroke="#111" strokeWidth={6} />{Array.from({length: 8}).map((_, i) => <rect key={i} x={1330 + (i % 4) * 110} y={160 + Math.floor(i / 4) * 300} width={90} height={260} fill="rgba(255,214,140,0.6)" />)}
          <ellipse cx={700} cy={440} rx={420} ry={300} fill="rgba(255,230,180,0.35)" /><Painting x={700} y={420} s={1.05} /></Svg>},
      ]} />
      <div style={{position: 'absolute', left: 340, top: 760, opacity: ramp(f, A(L, 'e01', 20), A(L, 'e01', 34)), fontFamily: F.head, fontWeight: 900, fontSize: 54, color: '#1b1a22'}}>"Blue Harbor" <span style={{fontSize: 28, color: '#6a5a48', letterSpacing: 3}}>· FICTIONAL PAINTING</span></div>
      <div style={{position: 'absolute', left: 1180, top: 200, width: 600, opacity: cert, transform: `rotate(${-3 + (1 - cert) * 6}deg) translateY(${(1 - cert) * 40}px)`, padding: '36px 40px', background: '#f7f1e2', borderRadius: 10, border: '3px solid #b8903e', boxShadow: '0 20px 50px rgba(0,0,0,0.35)'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: '#8a6a2a'}}>APPRAISAL · SCHEDULE OF FINE ART</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#1b1a22', marginTop: 16}}>AGREED VALUE</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 76, color: '#1b1a22'}}>$25,000,000</div>
        <div style={{fontFamily: F.body, fontSize: 24, color: '#4a3a2a', marginTop: 10}}>set in advance · no argument afterwards</div>
        {yrs > 0 && <div style={{marginTop: 18, display: 'flex', gap: 10, opacity: yrs}}>{['2020', '2023', '2026', '2029'].map((y, i) => <div key={y} style={{padding: '6px 14px', borderRadius: 8, background: f > P(L, 'e01b', 0.4 + i * 0.12) ? '#b8903e' : '#e0d6c0', color: '#1b1a22', fontFamily: F.head, fontWeight: 900, fontSize: 24}}>{y}</div>)}</div>}
      </div>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 nail to nail + the forklift
const Travel: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const map = io(f, P(L, 'e02', 0.12), P(L, 'e02', 0.55)); const fly = ramp(f, P(L, 'e02', 0.2), P(L, 'e02', 0.5));
  const dock = ramp(f, P(L, 'e02', 0.6), P(L, 'e02', 0.66)); const tilt = ramp(f, P(L, 'e02', 0.75), P(L, 'e02', 0.85)); const tear = ramp(f, P(L, 'e02', 0.86), P(L, 'e02', 0.92));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - dock}}>
        <LuxBg seed="tv" />
        <Svg><g opacity={1 - map}><Crate x={960} y={560} s={1} sensors={ramp(f, A(L, 'e02', 10), A(L, 'e02', 30))} /></g></Svg>
        <AbsoluteFill style={{opacity: map}}><FlatMap scale={520} focus={[-40, 42]} at={[960, 520]} arcs={[{from: CITIES['New York'], to: CITIES['Paris'], p0: P(L, 'e02', 0.2), p1: P(L, 'e02', 0.5), color: GOLDL, width: 5, lift: 0.25, head: true}]} hubs={[{name: 'New York', o: 1, label: 'Julian\'s wall'}, {name: 'Paris', o: fly, label: 'Museum'}]} /></AbsoluteFill>
        <div style={{position: 'absolute', left: 260, right: 260, top: 860, opacity: ramp(f, P(L, 'e02', 0.3), P(L, 'e02', 0.36))}}>
          <div style={{height: 10, borderRadius: 5, background: '#2a2d36'}}><div style={{width: `${fly * 100}%`, height: 10, borderRadius: 5, background: GOLDL}} /></div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: F.head, fontWeight: 900, fontSize: 28, color: CHAMP}}><span>LEAVES HIS WALL</span><span style={{color: GOLDL}}>NAIL-TO-NAIL COVER</span><span>BACK ON THE NAIL</span></div></div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: dock}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#3a4250,#22262e 70%,#4a4a50 70%)'}} />
        <Svg>{Array.from({length: 6}).map((_, i) => <rect key={i} x={120 + i * 300} y={140} width={200} height={480} fill="#2a2e38" stroke="#111" strokeWidth={4} />)}
          <Forklift x={700} y={900} s={1.2} lift={0.6} tilt={tilt * 16} />
          <g transform={`translate(${1080 + tilt * 60},${560 + tilt * 120}) rotate(${tilt * 24})`}><Painting x={0} y={0} s={0.75} tear={tear} /></g>
          {tear > 0.5 && <circle cx={1140} cy={600} r={60 + (f % 15) * 4} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - (f % 15) / 15} />}</Svg>
        <Big at={P(L, 'e02', 0.88)} y={120} text="Through the canvas." size={84} color={T.red} />
      </AbsoluteFill>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 the 2006 case (real; no likeness shown)
const Wynn: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const hole = ramp(f, P(L, 'e03', 0.35), P(L, 'e03', 0.42));
  const rep = ramp(f, A(L, 'e04'), A(L, 'e04', 16)); const sold = ramp(f, A(L, 'e04b'), A(L, 'e04b', 16));
  return (
    <AbsoluteFill>
      <LuxBg seed="wy" spot={[[700, 420]]} />
      <Svg><g transform={`translate(${700 - sold * 120},460) scale(${1 - sold * 0.2})`}><Painting x={0} y={0} s={1.05} variant="abstract" tear={hole * (1 - ramp(f, P(L, 'e04', 0.2), P(L, 'e04', 0.5)))} /></g></Svg>
      <div style={{position: 'absolute', left: 1160, top: 170, width: 680}}>
        <div style={{opacity: ramp(f, A(L, 'e03', 6), A(L, 'e03', 20)), fontFamily: F.head, fontWeight: 900, fontSize: 92, color: T.text}}>2006</div>
        <div style={{opacity: ramp(f, P(L, 'e03', 0.1), P(L, 'e03', 0.18)), fontFamily: F.head, fontWeight: 800, fontSize: 34, color: CHAMP, marginTop: 8}}>A Picasso, <i>Le Rêve</i>, already agreed for sale</div>
        <div style={{opacity: ramp(f, P(L, 'e03', 0.36), P(L, 'e03', 0.42)), fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.red, marginTop: 20}}>An accidental elbow</div>
        <div style={{opacity: ramp(f, P(L, 'e03', 0.6), P(L, 'e03', 0.66)), fontFamily: F.head, fontWeight: 900, fontSize: 64, color: GOLDL, marginTop: 20}}>≈ $54M claim</div>
        <div style={{opacity: ramp(f, P(L, 'e03', 0.78), P(L, 'e03', 0.84)), fontFamily: F.head, fontWeight: 800, fontSize: 30, color: CHAMP, marginTop: 6}}>Lloyd's insurers · settled out of court</div>
        <div style={{opacity: rep, marginTop: 34, display: 'flex', gap: 30}}>
          <div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: CHAMP}}>REPAIR</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.green}}>≈ $90,000</div></div>
          <div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: CHAMP}}>REAL LOSS</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.red}}>VALUE</div></div></div>
        <div style={{opacity: sold, marginTop: 30, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>Sold 2013 · <span style={{color: GOLDL}}>$155M</span></div>
      </div>
      <div style={{position: 'absolute', left: 300, top: 870, opacity: 0.7, fontFamily: F.body, fontSize: 20, color: T.muted}}>Painting shown as an abstract stand-in, not the real artwork</div>
      <RealTag text="REAL CASE" /><Src text="New York Times; court filings reported 2007; Reuters 2013" at={P(L, 'e03', 0.6)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 Blue Harbor claim + exclusions
const Repair: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ex = ['Wear and tear', 'Fading', 'Insects', 'Bad restorations', 'A fake'];
  return (
    <AbsoluteFill>
      <LuxBg seed="rp" />
      <Svg><Painting x={480} y={470} s={0.9} tear={1 - ramp(f, A(L, 'e05', 10), P(L, 'e05', 0.3))} /></Svg>
      <Card x={1000} y={170} w={760} at={A(L, 'e05', 20)} kicker="Blue Harbor · the claim" title="">
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}><span>Restoration</span><span style={{color: T.green}}>$200,000</span></div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text, marginTop: 12, opacity: ramp(f, P(L, 'e05', 0.28), P(L, 'e05', 0.34))}}><span>Lost value</span><span style={{color: T.green}}>$5,000,000</span></div>
      </Card>
      {ex.map((t, i) => { const o = ramp(f, P(L, 'e05', 0.55 + i * 0.08), P(L, 'e05', 0.6 + i * 0.08), easeOutBack); return <div key={i} style={{position: 'absolute', left: 1000 + (i % 2) * 380, top: 520 + Math.floor(i / 2) * 110, opacity: clamp01(o), padding: '14px 26px', borderRadius: 14, background: '#1a0c0e', border: `2px solid ${T.red}`, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text}}>✕ {t}</div>; })}
      <div style={{position: 'absolute', left: 1000, top: 470, opacity: ramp(f, P(L, 'e05', 0.5), P(L, 'e05', 0.55)), fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: T.red}}>NOT COVERED</div>
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

const Excl: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items: [React.ReactNode, string, string][] = [[<Watch key="w" x={0} y={0} s={1.1} />, 'WATCHES', '$1.2M'], [<Gem key="g" x={0} y={0} s={1.4} />, 'JEWELRY', '$3.5M'], [<WineRack key="r" x={0} y={0} s={0.8} />, 'WINE CELLAR', '$2M'], [<ClassicCar key="c" x={0} y={30} s={0.8} />, 'CLASSIC CARS', '$6M']];
  return (
    <AbsoluteFill>
      <LuxBg seed="ex" dust={60} />
      <Svg>{items.map(([n], i) => { const t = ramp(f, P(L, 'e05b', 0.08 + i * 0.12), P(L, 'e05b', 0.14 + i * 0.12), easeOutBack); return <g key={i} transform={`translate(${300 + i * 440},${470 + Math.sin(f / 22 + i) * 8}) scale(${clamp01(t)})`}>{n}</g>; })}</Svg>
      {items.map(([, lb, v], i) => { const t = ramp(f, P(L, 'e05b', 0.6 + i * 0.06), P(L, 'e05b', 0.64 + i * 0.06)); return <div key={i} style={{position: 'absolute', left: 300 + i * 440 - 170, width: 340, top: 650, textAlign: 'center', opacity: ramp(f, P(L, 'e05b', 0.1 + i * 0.12), P(L, 'e05b', 0.16 + i * 0.12))}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text}}>{lb}</div>
        <div style={{display: 'inline-block', marginTop: 10, padding: '8px 18px', borderRadius: 10, opacity: t, background: GOLDL, color: '#14100a', fontFamily: F.head, fontWeight: 900, fontSize: 24}}>LISTED · AGREED {v}</div></div>; })}
      <Statement text="Each item listed. Each value agreed." at={P(L, 'e05b', 0.6)} y={130} size={60} hi={['listed.', 'agreed.']} />
      <CaseTag /><Ill text="Illustrative values · Julian Crane is fictional" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 the rainy night
const Night: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const drive = ramp(f, P(L, 'f01', 0.3), P(L, 'f01', 0.55)); const hit = f > P(L, 'f01', 0.55);
  const after = ramp(f, P(L, 'f01', 0.65), P(L, 'f01', 0.75));
  return (
    <AbsoluteFill>
      <Horizon top="#060a14" mid="#121a2c" ground="#1a1e26" gy={700} seed="nt" />
      <Svg><rect x={0} y={700} width={1920} height={380} fill="#22262e" /><line x1={0} y1={860} x2={1920} y2={860} stroke="#e8d38a" strokeWidth={6} strokeDasharray="40 30" opacity={0.6} />
        <g transform="translate(1260,700)"><rect x={-14} y={-320} width={28} height={320} fill="#2a2d36" /><rect x={-40} y={-440} width={80} height={180} rx={14} fill="#111" stroke="#333" strokeWidth={4} />
          <circle cy={-410} r={24} fill={'#ff3a3a'} /><circle cy={-350} r={24} fill="#3a2a10" /><circle cy={-290} r={24} fill="#0f2a1a" /><circle cy={-410} r={70} fill="rgba(255,58,58,0.18)" /></g>
        <Car x={200 + drive * 1000} y={900} s={1} c="#2e6f6a" sport dent={hit ? 1 : 0} />
        <Car x={1400} y={800} s={0.9} c="#9a9aa4" flip dent={hit ? 1 : 0} />
        {hit && <circle cx={1300} cy={830} r={80 + ((f - P(L, 'f01', 0.55)) * 8) % 200} fill="none" stroke="#fff" strokeWidth={5} opacity={clamp01(1 - (f - P(L, 'f01', 0.55)) / 30)} />}
        <Rain n={180} o={0.7} slant={0.15} speed={1.4} /></Svg>
      <AbsoluteFill style={{opacity: hit ? Math.max(0, 0.6 - (f - P(L, 'f01', 0.55)) / 20) : 0, background: '#fff'}} />
      <AbsoluteFill style={{opacity: after, background: 'rgba(6,8,14,0.8)'}}>
        <Person x={960} y={980} s={0.6} look={SURGEON} pose="down" mouth="flat" brow="worry" seed={8} />
        <NameTag x={960} y={520} at={P(L, 'f01', 0.75)} name="A surgeon" sub="may never operate again" color={T.red} />
      </AbsoluteFill>
      <NameTag x={200 + drive * 1000} y={720} at={A(L, 'f01', 30)} out={P(L, 'f01', 0.5)} name="Max" sub="Julian's son" />
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 the lawsuit
const Suit: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const verdict = P(L, 'f02', 0.3); const stat = ramp(f, P(L, 'f02', 0.6), P(L, 'f02', 0.66)); const life = ramp(f, A(L, 'f02b'), A(L, 'f02b', 16));
  return (
    <AbsoluteFill>
      <LuxBg seed="su" tint="180,120,90" />
      <AbsoluteFill style={{opacity: 1 - life}}>
        <Svg><Doc x={460} y={520} w={420} h={560} title="COMPLAINT" lines={9} rot={-4} /><Gavel x={1500} y={760} s={1.3} hit={ramp(f, verdict - 6, verdict)} /></Svg>
        <div style={{position: 'absolute', left: 300, top: 360, opacity: ramp(f, A(L, 'f02', 10), A(L, 'f02', 24)), fontFamily: F.head, fontWeight: 900, fontSize: 38, color: '#1b1a22', lineHeight: 1.5, transform: 'rotate(-4deg)'}}>Defendants:<br /><span style={{background: '#ffe08a'}}>Max Crane</span><br /><span style={{background: '#ffe08a', opacity: ramp(f, P(L, 'f02', 0.15), P(L, 'f02', 0.2))}}>Julian Crane (owner)</span></div>
        <div style={{position: 'absolute', left: 900, top: 220, opacity: ramp(f, verdict, verdict + 8)}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: CHAMP}}>JURY AWARD</div>
          <Counter f0={verdict} f1={verdict + 40} to={38000000} fmt={(v) => '$' + commas(v)} style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, textShadow: '0 0 40px rgba(255,93,93,0.5)'}} /></div>
        <div style={{position: 'absolute', left: 900, top: 470, opacity: stat * (1 - life), padding: '20px 30px', borderRadius: 16, background: 'rgba(7,8,12,0.75)', border: `2px solid ${GOLDL}66`}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: GOLDL}}>49 verdicts &gt; $100M</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, color: CHAMP}}>against companies in 2024 alone</div></div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: life}}>
        <Person x={420} y={1000} s={0.6} look={SURGEON} pose="down" mouth="flat" brow="worry" seed={9} />
        {[['Lifetime of lost earnings', '$$$$'], ['Medical costs', '$$$'], ['Pain and suffering', '$$$']].map(([t, v], i) => { const o = ramp(f, P(L, 'f02b', 0.3 + i * 0.18), P(L, 'f02b', 0.35 + i * 0.18), easeOutBack); return <div key={i} style={{position: 'absolute', left: 860, top: 260 + i * 170, width: 900, opacity: clamp01(o), display: 'flex', justifyContent: 'space-between', padding: '24px 34px', borderRadius: 16, background: 'rgba(14,18,28,0.85)', border: `2px solid ${GOLDL}55`, fontFamily: F.head, fontWeight: 900, fontSize: 42, color: T.text}}><span>{t}</span><span style={{color: GOLDL}}>{v}</span></div>; })}
      </AbsoluteFill>
      <CaseTag /><Src text="Marathon Strategies, Corporate Verdicts Go Thermonuclear 2025" at={P(L, 'f02', 0.65)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 the liability tower
const Layers: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const fill = ramp(f, P(L, 'f03', 0.2), P(L, 'f03', 0.75)) * 0.75; // 38 of 51 ≈ 0.745 by height share below
  const bank = ramp(f, A(L, 'f04'), A(L, 'f04', 16));
  const def = ramp(f, P(L, 'f03', 0.78), P(L, 'f03', 0.86));
  return (
    <AbsoluteFill>
      <LuxBg seed="ly" />
      <Svg>
        <LiabTower x={760} y={960} w={520} p={ramp(f, 0, P(L, 'f03', 0.25))} fill={fill} heights={[120, 560]}
          layers={[{label: 'CAR POLICY', amt: 1, c: '#5a7aa6', sub: '$1M'}, {label: 'UMBRELLA', amt: 50, c: '#b8903e', sub: '$50M'}]} />
        <g opacity={def}><rect x={1060} y={280} width={300} height={90} rx={14} fill="#0c0f16" stroke={T.cyan} strokeWidth={4} /><text x={1210} y={336} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.cyan}>+ LAWYERS</text></g>
      </Svg>
      <div style={{position: 'absolute', left: 1100, top: 560, opacity: ramp(f, P(L, 'f03', 0.25), P(L, 'f03', 0.3))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: CHAMP}}>VERDICT</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.red}}>$38M</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, opacity: ramp(f, P(L, 'f03', 0.3), P(L, 'f03', 0.4))}}>car policy pays <b style={{color: T.green}}>$1M</b></div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, opacity: ramp(f, P(L, 'f03', 0.5), P(L, 'f03', 0.6))}}>umbrella pays <b style={{color: T.green}}>$37M</b></div>
      </div>
      <div style={{position: 'absolute', left: 1100, top: 840, opacity: bank, padding: '16px 28px', borderRadius: 14, background: 'rgba(69,217,138,0.12)', border: `2px solid ${T.green}`, fontFamily: F.head, fontWeight: 900, fontSize: 40, color: T.text}}>Julian's bank account: <span style={{color: T.green}}>$0</span> <span style={{color: T.muted, fontSize: 30}}>· this time</span></div>
      <CaseTag /><Ill />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 why the tower matters / harder to buy
const Why: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const harder = ramp(f, A(L, 'f05'), A(L, 'f05', 16));
  const slice = ramp(f, P(L, 'f04b', 0.1), P(L, 'f04b', 0.35));
  const stack = ramp(f, P(L, 'f04b', 0.55), B(L, 'f04b'));
  return (
    <AbsoluteFill>
      <LuxBg seed="wh" />
      <AbsoluteFill style={{opacity: 1 - harder}}>
        <Svg><g transform={`translate(${-slice * 60},0)`}><Estate x={500} y={760} s={0.8} kind="villa" /></g><g transform={`translate(${slice * 60},${slice * 20})`}><Estate x={560} y={760} s={0.8} kind="villa" o={0.0} /></g>
          {slice > 0 && <line x1={500} y1={440} x2={500} y2={800} stroke={T.red} strokeWidth={6} strokeDasharray="14 10" opacity={slice} />}
          <LiabTower x={1400} y={940} w={420} p={1} heights={[60, 150, 150, 150, 150]} layers={[{label: 'BASE', amt: 1, c: '#5a7aa6'}, {label: 'UMBRELLA', amt: 25, c: '#b8903e', sub: '$25M'}, {label: 'EXCESS', amt: 25, c: '#c99a3e', sub: '$25M'}, {label: 'EXCESS', amt: 25, c: '#d9b46a', sub: '$25M'}, {label: 'EXCESS', amt: 25, c: '#e8c77a', sub: '$25M'}].slice(0, 1 + Math.ceil(stack * 4))} /></Svg>
        <Statement text="Sell homes. Hand over part of a business." at={P(L, 'f04b', 0.12)} out={P(L, 'f04b', 0.5)} y={120} size={54} hi={['homes.', 'business.']} hiColor={T.red} />
        <Big at={P(L, 'f04b', 0.55)} y={110} text="Up to $100M+" sub="personal umbrellas · more layers on top" size={84} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: harder}}>
        <Svg><path d={`M 300 800 ${Array.from({length: 20}).map((_, i) => `L ${300 + i * 60} ${800 - Math.pow(i / 19, 2) * 520 * ramp(f, A(L, 'f05'), P(L, 'f05', 0.4)) + Math.sin(i) * 10}`).join(' ')}`} stroke={T.red} strokeWidth={10} fill="none" strokeLinejoin="round" /></Svg>
        <div style={{position: 'absolute', left: 300, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.text}}>Umbrella prices <span style={{color: T.red}}>↑</span></div>
        <div style={{position: 'absolute', left: 1080, top: 380, width: 640, opacity: ramp(f, P(L, 'f05', 0.45), P(L, 'f05', 0.52)), transform: 'rotate(2deg)', padding: '30px 36px', background: '#f7f1e2', borderRadius: 10, boxShadow: '0 20px 50px rgba(0,0,0,0.4)'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: '#8a6a2a'}}>APPLICATION · EXCESS LIABILITY</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 38, color: '#1b1a22', marginTop: 14}}>Limit above $5,000,000?</div>
          <div style={{fontFamily: F.body, fontSize: 28, color: '#3a2a20', marginTop: 10}}>☐ Proof of net worth attached</div></div>
        <Statement text="The richer the defendant, the bigger the number." at={P(L, 'f05', 0.72)} y={880} size={52} hi={['richer', 'bigger']} />
      </AbsoluteFill>
      <Src text="WTW 2025 (umbrella pricing); Chubb (limits up to $100M)" at={P(L, 'f04b', 0.6)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 household staff
const Staff: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const team: [any, string][] = [[CHEF, 'CHEF'], [DRIVER, 'DRIVER'], [NANNY, 'NANNY'], [GUARD, 'GUARD'], [CREW, 'YACHT CREW']];
  const pol = ramp(f, P(L, 'g01', 0.55), P(L, 'g01', 0.65));
  return (
    <AbsoluteFill>
      <LuxBg seed="st" />
      {team.map(([lk, t], i) => { const o = ramp(f, P(L, 'g01', 0.05 + i * 0.07), P(L, 'g01', 0.1 + i * 0.07), easeOut); return <AbsoluteFill key={i} style={{opacity: o}}>
        <Person x={300 + i * 330} y={960 + (1 - o) * 30} s={0.44} look={lk} pose={i === 4 ? 'wave' : 'down'} mouth="smile" seed={20 + i} />
        <div style={{position: 'absolute', left: 300 + i * 330 - 120, width: 240, top: 990, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 26, color: CHAMP}}>{t}</div>
        <div style={{position: 'absolute', left: 300 + i * 330 - 30, top: 470, width: 60, height: 60, borderRadius: 30, background: T.red, opacity: ramp(f, P(L, 'g01', 0.42 + i * 0.02), P(L, 'g01', 0.46 + i * 0.02)), fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#fff', textAlign: 'center', lineHeight: '60px'}}>!</div>
      </AbsoluteFill>; })}
      <div style={{position: 'absolute', left: 0, width: 1920, top: 140, textAlign: 'center', opacity: pol, display: 'flex', justifyContent: 'center', gap: 30}}>
        {["WORKERS' COMPENSATION", 'EMPLOYMENT PRACTICES LIABILITY'].map((t) => <div key={t} style={{padding: '18px 30px', borderRadius: 14, background: 'rgba(14,18,28,0.9)', border: `2px solid ${GOLDL}`, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text}}>{t}</div>)}</div>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 the pool party
const Guests: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const slip = ramp(f, P(L, 'g01b', 0.5), P(L, 'g01b', 0.58)); const leave = ramp(f, P(L, 'g01b', 0.65), P(L, 'g01b', 0.9));
  return (
    <AbsoluteFill>
      <Horizon top="#0c1430" mid="#2a2a5a" ground="#d8cdb8" gy={760} stars={60} seed="gs" />
      <Svg><Estate x={1500} y={760} s={1} kind="cliff" lit={1} /><rect x={200} y={820} width={900} height={120} rx={20} fill="#3fb0d0" stroke="#111" strokeWidth={5} />
        {Array.from({length: 14}).map((_, i) => <g key={i}><line x1={100 + i * 140} y1={0} x2={100 + i * 140 + 70} y2={40} stroke="#e8d38a" strokeWidth={2} /><circle cx={100 + i * 140 + 70} cy={40} r={9} fill={['#ffd38a', '#ff9ab0', '#9ad0ff'][i % 3]} opacity={0.6 + 0.4 * Math.sin(f / 8 + i)} /></g>)}
        <Car x={1600 + leave * 500} y={1000} s={0.8} c="#3a3a44" /></Svg>
      {Array.from({length: 16}).map((_, i) => <Person key={i} x={120 + i * 115 + (random('g' + i) - 0.5) * 30} y={800 + (i % 3) * 14} s={0.2 + random('gs' + i) * 0.04} look={{top: ['#c94a5a', '#2e6f6a', '#e0b860', '#5a7aa6', '#8a6cc8'][i % 5], outfit: i % 2 ? 'dress' : 'suit', hair: (['short', 'long', 'bun', 'curly'] as const)[i % 4], skin: ['#f3c09a', '#c98d66', '#8a5a3e', '#e9b892'][i % 4]}} pose={i % 4 === 0 ? 'hold' : 'down'} seed={i} flip={i % 2 === 0} />)}
      <AbsoluteFill style={{transform: `rotate(${slip * -70}deg)`, transformOrigin: '1180px 900px'}}><Person x={1180} y={900} s={0.24} look={{top: '#ffd38a', outfit: 'dress', hair: 'long'}} pose="wave" mouth="o" seed={30} /></AbsoluteFill>
      <Big at={A(L, 'g01b', 10)} out={P(L, 'g01b', 0.5)} y={120} text="300 guests · open bar" size={76} color="#ff9ab0" />
      <Statement text="The host shares the blame." at={P(L, 'g01b', 0.75)} y={120} size={64} hi={['blame.']} hiColor={T.red} />
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 cyber wire fraud
const Cyber: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const wire = ramp(f, P(L, 'g02', 0.22), P(L, 'g02', 0.36)); const crim = ramp(f, P(L, 'g02', 0.36), P(L, 'g02', 0.42));
  const lim = ramp(f, P(L, 'g02', 0.45), P(L, 'g02', 0.65)); const stat = ramp(f, P(L, 'g02', 0.72), P(L, 'g02', 0.78));
  return (
    <AbsoluteFill>
      <LuxBg seed="cy" tint="111,214,255" />
      <AbsoluteFill style={{opacity: 1 - stat}}>
        <Person x={330} y={1000} s={0.55} look={ASSIST} pose="type" mouth={crim > 0.5 ? 'o' : 'flat'} seed={11} />
        <div style={{position: 'absolute', left: 620, top: 160, width: 760, padding: 30, borderRadius: 18, background: '#f4f6fa', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', opacity: ramp(f, A(L, 'g02', 6), A(L, 'g02', 20))}}>
          <div style={{fontFamily: F.body, fontWeight: 700, fontSize: 24, color: '#3a3a44'}}>From: <span style={{color: crim > 0.5 ? T.red : '#1b2230'}}>{crim > 0.5 ? 'j.morrison@law-partners-llp.co ⚠' : 'J. Morrison, Esq.'}</span></div>
          <div style={{fontFamily: F.body, fontWeight: 700, fontSize: 24, color: '#3a3a44', marginTop: 6}}>Subject: URGENT – closing funds today</div>
          <div style={{height: 2, background: '#dde', margin: '16px 0'}} />
          <div style={{fontFamily: F.body, fontSize: 28, color: '#1b2230', lineHeight: 1.4}}>Please wire <b>$3,400,000</b> to the new escrow account below before 4 pm.</div>
        </div>
        <Svg>{wire > 0 && Array.from({length: 18}).map((_, i) => { const t = clamp01(wire * 1.6 - i * 0.04); return <g key={i} opacity={t < 1 ? 1 : 0} transform={`translate(${1000 + t * 900 + i * 8},${640 - t * 200 + Math.sin(i) * 40})`}><rect x={-40} y={-18} width={80} height={36} rx={4} fill="#7fbf7a" stroke="#111" strokeWidth={3} /></g>; })}</Svg>
        <Stamp x={1000} y={620} at={P(L, 'g02', 0.37)} text="CRIMINAL" size={70} />
        <Card x={1180} y={680} w={600} at={P(L, 'g02', 0.46)} kicker="Personal cyber policy" title="Stolen-funds limit">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{width: 500 * 0.1 * lim, height: 30, background: T.green, borderRadius: 6}} /><div style={{width: 500 * 0.9 * lim, height: 30, background: 'rgba(255,93,93,0.4)', borderRadius: 6}} /></div>
          <div style={{fontFamily: F.body, fontSize: 22, color: CHAMP, marginTop: 8}}>often far smaller than the loss</div></Card>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: stat}}>
        <Svg>{Array.from({length: 10}).map((_, i) => <g key={i} transform={`translate(${410 + i * 122},560)`} opacity={ramp(f, P(L, 'g02', 0.76) + i * 3, P(L, 'g02', 0.76) + i * 3 + 8)}><circle cy={-60} r={34} fill={i < 4 ? T.red : '#4a5a74'} /><rect x={-36} y={-20} width={72} height={110} rx={30} fill={i < 4 ? T.red : '#4a5a74'} /></g>)}</Svg>
        <Big at={P(L, 'g02', 0.76)} y={160} text="Nearly 4 in 10" sub="wealthy North Americans had no cyber insurance" size={100} color={T.red} />
        <Src text="Chubb 2026 survey of wealthy North Americans" at={P(L, 'g02', 0.78)} />
      </AbsoluteFill>
      <CaseTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 kidnap & ransom
const Kidnap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const red = ramp(f, P(L, 'g03', 0.55), P(L, 'g03', 0.8)); const tgt = ramp(f, A(L, 'g03b'), A(L, 'g03b', 20));
  return (
    <AbsoluteFill>
      <LuxBg seed="kr" tint="120,120,140" spot={[[960, 420]]} />
      <Svg><Folder x={960} y={560} s={2.2} label="K & R" c="#8a6a3a" /></Svg>
      <div style={{position: 'absolute', left: 700, top: 420, width: 520}}>{Array.from({length: 5}).map((_, i) => <div key={i} style={{height: 26, margin: '14px 0', borderRadius: 4, background: '#111', width: `${(60 + (i * 17) % 40) * clamp01(red * 5 - i)}%`}} />)}</div>
      <Stamp x={1340} y={340} at={P(L, 'g03', 0.6)} text="CONFIDENTIAL" size={56} />
      <Big at={A(L, 'g03', 6)} out={P(L, 'g03', 0.5)} y={120} text="Kidnap & ransom insurance" sub="developed in the Lloyd's market" size={72} />
      <Statement text="Kept secret, even from the people it covers." at={P(L, 'g03', 0.55)} out={A(L, 'g03b', -4)} y={120} size={56} hi={['secret,']} />
      <Svg><g opacity={tgt}>{[0, 1, 2].map((k) => <circle key={k} cx={960} cy={560} r={120 + k * 90 + Math.sin(f / 8) * 6} fill="none" stroke={T.red} strokeWidth={6} opacity={0.7 - k * 0.2} />)}<line x1={960} y1={340} x2={960} y2={780} stroke={T.red} strokeWidth={4} /><line x1={740} y1={560} x2={1180} y2={560} stroke={T.red} strokeWidth={4} /></g></Svg>
      <Statement text="Knowing about the policy could make a family a target." at={A(L, 'g03b', 4)} y={860} size={46} hi={['target.']} hiColor={T.red} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 prevention
const Prevent: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items = ['Background checks', 'Professional drivers', 'Cameras', 'Two people approve every big transfer'];
  return (
    <AbsoluteFill>
      <LuxBg seed="pv" tint="69,217,138" />
      <Statement text="The strongest protection is prevention." at={A(L, 'g04', 4)} y={110} size={62} hi={['prevention.']} hiColor={T.green} />
      {items.map((t, i) => { const o = ramp(f, P(L, 'g04', 0.25 + i * 0.12), P(L, 'g04', 0.3 + i * 0.12), easeOutBack); return <div key={i} style={{position: 'absolute', left: 420, top: 300 + i * 130, opacity: clamp01(o), transform: `translateX(${(1 - clamp01(o)) * -60}px)`, display: 'flex', alignItems: 'center', gap: 30}}>
        <div style={{width: 80, height: 80, borderRadius: 40, background: T.green, color: '#07130c', fontFamily: F.head, fontWeight: 900, fontSize: 50, textAlign: 'center', lineHeight: '80px'}}>✓</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>{t}</div></div>; })}
      <Statement text="The cheapest claim is the one that never happens." at={P(L, 'g04', 0.8)} y={860} size={50} hi={['never']} hiColor={T.green} />
    </AbsoluteFill>
  );
};

export const SCENES2: Record<string, React.FC<SP>> = {paint: Paint, travel: Travel, wynn: Wynn, repair: Repair, excl: Excl, night: Night, suit: Suit, layers: Layers, why: Why, staff: Staff, guests: Guests, cyber: Cyber, kidnap: Kidnap, prevent: Prevent};
export const _s2 = [Depth, Laptop, Plane, Cash, Estate, JULIAN, MAX, io, Ill];
