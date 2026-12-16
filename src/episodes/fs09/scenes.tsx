// FINN STICKS #9 "GURU." – scenes 0–4 (the live stream, the ad, invest in yourself, it's your mindset, the inner circle).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, type Cam} from '../../stage/camera';
import {Finn, OUT, Shadow} from '../../finnsticks/characters';
import {AlarmClock, Black, Dark, FilmLook, Glow, Phone, PhoneInsert} from '../../finnsticks/kit';
import {INSERT, InsertBg} from '../fs04/scenesA';
import {SL, Thumbs} from '../fs07/scenes';
import {Caption, ChatScreen, Jar, LinesCard, TitleCard, clamp} from '../fs07/kit';
import {AdScreen, Cafe, DashScreen, DeclineScreen, DeskRoom, LiveScreen, MirrorWall, ModuleScreen, Mop, OfferScreen, ReviewCard, Rosa, StoreCounter, StoreScreen} from './kit';

const ease = Easing.inOut(Easing.sin);
export const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
export const PH: Cam = {x: INSERT, y: 560, zoom: 1.0};

/** Phone close-up insert over a dimmed room. */
export const PhoneShot: React.FC<{f: number; children: React.ReactNode; typing?: boolean; glow?: string; bg?: React.ReactNode; dim?: number}> = ({f, children, typing = false, glow = '#7fb0ff', bg, dim = 0.78}) => (
  <InsertBg color="#05040a">
    <g transform={`translate(${INSERT - 960} 0)`}>{bg ?? <DeskRoom frame={f} />}</g>
    <rect x={INSERT - 1400} y={-400} width={2800} height={1900} fill="#05040a" opacity={dim} />
    <PhoneInsert cx={INSERT} cy={560} s={0.95} glow={glow}>
      {children}
    </PhoneInsert>
    <Thumbs f={f} typing={typing} />
  </InsertBg>
);

/** Laptop screen filling the frame (content in 1920×1080 space). */
export const LaptopShot: React.FC<{children: React.ReactNode; glow?: string}> = ({children, glow = '#7fb0ff'}) => (
  <InsertBg color="#07060c">
    <Glow x={INSERT} y={520} r={900} color={glow} o={0.2} id="lap-g" />
    <rect x={INSERT - 760} y={80} width={1520} height={880} rx={30} fill="#16161e" stroke={OUT} strokeWidth={10} />
    <defs>
      <clipPath id="lap-clip">
        <rect x={INSERT - 720} y={120} width={1440} height={810} />
      </clipPath>
    </defs>
    <g clipPath="url(#lap-clip)">
      <g transform={`translate(${INSERT - 720} 120) scale(${1440 / 1920})`}>{children}</g>
    </g>
    <path d={`M ${INSERT - 860} 990 L ${INSERT + 860} 990 L ${INSERT + 800} 960 L ${INSERT - 800} 960 Z`} fill="#3a3a44" stroke={OUT} strokeWidth={8} />
  </InsertBg>
);

const PHONE_HOLD = <Phone x={0} y={-10} s={0.8} back glow={1.2} />;
/** A plain desk chair (front, seat top ≈ 760). */
export const Chair: React.FC<{x: number}> = ({x}) => (
  <g>
    <rect x={x - 110} y={740} width={220} height={30} rx={8} fill="#3a3540" stroke={OUT} strokeWidth={6} />
    <rect x={x - 12} y={770} width={24} height={110} fill="#2a2630" stroke={OUT} strokeWidth={5} />
    <path d={`M ${x - 90} 905 L ${x} 880 L ${x + 90} 905`} stroke={OUT} strokeWidth={8} fill="none" />
  </g>
);

// ════════════ 0. HOOK – THE LIVE STREAM ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const LK = s.cue('look');
  const CM = s.cue('comment');
  const EN = s.cue('ended');
  const RF = s.cue('refl');
  const EY = s.cue('eyes');
  const LN = s.cue('lines');
  const T = s.cue('title');
  const E = s.cue('earlier');
  const ended = s.after('ended') ? interpolate(f, [EN, EN + 6], [0, 1], clamp) : 0;
  const comments = Math.min(7, 1 + f / 9);
  const cam = s.after('lines')
    ? camKeys(f, [{f: LN, cam: {...PH, zoom: 1.2}}, {f: T, cam: {...PH, zoom: 1.05}}])
    : s.after('refl')
      ? camKeys(f, [{f: RF, cam: {...PH, zoom: 1.12}}, {f: LN, cam: {x: INSERT, y: 470, zoom: 1.5}}])
      : s.after('comment')
        ? camKeys(f, [{f: CM, cam: {x: INSERT, y: 620, zoom: 1.2}}, {f: EN, cam: {x: INSERT, y: 690, zoom: 1.55}, ease: Easing.out(Easing.cubic)}, {f: RF, cam: {...PH, zoom: 1.12}}])
        : camKeys(f, [{f: 0, cam: {...PH, zoom: 1.0}}, {f: CM, cam: {x: INSERT, y: 540, zoom: 1.2}}]);
  const reflO = s.after('refl') ? interpolate(f, [RF, RF + 30], [0, 0.4], clamp) : 0;
  const eyesO = s.after('eyes') ? interpolate(f, [EY, EY + 26], [0, 1], clamp) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        <PhoneShot f={f} typing={s.after('comment') && !s.after('ended') && f < CM + 30} glow={s.after('ended') ? '#3a3a50' : '#ffb070'} dim={0.86}>
          <LiveScreen frame={f} t={f} talk={s.mouth('shadow') || (s.after('ended') ? 0 : Math.max(0, Math.sin(f / 2.8)) * 0.35)} comments={comments} mine={s.after('comment') ? 1 : 0} ended={ended} />
          {reflO > 0 && (
            <g opacity={reflO}>
              <Finn uid="rf-f" frame={EN} x={0} y={640} s={1.25} mood="hurt" look={{x: 0, y: 0.2}} arms={[{a: 14}, {a: 14}]} noPack drain={0.5} eyesClosed={false} blinkSeed={99} />
            </g>
          )}
          {eyesO > 0 && <Shadow uid="rf-sh" frame={f} x={150} y={330} s={0.7} eyesOnly emerge={eyesO} look={{x: -0.6, y: 0.3}} />}
        </PhoneShot>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.7} />
          {s.after('ended') && !s.after('title') && <StoreCounter sales={312} spent={7400} pop={f - EN} which="spent" />}
          {!s.after('ended') && s.after('look') && <SL id="b01" x={1480} y={420} size={58} />}
          <Caption text="$7,400 spent. $312 made." t={f - LN - 4} dur={68} />
          <Caption text="And I'm the one who paid for his car." t={f - LN - 74} dur={T - LN - 74} />
          <Black v={f < 4 ? 1 - f / 4 : 0} />
          {s.after('title') && !s.after('earlier') && <TitleCard t={f - T} dur={E - T} word="GURU." sub="AN ANIMATED SHORT FILM" />}
          {s.after('earlier') && <LinesCard t={f - E} dur={s.beat('earlier').end - E} size={90} lines={[{text: '5 MONTHS EARLIER', at: 4}]} />}
        </>
      }
    />
  );
};

// ════════════ 1. THE AD ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const TI = s.cue('tips');
  const RO = s.cue('rosa');
  const AD = s.cue('ad');
  const OF = s.cue('offer');
  const phase = s.after('offer') ? 'offer' : s.after('ad') ? 'ad' : s.after('rosa') ? 'rosa' : s.after('tips') ? 'tips' : 'mop';
  let cam: Cam;
  if (phase === 'ad' || phase === 'offer') cam = PH;
  else if (phase === 'rosa') cam = camKeys(f, [{f: RO, cam: {x: 1200, y: 480, zoom: 1.5}}, {f: AD, cam: {x: 1320, y: 450, zoom: 2.0}}]);
  else if (phase === 'tips') cam = camKeys(f, [{f: TI, cam: {x: 480, y: 560, zoom: 1.5}}, {f: RO, cam: {x: 460, y: 560, zoom: 1.7}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 960, y: 520, zoom: 1.0}}, {f: TI, cam: {x: 800, y: 540, zoom: 1.12}}]);
  const mopX = phase === 'mop' ? 760 + Math.sin(f / 10) * 18 : 640;
  const secs = 899 - (f - OF) / 30;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'ad' ? (
          <PhoneShot f={f} bg={<Cafe frame={f} />} glow="#ffcf7a">
            <AdScreen frame={f} talk={Math.max(0, Math.sin(f / 2.9)) * 0.4} />
          </PhoneShot>
        ) : phase === 'offer' ? (
          <PhoneShot f={f} bg={<Cafe frame={f} />} glow="#ff6a5a">
            <OfferScreen frame={f} secs={secs} spots={3} />
            <g opacity={interpolate(f, [OF + 30, OF + 44], [0, 1], clamp)}>
              <Shadow uid="of-sh" frame={f} x={205} y={210} s={0.2} guru={1} smile={0.8} talk={s.mouth('shadow')} aura={0.5} arms={[{a: 20, len: 120, bend: 10}, {a: 150, len: 120, bend: 10}]} />
            </g>
          </PhoneShot>
        ) : (
          <Cafe frame={f} />
        )
      }
      front={
        phase === 'mop' || phase === 'tips' || phase === 'rosa' ? (
          <>
            {phase === 'mop' ? (
              <Finn uid="c-f" frame={f} x={mopX} y={905} mood="tired" look={{x: 0.2, y: 0.8}} lean={4} arms={[{a: -30, len: 80, bend: 20}, {a: 20, len: 90, bend: 10}]} hold={<Mop />} noPack blinkSeed={3} />
            ) : (
              <Finn uid="c-f2" frame={f} x={640} y={905} facing={-1} mood={phase === 'rosa' ? 'blank' : 'sad'} look={{x: -0.5, y: 0.6}} arms={[{a: 14}, {a: -100, len: 80, bend: 20}]} noPack blinkSeed={3} />
            )}
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} tint="rgba(40,60,120,0.12)" />
          <Caption text="Closing shift. Again." t={f - 12} dur={TI - 14} />
          <Caption text="$14 in tips." t={f - TI - 8} dur={RO - TI - 8} />
          <Caption text="Rosa next door. Still working at 11 PM." t={f - RO - 8} dur={AD - RO - 8} />
          <Caption text="Then the ad found me." t={f - AD - 10} dur={OF - AD - 10} />
          {phase === 'offer' && <SL id="b02" x={1500} y={520} />}
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 2. INVEST IN YOURSELF ════════════
const MODULES = ['MINDSET', 'THE MILLIONAIRE MORNING', "WHY YOUR FAMILY WON'T UNDERSTAND", 'SCALE TO SIX FIGURES'];
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const WH = s.cue('whisper');
  const PA = s.cue('pay');
  const MO = s.cue('modules');
  const MI = s.cue('mirror');
  const ST = s.cue('store');
  const phase = s.after('store') ? 'store' : s.after('mirror') ? 'mirror' : s.after('modules') ? 'modules' : s.after('pay') ? 'pay' : s.after('whisper') ? 'whisper' : 'jar';
  const level = phase === 'jar' || phase === 'whisper' ? 1 : interpolate(f, [PA + 6, PA + 40], [1, 0.03], clamp);
  let cam: Cam;
  if (phase === 'modules' || phase === 'store') cam = {x: INSERT, y: 530, zoom: 1.02};
  else if (phase === 'mirror') cam = camKeys(f, [{f: MI, cam: {x: 960, y: 480, zoom: 1.15}}, {f: ST, cam: {x: 1000, y: 440, zoom: 1.3}}]);
  else if (phase === 'pay') cam = camKeys(f, [{f: PA, cam: {x: 930, y: 520, zoom: 1.6}}, {f: MO, cam: {x: 920, y: 520, zoom: 1.85}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 1000, y: 540, zoom: 1.25}}, {f: WH, cam: {x: 1080, y: 520, zoom: 1.35}}, {f: PA, cam: {x: 1120, y: 500, zoom: 1.4}}]);
  const mod = Math.min(3, Math.floor((f - MO) / 25));
  const write = interpolate(f, [MI + 8, ST - 6], [0, 3], clamp);
  const spent = s.after('pay') ? 1997 : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'modules' ? (
          <LaptopShot glow="#ffcf4a">
            <ModuleScreen n={mod + 1} title={MODULES[mod]} frame={f} />
          </LaptopShot>
        ) : phase === 'store' ? (
          <LaptopShot glow="#b07aff">
            <StoreScreen frame={f} />
          </LaptopShot>
        ) : phase === 'mirror' ? (
          <MirrorWall frame={f} write={write} />
        ) : (
          <DeskRoom frame={f} screen={<OfferBig f={f} />} />
        )
      }
      front={
        phase === 'mirror' ? (
          <>
            <Finn uid="mi-f" frame={f} x={1480} y={905} facing={-1} mood="determined" look={{x: -0.9, y: -0.3}} arms={[{a: 14}, {a: 100 + Math.sin(f / 2) * 6, len: 140, bend: 10}]} noPack blinkSeed={2} />
            <AlarmClock x={1150} y={700} text="5:00 AM" frame={f} />
          </>
        ) : phase === 'jar' || phase === 'whisper' || phase === 'pay' ? (
          <>
            <Jar x={900} y={680} s={0.9} level={level} label="MY FIRST CAR" amount={level > 0.5 ? '$2,000' : '$3'} />
            {phase !== 'pay' && (
              <Shadow uid="w-sh" frame={f} x={1520} y={905} s={1.05} facing={-1} guru={1} emerge={phase === 'whisper' ? interpolate(f, [WH, WH + 20], [0, 1], clamp) : 0} smile={0.8} talk={s.mouth('shadow')} aura={0.8} look={{x: -0.7, y: 0.3}} arms={[{a: 30, len: 140, bend: 10}, {a: 80, len: 220, bend: 20}]} />
            )}
            <Finn uid="j-f" frame={f} x={1180} y={905} facing={-1} mood={phase === 'pay' ? 'blank' : 'worried'} look={{x: -0.8, y: 0.5}} arms={[{a: 14}, {a: -140, len: 66}]} hold={PHONE_HOLD} noPack blinkSeed={4} />
            <Dark id="j-d" o={0.45} holes={[{x: 1050, y: 600, r: 560}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} tint={phase === 'mirror' ? undefined : 'rgba(40,60,120,0.12)'} />
          {s.after('pay') && phase !== 'modules' && phase !== 'store' && <StoreCounter sales={0} spent={spent} pop={f - PA - 6} which="spent" />}
          <Caption text="Two years of saving for a car." t={f - 10} dur={WH - 10} />
          {phase === 'whisper' && <SL id="b03" x={1500} y={250} />}
          <Caption text="Gone in one click." t={f - PA - 20} dur={MO - PA - 20} />
          <Caption text="I watched every module. Twice." t={f - MO - 10} dur={MI - MO - 10} />
          <Caption text="I woke up at 5 AM like he said." t={f - MI - 6} dur={ST - MI - 6} />
          <Caption text="I opened a store. Galaxy lamps." t={f - ST - 6} dur={s.beat('store').end - ST - 6} />
        </>
      }
    />
  );
};
/** The offer page shown on the laptop screen (1920 space). */
const OfferBig: React.FC<{f: number}> = ({f}) => (
  <g transform="translate(960 540) scale(1.1)">
    <OfferScreen frame={f} secs={899 - f / 30} pressed={0} />
  </g>
);

// ════════════ 3. IT'S YOUR MINDSET ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const AD = s.cue('ads');
  const CH = s.cue('chat');
  const AS = s.cue('ask');
  const RP = s.cue('reply');
  const BR = s.cue('bread');
  const RV = s.cue('review');
  const phase = s.after('review') ? 'review' : s.after('bread') ? 'bread' : s.after('chat') ? 'chat' : 'ads';
  const p = interpolate(f, [AD, CH - 10], [0, 1], clamp);
  const adSpend = Math.round(406 * p);
  const sales = s.after('review') ? 312 : Math.round(78 * Math.min(1, p * 1.4));
  let cam: Cam;
  if (phase === 'ads') cam = {x: INSERT, y: 530, zoom: 1.02};
  else if (phase === 'chat' || phase === 'review') cam = PH;
  else cam = camKeys(f, [{f: BR, cam: {x: 1000, y: 540, zoom: 1.1}}, {f: RV, cam: {x: 1060, y: 540, zoom: 1.22}}]);
  const msgs = [{text: 'KADE: another $12k week 🚀'}, {text: 'MIA: $4,180 DAY!!'}, {text: 'TOM: mindset is everything'}, {me: true, text: 'why no sales? 😞'}, {text: "KADE: it's your mindset."}];
  const chatN = s.after('reply') ? 5 : s.after('ask') ? 4 : Math.min(3, 1 + Math.floor((f - CH) / 22));
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'ads' ? (
          <LaptopShot glow="#2a6ae8">
            <DashScreen spent={adSpend} sales={sales} p={p} />
          </LaptopShot>
        ) : phase === 'chat' ? (
          <PhoneShot f={f} typing={s.after('ask') && !s.after('reply')}>
            <ChatScreen n={chatN} msgs={msgs} title="ACCELERATOR FAMILY" pop={s.after('reply') ? f - RP : s.after('ask') ? f - AS : (f - CH) % 22} />
          </PhoneShot>
        ) : phase === 'review' ? (
          <PhoneShot f={f}>
            <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#1a2240" />
            <text x={0} y={-170} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={300} fontSize={150} fill="#f2f4fa">2:41</text>
            <text x={0} y={-110} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={30} fill="#aab4d0">Month 4</text>
            <ReviewCard y={interpolate(f, [RV + 4, RV + 14], [-560, 0], {...clamp, easing: Easing.out(Easing.back(1.3))})} />
          </PhoneShot>
        ) : (
          <DeskRoom frame={f} boxes={0.35} screen={<DashScreen spent={406} sales={78} p={1} />} />
        )
      }
      front={
        phase === 'bread' ? (
          <>
            <Finn uid="b-f" frame={f} x={720} y={905} legs="sit" facing={-1} mood="tired" look={{x: -0.6, y: 0.3}} arms={[{a: 70, len: 110, bend: 30}, {a: 70, len: 110, bend: 30}]} noPack blinkSeed={4} />
            <Chair x={720} />
            <Rosa frame={f} x={1260} y={905} facing={-1} mood={f - BR > 60 ? 'sad' : 'smile'} look={{x: -0.8, y: 0.2}} arms={[{a: 14}, {a: 80, len: 110, bend: 10}]} hold={<ellipse cx={30} cy={0} rx={60} ry={30} fill="#d8a050" stroke={OUT} strokeWidth={5} />} blinkSeed={7} />
            <Dark id="b-d" o={0.35} holes={[{x: 900, y: 600, r: 600}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} tint="rgba(40,60,120,0.12)" />
          {phase !== 'ads' && <StoreCounter sales={sales} spent={1997 + (s.after('chat') ? 406 : adSpend)} pop={s.after('review') ? f - RV - 10 : 99} which={s.after('review') ? 'sales' : 'spent'} />}
          <Caption text="Every ad cost more than it made." t={f - AD - 20} dur={CH - AD - 20} />
          <Caption text="Everyone else was winning." t={f - CH - 10} dur={AS - CH - 6} />
          {s.after('reply') && phase === 'chat' && <SL id="b04" x={1500} y={560} />}
          <Caption text="Rosa brought me bread. I didn't even look up." t={f - BR - 6} dur={RV - BR - 6} />
          <Caption text="Eight lamps sold. One review." t={f - RV - 20} dur={s.beat('review').end - RV - 20} />
        </>
      }
    />
  );
};

// ════════════ 4. THE INNER CIRCLE ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const EM = s.cue('email');
  const DE = s.cue('declined');
  const FI = s.cue('finance');
  const PU = s.cue('push');
  const SG = s.cue('sign');
  const BX = s.cue('boxes');
  const phase = s.after('boxes') ? 'boxes' : s.after('sign') ? 'sign' : s.after('push') ? 'push' : s.after('declined') ? 'declined' : 'live';
  let cam: Cam;
  if (phase === 'live' || phase === 'declined' || phase === 'sign') cam = phase === 'sign' && f > SG + 34 ? camKeys(f, [{f: SG + 34, cam: PH}, {f: BX, cam: {x: INSERT, y: 690, zoom: 1.5}}]) : PH;
  else if (phase === 'push') cam = camKeys(f, [{f: PU, cam: {x: 1250, y: 560, zoom: 1.2}}, {f: SG, cam: {x: 1300, y: 520, zoom: 1.45}}]);
  else cam = camKeys(f, [{f: BX, cam: {x: 960, y: 560, zoom: 1.0}}, {f: s.beat('bx1').end, cam: {x: 1000, y: 600, zoom: 1.25}}]);
  const fin = s.after('finance') ? interpolate(f, [FI, FI + 14], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const spent = s.after('sign') && f > SG + 10 ? 7400 : 2403;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        phase === 'live' ? (
          <PhoneShot f={f} glow="#ffb070">
            <LiveScreen frame={f} t={f} talk={Math.max(0, Math.sin(f / 2.8)) * 0.35} comments={Math.min(5, 1 + f / 12)} />
          </PhoneShot>
        ) : phase === 'declined' ? (
          <PhoneShot f={f} glow="#ff3b30">
            <DeclineScreen fin={fin} signed={0} frame={f} />
          </PhoneShot>
        ) : phase === 'sign' ? (
          <PhoneShot f={f} glow="#ffb070" typing={f > SG + 34}>
            {f < SG + 34 ? <DeclineScreen fin={1} signed={f > SG + 4 ? 1 : 0} frame={f} /> : <LiveScreen frame={f} t={f} talk={Math.max(0, Math.sin(f / 2.8)) * 0.35} comments={6} mine={1} />}
          </PhoneShot>
        ) : (
          <DeskRoom frame={f} boxes={phase === 'boxes' ? 1 : 0.4} />
        )
      }
      front={
        phase === 'push' ? (
          <>
            <Finn uid="p-f" frame={f} x={1180} y={905} legs="sit" facing={-1} mood="pleading" sweat={0.8} look={{x: 0.1, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={PHONE_HOLD} noPack blinkSeed={4} />
            <Shadow uid="p-sh" frame={f} x={1440} y={905} s={1.25} facing={-1} guru={1} emerge={interpolate(f, [PU, PU + 18], [0, 1], clamp)} smile={0.7} talk={s.mouth('shadow')} aura={1} lean={-8} look={{x: -0.8, y: 0.5}} arms={[{a: 30, len: 140, bend: 10}, {a: 60, len: 260, bend: 30}]} />
            <Dark id="p-d" o={0.5} holes={[{x: 1260, y: 560, r: 520}]} />
          </>
        ) : phase === 'boxes' ? (
          <>
            <Shadow uid="bx-sh" frame={f} x={1180} y={905} s={1.05} facing={-1} guru={1} emerge={interpolate(f, [BX + 40, BX + 64], [0, 1], clamp)} smile={0.5} talk={s.mouth('shadow')} aura={0.7} look={{x: -0.7, y: 0.6}} arms={[{a: 30, len: 140, bend: 10}, {a: 70, len: 200, bend: 30}]} />
            <Finn uid="bx-f" frame={f} x={880} y={905} legs="sit" mood="crying" tears={0.6} look={{x: 0, y: 0.7}} arms={[{a: 40, len: 90, bend: 40}, {a: 40, len: 90, bend: 40}]} noPack blinkSeed={4} />
            <Dark id="bx-d" o={0.55} holes={[{x: 980, y: 620, r: 520}]} />
          </>
        ) : null
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.65} tint="rgba(40,60,120,0.14)" />
          <StoreCounter sales={312} spent={spent} pop={f - SG - 10} which="spent" />
          <Caption text="Then he went live." t={f - EM - 10} dur={DE - EM - 10} />
          <Caption text="$4,997. My card said no." t={f - DE - 6} dur={PU - DE - 6} />
          {phase === 'push' && <SL id="b05" x={1500} y={230} />}
          <Caption text="So I borrowed it." t={f - SG - 34} dur={BX - SG - 34} />
          {phase === 'boxes' && <SL id="b06" x={1220} y={200} size={52} />}
        </>
      }
    />
  );
};
