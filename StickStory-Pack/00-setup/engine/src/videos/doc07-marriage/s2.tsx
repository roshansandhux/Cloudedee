// doc07 chapter 4 (Were Humans Naturally Monogamous?) + chapter 5 (Love, Jealousy and Attraction).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, clamp01, Counter} from '../../doc/lib';
import {Appear, Statement, DarkBg, Stamp, Chip} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth, LightPool, Hush} from '../../doc/cine';
import {Steppe, PAL, Fire, FireGlow, NightGrade, Hut, Beast, LOOK, ReconTag, Ember, Stars} from '../../doc/ice';
import {Scale} from '../../doc/div';
import {pop} from '../../doc/ins';
import {EvTag, TALI18, KAEL, RIVAL, Vole, Gorilla, Heart, Cow, Goat, Field, ClayTablet, INK} from '../../doc/mar';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Lit, NoChip, Card, Svg} from './common';

const Fig: React.FC<{x: number; y: number; s?: number; c: string; o?: number}> = ({x, y, s = 1, c, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><circle cx={0} cy={-30} r={14} fill={c} /><path d="M -20 16 Q 0 -18 20 16 Z" fill={c} /></g>
);

// ---------------------------------------------------------------- CH4 the big question
export const Q: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tilt = Math.sin(f / 14) * 10;
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,80" seed="q4" />
      <Svg><Scale x={960} y={860} s={0.85} tilt={tilt} left={<g><Fig x={0} y={-20} c="#ff8aa8" s={2} /></g>} right={<g>{[-50, 0, 50].map((dx) => <Fig key={dx} x={dx} y={-20} c={T.gold} s={1.6} />)}</g>} /></Svg>
      <Statement text="One of the most argued-about questions in human science" at={A(L, 'd01', 2)} out={A(L, 'd02', -4)} y={160} size={52} />
      <Statement text="Are humans naturally monogamous?" at={A(L, 'd02', 2)} y={160} size={70} hi={['monogamous?']} hiColor="#ff8aa8" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 Ethnographic Atlas
export const Atlas: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const N = 1231, cols = 41; const color = ramp(f, A(L, 'd04', 0), P(L, 'd04', 0.7)); const mono = ramp(f, A(L, 'd05', 0), P(L, 'd05', 0.4)); const poly = ramp(f, P(L, 'd05', 0.55), P(L, 'd05', 0.75));
  const nP = Math.round(N * 0.85);
  return (
    <AbsoluteFill>
      <DarkBg tint="40,50,80" seed="at" />
      <Svg style={{transform: `scale(${1.02 + f * 0.00006})`}}>
        {Array.from({length: N}).map((_, i) => { const x = 240 + (i % cols) * 22, y = 250 + Math.floor(i / cols) * 22; const at = A(L, 'd03', 10) + i * 0.08;
          const isPA = i >= N - 4; const c = isPA && poly > 0 ? '#ff6a6a' : i < nP ? (color > i / nP ? T.gold : '#3a4458') : (mono > 0 ? T.cyan : '#3a4458');
          return <rect key={i} x={x} y={y} width={17} height={17} rx={3} fill={c} opacity={ramp(f, at, at + 6)} />; })}
      </Svg>
      <div style={{position: 'absolute', left: 1180, top: 300, width: 640}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted, opacity: ramp(f, A(L, 'd03', 20), A(L, 'd03', 34))}}>ETHNOGRAPHIC ATLAS · 1,231 SOCIETIES</div>
        <div style={{marginTop: 30, opacity: color}}><span style={{fontFamily: F.head, fontWeight: 900, fontSize: 90, color: T.gold}}>≈85%</span><div style={{fontFamily: F.body, fontWeight: 700, fontSize: 28, color: T.text}}>allowed a man more than one wife</div></div>
        <div style={{marginTop: 26, opacity: mono}}><span style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.cyan}}>≈15%</span><div style={{fontFamily: F.body, fontWeight: 700, fontSize: 28, color: T.text}}>strictly monogamous</div></div>
        <div style={{marginTop: 26, opacity: poly}}><span style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: '#ff6a6a'}}>4</span><div style={{fontFamily: F.body, fontWeight: 700, fontSize: 28, color: T.text}}>allowed a woman more than one husband</div></div>
      </div>
      <EvTag kind="anth" at={4} />
      <Src at={A(L, 'd03', 20)} text="Murdock, Ethnographic Atlas (1967)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 allowed ≠ done
export const Twist: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const wealth = ramp(f, P(L, 'd08', 0.55), P(L, 'd08', 0.7)); const hadza = ramp(f, A(L, 'd09', 0), A(L, 'd09', 16)); const fora = ramp(f, A(L, 'd09b', 0), A(L, 'd09b', 16));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,50,40" seed="tw" />
      <Statement text="So humans are polygamous? Not so fast." at={A(L, 'd06', 2)} out={A(L, 'd07', -4)} y={160} size={60} hi={['fast.']} hiColor={T.red} />
      <AbsoluteFill style={{opacity: io(f, A(L, 'd07', 0), A(L, 'd09', -6))}}>
        <Statement text="ALLOWED ≠ DONE" at={A(L, 'd07', 4)} y={160} size={84} hi={['≠']} hiColor={T.gold} />
        <Svg>
          {[0, 1].map((k) => <g key={k}><rect x={360 + k * 700} y={360} width={500} height={400} rx={24} fill="rgba(20,16,12,0.8)" stroke={k ? T.gold : T.cyan} strokeWidth={3} />
            <text x={610 + k * 700} y={420} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={k ? T.gold : T.cyan}>{k ? 'a few rich men' : 'most men'}</text>
            {k === 0 ? <><Fig x={560} y={620} s={3} c={T.cyan} /><Fig x={660} y={620} s={3} c="#ff8aa8" /></>
              : <><Fig x={1210} y={620} s={3} c={T.gold} /><Fig x={1300} y={620} s={2.6} c="#ff8aa8" /><Fig x={1380} y={620} s={2.6} c="#ff8aa8" /></>}
          </g>)}
          <g opacity={wealth}><Cow x={1380} y={860} s={0.35} seed={1} /><Goat x={1180} y={860} s={0.4} seed={2} /><Field x={1460} y={830} w={200} rows={2} /></g>
        </Svg>
        <Appear at={P(L, 'd08', 0.6)}><Chip x={1310} y={330} text="WEALTH: HERDS · LAND · STATUS" color={T.gold} size={24} center /></Appear>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: io(f, A(L, 'd09', 0), A(L, 'd09b', -4))}}>
        <Svg>{Array.from({length: 100}).map((_, i) => { const x = 300 + (i % 20) * 66, y = 360 + Math.floor(i / 20) * 110; const two = i % 25 === 7; const t = ramp(f, A(L, 'd09', 6) + i * 0.6, A(L, 'd09', 14) + i * 0.6);
          return <g key={i} opacity={t}><Fig x={x} y={y} s={1.6} c={two ? T.gold : '#8a96a8'} />{two && <><Fig x={x + 18} y={y + 10} s={1.1} c="#ff8aa8" /><Fig x={x - 18} y={y + 10} s={1.1} c="#ff8aa8" /></>}</g>; })}</Svg>
        <Lower at={A(L, 'd09', 6)} kicker="Hadza · Tanzania" text="≈ 4% of men have two wives — usually not for long" color={T.green} y={160} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: fora}}>
        <Svg><g transform="translate(960,640)"><rect x={-300} y={-160} width={600} height={260} rx={30} fill="rgba(20,16,12,0.85)" stroke={T.muted} strokeWidth={3} />
          <text x={0} y={-90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.text}>hunter-gatherer savings</text>
          <text x={0} y={10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={90} fill={T.gold}>≈ 0</text></g></Svg>
        <Statement text="Very little wealth = few second wives" at={A(L, 'd09b', 6)} y={160} size={56} />
      </AbsoluteFill>
      <EvTag kind="anth" at={A(L, 'd08', 0)} />
      <Src at={A(L, 'd09', 10)} text="Marlowe, The Hadza (2010)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 body size
export const Body: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const hum = ramp(f, A(L, 'd12', -6), A(L, 'd12', 16)); const read = ramp(f, A(L, 'd13', 0), A(L, 'd13', 16));
  return (
    <AbsoluteFill>
      <DarkBg tint="50,60,50" seed="bo" />
      <Svg><line x1={120} y1={900} x2={1800} y2={900} stroke="rgba(243,228,196,0.3)" strokeWidth={4} />
        <g opacity={1 - hum * 0.75} transform={`translate(${-hum * 200},0)`}><Gorilla x={560} y={900} s={1.0} /><Gorilla x={900} y={900} s={0.55} c="#4a4a54" />
          <text x={560} y={960} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.text}>male</text>
          <text x={900} y={960} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.text}>female</text></g>
      </Svg>
      <AbsoluteFill style={{opacity: hum}}>
        <Person x={1300} y={900} s={0.42} look={LOOK.oru} pose="hips" seed={1} />
        <Person x={1560} y={900} s={0.37} look={LOOK.neka} pose="down" seed={2} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 300, top: 220, opacity: io(f, A(L, 'd11', 6), A(L, 'd12', -6))}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text}}>≈ 2×</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: T.muted}}>GORILLA MALES vs FEMALES · ONE MALE, MANY FEMALES</div></div>
      <div style={{position: 'absolute', left: 1180, top: 220, opacity: hum}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.gold}}>15–20%</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: T.muted}}>HUMANS · ON AVERAGE</div></div>
      <AbsoluteFill style={{opacity: read}}>
        <Chip x={520} y={520} text="SOME: mostly pair bonds" color={T.green} size={30} center />
        <Chip x={520} y={600} text="OTHERS: not that simple" color={T.red} size={30} center />
      </AbsoluteFill>
      <EvTag kind="hyp" at={A(L, 'd10', 6)} />
      <Src at={A(L, 'd12', 0)} text="Plavcan 2012; Gordon 2006" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 brain chemistry / prairie voles
export const Brain: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const hum = ramp(f, A(L, 'd15', 0), A(L, 'd15', 20)); const warn = ramp(f, P(L, 'd15', 0.45), P(L, 'd15', 0.6));
  const heart = 0.6 + 0.4 * Math.sin(f / 10);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 640, 1.3], [A(L, 'd15'), 960, 560, 1.0], [d, 960, 540, 1.04]]} layers={[
        {depth: 0.3, node: <AbsoluteFill style={{background: 'linear-gradient(#7aa0c8, #c8d8a0)'}} />},
        {depth: 1, node: <Svg><rect x={-200} y={820} width={2400} height={400} fill="#6a8a3a" />
          {Array.from({length: 60}).map((_, i) => <path key={i} d={`M ${i * 36} 830 q 6 -40 14 -70`} stroke="#4f7a2a" strokeWidth={5} fill="none" />)}
          <g opacity={1 - hum * 0.6}><Vole x={820} y={840} s={1.2} heart={heart} /><Vole x={1100} y={840} s={1.1} flip heart={heart} /></g></Svg>},
      ]} />
      {['OXYTOCIN', 'VASOPRESSIN'].map((t, i) => <Appear key={t} at={P(L, 'd14', 0.2 + i * 0.12)} out={A(L, 'd15', -4)}><Chip x={560 + i * 800} y={360} text={t} color={i ? T.cyan : '#ff8aa8'} size={34} center /></Appear>)}
      <AbsoluteFill style={{opacity: hum}}>
        <Person x={1500} y={960} s={0.36} look={TALI18} pose="down" seed={2} />
        <Svg><g opacity={warn} transform="translate(960,420)"><path d="M 0 -120 L 130 100 L -130 100 Z" fill="#f2c14e" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><text x={0} y={70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={120} fill={INK}>!</text></g></Svg>
        <Statement text="But we are not prairie voles." at={P(L, 'd15', 0.4)} y={160} size={60} hi={['not']} hiColor={T.red} />
      </AbsoluteFill>
      <Lower at={A(L, 'd14', 6)} out={A(L, 'd15', -4)} kicker="prairie voles" text="lifelong bonds, helped by hormones" color={T.gold} y={160} />
      <EvTag kind="hyp" at={4} />
      <Src at={A(L, 'd14', 20)} text="Young & Wang, Nature Neuroscience 2004" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 serial monogamy
export const Serial: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const p = ramp(f, A(L, 'd18', 0), B(L, 'd18'), easeOut); const big = ramp(f, A(L, 'd20', 0), A(L, 'd20', 16));
  const segs: [number, number, string][] = [[0.05, 0.42, '#ff8aa8'], [0.5, 0.95, T.gold]];
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,60" seed="se" />
      <Statement text="So what's the honest answer?" at={A(L, 'd16', 2)} out={A(L, 'd17', -4)} y={160} size={64} />
      <Statement text="A pair-bonding species — but a flexible one." at={A(L, 'd17', 2)} out={A(L, 'd20', -4)} y={160} size={56} hi={['pair-bonding', 'flexible']} />
      <Svg style={{transform: `scale(${1 + f * 0.00005})`}}>
        <line x1={200} y1={560} x2={1720} y2={560} stroke="rgba(243,228,196,0.25)" strokeWidth={10} strokeLinecap="round" />
        <text x={200} y={630} fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.muted}>A LIFE</text>
        {segs.map(([a, b, c], i) => { const s = clamp01((p - a) / (b - a)); if (s <= 0) return null; return <g key={i}>
          <rect x={200 + 1520 * a} y={540} width={1520 * (b - a) * s} height={40} rx={20} fill={c} />
          <Heart x={200 + 1520 * (a + (b - a) / 2)} y={460} s={0.4} c={c} o={s} crack={i === 0 ? ramp(f, P(L, 'd18', 0.55), P(L, 'd18', 0.65)) : 0} /></g>; })}
        <g opacity={ramp(f, A(L, 'd19', 0), A(L, 'd19', 14)) * (1 - big)}><text x={960} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={36} fill={T.text}>Hadza: divorce often = two people stop living together</text></g>
      </Svg>
      <Big at={A(L, 'd20', 4)} y={700} text="SERIAL MONOGAMY" sub="one partner at a time" color="#ff8aa8" size={110} />
      <EvTag kind="anth" at={A(L, 'd19', 0)} />
      <Src at={A(L, 'd19', 10)} text="Marlowe 2004; Blurton Jones et al. 2000" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 is love a modern invention?
export const LoveQ: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #3a1a2a, #0a0408 75%)'}} />
      <Svg><Heart x={960} y={520} s={1.6 + 0.06 * Math.sin(f / 8)} />
        <g transform={`translate(1340,${470 + Math.sin(f / 12) * 10}) rotate(30)`}><path d="M 0 0 Q 60 -160 20 -300 Q -10 -160 0 0 Z" fill="#f4efe6" stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={22} y2={-290} stroke={INK} strokeWidth={4} /></g></Svg>
      <Statement text="Did they love each other?" at={A(L, 'e01', 2)} out={P(L, 'e01', 0.4)} y={160} size={66} hi={['love']} hiColor="#ff8aa8" />
      <Statement text="Or did poets invent romantic love?" at={P(L, 'e01', 0.42)} y={160} size={62} hi={['poets']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 1992 study: 147 of 166 cultures
export const Study: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const lit = ramp(f, A(L, 'e05', 0), P(L, 'e05', 0.6)); const rest = ramp(f, A(L, 'e06', 0), A(L, 'e06', 20)); const poem = ramp(f, A(L, 'e06b', -6), A(L, 'e06b', 14));
  const N = 166; const on = Math.round(147 * lit);
  return (
    <AbsoluteFill>
      <DarkBg tint="80,40,60" seed="st" />
      <AbsoluteFill style={{opacity: 1 - poem}}>
        <Svg style={{transform: `scale(${1.02 + f * 0.00005})`}}>
          {Array.from({length: N}).map((_, i) => { const x = 230 + (i % 21) * 40, y = 300 + Math.floor(i / 21) * 70; const t = ramp(f, A(L, 'e03', 0) + i * 0.4, A(L, 'e03', 10) + i * 0.4);
            const isOn = i < on; const unk = i >= 147 && rest > 0;
            return <g key={i} opacity={t}><Heart x={x} y={y} s={0.16} c={isOn ? '#ff6a8a' : unk ? '#8a7aa0' : '#3a3044'} />{unk && <text x={x} y={y + 8} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={18} fill="#fff">?</text>}</g>; })}
        </Svg>
        <div style={{position: 'absolute', left: 1160, top: 300, width: 680}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>1992 · 166 CULTURES</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, lineHeight: 1.05, opacity: lit}}><Counter f0={A(L, 'e05', 0)} f1={P(L, 'e05', 0.6)} to={147} fmt={(v) => String(Math.round(v))} /><span style={{fontSize: 50, color: '#ff8aa8'}}> / 166</span></div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, color: '#ff8aa8', opacity: lit}}>clear signs of romantic love (≈ 9 in 10)</div>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: '#c6d0de', marginTop: 20, opacity: rest}}>the rest: probably just not written down</div>
        </div>
        {['love songs', 'elopements', 'longing', 'running away together'].map((t, i) => <Appear key={t} at={P(L, 'e04', 0.03 + i * 0.22)} out={A(L, 'e05', -2)}><Chip x={1160 + (i % 2) * 330} y={720 + Math.floor(i / 2) * 80} text={t} color="#ff8aa8" size={28} /></Appear>)}
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: poem}}>
        <Svg><ClayTablet x={640} y={560} w={380} h={480} p={ramp(f, A(L, 'e06b', 0), P(L, 'e06b', 0.5))} seed="poem" rot={-4} />
          <g transform="translate(1260,560) rotate(3)"><rect x={-220} y={-260} width={440} height={520} fill="#e8d4a0" stroke={INK} strokeWidth={6} />
            {Array.from({length: 9}).map((_, i) => <path key={i} d={`M -180 ${-200 + i * 50} q 60 -10 120 0 t 120 0 t 100 0`} stroke="#6a4a2a" strokeWidth={4} fill="none" opacity={ramp(f, P(L, 'e06b', 0.2 + i * 0.04), P(L, 'e06b', 0.25 + i * 0.04))} />)}</g></Svg>
        <Lower at={A(L, 'e06b', 6)} kicker="Mesopotamia · ancient Egypt" text="some of the oldest love poetry we know" color="#ff8aa8" y={160} />
        <Appear at={P(L, 'e06b', 0.6)}><Chip x={960} y={900} text="LONGING · JEALOUSY · IMPATIENCE" color={T.gold} size={30} center /></Appear>
      </AbsoluteFill>
      <EvTag kind="anth" at={A(L, 'e02', 0)} out={A(L, 'e06b', -6)} /><EvTag kind="write" at={A(L, 'e06b', 0)} />
      <Src at={A(L, 'e03', 0)} text="Jankowiak & Fischer, Ethnology 1992" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 Tali and Kael by the fire
export const FireLove: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const beat = 1 + 0.06 * Math.max(0, Math.sin(f / 4.2)) ** 6;
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 600, 1.0], [d, 960, 640, 1.35]]} dof={1.6} layers={[
        {depth: 0.1, node: <Steppe pal={PAL.night} seed="fl" moon={[1500, 200, 34]} stars={1} milky={1} clouds={0} />},
        {depth: 0.85, node: <Svg><Fire x={960} y={900} s={0.55} k={0.8} /></Svg>},
        {depth: 1, node: <Lit k={0.8} warm={0.8}><Person x={760} y={1010} s={0.38} look={TALI18} pose="down" mouth="smile" gaze={1} seed={1} /><Person x={1160} y={1012} s={0.39} look={KAEL} pose="down" mouth="smile" gaze={-1} seed={2} flip /></Lit>},
      ]} />
      <FireGlow x={960} y={840} r={760} k={1} /><NightGrade o={0.5} lights={[[960, 840, 860]]} />
      <Ember n={30} seed="fle" area={[600, 300, 1320, 900]} />
      <Svg><Heart x={960} y={430} s={0.45 * beat} o={0.85} /></Svg>
      {['THE RACING HEART', 'THE SLEEPLESS NIGHTS', 'ONE PERSON'].map((t, i) => <Appear key={t} at={P(L, 'e07', 0.32 + i * 0.2)} out={i < 2 ? P(L, 'e07', 0.52 + i * 0.2) : undefined}><div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 52, letterSpacing: 6, color: '#ffd0da', textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>{t}</div></Appear>)}
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 jealousy
export const Jeal: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const alarm = ramp(f, A(L, 'e09', 0), A(L, 'e09', 14)); const conflict = ramp(f, A(L, 'e10', 0), A(L, 'e10', 16)); const calm = ramp(f, A(L, 'e11', 0), A(L, 'e11', 16));
  const ring = Math.sin(f / 1.6) * 10 * alarm * (1 - conflict);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(${120 + 60 * conflict * (1 - calm)},30,30,1), #0a0404 75%)`}} />
      <Svg>
        <g opacity={1 - conflict}><Heart x={760} y={560} s={1.3} crack={ramp(f, A(L, 'e08', 6), B(L, 'e08'))} />
          <g transform={`translate(1240,520) rotate(${ring})`} opacity={alarm}><path d="M -110 60 Q -110 -110 0 -110 Q 110 -110 110 60 L 140 100 L -140 100 Z" fill="#f2c14e" stroke={INK} strokeWidth={8} /><circle cx={0} cy={120} r={26} fill="#f2c14e" stroke={INK} strokeWidth={6} /></g>
          <text x={1240} y={720} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text} opacity={alarm}>ALARM SYSTEM</text></g>
      </Svg>
      <AbsoluteFill style={{opacity: conflict * (1 - calm)}}>
        <Person x={700} y={940} s={0.36} look={KAEL} pose="point" mouth="frown" brow="worry" seed={1} />
        <Person x={1220} y={940} s={0.36} look={RIVAL} pose="point" mouth="frown" brow="worry" seed={2} flip />
        <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${940 + i * 14} ${520 + i * 30} l 20 -20 l -10 30 l 24 -14`} stroke="#ffb35a" strokeWidth={6} fill="none" opacity={0.5 + 0.5 * Math.sin(f / 3 + i)} />)}</Svg>
        <Lower at={A(L, 'e10', 10)} kicker="in hunter-gatherer groups" text="partners: a top cause of serious conflict" color={T.red} y={160} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: calm}}>
        {['JOKING', 'PUBLIC DISCUSSION', 'SHARING', 'MOVING TO ANOTHER BAND'].map((t, i) => <Appear key={t} at={P(L, 'e11', 0.12 + i * 0.2)}><Chip x={960} y={330 + i * 120} text={t} color={T.green} size={42} center /></Appear>)}
        <Statement text="Ways to calm things down" at={A(L, 'e11', 0)} y={160} size={56} />
      </AbsoluteFill>
      <Statement text="Love has a shadow." at={A(L, 'e08', 2)} out={A(L, 'e09', -4)} y={160} size={70} hi={['shadow.']} hiColor={T.red} />
      <Statement text="Jealousy: recorded in cultures all over the world" at={A(L, 'e09', 2)} out={A(L, 'e10', -4)} y={160} size={52} />
      <EvTag kind="hyp" at={A(L, 'e09', 0)} out={A(L, 'e10', -4)} /><EvTag kind="anth" at={A(L, 'e10', 0)} />
      <Src at={A(L, 'e09', 10)} text="Buss 2000; Knauft 1991" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 the rival's joke
export const Rival: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const laugh = ramp(f, A(L, 'e13', 0), A(L, 'e13', 8)); const late = ramp(f, P(L, 'e13', 0.55), P(L, 'e13', 0.65));
  const shake = laugh * (1 - ramp(f, B(L, 'e13'), B(L, 'e13', 20))) * Math.sin(f / 2) * 4;
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [A(L, 'e13'), 1150, 600, 1.25], [A(L, 'e14'), 960, 560, 0.95], [d, 960, 540, 1.0]]} dof={1} layers={[
        {depth: 0.1, node: <Steppe pal={PAL.night} seed="rv" moon={[300, 180, 30]} stars={1} snowField={0.8} clouds={0.2}><Hut x={1700} y={790} s={0.5} glow={0.5} /></Steppe>},
        {depth: 0.85, node: <Svg><Fire x={960} y={900} s={0.55} k={0.8} /></Svg>},
        {depth: 1, node: <Lit k={0.75} warm={0.7}>
          <Person x={520} y={980} s={0.34} look={RIVAL} pose="point" mouth="grin" seed={1} />
          {[[700, LOOK.hunter1], [1260, LOOK.woman2], [1440, LOOK.man3], [860, LOOK.kid2]].map(([x, l], i) => <div key={i} style={{transform: `translateY(${i % 2 ? shake : -shake}px)`}}><Person x={x as number} y={990 + i * 4} s={i === 3 ? 0.22 : 0.32} look={l as any} pose="down" mouth={laugh > 0.5 ? 'grin' : 'smile'} seed={i + 2} flip={(x as number) > 960} /></div>)}
          <Person x={1100} y={995} s={0.35} look={KAEL} pose="down" mouth={late > 0.5 ? 'grin' : 'flat'} brow={late > 0.5 ? 'flat' : 'worry'} seed={9} flip />
          <Person x={1650} y={990} s={0.33} look={TALI18} pose="hips" mouth="flat" seed={10} flip />
        </Lit>},
      ]} />
      <FireGlow x={960} y={840} r={760} k={0.9} /><NightGrade o={0.5} lights={[[960, 840, 900]]} />
      <Appear at={P(L, 'e12', 0.55)} out={A(L, 'e13', 10)}><div style={{position: 'absolute', left: 300, top: 360, padding: '16px 26px', borderRadius: 18, background: 'rgba(250,240,220,0.94)', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#3a2a1a'}}>"Kael caught a fish? Must have been a slow one."</div></Appear>
      <Appear at={P(L, 'e13', 0.6)} out={A(L, 'e14', -4)}><Chip x={1100} y={460} text="…a little too late" color={T.gold} size={30} center /></Appear>
      <Statement text="30 people. One fire. All winter. No enemies." at={A(L, 'e14', 6)} y={160} size={56} hi={['enemies.']} />
      <ReconTag /><EvTag kind="recon" y={104} />
    </AbsoluteFill>
  );
};

export const SCENES2: Record<string, React.FC<SP>> = {q: Q, atlas: Atlas, twist: Twist, body: Body, brain: Brain, serial: Serial, love_q: LoveQ, study: Study, fire_love: FireLove, jeal: Jeal, rival: Rival};
export const _s2 = [random, Stamp, LightPool, Hush, Hut, Beast, Stars, NameTag, NoChip, Card, pop, Big];
