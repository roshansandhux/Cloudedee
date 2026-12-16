// FINN STICKS #7 "COSIGN." – scenes 6–14 (the slide, the twist, the decision, DAY 1, the final fight, the ending).
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, OUT, Shadow, type FinnMood} from '../../finnsticks/characters';
import {Black, Dark, FilmLook, Glow, Phone, PhoneInsert} from '../../finnsticks/kit';
import {BookPerson} from '../fs04/kit';
import {INSERT, InsertBg} from '../fs04/scenesA';
import {HAND_FONT} from '../../lib/theme';
import {Leo} from './cast';
import {Bench, KeyRing, SL, Thumbs} from './scenes';
import {Bike, BreakRoom, CallScreen, Car, Caption, ChatScreen, CouchRoom, Counter, DayCard, DinerBooth, DinerStreet, DinerTable, Jar, Kitchen, LinesCard, LoanOffice, NightRoom, PayScreen, PizzaBox, Rooftop, ScoreScreen, Shatter, SoldSign, TitleCard, clamp} from './kit';

const ease = Easing.inOut(Easing.sin);
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const PH: Cam = {x: INSERT, y: 600, zoom: 1.02};

/** Phone close-up insert (night room behind, gloved thumbs). */
const PhoneIns: React.FC<{f: number; children: React.ReactNode; typing?: boolean; glow?: string; day?: boolean}> = ({f, children, typing = false, glow = '#7fb0ff', day}) => (
  <InsertBg color="#05040a">
    <NightRoom frame={f} />
    <rect x={INSERT - 1400} y={-400} width={2800} height={1900} fill={day ? '#2a2a34' : '#05040a'} opacity={day ? 0.6 : 0.75} />
    <PhoneInsert cx={INSERT} cy={560} s={0.95} glow={glow}>
      {children}
    </PhoneInsert>
    <Thumbs f={f} typing={typing} />
  </InsertBg>
);

/** Small "Read 9:41 PM" under my last bubble (phone-local coords). */
const ReadMark: React.FC<{y: number; o: number}> = ({y, o}) => (
  <text x={220} y={y} textAnchor="end" fontFamily={HAND_FONT} fontWeight={700} fontSize={24} fill="#8a94b0" opacity={o}>
    Read 9:41 PM
  </text>
);

// ════════════ 6. MONTH 3 – NO ANSWER ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const face = s.after('face') && !s.after('pay');
  const texts = s.after('texts');
  const n = texts ? (f < s.beat('t2').start ? 1 : 2) : 0;
  const pop = texts ? f - (n === 1 ? s.cue('texts') : s.beat('t2').start) : 99;
  const paid = s.after('paid') ? 1 : 0;
  let cam: Cam = PH;
  if (face) cam = camKeys(f, [{f: s.cue('face'), cam: {x: 1120, y: 560, zoom: 1.9}}, {f: s.cue('pay'), cam: {x: 1160, y: 540, zoom: 1.6}}]);
  const sh = face ? interpolate(f, [s.cue('face'), s.cue('face') + 24], [0, 1], clamp) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        face ? (
          <NightRoom frame={f} red={sh * 0.5} />
        ) : (
          <PhoneIns f={f} glow={s.after('pay') ? '#9fd0ff' : '#7fb0ff'} day={s.after('pay')}>
            {s.after('pay') ? (
              <PayScreen paid={paid} amount="$313.00" />
            ) : texts ? (
              <g>
                <ChatScreen n={n} msgs={[{me: true, text: 'leo, the bank wrote me'}, {me: true, text: 'call me?'}]} title="Leo" pop={pop} />
                <ReadMark y={-96} o={s.after('read') ? 1 : 0} />
              </g>
            ) : (
              <CallScreen name="Leo" state={s.after('noans') ? 'noanswer' : 'calling'} frame={f} />
            )}
          </PhoneIns>
        )
      }
      front={
        face ? (
          <>
            <Shadow uid="m3-sh" frame={f} x={1560} y={905} s={1.1} facing={-1} emerge={sh} smile={0.5} talk={s.mouth('shadow')} aura={0.6 * sh} look={{x: -0.8, y: 0.3}} />
            <Finn uid="m3-f" frame={f} x={1120} y={905} legs="sit" mood="worried" look={{x: 0.1, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1} />} blinkSeed={2} sweat={0.8} />
            <Dark id="m3-d" o={0.55} holes={[{x: 1120, y: 600, r: 360}, {x: 1560, y: 540, r: 380 * sh}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.8} tint="rgba(40,50,110,0.18)" />
          <Counter label="MONTH 3" />
          {face && <SL id="s06" x={1380} y={230} />}
          <Caption text="He didn't answer." t={f - s.cue('noans') - 4} dur={s.cue('face') - s.cue('noans') - 6} />
          <Caption text="So I paid. Just this once." t={f - s.cue('paid') - 8} dur={s.beat('paid').end - s.cue('paid') - 8} />
        </>
      }
    />
  );
};

// ════════════ 7. THE SLIDE ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const M5 = s.cue('m5');
  const M7 = s.cue('m7');
  const CO = s.cue('couch');
  const M9 = s.cue('m9');
  const phase = s.after('m9') ? 'score' : s.after('couch') ? 'couch' : s.after('m7') ? 'crew' : 'jar';
  const level = lerp(f, M5 + 10, M7 - 10, 1, 0.22);
  const amount = `$${Math.round(2400 * level / 50) * 50}`;
  const score = lerp(f, s.beat('g1').start, s.cue('late'), 742, 655);
  let cam: Cam;
  if (phase === 'jar') cam = camKeys(f, [{f: M5, cam: {x: 960, y: 540, zoom: 1.1}}, {f: M7, cam: {x: 1000, y: 520, zoom: 1.35}}]);
  else if (phase === 'couch') cam = camKeys(f, [{f: CO, cam: {x: 1060, y: 560, zoom: 1.3}}, {f: M9, cam: {x: 1060, y: 560, zoom: 1.5}}]);
  else cam = PH;
  const draftFull = "can't. sorry.";
  const draft = phase === 'crew' && !s.after('crewSent') ? draftFull.slice(0, Math.floor(interpolate(f, [s.beat('crew1').start, s.cue('crewSent') - 4], [0, draftFull.length], clamp))) : '';
  const crewMsgs = [{text: 'beach trip in june??'}, {text: 'everyone in?'}, {me: true, text: draftFull}];
  const crewN = s.after('crewSent') ? 3 : 2;
  const label = phase === 'score' ? 'MONTH 9' : phase === 'jar' ? 'MONTH 5' : 'MONTH 7';
  const labelPop = f - (phase === 'score' ? M9 : phase === 'jar' ? M5 : M7);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'jar' ? (
          <Kitchen frame={f} />
        ) : phase === 'couch' ? (
          <CouchRoom frame={f} />
        ) : phase === 'crew' ? (
          <PhoneIns f={f} typing={s.after('crew1') && !s.after('crewSent')}>
            <ChatScreen n={crewN} msgs={crewMsgs} title="THE CREW (5)" draft={draft} pop={s.after('crewSent') ? f - s.cue('crewSent') : f - M7} />
          </PhoneIns>
        ) : (
          <PhoneIns f={f} glow="#ff7060">
            <ScoreScreen score={score} late={s.after('late') ? interpolate(f, [s.cue('late'), s.cue('late') + 8], [0, 1], clamp) : 0} />
          </PhoneIns>
        )
      }
      front={
        phase === 'jar' ? (
          <>
            <Jar x={1080} y={622} s={0.95} level={level} label="MY CAR FUND" amount={amount} />
            <Finn uid="j-f" frame={f} x={720} y={905} mood={s.after('s07') ? 'hurt' : 'sad'} look={{x: 1, y: 0.4}} arms={[{a: 12}, {a: 40, len: 80, bend: 10}]} blinkSeed={2} drain={0.15} />
            <Shadow uid="j-sh" frame={f} x={1480} y={520} s={0.5} eyesOnly emerge={interpolate(f, [M5 + 20, M5 + 40], [0, 1], clamp)} />
          </>
        ) : phase === 'couch' ? (
          <>
            <Shadow uid="c-sh" frame={f} x={1380} y={905} s={1.15} facing={-1} smile={0.6} talk={s.mouth('shadow')} aura={0.7} emerge={interpolate(f, [CO, CO + 20], [0, 1], clamp)} look={{x: -0.7, y: 0.3}} arms={[{a: 22, len: 130, bend: 18}, {a: 60, len: 200, bend: 30}]} />
            <Finn uid="c-f" frame={f} x={980} y={905} legs="sit" mood="blank" look={{x: -0.6, y: 0.2}} arms={[{a: 10}, {a: 10}]} blinkSeed={4} drain={0.2} />
            <Dark id="c-d" o={0.45} holes={[{x: 1000, y: 600, r: 520}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.75} tint={phase === 'jar' ? 'rgba(90,70,40,0.12)' : 'rgba(40,50,110,0.16)'} />
          <Counter label={label} pop={labelPop} />
          <Caption text="Month after month." t={f - M5 - 10} dur={s.at('s07') - M5 - 12} />
          {phase === 'jar' && <SL id="s07" x={1420} y={200} />}
          {phase === 'couch' && <SL id="s08" x={1380} y={220} />}
          {phase === 'score' && <SL id="s09" x={1400} y={300} />}
          <Caption text="Every late payment had my name on it." t={f - s.cue('late') + 10} dur={s.beat('g3').end - s.cue('late')} />
        </>
      }
    />
  );
};

// ════════════ 8. MONTH 9 – MY TURN TO HEAR NO ════════════
export const S9: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const D = s.cue('deny');
  const L = s.cue('look');
  const denied = s.after('deny') ? interpolate(f, [D - 2, D + 3], [0, 1], clamp) : 0;
  let cam: Cam;
  if (s.after('look')) cam = camKeys(f, [{f: L, cam: {x: 700, y: 480, zoom: 2.3}}, {f: s.beat('l2').end, cam: {x: 700, y: 480, zoom: 2.6}}]);
  else if (s.after('deny')) cam = {x: 1180, y: 470, zoom: 2.4};
  else cam = camKeys(f, [{f: 0, cam: {x: 960, y: 560, zoom: 1.0}}, {f: D, cam: {x: 1000, y: 540, zoom: 1.15}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(s.after('deny') && f < D + 8 ? shake(cam, f, 1.2) : cam, f, 0.3)}
      set={<LoanOffice frame={f} denied={denied} brand="PARKVIEW RENTALS" form="RENTAL APPLICATION" who="Applicant: Finn" extra="Co-signed debt: $13,900" wall="#4a4256" />}
      front={
        <>
          <BookPerson x={1600} y={905} s={1.0} color="#c9a36a" frame={f} bun facing={-1} mood={s.after('deny') ? 'worried' : 'neutral'} sitting arm={20} />
          <Finn uid="r-f" frame={f} x={700} y={905} mood={s.after('look') ? 'blank' : s.after('deny') ? 'surprised' : 'hopeful'} look={{x: 1, y: -0.2}} arms={[{a: 12}, {a: 40, len: 70, bend: 10}]} blinkSeed={3} drain={s.after('look') ? 0.2 : 0} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} tint="rgba(80,60,110,0.12)" />
          <Counter label="MONTH 9" />
          <Caption text="Now I was the one hearing no." t={f - D - 12} dur={s.beat('l2').end - D - 14} />
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 9. THE WINDOW (twist) ════════════
const Inside: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={620} y={520} width={1240} height={40} fill="#7a4a3a" />
    <BookPerson x={800} y={860} s={0.75} color="#e07a9a" frame={f + 20} sitting mood="happy" arm={50} facing={1} />
    <Leo frame={f} x={1080} y={890} s={0.72} legs="sit" mood="laugh" squash={1 + Math.abs(Math.sin(f / 4)) * 0.03} arms={[{a: 14}, {a: 150 + Math.sin(f / 5) * 10, len: 70}]} hold={<g><rect x={-16} y={-60} width={32} height={60} rx={6} fill="#ff8ab0" stroke={OUT} strokeWidth={4} /><path d="M 6 -60 L 14 -96" stroke="#fff" strokeWidth={5} /></g>} />
    <BookPerson x={1360} y={860} s={0.75} color="#7ac08a" frame={f + 50} sitting mood="happy" arm={30} facing={-1} />
    <g transform="translate(1600 590)">
      <rect x={-80} y={-50} width={160} height={90} rx={6} fill="#f4f4f4" stroke={OUT} strokeWidth={5} />
      <text x={0} y={8} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={26} fill="#d01e2a">NEW KICKS</text>
    </g>
    <rect x={620} y={600} width={1240} height={40} fill="#e8e2d6" stroke={OUT} strokeWidth={5} />
  </g>
);

export const S10: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const W = s.cue('win');
  const FA = s.cue('face');
  const finnX = lerp(f, 0, s.cue('car'), -120, 520);
  const walking = f < s.cue('car');
  const shK = s.after('face') ? interpolate(f, [s.at('s10') - 20, s.at('s10') + 20], [0, 1], clamp) : 0;
  let cam: Cam;
  if (s.after('face')) cam = camKeys(f, [{f: FA, cam: {x: 560, y: 520, zoom: 2.4}}, {f: s.at('s10'), cam: {x: 640, y: 480, zoom: 1.6}}]);
  else if (s.after('win')) cam = camKeys(f, [{f: W, cam: {x: 1160, y: 560, zoom: 1.7}}, {f: FA, cam: {x: 1160, y: 560, zoom: 1.9}}]);
  else if (s.after('car')) cam = camKeys(f, [{f: s.cue('car'), cam: {x: 1000, y: 640, zoom: 1.3}}, {f: W, cam: {x: 1100, y: 640, zoom: 1.45}}]);
  else cam = {x: 960, y: 540, zoom: 1};
  const mood: FinnMood = s.after('face') ? (f > FA + 30 ? 'crying' : 'hurt') : s.after('car') ? 'surprised' : 'sad';
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.35)}
      set={<DinerStreet frame={f} inside={<Inside f={f} />} />}
      front={
        <>
          <Car x={1560} y={905} s={0.85} frame={f} color="#c0392b" />
          {shK > 0 && <Shadow uid="w-sh" frame={f} x={820} y={905} s={1.9} facing={-1} emerge={shK} smile={0.8} talk={s.mouth('shadow')} aura={1} look={{x: -0.8, y: 0.4}} arms={[{a: 30, len: 160, bend: 20}, {a: 70, len: 260, bend: 30}]} />}
          <Finn uid="w-f" frame={f} x={finnX} y={905} walking={walking} mood={mood} tears={s.after('face') ? interpolate(f, [FA + 20, FA + 60], [0, 1], clamp) : 0} look={s.after('car') ? {x: 1, y: -0.1} : {x: 1, y: 0.5}} arms={[{a: 10}, {a: 10}]} blinkSeed={2} drain={0.25} scarf={0.7} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.75} tint="rgba(40,50,100,0.15)" />
          <Counter label="MONTH 9" />
          <Caption text="His car." t={f - s.cue('car') - 6} dur={W - s.cue('car') - 6} />
          <Caption text="He wasn't broke." t={f - W - 16} dur={FA - W - 16} />
          <Caption text="He just knew I'd pay." t={f - FA - 4} dur={s.at('s10') - FA + 4} />
          {s.after('face') && <SL id="s10" x={1420} y={560} />}
        </>
      }
    />
  );
};

// ════════════ 10. EMPTY ════════════
export const S11: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const C = s.cue('card');
  return (
    <Stage
      theme="horror"
      cam={drift({x: 1120, y: 560, zoom: lerp(f, 0, C, 1.3, 1.6)}, f, 0.3)}
      set={<NightRoom frame={f} />}
      front={
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${860 + i * 110} ${895 - (i % 2) * 6}) rotate(${-14 + i * 9})`}>
              <rect x={-60} y={-12} width={120} height={24} fill="#f4efe2" stroke={OUT} strokeWidth={3} />
              <rect x={-60} y={-12} width={120} height={8} fill="#d01e2a" />
            </g>
          ))}
          <Finn uid="e-f" frame={f} x={1120} y={905} legs="sit" mood="crying" tears={1} lean={4} look={{x: 0, y: 0.8}} arms={[{a: 8}, {a: 8}]} blinkSeed={2} drain={0.3} scarf={0.5} />
          <Dark id="e-d" o={0.6} holes={[{x: 1120, y: 620, r: 420}]} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.85} tint="rgba(30,40,90,0.2)" />
          {s.after('card') && (
            <LinesCard
              t={f - C}
              dur={s.beat('card').end - C}
              size={70}
              lines={[
                {text: 'I signed for his car.', at: 8},
                {text: 'Not for his whole life.', at: 52},
              ]}
            />
          )}
        </>
      }
    />
  );
};

// ════════════ 11. THE TABLE (decision) ════════════
export const S12: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const SLP = s.cue('slap');
  const LE = s.cue('leo');
  const SH = s.cue('sh');
  const K = s.cue('keys');
  const N = s.cue('nod');
  const finnX = lerp(f, 0, SLP - 4, 120, 640);
  const walking = f < SLP - 4;
  const shE = s.after('sh') ? interpolate(f, [SH, SH + 16], [0, 1], clamp) * (s.after('keys') ? interpolate(f, [K, K + 20], [1, 0], clamp) : 1) : 0;
  let cam: Cam;
  if (s.after('nod')) cam = camKeys(f, [{f: N, cam: {x: 1000, y: 560, zoom: 1.3}}, {f: s.beat('nod').end, cam: {x: 1000, y: 560, zoom: 1.4}}]);
  else if (s.after('keys')) cam = camKeys(f, [{f: K, cam: {x: 720, y: 520, zoom: 1.9}}, {f: N, cam: {x: 760, y: 520, zoom: 2.0}}]);
  else if (s.after('sh')) cam = camKeys(f, [{f: SH, cam: {x: 1380, y: 520, zoom: 1.6}}, {f: K, cam: {x: 1400, y: 520, zoom: 1.75}}]);
  else if (s.after('leo')) cam = camKeys(f, [{f: LE, cam: {x: 1300, y: 520, zoom: 2.1}}, {f: SH, cam: {x: 1300, y: 520, zoom: 2.3}}]);
  else if (s.after('slap')) cam = camKeys(f, [{f: SLP, cam: {x: 960, y: 600, zoom: 1.25}}, {f: LE, cam: {x: 960, y: 600, zoom: 1.35}}]);
  else cam = {x: 960, y: 560, zoom: 1.0};
  const leoMood: FinnMood = s.after('nod') ? 'crying' : s.after('keys') ? 'hurt' : s.after('leo') ? 'pleading' : s.after('slap') ? 'blank' : 'happy';
  const finnMood: FinnMood = s.after('keys') ? 'gritted' : s.after('slap') ? 'determined' : 'sad';
  const keyUp = s.after('keys') ? interpolate(f, [K, K + 14], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))}) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(s.after('slap') && f < SLP + 6 ? shake(cam, f, 1.4) : cam, f, 0.3)}
      set={<DinerBooth frame={f} />}
      front={
        <>
          {shE > 0 && <Shadow uid="t-sh" frame={f} x={1560} y={905} s={0.85} facing={-1} emerge={shE} smile={0.6} talk={s.mouth('shadow')} aura={0.6} look={{x: -1, y: 0.2}} />}
          <Leo frame={f} x={1330} y={905} legs="sit" facing={-1} mood={leoMood} tears={s.after('leo') ? interpolate(f, [LE + 20, LE + 60], [0, 1], clamp) : 0} lean={s.after('nod') ? Math.sin((f - N) / 5) * 5 : 0} look={{x: 1, y: s.after('keys') ? 0.4 : 0}} arms={[{a: 14}, {a: 40, len: 70}]} blinkSeed={6} />
          <DinerTable letters={s.after('slap') ? 1 : 0} keys={!s.after('keys')} />
          <Finn uid="t-f" frame={f} x={finnX} y={905} walking={walking} mood={finnMood} look={{x: 1, y: 0.1}} arms={s.after('keys') ? [{a: 12}, {a: interpolate(keyUp, [0, 1], [100, 150]), len: 80}] : s.after('slap') && f < LE ? [{a: 12}, {a: 92, len: 110}] : [{a: 12}, {a: 30, len: 70}]} hold={s.after('keys') ? <KeyRing /> : undefined} blinkSeed={2} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} tint="rgba(255,200,140,0.06)" tintMode="screen" />
          <Caption text="“You stopped paying. They didn't stop calling me.”" t={f - SLP - 6} dur={LE - SLP - 6} />
          <Caption text="“I thought you'd never find out.”" t={f - LE - 10} dur={SH - LE - 10} />
          {s.after('sh') && !s.after('keys') && <SL id="s11" x={1400} y={210} />}
          <Caption text="“We sell the car. Today.”" t={f - K - 6} dur={N - K + 20} />
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 12. DAY 1 + COMEBACK ════════════
const DayStreet: React.FC<{frame: number}> = () => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#9fd0f0" />
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={-300 + i * 260} y={260 + ((i * 47) % 160)} width={220} height={700} fill={['#e8c8a0', '#d8a888', '#c8d8b0', '#e0b8c8'][i % 4]} stroke={OUT} strokeWidth={5} />
    ))}
    <rect x={-400} y={890} width={2720} height={30} fill="#b8b8c0" stroke={OUT} strokeWidth={5} />
    <rect x={-400} y={918} width={2720} height={300} fill="#6a6e78" />
    <path d="M -400 1000 L 2320 1000" stroke="#f4f4f4" strokeWidth={10} strokeDasharray="80 60" />
  </g>
);

export const S13: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const SO = s.cue('sold');
  const BI = s.cue('bike');
  const BA = s.cue('back');
  const SC = s.cue('score');
  const phase = s.after('score') ? 'score' : s.after('back') ? 'back' : s.after('bike') ? 'bike' : s.after('sold') ? 'sold' : 'day';
  const leoX = lerp(f, BI, BA, 200, 1700);
  let cam: Cam = PH;
  if (phase === 'sold') cam = camKeys(f, [{f: SO, cam: {x: 960, y: 560, zoom: 1.05}}, {f: BI, cam: {x: 960, y: 560, zoom: 1.15}}]);
  if (phase === 'bike') cam = {x: 960, y: 560, zoom: 1.0};
  const label = phase === 'score' ? 'DAY 180' : phase === 'back' ? 'DAY 30' : phase === 'bike' ? 'DAY 14' : 'DAY 1';
  const lp = f - (phase === 'score' ? SC : phase === 'back' ? BA : phase === 'bike' ? BI : SO);
  const paidK = phase === 'sold' ? interpolate(f, [SO + 30, SO + 36], [0, 1], clamp) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'sold' || phase === 'bike' || phase === 'day' ? (
          <DayStreet frame={f} />
        ) : phase === 'back' ? (
          <PhoneIns f={f} day>
            <ChatScreen n={f < BA + 30 ? 2 : 3} msgs={[{text: 'sent you $100'}, {text: "1 of 22. i'm sorry bro."}, {me: true, text: 'proud of you.'}]} title="Leo" pop={f - (f < BA + 30 ? BA : BA + 30)} />
          </PhoneIns>
        ) : (
          <PhoneIns f={f} day glow="#8fe0a0">
            <ScoreScreen score={lerp(f, SC + 6, SC + 70, 655, 702)} late={0} good />
          </PhoneIns>
        )
      }
      front={
        phase === 'sold' ? (
          <>
            <Car x={1150} y={905} s={0.95} frame={f} color="#c0392b" />
            <SoldSign x={1220} y={690} />
            <Leo frame={f} x={640} y={905} mood="hopeful" look={{x: -0.6, y: 0}} arms={[{a: 14}, {a: 14}]} blinkSeed={5} />
            <Finn uid="d-f" frame={f} x={300} y={905} mood="smile" look={{x: 1, y: 0}} arms={[{a: 14}, {a: 70, len: 90, bend: -10}]} blinkSeed={2} />
          </>
        ) : phase === 'bike' ? (
          <>
            <Bike x={leoX} y={905} frame={f} moving s={1} />
            <Leo frame={f} x={leoX - 20} y={905 - 170} s={0.8} legs="sit" mood="laugh" arms={[{a: 160 + Math.sin(f / 3) * 15, len: 76}, {a: 60, len: 80}]} blinkSeed={5} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.45} tint="rgba(255,220,160,0.06)" tintMode="screen" />
          {phase !== 'day' && <Counter label={label} pop={lp} />}
          {phase === 'sold' && (
            <div style={{position: 'absolute', right: 140, top: 150, transform: `rotate(-8deg) scale(${1 + (1 - paidK) * 0.6})`, opacity: paidK, border: '8px solid #2a9d55', borderRadius: 10, padding: '6px 22px', fontFamily: HAND_FONT, fontWeight: 700, fontSize: 64, color: '#2a9d55', background: 'rgba(255,255,255,0.85)'}}>
              LOAN: PAID OFF
            </div>
          )}
          <Caption text="We sold the car. He paid off the rest." t={f - SO - 40} dur={BI - SO - 40} />
          <Caption text="He rides a bike now. He's never been happier." t={f - BI - 10} dur={BA - BI - 10} />
          <Caption text="Slowly, I got my name back." t={f - SC - 16} dur={s.beat('score').end - SC - 16} />
          {s.after('d1') && !s.after('sold') && <DayCard t={f - s.cue('d1')} dur={SO - s.cue('d1')} />}
          {phase !== 'day' && <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [SO, SO + 12], [1, 0], clamp)}} />}
        </>
      }
    />
  );
};

// ════════════ 13. FINAL FIGHT ════════════
export const S14: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const G = s.cue('grow');
  const P = s.cue('push');
  const NO = s.cue('no');
  const SM = s.cue('smash');
  const grow = s.after('grow') ? interpolate(f, [G, G + 40], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const gone = s.after('smash');
  const shS = 1 + grow * 1.2;
  const dark = gone ? interpolate(f, [SM, SM + 20], [0.55, 0], clamp) : grow * 0.55;
  const finnX = s.after('push') ? lerp(f, P, NO, 1350, 1150) : 1350;
  const crackShake = s.after('no') && !gone ? 1.2 : s.after('push') && !gone ? 0.6 : 0;
  let cam: Cam;
  if (gone) cam = camKeys(f, [{f: SM, cam: {x: 960, y: 560, zoom: 1.2}}, {f: s.beat('smash').end, cam: {x: 960, y: 560, zoom: 1.05}}]);
  else if (s.after('grow')) cam = camKeys(f, [{f: G, cam: {x: 960, y: 560, zoom: 1.1}}, {f: G + 40, cam: {x: 980, y: 430, zoom: 0.95}}, {f: NO, cam: {x: 1100, y: 480, zoom: 1.3}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 960, y: 560, zoom: 1.1}}, {f: G, cam: {x: 960, y: 560, zoom: 1.2}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(crackShake ? shake(cam, f, crackShake) : cam, f, 0.3)}
      set={<BreakRoom frame={f} dark={dark} />}
      front={
        <>
          <BookPerson x={560} y={905} s={1.0} color="#e8873a" frame={f} facing={1} mood={gone ? 'happy' : s.after('no') ? 'surprised' : 'worried'} arm={s.after('grow') ? 10 : 60} />
          {!gone && grow > 0 && <Shadow uid="f-sh" frame={f} x={950} y={905} s={shS} facing={-1} emerge={grow} smile={s.after('no') ? 0.2 : 0.9} eyes={s.after('no') ? 'wide' : 'narrow'} talk={s.mouth('shadow')} aura={1.2} lean={s.after('push') ? interpolate(f, [P, NO + 30], [0, -10], clamp) : 0} look={{x: 0.8, y: 0.5}} arms={[{a: 70, len: 260, bend: 30}, {a: 90, len: 280, bend: -30}]} />}
          {gone && <Shatter x={950} y={905} t={f - SM} s={2.2} />}
          <Finn uid="f-f" frame={f} x={finnX} y={905} facing={-1} walking={s.after('push') && !s.after('no')} mood={gone ? 'smile' : s.after('push') ? 'gritted' : s.after('grow') ? 'scared' : 'neutral'} look={{x: 1, y: s.after('grow') && !gone ? -0.5 : 0}} arms={s.after('no') && !gone ? [{a: 12}, {a: 90, len: 120}] : [{a: 12}, {a: 14}]} blinkSeed={2} sweat={s.after('grow') && !s.after('push') ? 1 : 0} />
          {gone && f - SM < 14 && <Glow x={950} y={500} r={900} color="#ffffff" o={1 - (f - SM) / 14} id="f-flash" />}
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.55 + dark * 0.4} tint={grow > 0 && !gone ? 'rgba(120,0,20,0.18)' : undefined} />
          <Counter label="DAY 300" />
          <Caption text="“Hey Finn… could you co-sign my lease?”" t={f - 10} dur={G - 12} />
          {s.after('grow') && !gone && <SL id="s12" x={960} y={170} size={70} />}
          <Caption text="“No. But I'll help you find another way.”" t={f - NO - 4} dur={SM - NO + 40} />
          {gone && <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [SM, SM + 10], [0.9, 0], clamp)}} />}
        </>
      }
    />
  );
};

// ════════════ 14. ENDING ════════════
export const S15: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const LN = s.cue('line');
  const T = s.cue('title');
  const cam = camKeys(f, [{f: 0, cam: {x: 975, y: 600, zoom: 1.6}}, {f: T, cam: {x: 960, y: 560, zoom: 1.0}}]);
  const laugh = f > 30 && f < LN;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.4)}
      set={
        <g>
          <Rooftop frame={f} />
          <Bench x={970} w={520} />
          <Bike x={1560} y={905} frame={f} s={0.8} />
        </g>
      }
      front={
        <>
          <PizzaBox x={975} y={776} s={0.55} />
          <Finn uid="end-f" frame={f} x={820} y={905} legs="sit" mood={laugh ? 'laugh' : 'smile'} look={{x: 0.7, y: 0}} blinkSeed={2} blush={0.4} arms={[{a: 14}, {a: 24}]} />
          <Leo frame={f} x={1125} y={905} legs="sit" facing={-1} mood={laugh ? 'laugh' : 'smile'} look={{x: 0.7, y: 0}} blinkSeed={5} arms={[{a: 14}, {a: 40 + Math.sin(f / 9) * 14, len: 72, bend: 14}]} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} tint="rgba(255,170,90,0.10)" tintMode="screen" />
          <Caption text="Help with your hands. Not with your name." t={f - LN} dur={T - LN} size={60} />
          {s.after('title') && <TitleCard t={f - T} dur={s.beat('title').end - T} word="COSIGN." cta="Would YOU sign?" />}
        </>
      }
    />
  );
};
