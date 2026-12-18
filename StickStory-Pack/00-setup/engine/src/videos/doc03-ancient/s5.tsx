// Chapter 10 (sleeping among predators) + chapter 11 (were they happier than us? + ending).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Steppe, PAL, mixPal, Fire, FireGlow, NightGrade, Hut, Beast, LOOK, BabyProp, Svg, ReconTag, Ember, Blanket, Stars, CaveMouth, Tree} from '../../doc/ice';
import {SP, A, B, P, Big, Lower, Src, io, Lit, NoChip, Card} from './common';

const Lying: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', inset: 0, transform: 'rotate(-90deg)', transformOrigin: `${x}px ${y}px`}}>{children}</div>
);
const Glints: React.FC<{pts: [number, number][]; o: number; c?: string}> = ({pts, o, c = '#ffe27a'}) => {
  const f = useCurrentFrame();
  return <g>{pts.map(([x, y], i) => { const bl = (f + i * 37) % 120 < 6 ? 0.1 : 1; return <g key={i} opacity={o * (0.6 + 0.4 * Math.sin(f / 9 + i))}>
    <ellipse cx={x} cy={y} rx={9} ry={7 * bl} fill={c} /><ellipse cx={x + 34} cy={y} rx={9} ry={7 * bl} fill={c} />
    <ellipse cx={x + 17} cy={y} rx={60} ry={30} fill={c} opacity={0.08} /></g>; })}</g>;
};

// sleeping camp (people lying around a low fire)
const SleepCamp: React.FC<{d: number; k: number; seed: string; ks?: [number, number, number, number][]; awake?: number; children?: React.ReactNode}> = ({d, k, seed, ks, awake = -1, children}) => {
  const f = useCurrentFrame();
  const sl: [number, number, any, number][] = [[520, 840, LOOK.oru, 0.36], [700, 870, LOOK.tali, 0.24], [1280, 840, LOOK.neka, 0.36], [1500, 860, LOOK.sena, 0.32], [320, 860, LOOK.hunter1, 0.34]];
  return (
    <Cam d={d} ks={ks ?? [[0, 1.0, 0, 0], [d, 1.06, 0, -10]]}>
      <Steppe pal={PAL.night} stars={1} milky={0.6} seed={seed}>
        <Hut x={140} y={720} s={0.45} dark={0.6} /><Hut x={1800} y={720} s={0.45} dark={0.6} bones />
        <Fire x={960} y={880} s={0.35 + k * 0.6} k={k} />
      </Steppe>
      <Lit k={0.45 + k * 0.35} warm={0.6}>
        {sl.map(([x, y, lk, s], i) => i === awake ? null : <Lying key={i} x={x} y={y}><Person x={x} y={y} s={s} look={lk} sleep mouth="flat" seed={i} /></Lying>)}
      </Lit>
      <Svg><g opacity={0.9}><Blanket x={300} y={860} w={300} h={64} c="#6a4a2c" /><Blanket x={1080} y={860} w={300} h={64} c="#7a5634" /><Blanket x={620} y={880} w={190} h={46} c="#8a6440" /></g>
        <g transform="translate(1110,790) scale(0.26)"><BabyProp /></g></Svg>
      {children}
      <FireGlow x={960} y={820} r={500 + 400 * k} k={0.4 + 0.6 * k} />
      <Ember n={14} seed={seed} o={k} area={[820, 500, 1100, 880]} />
      <NightGrade o={0.45 - k * 0.2} lights={[[960, 820, 500 + 300 * k]]} />
    </Cam>
  );
};

// ---------------------------------------------------------------- CH10 dark: the fire burns low, things are moving
export const Dark: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const nod = Math.sin(f / 22) * 8 + (f % 140 < 30 ? 14 : 0);
  const eyes = ramp(f, A(L, 'j02', 10), A(L, 'j02', 40));
  return (
    <AbsoluteFill style={{background: '#010206'}}>
      <SleepCamp d={d} k={0.35} seed="dk1" awake={1} ks={[[0, 1.15, 0, 40], [A(L, 'j02'), 1.0, 0, 0], [d, 1.3, 0, -40]]}>
        <Lit k={0.75} warm={0.6}><Person x={760} y={990} s={0.26} look={LOOK.tali} pose="down" mouth="flat" brow="worry" seed={2} style={{transform: `rotate(${nod}deg)`, transformOrigin: '760px 990px'}} /></Lit>
        <Lit k={0.8} warm={0.6}><Person x={1180} y={1000} s={0.38} look={LOOK.sena} pose="point" talk mouth="o" flip seed={4} /></Lit>
        <Svg><Glints pts={[[200, 650], [1700, 640], [1560, 690]]} o={eyes} /></Svg>
      </SleepCamp>
      <Appear at={A(L, 'j01', 10)} out={A(L, 'j02', -4)}><Chip x={960} y={140} center text="Bo asleep · Tali fighting to stay awake" color={T.gold} size={30} /></Appear>
      <Statement text="And out in the dark, things are moving." at={A(L, 'j02', 0)} y={140} size={56} />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 pred: cave lions, wolves, cave hyenas
export const Pred: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const a = (at: number) => ramp(f, at, at + 24, easeOut);
  return (
    <AbsoluteFill style={{background: '#020308'}}>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [d, 1.12, 0, 20]]}>
        <Steppe pal={mixPal(PAL.night, PAL.predawn, 0.15)} stars={1} milky={0.3} seed="pr" moon={[1500, 220, 40]}>
          <g opacity={a(P(L, 'j04', 0.05))} transform={`translate(${520 - a(P(L, 'j04', 0.05)) * 80},880)`}><Beast kind="lion" x={0} y={0} s={0.9} walk={1} dark={0.55} eyes /></g>
          <g opacity={a(P(L, 'j04', 0.35))}>{[0, 1, 2].map((i) => <Beast key={i} kind="wolf" x={1100 + i * 170 - a(P(L, 'j04', 0.35)) * 60} y={900 + (i % 2) * 20} s={0.55} walk={1} dark={0.55} eyes seed={i} />)}</g>
          <g opacity={a(P(L, 'j04', 0.6))}><Beast kind="hyena" x={1650} y={920} s={0.65} walk={1} flip dark={0.55} eyes /></g>
        </Steppe>
        <NightGrade o={0.35} lights={[[960, 1100, 400]]} />
      </Cam>
      <Statement text="Thirty thousand years ago, the nights belonged to predators." at={A(L, 'j03', 0)} out={A(L, 'j04', -4)} y={140} size={52} hi={['predators.']} />
      <Appear at={P(L, 'j04', 0.1)} out={A(L, 'j05', -4)}><Chip x={440} y={600} center text="CAVE LIONS – bigger than today's" color={T.red} size={26} /></Appear>
      <Appear at={P(L, 'j04', 0.4)} out={A(L, 'j05', -4)}><Chip x={1260} y={640} center text="WOLF PACKS" color={T.red} size={26} /></Appear>
      <Appear at={P(L, 'j04', 0.62)} out={A(L, 'j05', -4)}><Chip x={1620} y={700} center text="CAVE HYENAS – hunted, scavenged, hoarded bones" color={T.red} size={24} /></Appear>
      <Big at={A(L, 'j05', 2)} y={420} text="So how could anyone sleep?" color={T.text} size={70} />
      <Src text="Natural History Museum; European cave palaeontology" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 defense: fire, the group, and something surprising
export const Defense: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const back = ramp(f, P(L, 'j06', 0.3), P(L, 'j06', 0.8), easeOut);
  return (
    <AbsoluteFill style={{background: '#010206'}}>
      <SleepCamp d={d} k={0.85} seed="df" ks={[[0, 1.0, 0, 0], [A(L, 'j07'), 0.92, 0, 20], [d, 1.0, 0, 0]]}>
        <Svg>
          <g opacity={1 - back * 0.7}><Beast kind="wolf" x={240 - back * 260} y={900} s={0.5} flip={back > 0.2} dark={0.6} eyes /></g>
          <g opacity={1 - back * 0.7}><Beast kind="hyena" x={1700 + back * 260} y={910} s={0.55} flip={back < 0.2} dark={0.6} eyes /></g>
          {f > A(L, 'j07') && [400, 760, 1160, 1520].map((x, i) => { const t = ((f + i * 20) % 80) / 80; return <path key={i} d={`M ${x} ${760 - t * 120} q 20 -20 40 0 q 20 20 40 0`} stroke="#cfd8f0" strokeWidth={4} fill="none" opacity={Math.sin(t * Math.PI) * 0.6 * ramp(f, A(L, 'j07'), A(L, 'j07', 20))} />; })}
        </Svg>
      </SleepCamp>
      {[['1', 'THE FIRE', 'j06'], ['2', 'THE GROUP', 'j07'], ['3', '???', 'j08']].map(([n, t, id], i) => <Appear key={n} at={A(L, id, 4)}>
        <div style={{position: 'absolute', left: 160 + i * 560, top: 110, width: 480, background: 'rgba(8,10,20,0.78)', borderRadius: 16, padding: '14px 20px', border: `2px solid ${i === 2 ? T.cyan : T.gold}`, display: 'flex', gap: 16, alignItems: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 54, color: i === 2 ? T.cyan : T.gold}}>{n}</div><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#fff'}}>{t}</div></div></Appear>)}
      <Appear at={P(L, 'j06', 0.4)} out={A(L, 'j07', 0)}><Chip x={960} y={300} center text="most animals keep away from flames and smoke · kept alive all night" color={T.gold} size={26} /></Appear>
      <Appear at={P(L, 'j07', 0.3)} out={A(L, 'j08', 0)}><Chip x={960} y={300} center text="people, voices, smells → not an easy target" color={T.gold} size={28} /></Appear>
      <Appear at={P(L, 'j08', 0.4)}><Chip x={960} y={300} center text="discovered by studying how the Hadza sleep" color={T.cyan} size={28} /></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 sentinel: 20 nights, 18 minutes
const SLEEPERS = 22; const NIGHTS = 20;
const asleep = (p: number, h: number, n: number) => {
  // p person, h hour 0..1 across the night; chronotype shift by "age"
  const start = 0.05 + ((p * 37) % 23) / 23 * 0.3; const end = 0.62 + ((p * 53) % 19) / 19 * 0.36;
  const wake = Math.sin(p * 12.9898 + h * 78.233 * 3 + n * 4.1) * 43758.5;
  return h > start && h < end && (wake - Math.floor(wake)) > 0.1;
};
export const Sentinel: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const fill = ramp(f, A(L, 'j10', 0), B(L, 'j10'));
  const reveal = ramp(f, A(L, 'j12', 0), P(L, 'j12', 0.6));
  const big = ramp(f, A(L, 'j13', -4), A(L, 'j13', 10));
  const end = ramp(f, A(L, 'j15', -6), A(L, 'j15', 14));
  const W = 1400, H = 540, X0 = 260, Y0 = 280, cols = 60;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #141a30, #04050a 78%)'}}>
      <AbsoluteFill style={{opacity: 1 - end}}>
        <Lower at={A(L, 'j09', 4)} out={A(L, 'j10', -4)} kicker="2017 study · Hadza, Tanzania" text="Sleep tracked for 20 nights" y={110} color={T.cyan} />
        <Svg>
          <text x={X0} y={Y0 - 20} fill="#8d9bb0" fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={3} opacity={ramp(f, A(L, 'j09'), A(L, 'j09', 14))}>ONE NIGHT · EACH ROW = ONE PERSON (SCHEMATIC)</text>
          {Array.from({length: SLEEPERS}).map((_, p) => Array.from({length: cols}).map((_, c) => { const h = c / cols; if (h > fill) return null; const s = asleep(p, h, 3);
            return <rect key={p + '-' + c} x={X0 + c * (W / cols)} y={Y0 + p * (H / SLEEPERS)} width={W / cols - 2} height={H / SLEEPERS - 4} rx={3} fill={s ? '#3a4a8a' : T.gold} opacity={s ? 0.7 : 0.95} />; }))}
          {fill > 0.95 && <g opacity={ramp(f, A(L, 'j11'), A(L, 'j11', 20))}>{Array.from({length: cols}).map((_, c) => { const h = c / cols; let all = true; for (let p = 0; p < SLEEPERS; p++) if (!asleep(p, h, 3)) { all = false; break; }
            return <rect key={c} x={X0 + c * (W / cols)} y={Y0 + H + 10} width={W / cols - 2} height={20} fill={all ? '#3a4a8a' : T.gold} />; })}
            <text x={X0} y={Y0 + H + 64} fill="#e8dcc0" fontFamily={F.head} fontWeight={800} fontSize={22}>SOMEONE AWAKE?</text></g>}
          <text x={X0} y={Y0 + H + 110} fill="#8d9bb0" fontFamily={F.head} fontWeight={700} fontSize={20} opacity={ramp(f, A(L, 'j10'), A(L, 'j10', 14))}>■ awake   ■ asleep · young → late; older → early; everyone wakes now and then</text>
        </Svg>
        {reveal > 0 && <AbsoluteFill style={{background: `rgba(4,5,10,${0.85 * reveal})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 40, color: '#c6d0de', opacity: reveal}}>in 20 nights, everyone was asleep at the same time for only</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 200 + big * 60, color: T.gold, opacity: reveal, textShadow: '0 0 60px rgba(242,184,75,0.4)'}}>{Math.round(18 * ramp(f, P(L, 'j12', 0.4), P(L, 'j12', 0.9), easeOut))} min</div>
          <Appear at={A(L, 'j14', 6)}><Chip x={960} y={760} center text="nobody planned it – night owls + early birds = a natural night watch" color={T.gold} size={30} /></Appear>
        </AbsoluteFill>}
        <Src text="Samson et al. 2017, Proc. R. Soc. B" />
      </AbsoluteFill>
      {end > 0 && <AbsoluteFill style={{opacity: end}}>
        <Steppe pal={PAL.night} stars={1} seed="sn" />
        <div style={{position: 'absolute', left: 140, top: 260, width: 760, height: 520, borderRadius: 24, background: 'rgba(10,14,30,0.85)', border: '2px solid #3a4a8a', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 40, top: 30, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.cyan}}>TEEN · 1:47 AM</div>
          <div style={{position: 'absolute', left: 230, top: 120, width: 300, height: 360, borderRadius: 30, background: '#1a2440', border: '6px solid #2a3454'}}><div style={{position: 'absolute', inset: 20, borderRadius: 16, background: 'linear-gradient(#5aa0ff,#a06aff)', opacity: 0.7 + 0.2 * Math.sin(f / 6)}} /></div>
        </div>
        <div style={{position: 'absolute', left: 1020, top: 260, width: 760, height: 520, borderRadius: 24, background: 'rgba(40,30,20,0.85)', border: `2px solid ${T.gold}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 40, top: 30, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.gold}}>GRANDPARENT · 5:00 AM</div>
          <div style={{position: 'absolute', left: 260, top: 150, width: 240, height: 300}}><svg width="240" height="300" viewBox="0 0 240 300"><path d="M 40 120 L 200 120 L 180 280 L 60 280 Z" fill="#e8dcc0" stroke="#1b1410" strokeWidth={6} /><path d="M 200 160 Q 250 180 200 230" fill="none" stroke="#1b1410" strokeWidth={8} />{[0, 1, 2].map((i) => <path key={i} d={`M ${90 + i * 30} 100 q 10 -${20 + Math.sin(f / 8 + i) * 8} 0 -50`} stroke="#c6d0de" strokeWidth={5} fill="none" />)}</svg></div>
        </div>
        <Big at={P(L, 'j15', 0.6)} y={860} text="That might have kept everyone alive." color={T.gold} size={54} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 night: Sena adds a log; her day is done
export const NightScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const flare = ramp(f, P(L, 'j17', 0.25), P(L, 'j17', 0.45));
  const k = 0.25 + flare * 0.7 - ramp(f, A(L, 'j19'), d) * 0.3;
  const eyes = (1 - ramp(f, P(L, 'j17', 0.5), P(L, 'j17', 0.8))) * ramp(f, P(L, 'j16', 0.5), P(L, 'j16', 0.7));
  const lie = ramp(f, P(L, 'j19', 0.3), P(L, 'j19', 0.6));
  const black = ramp(f, d - 50, d - 5);
  return (
    <AbsoluteFill style={{background: '#010206'}}>
      <SleepCamp d={d} k={k} seed="nt" awake={3} ks={[[0, 1.1, -200, 40], [A(L, 'j18'), 1.25, -260, 60], [d, 1.4, -300, 80]]}>
        {lie < 1 && <Lit k={0.7 + flare * 0.3} warm={0.7}><Person x={1300} y={1000} s={0.38} look={LOOK.sena} pose={f > A(L, 'j17') && flare < 1 ? 'give' : 'down'} prop={<g transform="rotate(20)"><rect x={-90} y={-14} width={180} height={28} rx={12} fill="#6a4a2c" stroke="#1b1410" strokeWidth={6} /></g>} mouth="flat" brow={eyes > 0.3 ? 'worry' : 'flat'} flip gaze={-0.6} seed={4} style={{opacity: 1 - lie}} /></Lit>}
        {lie > 0 && <Lit k={0.6} warm={0.6}><div style={{opacity: lie}}><Lying x={1500} y={860}><Person x={1500} y={860} s={0.32} look={LOOK.sena} sleep mouth="smile" seed={4} /></Lying></div></Lit>}
        <Svg><Glints pts={[[1760, 700], [1640, 730]]} o={eyes} /></Svg>
      </SleepCamp>
      <AbsoluteFill style={{background: '#000', opacity: black}} />
      <Appear at={P(L, 'j16', 0.4)} out={A(L, 'j17', 0)}><Chip x={960} y={140} center text="something out in the grass…" color={T.red} size={30} /></Appear>
      <Appear at={P(L, 'j17', 0.6)} out={A(L, 'j18', 0)}><Chip x={960} y={140} center text="whatever was out there moves on" color={T.gold} size={30} /></Appear>
      {['breathing', 'crackling wood', 'the wind'].map((t, i) => <Appear key={t} at={P(L, 'j18', 0.2 + i * 0.25)} out={A(L, 'j19', 0)}><div style={{position: 'absolute', left: 300 + i * 500, top: 130, width: 400, textAlign: 'center', fontFamily: F.head, fontStyle: 'italic', fontWeight: 700, fontSize: 34, color: '#cfd8f0'}}>{t}…</div></Appear>)}
      <Statement text="Her day is done." at={P(L, 'j19', 0.4)} y={160} size={64} color="#e8dcc0" />
      <ReconTag o={1 - black} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 happy: we don't know – don't romanticize
export const Happy: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const scale = ramp(f, A(L, 'm03', -6), A(L, 'm03', 14));
  const tilt = ramp(f, P(L, 'm03', 0.2), P(L, 'm04', 0.4), easeOut);
  const items = ['no medicine for infections', 'no help for a broken leg', 'many children died', 'hunger in bad seasons', 'violence existed too'];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #2a2018, #070504 78%)'}}>
      <AbsoluteFill style={{opacity: 1 - scale}}>
        <Statement text="So were ancient humans happier than us?" at={A(L, 'm01', 0)} y={300} size={70} hi={['happier']} />
        <Big at={P(L, 'm02', 0.1)} y={520} text="We don't know." color={T.gold} size={90} />
        <Appear at={P(L, 'm02', 0.5)}><div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', gap: 80}}>
          <svg width="260" height="80" viewBox="-130 -40 260 80"><rect x={-110} y={-14} width={220} height={28} rx={14} fill="#efe4cc" />{[[-110, -12], [-110, 12], [110, -12], [110, 12]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={18} fill="#efe4cc" />)}</svg>
          <svg width="160" height="120" viewBox="-80 -60 160 120"><path d="M 0 -50 L 50 30 L 0 50 L -50 30 Z" fill="#7a8692" /></svg>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.red}}>≠ 🙂?</div></div></Appear>
      </AbsoluteFill>
      {scale > 0 && <AbsoluteFill style={{opacity: scale}}>
        <Statement text="And we shouldn't romanticize their lives." at={A(L, 'm03', 0)} y={110} size={52} />
        <div style={{position: 'absolute', left: 160, top: 260}}>{items.map((t, i) => <div key={t} style={{opacity: ramp(f, P(L, 'm03', 0.2 + i * 0.14), P(L, 'm03', 0.26 + i * 0.14)), fontFamily: F.head, fontWeight: 800, fontSize: 36, color: '#e8dcc0', marginBottom: 18}}><span style={{color: T.red}}>✕</span> {t}</div>)}</div>
        <Svg>
          <g transform="translate(1320,520) scale(0.9)">
            <path d="M -60 260 L 60 260 L 20 0 L -20 0 Z" fill="#5a4a3a" />
            <g transform={`rotate(${-12 * tilt})`}><rect x={-320} y={-12} width={640} height={24} rx={12} fill="#8a7a66" stroke="#1b1410" strokeWidth={5} />
              <g transform="translate(-280,0)"><path d="M -110 140 L 110 140 L 80 60 L -80 60 Z" fill="#3a4a5a" stroke="#1b1410" strokeWidth={5} /><line x1={-80} y1={60} x2={0} y2={0} stroke="#c6d0de" strokeWidth={3} /><line x1={80} y1={60} x2={0} y2={0} stroke="#c6d0de" strokeWidth={3} />
                <text x={0} y={115} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={24}>ANTIBIOTICS</text><text x={0} y={-40} textAnchor="middle" fill={T.cyan} fontFamily={F.head} fontWeight={900} fontSize={24}>+ HEATING</text></g>
              <g transform="translate(280,0)"><path d="M -110 140 L 110 140 L 80 60 L -80 60 Z" fill="#dfe8f2" stroke="#1b1410" strokeWidth={5} /><line x1={-80} y1={60} x2={0} y2={0} stroke="#c6d0de" strokeWidth={3} /><line x1={80} y1={60} x2={0} y2={0} stroke="#c6d0de" strokeWidth={3} />
                <text x={0} y={115} textAnchor="middle" fill="#1b1410" fontFamily={F.head} fontWeight={900} fontSize={22}>ICE AGE WINTER</text></g>
            </g>
          </g>
        </Svg>
        <Appear at={A(L, 'm04', 10)}><Chip x={1320} y={330} center text="most of us would not trade" color={T.gold} size={30} /></Appear>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 gifts: what they had that many of us are short on
export const Gifts: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items: [string, string, number][] = [['OUTDOORS', 'moving their bodies', P(L, 'm06', 0.15)], ['NEVER ALONE', 'almost never', P(L, 'm06', 0.6)], ['MEANINGFUL WORK', 'hunt → eat · sew → stay warm', P(L, 'm07', 0.2)], ['REAL PEOPLE', 'not screens', P(L, 'm08', 0.2)], ['SLEPT CLOSE', 'under the stars', P(L, 'm09', 0.2)]];
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [d, 1.1, 0, -20]]}>
        <Steppe pal={mixPal(PAL.golden, PAL.dusk, ramp(f, 0, d))} seed="gf" sun={[1600, 420 + ramp(f, 0, d) * 200, 44]}><Hut x={300} y={760} s={0.5} glow={0.3} /><Fire x={960} y={880} s={0.4} k={0.5} /></Steppe>
        <Lit k={0.9} warm={0.5}>{[[560, LOOK.oru, 0.42], [740, LOOK.tali, 0.27], [1180, LOOK.neka, 0.42], [1380, LOOK.sena, 0.4]].map(([x, lk, s], i) => <Person key={i} x={x as number} y={1030} s={s as number} look={lk as any} pose={i === 2 ? 'hold' : 'down'} prop={i === 2 ? <BabyProp /> : undefined} mouth="smile" flip={i > 1} seed={i} />)}</Lit>
      </Cam>
      <Statement text="But they had some things many of us are short on." at={A(L, 'm05', 0)} out={A(L, 'm06', 0)} y={160} size={56} />
      {items.map(([t, s, at], i) => <Appear key={t} at={at} pop>
        <div style={{position: 'absolute', left: 90 + i * 352, top: 120, width: 330, textAlign: 'center', background: 'rgba(16,10,6,0.78)', borderRadius: 16, padding: '14px 10px', border: `2px solid ${T.gold}`}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 26, color: T.gold}}>{t}</div><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 18, color: '#e8dcc0', marginTop: 4}}>{s}</div></div></Appear>)}
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 mirror: our bodies are the same – screens as the new campfire
export const Mirror: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const morph = ramp(f, P(L, 'm11', 0.05), P(L, 'm11', 0.3), easeOut);
  const end = ramp(f, A(L, 'm12', -6), A(L, 'm12', 14));
  return (
    <AbsoluteFill style={{background: '#050404'}}>
      <AbsoluteFill style={{opacity: 1 - end}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, overflow: 'hidden'}}>
          <Steppe pal={PAL.night} stars={1} seed="mr"><Fire x={480} y={900} s={0.8} k={1} /></Steppe>
          <Lit k={0.85} warm={0.7}><Person x={300} y={1020} s={0.44} look={LOOK.neka} pose="down" mouth="smile" seed={1} /></Lit>
          <FireGlow x={480} y={840} k={1} r={600} />
        </div>
        <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, overflow: 'hidden', background: 'linear-gradient(#141826, #0a0c14)'}}>
          <div style={{position: 'absolute', left: 300, top: 640, width: 360, height: 240, borderRadius: 12, background: '#1a2440', border: '8px solid #2a3454', boxShadow: `0 0 ${120 * morph}px rgba(110,150,255,${0.5 * morph})`}}><div style={{position: 'absolute', inset: 10, borderRadius: 6, background: 'linear-gradient(135deg,#5aa0ff,#a06aff)', opacity: 0.5 + 0.3 * Math.sin(f / 5)}} /></div>
          <Person x={260} y={1020} s={0.44} look={{skin: '#c98a5a', hair: 'short', hairColor: '#2a1a12', top: '#3a6a9a', bottom: '#2a2a3a'}} pose="down" mouth="smile" seed={2} />
        </div>
        <div style={{position: 'absolute', left: 958, top: 0, width: 4, height: 1080, background: 'rgba(255,255,255,0.3)'}} />
        <Lower at={A(L, 'm10', 4)} out={A(L, 'm11', 0)} kicker="30,000 years apart" text="Our bodies and brains are basically the same" y={110} color={T.gold} />
        <Big at={P(L, 'm11', 0.15)} y={130} text="Screens: our new campfire?" color={T.gold} size={60} />
        {['STORIES', 'GOSSIP', 'MUSIC', 'LAUGHTER', 'THE GROUP'].map((t, i) => <Appear key={t} at={P(L, 'm11', 0.45 + i * 0.1)}><Chip x={260 + i * 350} y={260} center text={t} color={T.gold} size={28} /></Appear>)}
      </AbsoluteFill>
      {end > 0 && <AbsoluteFill style={{opacity: end}}>
        <Steppe pal={PAL.golden} seed="mr2" sun={[1500, 380, 40]}><Tree x={1500} y={880} s={1} /></Steppe>
        <Person x={600} y={1030} s={0.42} look={{skin: '#c98a5a', hair: 'short', hairColor: '#2a1a12', top: '#3a6a9a', bottom: '#2a2a3a'}} pose="wave" mouth="grin" seed={3} style={{transform: `translateX(${f * 0.6 - 200}px)`}} />
        <Person x={780} y={1030} s={0.4} look={{skin: '#8a5a3a', hair: 'long', hairColor: '#1a120c', top: '#b85a3a', bottom: '#3a2a2a'}} pose="down" mouth="grin" flip seed={4} style={{transform: `translateX(${f * 0.6 - 200}px)`}} />
        {['A WALK OUTSIDE', 'A MEAL WITH FRIENDS', 'A LONG TALK LATE AT NIGHT'].map((t, i) => <Appear key={t} at={P(L, 'm12', 0.1 + i * 0.12)}><Chip x={420 + i * 540} y={150} center text={t} color={T.gold} size={28} /></Appear>)}
        <Big at={P(L, 'm12', 0.65)} y={260} text="The oldest routine our species knows" color={T.gold} size={56} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH11 end: back to the start – what can we learn?
export const End: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const list = ['a fire to keep alive', 'food to find with your family', 'children to watch', 'tools to make', 'stories to tell', 'a sky full of stars'];
  const sky = ramp(f, A(L, 'm16', -6), A(L, 'm17', 30));
  return (
    <AbsoluteFill style={{background: '#010206'}}>
      <Cam d={d} ks={[[0, 1.2, 0, 60], [A(L, 'm15'), 1.0, 0, 0], [A(L, 'm17'), 0.95, 0, 60], [d, 0.95, 0, 140]]}>
        <Steppe pal={mixPal(PAL.predawn, PAL.night, sky)} stars={1} milky={0.4 + sky * 0.6} seed="end"><Hut x={500} y={760} s={0.5} glow={0.4} /><Hut x={1400} y={760} s={0.45} bones glow={0.3} /><Fire x={960} y={880} s={0.6} k={0.8} /></Steppe>
        <Lit k={0.8} warm={0.6}>{[[700, LOOK.oru, 0.42], [840, LOOK.tali, 0.27], [1080, LOOK.neka, 0.42], [1240, LOOK.sena, 0.4]].map(([x, lk, s], i) => <Person key={i} x={x as number} y={1030} s={s as number} look={lk as any} pose={i === 2 ? 'hold' : 'down'} prop={i === 2 ? <BabyProp /> : undefined} mouth="smile" flip={i > 1} seed={i} />)}</Lit>
        <FireGlow x={960} y={820} k={0.8} />
        <Ember n={20} seed="end" />
      </Cam>
      <Statement text="So let's go back to where we started." at={A(L, 'm13', 0)} out={A(L, 'm14', -4)} y={160} size={60} />
      <NoChip x={500} y={180} text="ALARM" at={A(L, 'm14', 0)} strike={A(L, 'm14', 8)} out={A(L, 'm15', 0)} size={40} />
      <NoChip x={960} y={180} text="PHONE" at={P(L, 'm14', 0.35)} strike={P(L, 'm14', 0.35) + 8} out={A(L, 'm15', 0)} size={40} />
      <NoChip x={1420} y={180} text="JOB" at={P(L, 'm14', 0.7)} strike={P(L, 'm14', 0.7) + 8} out={A(L, 'm15', 0)} size={40} />
      {list.map((t, i) => <Appear key={t} at={P(L, 'm15', 0.12 + i * 0.13)} out={A(L, 'm16', -4)}><Chip x={330 + (i % 3) * 630} y={140 + Math.floor(i / 3) * 80} center text={t} color={T.gold} size={28} /></Appear>)}
      {[['Hard.', 0.05], ['Dangerous.', 0.25], ['Deeply human.', 0.6]].map(([t, fr], i) => <Appear key={t as string} at={P(L, 'm16', fr as number)} out={A(L, 'm17', -4)}><div style={{position: 'absolute', left: 260 + i * 470, top: 140, width: 460, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 60, color: i === 2 ? T.gold : '#e8dcc0'}}>{t}</div></Appear>)}
      <Statement text="What can we learn from the way we lived for most of our history?" at={P(L, 'm17', 0.4)} y={180} size={56} hi={['learn']} />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- outro: subscribe
export const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const btn = ramp(f, P(L, 'm18', 0.1), P(L, 'm18', 0.2), easeOutBack);
  const pressed = f > P(L, 'm18', 0.4);
  const fade = ramp(f, d - 40, d);
  return (
    <AbsoluteFill style={{background: '#010206'}}>
      <Steppe pal={PAL.night} stars={1} milky={1} seed="out"><Fire x={960} y={900} s={0.4} k={0.5} /></Steppe>
      <FireGlow x={960} y={860} k={0.5} r={500} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 90, color: '#f3e4c4', letterSpacing: 6, opacity: ramp(f, 0, 20)}}>BEFORE CIVILIZATION</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontFamily: F.head, fontWeight: 700, fontSize: 34, color: '#c6d0de', opacity: ramp(f, 20, 40)}}>so many more stories still waiting to be told</div>
      <div style={{position: 'absolute', left: 960, top: 600, transform: `translateX(-50%) scale(${btn * (pressed ? 0.96 : 1)})`, background: pressed ? '#3a3a3a' : '#e0262b', color: '#fff', borderRadius: 14, padding: '22px 60px', fontFamily: F.head, fontWeight: 900, fontSize: 48, letterSpacing: 2}}>{pressed ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const SCENES5 = {dark: Dark, pred: Pred, defense: Defense, sentinel: Sentinel, night: NightScene, happy: Happy, gifts: Gifts, mirror: Mirror, end: End, outro: Outro};
