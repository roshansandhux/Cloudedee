// FINN STICKS #11 "DAY 1." – scenes 0–3 (the voicemail, payday, too small, the paydays).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Black, Dark, FilmLook, Glow, Phone} from '../../finnsticks/kit';
import {INSERT} from '../fs04/scenesA';
import {SL} from '../fs07/scenes';
import {Caption, Counter, LinesCard, TitleCard, clamp} from '../fs07/kit';
import {PhoneShot} from '../fs09/scenes';
import {Bill, BreakRoom, Dashboard, Kitchen, LensView, PayScreen, SaveEnvelope, TreatArt, VoicemailScreen, Warehouse, Waterfall, type Treat} from './kit';

const ease = Easing.inOut(Easing.sin);
export const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
export const PH: Cam = {x: INSERT, y: 560, zoom: 1.0};
export const PHONE_HOLD = <Phone x={0} y={-10} s={0.8} back glow={1.2} />;
export const SHOLD: [{a: number; len?: number; bend?: number}, {a: number; len?: number; bend?: number}] = [{a: 14}, {a: -140, len: 66}];
/** Where the magnifier lens of a Shadow (x, y, s, facing) is in the world. */
export const lensAt = (x: number, y: number, s: number, facing: 1 | -1 = 1) => ({x: x + facing * 206 * s, y: y - 205 * s, r: 80 * s});

// ════════════ 0. HOOK – THE VOICEMAIL ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const CR = s.cue('crank');
  const BZ = s.cue('buzz');
  const VM = s.cue('vm');
  const LN = s.cue('lines');
  const EY = s.cue('eyes');
  const T = s.cue('title');
  const E = s.cue('earlier');
  const phase = s.after('earlier') ? 'earlier' : s.after('title') ? 'title' : s.after('eyes') ? 'eyes' : s.after('lines') ? 'lines' : s.after('vm') ? 'vm' : 'car';
  const phoneLit = f >= BZ ? 1 : 0;
  let cam: Cam;
  if (phase === 'vm') cam = camKeys(f, [{f: VM, cam: {...PH, zoom: 1.0}}, {f: LN, cam: {...PH, y: 470, zoom: 1.18}}]);
  else if (phase === 'lines') cam = camKeys(f, [{f: LN, cam: {x: 960, y: 520, zoom: 1.2}}, {f: EY, cam: {x: 960, y: 470, zoom: 1.45}}]);
  else if (phase === 'eyes') cam = camKeys(f, [{f: EY, cam: {x: 960, y: 420, zoom: 1.0}}, {f: T, cam: {x: 960, y: 330, zoom: 1.6}, ease: Easing.in(Easing.quad)}]);
  else
    cam = camKeys(f, [
      {f: 0, cam: {x: 960, y: 540, zoom: 1.0}},
      {f: BZ, cam: {x: 1050, y: 560, zoom: 1.12}},
      {f: VM, cam: {x: 1400, y: 600, zoom: 1.9}, ease: Easing.in(Easing.cubic)},
    ]);
  if (phase === 'car' && f >= CR && f < CR + 40) cam = shake(cam, f, CR, 40, 7);
  const phone = (
    <g>
      <rect x={-70} y={0} width={140} height={250} rx={18} fill="#101117" stroke="#16111a" strokeWidth={6} />
      <rect x={-60} y={12} width={120} height={226} rx={12} fill={phoneLit ? '#1e2a4a' : '#06060a'} />
      {phoneLit > 0 && (
        <g>
          <Glow x={0} y={120} r={220} color="#7fb0ff" o={0.5} id="db-ph" />
          <text x={0} y={90} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={20} fill="#f2f4fa">1 new</text>
          <text x={0} y={116} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={20} fill="#f2f4fa">voicemail</text>
          <text x={0} y={150} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={16} fill="#8fb0d8">Dale's Garage</text>
        </g>
      )}
    </g>
  );
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'vm' ? (
          <PhoneShot f={f} bg={<Dashboard frame={f} phone={phone} />} glow="#7fb0ff" dim={0.82}>
            <VoicemailScreen t={f - VM - 6} frame={f} />
          </PhoneShot>
        ) : phase === 'lines' ? (
          <>
            {/* side view: Finn behind the wheel, breath fog, frosted side window */}
            <rect x={-400} y={-300} width={2720} height={1400} fill="#1a1c24" />
            <rect x={200} y={80} width={1500} height={560} rx={60} fill="#cfdcea" opacity={0.85} />
            <rect x={200} y={80} width={1500} height={560} rx={60} fill="none" stroke="#2a2a33" strokeWidth={30} />
            <Finn uid="hk-f" frame={f} x={960} y={1120} s={1.3} mood={f > LN + 90 ? 'scared' : 'worried'} sweat={0.4} look={{x: 0.2, y: 0.5}} arms={SHOLD} hold={PHONE_HOLD} drain={0.4} scarf={0.8} blinkSeed={4} />
            {[0, 1].map((i) => {
              const t = ((f - LN + i * 45) % 90) / 90;
              return <ellipse key={i} cx={960 + 160 + t * 140} cy={520 - t * 80} rx={40 + t * 70} ry={24 + t * 40} fill="#ffffff" opacity={0.35 * (1 - t)} />;
            })}
            <path d="M -400 860 Q 960 760 2320 860 L 2320 1400 L -400 1400 Z" fill="#2a2a33" />
          </>
        ) : (
          <Dashboard frame={phase === 'title' || phase === 'earlier' ? T : f} phone={phone} clock="7:42" eyes={phase === 'eyes' ? lerp(f, EY, EY + 40, 0, 1) : 0} />
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.7} tint="#5a7aa8" tintMode="soft-light" />
          {phase === 'car' && f >= CR && f < BZ && <Caption text="7:42 AM. Minus twelve degrees." t={f - CR - 4} dur={BZ - CR - 4} top={90} />}
          {phase === 'lines' && (
            <>
              <Caption text="$612. By five o'clock." t={f - LN - 4} dur={50} />
              <Caption text="Could YOU pay it today?" t={f - LN - 56} dur={36} />
              <Caption text="A year ago, I couldn't." t={f - LN - 94} dur={EY - LN - 94} />
            </>
          )}
          {phase === 'eyes' && <SL id="b01" x={960} y={760} size={74} />}
          <Black v={f < 6 ? 1 - f / 6 : 0} />
          {s.after('title') && !s.after('earlier') && <TitleCard t={f - T} dur={E - T} word="DAY 1." sub="AN ANIMATED SHORT FILM" />}
          {s.after('earlier') && <LinesCard t={f - E} dur={s.beat('earlier').end - E} size={90} lines={[{text: 'ONE YEAR EARLIER', at: 4}]} />}
        </>
      }
    />
  );
};

// ════════════ 1. PAYDAY ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const CH = s.cue('check');
  const FA = s.cue('fall');
  const ZE = s.cue('zero');
  const NO = s.cue('note');
  const FI = s.cue('first');
  const WR = s.cue('write');
  const phase = s.after('write') ? 'write' : s.after('first') ? 'first' : s.after('note') ? 'note' : s.after('fall') ? 'fall' : s.after('check') ? 'check' : 'shift';
  let cam: Cam;
  switch (phase) {
    case 'shift':
      cam = camKeys(f, [{f: 0, cam: {x: 800, y: 520, zoom: 1.0}}, {f: CH, cam: {x: 1000, y: 540, zoom: 1.15}}]);
      break;
    case 'check':
      cam = PH;
      break;
    case 'fall':
      cam = camKeys(f, [{f: FA, cam: {x: 760, y: 520, zoom: 1.05}}, {f: NO, cam: {x: 700, y: 540, zoom: 1.15}}]);
      break;
    case 'note':
      cam = camKeys(f, [{f: NO, cam: {x: 700, y: 480, zoom: 1.4}}, {f: FI, cam: {x: 515, y: 475, zoom: 2.6}}]);
      break;
    case 'first':
      cam = camKeys(f, [{f: FI, cam: {x: 800, y: 560, zoom: 1.35}}, {f: WR, cam: {x: 760, y: 620, zoom: 1.6}}]);
      break;
    default:
      cam = camKeys(f, [{f: WR, cam: {x: 560, y: 700, zoom: 2.4}}, {f: WR + 70, cam: {x: 560, y: 700, zoom: 2.6}}]);
  }
  const walkX = lerp(f, 0, CH, 300, 1300);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'shift' ? (
          <>
            <Warehouse frame={f} />
            <Finn uid="wh-f" frame={f} x={walkX} y={905} mood="tired" walking walkPhase={f / 5} look={{x: 1, y: 0.2}} arms={[{a: 80, len: 110, bend: 30}, {a: 80, len: 110, bend: 30}]} hold={<rect x={-80} y={20} width={160} height={120} fill="#c8955a" stroke="#16111a" strokeWidth={5} />} drain={0.2} blinkSeed={4} />
          </>
        ) : phase === 'check' ? (
          <PhoneShot f={f} bg={<BreakRoom frame={f} />} glow="#7fe8a8">
            <PayScreen t={f - CH - 6} />
          </PhoneShot>
        ) : (
          <>
            <BreakRoom frame={f} note={phase === 'note' ? lerp(f, NO + 10, NO + 40, 0, 1) : phase === 'first' || phase === 'write' ? 0.4 : 0} />
            <Finn
              uid="br-f"
              frame={f}
              x={phase === 'note' ? 860 : 760}
              y={905}
              legs="sit"
              mood={phase === 'fall' ? (s.after('zero') ? 'sad' : 'worried') : phase === 'note' ? 'surprised' : 'determined'}
              look={phase === 'note' ? {x: -0.8, y: -0.5} : phase === 'fall' ? {x: 0.2, y: 0.6} : {x: -0.5, y: 0.6}}
              arms={phase === 'fall' ? SHOLD : [{a: 40, len: 100, bend: 30}, {a: 60, len: 110, bend: 40}]}
              hold={phase === 'fall' ? PHONE_HOLD : phase === 'first' ? <Bill x={20} y={40} s={0.7} rot={-10} v="20" /> : undefined}
              noPack
              blinkSeed={4}
            />
            {(phase === 'first' || phase === 'write') && <SaveEnvelope x={560} y={720} s={0.5} rot={-4} label={phase === 'write' ? 'DAY 1' : ''} marks={phase === 'write' ? 1 : 0} fat={0.05} />}
            {phase === 'write' && (
              <g transform={`translate(${520 + Math.sin(f / 3) * 20} ${730 + Math.cos(f / 4) * 6}) rotate(-40)`}>
                <rect x={-8} y={-110} width={16} height={110} fill="#e8c24e" stroke="#16111a" strokeWidth={3} />
                <path d="M -8 0 L 0 18 L 8 0 Z" fill="#2a2433" />
              </g>
            )}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} grain={0.07} />
          {phase === 'shift' && <Caption text="Every payday felt like this." t={f - 20} dur={CH - 20} />}
          {phase === 'fall' && <Waterfall p={lerp(f, FA + 10, ZE - 10, 0, 1)} zero={s.after('zero') ? lerp(f, ZE, ZE + 14, 0, 1) : 0} />}
          {phase === 'fall' && !s.after('zero') && <Caption text="I always said I'd save what was left." t={f - FA - 10} dur={ZE - FA - 10} />}
          {phase === 'fall' && s.after('zero') && <Caption text="There was never anything left." t={f - ZE - 10} dur={NO - ZE - 10} />}
          {phase === 'note' && <Caption text="So one Friday, I tried it backwards." t={f - NO - 30} dur={FI - NO - 30} />}
          {phase === 'first' && <Caption text="$25. First. Before anything else." t={f - FI - 6} dur={WR - FI - 6} />}
          {phase === 'write' && <Counter label="PAYDAY 1" pop={f - WR} />}
        </>
      }
    />
  );
};

// ════════════ 2. TOO SMALL ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const RI = s.cue('rise');
  const LE = s.cue('lens');
  const ST = s.cue('start');
  const SX = 1220;
  const SS = 1.15;
  const lens = lensAt(SX, 905, SS, -1);
  const cam: Cam = s.after('start')
    ? s.after('b03')
      ? camKeys(f, [{f: s.at('b03'), cam: {x: 1150, y: 430, zoom: 1.5}}, {f: s.at('b03') + 60, cam: {x: 1150, y: 420, zoom: 1.6}}])
      : {x: 760, y: 520, zoom: 1.8}
    : s.after('lens')
      ? camKeys(f, [{f: LE, cam: {x: 900, y: 520, zoom: 1.2}}, {f: ST, cam: {x: 900, y: 500, zoom: 1.35}}])
      : camKeys(f, [{f: RI, cam: {x: 900, y: 560, zoom: 1.4}}, {f: LE, cam: {x: 960, y: 520, zoom: 1.0}, ease: Easing.out(Easing.cubic)}]);
  const lensO = s.after('lens') ? lerp(f, LE + 6, LE + 20, 0, 1) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        <>
          <BreakRoom frame={f} />
          <Shadow uid="ts-sh" frame={f} x={SX} y={905} s={SS} facing={-1} emerge={lerp(f, RI, RI + 40, 0, 1)} smile={s.after('b03') ? 0.9 : 0.7} talk={s.mouth('shadow')} aura={0.9} magnifier={1} magTilt={-20} look={{x: -0.8, y: 0.4}} arms={[{a: 30, len: 160, bend: 10}, {a: 70, len: 200, bend: 20}]} />
          {lensO > 0 && <LensView x={lens.x} y={lens.y} r={lens.r} kind="sandwich" o={lensO} id="ts-lens" />}
          <Finn uid="ts-f" frame={f} x={760} y={905} legs="sit" mood={s.after('start') && !s.after('b03') ? 'determined' : s.after('lens') ? 'hurt' : 'worried'} look={s.after('start') && !s.after('b03') ? {x: 0, y: 0} : {x: 0.8, y: -0.3}} arms={[{a: 14}, {a: 60, len: 110, bend: 40}]} hold={<g transform="translate(10 40) scale(0.32)"><SaveEnvelope x={0} y={0} label="DAY 1" marks={1} /></g>} noPack blinkSeed={4} />
          <Dark id="ts-d" o={0.5} holes={[{x: 900, y: 600, r: 620}]} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.65} />
          <SL id="b02" x={1180} y={180} size={54} />
          <SL id="b03" x={1180} y={180} size={62} />
          <Caption text="It's a start." t={f - ST - 8} dur={s.at('b03') - ST - 8} size={64} />
        </>
      }
    />
  );
};

// ════════════ 3. THE PAYDAYS ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const P2 = s.cue('p2');
  const P3 = s.cue('p3');
  const P4 = s.cue('p4');
  const P7 = s.cue('p7');
  const P8 = s.cue('p8');
  const MK = s.cue('marks');
  const phase = s.after('marks') ? 'marks' : s.after('p8') ? 'p8' : s.after('p7') ? 'p7' : s.after('p4') ? 'p4' : s.after('p3') ? 'p3' : 'p2';
  const treat: Record<string, Treat> = {p2: 'pizza', p3: 'game', p4: 'movie'};
  const st = {p2: P2, p3: P3, p4: P4, p7: P7, p8: P8, marks: MK}[phase];
  const marks = phase === 'marks' ? Math.floor(lerp(f, MK + 6, MK + 80, 8, 13)) : {p2: 2, p3: 3, p4: 4, p7: 6, p8: 8}[phase];
  const label = phase === 'marks' ? `PAYDAY ${marks}` : `PAYDAY ${phase.slice(1)}`;
  const SX = 1260;
  const SS = 1.0;
  const lens = lensAt(SX, 905, SS, -1);
  const side = phase === 'p3' ? 1 : -1;
  let cam: Cam;
  if (phase === 'marks') cam = camKeys(f, [{f: MK, cam: {x: 960, y: 560, zoom: 2.4}}, {f: MK + 100, cam: {x: 960, y: 560, zoom: 2.7}}]);
  else if (phase === 'p7') cam = camKeys(f, [{f: P7, cam: {x: 900, y: 520, zoom: 1.3}}, {f: P8, cam: {x: 900, y: 500, zoom: 1.45}}]);
  else cam = camKeys(f, [{f: st, cam: {x: 960 + side * 40, y: 540, zoom: 1.15}}, {f: st + 80, cam: {x: 960 + side * 60, y: 520, zoom: 1.28}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'marks' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1400} fill="#8a6a4a" />
            {Array.from({length: 12}).map((_, i) => <path key={i} d={`M -400 ${i * 90} L 2320 ${i * 90 + 20}`} stroke="#7a5a3a" strokeWidth={6} />)}
            <SaveEnvelope x={960} y={560} s={1.1} rot={-3} marks={marks} fat={0.2 + marks * 0.02} />
            <g transform={`translate(${1050 + (marks % 5) * 6} ${520}) rotate(-40)`}>
              <rect x={-8} y={-160} width={16} height={160} fill="#e8c24e" stroke="#16111a" strokeWidth={3} />
            </g>
          </>
        ) : phase === 'p7' ? (
          <>
            <Kitchen frame={f} night />
            <SaveEnvelope x={1060} y={590} s={0.4} rot={6} marks={6} fat={0.1} />
            <g transform="translate(700 600)">
              <rect x={-160} y={-20} width={320} height={20} fill="#c8955a" stroke="#16111a" strokeWidth={4} />
              <g transform="scale(0.6) translate(0 -80)">
                <TreatArt kind="pizza" />
              </g>
            </g>
            <Finn uid="p7-f" frame={f} x={880} y={905} mood="blank" look={{x: 0.8, y: 0.6}} arms={[{a: 14}, {a: 120, len: 100, bend: 60}]} hold={<g transform="scale(0.3) rotate(160)"><TreatArt kind="pizza" /></g>} drain={0.2} blinkSeed={4} />
          </>
        ) : (
          <>
            <Kitchen frame={f} night={phase !== 'p8'} sunset={phase === 'p8'} />
            <SaveEnvelope x={860} y={590} s={0.42} rot={-4} marks={marks} fat={0.05 + marks * 0.02} />
            <Finn uid="pd-f" frame={f} x={620} y={905} mood={phase === 'p8' ? 'determined' : phase === 'p4' ? 'tired' : 'smile'} look={{x: 0.8, y: 0.5}} arms={[{a: 14}, {a: 100, len: 120, bend: 20}]} hold={<Bill x={30} y={30} s={0.6} v="20" />} blinkSeed={4} />
            {phase !== 'p8' && (
              <>
                <Shadow uid="pd-sh" frame={f} x={SX} y={905} s={SS} facing={-1} smile={0.8} talk={s.mouth('shadow')} aura={0.8} magnifier={1} look={{x: -0.8, y: 0.3}} arms={[{a: 30, len: 150, bend: 10}, {a: 70, len: 190, bend: 20}]} />
                <LensView x={lens.x} y={lens.y} r={lens.r} kind={treat[phase] ?? 'pizza'} o={lerp(f, st + 4, st + 16, 0, 1)} id={`pd-l-${phase}`} />
              </>
            )}
            <Dark id="pd-d" o={phase === 'p8' ? 0 : 0.35} holes={[{x: 900, y: 600, r: 640}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} grain={0.07} />
          <Counter label={label} pop={f - st} />
          {phase === 'p4' && <SL id="b04" x={960} y={200} size={56} />}
          {phase === 'p7' && <Caption text="Payday 7. I skipped it." t={f - P7 - 10} dur={P8 - P7 - 10} />}
          {phase === 'p8' && <Caption text="Payday 8. I put in two." t={f - P8 - 10} dur={MK - P8 - 10} />}
        </>
      }
    />
  );
};
