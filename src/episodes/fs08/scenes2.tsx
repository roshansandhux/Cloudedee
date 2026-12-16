// FINN STICKS #8 "BET." – scenes 5–8 (nobody posts their losses, getting out, one more, just the game).
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, hop, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Black, Dark, FilmLook, Glow, Phone} from '../../finnsticks/kit';
import {BookPerson} from '../fs04/kit';
import {INSERT} from '../fs04/scenesA';
import {SUB_FONT} from '../../lib/theme';
import {SL} from '../fs07/scenes';
import {Caption, Counter, DayCard, Jar, Kitchen, LinesCard, NightRoom, Shatter, TitleCard, clamp} from '../fs07/kit';
import {Arena, CallScreen2, ChipFall, CoffeeTable, Hallway, HistoryScreen, Jay, LivingRoom, Notif, QuitScreen, RentEnvelope, TV, shotPos} from './kit';
import {PhoneShot, ballAt} from './scenes';

const PH: Cam = {x: INSERT, y: 560, zoom: 1.0};
const tvCam = (zoom = 4.05, ax = 960, ay = 540): Cam => ({x: TV.x - TV.w / 2 + ax * (TV.w / 1920), y: TV.y - TV.h / 2 + ay * (TV.w / 1920), zoom});

const LockScreen: React.FC<{time: string; children?: React.ReactNode}> = ({time, children}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#1a2240" />
    <text x={0} y={-170} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={300} fontSize={150} fill="#f2f4fa">{time}</text>
    {children}
  </g>
);

// ════════════ 5. NOBODY POSTS THEIR LOSSES ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const CA = s.cue('call');
  const J = s.cue('jay');
  const HI = s.cue('hist');
  const Q = s.cue('quote');
  const C = s.cue('card');
  const M = s.cue('maths');
  const phase = s.after('maths') ? 'maths' : s.after('card') ? 'card' : s.after('quote') ? 'quote' : s.after('hist') ? 'hist' : s.after('jay') ? 'jay' : 'call';
  let cam: Cam = PH;
  if (phase === 'jay') cam = camKeys(f, [{f: J, cam: {x: 1100, y: 560, zoom: 1.2}}, {f: HI, cam: {x: 1120, y: 540, zoom: 1.45}}]);
  if (phase === 'quote') cam = camKeys(f, [{f: Q, cam: {x: 1120, y: 520, zoom: 1.8}}, {f: C, cam: {x: 1120, y: 510, zoom: 2.0}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'call' ? (
          <PhoneShot f={f} glow="#7fb0ff">
            <CallScreen2 name="Jay" sub="4:07 AM · calling…" color="#8fd19e" frame={f} band />
          </PhoneShot>
        ) : phase === 'hist' ? (
          <PhoneShot f={f} glow="#ff6a5a">
            <HistoryScreen reveal={interpolate(f, [HI + 4, Q - 10], [0, 1], clamp)} />
          </PhoneShot>
        ) : (
          <NightRoom frame={f} />
        )
      }
      front={
        phase === 'jay' || phase === 'quote' ? (
          <>
            <Jay frame={f} x={1120} y={905} legs="sit" mood="crying" tears={interpolate(f, [J, J + 40], [0.3, 0.8], clamp)} look={{x: 0, y: 0.5}} arms={[{a: 14}, {a: -160, len: 60}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.9} />} blinkSeed={5} squash={1 + Math.sin(f / 3) * 0.008} />
            <Dark id="j-d" o={0.5} holes={[{x: 1120, y: 600, r: 380}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.75} tint="rgba(40,60,120,0.18)" />
          <Caption text="I called Jay. He was crying too." t={f - J - 8} dur={HI - J - 8} />
          <Caption text="“I only ever posted the wins.”" t={f - Q - 6} dur={C - Q - 6} />
          {s.after('card') && !s.after('maths') && (
            <LinesCard
              t={f - C}
              dur={M - C}
              lines={[
                {text: 'Every screenshot was a win.', at: 8},
                {text: 'Every loss was a secret.', at: 62},
                {text: 'The app never loses.', at: 122, red: true},
              ]}
            />
          )}
          {s.after('maths') && (
            <>
              <LinesCard
                t={f - M}
                dur={s.beat('maths').end - M}
                size={62}
                lines={[
                  {text: 'At normal odds you risk $110 to win $100.', at: 6},
                  {text: 'To break even, you must win 52.4% of your bets.', at: 60},
                  {text: 'Over time, the house always wins.', at: 124, red: true},
                ]}
              />
              <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 90}}>
                <div style={{fontFamily: SUB_FONT, fontSize: 24, color: '#8a8590', letterSpacing: 2, opacity: interpolate(f - M, [20, 34], [0, 1], clamp)}}>illustrative · standard −110 odds · $110 ÷ $210 = 52.4%</div>
              </AbsoluteFill>
            </>
          )}
        </>
      }
    />
  );
};

// ════════════ 6. GETTING OUT ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const D1 = s.cue('d1');
  const A = s.cue('apps');
  const HE = s.cue('help');
  const D7 = s.cue('d7');
  const SW = s.cue('swipe');
  const D30 = s.cue('d30');
  const D90 = s.cue('d90');
  const appsRoom = s.after('apps') && f < A + 50;
  const phase = s.after('d90') ? 'd90' : s.after('d30') ? 'd30' : s.after('d7') ? 'd7' : s.after('help') ? 'help' : s.after('apps') ? (appsRoom ? 'room' : 'quit') : 'card';
  const label = s.after('d90') ? 'DAY 90' : s.after('d30') ? 'DAY 30' : s.after('d7') ? 'DAY 7' : 'DAY 1';
  const labelPop = f - (s.after('d90') ? D90 : s.after('d30') ? D30 : s.after('d7') ? D7 : A);
  let cam: Cam = PH;
  if (phase === 'room') cam = camKeys(f, [{f: A, cam: {x: 1100, y: 580, zoom: 1.3}}, {f: A + 50, cam: {x: 1100, y: 570, zoom: 1.45}}]);
  if (phase === 'd30') cam = camKeys(f, [{f: D30, cam: {x: 960, y: 560, zoom: 1.1}}, {f: D90, cam: {x: 960, y: 560, zoom: 1.3}}]);
  if (phase === 'd90') cam = camKeys(f, [{f: D90, cam: {x: 960, y: 540, zoom: 1.15}}, {f: s.beat('d90').end, cam: {x: 990, y: 530, zoom: 1.35}}]);
  const open = phase === 'd30' ? interpolate(f, [D30 + 8, D30 + 24], [0, 1], clamp) : 0;
  const give = phase === 'd30' ? interpolate(f, [D30 + 40, D30 + 60], [0, 1], clamp) : 0;
  const notifDx = s.after('swipe') ? interpolate(f, [SW, SW + 10], [0, 620], {...clamp, easing: Easing.in(Easing.quad)}) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'room' ? (
          <LivingRoom frame={f} night={false} off />
        ) : phase === 'quit' ? (
          <PhoneShot f={f} room="day" glow="#cfe0ff" typing>
            <QuitScreen del={f > A + 70 ? 1 : 0} ex={interpolate(f, [A + 86, A + 94], [0, 1], clamp)} />
          </PhoneShot>
        ) : phase === 'help' ? (
          <PhoneShot f={f} room="day" glow="#9fe0c0">
            <CallScreen2 name="Helpline" sub={`connected · 00:${String(12 + Math.floor((f - HE) / 30)).padStart(2, '0')}`} color="#2a9d55" frame={f} />
          </PhoneShot>
        ) : phase === 'd7' ? (
          <PhoneShot f={f} room="day" glow="#ffcf4a">
            <LockScreen time="7:15">
              <Notif y={-60} title="LUCKYLINE · now" text="WE MISS YOU! $25 FREE BET" gold dx={notifDx} o={interpolate(f, [D7, D7 + 8], [0, 1], clamp) * (1 - notifDx / 620)} />
              {!s.after('swipe') && <Shadow uid="d7-sh" frame={f} x={150} y={420} s={0.3} eyesOnly emerge={interpolate(f, [D7 + 20, D7 + 34], [0, 0.8], clamp)} />}
            </LockScreen>
          </PhoneShot>
        ) : phase === 'd30' ? (
          <Hallway frame={f} open={open} />
        ) : phase === 'd90' ? (
          <Kitchen frame={f} />
        ) : (
          <LivingRoom frame={f} night={false} off />
        )
      }
      front={
        phase === 'room' ? (
          <>
            <Finn uid="r-f" frame={f} x={960} y={905} legs="sit" mood="determined" look={{x: 0.1, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.6} />} blinkSeed={2} />
            <Jay frame={f} x={1250} y={905} legs="sit" mood="hopeful" look={{x: 0.1, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.6} />} blinkSeed={6} />
            <CoffeeTable x={1100} snacks={false} />
          </>
        ) : phase === 'd30' ? (
          <>
            {open > 0.3 && <BookPerson x={960} y={905} s={1.0} color="#8a8f9c" frame={f} facing={1} glasses mood={give > 0.5 ? 'neutral' : 'cold'} arm={give > 0.5 ? 70 : 10} />}
            <Finn uid="d30-f" frame={f} x={1380} y={905} facing={-1} mood={give > 0.5 ? 'hopeful' : 'worried'} look={{x: 1, y: 0}} arms={[{a: 12}, {a: interpolate(give, [0, 1], [40, 95]), len: interpolate(give, [0, 1], [70, 120])}]} hold={<RentEnvelope x={0} y={0} s={0.45} rot={-8} />} blinkSeed={2} />
          </>
        ) : phase === 'd90' ? (
          <>
            <Jar x={1080} y={622} s={0.95} level={interpolate(f, [D90, D90 + 50], [0.18, 0.29], clamp)} label="SAVINGS" amount="$1,150" />
            <Finn uid="d90-f" frame={f} x={760} y={905} mood="smile" blush={0.3} look={{x: 1, y: 0.2}} arms={[{a: 12}, {a: 70, len: 110, bend: 8}]} blinkSeed={2} />
            <Glow x={1080} y={520} r={260} color="#bff0c0" o={0.25} id="d90-g" />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.45} tint="rgba(255,200,130,0.08)" tintMode="screen" />
          {s.after('apps') && <Counter label={label} pop={labelPop} />}
          <Caption text="We deleted the apps. Turned on self-exclusion." t={f - A - 6} dur={HE - A - 6} />
          <Caption text="We called a helpline. Together." t={f - HE - 6} dur={D7 - HE - 6} />
          {phase === 'd7' && <SL id="b07" x={1520} y={600} />}
          <Caption text="Rent was late. But it was paid." t={f - D30 - 30} dur={D90 - D30 - 30} />
          <Caption text="Slowly, the jar came back." t={f - D90 - 8} dur={s.beat('d90').end - D90 - 8} />
          {!s.after('apps') && <DayCard t={f - D1} dur={A - D1} />}
        </>
      }
    />
  );
};

// ════════════ 7. ONE MORE ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const BZ = s.cue('buzz');
  const G = s.cue('grow');
  const LK = s.cue('look');
  const NO = s.cue('no');
  const SM = s.cue('smash');
  const phase = s.after('buzz') && !s.after('grow') ? 'buzz' : 'room';
  const grow = s.after('grow') ? interpolate(f, [G, G + 36], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const gone = s.after('smash');
  const off = s.after('no') ? 1 : 0;
  let cam: Cam;
  if (phase === 'buzz') cam = PH;
  else if (gone) cam = camKeys(f, [{f: SM, cam: {x: 1060, y: 560, zoom: 1.15}}, {f: s.beat('smash').end, cam: {x: 1060, y: 560, zoom: 1.0}}]);
  else if (s.after('no')) cam = camKeys(f, [{f: NO, cam: {x: 960, y: 560, zoom: 1.55}}, {f: SM, cam: {x: 960, y: 550, zoom: 1.75}}]);
  else if (s.after('look')) cam = camKeys(f, [{f: LK, cam: {x: 1280, y: 600, zoom: 1.5}}, {f: NO, cam: {x: 1300, y: 600, zoom: 1.6}}]);
  else if (s.after('grow')) cam = camKeys(f, [{f: G, cam: {x: 1060, y: 560, zoom: 1.15}}, {f: G + 36, cam: {x: 1060, y: 420, zoom: 0.95}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 1000, y: 540, zoom: 1.0}}, {f: BZ, cam: {x: 960, y: 560, zoom: 1.3}}]);
  const dark = gone ? interpolate(f, [SM, SM + 20], [0.5, 0], clamp) : grow * 0.5;
  const friendsTalk = Math.max(0, Math.sin(f / 3)) * 0.6;
  return (
    <Stage
      theme="horror"
      cam={drift(s.after('grow') && !gone ? shake(cam, f, G, 30, 8) : cam, f, 0.3)}
      set={
        phase === 'buzz' ? (
          <PhoneShot f={f} glow="#ffcf4a">
            <LockScreen time="9:58">
              <Notif y={-60} title="LUCKYLINE · now" text="$100 FREE BET – JUST FOR YOU, FINN" gold o={interpolate(f, [BZ, BZ + 8], [0, 1], clamp)} />
            </LockScreen>
          </PhoneShot>
        ) : (
          <LivingRoom frame={f} screen={<Arena frame={f} ball={shotPos(0.08)} clock="2:31" score="81 · 84" cheer={0.4} />} />
        )
      }
      front={
        phase === 'room' ? (
          <>
            {!gone && grow > 0 && <Shadow uid="g-sh" frame={f} x={720} y={905} s={1 + grow * 1.15} facing={1} referee={1} blow={s.after('look') ? 0 : 1} emerge={grow} smile={s.after('no') ? 0.2 : 0.9} eyes={s.after('no') ? 'wide' : 'narrow'} talk={s.mouth('shadow')} aura={1.3} look={{x: 0.2, y: 0.6}} arms={[{a: 70, len: 260, bend: 30}, {a: 90, len: 280, bend: -30}]} />}
            {gone && <Shatter x={960} y={905} t={f - SM} s={2.2} />}
            {gone && <ChipFall x={960} y={420} t={f - SM} />}
            <BookPerson x={1480} y={905} s={0.95} color="#e8873a" frame={f} facing={-1} sitting mood="happy" talk={friendsTalk} arm={60} />
            <BookPerson x={1720} y={905} s={1.0} color="#7a6ad8" frame={f} facing={-1} mood="happy" arm={120} />
            <Jay frame={f} x={1230} y={905} legs="sit" facing={-1} mood="laugh" squash={1 + Math.abs(Math.sin(f / 4)) * 0.03} look={{x: 0.6, y: 0}} arms={[{a: 14}, {a: 60 + Math.sin(f / 6) * 20, len: 80, bend: 10}]} blinkSeed={6} />
            <Finn uid="g-f" frame={f} x={960} y={905} legs="sit" facing={s.after('look') && !s.after('no') ? 1 : -1} mood={gone ? 'laugh' : s.after('no') ? 'determined' : s.after('look') ? 'hopeful' : s.after('grow') ? 'scared' : 'smile'} look={s.after('look') ? {x: 0.9, y: 0} : {x: 0.2, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1 - off} />} blinkSeed={2} sweat={s.after('grow') && !s.after('look') ? 1 : 0} />
            <CoffeeTable x={1100} night />
            {gone && f - SM < 14 && <Glow x={960} y={500} r={900} color="#ffffff" o={1 - (f - SM) / 14} id="g-flash" />}
            <Dark id="g-d" o={dark} holes={[{x: 960, y: 620, r: 340}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5 + dark * 0.4} tint={grow > 0 && !gone ? 'rgba(130,0,20,0.18)' : 'rgba(255,190,110,0.08)'} tintMode={grow > 0 && !gone ? undefined : 'screen'} />
          {phase === 'room' && <Counter label="DAY 120" />}
          <Caption text="Championship night." t={f - 12} dur={BZ - 14} />
          {s.after('grow') && !gone && <SL id="b08" x={760} y={150} size={74} />}
          <Caption text="“No. I just want to watch the game.”" t={f - NO - 4} dur={SM - NO + 40} />
          {gone && <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [SM, SM + 10], [0.9, 0], clamp)}} />}
        </>
      }
    />
  );
};

// ════════════ 8. JUST THE GAME ════════════
export const S9: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const SW = s.cue('swish');
  const LN = s.cue('line');
  const T = s.cue('title');
  const p = interpolate(f, [0, SW], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const inK = s.after('swish') ? interpolate(f, [SW, SW + 14], [0, 1], clamp) : 0;
  const ball = s.after('swish') ? ballAt(1, 0.3, 'in', inK) : shotPos(p);
  const tvOnly = f < SW + 20;
  const cam: Cam = tvOnly ? camKeys(f, [{f: 0, cam: tvCam(4.05)}, {f: SW, cam: tvCam(4.6, 1350, 470)}]) : camKeys(f, [{f: SW + 20, cam: tvCam(4.6, 1350, 470)}, {f: SW + 60, cam: {x: 1060, y: 540, zoom: 1.0}, ease: Easing.out(Easing.cubic)}, {f: T, cam: {x: 1060, y: 540, zoom: 1.08}}]);
  const jump = (seed: number) => (s.after('swish') ? hop(f, SW + 22 + seed * 4, 16, 70 + seed * 10) : {dy: 0, squash: 1});
  const fj = jump(0);
  const cheer = s.after('swish') ? 1 : interpolate(f, [0, SW], [0.3, 0.8], clamp);
  return (
    <Stage
      theme="horror"
      cam={drift(s.after('swish') && f < SW + 16 ? shake(cam, f, SW, 16, 6) : cam, f, 0.3)}
      set={<LivingRoom frame={f} screen={<Arena frame={f} ball={ball} clock={s.after('swish') ? '0:00' : '0:01'} score={inK > 0.5 ? '90 · 88' : '88 · 88'} cheer={cheer} net={inK} />} />}
      front={
        <>
          <BookPerson x={1480} y={905 + jump(2).dy} s={0.95} color="#e8873a" frame={f} facing={-1} mood="happy" arm={170} />
          <BookPerson x={1720} y={905 + jump(3).dy} s={1.0} color="#7a6ad8" frame={f} facing={-1} mood="happy" arm={170} />
          <Jay frame={f} x={1230} y={905 + jump(1).dy} facing={-1} mood="laugh" squash={jump(1).squash} look={{x: 0.6, y: -0.3}} arms={[{a: 160, len: 90}, {a: 160, len: 90}]} blinkSeed={6} />
          <Finn uid="e-f" frame={f} x={960} y={905 + fj.dy} facing={-1} mood={s.after('swish') ? 'laugh' : 'smile'} squash={fj.squash} blush={0.4} look={{x: 0.9, y: -0.3}} arms={s.after('swish') ? [{a: 165, len: 95}, {a: 165, len: 95}] : [{a: 14}, {a: 30}]} blinkSeed={2} />
          <CoffeeTable x={1100} night />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.45} tint="rgba(255,190,110,0.10)" tintMode="screen" />
          <Caption text="Nothing on it. Best game I ever watched." t={f - SW - 50} dur={LN - SW - 50} />
          <Caption text="The house always wins. So I stopped playing." t={f - LN} dur={T - LN} size={60} />
          {s.after('title') && <TitleCard t={f - T} dur={s.beat('title').end - T} word="BET." cta="Have YOU ever chased a loss?" />}
          <Black v={interpolate(f, [0, 6], [1, 0], clamp)} />
        </>
      }
    />
  );
};
