// doc07 chapter 6 (Who Raised the Children?) + chapter 7 (Relationships Inside Hunter-Gatherer Communities).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, clamp01} from '../../doc/lib';
import {Appear, Statement, DarkBg, Stamp, Chip} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth, LightPool} from '../../doc/cine';
import {Steppe, PAL, Fire, FireGlow, NightGrade, Hut, Beast, LOOK, BabyProp, ReconTag, Ember, Tree, Beads, SpearProp, Meat, StickProp, BasketProp, Blanket, Flint, Trail} from '../../doc/ice';
import {pop} from '../../doc/ins';
import {EvTag, TALI18, KAEL, BO, RIVAL, Heart, INK} from '../../doc/mar';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, Lit, NoChip, Card, Svg} from './common';

const BabyGlyph: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><BabyProp /></g>;

// ---------------------------------------------------------------- CH6 Lumi is born
export const Baby: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [d, 960, 600, 1.25]]} dof={1.2} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.day} seed="bb" sun={[1600, 240, 32]} clouds={0.6}><Tree x={260} y={780} s={0.7} /><Hut x={1560} y={790} s={0.45} />
          {Array.from({length: 18}).map((_, i) => <circle key={i} cx={100 + i * 100} cy={860 + (i % 3) * 20} r={8} fill={['#f4e06a', '#ffffff', '#e8a0c0'][i % 3]} />)}</Steppe>},
        {depth: 1, node: <>
          <Person x={860} y={980} s={0.38} look={TALI18} pose="hold" mouth="smile" seed={1} prop={<BabyProp />} />
          <Person x={1130} y={985} s={0.39} look={KAEL} pose="wave" mouth="grin" seed={2} flip />
        </>},
      ]} />
      <NameTag x={870} y={560} at={P(L, 'f01', 0.6)} out={A(L, 'f02', -4)} name="Lumi" sub="a baby girl" color="#ff8aa8" />
      <Statement text="Maybe the real reason humans form lasting relationships" at={A(L, 'f02', 4)} y={160} size={52} hi={['real']} />
      <ReconTag /><Ill at={10} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 babies are expensive
export const Expensive: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const comp = io(f, A(L, 'f04', -6), A(L, 'f05', -6)); const grow = io(f, A(L, 'f05', -4), A(L, 'f06', -6)); const stairs = io(f, A(L, 'f06', -4), A(L, 'f07', -6)); const maths = ramp(f, A(L, 'f07', -4), A(L, 'f07', 14));
  const need = ramp(f, P(L, 'f07', 0.15), P(L, 'f07', 0.6), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,40" seed="ex" />
      <Big at={A(L, 'f03', 2)} out={A(L, 'f04', -8)} y={380} text="Human babies are expensive." color={T.gold} size={92} />
      <AbsoluteFill style={{opacity: comp}}>
        <Svg>
          <g transform="translate(560,620)"><ellipse cx={0} cy={0} rx={200} ry={140} fill="#5a4a3a" stroke={INK} strokeWidth={8} /><circle cx={150} cy={-110} r={70} fill="#5a4a3a" stroke={INK} strokeWidth={8} /><ellipse cx={170} cy={-100} rx={40} ry={32} fill="#c8a080" />
            <g transform={`translate(-30,${40 + Math.sin(f / 6) * 4})`}><ellipse cx={0} cy={0} rx={70} ry={46} fill="#4a3a2e" stroke={INK} strokeWidth={6} /><circle cx={56} cy={-30} r={30} fill="#4a3a2e" stroke={INK} strokeWidth={6} /><ellipse cx={64} cy={-26} rx={18} ry={14} fill="#c8a080" />
              <path d="M -50 -30 q -20 -40 20 -50 M 20 -40 q 10 -40 50 -40" stroke="#4a3a2e" strokeWidth={14} fill="none" strokeLinecap="round" /></g></g>
          <BabyGlyph x={1360} y={640} s={1.3} />
        </Svg>
        <Chip x={560} y={880} text="CHIMP BABY: CLINGS WITHIN HOURS" color={T.green} size={28} center />
        <Chip x={1360} y={880} text="HUMAN BABY: CAN'T HOLD UP ITS HEAD" color={T.red} size={28} center />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: grow}}>
        <Svg>{Array.from({length: 14}).map((_, i) => { const t = ramp(f, A(L, 'f05', 0) + i * 6, A(L, 'f05', 10) + i * 6); return <g key={i} opacity={t}>
          <rect x={260 + i * 100} y={700 - (i < 10 ? 300 : 300 - (i - 10) * 70)} width={70} height={(i < 10 ? 300 : 300 - (i - 10) * 70)} rx={8} fill={i < 10 ? T.gold : '#8a96a8'} />
          <text x={295 + i * 100} y={750} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>{i + 1}</text></g>; })}
          <text x={260} y={820} fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.text}>AGE (YEARS) · bars = food a child needs from adults</text></Svg>
        <Statement text="Fed by adults for more than a decade" at={A(L, 'f05', 4)} y={160} size={56} hi={['decade']} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: stairs}}>
        <Person x={600} y={940} s={0.38} look={LOOK.neka} pose="hold" prop={<BabyProp />} seed={1} />
        {[[880, 0.18], [1080, 0.22], [1290, 0.26]].map(([x, s], i) => <Person key={i} x={x} y={945} s={s} look={[BO, LOOK.kid2, LOOK.tali][i]} pose="wave" mouth="o" seed={i + 3} flip />)}
        <Statement text="The next baby comes before the last can feed itself" at={A(L, 'f06', 4)} y={160} size={52} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: maths}}>
        <Svg>
          <rect x={460} y={700 - 300} width={260} height={300} rx={12} fill={T.green} opacity={0.9} />
          <rect x={1200} y={700 - 520 * need} width={260} height={520 * need} rx={12} fill={T.red} opacity={0.9} />
          <text x={590} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>one mother can gather</text>
          <text x={1330} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>several children need</text>
        </Svg>
        <Stamp x={960} y={460} at={P(L, 'f07', 0.7)} text="DOESN'T ADD UP" color={T.red} size={70} />
        <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Illustrative · not to scale</div>
      </AbsoluteFill>
      <EvTag kind="anth" at={A(L, 'f05', 0)} />
      <Src at={A(L, 'f05', 10)} text="Kaplan et al. 2000; Hrdy 2009" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 cooperative breeders: the baby passes from arms to arms
export const Others: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ppl: [number, any, string][] = [[300, LOOK.neka, 'mother'], [560, LOOK.oru, 'father'], [820, LOOK.sena, 'grandmother'], [1080, LOOK.woman2, 'aunt'], [1340, LOOK.tali, 'big sister'], [1600, LOOK.hunter2, 'friend']];
  const pass = ramp(f, A(L, 'f10', 0), B(L, 'f11'), (x) => x) * (ppl.length - 1); const who = Math.round(pass);
  const bx = 300 + pass * 260; const by = 580 - Math.abs(Math.sin(pass * Math.PI)) * 80;
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [d, 960 + 200, 560, 1.06]]} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.golden} seed="ot" sun={[1700, 260, 30]} clouds={0.5}><Hut x={960} y={790} s={0.5} /><Fire x={600} y={840} s={0.3} k={0.5} /></Steppe>},
        {depth: 1, node: <>{ppl.map(([x, l, t], i) => <Person key={i} x={x} y={970} s={i === 4 ? 0.26 : 0.32} look={l} pose={i === who ? 'hold' : 'down'} mouth={i === who ? 'grin' : 'smile'} seed={i} flip={i % 2 === 1} />)}
          <Svg><BabyGlyph x={bx} y={by} s={0.36} /></Svg></>},
      ]} />
      {ppl.map(([x, , t], i) => <div key={i} style={{position: 'absolute', left: x - 100, width: 200, top: 990, textAlign: 'center', opacity: ramp(f, A(L, 'f10', 0) + i * 10, A(L, 'f10', 10) + i * 10), fontFamily: F.head, fontWeight: 900, fontSize: 24, color: i === who ? T.gold : T.text, textShadow: '0 2px 10px rgba(0,0,0,0.9)'}}>{t}</div>)}
      <Statement text="So who fills the gap?" at={A(L, 'f08', 2)} out={A(L, 'f09', -4)} y={160} size={64} />
      <Statement text="Everyone." at={P(L, 'f09', 0.6)} out={A(L, 'f10', -4)} y={160} size={90} hi={['everyone.']} />
      <Lower at={A(L, 'f10', 6)} out={A(L, 'f11', -4)} kicker="Sarah Blaffer Hrdy" text="humans are cooperative breeders" color={T.green} y={160} />
      <Lower at={A(L, 'f11', 6)} kicker="scientists call them" text="alloparents" color={T.green} y={160} />
      <EvTag kind="anth" at={A(L, 'f09', 0)} />
      <Src at={A(L, 'f10', 10)} text="Hrdy, Mothers and Others (2009)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 Aka fathers
const AKA_DAD = {skin: '#7a4a30', hair: 'short' as const, hairColor: '#1a120c', outfit: 'shirt' as const, top: '#c8a060', bottom: '#5a4a30', shoes: '#4a3420'};
export const Aka: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const pie = ramp(f, A(L, 'f12', 20), P(L, 'f12', 0.8), easeOut) * 0.47;
  const arc = (p: number) => { const a = p * Math.PI * 2 - Math.PI / 2; return `M 0 0 L 0 -150 A 150 150 0 ${p > 0.5 ? 1 : 0} 1 ${Math.cos(a) * 150} ${Math.sin(a) * 150} Z`; };
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 900, 560, 1.1], [d, 960, 540, 1.0]]} layers={[
        {depth: 0.2, node: <AbsoluteFill style={{background: 'linear-gradient(#2a5a3a, #4a7a3a 60%, #3a4a26)'}}><Svg>
          {Array.from({length: 14}).map((_, i) => <g key={i}><rect x={i * 150 + 20} y={200} width={36} height={700} fill="#4a3424" /><circle cx={i * 150 + 38} cy={220 + (i % 3) * 30} r={120} fill={i % 2 ? '#2f6a3a' : '#3a7a42'} opacity={0.9} /></g>)}</Svg></AbsoluteFill>},
        {depth: 1, node: <Person x={720} y={980} s={0.42} look={AKA_DAD} pose="hold" mouth="smile" seed={1} prop={<BabyProp />} />},
      ]} />
      <Svg><g transform="translate(1380,520)"><circle r={150} fill="rgba(10,20,10,0.7)" stroke="rgba(255,255,255,0.3)" strokeWidth={4} /><path d={arc(pie)} fill={T.gold} />
        <text x={0} y={16} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={60} fill={T.text}>{Math.round(pie * 100)}%</text></g>
        <text x={1380} y={730} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.text}>of the day within arm's reach</text></Svg>
      <Lower at={A(L, 'f12', 0)} kicker="Aka people · central Africa" text="hands-on fathers" color={T.green} y={160} />
      <Appear at={A(L, 'f13', 4)}><Chip x={1380} y={830} text="AMONG THE HIGHEST EVER RECORDED" color={T.gold} size={26} center /></Appear>
      <EvTag kind="anth" at={4} />
      <Src at={A(L, 'f12', 10)} text="Hewlett, Intimate Fathers (1991)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 grandmothers
const HADZA_GRAN = {skin: '#6a4028', hair: 'short' as const, hairColor: '#d8d4cc', old: true, outfit: 'dress' as const, top: '#c84a3a', bottom: '#8a3a2a', shoes: '#4a3420'};
export const Gran: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const story = ramp(f, A(L, 'f17', -6), A(L, 'f17', 14)); const hyp = io(f, A(L, 'f16', 0), A(L, 'f17', -6));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - story}}>
        <Depth ks={[[0, 960, 540, 1.0], [d, 1000, 560, 1.08]]} layers={[
          {depth: 0.2, node: <AbsoluteFill style={{background: 'linear-gradient(#e8b070, #f4d8a0 50%, #c8a060)'}}><Svg>
            {[300, 900, 1500].map((x, i) => <g key={i}><rect x={x - 10} y={520} width={20} height={200} fill="#5a3a22" /><ellipse cx={x} cy={510} rx={180} ry={40} fill="#6a7a3a" /></g>)}
            <rect x={0} y={700} width={1920} height={380} fill="#c8a068" /></Svg></AbsoluteFill>},
          {depth: 1, node: <>
            <Person x={700} y={960} s={0.38} look={HADZA_GRAN} pose="hold" mouth="smile" seed={1} prop={<BasketProp />} />
            {[[980, 0.22], [1140, 0.2], [1300, 0.25]].map(([x, s], i) => <Person key={i} x={x} y={965} s={s} look={{...HADZA_GRAN, old: false, hair: 'curly', hairColor: '#1a120c', top: ['#3a7ac8', '#e8a030', '#7a3ac8'][i]}} pose="wave" mouth="grin" seed={i + 2} flip />)}
          </>},
        ]} />
        <Lower at={A(L, 'f15', 0)} out={A(L, 'f16', -4)} kicker="Hadza · Tanzania" text="grandmothers forage hard and share" color={T.green} y={160} />
        <AbsoluteFill style={{opacity: hyp}}><Card x={1160} y={240} w={660} at={A(L, 'f16', 0)} kicker="the grandmother hypothesis" title="why we live long after fertility ends" color="#b59cff">
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, color: '#c6d0de'}}>still debated</div></Card></AbsoluteFill>
        <Statement text="And then there are grandmothers." at={A(L, 'f14', 2)} out={A(L, 'f15', -4)} y={160} size={60} hi={['grandmothers.']} />
        <EvTag kind="anth" at={A(L, 'f15', 0)} out={A(L, 'f16', -4)} /><EvTag kind="hyp" at={A(L, 'f16', 0)} />
        <Src at={A(L, 'f15', 10)} text="Hawkes et al. 1997, PNAS 1998" />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: story}}>
        <Depth ks={[[0, 960, 560, 1.0], [d, 860, 600, 1.2]]} layers={[
          {depth: 0.2, node: <Steppe pal={PAL.golden} seed="gr" sun={[1600, 300, 32]} clouds={0.5}><Tree x={1700} y={780} s={0.6} /></Steppe>},
          {depth: 1, node: <>
            <Person x={760} y={975} s={0.36} look={LOOK.sena} pose="hold" mouth="smile" seed={1} prop={<BabyProp />} />
            <div style={{transform: `translateY(${Math.abs(Math.sin(f / 9)) * 8}px)`}}><Person x={1180} y={985} s={0.36} look={TALI18} pose="give" mouth="flat" seed={2} flip prop={<StickProp />} /></div>
            <Person x={1500} y={980} s={0.36} look={KAEL} pose="hips" mouth="smile" seed={3} flip o={0.9} />
          </>},
        ]} />
        <Appear at={P(L, 'f17', 0.55)}><Chip x={760} y={420} text="UNSURE ABOUT KAEL" color={T.muted} size={26} center /></Appear>
        <Appear at={P(L, 'f17', 0.78)}><Chip x={760} y={480} text="COMPLETELY SURE ABOUT LUMI ♥" color="#ff8aa8" size={26} center /></Appear>
        <ReconTag />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH6 the hidden logic of the pair bond
export const Pair: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const web = ramp(f, A(L, 'f19', 0), P(L, 'f19', 0.8), easeOut);
  const ring = Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; return [960 + Math.cos(a) * 520, 560 + Math.sin(a) * 300]; });
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,30" seed="pr" />
      <Svg style={{transform: `scale(${1 + f * 0.0001})`}}>
        {ring.map(([x, y], i) => { const t = clamp01(web * 10 - i); return <g key={i} opacity={t}><line x1={960} y1={560} x2={x} y2={y} stroke={T.gold} strokeWidth={3} strokeDasharray="8 8" opacity={0.6} />
          <circle cx={x} cy={y} r={34} fill="#2a2016" stroke={T.gold} strokeWidth={3} /><circle cx={x} cy={y - 8} r={10} fill={T.gold} /><path d={`M ${x - 16} ${y + 20} Q ${x} ${y - 4} ${x + 16} ${y + 20} Z`} fill={T.gold} /></g>; })}
        <Heart x={900} y={540} s={0.5} /><Heart x={1020} y={540} s={0.5} c="#ff9a6a" />
        <BabyGlyph x={960} y={660} s={0.4} />
      </Svg>
      <Statement text="The hidden logic of the pair bond" at={A(L, 'f18', 2)} out={A(L, 'f19', -4)} y={160} size={60} hi={['pair']} />
      <Statement text="A partnership to feed slow-growing children — with a community behind it" at={A(L, 'f19', 4)} y={140} size={46} hi={['community']} />
      <EvTag kind="hyp" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 public lives
export const Share: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const eyes = ramp(f, A(L, 'g03', 0), A(L, 'g03', 14));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.1], [d, 960, 560, 0.98]]} dof={1} layers={[
        {depth: 0.15, node: <Steppe pal={PAL.dusk} seed="sh" sun={[1600, 600, 40]} clouds={0.5}>{[300, 640, 1000, 1360, 1680].map((x, i) => <Hut key={i} x={x} y={790 + (i % 2) * 10} s={0.42} glow={0.5} seed={i} />)}<Fire x={960} y={860} s={0.35} k={0.7} /></Steppe>},
        {depth: 1, node: <>{[[420, LOOK.oru], [560, LOOK.neka], [820, TALI18], [920, KAEL], [1200, LOOK.hunter2], [1320, LOOK.woman2], [1560, LOOK.sena]].map(([x, l], i) => <Person key={i} x={x as number} y={970} s={0.28} look={l as any} pose="down" seed={i} flip={i % 2 === 1} />)}</>},
      ]} />
      {['NO CLOSED DOORS', 'NO APARTMENTS', 'NO PRIVATE LIVES'].map((t, i) => <NoChip key={t} x={420 + i * 540} y={260} text={t} at={P(L, 'g02', 0.25 + i * 0.2)} strike={P(L, 'g02', 0.32 + i * 0.2)} out={A(L, 'g03', -4)} size={34} />)}
      <AbsoluteFill style={{opacity: eyes}}>
        <Chip x={960} y={230} text="EVERYONE KNEW WHO SLEPT NEXT TO WHOM" color={T.gold} size={32} center />
        <Chip x={960} y={300} text="…AND WHO SHARED FOOD WITH WHOM" color={T.gold} size={32} center />
      </AbsoluteFill>
      <Statement text="What did a relationship look like inside a band?" at={A(L, 'g01', 2)} out={A(L, 'g02', -4)} y={160} size={54} />
      <EvTag kind="anth" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 meat sharing, teasing, insurance, web
export const MeatScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const huts = [[260, 820], [560, 800], [1360, 800], [1660, 820], [960, 760]];
  const split = ramp(f, P(L, 'g04', 0.4), B(L, 'g04'), easeOut); const tease = io(f, A(L, 'g05', 0), A(L, 'g05b', -6)); const ins = io(f, A(L, 'g05b', 0), A(L, 'g05c', -6)); const web = ramp(f, A(L, 'g05c', 0), P(L, 'g05c', 0.7));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - ins - web}}>
        <Depth ks={[[0, 960, 560, 1.0], [A(L, 'g05'), 1000, 600, 1.2], [A(L, 'g05b'), 960, 540, 1.0]]} layers={[
          {depth: 0.15, node: <Steppe pal={PAL.day} seed="mt" sun={[1700, 220, 30]} snowField={0.3}>{huts.map(([x, y], i) => <Hut key={i} x={x} y={y} s={0.38} seed={i} />)}</Steppe>},
          {depth: 1, node: <>
            <Person x={960} y={980} s={0.36} look={LOOK.hunter1} pose={tease > 0.5 ? 'point' : 'give'} mouth={tease > 0.5 ? 'grin' : 'smile'} seed={1} prop={tease > 0.5 ? undefined : <g transform="scale(2.4)"><Meat x={0} y={0} s={1} /></g>} />
            {tease > 0 && [[600, LOOK.woman2], [760, LOOK.man3], [1200, LOOK.sena], [1380, KAEL]].map(([x, l], i) => <Person key={i} x={x as number} y={985} s={0.3} look={l as any} pose="down" mouth="grin" seed={i + 3} flip={(x as number) > 960} o={tease} />)}
            <Svg>{huts.map(([x, y], i) => { const px = 960 + (x - 960) * split, py = 640 + (y - 120 - 640) * split - Math.sin(split * Math.PI) * 140; return split > 0 && split < 1 ? <Meat key={i} x={px} y={py} s={0.5} rot={f * 3 + i * 40} /> : null; })}</Svg>
          </>},
        ]} />
        <Appear at={A(L, 'g05', 6)} out={A(L, 'g05b', -6)}><div style={{position: 'absolute', left: 1140, top: 380, padding: '14px 24px', borderRadius: 16, background: 'rgba(250,240,220,0.94)', fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#3a2a1a'}}>"Oh, you call THAT meat?"</div></Appear>
        <Lower at={A(L, 'g05', 0)} out={A(L, 'g05b', -6)} kicker="Ju/'hoansi" text="braggers get teased until they stop" color={T.green} y={160} />
        <Statement text="Divided across the whole camp" at={P(L, 'g04', 0.45)} out={A(L, 'g05', -4)} y={160} size={56} hi={['whole']} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: ins}}>
        <DarkBg tint="40,60,50" seed="mi" />
        <Svg>{['WEEK 1', 'WEEK 2', 'WEEK 3', 'WEEK 4'].map((w, i) => { const fail = i === 1; const t = ramp(f, A(L, 'g05b', 10) + i * 14, A(L, 'g05b', 20) + i * 14);
          return <g key={w} opacity={t}><rect x={300 + i * 340} y={360} width={280} height={360} rx={20} fill="rgba(20,30,24,0.9)" stroke={fail ? T.red : T.green} strokeWidth={3} />
            <text x={440 + i * 340} y={410} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>{w}</text>
            <text x={440 + i * 340} y={500} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill={fail ? T.red : T.green}>{fail ? 'caught nothing' : 'good hunt'}</text>
            <Meat x={440 + i * 340} y={610} s={0.9} /><text x={440 + i * 340} y={700} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={T.gold}>still eats ✓</text></g>; })}</Svg>
        <Statement text="Sharing wasn't just kindness. It was insurance." at={A(L, 'g05b', 2)} y={160} size={56} hi={['insurance.']} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: web}}>
        <DarkBg tint="70,50,30" seed="mw" grid={false} />
        <Svg>{Array.from({length: 14}).map((_, i) => { const a = (i / 14) * Math.PI * 2; const x = 960 + Math.cos(a) * 560, y = 580 + Math.sin(a) * 300; return <g key={i}>
          {Array.from({length: 3}).map((__, k) => { const b = ((i + 3 + k * 4) % 14) / 14 * Math.PI * 2; return <line key={k} x1={x} y1={y} x2={960 + Math.cos(b) * 560} y2={580 + Math.sin(b) * 300} stroke={T.gold} strokeWidth={2} opacity={0.35 * web} />; })}
          <circle cx={x} cy={y} r={20} fill={T.gold} opacity={web} /></g>; })}
          <Heart x={960} y={580} s={0.45} /></Svg>
        <Statement text="Not a private island — a web of debts, favors and friendships" at={A(L, 'g05c', 4)} y={140} size={48} hi={['web']} />
      </AbsoluteFill>
      <EvTag kind="anth" at={4} />
      <Src at={A(L, 'g05', 10)} text="Lee 1979; Cashdan 1985" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 nothing to inherit
export const Nothing: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #4a3420, #120a06 75%)'}} />
      <Svg style={{transform: `scale(${1 + f * 0.0001})`}}>
        <rect x={260} y={560} width={1400} height={300} rx={30} fill="#5a3e26" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => { const t = pop(f, P(L, 'g07', 0.05 + i * 0.22), 14); const x = 440 + i * 340; return <g key={i} opacity={t} transform={`translate(0,${(1 - t) * 30})`}>
          {i === 0 && <line x1={x - 140} y1={720} x2={x + 140} y2={680} stroke="#7a5634" strokeWidth={12} strokeLinecap="round" />}
          {i === 0 && <path d={`M ${x + 140} 680 l 40 -14 l -30 30 z`} fill="#8a8478" stroke={INK} strokeWidth={4} />}
          {i === 1 && <Flint x={x} y={720} s={0.8} />}
          {i === 2 && <Beads x={x - 100} y={690} w={200} n={14} sag={30} />}
          {i === 3 && <Blanket x={x} y={720} w={220} h={80} />}
          <text x={x} y={820} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>{['a spear', 'a few tools', 'some beads', 'a hide blanket'][i]}</text></g>; })}
      </Svg>
      {['LAND', 'HOUSE', 'SAVINGS'].map((t, i) => <NoChip key={t} x={560 + i * 400} y={380} text={t} at={P(L, 'g08', 0.05 + i * 0.2)} strike={P(L, 'g08', 0.12 + i * 0.2)} size={44} />)}
      <Statement text="Very little to inherit." at={A(L, 'g06', 4)} y={160} size={64} hi={['little']} />
      <EvTag kind="arch" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 relatively equal
export const Equal: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const h = ramp(f, A(L, 'g10', 0), P(L, 'g10', 0.4), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="50,60,50" seed="eq" />
      <Svg>{Array.from({length: 12}).map((_, i) => { const hh = (140 + (random('eq' + i) - 0.5) * 60) * h; return <g key={i}><rect x={330 + i * 110} y={800 - hh} width={70} height={hh} rx={8} fill={T.green} opacity={0.85} /><circle cx={365 + i * 110} cy={840} r={14} fill={T.muted} /></g>; })}
        <line x1={300} y1={800} x2={1640} y2={800} stroke="rgba(255,255,255,0.3)" strokeWidth={4} />
        <text x={300} y={900} fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.muted}>WEALTH PER PERSON · mobile foragers (illustrative)</text></Svg>
      <Statement text="Little property → little reason to control who married whom" at={A(L, 'g09', 4)} out={A(L, 'g10', -4)} y={160} size={50} />
      <Statement text="Relatively equal. Not perfectly equal." at={A(L, 'g10', 4)} y={160} size={62} hi={['relatively']} />
      <EvTag kind="anth" at={4} />
      <Src at={A(L, 'g10', 10)} text="Boehm 1999; Mattison et al. 2016" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 when a relationship ended
export const Leave: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const w = ramp(f, A(L, 'g12', 0), P(L, 'g12', 0.5), easeOut); const after = ramp(f, A(L, 'g13', 0), A(L, 'g13', 16));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'g13'), 900, 560, 1.12], [d, 880, 560, 1.16]]} dof={1} layers={[
        {depth: 0.15, node: <Steppe pal={PAL.dusk} seed="lv" sun={[300, 580, 36]} clouds={0.5}><Hut x={500} y={790} s={0.45} glow={0.4} /><Hut x={1700} y={770} s={0.3} glow={0.6} seed={5} /><Fire x={760} y={850} s={0.32} k={0.6 - after * 0.3} /><Trail d="M 900 960 Q 1300 900 1700 820" p={w} color="#c6b08a" /></Steppe>},
        {depth: 1, node: <>
          <Person x={1100 + w * 520} y={975 - w * 110} s={0.32 - w * 0.12} look={LOOK.hunter2} pose="down" seed={1} flip />
          <Person x={560} y={980} s={0.34} look={LOOK.woman2} pose="hold" prop={<BabyProp />} seed={2} />
          <Person x={740} y={985} s={0.2} look={LOOK.kid2} pose="down" seed={3} />
          <Person x={330} y={978} s={0.32} look={LOOK.sena} pose="down" seed={4} />
          <Person x={900} y={982} s={0.3} look={LOOK.neka} pose="wave" seed={5} flip />
        </>},
      ]} />
      <Statement text="What happened when a relationship ended?" at={A(L, 'g11', 2)} out={A(L, 'g12', -4)} y={160} size={56} />
      <Appear at={P(L, 'g12', 0.3)} out={A(L, 'g13', -4)}><Chip x={1500} y={600} text="TO ANOTHER CAMP · OFTEN TO RELATIVES" color={T.gold} size={24} center /></Appear>
      <Appear at={P(L, 'g12', 0.6)} out={A(L, 'g13', -4)}><Chip x={560} y={500} text="CHILDREN: SAME HELPERS AS BEFORE" color={T.green} size={24} center /></Appear>
      {['NO COURT', 'NO LAWYERS', 'NO DIVIDING A HOUSE'].map((t, i) => <NoChip key={t} x={420 + i * 520} y={250} text={t} at={A(L, 'g13', 0) + i * 12} strike={A(L, 'g13', 10) + i * 12} size={36} />)}
      <EvTag kind="anth" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7 foragers were not all the same (rich fishing villages)
export const Variety: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const rich = ramp(f, P(L, 'g15', 0.5), B(L, 'g15'));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [d, 1060, 600, 1.15]]} layers={[
        {depth: 0.2, node: <AbsoluteFill style={{background: 'linear-gradient(#5a7a9a, #a8c0c8 55%, #3a5a6a 56%, #2a4a5a)'}}><Svg>
          {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${i * 360} 600 L ${i * 360 + 180} 380 L ${i * 360 + 360} 600 Z`} fill="#2f4a3a" />)}
          {Array.from({length: 12}).map((_, i) => <path key={'w' + i} d={`M ${((i * 170 + f) % 2100) - 100} ${640 + (i % 3) * 30} q 20 -6 40 0`} stroke="#cfe4f4" strokeWidth={3} fill="none" opacity={0.5} />)}
          <rect x={0} y={760} width={1920} height={320} fill="#6a5a3a" /></Svg></AbsoluteFill>},
        {depth: 1, node: <Svg>
          {[[420, 1], [900, 1.25], [1440, 0.9]].map(([x, s], i) => <g key={i} transform={`translate(${x},800) scale(${s})`}>
            <rect x={-180} y={-180} width={360} height={180} fill="#7a5a3a" stroke={INK} strokeWidth={7} />
            {Array.from({length: 8}).map((_, k) => <line key={k} x1={-180 + k * 45} y1={-180} x2={-180 + k * 45} y2={0} stroke="#5a3e26" strokeWidth={4} />)}
            <path d="M -200 -180 L 0 -240 L 200 -180 Z" fill="#5a3e26" stroke={INK} strokeWidth={7} />
            <rect x={-30} y={-90} width={60} height={90} fill="#2a1a10" /></g>)}
          {/* salmon drying racks */}
          {[680, 1180].map((x, i) => <g key={i}><line x1={x - 90} y1={820} x2={x - 90} y2={680} stroke="#5a3e26" strokeWidth={8} /><line x1={x + 90} y1={820} x2={x + 90} y2={680} stroke="#5a3e26" strokeWidth={8} /><line x1={x - 100} y1={690} x2={x + 100} y2={690} stroke="#5a3e26" strokeWidth={8} />
            {Array.from({length: 5}).map((_, k) => <path key={k} d={`M ${x - 70 + k * 35} 694 q -10 40 0 70 q 10 -30 0 -70`} fill="#e0805a" stroke={INK} strokeWidth={3} />)}</g>)}
          <g opacity={rich}>{[[420, 2], [900, 6], [1440, 1]].map(([x, n], i) => Array.from({length: n as number}).map((_, k) => <rect key={i + '-' + k} x={(x as number) - 30} y={560 - k * 34} width={60} height={28} rx={4} fill={T.gold} stroke={INK} strokeWidth={3} />))}</g>
        </Svg>},
      ]} />
      <Statement text="Hunter-gatherers were never all the same." at={A(L, 'g14', 2)} out={A(L, 'g15', -4)} y={160} size={58} />
      <Lower at={A(L, 'g15', 0)} out={A(L, 'g16', -4)} kicker="near rich fishing grounds" text="stored food · permanent villages · wealth gaps" color={T.gold} y={160} />
      <Statement text="Once wealth could be stored, relationships began to change." at={A(L, 'g16', 4)} y={160} size={52} hi={['stored,']} />
      <EvTag kind="anth" at={A(L, 'g15', 0)} />
      <Src at={A(L, 'g15', 10)} text="e.g. Pacific Northwest coast (Ames 1994)" />
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {baby: Baby, expensive: Expensive, others: Others, aka: Aka, gran: Gran, pair: Pair, share: Share, meat: MeatScene, nothing: Nothing, equal: Equal, leave: Leave, variety: Variety};
export const _s3 = [LightPool, FireGlow, NightGrade, Beast, Ember, SpearProp, RIVAL, Lit, Ill];
