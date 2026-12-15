// FINN STICKS #3 "CRYPTO." – scenes 1–5
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {AlarmClock, Black, Dark, FilmLook, Glow, Phone, PhoneInsert} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {Hill} from '../fs02/kit';
import {BusInterior, ChatScreen, CheerCrowd, CoinScreen, FridgePlan, Jar, MiniRocket, NightKitchen, RocketSky, Studio, money} from './kit';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const INSERT = 4000; // world x of full-frame phone inserts
export const INS: Cam = {x: INSERT, y: 540, zoom: 1};

/** Phone insert drawn far away in world space (camera cuts to it). */
export const PhoneShot: React.FC<{children: React.ReactNode; glow?: string; dark?: boolean}> = ({children, glow = '#7cff9a', dark}) => (
  <g>
    <rect x={INSERT - 1400} y={-400} width={2800} height={1900} fill="#05040a" />
    <PhoneInsert cx={INSERT} cy={560} s={0.95} glow={glow} dark={dark}>
      {children}
    </PhoneInsert>
  </g>
);

/** Gloved thumb (insert space). */
export const Thumb: React.FC<{x: number; y: number; press?: number}> = ({x, y, press = 0}) => (
  <g transform={`translate(${x} ${y + press * 30}) rotate(-18)`}>
    <rect x={-70} y={0} width={140} height={420} rx={70} fill="#f4f1ea" stroke={OUT} strokeWidth={9} />
    <ellipse cx={0} cy={40} rx={44} ry={30} fill="#ffffff" opacity={0.6} />
  </g>
);

/** Screen-space caption card like "EIGHT MONTHS EARLIER". */
export const TimeCard: React.FC<{text: string; o: number}> = ({text, o}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: o}}>
    <div style={{fontFamily: TITLE_FONT, fontSize: 96, color: '#ffffff', letterSpacing: 14, textShadow: '0 4px 20px rgba(0,0,0,0.6)'}}>{text}</div>
  </AbsoluteFill>
);

// ════════════ 1. THE BOTTOM ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const black = s.after('black');
  const emerge = interpolate(f, [s.cue('emerge'), s.cue('emerge') + 50], [0, 1], clamp);
  const insert = f < s.at('n01') - 10;
  const finn = {x: 860, y: 905};
  let cam: Cam;
  if (insert) cam = {...INS, zoom: 1.02 + f * 0.001};
  else if (!s.after('emerge')) cam = camKeys(f, [{f: s.at('n01') - 10, cam: {x: 960, y: 560, zoom: 1}}, {f: s.cue('emerge'), cam: {x: 920, y: 600, zoom: 1.3}}]);
  else cam = camKeys(f, [{f: s.cue('emerge'), cam: {x: 920, y: 600, zoom: 1.3}}, {f: s.beat('rise').end + 40, cam: {x: 960, y: 520, zoom: 1.75}}]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<Studio frame={f} />}
      front={
        <>
          <Shadow uid="c1sh" frame={f} x={1160} y={1000} s={1.7} emerge={emerge} smile={0.35} talk={s.mouth('shadow')} aura={0.8} shades={1} look={{x: -0.8, y: 0.5}} arms={[{a: 40, len: 170, bend: 30}, {a: 25, len: 150, bend: 20}]} />
          <Finn uid="c1f" frame={f} x={finn.x} y={finn.y} legs="kneel" mood="sad" scarf={0.35} look={{x: 0, y: 0.9}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1} />} blinkSeed={2} />
          <Glow x={finn.x} y={finn.y - 250} r={240} color="#ff4a4a" o={0.4} id="c1-ph" />
          {!insert && <Dark id="c1d" o={0.72} holes={[{x: finn.x, y: finn.y - 250, r: 330}, {x: 1440, y: 390, r: 260}]} color="#040208" />}
          <Shadow uid="c1eyes" frame={f} x={1160} y={1000} s={1.7} emerge={emerge * 0.9} eyesOnly look={{x: -0.8, y: 0.5}} />
          <PhoneShot glow="#ff3040">
            <CoinScreen price={0.03} history={[1, 1.2, 1.4, 1.3, 0.8, 0.3, 0.06, 0.03]} mode="down" time="3:12 AM" />
          </PhoneShot>
        </>
      }
      overlay={
        <>
          {!insert && <Light kind="night" strength={0.5} />}
          <FilmLook frame={f} vignette={0.75} />
          <Black v={interpolate(f, [0, 14], [1, 0], clamp)} />
          {black && <TitleCrypto t={f - s.cue('black')} />}
        </>
      }
    />
  );
};

const TitleCrypto: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [6, 22], [0, 1], clamp) * interpolate(t, [118, 134], [1, 0], clamp);
  const jit = t < 36 ? (Math.floor(t / 2) % 3) * 6 - 6 : 0;
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 320, color: '#3dff7a', letterSpacing: 22, opacity: o, transform: `translateX(${jit}px) scale(${1 + t * 0.0009})`, textShadow: '0 0 30px rgba(40,255,120,0.6), 0 0 90px rgba(0,255,90,0.3)'}}>CRYPTO.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 40, color: '#e9dfe6', letterSpacing: 6, opacity: interpolate(t, [30, 50], [0, 1], clamp) * o}}>You Bought The Top</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 28, color: '#9b919b', letterSpacing: 12, marginTop: 18, opacity: interpolate(t, [45, 65], [0, 1], clamp) * o}}>FINN STICKS · FINANCIAL NIGHTMARES</div>
    </AbsoluteFill>
  );
};

/** A small office: grey wall, desk, glowing monitor. */
const Office: React.FC = () => (
  <g>
    <rect x={-600} y={-300} width={3200} height={1300} fill="#b9bfc9" />
    {Array.from({length: 7}).map((_, i) => (
      <rect key={i} x={-200 + i * 380} y={140} width={300} height={200} fill="#cfd5de" stroke="#9aa1ad" strokeWidth={5} />
    ))}
    <rect x={-600} y={FLOOR_Y - 12} width={3200} height={420} fill="#8c929c" />
    <rect x={560} y={640} width={900} height={30} rx={8} fill="#7a5a3e" stroke={OUT} strokeWidth={6} />
    <rect x={600} y={670} width={24} height={230} fill="#5c4330" />
    <rect x={1396} y={670} width={24} height={230} fill="#5c4330" />
    <rect x={1060} y={430} width={320} height={200} rx={12} fill="#1d2333" stroke={OUT} strokeWidth={7} />
    <rect x={1080} y={450} width={280} height={160} fill="#3a6fd8" opacity={0.8} />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={1100} y={470 + i * 26} width={120 + (i * 37) % 110} height={10} fill="#d8e4ff" />
    ))}
    <rect x={1200} y={630} width={40} height={14} fill={OUT} />
  </g>
);
const FLOOR_Y = 900;

/** Cup of instant noodles. */
const Noodles: React.FC = () => (
  <g>
    <path d="M -50 -90 L 50 -90 L 38 0 L -38 0 Z" fill="#f4f1ea" stroke={OUT} strokeWidth={6} />
    <rect x={-46} y={-70} width={92} height={22} fill="#e04a3c" />
    <path d="M -10 -90 Q -20 -140 10 -170" stroke="#c9c2b6" strokeWidth={5} fill="none" opacity={0.6} />
    <path d="M 26 -100 L 60 -190" stroke="#c8a070" strokeWidth={6} />
  </g>
);

/** Watering can (held). */
export const WateringCan: React.FC<{pour?: number}> = ({pour = 0}) => (
  <g transform={`rotate(${-pour * 30})`}>
    <path d="M -40 -40 L 40 -40 L 34 30 L -34 30 Z" fill="#4f9bd9" stroke={OUT} strokeWidth={6} />
    <path d="M 36 -10 L 110 -50" stroke={OUT} strokeWidth={10} />
    <path d="M 36 -10 L 110 -50" stroke="#4f9bd9" strokeWidth={5} />
    <path d="M -30 -40 Q 0 -90 30 -40" stroke={OUT} strokeWidth={7} fill="none" />
    {pour > 0.3 && [0, 1, 2, 3].map((i) => <line key={i} x1={112 + i * 4} y1={-46} x2={124 + i * 8} y2={30} stroke="#8fd1ff" strokeWidth={3} opacity={0.8} />)}
  </g>
);

/** Small sprout of the money tree; wilt 0 healthy → 1 brown & drooping. */
export const Sprout: React.FC<{x: number; y: number; s?: number; wilt?: number; frame: number}> = ({x, y, s = 1, wilt = 0, frame}) => {
  const leaf = wilt > 0.5 ? '#a08a4a' : '#6bc35a';
  const droop = wilt * 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M 0 0 C 0 -40 ${wilt * 20} -70 ${wilt * 34} -100`} stroke="#5a3b22" strokeWidth={7} fill="none" />
      <ellipse cx={-20 + wilt * 10} cy={-82 + droop * 0.6} rx={24} ry={11} transform={`rotate(${-30 + droop} ${-20 + wilt * 10} ${-82 + droop * 0.6})`} fill={leaf} stroke={OUT} strokeWidth={3} />
      <ellipse cx={28 + wilt * 20} cy={-98 + droop * 0.7} rx={24} ry={11} transform={`rotate(${25 + droop} ${28 + wilt * 20} ${-98 + droop * 0.7})`} fill={leaf} stroke={OUT} strokeWidth={3} />
      {wilt < 0.2 && <circle cx={0} cy={-104} r={6 + Math.sin(frame / 20)} fill="#f4c542" stroke={OUT} strokeWidth={2} />}
    </g>
  );
};

// ════════════ 2. THE GRIND ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const shot = s.after('jar') ? 'jar' : s.after('noodles') ? 'noodles' : s.after('work') ? 'work' : s.after('bus') ? 'bus' : s.after('alarm') ? 'alarm' : 'card';
  const hill = f >= s.at('n03') - 6;
  const cardO = interpolate(f, [0, 10, s.beat('card').end - 10, s.beat('card').end], [0, 1, 1, 0], clamp);
  const lt = f - s.cue(shot === 'card' ? 'alarm' : shot);
  let cam: Cam = {x: 960, y: 540, zoom: 1};
  let set: React.ReactNode = <Studio frame={f} />;
  let front: React.ReactNode = null;
  if (hill) {
    const t = f - s.at('n03');
    cam = drift({x: 1120, y: 560, zoom: 1.25 - t * 0.0012}, f, 0.4);
    set = <Hill frame={f} sky="sunrise" tree={0} uid="g-h" />;
    front = (
      <>
        <Sprout x={1240} y={822} s={1.1} frame={f} />
        <Finn uid="g-hf" frame={f} x={1040} y={860} mood="tired" look={{x: 0.8, y: 0.6}} arms={[{a: 12}, {a: 70, len: 70, bend: -20}]} hold={<g transform="translate(20 10)"><WateringCan pour={interpolate(t, [10, 30], [0, 1], clamp)} /></g>} scarf={0.9} blinkSeed={3} />
      </>
    );
  } else if (shot === 'card' || shot === 'alarm') {
    cam = drift({x: 520, y: 640, zoom: 1.35 + lt * 0.001}, f, 0.4);
    front = (
      <>
        <AlarmClock x={760} y={860} s={1.1} text="6:00" frame={f} />
        <Finn uid="g-af" frame={f} x={460} y={905} legs="kneel" mood="tired" eyesClosed={lt < 20 || shot === 'card'} arms={[{a: 30}, {a: 120, len: 70}]} scarf={0.9} noPack />
      </>
    );
  } else if (shot === 'bus') {
    set = <BusInterior frame={f} rockets={0} />;
    cam = drift({x: 960, y: 560, zoom: 1.2}, f, 0.6);
    front = (
      <>
        {[560, 1380].map((x, i) => (
          <g key={x} opacity={0.85}>
            <rect x={x - 60} y={420} width={120} height={480} rx={40} fill={['#3a3550', '#433a5c'][i]} stroke={OUT} strokeWidth={6} />
            <circle cx={x} cy={380} r={56} fill={['#3a3550', '#433a5c'][i]} stroke={OUT} strokeWidth={6} />
          </g>
        ))}
        <Finn uid="g-bf" frame={f} x={960} y={905} mood="tired" look={{x: 0.2, y: 0.4}} arms={[{a: 12}, {a: 160, len: 90}]} scarf={0.9} lean={Math.sin(f / 18) * 2} />
      </>
    );
  } else if (shot === 'work') {
    set = <Office />;
    cam = drift({x: 1000, y: 560, zoom: 1.3}, f, 0.3);
    front = <Finn uid="g-wf" frame={f} x={880} y={905} mood="tired" look={{x: 1, y: 0.3}} arms={[{a: 70 + Math.sin(f / 2) * 4, len: 80}, {a: 75 + Math.cos(f / 2.3) * 4, len: 80}]} scarf={0.9} blinkSeed={5} />;
  } else if (shot === 'noodles') {
    set = <NightKitchen frame={f} />;
    cam = drift({x: 760, y: 600, zoom: 1.45}, f, 0.3);
    front = <Finn uid="g-nf" frame={f} x={760} y={905} mood="tired" look={{x: 0, y: 0.5}} arms={[{a: 12}, {a: -120, len: 66}]} hold={<g transform="translate(0 30)"><Noodles /></g>} scarf={0.9} />;
  } else {
    set = <NightKitchen frame={f} />;
    const drop = interpolate(lt, [6, 24], [0, 1], clamp);
    cam = camKeys(f, [{f: s.cue('jar'), cam: {x: 640, y: 560, zoom: 1.5}}, {f: s.at('f01'), cam: {x: 760, y: 500, zoom: 1.7}}]);
    front = (
      <>
        <Jar x={560} y={580} s={1.1} fill={0.55 + drop * 0.12} amount={drop > 0.5 ? '$6,000' : '$5,700'} glow={0.6} />
        <Finn uid="g-jf" frame={f} x={820} y={905} mood={s.activeLine()?.id === 'f01' ? 'smile' : 'tired'} talk={s.mouth('finn')} look={{x: -0.9, y: 0.3}} arms={[{a: 12}, {a: -70 + drop * 20, len: 110}]} scarf={0.9} blinkSeed={6} />
      </>
    );
  }
  const night = !hill && (shot === 'noodles' || shot === 'jar' || shot === 'card' || shot === 'alarm');
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={set}
      front={front}
      overlay={
        <>
          {night && <Light kind="night" strength={0.35} />}
          {hill && <Light kind="sunrise" strength={0.4} />}
          <FilmLook frame={f} vignette={0.55} />
          <Black v={shot === 'card' ? 0.85 : 0} />
          {shot === 'card' && <TimeCard text="EIGHT MONTHS EARLIER" o={cardO} />}
        </>
      }
    />
  );
};

// ════════════ 3. THE NOISE ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const feed = s.after('buzz') && !s.after('rockets');
  const rockets = interpolate(f, [s.cue('rockets'), s.cue('rockets') + 30], [0, 1], clamp);
  const emerge = interpolate(f, [s.cue('emerge'), s.cue('emerge') + 40], [0, 1], clamp);
  const msgs = Math.floor(interpolate(f, [s.cue('buzz'), s.cue('buzz') + 80], [1, 5.99], clamp));
  let cam: Cam;
  if (feed) cam = {...INS, zoom: 1.02 + (f - s.cue('buzz')) * 0.001};
  else if (!s.after('rockets')) cam = {x: 960, y: 560, zoom: 1.15};
  else if (!s.after('emerge')) cam = camKeys(f, [{f: s.cue('rockets'), cam: {x: 960, y: 420, zoom: 1.1}}, {f: s.cue('emerge'), cam: {x: 1000, y: 470, zoom: 1.3}}]);
  else cam = camKeys(f, [{f: s.cue('emerge'), cam: {x: 1060, y: 480, zoom: 1.35}}, {f: s.at('s04'), cam: {x: 1100, y: 470, zoom: 1.7}}]);
  cam = drift(cam, f, 0.6);
  const look = s.after('rockets') ? {x: 0.6, y: -0.6} : {x: 0, y: 0.8};
  const finnLine = s.activeLine()?.id === 'f02';
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<BusInterior frame={f} rockets={rockets} />}
      front={
        <>
          {/* Shadow as a reflection in the window glass */}
          <g opacity={0.8}>
            <Shadow uid="n-sh" frame={f} x={1330} y={760} s={0.85} emerge={emerge} smile={0.5} talk={s.mouth('shadow')} aura={0.7} shades={1} look={{x: -1, y: 0.4}} />
          </g>
          <Finn uid="n-f" frame={f} x={900} y={905} facing={1} mood={finnLine ? 'sad' : s.after('emerge') ? 'worried' : 'tired'} talk={s.mouth('finn')} look={look} arms={[{a: 12}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1} />} scarf={0.85} blinkSeed={7} />
          <Glow x={900} y={650} r={200} color="#7cff9a" o={0.25} id="n-ph" />
          <PhoneShot>
            <ChatScreen n={msgs} />
          </PhoneShot>
        </>
      }
      overlay={
        <>
          {!feed && <Light kind="night" strength={0.3} />}
          <FilmLook frame={f} vignette={0.65} />
        </>
      }
    />
  );
};

// ════════════ 4. THE PROMISE ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const emerge = interpolate(f, [s.cue('shadow'), s.cue('shadow') + 40], [0, 1], clamp);
  const flip = interpolate(f, [s.cue('flip'), s.cue('flip') + 14], [0, 1], clamp);
  const insert = s.after('buy') && f < s.beat('bought').end;
  const drain = interpolate(f, [s.beat('bought').end, s.beat('bought').end + 40], [0, 1], clamp);
  const shake2 = s.progress('shake');
  let cam: Cam;
  if (insert) cam = {...INS, zoom: 1.08};
  else if (!s.after('shadow')) cam = camKeys(f, [{f: 0, cam: {x: 760, y: 520, zoom: 1.45}}, {f: s.cue('shadow'), cam: {x: 960, y: 540, zoom: 1.1}}]);
  else if (!s.after('flip')) cam = camKeys(f, [{f: s.cue('shadow'), cam: {x: 1060, y: 520, zoom: 1.3}}, {f: s.cue('flip'), cam: {x: 1060, y: 480, zoom: 1.6}}]);
  else if (!s.after('buy')) cam = {x: 1420, y: 420, zoom: 1.8};
  else cam = camKeys(f, [{f: s.beat('bought').end, cam: {x: 600, y: 500, zoom: 1.9}}, {f: s.beat('bought').end + 200, cam: {x: 640, y: 520, zoom: 1.6}}]);
  cam = drift(cam, f, 0.5);
  if (s.after('shadow') && !s.after('flip')) cam = shake(cam, f, s.beat('shake').start, 50, 2 * shake2);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<NightKitchen frame={f} />}
      front={
        <>
          <FridgePlan x={1500} y={400} flip={flip} />
          <Jar x={560} y={580} s={1.1} fill={0.67 - drain * 0.56} amount={drain > 0.5 ? '$1,000' : '$6,000'} glow={0.5} />
          <Shadow uid="p-sh" frame={f} x={1260} y={1000} s={1.45} emerge={emerge} smile={0.5} talk={s.mouth('shadow')} aura={0.85} shades={1} look={{x: -0.9, y: 0.6}} arms={[{a: 55, len: 180, bend: 30}, {a: 20, len: 140, bend: 20}]} />
          <Finn uid="p-f" frame={f} x={1020} y={905} mood="worried" look={s.after('flip') && !s.after('buy') ? {x: 1, y: -0.2} : {x: -0.4, y: 0.8}} arms={[{a: 12}, {a: -140 + Math.sin(f / 1.5) * 3 * shake2, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1} />} scarf={0.75} blinkSeed={8} />
          <Glow x={1020} y={650} r={220} color="#7cff9a" o={0.3} id="p-ph" />
          <Dark id="p-d" o={0.55} holes={[{x: 1020, y: 620, r: 320}, {x: 560, y: 470, r: 230}, {x: 1500, y: 400, r: 220}]} />
          <PhoneShot>
            <CoinScreen price={1} history={[0.1, 0.2, 0.25, 0.4, 0.6, 0.75, 1]} mode="buy" pressed={interpolate(f, [s.cue('buy'), s.cue('buy') + 6], [0, 1], clamp)} />
          </PhoneShot>
          {insert && <Thumb x={INSERT + 60} y={interpolate(f - s.cue('buy'), [0, 6], [760, 820], clamp)} press={interpolate(f - s.cue('buy'), [0, 6], [0, 1], clamp)} />}
        </>
      }
      overlay={
        <>
          {!insert && <Light kind="night" strength={0.45} />}
          <FilmLook frame={f} vignette={0.7} />
        </>
      }
    />
  );
};

// ════════════ 5. THE HIGH ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const wilt = s.after('wilt') && f < s.at('s06');
  const alt = interpolate(f, [0, s.beat('higher').end], [0, 1], clamp);
  const price = interpolate(f, [s.cue('gain') - 40, s.cue('gain') + 20, s.beat('higher').end], [1.05, 1.4, 1.38], clamp);
  const gainO = interpolate(f, [s.cue('gain'), s.cue('gain') + 10], [0, 1], clamp) * (wilt ? 0 : 1);
  const shadowIn = interpolate(f, [s.at('s06') - 10, s.at('s06') + 20], [0, 1], clamp);
  let cam: Cam;
  if (wilt) cam = drift({x: 1240, y: 700, zoom: 2.2 - (f - s.cue('wilt')) * 0.002}, f, 0.3);
  else if (f < s.beat('up').end) cam = camKeys(f, [{f: 0, cam: {x: 960, y: 640, zoom: 1.1}}, {f: s.beat('up').end, cam: {x: 960, y: 520, zoom: 1.25}}]);
  else if (!s.after('wilt')) cam = {x: 980, y: 480, zoom: 1.45};
  else cam = camKeys(f, [{f: s.at('s06'), cam: {x: 1060, y: 480, zoom: 1.2}}, {f: s.beat('higher').end, cam: {x: 1060, y: 440, zoom: 1.45}}]);
  cam = shake(drift(cam, f, 1), f, 0, 9999, wilt ? 0 : 3);
  const rocketY = 640 + Math.sin(f / 6) * 10;
  if (wilt) {
    return (
      <Stage
        theme="horror"
        cam={cam}
        set={<Hill frame={f} sky="storm" tree={0} uid="h-w" />}
        front={<Sprout x={1240} y={822} s={1.1} wilt={interpolate(f - s.cue('wilt'), [0, 50], [0.2, 1], clamp)} frame={f} />}
        overlay={<FilmLook frame={f} vignette={0.7} />}
      />
    );
  }
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<RocketSky frame={f} alt={alt} />}
      front={
        <>
          <g opacity={interpolate(f, [s.beat('clouds').start, s.beat('clouds').start + 20], [0, 1], clamp)}>
            <CheerCrowd frame={f} x={480} y={1060 - alt * 60} n={9} />
            <CheerCrowd frame={f} x={1560} y={1100 - alt * 40} n={8} />
          </g>
          {shadowIn > 0 && <Shadow uid="h-sh" frame={f} x={1380} y={880 + (1 - shadowIn) * 300} s={1.5} emerge={shadowIn} smile={0.9} talk={s.mouth('shadow')} aura={1.1} shades={1} look={{x: -1, y: 0.2}} arms={[{a: 150, len: 190, bend: 20}, {a: 160, len: 190, bend: 20}]} />}
          <g transform={`translate(960 ${rocketY}) rotate(-28) scale(1.35)`}>
            <MiniRocket frame={f} />
          </g>
          <g transform={`translate(${940} ${rocketY - 40}) rotate(-6)`}>
            <Finn uid="h-f" frame={f} s={0.62} mood="happy" talk={s.mouth('finn')} look={{x: 0.5, y: -0.4}} arms={[{a: 150 + Math.sin(f / 4) * 10, len: 80}, {a: 165 + Math.cos(f / 4) * 10, len: 80}]} scarf={1} blinkSeed={9} />
          </g>
          {/* confetti */}
          {Array.from({length: 40}).map((_, i) => {
            const t = (f * (3 + (i % 4)) + i * 47) % 1400;
            return <rect key={i} x={-200 + ((i * 271) % 2400) + Math.sin(f / 8 + i) * 30} y={-300 + t} width={14} height={8} fill={['#7cff9a', '#f2c14e', '#ff7ab8', '#8fd1ff'][i % 4]} transform={`rotate(${f * 6 + i * 30} ${-200 + ((i * 271) % 2400)} ${-300 + t})`} opacity={interpolate(f, [s.beat('clouds').start, s.beat('clouds').start + 15], [0, 0.9], clamp)} />;
          })}
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.45} grain={0.06} />
          <div style={{position: 'absolute', right: 90, top: 80, textAlign: 'right', opacity: gainO, fontFamily: SUB_FONT}}>
            <div style={{fontSize: 30, letterSpacing: 4, color: '#c9ffd8'}}>{`ROCKETCOIN $${price.toFixed(2)}`}</div>
            <div style={{fontSize: 96, fontWeight: 900, color: '#4cff7a', textShadow: '0 0 30px rgba(60,255,120,0.6)'}}>{`+${money(5000 * price - 5000)}`}</div>
          </div>
          <Black v={interpolate(f, [s.beat('higher').end - 8, s.beat('higher').end], [0, 1], clamp)} />
        </>
      }
    />
  );
};
