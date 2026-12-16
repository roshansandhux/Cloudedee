// FINN STICKS #10 "DOPAMINE." – scenes 6–9 (just one more, inside your brain, the internet knows you, the numbers).
import React from 'react';
import {Easing} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Black, Dark, FilmLook, Glow} from '../../finnsticks/kit';
import {BusStop} from '../fs07/kit';
import {PhoneShot} from '../fs09/scenes';
import {
  AppWorld, Apartment, BankScreen, CarJar, CheckoutScreen, Chip, ControlRoom, FrontDoor, LockScreen, LoopDiagram, MiniVacuum, Office,
  PriceCard, ProductScreen, PurchasesTable, ShadowWords, SnapBox, Spark, WaffleMaker,
} from './kit';
import {PH, PHONE_HOLD, SHOLD, lerp, shoulder} from './scenes';

const money = (v: number) => `$${v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

// ════════════ 6. JUST ONE MORE ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const IN = s.cue('intro');
  const Q1 = s.cue('q1');
  const Q2 = s.cue('q2');
  const Q3 = s.cue('q3');
  const Q4 = s.cue('q4');
  const RP = s.cue('rapid');
  const WF = s.cue('waffle');
  const VA = s.cue('vacuum');
  const PI = s.cue('pile');
  const TA = s.cue('tall');
  const phase = s.after('tall') ? 'tall' : s.after('pile') ? 'pile' : s.after('vacuum') ? 'vacuum' : s.after('waffle') ? 'waffle' : s.after('rapid') ? 'rapid' : s.after('q4') ? 'q4' : s.after('q3') ? 'q3' : s.after('q2') ? 'q2' : s.after('q1') ? 'q1' : 'intro';
  const shS = {intro: 0.36, q1: 0.42, q2: 0.5, q3: 0.58, q4: 0.66, rapid: 0.72, waffle: 0.76, vacuum: 0.8, pile: 0.88, tall: 1.0}[phase];
  const boxes = {intro: 0.06, q1: 0.08, q2: 0.12, q3: 0.16, q4: 0.2, rapid: lerp(f, RP, WF, 0.2, 0.4), waffle: 0.42, vacuum: 0.46, pile: lerp(f, PI, TA, 0.5, 0.8), tall: 0.85}[phase];
  let cam: Cam;
  const qcam = (st: number, x: number): Cam => camKeys(f, [{f: st, cam: {x, y: 520, zoom: 1.55}}, {f: st + 80, cam: {x: x + 40, y: 500, zoom: 1.7}}]);
  switch (phase) {
    case 'intro':
      cam = camKeys(f, [{f: IN, cam: {x: 960, y: 540, zoom: 1.0}}, {f: Q1, cam: {x: 960, y: 520, zoom: 1.15}}]);
      break;
    case 'q1':
      cam = qcam(Q1, 760);
      break;
    case 'q2':
      cam = qcam(Q2, 1160);
      break;
    case 'q3':
      cam = qcam(Q3, 1300);
      break;
    case 'q4':
      cam = qcam(Q4, 820);
      break;
    case 'rapid':
      cam = camKeys(f, [{f: RP, cam: {x: 960, y: 540, zoom: 1.0}}, {f: WF, cam: {x: 960, y: 560, zoom: 1.08}}]);
      break;
    case 'waffle':
    case 'vacuum':
      cam = camKeys(f, [{f: phase === 'waffle' ? WF : VA, cam: {x: 900, y: 520, zoom: 1.6}}, {f: (phase === 'waffle' ? WF : VA) + 120, cam: {x: 920, y: 500, zoom: 1.75}}]);
      break;
    case 'pile':
      cam = camKeys(f, [{f: PI, cam: {x: 960, y: 560, zoom: 1.25}}, {f: TA, cam: {x: 960, y: 540, zoom: 1.0}}]);
      break;
    default:
      cam = camKeys(f, [{f: TA, cam: {x: 1050, y: 540, zoom: 1.0}}, {f: TA + 90, cam: {x: 1050, y: 520, zoom: 1.2}}]);
  }
  const night = phase === 'q1' || phase === 'q4';
  const FX = {intro: 900, q1: 760, q2: 1160, q3: 1300, q4: 820, rapid: 960, waffle: 900, vacuum: 900, pile: 960, tall: 820}[phase];
  const items: {kind: 'sneakers' | 'hoodie' | 'gaming' | 'watch' | 'kitchen'; name: string; price: string; x: number; y: number}[] = [
    {kind: 'sneakers', name: 'Sneakers', price: '$129', x: 360, y: 330},
    {kind: 'hoodie', name: 'Hoodie', price: '$65', x: 1560, y: 330},
    {kind: 'gaming', name: 'Game controller', price: '$149', x: 560, y: 720},
    {kind: 'watch', name: 'Smartwatch', price: '$249', x: 1360, y: 720},
    {kind: 'kitchen', name: 'Kitchen gadget', price: '$89', x: 960, y: 300},
  ];
  const beats = ['rp0', 'rp1', 'rp2', 'rp3', 'rp4'].map((b) => s.at(b));
  const finnMood = {intro: 'smile', q1: 'sad', q2: 'laugh', q3: 'tired', q4: 'sad', rapid: 'happy', waffle: 'confused', vacuum: 'confused', pile: 'worried', tall: 'scared'}[phase] as 'smile';
  const sp = shoulder(FX, 905, 1);
  const shOnShoulder = phase === 'q1' || phase === 'q2' || phase === 'q3' || phase === 'q4';
  const shPos = shOnShoulder ? {x: sp.x - 20, y: sp.y + (phase === 'q3' ? 120 : 0)} : {x: FX + (phase === 'waffle' || phase === 'vacuum' ? 470 : 380), y: 905};
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'tall' ? (
          <>
            <FrontDoor frame={f} open={1} block={1} />
            <Finn uid="tl-f" frame={f} x={FX} y={905} mood="scared" sweat={0.6} look={{x: 1, y: -0.2}} arms={[{a: 30}, {a: 90, len: 140, bend: 10}]} blinkSeed={2} />
            <Shadow uid="tl-sh" frame={f} x={FX - 330} y={905} s={1.0} purple bag={1} emerge={lerp(f, TA, TA + 30, 0, 1)} smile={0.9} talk={s.mouth('shadow')} aura={0.9} look={{x: 0.6, y: 0.2}} arms={[{a: 30, len: 160, bend: 10}, {a: 90, len: 200, bend: 20}]} />
            <Dark id="tl-d" o={0.35} holes={[{x: 900, y: 560, r: 600}]} />
          </>
        ) : (
          <>
            <Apartment frame={f} boxes={boxes} night={night} rain={phase === 'q4' ? 1 : 0} gold={phase === 'q2' ? 0.6 : 0} />
            <Finn
              uid="jm-f"
              frame={f}
              x={FX}
              y={905}
              legs={phase === 'q3' ? 'sit' : 'stand'}
              facing={phase === 'q4' ? -1 : 1}
              mood={finnMood}
              talk={s.mouth('finn')}
              tears={phase === 'q4' ? 0.3 : 0}
              look={phase === 'waffle' || phase === 'vacuum' ? {x: 0.2, y: 0.6} : phase === 'pile' ? {x: 0.6, y: 0.3} : {x: 0.4, y: 0.2}}
              arms={
                phase === 'q2'
                  ? [{a: 160, len: 110, bend: 10}, {a: 165, len: 110, bend: 10}]
                  : phase === 'waffle' || phase === 'vacuum' || phase === 'pile'
                    ? [{a: 60, len: 110, bend: 30}, {a: 60, len: 110, bend: 30}]
                    : SHOLD
              }
              hold={phase === 'waffle' ? <WaffleMaker x={-10} y={40} s={0.95} /> : phase === 'vacuum' ? <MiniVacuum x={-10} y={40} s={1.1} /> : phase === 'pile' ? <SnapBox x={-40} y={80} w={110} h={80} rot={Math.sin(f / 2) * 6} /> : phase === 'q2' ? undefined : PHONE_HOLD}
              noPack={phase === 'q3'}
              blinkSeed={2}
            />
            <Shadow
              uid="jm-sh"
              frame={f}
              x={shPos.x}
              y={shPos.y}
              s={shOnShoulder ? shS * 0.45 : shS}
              purple
              bag={1}
              smile={0.9}
              talk={s.mouth('shadow')}
              aura={0.6}
              rush={phase === 'rapid' ? 1 : 0}
              facing={shOnShoulder ? 1 : -1}
              look={{x: shOnShoulder ? 0.4 : -0.6, y: 0.2}}
              arms={[{a: 30, len: 120, bend: 10}, {a: 120, len: 130, bend: 20}]}
            />
            {night && <Dark id="jm-d" o={0.4} holes={[{x: FX, y: 600, r: 500}]} />}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} grain={0.07} tint={night ? '#2a2a6a' : undefined} tintMode="soft-light" />
          {phase === 'rapid' && items.map((it, i) => <PriceCard key={it.kind} {...it} t={f - beats[i] + 14} />)}
          {phase !== 'rapid' && <ShadowWords x={1400} y={230} size={58} pos={{b17: [1200, 200], b14: [1250, 260], b15: [1350, 230], b16: [1350, 230]}} />}
        </>
      }
    />
  );
};

// ════════════ 7. INSIDE YOUR BRAIN ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const FZ = s.cue('freeze');
  const DI = s.cue('dive');
  const RO = s.cue('room');
  const PR = s.cue('press');
  const GI = s.cue('gift');
  const LO = s.cue('loop');
  const NE = s.cue('need');
  const LK = s.cue('lock');
  const phase = s.after('lock') ? 'lock' : s.after('need') ? 'need' : s.after('loop') ? 'loop' : s.after('gift') ? 'gift' : s.after('press') ? 'press' : s.after('room') ? 'room' : s.after('dive') ? 'dive' : 'freeze';
  let cam: Cam;
  switch (phase) {
    case 'freeze':
      cam = camKeys(f, [{f: FZ, cam: {x: 960, y: 540, zoom: 1.0}}, {f: DI, cam: {x: 960, y: 420, zoom: 1.6}}]);
      break;
    case 'dive':
      cam = camKeys(f, [{f: DI, cam: {x: 960, y: 420, zoom: 1.6}}, {f: DI + 40, cam: {x: 990, y: 400, zoom: 9}, ease: Easing.in(Easing.cubic)}]);
      break;
    case 'room':
      cam = camKeys(f, [{f: RO, cam: {x: 960, y: 540, zoom: 1.6}}, {f: RO + 90, cam: {x: 960, y: 540, zoom: 1.0}}, {f: PR, cam: {x: 960, y: 560, zoom: 1.1}}]);
      break;
    case 'press':
      cam = camKeys(f, [{f: PR, cam: {x: 960, y: 700, zoom: 1.7}}, {f: GI, cam: {x: 960, y: 560, zoom: 1.25}}]);
      break;
    case 'gift':
      cam = camKeys(f, [{f: GI, cam: {x: 960, y: 420, zoom: 1.4}}, {f: LO, cam: {x: 960, y: 480, zoom: 1.2}}]);
      break;
    case 'need':
      cam = camKeys(f, [{f: NE, cam: {x: 900, y: 520, zoom: 1.3}}, {f: LK, cam: {x: 960, y: 520, zoom: 1.5}}]);
      break;
    case 'lock':
      cam = camKeys(f, [{f: LK, cam: {x: 1500, y: 560, zoom: 1.4}}, {f: LK + 40, cam: {x: 1700, y: 520, zoom: 1.8}}]);
      break;
    default:
      cam = {x: 960, y: 540, zoom: 1.0};
  }
  const inBrain = phase !== 'freeze' && phase !== 'dive';
  const press = phase === 'press' ? Math.max(0, Math.sin((f - PR) / 8)) : phase === 'room' ? Math.max(0, Math.sin((f - RO) / 14)) * 0.5 : 0;
  const ant = phase === 'gift' ? lerp(f, GI + 10, LO - 20, 0, 1) : 0;
  const mini = [520, 780, 1140, 1400];
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.2)}
      set={
        !inBrain ? (
          <>
            <Apartment frame={DI} boxes={0.6} grey={lerp(f, FZ, FZ + 10, 0, 0.85)} />
            <Finn uid="fz-f" frame={FZ} x={960} y={905} mood="happy" look={{x: 0, y: 0}} arms={SHOLD} hold={PHONE_HOLD} drain={lerp(f, FZ, FZ + 10, 0, 0.8)} blinkSeed={99} eyesClosed={false} />
            <rect x={-400} y={-300} width={2720} height={1400} fill="#fff" opacity={phase === 'dive' ? lerp(f, DI + 25, DI + 40, 0, 1) : 0} />
          </>
        ) : (
          <>
            <ControlRoom frame={f} press={press} lock={phase === 'lock' ? lerp(f, LK + 10, LK + 24, 0, 1) : 0} />
            {mini.map((mx, i) => (
              <Shadow key={mx} uid={`mn${i}`} frame={f + i * 13} x={mx} y={905} s={0.34} purple smile={0.8} aura={0.4} facing={i < 2 ? 1 : -1} look={{x: i < 2 ? 0.6 : -0.6, y: 0.3}} arms={[{a: 30, len: 120, bend: 10}, {a: i === 1 && (phase === 'press' || phase === 'room') ? 70 + press * 40 : 150, len: 140, bend: 20}]} />
            ))}
            {phase === 'gift' && (
              <g>
                <g transform={`translate(960 330) scale(${1 + 0.05 * Math.sin(f / 4)})`}>
                  <rect x={-110} y={-90} width={220} height={180} fill="#ff4fb0" stroke="#16111a" strokeWidth={7} />
                  <rect x={-20} y={-90} width={40} height={180} fill="#ffd060" />
                  <rect x={-130} y={-120} width={260} height={50} fill="#ff7ac8" stroke="#16111a" strokeWidth={6} />
                </g>
                <Spark x={840} y={240} r={14} frame={f} id="g-s1" />
                <Spark x={1090} y={260} r={12} frame={f + 20} id="g-s2" />
                <g transform="translate(1560 200)">
                  <rect x={-40} y={0} width={80} height={400} rx={20} fill="#2a1236" stroke="#c58cff" strokeWidth={5} />
                  <rect x={-30} y={390 - 380 * ant} width={60} height={380 * ant} rx={14} fill="#ffd060" />
                  <text x={0} y={450} textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize={44} fill="#ffd060">ANTICIPATION</text>
                </g>
              </g>
            )}
            {(phase === 'need' || phase === 'lock') && (
              <Finn uid="nd-f" frame={f} x={phase === 'lock' ? 1300 : 900} y={905} s={0.9} mood={phase === 'lock' ? 'scared' : 'sad'} talk={s.mouth('finn')} look={phase === 'lock' ? {x: 1, y: 0} : {x: 0.2, y: -0.3}} arms={[{a: 14}, {a: 14}]} blinkSeed={2} />
            )}
            {phase === 'lock' && <Shadow uid="lk-sh" frame={f} x={1640} y={905} s={0.9} purple bag={1} smile={0.9} aura={0.8} facing={-1} look={{x: -0.8, y: 0.2}} arms={[{a: 30, len: 140, bend: 10}, {a: 40, len: 200, bend: 20}]} />}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.55} grain={0.07} />
          {phase === 'loop' && <LoopDiagram reveal={(f - LO) / 18} frame={f} />}
          {phase === 'press' && <Chip lines={[['DOPAMINE', 'a chemical messenger']]} pop={f - PR} />}
          {phase === 'room' && (() => {
            const L = s.line('n22');
            const m = Math.floor(lerp(f, L.start, L.end - 90, 0, 20 * 60));
            return <Chip lines={f > L.end - 110 ? [['BROWSING', '20:00'], ['DELIVERY ADDRESS', '✓ entered']] : [['BROWSING', `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`]]} pop={f - RO} />;
          })()}
          {phase === 'dive' && f > DI + 40 && <Black v={0} />}
        </>
      }
    />
  );
};

// ════════════ 8. THE INTERNET KNOWS YOU ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const EN = s.cue('enter');
  const PA = s.cue('panel');
  const TW = s.cue('two');
  const CT = s.cue('count');
  const SP = s.cue('split');
  const SH = s.cue('ship');
  const CA = s.cue('cam');
  const CL = s.cue('cal');
  const N25 = s.at('n25');
  const phase = s.after('cal') ? 'cal' : s.after('cam') ? 'cam' : s.after('ship') ? 'ship' : f >= N25 ? 'phone' : s.after('panel') ? 'panel' : 'enter';
  let cam: Cam;
  switch (phase) {
    case 'enter':
      cam = camKeys(f, [{f: EN, cam: {x: 960, y: 300, zoom: 0.9}}, {f: PA, cam: {x: 960, y: 540, zoom: 1.1}, ease: Easing.out(Easing.cubic)}]);
      break;
    case 'panel':
      cam = camKeys(f, [{f: PA, cam: {x: 1000, y: 540, zoom: 1.15}}, {f: TW, cam: {x: 1250, y: 480, zoom: 1.4}}, {f: CT, cam: {x: 1300, y: 480, zoom: 1.5}}, {f: SP, cam: {x: 1150, y: 500, zoom: 1.3}}]);
      break;
    case 'phone':
    case 'ship':
    case 'cal':
      cam = {...PH, zoom: phase === 'phone' ? 1.0 + (f - N25) / 3000 : 1.0};
      break;
    default:
      cam = camKeys(f, [{f: CA, cam: {x: 960, y: 450, zoom: 2.0}}, {f: CL, cam: {x: 960, y: 440, zoom: 2.2}}]);
  }
  const secs = 299 - (f - CT) / 30;
  const show = {two: f >= TW, count: f >= CT, split: f >= SP};
  const screen = (
    <ProductScreen kind="shoes" name="Street Runner Shoes" price="$120" pressed={0} badge={show.two ? 'ONLY 2 LEFT!' : undefined} secs={show.count ? secs : undefined} split={show.split} frame={f} />
  );
  const notes = [
    {title: 'REMINDER · Pay-in-4', text: 'Payment 1 of 4: $30 due'},
    {title: 'REMINDER · Pay-in-4', text: 'Payment 2 of 4: $30 due'},
    {title: 'REMINDER · Pay-in-4', text: 'Payment 3 of 4: $30 due'},
    {title: 'REMINDER · Pay-in-4', text: 'Payment 4 of 4: $30 due'},
  ];
  const nCal = phase === 'cal' ? Math.min(4, 1 + Math.floor((f - CL) / 14)) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'enter' || phase === 'panel' ? (
          <>
            <AppWorld frame={f} />
            {/* control desk */}
            <path d="M 300 905 L 380 700 L 1100 700 L 1180 905 Z" fill="#22123a" stroke="#c58cff" strokeWidth={6} />
            {Array.from({length: 8}).map((_, i) => <circle key={i} cx={460 + i * 80} cy={760} r={12} fill={['#ff4fb0', '#ffd060', '#4ee8a0'][i % 3]} opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 6 + i))} />)}
            <Shadow uid="ap-sh" frame={f} x={740} y={720} s={0.95} purple headset bag={1} smile={0.9} talk={s.mouth('shadow')} aura={0.8} facing={1} look={{x: 0.8, y: 0}} arms={[{a: 60, len: 150, bend: 20}, {a: 100, len: 220, bend: 10}]} />
            {/* the big monitor with what Finn sees */}
            <g transform="translate(1420 520)">
              <rect x={-290} y={-420} width={580} height={840} rx={40} fill="#16111a" stroke="#c58cff" strokeWidth={8} />
              <g transform="scale(0.82)">{screen}</g>
            </g>
          </>
        ) : phase === 'phone' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} boxes={0.6} night />} glow="#ff4fb0">
            {screen}
          </PhoneShot>
        ) : phase === 'ship' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} boxes={0.6} night />} glow="#ffd060">
            <CheckoutScreen frame={f} />
            <Shadow uid="ck-sh" frame={f} x={170} y={180} s={0.2} purple bag={1} smile={0.9} talk={s.mouth('shadow')} aura={0.5} facing={-1} look={{x: -0.6, y: 0.3}} arms={[{a: 30, len: 120, bend: 10}, {a: 140, len: 130, bend: 10}]} />
          </PhoneShot>
        ) : phase === 'cal' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} boxes={0.6} night />} glow="#7fb0ff">
            <LockScreen time="8:02" day="Every other Friday" notes={notes.slice(0, Math.max(1, nCal)).reverse()} t={(f - CL) % 14} />
          </PhoneShot>
        ) : (
          <>
            <Apartment frame={f} boxes={0.6} />
            <Finn uid="cm-f" frame={f} x={960} y={905} mood="blank" talk={s.mouth('finn')} look={{x: 0, y: 0}} arms={[{a: 14}, {a: 14}]} hold={<SnapBox x={0} y={60} w={100} h={70} />} blinkSeed={2} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.55} grain={0.07} tint={phase === 'cam' ? undefined : '#3a1a6a'} tintMode="soft-light" />
          {(phase === 'enter' || phase === 'panel') && <ShadowWords x={700} y={200} size={56} />}
          {phase === 'ship' && <ShadowWords x={960} y={170} size={54} />}
        </>
      }
    />
  );
};

// ════════════ 9. THE NUMBERS ════════════
export const S9: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const BK = s.cue('bank');
  const R1 = s.cue('ref1');
  const R2 = s.cue('ref2');
  const TB = s.cue('table');
  const DN = s.cue('drain');
  const ME = s.cue('memory');
  const WF = s.cue('waffle');
  const SI = s.cue('silence');
  const F24 = s.at('f24');
  const phase = s.after('silence') ? 'silence' : s.after('waffle') ? 'waffle' : s.after('memory') ? 'memory' : s.after('drain') ? 'drain' : s.after('table') ? 'table' : s.after('bank') ? 'bank' : 'bank';
  const L = s.line('n27');
  const memPart = phase === 'memory' ? Math.min(2, Math.floor(((f - ME) / Math.max(1, L.end - ME)) * 3)) : 0;
  let cam: Cam;
  switch (phase) {
    case 'bank':
      cam = f < F24 ? camKeys(f, [{f: BK, cam: {...PH, zoom: 1.0}}, {f: F24, cam: {...PH, y: 420, zoom: 1.35}}]) : camKeys(f, [{f: F24, cam: {...PH, y: 400, zoom: 1.6}}, {f: TB, cam: {...PH, y: 380, zoom: 1.9}}]);
      break;
    case 'table':
      cam = {x: 960, y: 540, zoom: 1.0};
      break;
    case 'drain':
      cam = camKeys(f, [{f: DN, cam: {x: 760, y: 560, zoom: 1.2}}, {f: ME, cam: {x: 820, y: 500, zoom: 1.6}}]);
      break;
    case 'memory':
      cam = camKeys(f, [{f: ME, cam: {x: 960, y: 540, zoom: 1.05}}, {f: WF, cam: {x: 960, y: 520, zoom: 1.2}}]);
      break;
    case 'waffle':
      cam = camKeys(f, [{f: WF, cam: {x: 980, y: 560, zoom: 1.5}}, {f: SI, cam: {x: 980, y: 540, zoom: 1.8}}]);
      break;
    default:
      cam = camKeys(f, [{f: SI, cam: {x: 960, y: 540, zoom: 1.5}}, {f: SI + 80, cam: {x: 960, y: 540, zoom: 0.95}}]);
  }
  const bal = phase === 'bank' && f < R1 ? '$3,851.17' : '$4.17';
  const drainV = phase === 'drain' ? lerp(f, DN, DN + 70, 3851.17, 4.17) : 4.17;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'bank' || phase === 'table' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} boxes={0.8} night />} glow="#3a5a8a">
            <BankScreen amount={f < s.at('ref1') + 8 && f < R1 ? '$3,851.17' : bal} refresh={(f >= R1 && f < R1 + 16) || (f >= R2 && f < R2 + 16) ? ((f - (f >= R2 ? R2 : R1)) / 16) : 0} />
          </PhoneShot>
        ) : phase === 'memory' ? (
          memPart === 0 ? (
            <>
              <Office frame={f} />
              <Finn uid="m1-f" frame={f} x={960} y={905} mood="tired" look={{x: 0.6, y: 0.4}} arms={[{a: 14}, {a: 70, len: 110, bend: 20}]} blinkSeed={2} />
            </>
          ) : memPart === 1 ? (
            <>
              <BusStop frame={f} busX={2600} />
              <Finn uid="m2-f" frame={f} x={700} y={905} mood="worried" look={{x: 1, y: 0}} arms={[{a: -20, len: 90, bend: 60}, {a: -20, len: 90, bend: 60}]} blinkSeed={2} />
            </>
          ) : (
            <>
              <Apartment frame={f} />
              <CarJar x={520} y={700} s={0.9} level={0.77} amount="$3,851.17" />
              <rect x={340} y={700} width={360} height={24} fill="#8a6a4a" stroke="#16111a" strokeWidth={5} />
              <Finn uid="m3-f" frame={f} x={1000} y={905} facing={-1} mood="determined" look={{x: -0.8, y: 0.3}} arms={[{a: 14}, {a: 90, len: 120, bend: 0}]} blinkSeed={2} />
            </>
          )
        ) : (
          <>
            <Apartment frame={f} boxes={0.9} night />
            {phase === 'drain' && <CarJar x={760} y={760} s={1.0} level={drainV / 5000} amount={money(drainV)} />}
            {phase !== 'drain' && (
              <Finn
                uid="nb-f"
                frame={f}
                x={phase === 'silence' ? 960 : 980}
                y={905}
                legs="sit"
                mood={phase === 'waffle' ? 'crying' : 'blank'}
                tears={phase === 'waffle' ? 0.5 : 0}
                look={{x: 0, y: 0.6}}
                arms={phase === 'waffle' ? [{a: 50, len: 100, bend: 30}, {a: 50, len: 100, bend: 30}] : [{a: 20}, {a: 20}]}
                hold={phase === 'waffle' ? <WaffleMaker x={-40} y={70} s={0.5} /> : undefined}
                noPack
                drain={0.6}
                blinkSeed={2}
              />
            )}
            {phase === 'drain' && <Finn uid="dn-f" frame={f} x={1180} y={905} facing={-1} mood="hurt" talk={s.mouth('finn')} look={{x: -0.8, y: 0.4}} arms={[{a: 14}, {a: 14}]} drain={0.5} blinkSeed={2} />}
            <Dark id="nb-d" o={phase === 'silence' ? 0.7 : 0.5} holes={[{x: 960, y: 640, r: phase === 'silence' ? 330 : 500}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.65} tint={phase === 'memory' ? '#7a7a7a' : '#1a2a4a'} tintMode={phase === 'memory' ? 'saturation' : 'soft-light'} />
          {phase === 'table' && <PurchasesTable reveal={lerp(f, TB, s.beat('tb').end - 10, 0, 1)} />}
          {phase === 'drain' && <Chip lines={[['CAR SAVINGS', money(drainV)]]} pop={99} />}
        </>
      }
    />
  );
};
