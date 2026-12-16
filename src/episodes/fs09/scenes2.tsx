// FINN STICKS #9 "GURU." – scenes 5–8 (the rented car, now you be me, climbing out, free).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, OUT, Shadow} from '../../finnsticks/characters';
import {Black, Dark, FilmLook, Phone, Street} from '../../finnsticks/kit';
import {SL} from '../fs07/scenes';
import {Caption, Counter, DayCard, LinesCard, Shatter, TitleCard, clamp} from '../fs07/kit';
import {Bakery, BakeryFront, BakeTable, CoinFall, ContactsScreen, DeskRoom, EmailScreen, KindComments, MarketStall, ModuleScreen, OfferScreen, PlanScreen, RecordScreen, RentalLot, Rosa, StoreCounter} from './kit';
import {PH, PhoneShot} from './scenes';

const PHONE_HOLD = <Phone x={0} y={-10} s={0.8} back glow={1.2} />;

// ════════════ 5. THE RENTED CAR ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const LO = s.cue('lot');
  const RL = s.cue('reload');
  const CA = s.cue('card');
  const QU = s.cue('quote');
  const r1 = s.beat('rl1').start;
  const r2 = s.beat('rl2').start;
  const phase = s.after('quote') ? 'quote' : s.after('card') ? 'card' : s.after('reload') ? 'reload' : s.after('lot') ? 'lot' : 'walk';
  const last = f >= r2 ? r2 : f >= r1 ? r1 : RL;
  const secs = 899 - (f - last) / 30;
  let cam: Cam;
  if (phase === 'reload') cam = PH;
  else if (phase === 'lot') cam = camKeys(f, [{f: LO, cam: {x: 760, y: 540, zoom: 1.0}}, {f: LO + 50, cam: {x: 980, y: 560, zoom: 1.2}, ease: Easing.inOut(Easing.cubic)}, {f: RL, cam: {x: 1120, y: 600, zoom: 1.5}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 760, y: 540, zoom: 1.1}}, {f: LO, cam: {x: 860, y: 540, zoom: 1.1}}]);
  const wx = interpolate(f, [0, LO], [200, 560], clamp);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'reload' ? (
          <PhoneShot f={f} glow="#ff6a5a">
            <OfferScreen frame={f} secs={secs} flash={f - last < 6 ? 1 : 0} />
            {f - last < 8 && <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#fff" opacity={0.5 * (1 - (f - last) / 8)} />}
          </PhoneShot>
        ) : phase === 'walk' ? (
          <Street frame={f} warm={0.3} />
        ) : (
          <RentalLot frame={f} />
        )
      }
      front={
        phase === 'walk' ? (
          <Finn uid="wk-f" frame={f} x={wx} y={905} mood="tired" walking walkPhase={f / 5} look={{x: 0.6, y: 0.3}} arms={[{a: 14}, {a: 14}]} noPack blinkSeed={3} />
        ) : phase === 'lot' ? (
          <Finn uid="lt-f" frame={f} x={560} y={905} mood={f - LO > 40 ? 'blank' : 'surprised'} look={{x: 0.9, y: 0}} arms={[{a: 14}, {a: 14}]} noPack blinkSeed={3} />
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.55} />
          <Caption text="Then, on my way to work…" t={f - 10} dur={LO - 10} />
          <Caption text="The same car. $89 an hour." t={f - LO - 50} dur={RL - LO - 50} />
          <Caption text="I went home and refreshed his page." t={f - RL - 4} dur={r1 - RL} />
          <Caption text="14:59. Again." t={f - r1 - 4} dur={r2 - r1} />
          <Caption text="14:59. Always." t={f - r2 - 4} dur={CA - r2 - 4} />
          {phase === 'card' && (
            <LinesCard
              t={f - CA}
              dur={QU - CA}
              size={70}
              lines={[
                {text: 'His car was rented.', at: 6},
                {text: 'His timer was fake.', at: 50},
                {text: 'His only business was selling me the dream.', at: 100, red: true},
              ]}
            />
          )}
          {phase === 'quote' && (
            <LinesCard
              t={f - QU}
              dur={s.beat('quote').end - QU}
              size={84}
              lines={[
                {text: 'If it really worked…', at: 6},
                {text: "he wouldn't need to sell it.", at: 44},
              ]}
            />
          )}
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};

/** Gold chain looping around Finn (world). draw 0..1 */
const ChainWrap: React.FC<{x: number; draw: number; frame: number}> = ({x, draw, frame}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = Math.max(0, Math.min(1, draw * 3 - i));
      if (k <= 0) return null;
      const y = 640 - i * 90;
      return <ellipse key={i} cx={x} cy={y + Math.sin(frame / 6 + i) * 4} rx={160} ry={34} fill="none" stroke="#f2c14e" strokeWidth={14} strokeDasharray="18 8" pathLength={1000} strokeDashoffset={(1 - k) * 1000} opacity={0.95} />;
    })}
  </g>
);

// ════════════ 6. NOW YOU BE ME ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const CH = s.cue('chain');
  const CO = s.cue('contacts');
  const NO = s.cue('no');
  const DL = s.cue('delete');
  const phase = s.after('delete') ? 'delete' : s.after('no') ? 'no' : s.after('contacts') ? 'contacts' : s.after('chain') ? 'chain' : 'affil';
  let cam: Cam;
  if (phase === 'affil' || phase === 'contacts') cam = PH;
  else if (phase === 'chain') cam = camKeys(f, [{f: CH, cam: {x: 1000, y: 520, zoom: 1.0}}, {f: CO, cam: {x: 1000, y: 470, zoom: 1.15}}]);
  else if (phase === 'no') cam = camKeys(f, [{f: NO, cam: {x: 900, y: 500, zoom: 1.6}}, {f: DL, cam: {x: 900, y: 470, zoom: 2.2}, ease: Easing.out(Easing.cubic)}]);
  else cam = f < DL + 20 ? PH : shake({x: 1000, y: 520, zoom: 1.0}, f, DL + 20, 20, 12);
  const showRoom = phase === 'chain' || phase === 'no' || (phase === 'delete' && f >= DL + 20);
  const crack = phase === 'delete' ? interpolate(f, [DL + 22, DL + 40], [0, 1], clamp) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'affil' ? (
          <PhoneShot f={f} glow="#ffcf4a">
            <EmailScreen from="Kade Maxx" subject={'BECOME AN\nAFFILIATE 💰'} gold lines={['Earn 40% on every friend', 'who joins the Accelerator.', '', 'Your family. Your friends.', 'Everyone you know.']} button="SHARE MY LINK" />
          </PhoneShot>
        ) : phase === 'contacts' || (phase === 'delete' && f < DL + 20) ? (
          <PhoneShot f={f} glow="#ffcf4a" typing={phase === 'contacts'}>
            <ContactsScreen hover={phase === 'contacts' ? Math.abs(Math.sin((f - CO) / 8)) : 0} del={phase === 'delete' ? 1 : 0} />
          </PhoneShot>
        ) : (
          <DeskRoom frame={f} boxes={1} />
        )
      }
      front={
        showRoom ? (
          <>
            <Shadow uid="ch-sh" frame={f} x={1260} y={905} s={phase === 'delete' ? 1.5 : 1.55} facing={-1} guru={1} emerge={phase === 'chain' ? interpolate(f, [CH, CH + 20], [0, 1], clamp) : phase === 'delete' ? 1 - crack * 0.3 : 0.8} smile={phase === 'delete' ? 0 : 0.8} eyes={phase === 'delete' ? 'wide' : 'narrow'} talk={s.mouth('shadow')} aura={1.1} lean={phase === 'delete' ? 8 * crack : -6} look={{x: -0.8, y: 0.4}} arms={[{a: 40, len: 160, bend: 10}, {a: 70, len: 300, bend: 30}]} />
            {crack > 0 && (
              <g transform="translate(1260 905) scale(-1.5 1.5)">
                <path d="M -20 -560 L 10 -460 L -30 -400 L 20 -300 L -10 -200" stroke="#ff2b2b" strokeWidth={8} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />
                <path d="M 10 -460 L 70 -420 M -30 -400 L -90 -360" stroke="#ff2b2b" strokeWidth={6} fill="none" opacity={crack} />
              </g>
            )}
            <Finn uid="ch-f" frame={f} x={900} y={905} mood={phase === 'no' || phase === 'delete' ? 'gritted' : 'scared'} sweat={phase === 'chain' ? 0.8 : 0} look={phase === 'no' ? {x: 0, y: 0} : {x: 0.6, y: 0.1}} arms={[{a: 14}, {a: -140, len: 66}]} hold={PHONE_HOLD} noPack blinkSeed={4} />
            {phase !== 'delete' && <ChainWrap x={900} draw={phase === 'chain' ? interpolate(f, [CH + 10, CO], [0, 1], clamp) : 1} frame={f} />}
            {phase === 'delete' &&
              [0, 1, 2].map((i) => {
                const t = f - DL - 20;
                return <ellipse key={i} cx={900 + (i - 1) * 60 * Math.min(1, t / 10)} cy={640 - i * 90 + t * t * 0.4} rx={160} ry={34} fill="none" stroke="#f2c14e" strokeWidth={14} strokeDasharray="18 8" opacity={interpolate(t, [10, 30], [1, 0], clamp)} />;
              })}
            <Dark id="ch-d" o={0.5} holes={[{x: 1050, y: 560, r: 640}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.65} tint="rgba(60,20,30,0.12)" />
          <Caption text="Then he offered me a job." t={f - 12} dur={CH - 12} />
          {phase === 'chain' && <SL id="b07" x={1300} y={170} size={64} />}
          <Caption text="Rosa. Mum. Everyone I know." t={f - CO - 6} dur={NO - CO - 6} />
          <Caption text="No." t={f - NO - 10} dur={DL - NO - 6} size={90} />
        </>
      }
    />
  );
};

// ════════════ 7. CLIMBING OUT ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const PL = s.cue('plan');
  const LA = s.cue('last');
  const CL = s.cue('close');
  const D30 = s.cue('d30');
  const D90 = s.cue('d90');
  const D180 = s.cue('d180');
  const phase = s.after('d180') ? 'd180' : s.after('d90') ? 'd90' : s.after('d30') ? 'd30' : s.after('close') ? 'close' : s.after('last') ? 'last' : s.after('plan') ? 'plan' : 'd1';
  let cam: Cam;
  if (phase === 'plan') cam = PH;
  else if (phase === 'last' || phase === 'close') cam = camKeys(f, [{f: LA, cam: {x: 700, y: 560, zoom: 1.35}}, {f: CL, cam: {x: 680, y: 540, zoom: 1.5}}, {f: D30, cam: {x: 720, y: 540, zoom: 1.25}}]);
  else if (phase === 'd30') cam = camKeys(f, [{f: D30, cam: {x: 960, y: 520, zoom: 1.0}}, {f: D90, cam: {x: 960, y: 560, zoom: 1.15}}]);
  else if (phase === 'd90') cam = camKeys(f, [{f: D90, cam: {x: 960, y: 520, zoom: 1.05}}, {f: D180, cam: {x: 960, y: 540, zoom: 1.2}}]);
  else cam = camKeys(f, [{f: D180, cam: {x: 960, y: 560, zoom: 1.2}}, {f: s.beat('d180').end, cam: {x: 960, y: 600, zoom: 1.45}}]);
  const lidClosed = phase === 'close' && f > CL + 4;
  const day = phase === 'd180' ? 'DAY 180' : phase === 'd90' ? 'DAY 90' : phase === 'd30' ? 'DAY 30' : 'DAY 1';
  const popAt = phase === 'd180' ? D180 : phase === 'd90' ? D90 : phase === 'd30' ? D30 : PL;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'plan' ? (
          <PhoneShot f={f} glow="#ffe8a0" dim={0.6} bg={<DeskRoom frame={f} night={false} boxes={1} />}>
            <PlanScreen n={interpolate(f, [PL + 10, LA - 10], [0, 5], clamp)} />
          </PhoneShot>
        ) : phase === 'last' || phase === 'close' ? (
          <DeskRoom frame={f} night={false} boxes={0.6} screen={lidClosed ? undefined : <ModuleScreen n={4} title="SCALE TO SIX FIGURES" frame={f} />} />
        ) : phase === 'd30' ? (
          <MarketStall frame={f} sold={interpolate(f, [D30 + 20, D90 - 10], [0, 1], clamp)} />
        ) : (
          <Bakery frame={f} clock={phase === 'd90' ? '6:00' : '2:15'} dawn={phase === 'd90' ? 0.4 : 1} />
        )
      }
      front={
        phase === 'last' || phase === 'close' ? (
          <>
            {lidClosed && <rect x={460} y={660} width={340} height={22} rx={6} fill="#3a3a44" stroke={OUT} strokeWidth={5} />}
            {phase === 'last' && <Shadow uid="l-sh" frame={f} x={440} y={680} s={0.42} guru={1} eyes="sad" smile={0} talk={s.mouth('shadow')} aura={0.6} look={{x: -0.4, y: 0}} arms={[{a: 110, len: 140, bend: 20}, {a: 120, len: 140, bend: 20}]} />}
            {phase === 'close' && <Shatter x={440} y={680} t={f - CL - 4} s={0.42} />}
            {phase === 'close' && <CoinFall x={440} y={560} t={f - CL - 4} n={26} />}
            <Finn uid="cl-f" frame={f} x={960} y={905} legs="sit" facing={-1} mood={phase === 'close' ? 'determined' : 'blank'} look={phase === 'close' ? {x: 0.8, y: 0.2} : {x: 0.7, y: 0.4}} arms={phase === 'close' ? [{a: 14}, {a: 70, len: 120, bend: 10}] : [{a: 60, len: 100, bend: 30}, {a: 60, len: 100, bend: 30}]} noPack blinkSeed={4} />
          </>
        ) : phase === 'd30' ? (
          <>
            <Finn uid="m-f" frame={f} x={1080} y={905} mood="smile" look={{x: -0.6, y: 0}} arms={[{a: 14}, {a: 60 + Math.sin(f / 6) * 10, len: 100, bend: 10}]} noPack blinkSeed={2} />
            <g transform="translate(960 0)">
              <rect x={-480} y={700} width={960} height={36} fill="#8a6a4a" stroke={OUT} strokeWidth={6} />
              <rect x={-460} y={736} width={920} height={170} fill="#6a4f38" stroke={OUT} strokeWidth={6} />
            </g>
          </>
        ) : phase === 'd90' || phase === 'd180' ? (
          <>
            <Rosa frame={f} x={1240} y={905} facing={-1} mood={phase === 'd180' ? 'laugh' : 'smile'} look={{x: -0.7, y: 0.4}} arms={[{a: 14}, {a: 60, len: 110, bend: 20}]} blinkSeed={7} />
            <Finn uid="bk-f" frame={f} x={780} y={905} mood={phase === 'd180' ? 'happy' : 'determined'} toque apron="#f4ecd8" look={{x: 0.2, y: 0.7}} arms={phase === 'd90' ? [{a: 50 + Math.sin(f / 5) * 12, len: 120, bend: 30}, {a: 50 - Math.sin(f / 5) * 12, len: 120, bend: 30}] : [{a: 14}, {a: 70, len: 120, bend: 20}]} noPack blinkSeed={2} />
            <BakeTable x={960} frame={f} dough={phase === 'd90' ? 1 : 0} cake={phase === 'd180' ? 1 : 0} />
            {phase === 'd180' && (
              <g transform="translate(1260 850) rotate(-3) scale(0.85)">
                <rect x={-150} y={-60} width={300} height={120} fill="#fff6a8" stroke={OUT} strokeWidth={5} />
                <text x={0} y={-12} textAnchor="middle" fontFamily="Comic Neue, cursive" fontWeight={700} fontSize={30} fill="#2a2433">LOAN LEFT</text>
                <text x={0} y={36} textAnchor="middle" fontFamily="Comic Neue, cursive" fontWeight={700} fontSize={36} fill="#1f8a48">$4,997 → $2,100</text>
              </g>
            )}
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.45} tint={phase === 'd90' ? 'rgba(255,180,100,0.1)' : undefined} tintMode="screen" />
          {phase === 'd1' && <DayCard t={f} dur={s.beat('d1card').end} />}
          {phase !== 'd1' && <Counter label={day} pop={f - popAt} />}
          {phase === 'last' && <SL id="b08" x={600} y={250} size={56} />}
          <Caption text="I called the lender. I asked for a plan." t={f - PL - 10} dur={LA - PL - 10} />
          <Caption text="Sold every lamp. $5 each." t={f - D30 - 20} dur={D90 - D30 - 20} />
          <Caption text="I asked Rosa to teach me. Slowly." t={f - D90 - 14} dur={D180 - D90 - 14} />
          <Caption text="My first real order. $40." t={f - D180 - 14} dur={s.beat('d180').end - D180 - 14} />
          {phase === 'd180' && <StoreCounter sales={40} spent={0} pop={f - D180 - 30} which="sales" top={120} />}
        </>
      }
    />
  );
};

// ════════════ 8. FREE ════════════
export const S9: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const CM = s.cue('comments');
  const WI = s.cue('window');
  const LI = s.cue('line');
  const T = s.cue('title');
  const phase = s.after('title') ? 'title' : s.after('line') ? 'line' : s.after('window') ? 'window' : s.after('comments') ? 'comments' : 'record';
  const cam: Cam = phase === 'window' ? camKeys(f, [{f: WI, cam: {x: 1060, y: 500, zoom: 1.05}}, {f: LI, cam: {x: 900, y: 480, zoom: 1.3}}]) : PH;
  const bakeryBg = <Bakery frame={f} clock="7:30" dawn={1} />;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'record' ? (
          <PhoneShot f={f} glow="#ffe8a0" dim={0.55} bg={bakeryBg}>
            <RecordScreen frame={f} t={f} />
          </PhoneShot>
        ) : phase === 'comments' ? (
          <PhoneShot f={f} glow="#ffe8a0" dim={0.55} bg={bakeryBg}>
            <KindComments n={interpolate(f, [CM + 6, WI - 10], [1, 5.99], clamp)} />
          </PhoneShot>
        ) : (
          <BakeryFront
            frame={f}
            refl={
              <g opacity={0.35}>
                <Finn uid="rf2" frame={f} x={820} y={905} facing={-1} mood="smile" look={{x: -0.2, y: -0.1}} arms={[{a: 14}, {a: 14}]} noPack blinkSeed={9} />
              </g>
            }
          />
        )
      }
      front={phase === 'window' ? <Finn uid="w-f" frame={f} x={1640} y={985} s={1.15} facing={-1} mood="smile" look={{x: -0.9, y: -0.1}} arms={[{a: 14}, {a: 14}]} noPack blinkSeed={2} /> : null}
      overlay={
        <>
          <FilmLook frame={f} vignette={0.4} tint="rgba(255,190,110,0.1)" tintMode="screen" />
          <Caption text="So I made a video too." t={f - 14} dur={CM - 14} />
          <Caption text="Free. No timer." t={f - CM - 10} dur={WI - CM - 10} />
          <Caption text="Same face in the glass. Just me now." t={f - WI - 20} dur={LI - WI - 20} />
          {phase === 'line' && (
            <LinesCard
              t={f - LI}
              dur={T - LI}
              size={88}
              lines={[
                {text: 'Nobody sells the shortcut.', at: 6},
                {text: 'They sell the ticket.', at: 50, red: true},
              ]}
            />
          )}
          {phase === 'title' && <TitleCard t={f - T} dur={s.beat('title').end - T} word="GURU." cta="Have YOU ever bought a 'get rich' course?" />}
        </>
      }
    />
  );
};

