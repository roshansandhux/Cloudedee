// doc07 chapter 2 (How Early Humans Formed Relationships) + chapter 3 (How Ancient Humans Chose Their Partners).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, clamp01, Counter} from '../../doc/lib';
import {Appear, Statement, DarkBg, Stamp, Chip} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth, LightPool} from '../../doc/cine';
import {Steppe, PAL, mixPal, Fire, FireGlow, NightGrade, Hut, Beast, LOOK, ReconTag, Ember, Tree, Beads, SpearProp, Meat, Trail, ScraperProp} from '../../doc/ice';
import {FlatMap, LonLat} from '../../doc/Globe';
import {Net} from '../../doc/div';
import {pop} from '../../doc/ins';
import {EvTag, TALI18, KAEL, BO, RIVAL, Shell, FishBundle, Helix, Heart, Tooth, INK} from '../../doc/mar';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, Lit, NoChip, Card, Svg} from './common';

const River: React.FC<{y: number; c?: string}> = ({y, c = '#5a8ab0'}) => {
  const f = useCurrentFrame();
  return <g><path d={`M -600 ${y} Q 300 ${y - 40} 900 ${y + 10} T 2600 ${y} L 2600 ${y + 90} Q 1500 ${y + 120} 900 ${y + 96} T -600 ${y + 80} Z`} fill={c} stroke={INK} strokeWidth={4} />
    {Array.from({length: 14}).map((_, i) => { const x = ((i * 190 + f * 1.4) % 2600) - 500; return <path key={i} d={`M ${x} ${y + 40 + (i % 3) * 14} q 20 -6 40 0`} stroke="#cfe4f4" strokeWidth={3} fill="none" opacity={0.6} />; })}</g>;
};

// ---------------------------------------------------------------- CH2 a small band
export const Band: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tags = ramp(f, A(L, 'b02', 0), A(L, 'b02', 10)) * (1 - ramp(f, A(L, 'b03', -4), A(L, 'b03', 6)));
  const men = ramp(f, A(L, 'b03', 0), A(L, 'b03', 14));
  const walk = f * 0.25;
  const people = Array.from({length: 26}).map((_, i) => ({x: 120 + i * 66 + (random('bx' + i) - 0.5) * 30 + walk, y: 930 + (i % 3) * 14, s: 0.13 + random('bs' + i) * 0.05,
    look: [LOOK.oru, LOOK.neka, LOOK.hunter1, LOOK.woman2, LOOK.kid2, LOOK.hunter2, LOOK.man3, LOOK.sena][i % 8]}));
  const youth: [string, any, number, string][] = [['TOO YOUNG', BO, 0.2, T.cyan], ['TOO OLD', LOOK.sena, 0.33, T.muted], ['RELATED', LOOK.hunter2, 0.33, T.red], ['RELATED', LOOK.kid2, 0.27, T.red], ['TOO YOUNG', LOOK.kid2, 0.18, T.cyan]];
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'b02'), 1000, 560, 1.1], [A(L, 'b03'), 960, 540, 1.0], [d, 960, 540, 1.04]]} dof={1} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.golden} seed="bd" sun={[1650, 300, 30]} snowField={0.3} clouds={0.6}><Beast kind="reindeer" x={300} y={720} s={0.2} walk={0.6} /><Beast kind="reindeer" x={420} y={726} s={0.18} walk={0.6} seed={2} /></Steppe>},
        {depth: 1, o: 1 - men, node: <>{people.map((p, i) => <Person key={i} x={p.x} y={p.y} s={p.s} look={p.look} pose={i % 5 === 0 ? 'hold' : 'down'} seed={i} flip={i % 2 === 0} />)}</>},
        {depth: 1, o: men, node: <>{youth.map(([t, l, s], i) => <Person key={i} x={420 + i * 270} y={960} s={s} look={l} pose="down" mouth={t === 'RELATED' ? 'flat' : 'smile'} seed={i + 10} />)}</>},
      ]} />
      <Big at={A(L, 'b01', 20)} out={A(L, 'b02', -6)} y={170} text="25–30 people" sub="one band · moving with the seasons" color={T.gold} size={110} />
      {tags > 0 && [['MOTHER', 4], ['FATHER', 1], ['AUNT', 9], ['BO', 13], ['NEW FAMILY', 18], ['NEW FAMILY', 22]].map(([t, i], k) => { const p = people[i as number];
        return <div key={k} style={{position: 'absolute', left: p.x - 80, width: 160, top: 760 - (k % 2) * 40, textAlign: 'center', opacity: tags * ramp(f, P(L, 'b02', 0.15 + k * 0.12), P(L, 'b02', 0.2 + k * 0.12)), fontFamily: F.head, fontWeight: 900, fontSize: 22, color: T.gold, textShadow: '0 2px 10px rgba(0,0,0,0.9)'}}>{t}</div>; })}
      {youth.map(([t, , , c], i) => <div key={i} style={{position: 'absolute', left: 420 + i * 270 - 110, width: 220, top: 500, textAlign: 'center', opacity: ramp(f, P(L, 'b03', 0.35 + i * 0.1), P(L, 'b03', 0.4 + i * 0.1)),
        fontFamily: F.head, fontWeight: 900, fontSize: 28, color: c, padding: '8px 0', borderRadius: 10, background: 'rgba(8,8,12,0.65)', border: `2px solid ${c}`}}>{t}</div>)}
      <Statement text="Most young men she knows…" at={A(L, 'b03', 4)} y={160} size={56} />
      <EvTag kind="anth" at={10} y={104} /><ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 POV: waking inside the hut, then outside
export const Pov: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const out = ramp(f, A(L, 'b03c', -10), A(L, 'b03c', 20), easeOut); const days = ramp(f, A(L, 'b03d', 0), B(L, 'b03d'));
  const breath = (t0: number) => { const t = ((f - t0) % 90) / 90; return t > 0 && t < 0.6 ? <ellipse cx={960 + t * 60} cy={760 - t * 80} rx={40 + t * 120} ry={20 + t * 50} fill="#e8f0ff" opacity={0.25 * (1 - t / 0.6)} /> : null; };
  return (
    <AbsoluteFill>
      {/* inside */}
      <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + out * 0.4})`}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 80%, #4a2e18, #120a06 70%)'}} />
        <Svg>
          {Array.from({length: 9}).map((_, i) => <line key={i} x1={960} y1={-60} x2={-200 + i * 290} y2={1100} stroke="#3a2414" strokeWidth={26} />)}
          {Array.from({length: 8}).map((_, i) => <path key={'h' + i} d={`M ${-100 + i * 300} 1100 L 960 -60 L ${150 + i * 300} 1100 Z`} fill={i % 2 ? '#6a4a2c' : '#5a3c22'} opacity={0.65} />)}
          <Fire x={1300} y={1020} s={0.55} k={0.35} />
          <path d="M -40 1100 Q 300 860 700 900 Q 1000 930 1100 1100 Z" fill="#8a6a46" stroke={INK} strokeWidth={8} />
          {Array.from({length: 30}).map((_, i) => <path key={'f' + i} d={`M ${40 + i * 34} ${960 + Math.sin(i) * 20} q 10 -16 20 0`} stroke="#d8c3a0" strokeWidth={4} fill="none" />)}
          {breath(A(L, 'b03b', 60))}
        </Svg>
        <FireGlow x={1300} y={900} r={700} k={0.5} />
      </AbsoluteFill>
      {/* outside */}
      <AbsoluteFill style={{opacity: out}}>
        <Depth ks={[[0, 960, 540, 1.2], [A(L, 'b03c'), 960, 540, 1.15], [A(L, 'b03d'), 960, 540, 1.0], [d, 960, 560, 1.05]]} dof={1.2} layers={[
          {depth: 0.15, node: <Steppe pal={mixPal(PAL.dawn, PAL.day, out)} seed="pv" sun={[1500, 380, 30]} snowField={0.7}><Hut x={360} y={790} s={0.5} /><Hut x={1560} y={796} s={0.48} seed={4} bones /><Fire x={960} y={840} s={0.3} k={0.5} /></Steppe>},
          {depth: 1, node: <>
            <Person x={420} y={960} s={0.32} look={LOOK.woman2} pose="hold" prop={<ScraperProp />} seed={1} />
            <Person x={1220} y={975} s={0.2} look={LOOK.kid2} pose="point" mouth="o" seed={2} />
            <Person x={1400} y={978} s={0.2} look={BO} pose="hips" mouth="frown" seed={3} flip />
            <Person x={760} y={965} s={0.3} look={LOOK.hunter1} pose="down" seed={4} o={days} />
            <Person x={1640} y={968} s={0.31} look={LOOK.sena} pose="down" seed={5} flip o={days} />
          </>},
          {depth: 1.05, node: <Svg><Beast kind="wolf" x={940} y={990} s={0.2} seed={3} /></Svg>},
        ]} />
      </AbsoluteFill>
      {['TODAY', 'TOMORROW', 'THE DAY AFTER', 'ALL WINTER'].map((t, i) => <NoChip key={t} x={420 + i * 360} y={200} text={t} at={P(L, 'b03d', 0.1 + i * 0.2)} out={A(L, 'b03e', -4)} size={32} />)}
      <Statement text="Not a question of swiping. A question of geography." at={A(L, 'b03e', 4)} y={170} size={56} hi={['geography.']} />
      <Lower at={A(L, 'b03b', 30)} out={A(L, 'b03c', -10)} kicker="point of view" text="a winter morning, 30,000 years ago" color={T.gold} y={160} />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 Sunghir DNA
export const Genes: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const dna = ramp(f, A(L, 'b06', 0), A(L, 'b06', 30)); const tree = ramp(f, A(L, 'b07', -4), A(L, 'b07', 20));
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,30" grid={false} seed="ge" />
      <Depth ks={[[0, 960, 600, 1.2], [A(L, 'b05'), 960, 600, 1.0], [A(L, 'b06'), 760, 560, 0.95], [d, 700, 560, 1.0]]} layers={[
        {depth: 1, node: <Svg>
          <rect x={180} y={420} width={1560} height={420} rx={30} fill="#5a4026" stroke={INK} strokeWidth={6} />
          {Array.from({length: 40}).map((_, i) => <circle key={i} cx={220 + (i * 97) % 1480} cy={460 + (i * 53) % 340} r={6 + (i % 4) * 3} fill="#6e5034" />)}
          <rect x={360} y={560} width={1200} height={170} rx={60} fill="#3e2c1a" stroke={INK} strokeWidth={5} />
          {[0, 1].map((k) => { const flip = k === 1; const cx = flip ? 1220 : 700; return <g key={k} transform={`translate(${cx},640) scale(${flip ? -1 : 1},1)`}>
            <circle cx={-230} cy={0} r={46} fill="#e8dcc0" stroke={INK} strokeWidth={5} /><rect x={-190} y={-34} width={290} height={68} rx={30} fill="#d8ccb0" stroke={INK} strokeWidth={5} />
            {Array.from({length: 60}).map((_, i) => <circle key={i} cx={-200 + (i % 20) * 15} cy={-24 + Math.floor(i / 20) * 22} r={4} fill="#f6efe0" opacity={ramp(f, A(L, 'b05', 40) + i, A(L, 'b05', 50) + i)} />)}
          </g>; })}
        </Svg>},
      ]} />
      <AbsoluteFill style={{opacity: dna * (1 - tree)}}><Svg><Helix x={460} y={260} w={1000} p={dna} /></Svg></AbsoluteFill>
      <AbsoluteFill style={{opacity: tree}}>
        <Card x={260} y={260} w={640} at={A(L, 'b07', -4)} kicker="expected" title="a tight family" color={T.muted}>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: '#c6d0de'}}>parents · siblings · first cousins</div></Card>
        <Card x={1020} y={260} w={640} at={A(L, 'b07', 10)} kicker="found" title="none closely related" color={T.gold}>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: '#c6d0de'}}>at most ≈ second cousins — even the two children in one grave</div></Card>
      </AbsoluteFill>
      <Lower at={A(L, 'b05', 6)} out={A(L, 'b06', -6)} kicker="Sunghir · Russia · ≈ 34,000 years ago" text="buried under thousands of ivory beads" color={T.gold} y={160} />
      <Statement text="2017: scientists read their DNA" at={A(L, 'b06', 4)} out={A(L, 'b07', -6)} y={160} size={56} hi={['DNA']} hiColor={T.cyan} />
      <EvTag kind="arch" at={A(L, 'b04', 0)} />
      <Src at={A(L, 'b06', 10)} text="Sikora et al., Science 2017" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 the network
export const NetScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const camps = [[360, 380], [700, 300], [1080, 360], [1480, 300], [1640, 600], [1240, 640], [840, 640], [440, 680], [1000, 860], [1500, 860], [520, 900]];
  const at0 = A(L, 'b08', 0);
  const nodes = camps.map(([x, y], i) => ({id: 'c' + i, x, y, label: '', at: at0 + i * 6, r: 44, c: i === 0 ? T.gold : '#c9a26a', icon: '⛺'}));
  const links: [string, string, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [6, 8], [8, 9], [9, 4], [7, 10], [1, 6], [2, 5]].map(([a, b], i) => ['c' + a, 'c' + b, at0 + 40 + i * 8]);
  const stat = ramp(f, A(L, 'b10', 0), A(L, 'b10', 20));
  return (
    <AbsoluteFill>
      <DarkBg tint="80,60,30" seed="nt" />
      <AbsoluteFill style={{opacity: 1 - stat * 0.85, transform: `scale(${1.05 - f * 0.00006})`}}><Svg><Net nodes={nodes} links={links} packet="#ffd27a" speed={60} /></Svg></AbsoluteFill>
      <Statement text="Small groups apart — connected to many others" at={A(L, 'b08', 6)} out={A(L, 'b09', -4)} y={150} size={52} hi={['connected']} />
      <Statement text="Partners from outside your own family" at={A(L, 'b09', 4)} out={A(L, 'b10', -6)} y={150} size={52} hi={['outside']} />
      <AbsoluteFill style={{opacity: stat}}>
        <div style={{position: 'absolute', left: 200, top: 300, width: 700}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.green}}>32 FORAGING SOCIETIES</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text, lineHeight: 1.1, marginTop: 10}}>most people in a band are <span style={{color: T.gold}}>not genetically related</span></div>
        </div>
        <Svg>{Array.from({length: 30}).map((_, i) => { const x = 1100 + (i % 6) * 110, y = 320 + Math.floor(i / 6) * 110; const rel = i % 4 === 0; const t = ramp(f, A(L, 'b10', 20) + i * 2, A(L, 'b10', 30) + i * 2);
          return <g key={i} opacity={t}><circle cx={x} cy={y - 18} r={16} fill={rel ? T.gold : '#8a96a8'} /><path d={`M ${x - 22} ${y + 26} Q ${x} ${y - 10} ${x + 22} ${y + 26} Z`} fill={rel ? T.gold : '#8a96a8'} /></g>; })}</Svg>
        {['brothers', 'sisters', 'in-laws', 'friends', 'friends of friends'].map((t, i) => <Appear key={t} at={P(L, 'b11', 0.05 + i * 0.16)}><Chip x={240 + i * 300} y={900} text={t} color={T.green} size={26} center /></Appear>)}
      </AbsoluteFill>
      <EvTag kind="anth" at={A(L, 'b10', 0)} />
      <Src at={A(L, 'b10', 10)} text="Hill et al., Science 2011" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 migration: shells and people travel
export const Migrate: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const MED: LonLat = [8.5, 43.5], CE1: LonLat = [15.5, 48.6], CE2: LonLat = [11.5, 50.5];
  const a1 = ramp(f, A(L, 'b11c', 0), P(L, 'b11c', 0.6)); const a2 = ramp(f, P(L, 'b11c', 0.2), P(L, 'b11c', 0.8));
  const hops: LonLat[] = [[2, 45.5], [6, 47], [10, 48], [14, 49.5], [18.5, 50], [23, 49]];
  const fam = ramp(f, A(L, 'b11d', 0), B(L, 'b11d', -10));
  return (
    <AbsoluteFill>
      <FlatMap scale={1500 + f * 0.4} focus={[12, 47]} at={[960, 560]} landColor={['#6a5534', '#4a3a24']} ocean="#0b1622" edge="rgba(240,210,160,0.35)" lights={0}
        arcs={[{from: MED, to: CE1, p0: 0, p1: a1, color: '#f6e7c8', width: 3, label: 'shells'}, {from: MED, to: CE2, p0: 0, p1: a2, color: '#f6e7c8', width: 3}]}>
        {(proj) => <g>
          {hops.map((h, i) => { const [x, y] = proj(h); const on = fam * hops.length > i; const nx = i < hops.length - 1 ? proj(hops[i + 1]) : null;
            return <g key={i}>{nx && on && fam * hops.length > i + 1 && <line x1={x} y1={y} x2={nx[0]} y2={nx[1]} stroke={T.gold} strokeWidth={4} strokeDasharray="10 8" />}
              {on && <circle cx={x} cy={y} r={14} fill={T.gold} stroke={INK} strokeWidth={3} />}
              {on && <text x={x} y={y - 24} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} fill="#fff">gen {i + 1}</text>}</g>; })}
          {[MED].map((m, i) => { const [x, y] = proj(m); return <g key={i} opacity={ramp(f, A(L, 'b11c', -10), A(L, 'b11c', 6))}><Shell x={x} y={y + 30} s={0.6} glow={1} /></g>; })}
        </g>}
      </FlatMap>
      <Statement text="Small connected groups carried people, genes, tools and ideas" at={A(L, 'b11b', 6)} out={A(L, 'b11c', -6)} y={150} size={48} hi={['genes,', 'ideas']} />
      <Lower at={A(L, 'b11c', 10)} out={A(L, 'b11d', -6)} kicker="Ice Age sites in central Europe" text="Mediterranean shells, hundreds of km inland" color={T.gold} y={160} />
      <Lower at={A(L, 'b11d', 6)} kicker="one family line" text="two valleys per generation" color={T.gold} y={160} />
      <EvTag kind="arch" at={A(L, 'b11c', 0)} out={A(L, 'b11d', -4)} />
      <EvTag kind="recon" at={A(L, 'b11d', 6)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 the summer gathering
export const Gather: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const crowd = ramp(f, A(L, 'b14', 0), B(L, 'b14')); const n = Math.round(30 + crowd * 75);
  const flirt = ramp(f, A(L, 'b16', 0), A(L, 'b16', 16));
  const ppl = Array.from({length: 40}).map((_, i) => ({x: 140 + (i % 20) * 86 + (random('gx' + i) - 0.5) * 30, y: 880 + Math.floor(i / 20) * 70 + random('gy' + i) * 20, s: 0.12 + random('gs' + i) * 0.05,
    look: [LOOK.oru, LOOK.neka, LOOK.hunter1, LOOK.woman2, LOOK.kid2, LOOK.hunter2, LOOK.man3, LOOK.tali][i % 8], show: i < 12 ? 1 : crowd > (i - 12) / 28 ? 1 : 0}));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 520, 1.15], [A(L, 'b14'), 960, 560, 1.0], [A(L, 'b16'), 1060, 700, 1.5], [d, 1080, 710, 1.55]]} dof={1} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.golden} seed="ga" sun={[1600, 360, 36]} clouds={0.4} horizon={600}>
          <River y={700} /><Tree x={200} y={690} s={0.7} /><Tree x={1760} y={690} s={0.6} seed={2} />
          {[300, 700, 1300, 1600].map((x, i) => <Hut key={i} x={x} y={690} s={0.32} seed={i} />)}
          {[0, 1, 2].map((i) => { const t = ((f + i * 40) % 90) / 90; const x = 500 + i * 420; return <path key={i} d={`M ${x} ${740 - Math.sin(t * Math.PI) * 80} q 20 -10 40 0 q -20 10 -40 0`} fill="#c8d8e4" stroke={INK} strokeWidth={3} opacity={Math.sin(t * Math.PI)} />; })}
        </Steppe>},
        {depth: 0.9, node: <Svg><Fire x={960} y={900} s={0.5} k={0.5} /></Svg>},
        {depth: 1, node: <>{ppl.map((p, i) => p.show ? <Person key={i} x={p.x} y={p.y} s={p.s} look={p.look} pose={i % 4 === 0 ? 'wave' : i % 4 === 1 ? 'give' : 'down'} seed={i} flip={i % 2 === 0} /> : null)}
          <Person x={1010} y={985} s={0.2} look={TALI18} pose="down" mouth="smile" gaze={1} seed={51} o={flirt} />
          <Person x={1130} y={988} s={0.21} look={KAEL} pose="wave" mouth="grin" gaze={-1} seed={52} flip o={flirt} /></>},
      ]} />
      <div style={{position: 'absolute', left: 1360, top: 300, opacity: io(f, A(L, 'b14', 0), A(L, 'b15', 0))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>PEOPLE AT THE RIVER</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text, lineHeight: 1}}>{n >= 100 ? '100+' : n}</div></div>
      {['TRADING', 'STORYTELLING', 'FEASTING', 'DANCING'].map((t, i) => <Appear key={t} at={P(L, 'b15', 0.05 + i * 0.22)} out={A(L, 'b16', -4)}><Chip x={330 + i * 420} y={170} text={t} color={T.gold} size={34} center /></Appear>)}
      <Statement text="…and, inevitably, flirting." at={A(L, 'b16', 2)} y={170} size={60} hi={['flirting.']} hiColor="#ff8aa8" />
      <Statement text="Where do you meet someone from another group?" at={A(L, 'b12', 4)} out={A(L, 'b13', -4)} y={160} size={56} hi={['another']} />
      <EvTag kind="anth" at={A(L, 'b13', 0)} out={A(L, 'b16', -4)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 Kael
export const KaelScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const walk = ramp(f, A(L, 'b18', 0), B(L, 'b18'), easeOut); const kx = 1900 - walk * 760;
  const sing = ramp(f, P(L, 'b19', 0.45), P(L, 'b19', 0.6));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'b19'), 1060, 600, 1.3], [d, 1080, 610, 1.36]]} dof={1.2} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.dusk} seed="ka" sun={[1500, 560, 40]} clouds={0.5} horizon={620}><River y={720} c="#6a7aa0" /><Tree x={300} y={700} s={0.8} /></Steppe>},
        {depth: 1, node: <>
          <Person x={760} y={985} s={0.36} look={TALI18} pose="down" mouth="smile" gaze={walk} seed={1} />
          <Person x={kx} y={990} s={0.37} look={KAEL} pose={sing > 0.5 ? 'wave' : 'give'} mouth={sing > 0.5 ? 'o' : 'grin'} gaze={-1} seed={2} flip prop={sing > 0.5 ? undefined : <FishBundle s={1.6} />} />
        </>},
      ]} />
      <Svg>{sing > 0 && sing < 1 || f > P(L, 'b19', 0.45) ? [0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60; return <text key={i} x={kx + 40 + t * 80 + i * 20} y={640 - t * 120} fontSize={50} fill="#c6b08a" opacity={(1 - t) * sing * (1 - ramp(f, P(L, 'b19', 0.7), P(L, 'b19', 0.75)))} transform={`rotate(${20 - i * 15} ${kx} 600)`}>♪</text>; }) : null}</Svg>
      <NameTag x={kx} y={560} at={A(L, 'b19', 0)} name="Kael" sub="3 days' walk north" />
      {[['good at catching fish', T.green, '✓'], ['terrible at singing', T.red, '✗'], ["can't stop looking at her", '#ff8aa8', '♥']].map(([t, c, ic], i) => (
        <Appear key={i} at={P(L, 'b19', 0.15 + i * 0.3)}><div style={{position: 'absolute', left: 120, top: 260 + i * 80, fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text, textShadow: '0 3px 14px rgba(0,0,0,0.9)'}}><span style={{color: c as string, marginRight: 16}}>{ic}</span>{t}</div></Appear>))}
      <Lower at={A(L, 'b17', 6)} out={A(L, 'b18', 0)} kicker="we don't know exactly how gatherings looked" text="this part is a reconstruction" color="#f3e4c4" y={160} />
      <EvTag kind="recon" at={4} /><Ill at={20} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 how would Tali decide?
export const Choose: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 600, 1.4], [d, 960, 560, 1.2]]} dof={1.5} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.dusk} seed="ch" sun={[300, 560, 40]} clouds={0.4} />},
        {depth: 1, node: <Person x={1180} y={1080} s={0.5} look={TALI18} pose="hips" mouth="flat" brow="raise" gaze={-0.6} seed={3} />},
      ]} />
      {['MONEY', 'A HOUSE', 'BANK STATEMENTS'].map((t, i) => <NoChip key={t} x={420} y={340 + i * 130} text={t} at={P(L, 'c02', 0.1 + i * 0.15)} strike={P(L, 'c02', 0.18 + i * 0.15)} size={44} />)}
      <Statement text="So how would Tali decide?" at={A(L, 'c01', 2)} out={A(L, 'c02', -4)} y={160} size={64} />
      <Statement text="What makes someone a good partner?" at={A(L, 'c02', 30)} y={160} size={58} hi={['good']} />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 practical answers + reputation
export const Skills: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const qs = ['Good provider?', 'Hard worker?', 'Generous?', 'Kind to children?', 'Gets along with my family?'];
  const share = ramp(f, A(L, 'c05', 0), A(L, 'c05', 20)); const rep = ramp(f, A(L, 'c06', -4), A(L, 'c06', 16));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'c05'), 1100, 560, 1.0], [d, 1160, 560, 1.06]]} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.day} seed="sk" sun={[1700, 200, 30]} snowField={0.3}><Hut x={1700} y={790} s={0.45} /><Fire x={1300} y={840} s={0.3} k={0.5} /></Steppe>},
        {depth: 1, o: share, node: <>
          <Person x={1100} y={960} s={0.34} look={LOOK.hunter2} pose="give" mouth="grin" seed={1} prop={<g transform="scale(2.2)"><Meat x={0} y={0} s={1} /></g>} />
          {[1330, 1480, 1630].map((x, i) => <Person key={i} x={x} y={968 + i * 4} s={0.26 + (i % 2) * 0.04} look={[LOOK.woman2, LOOK.kid2, LOOK.sena][i]} pose="wave" mouth="smile" seed={i + 4} flip />)}
          <Person x={760} y={970} s={0.3} look={RIVAL} pose="hold" mouth="flat" brow="worry" seed={9} o={ramp(f, P(L, 'c05', 0.6), P(L, 'c05', 0.7))} prop={<g transform="scale(1.8)"><Meat x={0} y={0} s={1} /></g>} />
        </>},
      ]} />
      <AbsoluteFill style={{opacity: 1 - share}}>
        <Card x={240} y={220} w={720} at={A(L, 'c03', 6)} kicker="hunter-gatherers' answers" title="What makes a good partner?">
          {qs.map((q, i) => { const t = ramp(f, P(L, 'c04', 0.02 + i * 0.19), P(L, 'c04', 0.08 + i * 0.19)); return <div key={q} style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.text, marginTop: 12, opacity: 0.35 + 0.65 * t}}>
            <span style={{display: 'inline-block', width: 40, color: T.green, transform: `scale(${t})`}}>✓</span>{q}</div>; })}
        </Card>
      </AbsoluteFill>
      <Appear at={P(L, 'c05', 0.3)} out={A(L, 'c06', -4)}><Chip x={1300} y={540} text="SHARES FREELY = VALUED" color={T.green} size={30} center /></Appear>
      <Appear at={P(L, 'c05', 0.72)} out={A(L, 'c06', -4)}><Chip x={760} y={500} text="HOARDS = NOT" color={T.red} size={30} center /></Appear>
      <AbsoluteFill style={{opacity: rep}}>
        <div style={{position: 'absolute', left: 120, top: 180, padding: '24px 34px', borderRadius: 20, background: 'rgba(242,232,210,0.95)', transform: `rotate(-3deg) scale(${0.9 + 0.1 * rep})`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#6a3a2a', letterSpacing: 4}}>RÉSUMÉ · ICE AGE EDITION</div>
          {['Shares meat: always', 'Brags: never', 'Liked by: the whole band'].map((t, i) => <div key={t} style={{fontFamily: F.body, fontWeight: 700, fontSize: 30, color: '#2a2a3a', marginTop: 10}}>★ {t}</div>)}
        </div>
        <Statement text="Your reputation is your résumé." at={A(L, 'c06', 30)} x={1240} w={1100} y={160} size={56} hi={['reputation']} />
      </AbsoluteFill>
      <EvTag kind="anth" at={A(L, 'c03', 0)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 ornaments
export const BeadsScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items = ['shell beads', 'pierced teeth', 'ivory pendants', 'red ochre'];
  const big = ramp(f, A(L, 'c09', 0), A(L, 'c09', 20)); const who = ramp(f, A(L, 'c10', 0), A(L, 'c10', 20));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #4a3420, #120a06 75%)'}} />
      <AbsoluteFill style={{opacity: 1 - big, transform: `scale(${1 + f * 0.0001})`}}>
        <Svg>
          <rect x={200} y={480} width={1520} height={420} rx={30} fill="#5a3e26" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => { const t = pop(f, P(L, 'c08', 0.2 + i * 0.18), 16); const x = 380 + i * 390; return <g key={i} opacity={t} transform={`translate(0,${(1 - t) * 30})`}>
            {i === 0 && <><Shell x={x - 60} y={680} s={0.9} /><Shell x={x + 40} y={720} s={0.8} rot={30} /><Shell x={x} y={620} s={0.7} rot={-20} /></>}
            {i === 1 && [0, 1, 2].map((k) => <g key={k} transform={`rotate(${(k - 1) * 20} ${x} 700)`}><Tooth x={x + (k - 1) * 70} y={720} s={0.7} /><circle cx={x + (k - 1) * 70} cy={645} r={8} fill="#2a1a10" /></g>)}
            {i === 2 && <><path d={`M ${x - 80} 600 Q ${x} 680 ${x + 80} 600`} stroke="#6a4a2a" strokeWidth={5} fill="none" /><ellipse cx={x} cy={720} rx={50} ry={70} fill="#efe4c8" stroke={INK} strokeWidth={6} /><circle cx={x} cy={668} r={8} fill="#2a1a10" /></>}
            {i === 3 && <><circle cx={x} cy={710} r={70} fill="#a8321e" stroke={INK} strokeWidth={6} /><circle cx={x - 20} cy={690} r={20} fill="#c84a2e" /><path d={`M ${x + 70} 620 l 60 -40`} stroke="#a8321e" strokeWidth={18} strokeLinecap="round" /></>}
            <text x={x} y={860} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>{items[i]}</text></g>; })}
        </Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: big * (1 - who)}}>
        <Svg>{Array.from({length: 12}).map((_, r) => <Beads key={r} x={260} y={300 + r * 50} w={1400} n={60} p={ramp(f, A(L, 'c09', 10) + r * 6, A(L, 'c09', 60) + r * 6)} sag={20} />)}</Svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text, textShadow: '0 4px 30px rgba(0,0,0,0.9)'}}>≈ <Counter f0={A(L, 'c09', 6)} f1={P(L, 'c09', 0.5)} to={3000} fmt={(v) => Math.round(v).toLocaleString('en-US')} /> beads</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 34, color: T.gold, letterSpacing: 3, marginTop: 6, opacity: ramp(f, P(L, 'c09', 0.6), P(L, 'c09', 0.7))}}>≈ 1 HOUR EACH · ≈ 3,000 HOURS OF WORK</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: who}}>
        {['WHO YOU ARE', 'YOUR GROUP', 'YOUR STATUS', 'HOW ATTRACTIVE YOU WANT TO LOOK'].map((t, i) => <Appear key={t} at={P(L, 'c10', 0.05 + i * 0.2)}><Chip x={960} y={300 + i * 120} text={t} color={i === 3 ? '#ff8aa8' : T.gold} size={40} center /></Appear>)}
      </AbsoluteFill>
      <Lower at={A(L, 'c08', 6)} out={A(L, 'c09', -6)} kicker="by 40,000 years ago" text="humans were making jewelry" color={T.gold} y={160} />
      <EvTag kind="arch" at={A(L, 'c08', 0)} out={A(L, 'c10', -4)} /><EvTag kind="hyp" at={A(L, 'c10', 4)} />
      <Src at={A(L, 'c09', 10)} text="Sunghir burials (Trinkaus, Buzhilova et al.)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 families have a say
export const FamilySay: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const join = ramp(f, A(L, 'c13', 0), P(L, 'c13', 0.5), easeOut);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 600, 1.2], [A(L, 'c12'), 960, 560, 1.0], [A(L, 'c13'), 960, 560, 0.95], [d, 960, 540, 1.0]]} layers={[
        {depth: 0.1, node: <Steppe pal={PAL.night} seed="fs" moon={[1600, 200, 36]} stars={1} clouds={0.1} />},
        {depth: 0.9, node: <Svg><Fire x={960} y={900} s={0.5} k={0.8} /></Svg>},
        {depth: 1, node: <Lit k={0.75} warm={0.7}>
          <Person x={560} y={975} s={0.33} look={LOOK.sena} pose="point" mouth="flat" seed={1} />
          <Person x={760} y={985} s={0.34} look={LOOK.neka} pose="down" seed={2} />
          <Person x={1170} y={985} s={0.34} look={LOOK.hunter1} pose="hips" seed={3} flip />
          <Person x={1370} y={978} s={0.32} look={LOOK.woman2} pose="give" seed={4} flip />
          <Person x={960} y={1060} s={0.26} look={TALI18} pose="down" mouth="flat" brow="worry" seed={5} o={0.9} />
        </Lit>},
      ]} />
      <FireGlow x={960} y={840} r={760} k={0.9} /><NightGrade o={0.5} lights={[[960, 820, 860]]} />
      <Svg><g opacity={join}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 660 ${560 + i * 16} Q 960 ${420 + i * 10} 1270 ${560 + i * 16}`} stroke={T.gold} strokeWidth={4} fill="none" pathLength={100} strokeDasharray={`${join * 100} 100`} opacity={0.7} />)}</g>
        {join > 0.6 && ['FOOD', 'HELP', 'SUPPORT'].map((t, i) => <text key={t} x={760 + i * 200} y={470} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.gold} opacity={ramp(f, P(L, 'c13', 0.55 + i * 0.1), P(L, 'c13', 0.6 + i * 0.1))}>{t}</text>)}</Svg>
      <Statement text="Tali probably doesn't decide alone." at={A(L, 'c11', 2)} out={A(L, 'c12', -4)} y={160} size={58} />
      <Lower at={A(L, 'c12', 10)} out={A(L, 'c13', -6)} kicker="Ju/'hoansi · southern Africa" text="first marriages often arranged by families" color={T.green} y={160} />
      <Statement text="Not just two people. Two families." at={A(L, 'c13', 4)} y={160} size={58} hi={['families.']} />
      <EvTag kind="anth" at={A(L, 'c12', 0)} />
      <Src at={A(L, 'c12', 20)} text="Lee 1979; Shostak 1981" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 bride service
export const Service: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const yrs = Math.min(2, Math.floor(ramp(f, A(L, 'c15', 20), B(L, 'c15')) * 2.99)); const throwT = ((f - A(L, 'c16', 0)) % 70) / 70;
  const trial = A(L, 'c17', 0);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'c16'), 1000, 560, 1.12], [trial, 960, 540, 1.0], [d, 960, 540, 1.04]]} dof={1} layers={[
        {depth: 0.2, node: <Steppe pal={yrs % 2 ? PAL.golden : PAL.day} seed="sv" sun={[1700, 260, 30]} snowField={yrs % 2 ? 0 : 0.6}>
          <Hut x={300} y={790} s={0.5} /><Beast kind="reindeer" x={1500} y={760} s={0.25} walk={0.4} flip /></Steppe>},
        {depth: 1, node: <>
          <Person x={1000} y={970} s={0.36} look={KAEL} pose="give" mouth="flat" brow="worry" seed={1} flip prop={<SpearProp len={900} />} />
          <Person x={520} y={965} s={0.33} look={LOOK.sena} pose="hips" mouth="flat" brow="raise" seed={2} />
          <Person x={720} y={970} s={0.33} look={LOOK.oru} pose="hips" mouth="flat" seed={3} />
          <Person x={1400} y={975} s={0.3} look={TALI18} pose="down" mouth="smile" seed={4} flip o={0.95} />
        </>},
      ]} />
      {f > A(L, 'c16', 0) && f < trial && <Svg><line x1={1050 + throwT * 600} y1={600 - Math.sin(throwT * Math.PI) * 200} x2={1150 + throwT * 600} y2={590 - Math.sin(throwT * Math.PI) * 200 - 20} stroke="#7a5634" strokeWidth={10} strokeLinecap="round" opacity={1 - throwT} /></Svg>}
      <div style={{position: 'absolute', right: 120, top: 260, textAlign: 'right', opacity: io(f, A(L, 'c15', 10), A(L, 'c16', 0))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>HUNTING FOR HER FAMILY</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>YEAR {yrs + 1}</div></div>
      <Lower at={A(L, 'c15', 0)} out={A(L, 'c16', -4)} kicker="anthropologists call it" text="bride service" color={T.green} y={160} />
      <AbsoluteFill style={{opacity: io(f, A(L, 'c16', 0), trial)}}>
        {['NO RING', 'NO VENUE'].map((t, i) => <NoChip key={t} x={360 + i * 340} y={220} text={t} at={A(L, 'c16', 0) + i * 12} strike={A(L, 'c16', 14) + i * 12} size={34} />)}
        <Chip x={1350} y={220} text="JOB INTERVIEW · EVALUATOR: MOTHER-IN-LAW" color={T.gold} size={26} center />
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 470, top: 440 - i * 34, fontSize: 30, color: T.gold, opacity: ramp(f, P(L, 'c16', 0.5 + i * 0.12), P(L, 'c16', 0.55 + i * 0.12))}}>★</div>)}
      </AbsoluteFill>
      <Stamp x={1350} y={420} at={P(L, 'c17', 0.62)} text="TRIAL MARRIAGE" color={T.gold} size={60} rot={-6} />
      <EvTag kind="anth" at={A(L, 'c15', 0)} />
      <Src at={A(L, 'c17', 10)} text="Lee 1979 (Ju/'hoansi)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 Kael walks south; Sena is not impressed
export const Tk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = ramp(f, 0, A(L, 'c19', 0)); const sena = ramp(f, A(L, 'c19', -6), A(L, 'c19', 14));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'c19'), 960, 540, 1.0], [d, 1200, 600, 1.35]]} dof={1} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.dawn} px={w * 400} seed="tk" sun={[300, 520, 40]} clouds={0.6}><Trail d="M 2000 980 Q 1500 900 1100 940 T 200 900" p={w} color="#f2c14e" /></Steppe>},
        {depth: 1, node: <>
          <Person x={1500 - w * 700} y={980 + Math.abs(Math.sin(f / 6)) * -6} s={0.36} look={KAEL} pose="give" mouth="smile" seed={2} flip prop={<FishBundle s={1.5} />} o={1 - sena} />
          <Person x={1400} y={990} s={0.4} look={LOOK.sena} pose="hips" mouth="flat" brow="raise" seed={3} o={sena} flip />
          <Person x={1100} y={990} s={0.38} look={KAEL} pose="give" mouth="grin" seed={2} prop={<FishBundle s={1.5} />} o={sena} />
        </>},
      ]} />
      <Lower at={A(L, 'c18', 10)} out={A(L, 'c19', -4)} kicker="a few weeks after the gathering" text="walking south, with dried fish" color={T.gold} y={160} />
      <Appear at={P(L, 'c19', 0.45)}><Chip x={1400} y={460} text="SENA: NOT IMPRESSED (YET)" color={T.red} size={30} center /></Appear>
      <EvTag kind="recon" />
    </AbsoluteFill>
  );
};

export const SCENES1: Record<string, React.FC<SP>> = {band: Band, pov: Pov, genes: Genes, net: NetScene, migrate: Migrate, gather: Gather, kael: KaelScene, choose: Choose, skills: Skills, beads: BeadsScene, family_say: FamilySay, service: Service, tk: Tk};
export const _s1 = [clamp01, LightPool, Ember, Heart, Big, Src, Stamp];
