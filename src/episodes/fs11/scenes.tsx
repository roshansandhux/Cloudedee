// FINN STICKS #11 "DAY 1." (remake) – scenes 0–3 (snow breakdown, the zero, Marco's envelope, the fight).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Dark, FilmLook, Glow, Phone} from '../../finnsticks/kit';
import {INSERT} from '../fs04/scenesA';
import {SL} from '../fs07/scenes';
import {Caption, Counter, LinesCard, TitleCard, clamp} from '../fs07/kit';
import {PhoneShot} from '../fs09/scenes';
import {Bill, BreakRoom, Garage, Kitchen, LensView, Marco, PayScreen, SaveEnvelope, SavingsScreen, TreatArt, WallClock, Warehouse, Waterfall, rnd, type Treat} from './kit';
import {OUT} from '../../finnsticks/characters';
import {BookPerson} from '../fs04/kit';
import {displayText} from '../../engine/timeline';
import {TITLE_FONT} from '../../lib/theme';

const ease = Easing.inOut(Easing.sin);
export const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
export const PH: Cam = {x: INSERT, y: 560, zoom: 1.0};
export const PHONE_HOLD = <Phone x={0} y={-10} s={0.8} back glow={1.2} />;
export const SHOLD: [{a: number; len?: number; bend?: number}, {a: number; len?: number; bend?: number}] = [{a: 14}, {a: -140, len: 66}];
/** Where the magnifier lens of a Shadow (x, y, s, facing) is in the world. */
export const lensAt = (x: number, y: number, s: number, facing: 1 | -1 = 1) => ({x: x + facing * 206 * s, y: y - 205 * s, r: 80 * s});
export const ENV_HOLD = (fat = 0.1, marks = 1, extra?: {torn?: boolean; crossed?: number}) => (
  <g transform="translate(10 40) scale(0.32)">
    <SaveEnvelope x={0} y={0} marks={marks} fat={fat} {...extra} />
  </g>
);
const SH_ARMS: [{a: number; len?: number; bend?: number}, {a: number; len?: number; bend?: number}] = [{a: 30, len: 160, bend: 10}, {a: 70, len: 200, bend: 20}];

// ════════════ narrator caption (third person, Christopher) ════════════
/** White boxed caption that follows a narrator line's timing. */
export const NL: React.FC<{id: string; size?: number; top?: number}> = ({id, size, top}) => {
  const s = useScene();
  const l = s.line(id);
  return <Caption text={displayText(l.text)} t={s.frame - l.start + 2} dur={l.end - l.start + 10} size={size} top={top} />;
};

// ════════════ THE COUNT (macro of Dale's counter) – used by the hook and its payoff ════════════
/** amount = dollars on the counter; place 0..1 = hand slapping the next bill; hover = hand frozen above; claws 0..1; eyes 0..1 in the till glass. */
export const CountMacro: React.FC<{frame: number; amount: number; place?: number; hover?: number; claws?: number; eyes?: number; paid?: number}> = ({frame, amount, place = 0, hover = 0, claws = 0, eyes = 0, paid = 0}) => {
  const n = Math.max(0, Math.round(amount / 20));
  const shakeX = hover > 0 ? Math.sin(frame * 2.3) * 5 * hover : 0;
  const hx = hover > 0 ? 1230 + shakeX : interpolate(place, [0, 0.5, 1], [1500, 1000, 1500]);
  const hy = hover > 0 ? 620 + Math.cos(frame * 1.9) * 4 * hover : interpolate(place, [0, 0.5, 1], [1180, 780, 1180]);
  return (
    <g>
      <rect x={-400} y={-300} width={2720} height={1400} fill="#6a6e78" />
      {Array.from({length: 8}).map((_, i) => <rect key={i} x={-300 + i * 300} y={-200} width={14} height={720} fill="#5a5e68" />)}
      <rect x={-400} y={180} width={2720} height={60} fill="#e8c24e" opacity={0.6} />
      {/* till */}
      <g transform="translate(1560 330) scale(0.9)">
        <rect x={-230} y={0} width={460} height={330} rx={20} fill="#2a2a33" stroke={OUT} strokeWidth={10} />
        <rect x={-190} y={36} width={380} height={200} rx={10} fill={paid ? '#0e2a1a' : '#1a0a0e'} />
        <text x={0} y={170} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={130} fill={paid ? '#7fe8a8' : '#ff4a3a'}>{paid ? 'PAID' : '$612'}</text>
        {eyes > 0 && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 70 - 40} 90 Q ${sd * 70} 70 ${sd * 70 + 40} 90 Q ${sd * 70} 104 ${sd * 70 - 40} 90 Z`} fill="#ff3b30" opacity={eyes * 0.85} />)}
        <path d="M -170 50 L -60 50 L -150 140 Z" fill="#fff" opacity={0.08} />
      </g>
      {/* counter top */}
      <rect x={-400} y={520} width={2720} height={800} fill="#7a5a44" />
      {Array.from({length: 7}).map((_, i) => <path key={i} d={`M -400 ${560 + i * 90} L 2320 ${570 + i * 90}`} stroke="#6a4a36" strokeWidth={5} />)}
      <rect x={-400} y={512} width={2720} height={16} fill="#5a3a2a" />
      {/* the stack */}
      {Array.from({length: n}).map((_, i) => <Bill key={i} x={880 + (rnd(i) - 0.5) * 160} y={800 - i * 3 + (rnd(i + 9) - 0.5) * 60} s={1.5} rot={(rnd(i + 4) - 0.5) * 50} v={i === 32 ? '10' : '20'} />)}
      {/* Finn's glove with the next bill */}
      <g transform={`translate(${hx} ${hy})`}>
        <Bill x={-60} y={-30} s={1.5} rot={-12} v="20" />
        <circle r={78} fill="#fafafa" stroke={OUT} strokeWidth={8} />
        <path d="M -40 -30 L -30 30 M -10 -40 L -4 30 M 20 -36 L 22 30" stroke="#c8c8d0" strokeWidth={6} strokeLinecap="round" />
        <rect x={-60} y={60} width={120} height={300} fill="#e8dcc4" stroke={OUT} strokeWidth={8} />
      </g>
      {/* claws */}
      {claws > 0 && (
        <g transform={`translate(${-500 + claws * 900} ${-40 + claws * 320}) rotate(28)`}>
          <Glow x={200} y={200} r={360} color="#ff2a2a" o={0.35 * claws} id="cm-cl" />
          <rect x={-600} y={120} width={640} height={190} rx={60} fill="#0a0610" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M 0 ${130 + i * 48} Q 200 ${110 + i * 60} 380 ${180 + i * 70}`} stroke="#0a0610" strokeWidth={30} fill="none" strokeLinecap="round" />
          ))}
          {[0, 1, 2, 3].map((i) => <path key={`r${i}`} d={`M 330 ${170 + i * 70} L 400 ${186 + i * 70}`} stroke="#ff2b2b" strokeWidth={12} strokeLinecap="round" />)}
        </g>
      )}
    </g>
  );
};

// ════════════ 0. HOOK – THE COUNT ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const DK = s.cue('dark');
  const CO = s.cue('count');
  const SP = s.cue('stop');
  const CL = s.cue('claw');
  const T = s.cue('title');
  const E = s.cue('earlier');
  const t = f - CO;
  // cut-ins during the count: clock, till, Finn's face, Dale
  const cut = s.after('stop') ? 'macro' : s.after('count') ? (t >= 30 && t < 46 ? 'clock' : t >= 66 && t < 80 ? 'till' : t >= 92 && t < 106 ? 'face' : t >= 110 && t < 122 ? 'dale' : 'macro') : 'dark';
  const amount = s.after('stop') ? 600 : s.after('count') ? Math.min(600, 20 * Math.floor(30 * Math.pow(Math.min(1, t / 126), 1.6))) : 0;
  const place = s.after('count') && !s.after('stop') ? ((t % 8) / 8) : 0;
  const claws = s.after('claw') ? lerp(f, CL, CL + 22, 0, 1) : 0;
  const frozen = s.after('title');
  let cam: Cam;
  if (cut === 'clock' || cut === 'till' || cut === 'face' || cut === 'dale') cam = {x: 960, y: 540, zoom: 1};
  else if (s.after('claw')) cam = camKeys(f, [{f: CL, cam: {x: 1000, y: 620, zoom: 1.25}}, {f: T, cam: {x: 1080, y: 560, zoom: 1.45}}]);
  else if (s.after('stop')) cam = camKeys(f, [{f: SP, cam: {x: 1100, y: 640, zoom: 1.35}}, {f: CL, cam: {x: 1060, y: 620, zoom: 1.25}}]);
  else cam = camKeys(f, [{f: CO, cam: {x: 960, y: 720, zoom: 1.6}}, {f: SP, cam: {x: 1060, y: 640, zoom: 1.25}}]);
  if (s.after('count') && !s.after('stop') && cut === 'macro' && place < 0.15) cam = shake(cam, f, f - 1, 3, 4);
  const ff = frozen ? T : f;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.2)}
      set={
        cut === 'dark' ? (
          <rect x={-400} y={-300} width={2720} height={1400} fill="#000" />
        ) : cut === 'clock' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1400} fill="#8a8e96" />
            <WallClock x={960} y={540} h={4} m={58} s={3.4} />
          </>
        ) : cut === 'till' ? (
          <g transform="translate(-1500 -50) scale(1.6)">
            <CountMacro frame={f} amount={amount} />
          </g>
        ) : cut === 'face' ? (
          <>
            <Garage frame={f} />
            <g transform="translate(-2640 -1500) scale(3.2)">
              <Finn uid="ct-face" frame={f} x={1200} y={905} mood="scared" sweat={1} look={{x: 0.3, y: 0.6}} blinkSeed={4} />
            </g>
          </>
        ) : cut === 'dale' ? (
          <>
            <Garage frame={f} />
            <g transform="translate(-3000 -1300) scale(2.4)">
              <BookPerson x={1820} y={905} s={1.0} color="#6a7a8a" frame={f} facing={-1} mood="neutral" arm={20} />
            </g>
          </>
        ) : (
          <CountMacro frame={ff} amount={amount} place={place} hover={s.after('stop') ? 1 : 0} claws={claws} eyes={claws} />
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} grain={0.08} tint="#7a5a3a" tintMode="soft-light" />
          {s.after('count') && !s.after('title') && cut === 'macro' && <Counter label={`$${amount}`} pop={place < 0.2 ? 0 : 99} />}
          {s.after('stop') && !s.after('claw') && <NL id="n01" />}
          {s.after('claw') && !s.after('title') && <SL id="b01" x={760} y={200} size={78} />}
          {frozen && f < T + 3 && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.4} />}
          {s.after('title') && !s.after('earlier') && <TitleCard t={f - T} dur={E - T} word="DAY 1." sub="AN ANIMATED SHORT FILM" />}
          {s.after('earlier') && <LinesCard t={f - E} dur={s.beat('earlier').end - E} size={90} lines={[{text: '18 MONTHS EARLIER', at: 4}]} />}
          {f < DK + 6 && <rect x={0} y={0} width={1920} height={1080} fill="#000" />}
        </>
      }
    />
  );
};

// ════════════ 1. THE ZERO ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const PA = s.cue('pay');
  const FA = s.cue('fall');
  const M2 = s.cue('m2');
  const M3 = s.cue('m3');
  const SH = s.cue('sh');
  const LI = s.cue('lines');
  const phase = s.after('lines') ? 'lines' : s.after('sh') ? 'sh' : s.after('m3') ? 'm3' : s.after('m2') ? 'm2' : s.after('fall') ? 'fall' : 'pay';
  let cam: Cam;
  switch (phase) {
    case 'pay':
      cam = PH;
      break;
    case 'fall':
      cam = camKeys(f, [{f: FA, cam: {x: 1060, y: 540, zoom: 1.1}}, {f: M2, cam: {x: 1000, y: 560, zoom: 1.25}}]);
      break;
    case 'm2':
      cam = camKeys(f, [{f: M2, cam: {x: 900, y: 560, zoom: 1.5}}, {f: M3, cam: {x: 900, y: 560, zoom: 1.65}}]);
      break;
    case 'm3':
      cam = camKeys(f, [{f: M3, cam: {x: 960, y: 520, zoom: 1.2}}, {f: SH, cam: {x: 1000, y: 520, zoom: 1.35}}]);
      break;
    case 'sh':
      cam = camKeys(f, [{f: SH, cam: {x: 900, y: 560, zoom: 1.35}}, {f: LI, cam: {x: 920, y: 540, zoom: 1.5}}]);
      break;
    default:
      cam = camKeys(f, [{f: LI, cam: {x: 820, y: 560, zoom: 1.5}}, {f: LI + 130, cam: {x: 800, y: 600, zoom: 1.9}}]);
  }
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'pay' ? (
          <PhoneShot f={f} bg={<BreakRoom frame={f} />} glow="#7fe8a8">
            <PayScreen t={f - PA - 6} />
          </PhoneShot>
        ) : phase === 'fall' ? (
          <>
            <BreakRoom frame={f} />
            <Finn uid="z-f" frame={f} x={1100} y={905} legs="sit" mood={f > M2 - 30 ? 'sad' : 'worried'} look={{x: 0.2, y: 0.6}} arms={SHOLD} hold={PHONE_HOLD} noPack blinkSeed={4} />
          </>
        ) : phase === 'm2' ? (
          <>
            <Kitchen frame={f} night />
            <Finn uid="m2-f" frame={f} x={900} y={905} mood="tired" look={{x: 0, y: 0.7}} arms={SHOLD} hold={PHONE_HOLD} drain={0.3} blinkSeed={4} />
          </>
        ) : phase === 'm3' ? (
          <>
            <Warehouse frame={f} dusk />
            <Finn uid="m3-f" frame={f} x={lerp(f, M3, SH, 700, 1200)} y={905} walking walkPhase={f / 6} mood="blank" look={{x: 1, y: 0.4}} drain={0.5} scarf={0.6} blinkSeed={4} />
          </>
        ) : (
          <>
            <Kitchen frame={f} night />
            <Finn uid="sh-f" frame={f} x={800} y={905} legs="sit" mood={phase === 'lines' ? 'sad' : 'tired'} look={phase === 'sh' ? {x: 0.8, y: -0.2} : {x: 0, y: 0.7}} arms={[{a: 30, len: 90, bend: 40}, {a: 30, len: 90, bend: 40}]} drain={0.4} scarf={0.6} noPack blinkSeed={4} />
            {phase === 'sh' && <Shadow uid="sh-sh" frame={f} x={1080} y={600} s={0.42} facing={-1} emerge={lerp(f, SH, SH + 20, 0, 1)} smile={0.8} talk={s.mouth('shadow')} aura={0.6} look={{x: -0.8, y: 0.3}} arms={[{a: 30}, {a: 120, len: 140, bend: 20}]} />}
            <Dark id="sh-d" o={0.45} holes={[{x: 900, y: 620, r: 560}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.55} grain={0.07} tint={phase === 'pay' ? undefined : '#4a5a7a'} tintMode="soft-light" />
          {phase === 'pay' && <Counter label="MONTH 1" pop={f - PA} />}
          {phase === 'fall' && <Waterfall p={lerp(f, FA + 10, M2 - 16, 0, 1)} zero={lerp(f, M2 - 24, M2 - 10, 0, 1)} />}
          {phase === 'm2' && <Counter label="MONTH 2 · $0.00" pop={f - M2} />}
          {phase === 'm3' && <Counter label="MONTH 3 · $0.00" pop={f - M3} />}
          {phase === 'sh' && <SL id="b02" x={1100} y={200} size={58} />}
        </>
      }
    />
  );
};

// ════════════ 2. MARCO'S ENVELOPE ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const LU = s.cue('lunch');
  const LA = s.cue('laugh');
  const PO = s.cue('phone');
  const ST = s.cue('stop');
  const NI = s.cue('night');
  const LE = s.cue('lens');
  const phase = s.after('lens') ? 'lens' : s.after('night') ? 'night' : s.after('stop') ? 'stop' : s.after('phone') ? 'phone' : s.after('laugh') ? 'laugh' : 'lunch';
  let cam: Cam;
  switch (phase) {
    case 'lunch':
      cam = camKeys(f, [{f: LU, cam: {x: 960, y: 580, zoom: 1.55}}, {f: LA, cam: {x: 860, y: 560, zoom: 1.3}}]);
      break;
    case 'laugh':
    case 'stop':
      cam = camKeys(f, [{f: phase === 'laugh' ? LA : ST, cam: {x: 820, y: 560, zoom: 1.35}}, {f: (phase === 'laugh' ? LA : ST) + 80, cam: {x: 760, y: 540, zoom: 1.55}}]);
      break;
    case 'phone':
      cam = PH;
      break;
    case 'night':
      cam = camKeys(f, [{f: NI, cam: {x: 560, y: 680, zoom: 2.4}}, {f: LE, cam: {x: 620, y: 640, zoom: 2.0}}]);
      break;
    default:
      cam = camKeys(f, [{f: LE, cam: {x: 960, y: 560, zoom: 1.4}}, {f: LE + 30, cam: {x: 1000, y: 500, zoom: 1.05}, ease: Easing.out(Easing.cubic)}]);
  }
  const SX = 1380;
  const lens = lensAt(SX, 905, 1.15, -1);
  const billIn = phase === 'lunch' ? lerp(f, LU + 20, LU + 60, 0, 1) : 1;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'phone' ? (
          <PhoneShot f={f} bg={<BreakRoom frame={f} />} glow="#7fe8a8">
            <SavingsScreen t={f - PO - 6} amount={2300} />
          </PhoneShot>
        ) : phase === 'night' || phase === 'lens' ? (
          <>
            <Kitchen frame={f} night />
            <SaveEnvelope x={560} y={570} s={0.42} rot={-4} label={phase === 'night' && f < NI + 30 ? '' : 'DAY 1'} marks={1} fat={0.05} />
            {phase === 'night' && (
              <g transform={`translate(${520 + Math.sin(f / 3) * 20} ${580 + Math.cos(f / 4) * 6}) rotate(-40)`}>
                <rect x={-8} y={-110} width={16} height={110} fill="#e8c24e" stroke="#16111a" strokeWidth={3} />
                <path d="M -8 0 L 0 18 L 8 0 Z" fill="#2a2433" />
              </g>
            )}
            {phase === 'night' && <Bill x={680} y={560} s={0.5} rot={-12} v="20" />}
            <Finn uid="ni-f" frame={f} x={phase === 'night' ? 1060 : 800} y={905} mood={phase === 'lens' ? (f > s.at('b03') ? 'hurt' : 'surprised') : 'determined'} look={phase === 'lens' ? {x: 1, y: -0.3} : {x: -0.7, y: 0.7}} arms={[{a: 14}, {a: 60, len: 140, bend: 30}]} noPack blinkSeed={4} />
            {phase === 'lens' && (
              <>
                <Shadow uid="ni-sh" frame={f} x={SX} y={905} s={1.15} facing={-1} emerge={lerp(f, LE, LE + 26, 0, 1)} smile={0.85} talk={s.mouth('shadow')} aura={0.9} magnifier={1} magTilt={-20} look={{x: -0.8, y: 0.4}} arms={SH_ARMS} />
                <LensView x={lens.x} y={lens.y} r={lens.r} kind="pizza" o={lerp(f, LE + 20, LE + 34, 0, 1)} id="ni-lens" />
              </>
            )}
            <Dark id="ni-d" o={0.5} holes={[{x: 900, y: 600, r: 640}]} />
          </>
        ) : (
          <>
            <BreakRoom frame={f} />
            <Finn
              uid="lu-f"
              frame={f}
              x={620}
              y={905}
              legs="sit"
              mood={phase === 'laugh' ? 'laugh' : phase === 'stop' ? 'surprised' : 'neutral'}
              look={{x: 0.9, y: phase === 'lunch' ? 0.5 : 0}}
              arms={[{a: 14}, {a: 100, len: 100, bend: 60}]}
              hold={<g transform="scale(0.28) rotate(-10)"><TreatArt kind="sandwich" /></g>}
              noPack
              blinkSeed={4}
            />
            <Marco frame={f} x={1000} y={905} legs="sit" facing={-1} mood={phase === 'laugh' ? 'neutral' : 'smile'} look={phase === 'lunch' ? {x: -0.3, y: 0.7} : {x: -0.9, y: 0}} arms={[{a: 50, len: 110, bend: 40}, {a: 60, len: 110, bend: 40}]} hold={<g transform="translate(-10 40) scale(-0.3 0.3)"><SaveEnvelope x={0} y={0} label="PAYDAY" marks={0} fat={0.4} /></g>} blinkSeed={7} />
            {phase === 'lunch' && <Bill x={lerp(f, LU + 20, LU + 60, 1110, 985)} y={lerp(f, LU + 20, LU + 60, 600, 670)} s={0.35} rot={-10 + billIn * 10} v="20" />}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} grain={0.07} tint={phase === 'night' || phase === 'lens' ? '#3a4a7a' : undefined} tintMode="soft-light" />
          {phase === 'stop' && <NL id="n02" />}
          {phase === 'night' && <Counter label="PAYDAY 1" pop={f - NI - 30} />}
          {phase === 'lens' && <SL id="b03" x={1060} y={150} size={58} />}
        </>
      }
    />
  );
};

// ════════════ 3. THE FIGHT ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const P2 = s.cue('p2');
  const P3 = s.cue('p3');
  const P4 = s.cue('p4');
  const P5 = s.cue('p5');
  const P8 = s.cue('p8');
  const phase = s.after('p8') ? 'p8' : s.after('p5') ? 'p5' : s.after('p4') ? 'p4' : s.after('p3') ? 'p3' : 'p2';
  const treat: Record<string, Treat> = {p2: 'game', p3: 'tacos', p4: 'sneakers'};
  const st = {p2: P2, p3: P3, p4: P4, p5: P5, p8: P8}[phase];
  const marks = phase === 'p5' ? Math.floor(lerp(f, P5 + 4, P8 - 10, 5, 7.99)) : {p2: 2, p3: 3, p4: 4, p8: 8}[phase as 'p2'];
  const SX = 1300;
  const lens = lensAt(SX, 905, 1.0, -1);
  const side = phase === 'p3' ? 1 : -1;
  let cam: Cam;
  if (phase === 'p5') cam = camKeys(f, [{f: P5, cam: {x: 960, y: 560, zoom: 2.2}}, {f: P8, cam: {x: 960, y: 560, zoom: 2.6}}]);
  else if (phase === 'p8') cam = camKeys(f, [{f: P8, cam: {x: 860, y: 560, zoom: 1.6}}, {f: P8 + 100, cam: {x: 880, y: 540, zoom: 1.3}}]);
  else cam = camKeys(f, [{f: st, cam: {x: 960 + side * 40, y: 540, zoom: 1.15 + (phase === 'p4' ? 0.15 : 0)}}, {f: st + 60, cam: {x: 960 + side * 70, y: 520, zoom: 1.3 + (phase === 'p4' ? 0.15 : 0)}}]);
  const drop = lerp(f, st + 14, st + 34, 0, 1);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'p5' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1400} fill="#3a3a4e" />
            {Array.from({length: 12}).map((_, i) => <path key={i} d={`M -400 ${i * 90} L 2320 ${i * 90 + 20}`} stroke="#33334a" strokeWidth={6} />)}
            <SaveEnvelope x={960} y={560} s={1.1} rot={-3} marks={marks} fat={0.1 + marks * 0.03} />
            <Bill x={960 + 40} y={interpolate((f - P5) % 24, [0, 14], [300, 520], clamp)} s={0.9} rot={-8} v="20" />
          </>
        ) : (
          <>
            <Kitchen frame={f} night={phase !== 'p8'} sunset={phase === 'p8'} />
            {phase !== 'p8' && <SaveEnvelope x={1040} y={570} s={0.42} rot={-4} marks={marks} fat={0.05 + marks * 0.025} />}
            {phase !== 'p8' && drop < 1 && <Bill x={lerp(f, st + 14, st + 34, 720, 1040)} y={lerp(f, st + 14, st + 34, 560, 560)} s={0.5} rot={-10} v="20" />}
            <Finn
              uid="pd-f"
              frame={f}
              x={620}
              y={905}
              mood={phase === 'p8' ? 'happy' : phase === 'p2' ? 'worried' : 'gritted'}
              sweat={phase === 'p3' || phase === 'p4' ? 0.8 : 0}
              look={phase === 'p8' ? {x: 0.7, y: 0.4} : {x: 0.8, y: drop < 1 ? -0.2 : 0.5}}
              arms={phase === 'p8' ? [{a: 50, len: 100, bend: 40}, {a: 70, len: 120, bend: 30}] : [{a: 14}, {a: 90 - drop * 10, len: 130, bend: 20}]}
              hold={phase === 'p8' ? ENV_HOLD(0.3, 8) : undefined}
              blinkSeed={4}
            />
            {phase !== 'p8' && (
              <>
                <Shadow uid="pd-sh" frame={f} x={SX} y={905} s={1.0} facing={-1} smile={0.8} talk={s.mouth('shadow')} aura={0.8} magnifier={1} look={{x: -0.8, y: 0.3}} arms={SH_ARMS} />
                <LensView x={lens.x} y={lens.y} r={lens.r} kind={treat[phase] ?? 'game'} o={lerp(f, st + 2, st + 12, 0, 1)} id={`pd-l-${phase}`} />
              </>
            )}
            <Dark id="pd-d" o={phase === 'p8' ? 0 : 0.4} holes={[{x: 900, y: 600, r: 640}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} grain={0.07} />
          <Counter label={phase === 'p8' ? 'PAYDAY 8 · $200' : `PAYDAY ${phase === 'p5' ? marks : phase.slice(1)}`} pop={phase === 'p5' ? (f - P5) % 24 : f - st} />
          {phase === 'p4' && <SL id="b04" x={1000} y={180} size={58} />}
        </>
      }
    />
  );
};
