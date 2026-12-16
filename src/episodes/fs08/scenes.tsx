// FINN STICKS #8 "BET." – scenes 0–4 (the frozen shot, fifty free dollars, the streak, win it back, one big one).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, OUT, Shadow} from '../../finnsticks/characters';
import {AlarmClock, Black, Dark, FilmLook, Glow, Phone, PhoneInsert} from '../../finnsticks/kit';
import {INSERT, InsertBg} from '../fs04/scenesA';
import {SL, Thumbs} from '../fs07/scenes';
import {Caption, ChatScreen, ClawTips, Jar, Kitchen, LinesCard, NightRoom, TitleCard, clamp} from '../fs07/kit';
import {Arena, Balance, CoffeeTable, Jay, LivingRoom, MeetingRoom, MeetingTable, NightKitchen, Notif, PromoScreen, RentEnvelope, Rewind, RIM, SlipScreen, TV, TicketsScreen, WinScreen, shotPos, type Leg} from './kit';

const ease = Easing.inOut(Easing.sin);
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const PH: Cam = {x: INSERT, y: 560, zoom: 1.0};
/** Camera that fills the frame with the TV picture (+ a point inside the arena, in arena coords). */
const tvCam = (zoom = 4.05, ax = 960, ay = 540): Cam => ({x: TV.x - TV.w / 2 + ax * (TV.w / 1920), y: TV.y - TV.h / 2 + ay * (TV.w / 1920), zoom});

/** Phone close-up insert over a dark room. */
export const PhoneShot: React.FC<{f: number; children: React.ReactNode; typing?: boolean; glow?: string; room?: 'night' | 'day'}> = ({f, children, typing = false, glow = '#6fe0a8', room = 'night'}) => (
  <InsertBg color="#05040a">
    <g transform={`translate(${INSERT - 960} 0)`}>
      <LivingRoom frame={f} night={room === 'night'} />
    </g>
    <rect x={INSERT - 1400} y={-400} width={2800} height={1900} fill={room === 'day' ? '#2a2a34' : '#05040a'} opacity={room === 'day' ? 0.55 : 0.78} />
    <PhoneInsert cx={INSERT} cy={560} s={0.95} glow={glow}>
      {children}
    </PhoneInsert>
    <Thumbs f={f} typing={typing} />
  </InsertBg>
);

export const PARLAY: Leg[] = [
  {a: 'FALCONS', b: 'BEARS', state: 'win'},
  {a: 'LIONS', b: 'STAGS', state: 'win'},
  {a: 'RAVENS', b: 'SHARKS', state: 'win'},
  {a: 'HAWKS', b: 'WOLVES', state: 'live'},
];

/** The shot in the arena, by phase: p along the arc, then rolling on the rim, then in or out. */
export const ballAt = (p: number, roll = 0, outcome: 'none' | 'in' | 'out' = 'none', after = 0) => {
  if (roll <= 0) return shotPos(p);
  if (outcome === 'none' || after <= 0) {
    const w = roll * Math.PI * 3;
    return {x: RIM.x + Math.cos(w) * 36, y: RIM.y - 28 + Math.sin(w) * 5};
  }
  const k = Math.min(1, after);
  if (outcome === 'in') return {x: RIM.x - 8, y: RIM.y - 28 + k * 150};
  return {x: RIM.x + 50 + k * 140, y: RIM.y - 28 - Math.sin(k * Math.PI) * 60 + k * k * 300};
};

// ════════════ 0. HOOK – THE FROZEN SHOT ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const FZ = s.cue('freeze');
  const PU = s.cue('pull');
  const TK = s.cue('ticket');
  const SH = s.cue('shadow');
  const RM = s.cue('rim');
  const RW = s.cue('rew');
  const T = s.cue('title');
  const E = s.cue('earlier');
  const rewK = s.after('rew') ? interpolate(f, [RW, T], [0, 1], clamp) : 0;
  // ball: rises live, hangs frozen, slow-mo to the rim, rolls … then everything rewinds
  let p = s.after('freeze') ? 0.5 : interpolate(f, [0, FZ], [0, 0.5], {...clamp, easing: Easing.out(Easing.quad)});
  let roll = 0;
  if (s.after('rim')) {
    p = interpolate(f, [RM, RM + 34], [0.5, 1], {...clamp, easing: Easing.in(Easing.quad)});
    roll = interpolate(f, [RM + 34, RW], [0.001, 0.5], clamp);
  }
  if (s.after('rew')) {
    p = interpolate(rewK, [0, 1], [1, 0], clamp);
    roll = 0;
  }
  const ball = ballAt(p, roll);
  const crowdF = s.after('rew') ? FZ - (f - RW) * 4 : s.after('freeze') ? FZ : f;
  const clock = s.after('freeze') ? '0:01' : f < FZ * 0.45 ? '0:03' : '0:02';
  const grey = s.after('rew') ? 0.75 * (1 - rewK) : s.after('freeze') ? interpolate(f, [FZ, FZ + 10], [0, 0.78], clamp) : 0;
  const ticket = s.after('ticket') && !s.after('shadow');
  let cam: Cam;
  if (ticket) cam = camKeys(f, [{f: TK, cam: {...PH, zoom: 1.05}}, {f: SH, cam: {...PH, zoom: 0.98}}]);
  else if (s.after('rew')) cam = camKeys(f, [{f: RW, cam: tvCam(5.4, 1350, 440)}, {f: T, cam: tvCam(4.05)}]);
  else if (s.after('rim')) cam = camKeys(f, [{f: RM, cam: tvCam(4.05)}, {f: RM + 30, cam: tvCam(5.4, 1350, 440)}]);
  else if (s.after('shadow')) cam = camKeys(f, [{f: SH, cam: {x: 760, y: 520, zoom: 1.2}}, {f: RM, cam: {x: 700, y: 500, zoom: 1.32}}]);
  else if (s.after('pull'))
    cam = camKeys(f, [
      {f: PU, cam: tvCam(4.5)},
      {f: PU + 70, cam: {x: 980, y: 560, zoom: 1.08}, ease: Easing.inOut(Easing.cubic)},
      {f: TK, cam: {x: 1040, y: 560, zoom: 1.18}},
    ]);
  else cam = camKeys(f, [{f: 0, cam: tvCam(4.05)}, {f: FZ, cam: tvCam(4.3, 1000, 420)}, {f: PU, cam: tvCam(4.5, 1000, 420)}]);
  const shE = s.after('shadow') ? interpolate(f, [SH, SH + 26], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const shown = s.after('pull') && !ticket && !s.after('rim');
  return (
    <Stage
      theme="horror"
      cam={drift(s.after('rew') ? shake(cam, f, RW, 40, 10) : cam, f, 0.3)}
      set={
        ticket ? (
          <PhoneShot f={f} glow="#ffcf4a">
            <SlipScreen legs={PARLAY} stake="$500" payout="$5,600" frame={f} placed={1} />
          </PhoneShot>
        ) : (
          <LivingRoom frame={f} screen={<Arena frame={crowdF} ball={ball} clock={clock} grey={grey} />} tvGlow={s.after('freeze') ? '#9fb0d0' : '#ffcf8a'} />
        )
      }
      front={
        shown ? (
          <>
            {shE > 0 && (
              <>
                <Shadow uid="h-sh" frame={f} x={TV.x + 170} y={905} s={1.15} facing={1} emerge={shE} referee={1} smile={0.7} talk={s.mouth('shadow')} aura={0.9} look={{x: 0.6, y: 0.2}} arms={[{a: 18, len: 130, bend: 16}, {a: 40, len: 150, bend: 20}]} />
                <Glow x={TV.x + 180} y={905 - 178 * 1.15} r={40 + 12 * Math.sin(f / 3)} color="#ffffff" o={0.8 * shE} id="h-wg" />
              </>
            )}
            <Finn uid="h-f" frame={f} x={1180} y={905} legs="sit" facing={-1} mood={s.after('shadow') ? 'scared' : 'worried'} sweat={1} look={{x: 0.9, y: -0.1}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1.4} />} blinkSeed={3} />
            <CoffeeTable x={1100} night snacks={false} />
            <Dark id="h-d" o={0.5} holes={[{x: TV.x, y: TV.y, r: 460}, {x: 1180, y: 640, r: 360}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.75} tint={s.after('freeze') && !s.after('rew') ? 'rgba(60,80,140,0.14)' : undefined} />
          {(ticket || (s.after('pull') && !s.after('rew'))) && <Balance amount={0} dir={-1} pop={f - TK} />}
          <Caption text="Everything I had was in the air." t={f - FZ - 10} dur={TK - FZ - 6} />
          {shown && shE > 0 && <SL id="b01" x={TV.x + 200} y={210} size={62} />}
          <Caption text="How did I get here?" t={f - RM - 34} dur={RW - RM - 34} />
          {s.after('rew') && !s.after('title') && <Rewind t={f - RW} frame={f} />}
          <Black v={f < 4 ? 1 - f / 4 : 0} />
          {s.after('title') && !s.after('earlier') && <TitleCard t={f - T} dur={E - T} word="BET." sub="AN ANIMATED SHORT FILM" />}
          {s.after('earlier') && <LinesCard t={f - E} dur={s.beat('earlier').end - E} size={90} lines={[{text: '47 DAYS EARLIER', at: 4}]} />}
        </>
      }
    />
  );
};

// ════════════ 1. FIFTY FREE DOLLARS ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const PR = s.cue('promo');
  const TP = s.cue('tap');
  const G = s.cue('game');
  const W = s.cue('win');
  const HI = s.cue('high');
  const TI = s.cue('tiny');
  const phase = s.after('tiny') ? 'tiny' : s.after('high') ? 'high' : s.after('win') ? 'win' : s.after('game') ? 'game' : s.after('promo') ? 'promo' : 'couch';
  const hiK = phase === 'high' ? interpolate(f, [HI, HI + 8], [0, 1], clamp) : 0;
  const gp = phase === 'game' ? interpolate(f, [G, G + 26], [0.55, 1], {...clamp, easing: Easing.in(Easing.quad)}) : 1;
  const gIn = phase === 'game' ? interpolate(f, [G + 26, G + 40], [0, 1], clamp) : 1;
  const ball = phase === 'game' ? (gIn > 0 ? ballAt(1, 0.3, 'in', gIn) : shotPos(gp)) : shotPos(0.1);
  let cam: Cam;
  if (phase === 'promo' || phase === 'win' || phase === 'tiny') cam = PH;
  else if (phase === 'game') cam = camKeys(f, [{f: G, cam: tvCam(4.2, 1100, 460)}, {f: W, cam: tvCam(4.6, 1300, 480)}]);
  else if (phase === 'high') cam = camKeys(f, [{f: HI, cam: {x: 1110, y: 600, zoom: 1.55}}, {f: TI, cam: {x: 1110, y: 590, zoom: 1.7}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 900, y: 540, zoom: 1.0}}, {f: PR, cam: {x: 1000, y: 560, zoom: 1.18}}]);
  const laughing = phase === 'high';
  const talkJ = phase === 'couch' && f > 30 ? Math.max(0, Math.sin(f / 3.1)) * 0.5 : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.35)}
      set={
        phase === 'promo' ? (
          <PhoneShot f={f} room="day" glow="#ffcf4a">
            <PromoScreen pressed={s.after('tap') ? 1 : 0} frame={f} />
          </PhoneShot>
        ) : phase === 'win' || phase === 'tiny' ? (
          <PhoneShot f={f} room="day" glow="#ffcf4a">
            <WinScreen t={f - W} amount="$90" />
            {phase === 'tiny' && (
              <g opacity={interpolate(f, [TI, TI + 14], [0, 0.85], clamp)}>
                <rect x={60} y={260} width={170} height={200} rx={20} fill="#ffffff" opacity={0.12} />
                <Shadow uid="t-sh" frame={f} x={150} y={450} s={0.34} referee={1} smile={0.8} talk={s.mouth('shadow')} aura={0.5} arms={[{a: 20, len: 120, bend: 10}, {a: 160, len: 120, bend: 10}]} />
              </g>
            )}
          </PhoneShot>
        ) : (
          <LivingRoom frame={f} night={false} screen={<Arena frame={f} ball={ball} clock={phase === 'game' ? '0:00' : '4:12'} score={phase === 'game' && gIn > 0.5 ? '90 · 88' : '88 · 88'} cheer={phase === 'game' ? gIn : 0} net={gIn} />} />
        )
      }
      front={
        phase === 'couch' || phase === 'high' ? (
          <>
            <Finn uid="d-f" frame={f} x={960} y={905} legs="sit" facing={phase === 'high' ? 1 : -1} mood={laughing ? 'laugh' : 'smile'} look={phase === 'high' ? {x: 0.8, y: -0.2} : {x: 0.9, y: 0}} blush={laughing ? 0.5 : 0} squash={laughing ? 1 + Math.abs(Math.sin(f / 4)) * 0.03 : 1} arms={laughing ? [{a: 14}, {a: interpolate(hiK, [0, 1], [60, 160]), len: 80, bend: 10}] : [{a: 14}, {a: 24}]} blinkSeed={2} />
            <Jay frame={f} x={1250} y={905} legs="sit" facing={-1} mood={laughing ? 'laugh' : talkJ > 0.06 ? 'happy' : 'smile'} talk={talkJ} look={{x: 0.9, y: 0}} squash={laughing ? 1 + Math.abs(Math.sin(f / 4 + 1)) * 0.03 : 1} arms={laughing ? [{a: 14}, {a: interpolate(hiK, [0, 1], [60, 160]), len: 80, bend: 10}] : [{a: 14}, {a: 80, len: 96, bend: 10}]} hold={laughing ? undefined : <Phone x={0} y={-10} s={0.8} glow={0.6} />} blinkSeed={6} />
            {phase === 'high' && f - HI > 6 && f - HI < 22 && <Glow x={1105} y={430} r={140 - (f - HI) * 4} color="#fff2c0" o={0.85} id="hi-g" />}
            <CoffeeTable x={1100} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} tint={phase === 'promo' || phase === 'win' || phase === 'tiny' ? undefined : 'rgba(255,190,110,0.10)'} tintMode="screen" />
          {s.after('win') && <Balance amount={90} dir={1} pop={f - W} />}
          <Caption text="Saturday. Just me and Jay." t={f - 12} dur={PR - 14} />
          <Caption text="It started as a joke." t={f - PR - 10} dur={G - PR - 10} />
          <Caption text="Fifty free dollars. I won ninety." t={f - W - 10} dur={TI - W - 8} />
          {phase === 'tiny' && <SL id="b02" x={1560} y={560} />}
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 2. THE STREAK ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const MT = s.cue('meet');
  const BO = s.cue('boost');
  const LA = s.cue('late');
  const CH = s.cue('chat');
  const CO = s.cue('coach');
  const phase = s.after('coach') ? 'coach' : s.after('chat') ? 'chat' : s.after('late') ? 'late' : s.after('boost') ? 'boost' : 'meet';
  const steps: [number, number][] = [
    [MT, 90],
    [MT + 50, 310],
    [LA + 30, 760],
    [s.beat('chat').start + 60, 1340],
  ];
  let amount = 90;
  let since = 99;
  for (const [at, v] of steps)
    if (f >= at) {
      amount = v;
      since = f - at;
    }
  let cam: Cam;
  if (phase === 'boost' || phase === 'chat') cam = PH;
  else if (phase === 'meet') cam = camKeys(f, [{f: MT, cam: {x: 960, y: 520, zoom: 1.0}}, {f: BO, cam: {x: 1040, y: 560, zoom: 1.4}}]);
  else if (phase === 'late') cam = camKeys(f, [{f: LA, cam: {x: 1120, y: 560, zoom: 1.35}}, {f: CH, cam: {x: 1120, y: 560, zoom: 1.6}}]);
  else cam = camKeys(f, [{f: CO, cam: {x: 1250, y: 560, zoom: 1.2}}, {f: s.beat('co1').end, cam: {x: 1300, y: 540, zoom: 1.4}}]);
  const notifY = interpolate(f, [BO + 4, BO + 14], [-620, -440], {...clamp, easing: Easing.out(Easing.back(1.4))});
  const chatMsgs = [{text: 'JAY: +$420 lets gooo'}, {text: 'MIKE: cashed +$310'}, {text: 'JAY: easy money boys'}, {me: true, text: '+$580 tonight!'}];
  const chatN = phase === 'chat' ? Math.min(4, 1 + Math.floor((f - CH) / 18)) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'meet' ? (
          <MeetingRoom frame={f} />
        ) : phase === 'boost' ? (
          <PhoneShot f={f} room="day" glow="#ffcf4a">
            <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#1a2240" />
            <text x={0} y={-170} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={300} fontSize={150} fill="#f2f4fa">11:42</text>
            <text x={0} y={-110} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={30} fill="#aab4d0">Tuesday</text>
            <Notif y={notifY + 520} title="LUCKYLINE · now" text="20% PROFIT BOOST – 10 MIN LEFT" gold />
            <Notif y={notifY + 660} title="LUCKYLINE · 1m" text="Your bet won! +$220" o={interpolate(f, [BO + 34, BO + 44], [0, 1], clamp)} />
          </PhoneShot>
        ) : phase === 'late' ? (
          <NightRoom frame={f} />
        ) : phase === 'chat' ? (
          <PhoneShot f={f} typing={chatN === 3}>
            <ChatScreen n={chatN} msgs={chatMsgs} title="BET BROS (6)" pop={(f - CH) % 18} />
          </PhoneShot>
        ) : (
          <LivingRoom frame={f} screen={<Arena frame={f} ball={shotPos(0.05)} clock="8:40" />} />
        )
      }
      front={
        phase === 'meet' ? (
          <>
            <Finn uid="m-f" frame={f} x={1060} y={905} legs="sit" mood="smile" blush={0.3} look={{x: 0, y: 0.7}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1} />} blinkSeed={2} />
            <MeetingTable />
          </>
        ) : phase === 'late' ? (
          <>
            <Finn uid="l-f" frame={f} x={1120} y={905} legs="sit" mood="tired" look={{x: 0.1, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1.3} />} blinkSeed={4} />
            <AlarmClock x={1560} y={740} text="3:04 AM" frame={f} />
            <Dark id="l-d" o={0.55} holes={[{x: 1120, y: 600, r: 380}]} />
          </>
        ) : phase === 'coach' ? (
          <>
            <Finn uid="c-f" frame={f} x={1100} y={905} legs="sit" facing={-1} mood="smile" blush={0.3} look={{x: 0.4, y: 0.5}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1} />} blinkSeed={2} />
            <Shadow uid="c-sh" frame={f} x={1480} y={905} s={1.05} facing={-1} referee={1} emerge={interpolate(f, [CO, CO + 22], [0, 1], clamp)} smile={0.8} talk={s.mouth('shadow')} aura={0.8} look={{x: -0.7, y: 0.4}} arms={[{a: 30, len: 140, bend: 10}, {a: 70, len: 230, bend: 26}]} />
            <CoffeeTable x={1100} night />
            <Dark id="c-d" o={0.4} holes={[{x: 1250, y: 600, r: 600}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} tint={phase === 'late' || phase === 'coach' ? 'rgba(40,60,120,0.14)' : 'rgba(255,200,120,0.06)'} tintMode={phase === 'late' || phase === 'coach' ? undefined : 'screen'} />
          <Balance amount={amount} dir={1} pop={since} />
          <Caption text="I bet in meetings." t={f - MT - 10} dur={BO - MT - 12} />
          <Caption text="At 3 AM, on games I'd never heard of." t={f - LA - 10} dur={CH - LA - 12} />
          <Caption text="Everyone was winning." t={f - CH - 30} dur={CO - CH - 30} />
          {phase === 'coach' && <SL id="b03" x={1460} y={210} />}
        </>
      }
    />
  );
};

// ════════════ 3. WIN IT BACK ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const L = s.cue('lose');
  const WH = s.cue('whisper');
  const J = s.cue('jar');
  const Z = s.cue('zero');
  const JY = s.cue('jay');
  const D = s.cue('down');
  const phase = s.after('down') ? 'down' : s.after('jay') ? 'jay' : s.after('zero') ? 'zero' : s.after('jar') ? 'jar' : s.after('whisper') ? 'whisper' : 'lose';
  const lost = phase === 'lose' ? interpolate(f, [L + 10, WH - 10], [0, 4], clamp) : 4;
  // balance: 1,340 → 40 as the tickets lose; then deposits from savings vanish one by one
  let amount = Math.round(interpolate(lost, [0, 1, 2, 3, 4], [1340, 1140, 840, 440, 40]));
  let dir: 1 | -1 = -1;
  let since = phase === 'lose' ? (f - L) % 22 : 99;
  const jarStep = phase === 'jar' ? Math.min(3.999, ((f - J) / (Z - J)) * 4) : phase === 'lose' || phase === 'whisper' ? 0 : 4;
  if (phase === 'jar') {
    const k = jarStep % 1;
    amount = k < 0.35 ? 1040 : Math.round(interpolate(k, [0.35, 0.8], [1040, 40], clamp));
    dir = k < 0.35 ? 1 : -1;
    since = Math.round(k < 0.35 ? k * 40 : (k - 0.35) * 40);
  }
  const level = 1 - Math.min(1, Math.floor(jarStep + 0.65) / 4);
  let cam: Cam;
  if (phase === 'lose' || phase === 'jay') cam = PH;
  else if (phase === 'whisper') cam = camKeys(f, [{f: WH, cam: {x: 1180, y: 520, zoom: 1.6}}, {f: J, cam: {x: 1200, y: 500, zoom: 1.85}}]);
  else if (phase === 'jar') cam = camKeys(f, [{f: J, cam: {x: 960, y: 560, zoom: 1.15}}, {f: Z, cam: {x: 990, y: 540, zoom: 1.35}}]);
  else if (phase === 'zero') cam = camKeys(f, [{f: Z, cam: {x: 900, y: 560, zoom: 1.0}}, {f: JY, cam: {x: 1100, y: 580, zoom: 1.25}}]);
  else cam = {x: INSERT, y: 600, zoom: 1.4};
  const draftFull = 'all good bro';
  const draft = phase === 'jay' ? draftFull.slice(0, Math.floor(interpolate(f, [JY + 30, D - 22], [0, draftFull.length], clamp))) : '';
  const jayN = phase === 'jay' ? (f > D - 18 ? 2 : 1) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'lose' ? (
          <PhoneShot f={f} glow="#ff6a5a">
            <TicketsScreen lost={lost} frame={f} />
          </PhoneShot>
        ) : phase === 'jay' ? (
          <PhoneShot f={f} typing={f > JY + 28 && f < D - 20} glow="#7fb0ff">
            <ChatScreen n={jayN} msgs={[{text: "you good? haven't seen u"}, {me: true, text: draftFull}]} title="Jay" draft={jayN < 2 ? draft : ''} pop={jayN === 2 ? f - (D - 18) : f - JY} />
          </PhoneShot>
        ) : phase === 'down' ? (
          <InsertBg color="#0a0810">
            <rect x={INSERT - 1400} y={560} width={2800} height={900} fill="#3a2c24" />
            <path d={`M ${INSERT - 1400} 560 L ${INSERT + 1400} 560`} stroke={OUT} strokeWidth={8} />
            <Phone x={INSERT + interpolate(f, [D, D + 10], [-140, 0], clamp)} y={540} s={2.6} rot={84} back />
            <Glow x={INSERT} y={600} r={500} color="#7fa8ff" o={0.15} id="dn-g" />
          </InsertBg>
        ) : phase === 'jar' ? (
          <Kitchen frame={f} />
        ) : (
          <LivingRoom frame={f} screen={<Arena frame={f} ball={shotPos(0.05)} clock="1:12" grey={0.4} />} />
        )
      }
      front={
        phase === 'whisper' || phase === 'zero' ? (
          <>
            {phase === 'whisper' && <Shadow uid="w-sh" frame={f} x={1340} y={905} s={1.05} facing={-1} referee={1} lean={-12} emerge={interpolate(f, [WH, WH + 16], [0, 1], clamp)} smile={0.3} talk={s.mouth('shadow')} aura={0.7} look={{x: -0.8, y: 0.5}} arms={[{a: 30, len: 130, bend: 12}, {a: 50, len: 180, bend: 20}]} />}
            <Finn uid="z-f" frame={f} x={1100} y={905} legs="sit" facing={-1} mood={phase === 'whisper' ? 'hurt' : 'blank'} drain={phase === 'zero' ? 0.25 : 0.1} look={{x: 0.2, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.8} />} blinkSeed={3} />
            <CoffeeTable x={1100} night snacks={false} />
            <Dark id="z-d" o={phase === 'zero' ? 0.62 : 0.45} holes={[{x: 1120, y: 620, r: 360}]} />
          </>
        ) : phase === 'jar' ? (
          <>
            <Jar x={1080} y={622} s={0.95} level={level} label="SAVINGS" amount={`$${Math.round(level * 4) * 1000}`} />
            <Finn uid="j-f" frame={f} x={720} y={905} mood="worried" sweat={0.8} look={{x: 1, y: 0.3}} arms={[{a: 12}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.8} />} blinkSeed={2} />
            {jarStep % 1 < 0.35 && jarStep > 0 && <text x={1080} y={300 - (jarStep % 1) * 120} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={56} fill="#ff6a5a" opacity={1 - (jarStep % 1) * 2}>−$1,000</text>}
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.7} tint="rgba(40,50,110,0.16)" />
          <Balance amount={amount} dir={dir} pop={since} />
          {phase === 'whisper' && <SL id="b04" x={1300} y={230} size={50} />}
          <Caption text="So I put in more. From my savings." t={f - J - 8} dur={Z - J - 10} />
          <Caption text="I wasn't betting to win anymore." t={f - Z - 6} dur={46} />
          <Caption text="I was betting to get back to zero." t={f - Z - 56} dur={JY - Z - 58} />
          <Caption text="And I lied about it." t={f - D} dur={s.beat('down').end - D} />
        </>
      }
    />
  );
};

// ════════════ 4. ONE BIG ONE ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const SLd = s.cue('slide');
  const B = s.cue('build');
  const P = s.cue('place');
  const TVc = s.cue('tv');
  const RR = s.cue('rimroll');
  const O = s.cue('out');
  const H = s.cue('huge');
  const phase = s.after('huge') ? 'huge' : s.after('tv') ? 'tv' : s.after('build') ? 'build' : s.after('slide') ? 'slide' : 'fridge';
  // the shot again – live this time
  let p = interpolate(f, [TVc, RR], [0, 0.97], {...clamp, easing: Easing.out(Easing.quad)});
  let roll = s.after('rimroll') ? interpolate(f, [RR, O], [0.001, 0.75], clamp) : 0;
  const after = s.after('out') ? interpolate(f, [O, O + 24], [0, 1], clamp) : 0;
  if (!s.after('tv')) p = 0;
  const ball = ballAt(p, roll, after > 0 ? 'out' : 'none', after);
  const outPulled = s.after('out') ? interpolate(f, [O + 14, O + 30], [0, 1], clamp) : 0;
  const shownLegs = phase === 'build' ? Math.min(4, 1 + Math.floor((f - B) / 14)) : 4;
  const cover = phase === 'build' ? interpolate(f, [B + 70, B + 92], [0, 1], clamp) : 0;
  const amount = phase === 'fridge' || phase === 'slide' ? 40 : phase === 'build' ? (s.after('place') ? 0 : f > B + 20 ? 500 : 40) : 0;
  const pop = phase === 'build' ? (s.after('place') ? f - P : f - B - 20) : f - O;
  let cam: Cam;
  if (phase === 'fridge') cam = camKeys(f, [{f: 0, cam: {x: 1300, y: 540, zoom: 1.1}}, {f: SLd, cam: {x: 1420, y: 520, zoom: 1.45}}]);
  else if (phase === 'slide') cam = camKeys(f, [{f: SLd, cam: {x: INSERT, y: 620, zoom: 1.25}}, {f: B, cam: {x: INSERT - 60, y: 620, zoom: 1.4}}]);
  else if (phase === 'build') cam = PH;
  else if (phase === 'tv') cam = outPulled > 0 ? camKeys(f, [{f: O + 14, cam: tvCam(4.6, 1400, 480)}, {f: H, cam: {x: 1060, y: 560, zoom: 1.2}, ease: Easing.out(Easing.cubic)}]) : camKeys(f, [{f: TVc, cam: tvCam(4.05)}, {f: RR, cam: tvCam(4.6, 1400, 480)}]);
  else cam = camKeys(f, [{f: H, cam: {x: 1060, y: 560, zoom: 1.2}}, {f: H + 50, cam: {x: 1060, y: 400, zoom: 0.95}}]);
  const big = phase === 'huge' ? interpolate(f, [H, H + 40], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(phase === 'tv' && s.after('out') ? shake(cam, f, O, 18, 12) : cam, f, 0.3)}
      set={
        phase === 'fridge' ? (
          <NightKitchen frame={f} />
        ) : phase === 'slide' ? (
          <InsertBg color="#0a0810">
            <rect x={INSERT - 1400} y={420} width={2800} height={1000} fill="#5a4232" />
            <path d={`M ${INSERT - 1400} 420 L ${INSERT + 1400} 420`} stroke={OUT} strokeWidth={8} />
            <RentEnvelope x={INSERT + interpolate(f, [SLd + 6, B - 10], [380, 0], {...clamp, easing: ease})} y={640} s={1.6} rot={-3} />
            <g transform={`translate(${INSERT + interpolate(f, [SLd, B - 10], [1100, 780], {...clamp, easing: ease})} 610) scale(-1 1)`}>
              <ClawTips x={0} y={0} s={1.4} frame={f} />
            </g>
            <Glow x={INSERT} y={600} r={560} color="#ffe2b0" o={0.2} id="sl-g" />
          </InsertBg>
        ) : phase === 'build' ? (
          <PhoneShot f={f} glow="#ffcf4a" typing={!s.after('place')}>
            <SlipScreen legs={PARLAY.map((l, i) => ({...l, state: 'open'}))} shown={shownLegs} stake="$500" payout="$5,600" frame={f} placed={s.after('place') ? 1 : 0} odds="chance it hits: about 1 in 16" cover={cover} />
          </PhoneShot>
        ) : (
          <LivingRoom frame={f} screen={<Arena frame={f} ball={ball} clock={s.after('rimroll') ? '0:00' : '0:01'} cheer={s.after('out') ? 0 : 0.5} />} tvGlow={phase === 'huge' ? '#ff2a2a' : '#ffcf8a'} />
        )
      }
      front={
        phase === 'fridge' ? (
          <Finn uid="fr-f" frame={f} x={900} y={905} mood="worried" look={{x: 1, y: -0.1}} arms={[{a: 12}, {a: 14}]} blinkSeed={2} sweat={0.6} />
        ) : (phase === 'tv' && outPulled > 0) || phase === 'huge' ? (
          <>
            {phase === 'huge' && <Shadow uid="hu-sh" frame={f} x={1250} y={905} s={1.1 + big * 0.85} facing={-1} referee={1} emerge={big} smile={0.9} talk={s.mouth('shadow')} aura={1.3} look={{x: -0.6, y: 0.6}} arms={[{a: 60, len: 240, bend: 26}, {a: 80, len: 260, bend: -26}]} />}
            <Finn uid="o-f" frame={f} x={1100} y={905} legs="sit" facing={-1} mood={phase === 'huge' ? 'crying' : 'hurt'} tears={phase === 'huge' ? interpolate(f, [H, H + 40], [0.2, 0.7], clamp) : 0.15} drain={0.3} look={{x: 0.7, y: 0.1}} arms={[{a: 10}, {a: 10}]} blinkSeed={3} />
            <CoffeeTable x={1100} night snacks={false} />
            <Dark id="o-d" o={0.45 + big * 0.2} holes={[{x: 1100, y: 620, r: 380}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.7 + big * 0.2} tint={phase === 'huge' ? 'rgba(130,0,20,0.2)' : 'rgba(40,50,110,0.16)'} />
          {!(phase === 'tv' && !s.after('out')) && <Balance amount={amount} dir={amount > 40 ? 1 : -1} pop={pop} />}
          <Caption text="Rent was due Friday." t={f - 12} dur={SLd - 14} />
          {phase === 'slide' && <SL id="b05" x={960} y={230} />}
          <Caption text="I put the rent money on one bet." t={f - P - 4} dur={TVc - P + 4} />
          {phase === 'huge' && <SL id="b06" x={1180} y={180} size={64} />}
          {phase === 'tv' && s.after('out') && f - O < 6 && <Black v={0.6} />}
        </>
      }
    />
  );
};
