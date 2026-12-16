// FINN STICKS #10 "DOPAMINE." – scenes 1–5 (the last package, three months earlier, a terrible Tuesday,
// the first purchase, the best part of shopping).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Black, Dark, FilmLook, Glow, Phone} from '../../finnsticks/kit';
import {INSERT} from '../fs04/scenesA';
import {LinesCard, TitleCard, clamp} from '../fs07/kit';
import {BusStop} from '../fs07/kit';
import {PhoneShot} from '../fs09/scenes';
import {
  Apartment, Bathroom, BankScreen, CancelChat, CarJar, Chip, ConfirmScreen, DreamRoad, FrontDoor, Gus, Headphones, LockScreen,
  Office, OldCar, ProductScreen, Sandwich, ShadowWords, SnapBox, Spark, WorkFridge, rnd,
} from './kit';

const ease = Easing.inOut(Easing.sin);
export const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
export const PHONE_HOLD = <Phone x={0} y={-10} s={0.8} back glow={1.2} />;
export const PH: Cam = {x: INSERT, y: 560, zoom: 1.0};
export const SHOLD: [{a: number; len?: number; bend?: number}, {a: number; len?: number; bend?: number}] = [{a: 14}, {a: -140, len: 66}];
/** Where a Shadow of size sz stands on Finn's shoulder (Finn at x, y, size s, facing). */
export const shoulder = (x: number, y: number, s: number, facing: 1 | -1 = 1) => ({x: x - 70 * s * facing, y: y - 470 * s});
/** Headphones worn by a Finn at x,y,s. */
export const WornPhones: React.FC<{x: number; y: number; s: number; fresh?: boolean}> = ({x, y, s, fresh}) => <Headphones x={x + 8 * s} y={y - 520 * s} s={s * 0.98} fresh={fresh} />;

// ════════════ 1. THE LAST PACKAGE ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const D1 = s.at('db1b');
  const D2 = s.at('db2b');
  const PU = s.cue('pull');
  const PK = s.cue('pick');
  const EY = s.cue('eyes');
  const TU = s.cue('turn');
  const T = s.cue('title');
  const phase = s.after('title') ? 'title' : s.after('pull') ? 'room' : 'door';
  const cam: Cam =
    phase === 'door'
      ? camKeys(f, [{f: 0, cam: {x: 1230, y: 560, zoom: 1.25}}, {f: PU, cam: {x: 1230, y: 600, zoom: 1.45}}])
      : camKeys(f, [
          {f: PU, cam: {x: 900, y: 520, zoom: 2.4}},
          {f: PU + 150, cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.inOut(Easing.cubic)},
          {f: PK, cam: {x: 960, y: 560, zoom: 1.05}},
          {f: EY, cam: {x: 930, y: 560, zoom: 1.35}},
          {f: TU, cam: {x: 960, y: 520, zoom: 1.1}, ease: Easing.out(Easing.cubic)},
        ]);
  const blocks = (f >= D1 ? 1 : 0) + (f >= D2 ? 1 : 0);
  const eyesO = s.after('eyes') ? lerp(f, EY, EY + 30, 0, 1) : 0;
  const turn = s.after('turn') ? lerp(f, TU, TU + 16, 0, 1) : 0;
  const shk = (st: number) => shake({x: 0, y: 0, zoom: 1}, f, st, 10, 10);
  const sh1 = f >= D1 && f < D1 + 10 ? shk(D1) : f >= D2 && f < D2 + 10 ? shk(D2) : {x: 0, y: 0, zoom: 1};
  return (
    <Stage
      theme="horror"
      cam={drift({...cam, x: cam.x + sh1.x, y: cam.y + sh1.y}, f, 0.25)}
      set={
        phase === 'door' ? (
          <>
            <FrontDoor frame={f} open={1} block={blocks * 0.25} />
            <Dark id="s1-d" o={0.92} holes={[{x: 1230, y: 560, r: 420}]} />
          </>
        ) : (
          <>
            <Apartment frame={f} boxes={1} night boxEyes={turn} />
            <Glow x={930} y={700} r={260} color="#7fb0ff" o={0.4} id="s1-ph" />
            <Finn
              uid="s1-f"
              frame={f}
              x={930}
              y={905}
              s={0.9}
              legs="sit"
              mood={s.after('eyes') ? 'scared' : 'blank'}
              look={s.after('eyes') ? {x: 0.7, y: -0.1} : s.after('pick') ? {x: -0.6, y: 0.3} : {x: 0, y: 0.6}}
              arms={s.after('pick') && !s.after('eyes') ? [{a: 40, len: 100, bend: 30}, {a: 60, len: 110, bend: 30}] : SHOLD}
              hold={!s.after('pick') || s.after('eyes') ? PHONE_HOLD : undefined}
              holdL={s.after('pick') && !s.after('eyes') ? <SnapBox x={20} y={30} w={90} h={70} rot={Math.sin(f / 2) * 8 * (f < PK + 40 ? 1 : 0)} /> : undefined}
              noPack
              drain={0.3}
              blinkSeed={3}
            />
            {eyesO > 0 && <Shadow uid="s1-sh" frame={f} x={1160} y={620} s={0.42} purple eyesOnly emerge={eyesO} look={{x: -0.6, y: 0.2}} />}
            <Dark id="s1-dk" o={0.62} holes={[{x: 930, y: 640, r: 420}, {x: 1160, y: 450, r: 200 * eyesO}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.75} tint="#2a1a5a" tintMode="soft-light" />
          {phase === 'room' && f > PU + 60 && f < EY && <Chip lines={[['AVAILABLE BALANCE', '$4.17']]} pop={f - PU - 60} />}
          {phase === 'room' && <ShadowWords x={1240} y={300} size={60} />}
          <Black v={f < 6 ? 1 - f / 6 : 0} />
          {s.after('title') && <TitleCard t={f - T} dur={s.beat('title').end - T} word="DOPAMINE." sub="AN ANIMATED SHORT FILM" />}
        </>
      }
    />
  );
};

// ════════════ 2. THREE MONTHS EARLIER ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const WA = s.cue('wake');
  const JA = s.cue('jar');
  const DR = s.cue('dream');
  const RE = s.cue('real');
  const HA = s.cue('habits');
  const SW = s.cue('sandwich');
  const SV = s.cue('save');
  const MI = s.cue('mirror');
  const BONK = s.at('dr1');
  const phase = s.after('mirror')
    ? 'mirror'
    : s.after('save')
      ? 'save'
      : s.after('sandwich')
        ? 'sandwich'
        : s.after('habits')
          ? 'habits'
          : s.after('real')
            ? 'real'
            : s.after('dream')
              ? 'dream'
              : s.after('jar')
                ? 'jar'
                : s.after('wake')
                  ? 'wake'
                  : 'card';
  let cam: Cam;
  switch (phase) {
    case 'wake':
      cam = camKeys(f, [{f: WA, cam: {x: 1300, y: 560, zoom: 1.1}}, {f: JA, cam: {x: 1200, y: 560, zoom: 1.2}}]);
      break;
    case 'jar':
      cam = camKeys(f, [{f: JA, cam: {x: 520, y: 560, zoom: 1.7}}, {f: DR, cam: {x: 520, y: 600, zoom: 2.1}}]);
      break;
    case 'dream':
      cam = camKeys(f, [{f: DR, cam: {x: 960, y: 560, zoom: 1.0}}, {f: BONK, cam: {x: 1000, y: 600, zoom: 1.3}}]);
      break;
    case 'real':
      cam = {x: 960, y: 520, zoom: 1.8};
      break;
    case 'habits':
      cam = camKeys(f, [{f: HA, cam: {x: 800, y: 560, zoom: 1.2}}, {f: SW, cam: {x: 760, y: 600, zoom: 1.35}}]);
      break;
    case 'sandwich':
      cam = camKeys(f, [{f: SW, cam: {x: 640, y: 700, zoom: 2.4}}, {f: SV, cam: {x: 700, y: 680, zoom: 2.0}}]);
      break;
    case 'save':
      cam = camKeys(f, [{f: SV, cam: {x: 600, y: 560, zoom: 1.4}}, {f: MI, cam: {x: 700, y: 560, zoom: 1.15}}]);
      break;
    case 'mirror':
      cam = camKeys(f, [{f: MI, cam: {x: 960, y: 420, zoom: 1.4}}, {f: MI + 120, cam: {x: 960, y: 400, zoom: 1.75}}]);
      break;
    default:
      cam = {x: 960, y: 540, zoom: 1};
  }
  const saved = phase === 'save' ? lerp(f, SV + 10, SV + 80, 3790.17, 3851.17) : 3790.17;
  const money = (v: number) => `$${v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  const wheelDrop = phase === 'dream' && f >= BONK ? lerp(f, BONK, BONK + 10, 0, 1) : 0;
  const darkMirror = phase === 'mirror' ? lerp(f, s.at('n10'), s.at('n10') + 40, 0, 0.75) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'card' ? (
          <rect x={-400} y={-300} width={2720} height={1400} fill="#000" />
        ) : phase === 'dream' ? (
          <>
            <DreamRoad frame={f} />
            <OldCar x={960} y={905} s={1.15} bob={Math.sin(f / 4) * 3} />
            <defs>
              <clipPath id="dr-clip">
                <rect x={700} y={300} width={500} height={478} />
              </clipPath>
            </defs>
            <g clipPath="url(#dr-clip)">
              <Finn uid="dr-f" frame={f} x={1010} y={930 + Math.sin(f / 4) * 3} s={0.55} mood={wheelDrop > 0 ? 'surprised' : 'laugh'} look={wheelDrop > 0 ? {x: 0, y: 0.6} : {x: 1, y: 0}} arms={wheelDrop > 0 ? [{a: 60, len: 90, bend: 40}, {a: 60, len: 90, bend: 40}] : [{a: 70, len: 100, bend: 40}, {a: 70, len: 100, bend: 40}]} noPack />
            </g>
            <g>
              <g transform={`translate(${1090 + wheelDrop * 10} ${670 + wheelDrop * 70}) rotate(${wheelDrop * 50})`}>
                <circle r={34} fill="none" stroke="#2a2a33" strokeWidth={10} />
                <path d="M -34 0 L 34 0 M 0 0 L 0 34" stroke="#2a2a33" strokeWidth={8} />
              </g>
            </g>
            <rect x={-400} y={-300} width={2720} height={1400} fill="#fff6e0" opacity={0.18} />
          </>
        ) : phase === 'mirror' ? (
          <Bathroom
            refl={
              <>
                <rect x={600} y={100} width={720} height={560} fill="#c4d8de" />
                <Finn uid="mi-r" frame={f} x={960} y={880} s={0.9} mood={s.after('n10') ? 'worried' : 'smile'} look={{x: 0, y: 0}} arms={[{a: 14}, {a: 14}]} noPack blinkSeed={7} />
                <Shadow uid="mi-sh" frame={f} x={1200} y={560} s={0.35} purple eyesOnly emerge={lerp(f, MI + 10, MI + 40, 0, 1) * lerp(f, MI + 70, MI + 95, 1, 0)} look={{x: -0.6, y: 0.2}} />
              </>
            }
          />
        ) : (
          <>
            <Apartment frame={f} />
            {(phase === 'jar' || phase === 'save' || phase === 'wake') && <CarJar x={520} y={700} s={0.9} level={saved / 5000} amount={money(saved)} />}
            <rect x={340} y={700} width={360} height={24} fill="#8a6a4a" stroke="#16111a" strokeWidth={5} />
            {phase === 'wake' && (
              <Finn uid="wk-f" frame={f} x={1220} y={905} mood="happy" look={{x: -0.6, y: -0.1}} arms={[{a: 150, len: 120, bend: 10}, {a: 160, len: 120, bend: 10}]} blinkSeed={2} />
            )}
            {phase === 'jar' && <Finn uid="jr-f" frame={f} x={820} y={905} facing={-1} mood="hopeful" look={{x: -0.8, y: 0.3}} arms={[{a: 14}, {a: 70, len: 110, bend: 20}]} blinkSeed={2} />}
            {phase === 'real' && <Finn uid="re-f" frame={f} x={960} y={905} mood="blank" talk={s.mouth('finn')} look={{x: 0, y: 0}} arms={[{a: 14}, {a: 14}]} blinkSeed={2} />}
            {phase === 'habits' && (
              <>
                <rect x={500} y={640} width={420} height={24} fill="#8a6a4a" stroke="#16111a" strokeWidth={5} />
                <rect x={560} y={540} width={90} height={100} rx={10} fill="#3a3a44" stroke="#16111a" strokeWidth={5} />
                <circle cx={605} cy={580} r={14} fill={Math.floor(f / 8) % 2 ? '#4ee8a0' : '#2a8a5a'} />
                <Finn uid="hb-f" frame={f} x={960} y={905} facing={-1} mood="smile" look={{x: -0.8, y: 0.2}} arms={[{a: 14}, {a: 80, len: 110, bend: 20}]} blinkSeed={2} />
              </>
            )}
            {phase === 'sandwich' && (
              <>
                <rect x={440} y={740} width={420} height={24} fill="#8a6a4a" stroke="#16111a" strokeWidth={5} />
                <ellipse cx={640} cy={742} rx={110} ry={18} fill="#fff" stroke="#16111a" strokeWidth={4} />
                <Sandwich x={640} y={738} s={0.9} burnt />
                <Finn uid="sw-f" frame={f} x={900} y={905} facing={-1} mood="confused" sweat={0.6} look={{x: -0.8, y: 0.6}} arms={[{a: 14}, {a: 14}]} blinkSeed={2} />
              </>
            )}
            {phase === 'save' && (
              <>
                <Finn uid="sv-f" frame={f} x={820} y={905} facing={-1} mood="happy" look={{x: -0.8, y: 0.3}} arms={[{a: 14}, {a: 120, len: 110, bend: 30}]} blinkSeed={2} />
                {[0, 1, 2].map((i) => {
                  const t = f - SV - 10 - i * 18;
                  if (t < 0 || t > 30) return null;
                  return <circle key={i} cx={560 - i * 10} cy={380 + t * 9} r={16} fill="#e8c24e" stroke="#16111a" strokeWidth={3} />;
                })}
              </>
            )}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.45} grain={0.06} />
          {(phase === 'jar' || phase === 'save') && <Chip lines={[['CAR SAVINGS', money(saved)], ['GOAL', '$5,000']]} pop={f - (phase === 'jar' ? JA : SV)} />}
          {darkMirror > 0 && <Black v={darkMirror * lerp(f, s.at('mi1'), s.beat('mi1').end, 1, 1.4)} />}
          {phase === 'card' && <LinesCard t={f} dur={s.beat('card').end} size={90} lines={[{text: 'THREE MONTHS EARLIER', at: 4}]} />}
        </>
      }
    />
  );
};

// ════════════ 3. A TERRIBLE TUESDAY ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const BU = s.cue('bus');
  const CA = s.cue('cancel');
  const FR = s.cue('fridge');
  const CL = s.cue('close');
  const HO = s.cue('home');
  const BE = s.cue('bed');
  const AD = s.cue('ad');
  const TI = s.cue('tiny');
  const phase = s.after('tiny') ? 'tiny' : s.after('ad') ? 'ad' : s.after('bed') ? 'bed' : s.after('home') ? 'home' : s.after('close') ? 'close' : s.after('fridge') ? 'fridge' : s.after('cancel') ? 'cancel' : s.after('bus') ? 'bus' : 'work';
  let cam: Cam;
  switch (phase) {
    case 'work':
      cam = camKeys(f, [{f: 0, cam: {x: 1100, y: 520, zoom: 1.05}}, {f: BU, cam: {x: 1150, y: 540, zoom: 1.3}}]);
      break;
    case 'bus':
      cam = camKeys(f, [{f: BU, cam: {x: 960, y: 560, zoom: 1.0}}, {f: CA, cam: {x: 760, y: 600, zoom: 1.2}}]);
      break;
    case 'cancel':
    case 'ad':
      cam = PH;
      break;
    case 'fridge':
      cam = camKeys(f, [{f: FR, cam: {x: 1000, y: 520, zoom: 1.05}}, {f: CL, cam: {x: 1050, y: 560, zoom: 1.2}}]);
      break;
    case 'close': {
      const L3 = s.at('f03');
      const L4 = s.at('f04');
      const L5 = s.at('f05');
      cam =
        f < L4
          ? camKeys(f, [{f: CL, cam: {x: 760, y: 420, zoom: 2.2}}, {f: L3 + 20, cam: {x: 1180, y: 660, zoom: 2.8}}])
          : f < L5
            ? {x: 1180, y: 660, zoom: 3.6}
            : {x: 760, y: 400, zoom: 2.6};
      break;
    }
    case 'home':
      cam = camKeys(f, [{f: HO, cam: {x: 900, y: 540, zoom: 1.0}}, {f: BE, cam: {x: 1100, y: 560, zoom: 1.15}}]);
      break;
    case 'bed':
      cam = camKeys(f, [{f: BE, cam: {x: 1300, y: 600, zoom: 1.4}}, {f: AD, cam: {x: 1340, y: 620, zoom: 1.7}}]);
      break;
    default:
      cam = camKeys(f, [{f: TI, cam: {x: 1480, y: 600, zoom: 2.0}}, {f: s.at('b03'), cam: {x: 1420, y: 600, zoom: 1.7}}, {f: s.at('b04'), cam: {x: 1460, y: 600, zoom: 1.9}}]);
  }
  const busX = phase === 'bus' ? lerp(f, BU, BU + 50, 700, 2600) : 700;
  const pillowLift = phase === 'tiny' ? lerp(f, TI, TI + 20, 0, 1) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'work' ? (
          <>
            <Office frame={f} scold={1} />
            <Finn uid="wo-f" frame={f} x={960} y={905} mood="sad" look={{x: 0.8, y: 0.1}} arms={[{a: 14}, {a: 14}]} scarf={0.6} blinkSeed={5} />
          </>
        ) : phase === 'bus' ? (
          <>
            <BusStop frame={f} busX={busX} />
            <Finn uid="bs-f" frame={f} x={lerp(f, BU, BU + 30, 300, 640)} y={905} mood={f > BU + 30 ? 'sad' : 'worried'} walking={f < BU + 30} walkPhase={f / 4} look={{x: 1, y: 0}} arms={f < BU + 30 ? [{a: 40}, {a: -30}] : [{a: 14}, {a: 14}]} drain={0.3} scarf={0.6} blinkSeed={5} />
          </>
        ) : phase === 'cancel' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} night rain={1} />} glow="#3a6ae8">
            <CancelChat n={Math.min(4, 1 + (f - CA) / 12)} />
          </PhoneShot>
        ) : phase === 'ad' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} night rain={1} />} glow="#ff4fb0">
            <ProductScreen kind="headphones" name="AuraMax Pro Headphones" price="$79.99" old="$119.99" badge="−33%" frame={f} ad />
          </PhoneShot>
        ) : phase === 'fridge' || phase === 'close' ? (
          <>
            <WorkFridge frame={f} />
            <Finn uid="fr-f" frame={f} x={760} y={905} mood={phase === 'close' ? 'blank' : 'surprised'} talk={s.mouth('finn')} look={phase === 'close' ? {x: 0, y: 0} : {x: 0.9, y: 0.3}} arms={[{a: 14}, {a: 80, len: 140, bend: 10}]} blinkSeed={5} />
          </>
        ) : (
          <>
            <Apartment frame={f} night rain={1} />
            {phase === 'home' && (
              <>
                <Finn uid="ho-f" frame={f} x={lerp(f, HO, HO + 60, 200, 700)} y={905} mood="tired" walking={f < HO + 60} walkPhase={f / 5} look={{x: 0.5, y: 0.4}} arms={[{a: 10}, {a: 10}]} drain={0.3} scarf={0.6} blinkSeed={5} />
              </>
            )}
            {(phase === 'bed' || phase === 'tiny') && (
              <>
                <Finn uid="bd-f" frame={f} x={1350} y={905} legs="sit" mood={phase === 'tiny' ? (s.after('f07') ? 'confused' : 'tired') : 'tired'} talk={s.mouth('finn')} look={phase === 'tiny' ? {x: 0.9, y: 0.1} : {x: 0.2, y: 0.6}} arms={SHOLD} hold={PHONE_HOLD} drain={0.3} scarf={0.6} noPack blinkSeed={5} />
                <g transform={`translate(1760 ${644 - pillowLift * 30}) rotate(${-pillowLift * 10})`}>
                  <rect x={-70} y={-30} width={140} height={60} rx={28} fill="#5a6488" stroke="#16111a" strokeWidth={6} />
                </g>
                {phase === 'tiny' && (
                  <Shadow uid="ti-sh" frame={f} x={1650} y={680} s={0.18} purple bag={1} emerge={lerp(f, TI + 6, TI + 30, 0, 1)} smile={0.8} talk={s.mouth('shadow')} aura={0.5} look={{x: -0.8, y: 0.1}} facing={-1} arms={[{a: 30, len: 120, bend: 10}, {a: 120, len: 120, bend: 20}]} />
                )}
              </>
            )}
            <Dark id="s3-d" o={0.4} holes={[{x: 1350, y: 600, r: 520}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} tint="#5a6a8a" tintMode="soft-light" />
          {phase === 'work' && <Chip lines={[['TUESDAY', '9:12 AM']]} pop={f} />}
          {phase === 'tiny' && <ShadowWords x={1250} y={250} size={56} />}
        </>
      }
    />
  );
};

// ════════════ 4. THE FIRST PURCHASE ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const OL = s.cue('old');
  const SA = s.cue('sales');
  const HV = s.cue('hover');
  const CK = s.cue('click');
  const GO = s.cue('gold');
  const EA = s.cue('eat');
  const phase = s.after('eat') ? 'eat' : s.after('gold') ? 'gold' : s.after('click') ? 'click' : s.after('hover') ? 'hover' : s.after('sales') ? 'sales' : s.after('old') ? 'old' : 'look';
  const FX = 1150;
  const FS = 1.0;
  const sp = shoulder(FX, 905, FS);
  let cam: Cam;
  switch (phase) {
    case 'look':
      cam = camKeys(f, [{f: 0, cam: {x: 1050, y: 540, zoom: 1.25}}, {f: OL, cam: {x: 1020, y: 530, zoom: 1.4}}]);
      break;
    case 'old':
      cam = f < s.at('f09') ? camKeys(f, [{f: OL, cam: {x: 840, y: 720, zoom: 2.4}}, {f: s.at('f09'), cam: {x: 860, y: 710, zoom: 2.6}}]) : camKeys(f, [{f: s.at('f09'), cam: {x: 1100, y: 520, zoom: 1.6}}, {f: s.at('b06'), cam: {x: 1110, y: 470, zoom: 1.85}}]);
      break;
    case 'sales':
    case 'click':
      cam = PH;
      break;
    case 'hover':
      cam = camKeys(f, [{f: HV, cam: {x: INSERT, y: 700, zoom: 1.5}}, {f: CK, cam: {x: INSERT, y: 860, zoom: 2.4}, ease: Easing.in(Easing.quad)}]);
      break;
    case 'gold':
      cam = f < GO + 50 ? camKeys(f, [{f: GO, cam: {...PH, zoom: 1.0}}, {f: GO + 50, cam: {...PH, zoom: 1.15}}]) : camKeys(f, [{f: GO + 50, cam: {x: 1100, y: 540, zoom: 1.3}}, {f: EA, cam: {x: 1100, y: 520, zoom: 1.45}}]);
      break;
    default:
      cam = camKeys(f, [{f: EA, cam: {x: 1100, y: 480, zoom: 1.75}}, {f: EA + 60, cam: {x: 1060, y: 500, zoom: 1.5}}]);
  }
  const shS = phase === 'eat' ? lerp(f, EA + 30, EA + 46, 0.2, 0.3) : 0.2;
  const goldRoom = phase === 'gold' && f >= GO + 50 ? 1 : phase === 'eat' ? lerp(f, EA, EA + 50, 1, 0.3) : 0;
  const pressed = phase === 'click' ? 1 : 0;
  const room = phase === 'look' || phase === 'old' || (phase === 'gold' && f >= GO + 50) || phase === 'eat';
  const sparkT = f - EA;
  const spark = phase === 'eat' ? {x: lerp(f, EA, EA + 28, FX + 10, sp.x + 4), y: lerp(f, EA, EA + 28, 905 - 300, sp.y - 150 * shS), o: sparkT < 30 ? 1 : 0} : null;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        room ? (
          <>
            <Apartment frame={f} night rain={1} gold={goldRoom} />
            <Headphones x={820} y={760} s={0.45} rot={-10} />
            <Finn
              uid="fp-f"
              frame={f}
              x={FX}
              y={905}
              s={FS}
              legs="sit"
              facing={-1}
              mood={phase === 'eat' || phase === 'gold' ? 'happy' : s.after('f10') ? 'blank' : s.after('f09') ? 'confused' : 'tired'}
              talk={s.mouth('finn')}
              look={phase === 'old' && !s.after('f09') ? {x: -0.8, y: 0.7} : {x: -0.5, y: 0.2}}
              arms={SHOLD}
              hold={PHONE_HOLD}
              drain={phase === 'gold' || phase === 'eat' ? 0 : 0.25}
              noPack
              blinkSeed={5}
            />
            <Shadow uid="fp-sh" frame={f} x={sp.x} y={sp.y} s={shS} purple bag={1} smile={0.8} talk={s.mouth('shadow') || (phase === 'eat' && sparkT > 26 && sparkT < 46 ? Math.abs(Math.sin(sparkT / 2)) : 0)} aura={0.5} look={{x: -0.6, y: 0.3}} facing={-1} arms={[{a: 30, len: 120, bend: 10}, {a: 100, len: 130, bend: 20}]} />
            {spark && spark.o > 0 && <Spark x={spark.x} y={spark.y} r={18} frame={f} id="fp-sp" />}
            {goldRoom > 0 && <Glow x={FX} y={600} r={500} color="#ffd060" o={0.4 * goldRoom} id="fp-gl" />}
          </>
        ) : phase === 'gold' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} night />} glow="#ffd060">
            <ConfirmScreen t={f - GO} />
          </PhoneShot>
        ) : (
          <PhoneShot f={f} bg={<Apartment frame={f} night />} glow="#ff4fb0" typing={phase === 'click'}>
            <ProductScreen kind="headphones" name="AuraMax Pro Headphones" price="$79.99" old="$119.99" badge="SAVE $40" pressed={pressed} frame={f} />
            {phase === 'sales' && (
              <>
                {['NOISE CANCELLING', 'BETTER SOUND', '40 H BATTERY'].map((t, i) => {
                  const o = lerp(f, SA + 12 + i * 22, SA + 22 + i * 22, 0, 1);
                  return (
                    <g key={t} opacity={o} transform={`translate(${-120 + i * 40} ${-300 + i * 70}) rotate(${-6 + i * 5})`}>
                      <rect x={-150} y={-28} width={300} height={56} rx={28} fill="#16111a" />
                      <text y={10} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={24} fill="#ffd060">{t}</text>
                    </g>
                  );
                })}
                <Shadow uid="sa-sh" frame={f} x={170} y={260} s={0.22} purple bag={1} smile={0.9} talk={s.mouth('shadow')} aura={0.5} rush={0.6} facing={-1} arms={[{a: 20, len: 120, bend: 10}, {a: 140, len: 130, bend: 10}]} />
              </>
            )}
            {phase === 'hover' && <circle cx={0} cy={340} r={60 + 8 * Math.abs(Math.sin(f / 6))} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />}
          </PhoneShot>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} tint={goldRoom > 0.5 ? undefined : '#3a2a6a'} tintMode="soft-light" />
          <ShadowWords x={phase === 'sales' ? 1550 : 700} y={phase === 'sales' ? 300 : 240} size={phase === 'sales' ? 46 : 54} wrap={phase === 'sales' ? 20 : 30} />
        </>
      }
    />
  );
};

// ════════════ 5. THE BEST PART ════════════
const Van: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -330 -40 L -330 -330 L 170 -330 L 240 -220 L 330 -200 L 330 -40 Z" fill="#f4f1ea" stroke="#16111a" strokeWidth={8} strokeLinejoin="round" />
    <path d="M 180 -310 L 230 -224 L 180 -224 Z" fill="#9ab0c8" stroke="#16111a" strokeWidth={5} />
    <rect x={-300} y={-250} width={300} height={90} rx={20} fill="#ff4fb0" />
    <text x={-150} y={-190} textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize={64} fill="#fff">SNAPCART</text>
    {[-210, 210].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-30} r={48} fill="#2a2a33" stroke="#16111a" strokeWidth={6} />
        <circle cx={wx} cy={-30} r={18} fill="#a8acb4" />
      </g>
    ))}
  </g>
);
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const TR = s.cue('track');
  const WA = s.cue('wait');
  const DV = s.cue('driver');
  const BL = s.cue('bell');
  const OP = s.cue('open');
  const WE = s.cue('wear');
  const OF = s.cue('off');
  const phase = s.after('off') ? 'off' : s.after('wear') ? 'wear' : s.after('open') ? 'open' : s.after('bell') ? 'bell' : s.after('driver') ? 'driver' : s.after('wait') ? 'wait' : 'track';
  const notes = [
    {title: 'SNAPCART · now', text: 'Your order is PROCESSING'},
    {title: 'SNAPCART · now', text: 'Your order has SHIPPED 📦'},
    {title: 'SNAPCART · now', text: 'IN TRANSIT – arriving soon!'},
    {title: 'SNAPCART · now', text: 'OUT FOR DELIVERY 🚚'},
  ];
  const nN = phase === 'track' ? [s.at('tr0'), s.at('tr1'), s.at('tr2'), s.at('tr3')].filter((b) => f >= b - 24).length : 4;
  const lastNote = [TR, s.at('tr0'), s.at('tr1'), s.at('tr2')][Math.max(0, nN - 1)];
  let cam: Cam;
  switch (phase) {
    case 'track':
      cam = camKeys(f, [{f: TR, cam: {...PH, zoom: 1.05}}, {f: WA, cam: {...PH, zoom: 1.25}}]);
      break;
    case 'wait':
      cam = camKeys(f, [{f: WA, cam: {x: 820, y: 420, zoom: 1.5}}, {f: DV, cam: {x: 840, y: 480, zoom: 1.25}}]);
      break;
    case 'driver':
      cam = camKeys(f, [{f: DV, cam: {x: 960, y: 560, zoom: 1.0}}, {f: BL, cam: {x: 1150, y: 560, zoom: 1.35}}]);
      break;
    case 'bell':
      cam = camKeys(f, [{f: BL, cam: {x: 1100, y: 540, zoom: 1.1}}, {f: OP, cam: {x: 1000, y: 540, zoom: 1.3}}]);
      break;
    case 'open':
      cam = camKeys(f, [{f: OP, cam: {x: 960, y: 700, zoom: 2.0}}, {f: WE, cam: {x: 960, y: 640, zoom: 1.6}}]);
      break;
    case 'wear': {
      const L2 = s.at('f13');
      const L3 = s.at('f14');
      cam = f < L2 ? camKeys(f, [{f: WE, cam: {x: 960, y: 520, zoom: 1.3}}, {f: L2, cam: {x: 960, y: 430, zoom: 1.9}}]) : f < L3 ? {x: 960, y: 430, zoom: 2.1} : {x: 960, y: 430, zoom: 2.5};
      break;
    }
    default:
      cam = camKeys(f, [{f: OF, cam: {x: 960, y: 520, zoom: 1.1}}, {f: s.at('b09'), cam: {x: 1100, y: 480, zoom: 1.35}}]);
  }
  const vanX = phase === 'wait' ? ((f - WA) * 9) % 1400 : 0;
  const open = phase === 'open' ? lerp(f, OP + 4, OP + 18, 0, 1) : 1;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'track' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} />} glow="#ff4fb0">
            <LockScreen time="7:58" notes={notes.slice(0, Math.max(1, nN)).reverse()} t={f - lastNote} />
          </PhoneShot>
        ) : phase === 'driver' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1300} fill="#cfe6f4" />
            <rect x={-400} y={880} width={2720} height={300} fill="#8a8a94" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-200 + i * 600} y={120} width={420} height={760} fill={['#c87a5a', '#8a9ab8', '#c8a86a', '#9a7ab8'][i]} stroke="#16111a" strokeWidth={6} />)}
            <Van x={660} y={905} />
            <Gus uid="gus1" frame={f} x={1250} y={905} s={0.95} facing={-1} mood="worried" sweat={1} look={{x: -0.6, y: 0.6}} arms={SHOLD} hold={PHONE_HOLD} noPack blinkSeed={8} />
            <g transform="translate(1600 330)">
              <circle r={190} fill="#efe2cc" stroke="#16111a" strokeWidth={8} />
              <defs>
                <clipPath id="dv-c">
                  <circle r={182} />
                </clipPath>
              </defs>
              <g clipPath="url(#dv-c)">
                <Finn uid="dv-f" frame={f} x={0} y={400} s={0.8} mood="laugh" look={{x: -0.6, y: 0.4}} arms={SHOLD} hold={PHONE_HOLD} noPack blinkSeed={2} />
              </g>
              <path d="M -120 160 L -210 260" stroke="#16111a" strokeWidth={8} />
            </g>
          </>
        ) : phase === 'bell' ? (
          <>
            <FrontDoor frame={f} open={lerp(f, BL + 6, BL + 20, 0, 1)} />
            <Gus uid="gus2" frame={f} x={1230} y={905} s={0.95} facing={-1} mood="smile" look={{x: -0.8, y: 0.1}} arms={[{a: 14}, {a: 80, len: 120, bend: 20}]} hold={<SnapBox x={50} y={60} w={120} h={90} />} noPack blinkSeed={8} />
            <Finn uid="bl-f" frame={f} x={lerp(f, BL, BL + 20, 500, 760)} y={905} mood="laugh" talk={s.mouth('finn')} walking={f < BL + 20} walkPhase={f / 3} look={{x: 1, y: 0}} arms={[{a: 120, len: 110, bend: 20}, {a: 130, len: 110, bend: 20}]} blinkSeed={2} />
          </>
        ) : (
          <>
            <Apartment frame={f} boxes={phase === 'off' ? 0.06 : 0} />
            {phase === 'wait' && (
              <g>
                <rect x={620} y={150} width={400} height={380} fill="#bfe0f4" />
                <g transform={`translate(${620 + vanX * 0.5 - 100} 520) scale(0.22)`}>
                  <Van x={0} y={0} />
                </g>
                <Finn uid="wt-f" frame={f} x={820} y={960} s={0.85} mood="hopeful" look={{x: Math.sin(f / 20), y: -0.2}} arms={[{a: 160, len: 100, bend: 10}, {a: 160, len: 100, bend: 10}]} blinkSeed={2} />
              </g>
            )}
            {(phase === 'open' || phase === 'wear' || phase === 'off') && (
              <>
                <SnapBox x={760} y={905} w={200} h={130} open={phase === 'open' ? open : 1} />
                {phase === 'open' && <Glow x={760} y={760} r={260} color="#ffd060" o={0.6 * open} id="op-gl" />}
                <Finn
                  uid="we-f"
                  frame={f}
                  x={960}
                  y={905}
                  mood={phase === 'off' ? 'blank' : phase === 'open' ? 'laugh' : s.after('f14') ? 'blank' : s.after('f13') ? 'smile' : 'happy'}
                  talk={s.mouth('finn')}
                  look={phase === 'open' ? {x: -0.8, y: 0.6} : {x: 0, y: 0}}
                  arms={phase === 'off' ? [{a: 14}, {a: 60, len: 120, bend: 20}] : phase === 'open' ? [{a: 50, len: 110, bend: 30}, {a: 50, len: 110, bend: 30}] : [{a: 160, len: 110, bend: 40}, {a: 160, len: 110, bend: 40}]}
                  hold={phase === 'off' ? <Headphones x={20} y={30} s={0.3} fresh /> : undefined}
                  blinkSeed={2}
                />
                {phase === 'wear' && <WornPhones x={960} y={905} s={1} fresh />}
                {phase === 'wear' && f < WE + 30 && <Glow x={960} y={400} r={400} color="#ffd060" o={lerp(f, WE, WE + 30, 0.6, 0)} id="we-gl" />}
                {phase === 'off' && (
                  <Shadow uid="of-sh" frame={f} x={1330} y={640} s={0.36} purple bag={1} emerge={lerp(f, s.at('b09') - 20, s.at('b09'), 0, 1)} smile={0.9} talk={s.mouth('shadow')} aura={0.6} facing={-1} look={{x: -0.6, y: 0.2}} arms={[{a: 30, len: 120, bend: 10}, {a: 130, len: 130, bend: 20}]} />
                )}
              </>
            )}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.45} grain={0.06} tint={phase === 'off' ? '#5a5a7a' : undefined} tintMode="soft-light" />
          {phase === 'off' && <ShadowWords x={1250} y={200} size={54} />}
          {phase === 'wait' && <Chip lines={[['ARRIVING IN', `${f - WA < 70 ? 2 : 1} DAY${f - WA < 70 ? 'S' : ''}`]]} pop={f - WA} />}
        </>
      }
    />
  );
};

export {rnd};
