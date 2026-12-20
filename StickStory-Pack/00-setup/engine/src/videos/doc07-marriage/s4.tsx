// doc07 chapter 8 (How Agriculture Transformed Relationships) + chapter 9 (When Marriage Became Connected to Property).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, clamp01, Counter} from '../../doc/lib';
import {Appear, Statement, DarkBg, Stamp, Chip} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth, LightPool} from '../../doc/cine';
import {Steppe, PAL, mixPal, Fire, Hut, Beast, LOOK, ReconTag, Tree, BabyProp, Trail} from '../../doc/ice';
import {FlatMap, LonLat} from '../../doc/Globe';
import {pop} from '../../doc/ins';
import {EvTag, AMA, TEO, NEO_KID, NEO_GIRL, MudHouse, Village, Field, Goat, Cow, Quern, Tooth, Heart, INK} from '../../doc/mar';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, NoChip, Card, Svg} from './common';

const NEO: typeof PAL.day = {top: '#6a9ad0', bot: '#e8e0c0', far: '#9aa0a8', snow: '#e8e4dc', mid: '#8a9a58', ground: '#a8905a', grass: '#b8a868', sun: '#fff6d8', light: '#fff0c8'};
const WARM = ['#6a5534', '#4a3a24'] as [string, string];

// ---------------------------------------------------------------- CH8 the ice melts
export const Thaw: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, A(L, 'h01', 20), B(L, 'h02'), (x) => x); const yr = Math.round(20000 - t * 8000);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.05], [d, 960, 560, 1.12]]} layers={[
        {depth: 0.2, node: <Steppe pal={mixPal(mixPal(PAL.day, {...PAL.day, ground: '#dfe6ee', grass: '#e8eef4', mid: '#b8c4d0'}, 0.7), NEO, t)} seed="th" sun={[1600, 260, 32]} snowField={1 - t} clouds={0.6}>
          <g opacity={1 - t}><Beast kind="mammoth" x={1300} y={720} s={0.3} walk={0.4} /><Beast kind="mammoth" x={1500} y={730} s={0.24} walk={0.4} seed={2} /></g>
          {Array.from({length: 10}).map((_, i) => { const s = clamp01(t * 1.6 - i * 0.06) * (0.4 + (i % 3) * 0.12); return s > 0 ? <Tree key={i} x={120 + i * 190} y={760 + (i % 2) * 30} s={s} seed={i} /> : null; })}
        </Steppe>},
      ]} />
      <div style={{position: 'absolute', right: 120, top: 200, textAlign: 'right'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>YEARS AGO</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, lineHeight: 1}}>{yr.toLocaleString('en-US')}</div></div>
      {['GLACIERS RETREAT', 'SEA LEVELS RISE', 'FORESTS SPREAD', 'MAMMOTHS DISAPPEAR'].map((x, i) => <Appear key={x} at={P(L, 'h02', 0.02 + i * 0.22)}><Chip x={140} y={230 + i * 66} text={x} color={T.cyan} size={28} /></Appear>)}
      <Lower at={A(L, 'h01', 4)} out={A(L, 'h02', -4)} kicker="≈ 20,000 years ago" text="the ice reached its maximum" color={T.cyan} y={160} />
      <EvTag kind="arch" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 out of Africa
export const MapScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a = A(L, 'h03', 0);
  const pr = (k: number) => clamp01((f - a - k * 40) / 60);
  const AF: LonLat = [36, 2];
  return (
    <AbsoluteFill>
      <FlatMap scale={260} focus={[30, 20]} at={[900, 520]} landColor={WARM} ocean="#0b1622" edge="rgba(240,210,160,0.35)" lights={0}
        arcs={[{from: AF, to: [45, 30], p0: 0, p1: pr(0), color: T.gold, width: 3},
          {from: [45, 30], to: [100, 30], p0: 0, p1: pr(1), color: T.gold, width: 3, label: 'Asia'},
          {from: [45, 30], to: [15, 48], p0: 0, p1: pr(1.5), color: T.gold, width: 3, label: 'Europe'},
          {from: [100, 15], to: [135, -25], p0: 0, p1: pr(2), color: T.gold, width: 3, label: 'Australia'},
          {from: [120, 55], to: [-160, 62], p0: 0, p1: pr(3), color: '#ff9a6a', width: 3, lift: 0.1},
          {from: [-150, 60], to: [-100, 40], p0: 0, p1: pr(3.6), color: '#ff9a6a', width: 3, label: 'the Americas'}]}>
        {(proj) => { const [x, y] = proj(AF); return <g><circle cx={x} cy={y} r={20 + Math.sin(f / 8) * 4} fill={T.gold} opacity={0.5} /><text x={x - 40} y={y + 60} fontFamily={F.head} fontWeight={900} fontSize={26} fill="#fff">Africa</text></g>; }}
      </FlatMap>
      <Lower at={a + 6} kicker="over tens of thousands of years" text="humans spread across the world" color={T.gold} y={160} />
      <EvTag kind="arch" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 farming begins
export const Farm: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const grow = ramp(f, A(L, 'h05', 0), P(L, 'h05', 0.6)); const world = ramp(f, A(L, 'h06', -6), A(L, 'h06', 14));
  const fc = ramp(f, A(L, 'h04', 20), P(L, 'h04', 0.8));
  const sites: [string, LonLat][] = [['China', [113, 33]], ['New Guinea', [144, -6]], ['Mexico', [-99, 19]], ['Andes', [-72, -13]], ['Africa', [8, 12]]];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - grow * (1 - world)}}>
        <FlatMap scale={world > 0 ? 260 : 900 + fc * 300} focus={world > 0 ? [20, 15] : [40, 33]} at={[960, 560]} landColor={WARM} ocean="#0b1622" edge="rgba(240,210,160,0.35)" lights={0}>
          {(proj) => <g>
            {world === 0 && (() => { const pts: LonLat[] = [[35, 31], [36, 36], [40, 37.5], [44, 36.5], [47, 33], [48, 30.5]]; const d2 = pts.map((p, i) => (i ? 'L ' : 'M ') + proj(p).join(' ')).join(' ');
              return <path d={d2} stroke="#7fd06a" strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55 * fc} pathLength={1} strokeDasharray={`${fc} 1`} />; })()}
            {world > 0 && sites.map(([n, p], i) => { const [x, y] = proj(p); const t = ramp(f, P(L, 'h06', 0.15 + i * 0.13), P(L, 'h06', 0.2 + i * 0.13)); return <g key={n} opacity={t}>
              <circle cx={x} cy={y} r={14 + Math.sin(f / 8 + i) * 3} fill="#7fd06a" stroke={INK} strokeWidth={3} /><text x={x + 18} y={y - 14} fontFamily={F.head} fontWeight={900} fontSize={24} fill="#fff">{n}</text></g>; })}
            {world > 0 && (() => { const [x, y] = proj([40, 34]); return <circle cx={x} cy={y} r={16} fill="#7fd06a" stroke={INK} strokeWidth={3} />; })()}
          </g>}
        </FlatMap>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: grow * (1 - world)}}>
        <Steppe pal={NEO} seed="fm" sun={[1600, 240, 32]} clouds={0.5} snowField={0}>
          <Field x={140} y={830} w={900} rows={5} grow={grow} seed="fm1" /><Field x={1100} y={860} w={680} rows={4} grow={grow * 0.9} seed="fm2" />
          <Goat x={1300} y={810} s={0.5} seed={1} /><Goat x={1480} y={815} s={0.45} wool c="#efe8da" seed={2} flip /><Goat x={1640} y={812} s={0.42} seed={3} />
        </Steppe>
        <Person x={600} y={1000} s={0.34} look={TEO} pose="hold" seed={1} />
      </AbsoluteFill>
      <Lower at={A(L, 'h04', 10)} out={A(L, 'h05', -4)} kicker="≈ 11,500–12,000 years ago" text="the Fertile Crescent" color="#7fd06a" y={160} />
      {['WILD WHEAT', 'BARLEY', 'SHEEP', 'GOATS'].map((t, i) => <Appear key={t} at={P(L, 'h05', 0.05 + i * 0.2)} out={A(L, 'h06', -6)}><Chip x={330 + i * 420} y={200} text={t} color="#7fd06a" size={30} center /></Appear>)}
      <Lower at={A(L, 'h06', 6)} kicker="independently, several times" text="farming appeared around the world" color="#7fd06a" y={160} />
      <EvTag kind="arch" at={4} />
      <Src at={A(L, 'h04', 20)} text="Zeder 2011; Larson et al., PNAS 2014" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 camps become villages
export const VillageScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const v = ramp(f, A(L, 'h09', 0), B(L, 'h09'), easeOut); const big = ramp(f, A(L, 'h09b', 0), B(L, 'h09b', -10));
  const pop2 = Math.round(30 + big * 2970);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.2], [A(L, 'h09'), 960, 560, 1.0], [A(L, 'h09b'), 960, 520, 0.85], [d, 960, 500, 0.82]]} layers={[
        {depth: 0.2, node: <Steppe pal={NEO} seed="vl" sun={[1700, 220, 30]} clouds={0.6}>
          <g opacity={1 - v}>{[400, 760, 1160, 1500].map((x, i) => <Hut key={i} x={x} y={790} s={0.4} seed={i} />)}</g>
          <Village x0={260} x1={1660} y={800} n={7} s={0.75} seed="vv" p={v} />
          <g opacity={big}><Village x0={-300} x1={300} y={770} n={4} s={0.5} seed="vw" /><Village x0={1650} x1={2250} y={770} n={4} s={0.5} seed="ve" /></g>
          <Field x={-200} y={880} w={900} rows={3} seed="vf1" /><Field x={1220} y={880} w={900} rows={3} seed="vf2" />
        </Steppe>},
      ]} />
      {['A FIELD TAKES MONTHS', 'A HARVEST MUST BE STORED', 'MUD-BRICK HOUSES STAY'].map((t, i) => <Appear key={t} at={P(L, 'h08', 0.25 + i * 0.22)} out={A(L, 'h09', -4)}><Chip x={330 + i * 620} y={220} text={t} color={T.gold} size={28} center /></Appear>)}
      <Statement text="Farmers couldn't just walk away." at={A(L, 'h08', 2)} out={P(L, 'h08', 0.24)} y={160} size={58} />
      <Statement text="Camps → villages → towns" at={A(L, 'h09', 4)} out={A(L, 'h09b', -4)} y={160} size={64} hi={['villages', 'towns']} />
      <Statement text="Farming changed everything. Including love." at={A(L, 'h07', 2)} out={A(L, 'h08', -4)} y={160} size={60} hi={['love.']} hiColor="#ff8aa8" />
      <div style={{position: 'absolute', right: 120, top: 260, textAlign: 'right', opacity: big}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>PEOPLE IN ONE SETTLEMENT</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>{pop2 >= 3000 ? '1,000s' : pop2.toLocaleString('en-US')}</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, color: T.gold}}>too many to know everyone</div></div>
      <EvTag kind="arch" at={4} />
      <Src at={A(L, 'h09b', 10)} text="e.g. Çatalhöyük, Turkey (≈ 9,000 years ago)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 Ama and Teo
export const Ama: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const kids = ramp(f, P(L, 'h12', 0.65), P(L, 'h12', 0.85));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'h11'), 900, 600, 1.2], [A(L, 'h12'), 960, 560, 1.0], [d, 980, 560, 1.05]]} dof={1} layers={[
        {depth: 0.2, node: <Steppe pal={NEO} seed="am" sun={[1700, 240, 30]} clouds={0.5}>
          <Village x0={200} x1={1000} y={780} n={4} s={0.6} seed="av" /><Field x={1100} y={840} w={760} rows={4} seed="af" />
          <Goat x={1500} y={820} s={0.4} seed={4} walk={0} /><Goat x={1680} y={826} s={0.36} seed={5} flip /></Steppe>},
        {depth: 1, node: <>
          <Svg><Quern x={660} y={985} s={0.8} /></Svg>
          <Person x={560} y={985} s={0.36} look={AMA} pose="type" mouth="smile" seed={1} />
          <Person x={1300} y={985} s={0.38} look={TEO} pose="hips" mouth="smile" seed={2} flip />
          {[[860, 0.16, NEO_KID], [960, 0.2, NEO_GIRL], [1060, 0.23, NEO_KID], [1150, 0.26, NEO_GIRL], [760, 0.12, NEO_KID]].map(([x, s, l], i) => <Person key={i} x={x as number} y={990} s={s as number} look={l as any} pose={i % 2 ? 'wave' : 'down'} mouth="grin" seed={i + 4} o={kids} flip={i % 2 === 0} />)}
        </>},
      ]} />
      <Stamp x={960} y={300} at={A(L, 'h10', 10)} out={A(L, 'h11', -4)} text="≈ 9,000 YEARS AGO" color={T.gold} size={70} rot={-4} />
      <NameTag x={560} y={560} at={P(L, 'h11', 0.2)} out={A(L, 'h12', 0)} name="Ama" sub="farmer" color={T.gold} />
      <NameTag x={1300} y={540} at={P(L, 'h11', 0.25)} out={A(L, 'h12', 0)} name="Teo" sub="farmer & herder" color={T.gold} />
      <Appear at={P(L, 'h11', 0.6)} out={A(L, 'h12', 0)}><Chip x={960} y={200} text="MAYBE DISTANT DESCENDANTS OF TALI & KAEL" color="#ff8aa8" size={28} center /></Appear>
      {['GRINDS GRAIN FOR HOURS', 'WORKS THE FIELDS', '5 CHILDREN'].map((t, i) => <Appear key={t} at={P(L, 'h12', 0.05 + i * 0.3)}><Chip x={420 + i * 540} y={200} text={t} color={T.gold} size={28} center /></Appear>)}
      <ReconTag /><Ill text="Illustrative reconstruction · Ama and Teo are fictional" at={10} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 more kids, harder lives
export const Kids: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const jobs = io(f, A(L, 'h14', 0), A(L, 'h15', -6)); const bones = ramp(f, A(L, 'h15', -4), A(L, 'h15', 14));
  const hh = ramp(f, P(L, 'h15', 0.4), P(L, 'h15', 0.8), easeOut);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - bones}}>
        <Depth ks={[[0, 960, 560, 1.15], [A(L, 'h14'), 960, 540, 1.0], [d, 1000, 540, 1.05]]} layers={[
          {depth: 0.2, node: <Steppe pal={NEO} seed="kd" sun={[1600, 220, 30]} clouds={0.5}><Field x={200} y={840} w={800} rows={4} seed="kf" /><Goat x={1400} y={830} s={0.45} seed={1} /><Goat x={1580} y={835} s={0.4} seed={2} flip /></Steppe>},
          {depth: 1, node: <>
            <Person x={760} y={985} s={0.36} look={AMA} pose="hold" seed={1} prop={<BabyProp />} />
            <Person x={480} y={990} s={0.2} look={NEO_KID} pose="wave" mouth="o" seed={2} o={jobs} />
            <Person x={1120} y={990} s={0.22} look={NEO_GIRL} pose="hold" seed={3} o={jobs} />
            <Person x={1500} y={995} s={0.2} look={NEO_KID} pose="point" seed={4} o={jobs} flip />
          </>},
        ]} />
        <Svg><g opacity={io(f, A(L, 'h13', 10), A(L, 'h14', -4))} transform="translate(1250,520)"><ellipse cx={0} cy={0} rx={110} ry={36} fill="#8a6a4a" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-6} rx={90} ry={22} fill="#e8dcb8" />
          {[0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60; return <path key={i} d={`M ${-30 + i * 30} -20 q 10 -20 0 -40`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.5 * (1 - t)} transform={`translate(0,${-t * 30})`} />; })}</g></Svg>
        <Lower at={A(L, 'h13', 6)} out={A(L, 'h14', -4)} kicker="grain porridge" text="could feed a toddler earlier" color={T.gold} y={160} />
        {['SCARE BIRDS', 'FETCH WATER', 'WATCH THE GOATS'].map((t, i) => <Appear key={t} at={P(L, 'h14', 0.4 + i * 0.15)} out={A(L, 'h15', -6)}><Chip x={[480, 1120, 1500][i]} y={600} text={t} color={T.green} size={26} center /></Appear>)}
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: bones}}>
        <DarkBg tint="60,50,40" seed="kb" />
        <Svg>{[0, 1].map((k) => { const h = (k ? 300 : 340) * hh; return <g key={k} transform={`translate(${700 + k * 520},820)`}>
          <rect x={-90} y={-h} width={180} height={h} rx={14} fill={k ? '#c49a6a' : T.green} opacity={0.9} />
          <text x={0} y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>{k ? 'early farmers' : 'foragers before'}</text>
          {k === 1 && <><Tooth x={-60} y={-h - 70} s={0.5} c="#d8c89a" /><Tooth x={60} y={-h - 70} s={0.5} c="#c8b88a" /></>}</g>; })}</Svg>
        {['MORE DISEASE', 'WORSE TEETH', 'SHORTER'].map((t, i) => <Appear key={t} at={P(L, 'h15', 0.45 + i * 0.12)}><Chip x={1520} y={360 + i * 80} text={t} color={T.red} size={28} center /></Appear>)}
        <Statement text="Populations grew fast. Health often got worse." at={A(L, 'h15', 2)} y={150} size={52} />
        <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative · general trend, varies by region</div>
      </AbsoluteFill>
      <EvTag kind="arch" at={A(L, 'h15', 0)} />
      <Src at={A(L, 'h15', 10)} text="Larsen 2006; Mummert et al. 2011" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 strontium isotopes
export const Iso: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tooth = io(f, A(L, 'h17', -4), A(L, 'h18', -6)); const cem = ramp(f, A(L, 'h18', -4), A(L, 'h18', 14)); const dbt = ramp(f, P(L, 'h19', 0.45), P(L, 'h19', 0.6)); const plan = ramp(f, A(L, 'h20', 0), A(L, 'h20', 14));
  const graves = Array.from({length: 24}).map((_, i) => ({x: 340 + (i % 8) * 170, y: 420 + Math.floor(i / 8) * 170, w: i % 2 === 0, local: i % 2 === 0 ? random('iso' + i) < 0.45 : random('iso' + i) < 0.85}));
  return (
    <AbsoluteFill>
      <DarkBg tint="50,60,70" seed="is" />
      <Statement text="Something else may have shifted too." at={A(L, 'h16', 2)} out={A(L, 'h17', -4)} y={160} size={58} />
      <AbsoluteFill style={{opacity: tooth}}>
        <Svg><Tooth x={700} y={620} s={2.4} />
          {Array.from({length: 7}).map((_, i) => <rect key={i} x={1060 + i * 90} y={480} width={70} height={240} rx={8} fill={['#4a6a9a', '#5a8aaa', '#7aaa9a', '#aac07a', '#d8b05a', '#d88a4a', '#c85a4a'][i]} opacity={ramp(f, A(L, 'h17', 10) + i * 4, A(L, 'h17', 20) + i * 4)} />)}
          <text x={1370} y={790} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.text}>strontium "signature" of where you grew up</text></Svg>
        <Lower at={A(L, 'h17', 6)} kicker="chemical traces in teeth" text="strontium isotopes" color={T.cyan} y={160} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: cem * (1 - plan)}}>
        <Svg>{graves.map((g, i) => { const t = ramp(f, A(L, 'h18', 6) + i * 2, A(L, 'h18', 16) + i * 2); return <g key={i} opacity={t}>
          <ellipse cx={g.x} cy={g.y} rx={70} ry={40} fill="#4a3a2a" stroke={INK} strokeWidth={4} />
          <circle cx={g.x} cy={g.y} r={20} fill={g.local ? '#8a96a8' : (g.w ? '#ff8aa8' : T.cyan)} />
          <text x={g.x} y={g.y + 8} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={20} fill="#10141e">{g.w ? '♀' : '♂'}</text></g>; })}</Svg>
        <Lower at={A(L, 'h18', 6)} kicker="first farmers in Europe · ≈ 7,000 years ago" text="women more often from somewhere else" color="#ff8aa8" y={160} />
        <Appear at={dbt > 0 ? P(L, 'h19', 0.45) : 1e9}><Chip x={1560} y={900} text="DEBATED: PATTERN MAY BE MIXED" color="#b59cff" size={24} center /></Appear>
        <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative · colour = non-local strontium signature</div>
      </AbsoluteFill>
      <Statement text="Families started planning who married whom." at={A(L, 'h20', 4)} y={420} size={62} hi={['planning']} />
      <EvTag kind="arch" at={A(L, 'h17', 0)} out={A(L, 'h19', -4)} /><EvTag kind="hyp" at={A(L, 'h19', 0)} />
      <Src at={A(L, 'h18', 10)} text="Bentley et al., PNAS 2012" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 property
export const Land: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const farm = ramp(f, P(L, 'i02', 0.45), P(L, 'i02', 0.65)); const fence = ramp(f, P(L, 'i02', 0.7), B(L, 'i02')); const pass = ramp(f, A(L, 'i03', 0), P(L, 'i03', 0.7));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [d, 960, 560, 1.1]]} layers={[
        {depth: 0.2, node: <Steppe pal={mixPal(PAL.golden, NEO, farm)} seed="ld" sun={[1700, 260, 30]} clouds={0.5}>
          <g opacity={1 - farm}><Beast kind="reindeer" x={700} y={760} s={0.25} walk={0.5} /><Trail d="M 0 900 Q 600 860 1200 900 T 2000 880" p={1} color="#c6b08a" /></g>
          <g opacity={farm}><Field x={500} y={850} w={920} rows={5} seed="lf" /><MudHouse x={1620} y={860} s={0.7} smoke /></g>
          {fence > 0 && Array.from({length: 12}).map((_, i) => { const t = clamp01(fence * 12 - i); return <g key={i} opacity={t}><rect x={480 + i * 82} y={800} width={12} height={90 * t} fill="#6a4a2a" stroke={INK} strokeWidth={3} /></g>; })}
          {fence > 0.9 && <line x1={480} y1={820} x2={1390} y2={820} stroke="#6a4a2a" strokeWidth={6} />}
        </Steppe>},
        {depth: 1, node: <>
          <Person x={1500} y={990} s={0.36} look={TEO} pose="hips" seed={1} o={farm} flip />
          {[0, 1, 2].map((i) => <Person key={i} x={1100 + i * 120} y={995} s={0.18 + i * 0.03} look={i % 2 ? NEO_GIRL : NEO_KID} pose="wave" seed={i + 3} o={pass} />)}
        </>},
      ]} />
      <Big at={A(L, 'i01', 2)} out={A(L, 'i02', -4)} y={300} text="PROPERTY" color={T.gold} size={140} />
      <Appear at={A(L, 'i02', 6)} out={P(L, 'i02', 0.45)}><Chip x={960} y={220} text="FORAGER: LAND = EVERYONE'S AND NO ONE'S" color={T.green} size={32} center /></Appear>
      <Appear at={P(L, 'i02', 0.5)} out={A(L, 'i03', -4)}><Chip x={960} y={220} text="FARMER: A FIELD YOU CLEARED = A FIELD TO KEEP" color={T.gold} size={32} center /></Appear>
      <Statement text="…and a field you wanted to pass on." at={A(L, 'i03', 2)} y={160} size={58} hi={['pass']} />
      <EvTag kind="anth" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 inheritance, rich graves
export const Herit: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const qs = io(f, A(L, 'i05', -4), A(L, 'i06b', -6)); const graves = ramp(f, A(L, 'i06b', -4), A(L, 'i06b', 14));
  const gap = ramp(f, A(L, 'i06c', 0), P(L, 'i06c', 0.5), easeOut);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - graves}}>
        <Depth ks={[[0, 960, 560, 1.1], [d, 960, 540, 1.0]]} layers={[
          {depth: 0.2, node: <Steppe pal={NEO} seed="ht" sun={[1700, 240, 30]} clouds={0.5}><Field x={140} y={850} w={700} rows={4} seed="hf" /><MudHouse x={1500} y={860} s={0.8} smoke /><Goat x={1000} y={840} s={0.45} seed={2} /><Goat x={1150} y={846} s={0.4} seed={3} flip /></Steppe>},
          {depth: 1, node: <>
            <Person x={760} y={990} s={0.38} look={{...TEO, hairColor: '#b0aaa0', old: true}} pose="down" seed={1} />
            {[[1050, NEO_KID], [1200, NEO_GIRL], [1350, NEO_KID]].map(([x, l], i) => <Person key={i} x={x as number} y={995} s={0.28} look={l as any} pose="down" mouth="o" seed={i + 2} flip />)}
          </>},
        ]} />
        <Statement text="Once wealth could be inherited, who your children were mattered." at={A(L, 'i04', 4)} out={A(L, 'i05', -4)} y={150} size={50} hi={['inherited,']} />
        <AbsoluteFill style={{opacity: qs}}>{['WHO GETS THE FIELD?', 'THE GOATS?', 'THE HOUSE?'].map((t, i) => <Appear key={t} at={P(L, 'i05', 0.1 + i * 0.28)}><Chip x={420 + i * 540} y={220} text={t} color={T.gold} size={36} center /></Appear>)}</AbsoluteFill>
        <Statement text="Not only companionship — the future of a family's wealth" at={A(L, 'i06', 4)} out={A(L, 'i06b', -4)} y={150} size={50} hi={['wealth']} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: graves}}>
        <DarkBg tint="70,50,30" seed="hg" grid={false} />
        <Svg style={{transform: `scale(${1 + (f - A(L, 'i06b', 0)) * 0.0001})`}}>{Array.from({length: 15}).map((_, i) => { const x = 300 + (i % 5) * 330, y = 420 + Math.floor(i / 5) * 190; const rich = i === 7; const t = ramp(f, A(L, 'i06b', 6) + i * 3, A(L, 'i06b', 16) + i * 3);
          return <g key={i} opacity={t}><ellipse cx={x} cy={y} rx={120} ry={60} fill="#4a3a2a" stroke={rich ? T.gold : INK} strokeWidth={rich ? 6 : 4} />
            {rich ? Array.from({length: 9}).map((_, k) => <circle key={k} cx={x - 80 + (k % 5) * 40} cy={y - 16 + Math.floor(k / 5) * 30} r={12} fill={k % 3 ? T.gold : '#d8803a'} />) : <circle cx={x + 30} cy={y} r={10} fill="#8a7a6a" />}</g>; })}
          <g opacity={gap}>{[1, 1, 1, 1, 6].map((v, i) => <rect key={i} x={1560 + i * 50} y={1000 - v * 40 * gap} width={36} height={v * 40 * gap} fill={i === 4 ? T.gold : '#8a96a8'} />)}</g></Svg>
        <Lower at={A(L, 'i06b', 6)} kicker="later farming cemeteries" text="a few graves: copper, gold, fine pottery, weapons" color={T.gold} y={160} />
        <Statement text="Richer families had more to protect." at={A(L, 'i06c', 30)} y={160} size={56} hi={['protect.']} />
      </AbsoluteFill>
      <EvTag kind="arch" at={A(L, 'i06b', 0)} />
      <Src at={A(L, 'i06b', 10)} text="e.g. Varna, Bulgaria (≈ 6,500 years ago)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 cattle and lineage (Holden & Mace 2003)
export const Cattle: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const dots = ramp(f, A(L, 'i08', 0), B(L, 'i08')); const cow = ramp(f, A(L, 'i09', 0), P(L, 'i09', 0.7)); const tree = ramp(f, P(L, 'i09', 0.3), B(L, 'i09')); const mult = ramp(f, A(L, 'i10', 0), B(L, 'i10'));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - tree * 0.85}}>
        <FlatMap scale={620} focus={[22, 0]} at={[760, 560]} landColor={WARM} ocean="#0b1622" edge="rgba(240,210,160,0.35)" lights={0}>
          {(proj) => <g>{Array.from({length: 68}).map((_, i) => { const lon = 10 + random('cl' + i) * 28, lat = -22 + random('ct' + i) * 30; const [x, y] = proj([lon, lat]); const t = clamp01(dots * 68 - i);
            const isC = random('cc' + i) < cow * 0.8; return <circle key={i} cx={x} cy={y} r={9} fill={isC ? '#d8803a' : T.cyan} opacity={t} stroke={INK} strokeWidth={2} />; })}</g>}
        </FlatMap>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: tree}}>
        <Svg>{[0, 1].map((k) => { const x = 560 + k * 800; const c = k ? T.gold : '#ff8aa8'; return <g key={k} opacity={k ? ramp(f, P(L, 'i09', 0.55), P(L, 'i09', 0.75)) : 1}>
          <text x={x} y={330} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={c}>{k ? "FATHER'S LINE" : "MOTHER'S LINE"}</text>
          {[0, 1, 2].map((r) => <g key={r}><circle cx={x} cy={420 + r * 150} r={36} fill={c} stroke={INK} strokeWidth={4} />{r < 2 && <line x1={x} y1={456 + r * 150} x2={x} y2={534 + r * 150} stroke={c} strokeWidth={6} />}
            <text x={x} y={432 + r * 150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#10141e">{k ? '♂' : '♀'}</text></g>)}
          <Cow x={x + 180} y={760} s={0.3} seed={k} glow={k} /></g>; })}
          <path d="M 760 560 L 1160 560" stroke="#fff" strokeWidth={6} markerEnd="url(#ar)" opacity={ramp(f, P(L, 'i09', 0.5), P(L, 'i09', 0.6))} />
          <defs><marker id="ar" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#fff" /></marker></defs></Svg>
        {['INHERITED', 'MULTIPLIED', 'FOUGHT OVER'].map((t, i) => <Appear key={t} at={P(L, 'i10', 0.1 + i * 0.2)}><Chip x={420 + i * 540} y={920} text={t} color="#d8803a" size={30} center /></Appear>)}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 1300, top: 330, width: 560, opacity: dots * (1 - tree)}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.text}}>68</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text}}>societies in Africa, traced as cattle herding spread</div>
        <div style={{marginTop: 16, fontFamily: F.head, fontWeight: 800, fontSize: 24, color: '#d8803a', opacity: cow}}>● acquired cattle</div></div>
      <Statement text="Scientists actually tested this idea." at={A(L, 'i07', 2)} out={A(L, 'i08', -4)} y={160} size={58} />
      <EvTag kind="hyp" at={A(L, 'i07', 0)} y={104} /><EvTag kind="anth" at={A(L, 'i07', 0)} />
      <Src at={A(L, 'i08', 10)} text="Holden & Mace, Proc. R. Soc. B 2003" />
      <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7 * dots, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative map · dots not exact locations</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 wealth and control rose together
export const Control: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const rise = ramp(f, A(L, 'i13', 0), B(L, 'i13', -20));
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,40" seed="co" />
      <Svg>
        <g opacity={io(f, A(L, 'i11', 0), A(L, 'i13', -6))}>
          {['FATHER', 'SON', 'GRANDSON'].map((t, i) => <g key={t} opacity={ramp(f, A(L, 'i11', 6) + i * 12, A(L, 'i11', 18) + i * 12)}><rect x={260 + i * 300} y={500} width={240} height={90} rx={45} fill="rgba(30,20,16,0.9)" stroke={T.gold} strokeWidth={3} />
            <text x={380 + i * 300} y={558} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.gold}>{t}</text>{i < 2 && <path d={`M ${505 + i * 300} 545 l 50 0`} stroke={T.gold} strokeWidth={5} />}</g>)}
        </g>
        <g opacity={rise}><line x1={300} y1={860} x2={1620} y2={860} stroke="rgba(255,255,255,0.3)" strokeWidth={4} />
          <path d={`M 300 840 Q 900 ${840 - 200 * rise} ${300 + 1320 * rise} ${840 - 380 * rise}`} stroke={T.gold} strokeWidth={8} fill="none" />
          <path d={`M 300 850 Q 900 ${850 - 180 * rise} ${300 + 1320 * rise} ${850 - 340 * rise}`} stroke={T.red} strokeWidth={8} fill="none" />
          <text x={1640} y={840 - 380 * rise} fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.gold}>wealth</text>
          <text x={1640} y={890 - 340 * rise} fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.red}>control over marriage</text></g>
      </Svg>
      <Statement text="…more concern with controlling women's relationships" at={A(L, 'i11', 30)} out={A(L, 'i12', -4)} y={160} size={52} />
      {["WHO A DAUGHTER MARRIED", "WHETHER A WIFE WAS FAITHFUL", "WHOSE CHILD WOULD INHERIT"].map((t, i) => <Appear key={t} at={P(L, 'i12', 0.03 + i * 0.3)} out={A(L, 'i13', -4)}><Chip x={1300} y={300 + i * 90} text={t} color={T.red} size={30} center /></Appear>)}
      <Appear at={A(L, 'i13', 0)}><Chip x={960} y={230} text="HOW AND WHY IS STILL DEBATED" color="#b59cff" size={26} center /></Appear>
      <EvTag kind="hyp" at={4} />
      <Src at={A(L, 'i13', 10)} text="Mattison, Smith et al. 2016; Lerner 1986 (debated)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 Ama and Teo: negotiated over goats
export const Ama2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const goats = ramp(f, A(L, 'i15', 0), P(L, 'i15', 0.7));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'i15'), 1060, 600, 1.2], [d, 1080, 610, 1.24]]} dof={1} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.golden} seed="a2" sun={[1700, 300, 30]} clouds={0.5}><Field x={120} y={850} w={700} rows={4} seed="a2f" /><MudHouse x={1650} y={860} s={0.7} smoke /></Steppe>},
        {depth: 1, node: <>
          <Person x={420} y={990} s={0.34} look={NEO_KID} pose="hips" mouth="grin" seed={1} />
          <Person x={860} y={990} s={0.37} look={TEO} pose="give" seed={2} />
          <Person x={1500} y={990} s={0.37} look={{...TEO, top: '#8a7a5a', hairColor: '#5a3a22', beard: false, mustache: true}} pose="give" seed={3} flip />
          <Person x={1700} y={995} s={0.3} look={NEO_GIRL} pose="down" mouth="flat" seed={4} flip />
          <Svg>{[0, 1, 2, 3].map((i) => { const t = clamp01(goats * 4 - i); return <g key={i} opacity={t}><Goat x={980 + i * 110} y={990} s={0.35} seed={i} flip={i % 2 === 1} /></g>; })}</Svg>
        </>},
      ]} />
      <NameTag x={420} y={600} at={P(L, 'i14', 0.2)} out={A(L, 'i15', -4)} name="eldest son" sub="inherits the field" />
      <Appear at={P(L, 'i14', 0.55)} out={A(L, 'i15', -4)}><Chip x={1650} y={540} text="DAUGHTERS MARRY INTO OTHER FAMILIES" color="#ff8aa8" size={24} center /></Appear>
      <Statement text="Negotiated. Carefully. Over goats." at={A(L, 'i15', 2)} y={160} size={64} hi={['goats.']} />
      <ReconTag /><Ill text="Illustrative reconstruction · Ama and Teo are fictional" at={10} />
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {thaw: Thaw, map: MapScene, farm: Farm, village: VillageScene, ama: Ama, kids: Kids, iso: Iso, land: Land, herit: Herit, cattle: Cattle, control: Control, ama2: Ama2};
export const _s4 = [LightPool, Fire, LOOK, Heart, NoChip, Card, Counter, pop];
