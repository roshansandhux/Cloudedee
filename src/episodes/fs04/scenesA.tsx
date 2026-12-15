// FINN STICKS #4 "FREEDOM." – scenes 1–4
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Black, Dark, FilmLook, Glow} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {BookPerson, Cage, CageDesk, CageOffice, Forge, FreedomKey, GOLD, GlassRoom, Laundromat, MonthsGauge, Napkin, PayChain, SmallFlat} from './kit';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const INSERT = 4000;
export const INS: Cam = {x: INSERT, y: 540, zoom: 1};

/** Full-frame insert backdrop far away in world space. */
export const InsertBg: React.FC<{x?: number; color?: string; children?: React.ReactNode}> = ({x = INSERT, color = '#0a0a10', children}) => (
  <g>
    <rect x={x - 1400} y={-400} width={2800} height={1900} fill={color} />
    {children}
  </g>
);

export const TimeCard: React.FC<{text: string; o: number}> = ({text, o}) => (
  <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', opacity: o}}>
    <div style={{fontFamily: TITLE_FONT, fontSize: 96, color: '#ffffff', letterSpacing: 14}}>{text}</div>
  </AbsoluteFill>
);

/** Hammer held in the hand. */
const Hammer: React.FC = () => (
  <g transform="rotate(-90)">
    <rect x={-8} y={-10} width={16} height={150} rx={6} fill="#8a5a36" stroke={OUT} strokeWidth={5} />
    <rect x={-50} y={130} width={100} height={50} rx={8} fill="#55555f" stroke={OUT} strokeWidth={6} />
  </g>
);

/** Monitor insert with the HR calendar invite. */
const InviteScreen: React.FC<{pop: number; frame: number}> = ({pop, frame}) => (
  <g transform={`translate(${INSERT} 540)`}>
    <rect x={-760} y={-430} width={1520} height={860} rx={24} fill="#161b26" stroke="#05070a" strokeWidth={20} />
    <rect x={-730} y={-400} width={1460} height={800} fill="#e9eef4" />
    <rect x={-730} y={-400} width={1460} height={70} fill="#2c3e5a" />
    <text x={-690} y={-352} fontFamily={SUB_FONT} fontWeight={700} fontSize={30} fill="#ffffff">Calendar · Tuesday</text>
    <text x={690} y={-352} textAnchor="end" fontFamily={SUB_FONT} fontWeight={700} fontSize={30} fill="#ffffff">9:59 AM</text>
    {['9:00', '10:00', '11:00', '12:00'].map((t, i) => (
      <g key={t}>
        <text x={-690} y={-240 + i * 170} fontFamily={SUB_FONT} fontSize={30} fill="#7a8696">{t}</text>
        <path d={`M -580 ${-250 + i * 170} L 690 ${-250 + i * 170}`} stroke="#cfd6df" strokeWidth={3} />
      </g>
    ))}
    <g transform={`translate(60 -30) scale(${0.8 + 0.2 * pop})`} opacity={pop}>
      <rect x={-560} y={-60} width={1120} height={160} rx={14} fill="#ffe1e1" stroke="#d1001c" strokeWidth={6} />
      <rect x={-560} y={-60} width={20} height={160} fill="#d1001c" />
      <text x={-500} y={0} fontFamily={SUB_FONT} fontWeight={800} fontSize={46} fill="#8a0012">10:00 · Meeting with HR</text>
      <text x={-500} y={60} fontFamily={SUB_FONT} fontWeight={500} fontSize={32} fill="#8a0012">Private · Please be on time</text>
    </g>
    <circle cx={640} cy={-300} r={16} fill="#d1001c" opacity={0.6 + 0.4 * Math.sin(frame / 4)} />
  </g>
);

// ════════════ 1. HOOK ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const invite = s.after('invite') && !s.after('walk') && f < s.at('n02') + 20;
  const walk = s.after('walk');
  const walkT = walk ? f - s.cue('walk') : 0;
  const fx = walk ? 300 + walkT * 6 : 880;
  let cam: Cam;
  if (invite) cam = {...INS, zoom: 1.02 + (f - s.cue('invite')) * 0.0015};
  else if (walk) cam = drift({x: 900 + walkT * 2, y: 560, zoom: 1.25}, f, 0.4);
  else cam = camKeys(f, [{f: 0, cam: {x: 900, y: 600, zoom: 1.35}}, {f: s.cue('invite'), cam: {x: 900, y: 520, zoom: 2.0}}, {f: s.cue('walk'), cam: {x: 900, y: 500, zoom: 2.2}}]);
  cam = drift(cam, f, 0.4);
  const glassO = walk ? interpolate(walkT, [10, 40], [0, 0.35], clamp) : 0;
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={walk ? <GlassRoom frame={f} /> : <CageOffice frame={f} />}
      front={
        <>
          {!walk && (
            <>
              <Cage x={900} y={900} part="back" />
              <CageDesk x={1030} y={900} s={1.15} frame={f} />
              <Finn uid="h1f" frame={f} x={fx} y={900} mood="worried" look={{x: 0.6, y: -0.1}} arms={[{a: 12}, {a: 40, len: 72, bend: 30}]} scarf={0.75} blinkSeed={1} />
              <Glow x={1100} y={540} r={240} color="#7fb0ff" o={0.3} id="h1-mon" />
              <Cage x={900} y={900} part="front" />
            </>
          )}
          {walk && (
            <>
              <Shadow uid="h1sh" frame={f} x={1380} y={980} s={1.8} emerge={glassO} smile={0.4} badge="STAY" aura={0.4} look={{x: -1, y: 0.2}} />
              <rect x={1180} y={-200} width={500} height={1100} fill="#e6f1f8" opacity={0.45} />
              <Finn uid="h1fw" frame={f} x={fx} y={905} mood="worried" walking walkPhase={walkT * 0.45} look={{x: 1, y: 0}} arms={[{a: 25 + Math.sin(walkT * 0.45) * 20, bend: 30}, {a: 25 - Math.sin(walkT * 0.45) * 20, bend: 30}]} scarf={0.75} />
            </>
          )}
          <InsertBg>
            <InviteScreen pop={interpolate(f - s.cue('invite'), [0, 10], [0, 1], clamp)} frame={f} />
          </InsertBg>
        </>
      }
      overlay={
        <>
          {!invite && <Light kind="lab" strength={0.3} />}
          <FilmLook frame={f} vignette={0.6} />
          <Black v={interpolate(f, [0, 10], [1, 0], clamp)} />
          {s.after('black') && <TitleFreedom t={f - s.cue('black')} />}
        </>
      }
    />
  );
};

const TitleFreedom: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [6, 22], [0, 1], clamp) * interpolate(t, [108, 124], [1, 0], clamp);
  const chain = interpolate(t, [40, 52], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{position: 'relative', fontFamily: TITLE_FONT, fontSize: 320, color: GOLD, letterSpacing: 22, opacity: o, transform: `scale(${1 + t * 0.0008})`, textShadow: '0 0 30px rgba(242,193,78,0.55), 0 0 90px rgba(255,190,60,0.25)'}}>
        FREEDOM.
        <div style={{position: 'absolute', left: -40, right: -40, top: '52%', height: 14, background: `repeating-linear-gradient(90deg, #8a6a1a 0 26px, transparent 26px 34px)`, opacity: 1 - chain, transform: `translateY(${chain * 300}px) rotate(${chain * 14}deg)`}} />
      </div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 40, color: '#e9dfe6', letterSpacing: 6, opacity: interpolate(t, [30, 50], [0, 1], clamp) * o}}>The Last Chain</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 28, color: '#9b919b', letterSpacing: 12, marginTop: 18, opacity: interpolate(t, [45, 65], [0, 1], clamp) * o}}>FINN STICKS · FINANCIAL NIGHTMARES</div>
    </AbsoluteFill>
  );
};

// ════════════ 2. THE CAGE ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const cardO = interpolate(f, [0, 8, s.beat('card').end - 10, s.beat('card').end], [0, 1, 1, 0], clamp);
  const emerge = interpolate(f, [s.cue('emerge'), s.cue('emerge') + 45], [0, 1], clamp);
  const noraShot = s.after('nora') && !s.after('chain');
  const chainShot = s.after('chain');
  let cam: Cam;
  if (chainShot) cam = camKeys(f, [{f: s.cue('chain'), cam: {x: 1030, y: 800, zoom: 2.1}}, {f: s.cue('chain') + 60, cam: {x: 1030, y: 800, zoom: 2.35}}]);
  else if (noraShot) {
    const onFinn = f >= s.at('f02') - 4 && f < s.at('o02') - 4;
    cam = onFinn ? {x: 860, y: 560, zoom: 2.0} : camKeys(f, [{f: s.cue('nora'), cam: {x: 640, y: 560, zoom: 1.45}}, {f: s.at('o02'), cam: {x: 560, y: 560, zoom: 1.8}}]);
  } else if (s.after('emerge')) cam = camKeys(f, [{f: s.cue('emerge'), cam: {x: 820, y: 620, zoom: 1.3}}, {f: s.at('s01'), cam: {x: 760, y: 470, zoom: 1.55}}]);
  else if (f >= s.at('f01') - 4) cam = {x: 900, y: 540, zoom: 2.1};
  else if (f >= s.at('b01') - 4) cam = camKeys(f, [{f: s.at('b01') - 4, cam: {x: 1180, y: 560, zoom: 1.3}}, {f: s.line('b01').end, cam: {x: 1260, y: 520, zoom: 1.5}}]);
  else cam = camKeys(f, [{f: s.cue('office'), cam: {x: 960, y: 520, zoom: 0.95}}, {f: s.at('b01') - 4, cam: {x: 1040, y: 540, zoom: 1.1}}]);
  cam = drift(cam, f, 0.4);
  const typing = Math.sin(f * 0.9) * 8;
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<CageOffice frame={f} />}
      front={
        <>
          <Shadow uid="c2sh" frame={f} x={620} y={1060} s={1.75} emerge={emerge} smile={0.5} talk={s.mouth('shadow')} aura={0.6} badge="STAY" look={{x: 1, y: 0.4}} arms={[{a: 30, len: 160, bend: 20}, {a: 60, len: 200, bend: 10}]} />
          {/* Nora's cage */}
          <Cage x={380} y={900} part="back" w={380} h={600} />
          <CageDesk x={460} y={900} s={1.05} frame={f + 40} />
          <BookPerson x={330} y={900} s={1.05} color="#e48aa8" frame={f} talk={s.mouth('nora')} mood={s.after('nora') ? 'worried' : 'neutral'} look={0.9} arm={40 + typing} />
          <Cage x={380} y={900} part="front" w={380} h={600} />
          {/* Finn's cage */}
          <Cage x={900} y={900} part="back" />
          <CageDesk x={1030} y={900} s={1.15} frame={f} />
          <Finn uid="c2f" frame={f} x={880} y={900} mood={s.after('nora') ? 'worried' : 'sad'} talk={s.mouth('finn')} look={noraShot ? {x: -1, y: 0} : f >= s.at('b01') - 4 && !s.after('emerge') ? {x: 1, y: -0.1} : {x: 0.6, y: 0.1}} arms={[{a: 12}, {a: 40 + typing * 0.5, len: 72, bend: 30}]} scarf={0.6} blinkSeed={4} />
          <PayChain x1={958} y1={668} x2={1090} y2={895} frame={f} />
          <Cage x={900} y={900} part="front" />
          {/* the Boss, outside the cages */}
          <BookPerson x={1500} y={905} s={1.4} w={1.35} color="#2f5a3e" spine="#e8e0c8" frame={f} talk={s.mouth('boss')} mood="cold" tie="#b0182a" facing={-1} look={1} arm={20} />
          <Dark id="c2d" o={0.25 + emerge * 0.25} holes={[{x: 880, y: 620, r: 420}, {x: 1500, y: 600, r: 360}, {x: 380, y: 620, r: 300}]} />
        </>
      }
      overlay={
        <>
          <Light kind="lab" strength={0.35} />
          <FilmLook frame={f} vignette={0.62} />
          {cardO > 0 && <TimeCard text="TEN MONTHS EARLIER" o={cardO} />}
        </>
      }
    />
  );
};

// ════════════ 3. THE NUMBER ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const write = interpolate(f, [s.cue('napkin'), s.beat('write').end - 6], [0, 1], clamp);
  const stage = s.after('key') ? 2 : s.after('divide') ? 1 : 0;
  const napkinShot = (s.after('napkin') && f < s.at('s02') - 6) || (s.after('key') && f < s.at('n03') - 6);
  const drumShot = f >= s.at('s02') - 6 && f < s.at('f03') - 4;
  const gaugeO = f >= s.at('n03') - 6 ? interpolate(f, [s.at('n03') - 6, s.at('n03') + 10], [0, 1], clamp) : 0;
  let cam: Cam;
  if (napkinShot) cam = {x: INSERT, y: 560, zoom: 1.02};
  else if (drumShot) cam = camKeys(f, [{f: s.at('s02') - 6, cam: {x: 390, y: 700, zoom: 2.4}}, {f: s.line('s02').end, cam: {x: 390, y: 710, zoom: 2.9}}]);
  else if (f >= s.at('n03') - 6) cam = camKeys(f, [{f: s.at('n03') - 6, cam: {x: 1100, y: 560, zoom: 1.6}}, {f: s.line('n04').end + 20, cam: {x: 960, y: 540, zoom: 1.0}}]);
  else if (f >= s.at('f03') - 4) cam = {x: 1320, y: 520, zoom: 2.1};
  else cam = camKeys(f, [{f: 0, cam: {x: 760, y: 560, zoom: 1.3}}, {f: s.cue('napkin'), cam: {x: 1100, y: 560, zoom: 1.15}}]);
  cam = drift(cam, f, 0.35);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<Laundromat frame={f} />}
      front={
        <>
          <Finn uid="c3f" frame={f} x={1300} y={905} mood={f >= s.at('f03') - 4 ? 'determined' : 'worried'} talk={s.mouth('finn')} look={{x: 0.3, y: 0.8}} arms={[{a: 30, len: 72, bend: 20}, {a: 55, len: 72, bend: 40}]} scarf={0.65} blinkSeed={2} />
          <rect x={1260} y={690} width={180} height={12} fill="#fbf8f1" transform="rotate(-4 1350 696)" />
          {/* Shadow's eyes inside the spinning washer */}
          <Shadow uid="c3eyes" frame={f} x={390} y={1010} s={0.55} eyesOnly emerge={drumShot ? 1 : 0} look={{x: 1, y: 0}} />
          <InsertBg color="#2a2320">
            <Napkin x={INSERT} y={560} s={1.0} write={write} stage={stage} />
          </InsertBg>
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={napkinShot ? 0.1 : 0.4} />
          <FilmLook frame={f} vignette={0.65} />
          {gaugeO > 0 && <MonthsGauge months={3} o={gaugeO} />}
        </>
      }
    />
  );
};

// ════════════ 4. THE FORGE ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const shot = s.after('strike5') ? 'glow' : s.after('strike4') ? 'f4' : s.after('strike3') ? 'f3' : s.after('cook') ? 'cook' : s.after('strike2') ? 'f2' : s.after('move') ? 'move' : 'f1';
  const strikes = ['strike1', 'strike2', 'strike3', 'strike4', 'strike5'].filter((c) => s.after(c)).length;
  const months = [3, 3, 5, 7, 9, 10][strikes];
  const lastStrike = s.cue(['strike1', 'strike2', 'strike3', 'strike4', 'strike5'][Math.max(0, strikes - 1)]);
  const sinceStrike = f - lastStrike;
  const swing = sinceStrike < 6 ? 1 - sinceStrike / 6 : sinceStrike < 24 ? (sinceStrike - 6) / 18 : 1;
  const forge = shot !== 'move' && shot !== 'cook';
  const keyS = 0.35 + strikes * 0.09;
  const heat = Math.max(0, 1 - sinceStrike / 40);
  const raise = shot === 'glow' ? interpolate(f - s.cue('strike5'), [10, 40], [0, 1], clamp) : 0;
  let cam: Cam = {x: 960, y: 560, zoom: 1.2};
  if (shot === 'f1') cam = camKeys(f, [{f: 0, cam: {x: 1300, y: 500, zoom: 0.95}}, {f: s.cue('move'), cam: {x: 1000, y: 600, zoom: 1.3}}]);
  else if (shot === 'f2') cam = {x: 960, y: 700, zoom: 2.2};
  else if (shot === 'f3') cam = f >= s.at('s03') - 4 ? {x: 1300, y: 440, zoom: 1.2} : {x: 860, y: 520, zoom: 1.6};
  else if (shot === 'f4') cam = f >= s.at('f04') - 4 ? {x: 820, y: 470, zoom: 2.2} : {x: 960, y: 640, zoom: 1.8};
  else if (shot === 'glow') cam = camKeys(f, [{f: s.cue('strike5'), cam: {x: 900, y: 640, zoom: 1.5}}, {f: s.cue('strike5') + 70, cam: {x: 900, y: 420, zoom: 1.15}}]);
  else if (shot === 'move') cam = camKeys(f, [{f: s.cue('move'), cam: {x: 760, y: 560, zoom: 1.15}}, {f: s.cue('strike2'), cam: {x: 860, y: 540, zoom: 1.3}}]);
  else cam = {x: 1260, y: 520, zoom: 1.55};
  if (forge && sinceStrike < 8) cam = shake(cam, f, lastStrike, 8, 10);
  cam = drift(cam, f, 0.35);
  const moveT = f - s.cue('move');
  const shadowO = shot === 'f3' && f >= s.at('s03') - 10 ? 1 : 0;
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={forge ? <Forge frame={f} heat={heat} x={1000} /> : <SmallFlat frame={f} boxes={shot === 'move' ? 1 : 0} />}
      front={
        forge ? (
          <>
            <Shadow uid="c4sh" frame={f} x={1560} y={760} s={1.6} emerge={shadowO * interpolate(f - s.at('s03') + 10, [0, 20], [0, 1], clamp)} smile={0.5} talk={s.mouth('shadow')} aura={0.9} badge="STAY" look={{x: -1, y: 0.3}} />
            <FreedomKey x={1010 - raise * 200} y={630 - raise * 420} s={keyS} heat={raise > 0 ? 0 : heat} glow={shot === 'glow' ? 1 : heat * 0.6} rot={-raise * 30} />
            <Finn
              uid="c4f"
              frame={f}
              x={700}
              y={905}
              mood="determined"
              talk={s.mouth('finn')}
              look={raise > 0 ? {x: 0.6, y: -0.8} : {x: 1, y: 0.4}}
              arms={raise > 0 ? [{a: 20}, {a: 150 * raise + 60 * (1 - raise), len: 80}] : [{a: 40, len: 72, bend: 20}, {a: 40 + 110 * swing, len: 80, bend: 10}]}
              hold={raise > 0 ? undefined : <Hammer />}
              scarf={0.7 + strikes * 0.05}
              lean={6}
              blinkSeed={5}
            />
            {sinceStrike < 10 && strikes > 0 && <Glow x={1010} y={630} r={200} color="#ffcf5a" o={0.7 * (1 - sinceStrike / 10)} id="c4-sp" />}
            <Dark id="c4d" o={0.55} holes={[{x: 820, y: 600, r: 520}, {x: 1550, y: 700, r: 420}]} color="#050202" />
          </>
        ) : shot === 'move' ? (
          <Finn uid="c4fm" frame={f} x={200 + moveT * 5} y={905} mood="determined" walking walkPhase={moveT * 0.4} look={{x: 1, y: 0}} arms={[{a: 70, len: 60, bend: 60}, {a: 70, len: 60, bend: 60}]} hold={<rect x={-110} y={-140} width={200} height={150} fill="#c9935a" stroke={OUT} strokeWidth={6} />} scarf={0.8} />
        ) : (
          <>
            <Finn uid="c4fc" frame={f} x={1160} y={905} mood="happy" look={{x: 1, y: 0.4}} arms={[{a: 20}, {a: 60 + Math.sin(f / 5) * 12, len: 72, bend: 30}]} hold={<path d="M 0 0 L 70 -60" stroke="#8a5a36" strokeWidth={10} strokeLinecap="round" />} scarf={0.8} blinkSeed={6} />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={760 + i * 56} y={640} width={50} height={36} rx={6} fill={['#e46a5a', '#5aa9e4', '#e4c45a', '#7ad07a', '#c98ae4'][i]} stroke={OUT} strokeWidth={4} />
            ))}
            <rect x={720} y={676} width={330} height={18} fill="#9a7650" stroke={OUT} strokeWidth={4} />
          </>
        )
      }
      overlay={
        <>
          {forge && <Light kind="warm" strength={0.3} />}
          <FilmLook frame={f} vignette={forge ? 0.7 : 0.45} />
          <MonthsGauge months={months} o={1} />
          {shot === 'glow' && <AbsoluteFill style={{background: '#fff3c4', opacity: Math.max(0, 0.6 - (f - s.cue('strike5')) / 20)}} />}
        </>
      }
    />
  );
};
