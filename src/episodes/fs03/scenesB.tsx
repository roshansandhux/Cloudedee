// FINN STICKS #3 "CRYPTO." – scenes 6–9
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {AlarmClock, Black, CreditCard, Dark, FilmLook, Glow, Phone, Street} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {Hill, WaitingRoom} from '../fs02/kit';
import {BillScreen, ChatScreen, CoinScreen, CurtainWindow, DayCard, DeleteScreen, FridgePlan, Jar, MiniRocket, NightKitchen, Rocket2Screen, RocketGraveyard, RocketSky, Studio} from './kit';
import {INS, INSERT, PhoneShot, Sprout, Thumb, WateringCan, clamp} from './scenesA';

// ════════════ 6. THE FALL ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const phone = s.after('quiet') && !s.after('crack');
  const sold = s.after('sold');
  const falling = s.after('fall') && !s.after('crash');
  const ground = s.after('crash');
  const price = sold ? interpolate(f, [s.cue('sold'), s.cue('sold') + 45], [0.9, 0.03], clamp) : interpolate(f, [s.cue('vanish'), s.cue('sold')], [1.38, 0.84], clamp);
  const hist = [1, 1.2, 1.38, 1.35, price > 0.8 ? 1.1 : 0.84, price].filter((v) => v > 0);
  const fallT = s.after('fall') ? f - s.cue('fall') : 0;
  let cam: Cam;
  if (phone) cam = {...INS, zoom: 1.02 + (f - s.cue('quiet')) * 0.0008};
  else if (!s.after('fall')) cam = shake({x: 960, y: 520, zoom: 1.45}, f, s.cue('crack'), 30, 18);
  else if (falling) cam = {x: 960, y: 540, zoom: 1.2};
  else cam = camKeys(f, [{f: s.cue('crash'), cam: {x: 960, y: 640, zoom: 1}}, {f: s.at('s07') + 20, cam: {x: 1020, y: 560, zoom: 1.35}}]);
  cam = drift(cam, f, 0.5);
  if (ground) cam = shake(cam, f, s.cue('crash'), 26, 22);
  const vanish = interpolate(f, [s.cue('vanish'), s.cue('vanish') + 60], [0, 1], clamp);
  if (!ground) {
    return (
      <Stage
        theme="horror"
        cam={cam}
        set={<RocketSky frame={falling ? f * -1.4 : f * 0.1} alt={1} red={s.after('crack') ? 1 : 0} />}
        front={
          <>
            {!falling ? (
              <>
                <g transform={`translate(960 640) rotate(-28) scale(1.35)`}>
                  <MiniRocket frame={f} flame={s.after('crack') ? 0 : 0.4} cracked={s.after('crack') ? 1 : 0} />
                </g>
                <g transform="translate(940 600) rotate(-6)">
                  <Finn uid="fa-f" frame={f} s={0.62} mood={s.after('crack') ? 'scared' : 'worried'} look={{x: 0, y: 0.6}} arms={[{a: 12}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1} />} scarf={0.8} />
                </g>
              </>
            ) : (
              <>
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${700 + i * 280 + Math.sin(fallT / 9 + i) * 40} ${300 + i * 140 - fallT * 2}) rotate(${fallT * (4 + i) + i * 60}) scale(0.5)`}>
                    <MiniRocket flame={0} cracked={1} />
                  </g>
                ))}
                <g transform={`translate(960 ${520 + Math.sin(fallT / 10) * 20}) rotate(${fallT * 5})`}>
                  <Finn uid="fa-ff" frame={f} s={0.7} mood="scared" look={{x: 0, y: -1}} arms={[{a: 140, len: 90}, {a: 150, len: 90}]} scarf={0.6} />
                </g>
                {Array.from({length: 20}).map((_, i) => (
                  <line key={i} x1={-200 + ((i * 137) % 2400)} y1={((i * 211 - fallT * 60) % 1400 + 1400) % 1400 - 200} x2={-200 + ((i * 137) % 2400)} y2={((i * 211 - fallT * 60) % 1400 + 1400) % 1400 - 20} stroke="#ff8a8a" strokeWidth={4} opacity={0.4} />
                ))}
              </>
            )}
            <PhoneShot glow={sold ? '#ff3040' : '#7cff9a'}>{!s.after('sold') ? <ChatScreen n={5} vanish={vanish} quiet={vanish > 0.95} /> : <CoinScreen price={price} history={hist} mode="sold" time="3:12 AM" />}</PhoneShot>
          </>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.7} />
            {s.after('quiet') && !phone && !falling && <Light kind="night" strength={0.35} />}
          </>
        }
      />
    );
  }
  const t = f - s.cue('crash');
  const emerge = interpolate(f, [s.at('s07') - 30, s.at('s07') + 10], [0, 1], clamp);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<RocketGraveyard frame={f} rain={false} />}
      front={
        <>
          <Shadow uid="fa-sh" frame={f} x={1330} y={960} s={1.7} emerge={emerge} smile={0.55} talk={s.mouth('shadow')} aura={0.9} shades={1} look={{x: -0.9, y: 0.5}} />
          <g transform="translate(700 880) rotate(140) scale(0.55)">
            <MiniRocket flame={0} cracked={1} />
          </g>
          <Finn uid="fa-g" frame={f} x={960} y={905} legs="kneel" mood="scared" talk={s.mouth('finn')} look={{x: 0.2, y: -0.4}} arms={[{a: 30}, {a: 40}]} scarf={0.55} blinkSeed={4} />
          {/* dust cloud */}
          <g opacity={interpolate(t, [0, 60], [0.9, 0], clamp)}>
            {Array.from({length: 9}).map((_, i) => (
              <circle key={i} cx={960 + (i - 4) * 90 * (1 + t / 30)} cy={880 - (i % 3) * 30} r={60 + t * 2} fill="#6a5560" />
            ))}
          </g>
          <Dark id="fa-d" o={0.45} holes={[{x: 960, y: 650, r: 420}]} />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.45} />
          <FilmLook frame={f} vignette={0.75} />
          <Black v={interpolate(t, [0, 3, 14], [1, 1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 7. THE CHOICE ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const bill = s.after('ring') && !s.after('jar');
  const jar = s.after('jar') && f < s.at('s08');
  const puddle = s.after('puddle') && !s.after('flash');
  const flash = s.after('flash') && f < s.at('f05');
  const standing = s.after('stand');
  const flick = s.after('flicker') ? Math.max(0.25, 1 - (f - s.cue('flicker')) / 90) * (0.6 + 0.4 * Math.sin(f * 1.7)) : 1;
  const reach = interpolate(f, [s.cue('reach'), s.cue('reach') + 40], [0, 1], clamp) * (standing ? 0 : 1);
  const emerge = interpolate(f, [s.at('s08') - 25, s.at('s08') + 10], [0, 1], clamp);
  const cardDrop = s.after('flicker') ? interpolate(f - s.cue('flicker'), [0, 20], [0, 1], clamp) : 0;
  const finnX = 900;
  let cam: Cam;
  if (bill) cam = {...INS, zoom: 1.04};
  else if (jar) cam = {x: INSERT + 3000, y: 520, zoom: 1.6};
  else if (puddle) cam = {x: 920, y: 790, zoom: 1.7};
  else if (flash) cam = {x: INSERT + 6000, y: 540, zoom: 1};
  else if (!s.after('ring')) cam = drift({x: 960, y: 520, zoom: 1.05}, f, 0.5);
  else if (!s.after('stand')) cam = camKeys(f, [{f: s.at('s08'), cam: {x: 1060, y: 560, zoom: 1.3}}, {f: s.at('f05'), cam: {x: 920, y: 620, zoom: 1.9}}]);
  else cam = camKeys(f, [{f: s.cue('stand'), cam: {x: 960, y: 470, zoom: 1.7}}, {f: s.at('n06'), cam: {x: 960, y: 520, zoom: 1.35}}, {f: s.line('n07').end + 20, cam: {x: 960, y: 540, zoom: 1}}]);
  cam = drift(cam, f, 0.4);
  const flashIdx = flash ? Math.floor((f - s.cue('flash')) / 14) % 2 : 0;
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<RocketGraveyard frame={f} dawn={standing ? interpolate(f - s.cue('stand'), [0, 120], [0, 1], clamp) : 0} />}
      front={
        <>
          <Shadow uid="ch-sh" frame={f} x={1340} y={960} s={1.6} emerge={emerge * flick} smile={0.6} talk={s.mouth('shadow')} aura={0.9 * flick} shades={1} look={{x: -1, y: 0.5}} arms={[{a: 70 + reach * 20, len: 230 + reach * 40, bend: 10}, {a: 20, len: 140, bend: 20}]} />
          {emerge > 0.5 && cardDrop < 1 && <CreditCard x={1340 - 250 - reach * 60} y={600 + cardDrop * 300} s={0.55} rot={-10 + cardDrop * 90} kind="black" glow={0.8 * (1 - cardDrop)} />}
          {/* puddle */}
          <ellipse cx={920} cy={955} rx={230} ry={34} fill="#2a3350" stroke={OUT} strokeWidth={4} />
          <g clipPath="url(#ch-pud)">
            <defs>
              <clipPath id="ch-pud">
                <ellipse cx={920} cy={955} rx={226} ry={30} />
              </clipPath>
            </defs>
            <g transform="translate(920 932) scale(0.36 -0.12)" opacity={1}>
              <Finn uid="ch-ref" frame={f} mood="sad" scarf={0.1} drain={0.5} look={{x: 0, y: 0.5}} />
            </g>
            <rect x={680} y={920} width={480} height={70} fill="#4a5a80" opacity={0.15} />
          </g>
          {!standing ? (
            <Finn uid="ch-f" frame={f} x={finnX} y={905} legs="kneel" mood={s.after('flash') ? 'determined' : 'sad'} talk={s.mouth('finn')} look={puddle ? {x: 0, y: 1} : {x: 0.8, y: -0.1}} arms={[{a: 25}, {a: 30 + reach * 55, len: 72 + reach * 40}]} scarf={s.after('puddle') ? 0.25 : 0.5} blinkSeed={3} />
          ) : (
            <Finn uid="ch-fs" frame={f} x={finnX} y={905} mood="determined" talk={s.mouth('finn')} look={{x: 0.7, y: -0.2}} arms={[{a: 10, len: 72, bend: 30}, {a: 12, len: 72, bend: 30}]} scarf={interpolate(f - s.cue('stand'), [0, 90], [0.4, 0.75], clamp)} blinkSeed={3} />
          )}
          <Dark id="ch-d" o={standing ? 0.3 : 0.5} holes={[{x: finnX, y: 650, r: 380}, {x: 1340, y: 600, r: 300}]} />
          {/* phone + jar inserts */}
          <PhoneShot glow="#ffffff">
            <BillScreen />
          </PhoneShot>
          <g>
            <rect x={INSERT + 3000 - 1400} y={-400} width={2800} height={1900} fill="#0a0a12" />
            <rect x={INSERT + 3000 - 1400} y={640} width={2800} height={40} fill="#2b2a3a" />
            <Jar x={INSERT + 3000} y={650} s={1.4} fill={0.11} amount="$1,000" glow={0.4} />
          </g>
          {/* memory flashes: DEBT chains / PANIC waiting room */}
          <g>
            <rect x={INSERT + 6000 - 1400} y={-400} width={2800} height={1900} fill="#000" />
            {flashIdx === 0 ? (
              <g>
                <rect x={INSERT + 6000 - 1100} y={-200} width={2200} height={1500} fill="#1a0408" />
                <Finn uid="ch-m1" frame={f} x={INSERT + 6000} y={960} s={1.1} mood="scared" chain={1} scarf={0.3} look={{x: 0, y: 0.3}} />
              </g>
            ) : (
              <g transform={`translate(${INSERT + 6000 - 960} 0)`}>
                <WaitingRoom frame={f} serving="WAIT" rise={0.3} />
                <Finn uid="ch-m2" frame={f} x={760} y={905} mood="sad" scarf={0.4} drain={0.4} />
              </g>
            )}
          </g>
        </>
      }
      overlay={
        <>
          {!bill && <Light kind="night" strength={standing ? 0.25 : 0.45} />}
          <FilmLook frame={f} vignette={0.72} />
          {flash && <AbsoluteFill style={{background: '#fff', opacity: (f - s.cue('flash')) % 14 < 2 ? 0.6 : 0}} />}
          {flash && <AbsoluteFill style={{background: '#300', mixBlendMode: 'multiply', opacity: 0.5}} />}
        </>
      }
    />
  );
};

// ════════════ 8. DAY 1 – the discipline montage ════════════
const DAYS = ['d1', 'd1b', 'd7', 'd30', 'd90', 'd180'] as const;
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  let seg: (typeof DAYS)[number] = 'd1';
  for (const d of DAYS) if (s.after(d)) seg = d;
  const lt = f - s.cue(seg);
  const label = {d1: 'DAY 1', d1b: 'DAY 1', d7: 'DAY 7', d30: 'DAY 30', d90: 'DAY 90', d180: 'DAY 180'}[seg];
  const cardO = interpolate(lt, [0, 8], [0, 1], clamp) * (seg === 'd1b' ? 1 : 1);
  let cam: Cam = {x: 960, y: 540, zoom: 1};
  let set: React.ReactNode = null;
  let front: React.ReactNode = null;
  let night = false;
  if (seg === 'd1') {
    const del = lt > 60;
    if (!del) {
      night = true;
      set = <Studio frame={f} />;
      cam = drift({x: 600, y: 620, zoom: 1.4 - lt * 0.002}, f, 0.4);
      const up = interpolate(lt, [14, 40], [0, 1], clamp);
      front = (
        <>
          <AlarmClock x={820} y={860} s={1.1} text="5:30" frame={f} />
          {up < 0.5 ? (
            <Finn uid="d1a" frame={f} x={480} y={905} legs="kneel" mood="tired" eyesClosed={lt < 14} arms={[{a: 30}, {a: 110, len: 70}]} scarf={0.5} noPack />
          ) : (
            <Finn uid="d1b" frame={f} x={520} y={905} mood="determined" look={{x: 0.6, y: 0}} arms={[{a: 12}, {a: 12}]} scarf={0.5} noPack />
          )}
        </>
      );
    } else {
      cam = {...INS, zoom: 1.04};
      set = null;
      front = (
        <PhoneShot glow="#8fd1ff">
          <DeleteScreen del={interpolate(lt, [70, 110], [0, 1], clamp)} />
        </PhoneShot>
      );
    }
  } else if (seg === 'd1b') {
    set = <NightKitchen frame={f} morning={1} />;
    cam = camKeys(f, [{f: s.cue('d1b'), cam: {x: 1300, y: 480, zoom: 1.5}}, {f: s.beat('day1b').end, cam: {x: 1440, y: 430, zoom: 2.1}}]);
    front = (
      <>
        <FridgePlan x={1500} y={400} flip={interpolate(lt, [0, 14], [1, 0], clamp)} extra={interpolate(lt, [30, 60], [0, 1], clamp)} />
        <Jar x={560} y={580} s={1.1} fill={0.02} amount="$0" />
        <Finn uid="d1c" frame={f} x={1180} y={905} mood="determined" look={{x: 1, y: -0.3}} arms={[{a: 12}, {a: 120 + Math.sin(lt / 2) * 6, len: 90}]} scarf={0.55} blinkSeed={2} />
      </>
    );
  } else if (seg === 'd7') {
    set = <Street frame={f} />;
    const x = 300 + lt * 5.5;
    cam = drift({x: x + 200, y: 560, zoom: 1.25}, f, 0.4);
    front = (
      <>
        <Finn uid="d7f" frame={f} x={x} y={FLOOR_Y} mood="determined" walking walkPhase={lt * 0.32} look={{x: 1, y: 0}} arms={[{a: 18 + Math.sin(lt * 0.32) * 18}, {a: 18 - Math.sin(lt * 0.32) * 18}]} scarf={0.62} />
      </>
    );
  } else if (seg === 'd30') {
    night = true;
    set = <CurtainWindow frame={f} curtain={interpolate(f, [s.cue('curtain'), s.cue('curtain') + 16], [0, 1], clamp)} />;
    cam = drift({x: 960, y: 520, zoom: 1.15}, f, 0.4);
    front = (
      <>
        <g opacity={1 - interpolate(f, [s.cue('curtain') + 6, s.cue('curtain') + 16], [0, 1], clamp)}>
          <Shadow uid="d30sh" frame={f} x={960} y={760} s={0.72} smile={0.4} talk={s.mouth('shadow')} aura={0.6} shades={1} look={{x: 0.5, y: 0.6}} arms={[{a: 120, len: 150, bend: 30}, {a: 20}]} />
        </g>
        <Finn uid="d30f" frame={f} x={1480} y={1000} s={1.15} facing={-1} mood="determined" look={{x: -1, y: -0.3}} arms={[{a: 12}, {a: 120, len: 110}]} scarf={0.7} />
      </>
    );
  } else if (seg === 'd90') {
    set = <Hill frame={f} sky="storm" tree={0} uid="d90h" />;
    const x = 200 + lt * 9;
    cam = drift({x: x + 150, y: 580, zoom: 1.2}, f, 0.6);
    front = (
      <>
        <Sprout x={1240} y={822} s={1.1} wilt={0.9} frame={f} />
        <Finn uid="d90f" frame={f} x={x} y={870 - (x - 200) * 0.03} mood="determined" walking walkPhase={lt * 0.5} look={{x: 1, y: -0.2}} arms={[{a: 30 + Math.sin(lt * 0.5) * 35, bend: 40}, {a: 30 - Math.sin(lt * 0.5) * 35, bend: 40}]} scarf={0.8} lean={8} />
        <g transform="translate(260 840)" opacity={0.7}>
          <Shadow uid="d90sh" frame={f} s={0.38} smile={0.2} aura={0.5} shades={1} look={{x: 1, y: 0}} />
        </g>
      </>
    );
  } else {
    set = <Hill frame={f} sky="day" tree={0} uid="d180h" />;
    const leaf = s.after('leaf') ? interpolate(f - s.cue('leaf'), [0, 30], [0, 1], clamp) : 0;
    const close = f >= s.at('f07') - 8;
    cam = close ? drift({x: 1170, y: 560, zoom: 1.9}, f, 0.3) : camKeys(f, [{f: s.cue('d180'), cam: {x: 1180, y: 640, zoom: 1.5}}, {f: s.at('f07') - 8, cam: {x: 1220, y: 680, zoom: 1.8}}]);
    front = (
      <>
        <Sprout x={1340} y={860} s={1.5 + leaf * 0.5} wilt={0.9 - leaf * 0.9} frame={f} />
        <Finn uid="d180f" frame={f} x={1040} y={860} legs="kneel" mood={close ? 'smile' : 'determined'} talk={s.mouth('finn')} look={{x: 1, y: 0.7}} arms={[{a: 12}, {a: 75, len: 70, bend: -20}]} hold={<g transform="translate(20 10)"><WateringCan pour={close ? 0 : interpolate(lt, [6, 26], [0, 1], clamp)} /></g>} scarf={0.88} blinkSeed={6} />
        <g transform="translate(560 900)" opacity={0.6}>
          <Shadow uid="d180sh" frame={f} s={0.22} aura={0.4} shades={1} look={{x: 1, y: 0}} />
        </g>
      </>
    );
  }
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={set}
      front={front}
      overlay={
        <>
          {night && <Light kind="night" strength={0.3} />}
          <FilmLook frame={f} vignette={0.55} />
          {!(seg === 'd1' && lt > 60) && <DayCard text={label} o={cardO} />}
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};
const FLOOR_Y = 900;

// ════════════ 9. THE ESCAPE ════════════
export const S9: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const insert = s.after('buzz') && !s.after('down');
  const end = s.after('end');
  const fade = s.after('fade') ? interpolate(f - s.cue('fade'), [0, 40], [1, 0], clamp) : interpolate(f, [s.at('s10') - 20, s.at('s10')], [0, 1], clamp);
  const phoneDown = s.after('down');
  let cam: Cam;
  if (insert) cam = {...INS, zoom: 1.04};
  else if (!s.after('buzz')) cam = camKeys(f, [{f: 0, cam: {x: 960, y: 560, zoom: 1}}, {f: s.cue('buzz'), cam: {x: 1060, y: 560, zoom: 1.25}}]);
  else if (!s.after('fade')) cam = camKeys(f, [{f: s.cue('down'), cam: {x: 1000, y: 700, zoom: 1.6}}, {f: s.at('f08'), cam: {x: 1000, y: 560, zoom: 1.55}}]);
  else cam = camKeys(f, [{f: s.cue('fade'), cam: {x: 1000, y: 560, zoom: 1.55}}, {f: s.cue('end'), cam: {x: 1060, y: 520, zoom: 0.95}}]);
  cam = drift(cam, f, 0.4);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<Hill frame={f} sky="sunrise" tree={1} fruit={1} uid="es-h" />}
      front={
        <>
          <Finn uid="es-f" frame={f} x={980} y={872} mood={s.after('down') ? 'smile' : 'happy'} talk={s.mouth('finn')} look={phoneDown ? {x: -0.3, y: 0.8} : {x: 0.5, y: -0.3}} arms={phoneDown ? [{a: 12}, {a: 12}] : [{a: 12}, {a: -140, len: 66}]} hold={phoneDown ? undefined : <Phone x={0} y={-10} s={0.8} back glow={0.6} />} scarf={1} blinkSeed={1} />
          {phoneDown && <rect x={1050} y={880} width={70} height={24} rx={6} fill="#1d2333" stroke={OUT} strokeWidth={4} transform="rotate(-6 1085 892)" />}
          <g opacity={fade}>
            <Shadow uid="es-sh" frame={f} x={1140} y={900} s={0.28} smile={0.2} talk={s.mouth('shadow')} aura={0.5} shades={1} look={{x: -1, y: -0.6}} />
          </g>
          <Jar x={760} y={880} s={0.55} fill={1} amount="$6,000" glow={0.5} />
          <PhoneShot glow="#ffd27a">
            <Rocket2Screen />
          </PhoneShot>
        </>
      }
      overlay={
        <>
          <Light kind="sunrise" strength={0.4} />
          <FilmLook frame={f} vignette={0.45} grain={0.06} />
          {!insert && !end && <DayCard text="DAY 365" o={interpolate(f, [10, 24, s.cue('buzz') - 10, s.cue('buzz')], [0, 1, 1, 0], clamp)} />}
          {end && <EndCard t={f - s.cue('end')} />}
        </>
      }
    />
  );
};

const EndCard: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [0, 18], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#000', opacity: o, justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 130, color: '#ffffff', letterSpacing: 8, lineHeight: 1.05, textAlign: 'center'}}>THE ROCKET FALLS.</div>
      <div style={{fontFamily: TITLE_FONT, fontSize: 130, color: '#4cff7a', letterSpacing: 8, lineHeight: 1.05, textAlign: 'center', opacity: interpolate(t, [24, 40], [0, 1], clamp)}}>THE FOREST STAYS.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 30, color: '#d8d0d8', letterSpacing: 12, marginTop: 40, opacity: interpolate(t, [50, 70], [0, 1], clamp)}}>FINN STICKS</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 20, color: '#8a828a', letterSpacing: 8, marginTop: 6, opacity: interpolate(t, [55, 75], [0, 1], clamp)}}>FINANCIAL NIGHTMARES · EPISODE 3</div>
      <div style={{position: 'absolute', bottom: 60, fontFamily: SUB_FONT, fontSize: 18, color: '#6a646a', opacity: interpolate(t, [60, 80], [0, 1], clamp)}}>Illustrative story. Fictional coin. Not financial advice.</div>
    </AbsoluteFill>
  );
};
